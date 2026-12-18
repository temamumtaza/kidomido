import "server-only";
import { query } from "./db";
import { getServerConfig } from "./env";
import {
  cancelMidtransTransaction,
  fetchMidtransTransactionStatus,
} from "./midtrans";
import { settlePaidOrder } from "./entitlements";

export interface OrderRecord {
  id: string;
  email: string;
  name: string;
  phone: string;
  phone_normalized: string;
  course_slug: string;
  plan_tier: string;
  extra_tools: boolean;
  amount: number;
  currency: string;
  status: string;
  midtrans_transaction_id: string;
  midtrans_payment_type: string;
  snap_token: string;
  snap_redirect_url: string;
  access_token: string;
  midtrans_env: string;
  welcome_email_sent: boolean;
  invoice_email_sent: boolean;
  invoice_email_sent_at: string | null;
  expires_at: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

const ORDER_SELECT_COLUMNS = `
  id, email, name, phone, phone_normalized, course_slug, plan_tier, extra_tools,
  amount, currency, status, midtrans_transaction_id, midtrans_payment_type,
  snap_token, snap_redirect_url, access_token, midtrans_env,
  welcome_email_sent, invoice_email_sent, invoice_email_sent_at,
  expires_at, paid_at, created_at, updated_at
`;

export async function loadOrderById(orderId: string): Promise<OrderRecord | null> {
  const res = await query<OrderRecord>(
    `SELECT ${ORDER_SELECT_COLUMNS}
     FROM orders
     WHERE id = $1
     LIMIT 1`,
    [orderId]
  );
  return res.rows[0] ?? null;
}

export function getPlanDisplayLabel(courseSlug: string, extraTools: boolean): string {
  if (courseSlug === "anti-gtm") {
    return extraTools
      ? "Kursus Anti-GTM Kidomido + Ekstra Tools"
      : "Kursus Anti-GTM Kidomido (Paket Belajar)";
  }
  return courseSlug;
}

export function isOrderLocallyExpired(order: OrderRecord): boolean {
  if (order.expires_at) {
    return new Date(order.expires_at).getTime() <= Date.now();
  }
  // Fallback 24h for legacy orders without expires_at
  const createdMs = new Date(order.created_at).getTime();
  return Number.isFinite(createdMs) && createdMs + 24 * 60 * 60 * 1000 <= Date.now();
}

/**
 * Authoritatively reconcile a pending order against Midtrans Core API v2.
 * Ensures settled payments are never missed even if webhooks lag, and
 * closes expired/cancelled orders cleanly.
 */
export async function reconcilePendingOrder(
  orderId: string
): Promise<OrderRecord | null> {
  let row = await loadOrderById(orderId);
  if (!row || row.status !== "pending") return row;

  const cfg = getServerConfig();
  // Only query Midtrans if order belongs to the currently active Midtrans environment
  if (row.midtrans_env === cfg.midtransEnv && cfg.midtransServerKey) {
    const mt = await fetchMidtransTransactionStatus(row.id);
    if (mt && mt.order_id === row.id) {
      const merchantOk =
        !mt.merchant_id || !cfg.midtransMerchantId || mt.merchant_id === cfg.midtransMerchantId;
      const currencyOk = !mt.currency || mt.currency === "IDR";
      const grossNum = mt.gross_amount ? Math.round(Number.parseFloat(mt.gross_amount)) : NaN;
      const amountOk = Number.isFinite(grossNum) && grossNum === row.amount;

      if (merchantOk && currencyOk && amountOk) {
        const st = mt.transaction_status || "";
        const fraud = mt.fraud_status || "";
        const isSettled =
          st === "settlement" || (st === "capture" && (fraud === "" || fraud === "accept"));

        if (isSettled) {
          await settlePaidOrder({
            orderId: row.id,
            midtransTransactionId: mt.transaction_id || "",
            midtransPaymentType: mt.payment_type || "",
          });
          const refreshed = await loadOrderById(row.id);
          return refreshed ?? row;
        }

        if (st === "expire" || st === "cancel" || st === "deny") {
          await query(
            `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 AND status <> 'paid'`,
            [row.id, st]
          );
          const refreshed = await loadOrderById(row.id);
          return refreshed ?? row;
        }

        if (mt.payment_type && mt.payment_type !== row.midtrans_payment_type) {
          await query(
            `UPDATE orders SET midtrans_payment_type = $2, updated_at = NOW() WHERE id = $1`,
            [row.id, mt.payment_type]
          );
          const refreshed = await loadOrderById(row.id);
          if (refreshed) row = refreshed;
        }
      }
    }
  }

  // If still pending after Midtrans check and past local expiry deadline, mark expired
  if (row.status === "pending" && isOrderLocallyExpired(row)) {
    await query(
      `UPDATE orders SET status = 'expire', updated_at = NOW() WHERE id = $1 AND status = 'pending'`,
      [row.id]
    );
    const refreshed = await loadOrderById(row.id);
    return refreshed ?? row;
  }

  return row;
}

/**
 * Safely cancel an unpaid pending order:
 * 1. Reconcile against Midtrans first so an already-paid order is NEVER cancelled
 * 2. Call Midtrans Cancel API if order is in the current Midtrans environment
 * 3. Mark order as 'cancel' in Postgres only if still 'pending'
 */
export async function cancelPendingOrderSafely(orderId: string): Promise<{
  outcome: "cancelled" | "already_paid" | "already_closed" | "not_found" | "error";
  order: OrderRecord | null;
}> {
  const reconciled = await reconcilePendingOrder(orderId);
  if (!reconciled) {
    return { outcome: "not_found", order: null };
  }
  if (reconciled.status === "paid") {
    return { outcome: "already_paid", order: reconciled };
  }
  if (reconciled.status !== "pending") {
    return { outcome: "already_closed", order: reconciled };
  }

  const cfg = getServerConfig();
  if (reconciled.midtrans_env === cfg.midtransEnv && cfg.midtransServerKey) {
    const cancelRes = await cancelMidtransTransaction(reconciled.id);
    if (cancelRes === "already_settled") {
      const rechecked = await reconcilePendingOrder(reconciled.id);
      if (rechecked?.status === "paid") {
        return { outcome: "already_paid", order: rechecked };
      }
      return { outcome: "error", order: rechecked };
    }
    if (cancelRes === "error") {
      return { outcome: "error", order: reconciled };
    }
  }

  await query(
    `UPDATE orders SET status = 'cancel', updated_at = NOW() WHERE id = $1 AND status = 'pending'`,
    [reconciled.id]
  );
  const finalOrder = await loadOrderById(reconciled.id);
  return { outcome: "cancelled", order: finalOrder };
}
