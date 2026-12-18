import "server-only";
import crypto from "crypto";
import type { NextRequest, NextResponse } from "next/server";
import { getServerConfig } from "./env";

export const ORDER_AUTH_COOKIE_NAME = "km_order_auth";

export function normalizeEmailStrict(raw: string): string {
  return raw.trim().toLowerCase();
}

/**
 * Normalize Indonesian or international WhatsApp numbers to digits-only canonical form.
 * Examples:
 * - "0812-3456-7890" -> "6281234567890"
 * - "+62 812 3456 7890" -> "6281234567890"
 * - "81234567890" -> "6281234567890"
 * - "+65 9123 4567" -> "6591234567"
 */
export function normalizeWhatsApp(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) {
    return "62" + digits.slice(1);
  }
  if (digits.startsWith("620")) {
    return "62" + digits.slice(3);
  }
  if (digits.startsWith("8")) {
    return "62" + digits;
  }
  return digits;
}

export function isValidWhatsApp(normalized: string): boolean {
  if (!normalized) return false;
  // Indonesian mobile numbers: 628 + 8..12 digits (total 11..15 digits)
  if (normalized.startsWith("62")) {
    return /^628\d{8,12}$/.test(normalized);
  }
  // International WhatsApp numbers (diaspora parents): 10..15 digits starting 1-9
  return /^[1-9]\d{9,14}$/.test(normalized);
}

export function maskEmailAddress(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

export function maskPhoneNumber(normalized: string): string {
  if (!normalized || normalized.length < 7) return "***";
  const start = normalized.slice(0, 5);
  const end = normalized.slice(-3);
  return `+${start}-****-${end}`;
}

export function generateOrderAccessToken(): string {
  return crypto.randomBytes(24).toString("base64url");
}

export function verifyOrderAccessToken(expected: string, provided: string): boolean {
  if (!expected || !provided) return false;
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

type OrderTokenMap = Record<string, string>;

export function readOrderAuthCookies(req: NextRequest): OrderTokenMap {
  const raw = req.cookies.get(ORDER_AUTH_COOKIE_NAME)?.value;
  if (!raw) return {};
  try {
    const decoded = Buffer.from(raw, "base64url").toString("utf8");
    const parsed = JSON.parse(decoded) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: OrderTokenMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof k === "string" && typeof v === "string" && k.length <= 80 && v.length <= 128) {
        out[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function attachOrderAuthCookie(
  req: NextRequest,
  res: NextResponse,
  orderId: string,
  accessToken: string
): void {
  const cfg = getServerConfig();
  const existing = readOrderAuthCookies(req);
  const entries = Object.entries(existing).filter(([k]) => k !== orderId);
  entries.push([orderId, accessToken]);
  // Keep at most 6 recent orders in the compact cookie
  const trimmed = Object.fromEntries(entries.slice(-6));
  const encoded = Buffer.from(JSON.stringify(trimmed), "utf8").toString("base64url");

  res.cookies.set(ORDER_AUTH_COOKIE_NAME, encoded, {
    httpOnly: true,
    secure: cfg.isProd,
    sameSite: "lax",
    path: "/",
    domain: cfg.cookieDomain,
    maxAge: 7 * 24 * 60 * 60,
  });
}

export function resolveOrderAccessToken(
  req: NextRequest,
  orderId: string,
  queryToken?: string | null
): string {
  const cleanQuery = (queryToken || "").trim();
  if (cleanQuery) return cleanQuery;
  const cookieMap = readOrderAuthCookies(req);
  return cookieMap[orderId] || "";
}
