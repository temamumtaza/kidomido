import "server-only";
import crypto from "crypto";
import { getServerConfig } from "./env";

function hashNormalized(value: string): string {
  return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function normalizeIndoPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("62")) return digits;
  return "62" + digits;
}

export interface MetaCapiParams {
  eventName: "ViewContent" | "Lead" | "InitiateCheckout" | "Purchase";
  eventId: string;
  eventSourceUrl: string;
  email?: string;
  phone?: string;
  name?: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  customData?: Record<string, unknown>;
}

/**
 * Send deduplicated server-side conversion event to Meta Conversions API (Graph v21.0).
 * Never throws into critical checkout/webhook paths; logs cleanly on failure.
 */
export async function sendMetaCapiEvent(params: MetaCapiParams): Promise<boolean> {
  const cfg = getServerConfig();
  if (!cfg.metaPixelId || !cfg.metaCapiToken) {
    return false;
  }

  const userData: Record<string, unknown> = {};
  if (params.email) userData.em = [hashNormalized(params.email)];
  const phoneNorm = params.phone ? normalizeIndoPhone(params.phone) : "";
  if (phoneNorm) userData.ph = [hashNormalized(phoneNorm)];
  if (params.name) {
    const first = params.name.trim().split(/\s+/)[0] || "";
    if (first) userData.fn = [hashNormalized(first)];
  }
  if (params.ip) userData.client_ip_address = params.ip;
  if (params.userAgent) userData.client_user_agent = params.userAgent;
  if (params.fbp) userData.fbp = params.fbp;
  if (params.fbc) userData.fbc = params.fbc;

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: params.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        event_source_url: params.eventSourceUrl,
        action_source: "website",
        user_data: userData,
        ...(params.customData ? { custom_data: params.customData } : {}),
      },
    ],
  };

  if (cfg.metaTestEventCode) {
    body.test_event_code = cfg.metaTestEventCode;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8_000);
    const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(
      cfg.metaPixelId
    )}/events?access_token=${encodeURIComponent(cfg.metaCapiToken)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      console.error("[meta-capi] HTTP", res.status, txt.slice(0, 250));
      return false;
    }
    return true;
  } catch (err) {
    console.error("[meta-capi] Request failed:", err);
    return false;
  }
}
