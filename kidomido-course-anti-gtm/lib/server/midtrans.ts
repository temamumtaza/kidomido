import "server-only";
import crypto from "crypto";
import { getServerConfig } from "./env";

export type AntiGtmPlanTier = "basic" | "extra";

export interface PlanPricing {
  tier: AntiGtmPlanTier;
  title: string;
  shortLabel: string;
  amount: number;
  originalAmount: number;
  extraTools: boolean;
  source: "midtrans_live" | "fallback";
}

export interface AntiGtmPricingCatalog {
  basic: PlanPricing;
  extra: PlanPricing;
  midtransEnv: "sandbox" | "production";
  clientKey: string;
  snapScriptUrl: string;
  checkoutEnabled: boolean;
  fetchedAt: string;
}

const DEFAULT_BASIC_AMOUNT = 109_000;
const DEFAULT_EXTRA_AMOUNT = 129_000;

let cachedPricing: { data: AntiGtmPricingCatalog; expiresAt: number } | null = null;

function authHeader(serverKey: string): string {
  return "Basic " + Buffer.from(`${serverKey}:`).toString("base64");
}

async function fetchPaymentLinkAmount(
  apiBase: string,
  serverKey: string,
  merchantId: string,
  linkId: string
): Promise<number | null> {
  if (!serverKey || !linkId) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5_000);
    const res = await fetch(
      `${apiBase}/v1/payment-links/${encodeURIComponent(linkId)}`,
      {
        method: "GET",
        headers: {
          Authorization: authHeader(serverKey),
          Accept: "application/json",
        },
        signal: controller.signal,
        cache: "no-store",
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      order_id?: string;
      merchant_id?: string;
      payment_link_type?: string;
      gross_amount?: number;
    };
    if (
      json.order_id === linkId &&
      (!merchantId || json.merchant_id === merchantId) &&
      typeof json.gross_amount === "number" &&
      json.gross_amount > 0
    ) {
      return Math.round(json.gross_amount);
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fetch authoritative prices directly from Midtrans Payment Links (cached 5 min)
 * with verified fallback (Rp 109.000 & Rp 129.000).
 */
export async function getAntiGtmPricing(forceRefresh = false): Promise<AntiGtmPricingCatalog> {
  if (!forceRefresh && cachedPricing && Date.now() < cachedPricing.expiresAt) {
    return cachedPricing.data;
  }

  const cfg = getServerConfig();
  const [liveBasic, liveExtra] = await Promise.all([
    fetchPaymentLinkAmount(
      cfg.midtransApiBase,
      cfg.midtransServerKey,
      cfg.midtransMerchantId,
      cfg.midtransLinkBasic
    ),
    fetchPaymentLinkAmount(
      cfg.midtransApiBase,
      cfg.midtransServerKey,
      cfg.midtransMerchantId,
      cfg.midtransLinkExtra
    ),
  ]);

  const data: AntiGtmPricingCatalog = {
    basic: {
      tier: "basic",
      title: "Kursus Anti-GTM Kidomido (Paket Belajar)",
      shortLabel: "Paket Belajar",
      amount: liveBasic ?? DEFAULT_BASIC_AMOUNT,
      originalAmount: 249_000,
      extraTools: false,
      source: liveBasic ? "midtrans_live" : "fallback",
    },
    extra: {
      tier: "extra",
      title: "Kursus Anti-GTM Kidomido + Ekstra Tools",
      shortLabel: "Paket Lengkap + Ekstra Tools",
      amount: liveExtra ?? DEFAULT_EXTRA_AMOUNT,
      originalAmount: 299_000,
      extraTools: true,
      source: liveExtra ? "midtrans_live" : "fallback",
    },
    midtransEnv: cfg.midtransEnv,
    clientKey: cfg.midtransClientKey,
    snapScriptUrl: `${cfg.midtransSnapBase}/snap/snap.js`,
    checkoutEnabled: cfg.checkoutEnabled,
    fetchedAt: new Date().toISOString(),
  };

  cachedPricing = {
    data,
    expiresAt: Date.now() + 5 * 60_000,
  };

  return data;
}

export function formatRupiah(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

export const ORDER_EXPIRY_HOURS = 24;

export async function createMidtransSnapTransaction(params: {
  orderId: string;
  accessToken: string;
  amount: number;
  itemId: string;
  itemName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  expiryHours?: number;
  paymentMethod?: "all" | "qris" | "gopay" | "va";
}): Promise<{ token: string; redirectUrl: string }> {
  const cfg = getServerConfig();
  if (!cfg.midtransServerKey) {
    throw new Error("Midtrans Server Key belum terpasang di server.");
  }

  const enabledPaymentsMap: Record<string, string[] | undefined> = {
    // Omitting enabled_payments lets Midtrans Snap display every active method on G363883267
    // (QRIS, GoPay, BCA/BNI/BRI/Mandiri echannel/BSI/CIMB/Permata VA) without invalid-channel 400 errors.
    all: undefined,
    qris: ["other_qris", "gopay"],
    gopay: ["gopay"],
    va: ["bca_va", "bni_va", "bri_va", "echannel", "permata_va", "cimb_va", "bsi_va"],
  };

  const persistentInvoiceUrl = `${cfg.marketingUrl}/bayar/${encodeURIComponent(
    params.orderId
  )}?t=${encodeURIComponent(params.accessToken)}&from=midtrans`;

  const expiryDuration = params.expiryHours ?? ORDER_EXPIRY_HOURS;

  const payload: Record<string, unknown> = {
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.amount,
    },
    item_details: [
      {
        id: params.itemId,
        price: params.amount,
        quantity: 1,
        name: params.itemName.slice(0, 50),
      },
    ],
    customer_details: {
      first_name: params.customerName.slice(0, 60) || "Bunda dan Ayah",
      email: params.customerEmail,
      ...(params.customerPhone ? { phone: params.customerPhone } : {}),
    },
    expiry: {
      unit: "hours",
      duration: expiryDuration,
    },
    callbacks: {
      finish: persistentInvoiceUrl,
      error: persistentInvoiceUrl,
      pending: persistentInvoiceUrl,
    },
  };

  const methodList = enabledPaymentsMap[params.paymentMethod || "all"];
  if (methodList) {
    payload.enabled_payments = methodList;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);

  const res = await fetch(`${cfg.midtransSnapBase}/snap/v1/transactions`, {
    method: "POST",
    headers: {
      Authorization: authHeader(cfg.midtransServerKey),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    signal: controller.signal,
    cache: "no-store",
  });
  clearTimeout(timer);

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[midtrans] Snap error HTTP", res.status, errText.slice(0, 300));
    throw new Error("Layanan pembayaran Midtrans sedang tidak tersedia. Coba beberapa saat lagi.");
  }

  const json = (await res.json()) as { token?: string; redirect_url?: string };
  if (!json.token || !json.redirect_url) {
    throw new Error("Respons Midtrans tidak lengkap.");
  }

  return { token: json.token, redirectUrl: json.redirect_url };
}

export interface MidtransTransactionStatus {
  status_code?: string;
  order_id?: string;
  merchant_id?: string;
  gross_amount?: string;
  currency?: string;
  transaction_status?: string;
  transaction_id?: string;
  payment_type?: string;
  fraud_status?: string;
}

/**
 * Query Midtrans Core API v2 status endpoint directly as an authoritative
 * fallback/reconciler alongside the webhook so buyers never wait if a webhook lags.
 */
export async function fetchMidtransTransactionStatus(
  orderId: string
): Promise<MidtransTransactionStatus | null> {
  const cfg = getServerConfig();
  if (!cfg.midtransServerKey || !orderId) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6_000);
    const res = await fetch(
      `${cfg.midtransApiBase}/v2/${encodeURIComponent(orderId)}/status`,
      {
        method: "GET",
        headers: {
          Authorization: authHeader(cfg.midtransServerKey),
          Accept: "application/json",
        },
        signal: controller.signal,
        cache: "no-store",
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as MidtransTransactionStatus;
    if (json.status_code === "404") return null;
    return json;
  } catch {
    return null;
  }
}

/**
 * Cancel an unpaid Midtrans transaction cleanly.
 * Returns:
 * - "cancelled": Midtrans confirmed cancellation
 * - "not_found": buyer had not selected a payment channel on Midtrans yet (safe to cancel locally)
 * - "already_settled": Midtrans rejected cancel (HTTP 412) because transaction may already be paid
 * - "error": network or unexpected API error
 */
export async function cancelMidtransTransaction(
  orderId: string
): Promise<"cancelled" | "not_found" | "already_settled" | "error"> {
  const cfg = getServerConfig();
  if (!cfg.midtransServerKey || !orderId) return "error";
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8_000);
    const res = await fetch(
      `${cfg.midtransApiBase}/v2/${encodeURIComponent(orderId)}/cancel`,
      {
        method: "POST",
        headers: {
          Authorization: authHeader(cfg.midtransServerKey),
          Accept: "application/json",
        },
        signal: controller.signal,
        cache: "no-store",
      }
    );
    clearTimeout(timer);
    const json = (await res.json().catch(() => ({}))) as { status_code?: string };
    const code = json.status_code || String(res.status);
    if (code === "200") return "cancelled";
    if (code === "404") return "not_found";
    if (code === "412") return "already_settled";
    return "error";
  } catch {
    return "error";
  }
}

export interface MidtransNotificationPayload {
  order_id: string;
  status_code: string;
  gross_amount: string;
  signature_key: string;
  transaction_status: string;
  transaction_id?: string;
  payment_type?: string;
  fraud_status?: string;
  merchant_id?: string;
  currency?: string;
}

export function verifyMidtransSignature(payload: MidtransNotificationPayload): boolean {
  const cfg = getServerConfig();
  if (!cfg.midtransServerKey || !payload.signature_key) return false;
  const raw = `${payload.order_id}${payload.status_code}${payload.gross_amount}${cfg.midtransServerKey}`;
  const expected = crypto.createHash("sha512").update(raw).digest("hex");
  const expectedBuf = Buffer.from(expected, "hex");
  const gotBuf = Buffer.from(payload.signature_key, "hex");
  if (expectedBuf.length !== gotBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, gotBuf);
}
