import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import {
  type MidtransNotificationPayload,
  verifyMidtransSignature,
} from "@/lib/server/midtrans";
import { getServerConfig } from "@/lib/server/env";
import { settlePaidOrder } from "@/lib/server/entitlements";

export const dynamic = "force-dynamic";

/**
 * Midtrans Webhook Endpoint
 * Registered URL in Midtrans Merchant G363883267:
 *   https://kidomido.id/api/payments/midtrans/notification
 */
export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  let payload: MidtransNotificationPayload;
  try {
    payload = (await req.json()) as MidtransNotificationPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (
    !payload.order_id ||
    !payload.status_code ||
    !payload.gross_amount ||
    !payload.signature_key
  ) {
    return NextResponse.json({ error: "Incomplete notification payload" }, { status: 400 });
  }

  // 1. Strict SHA-512 signature verification
  if (!verifyMidtransSignature(payload)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
  }

  const cfg = getServerConfig();
  if (payload.merchant_id && cfg.midtransMerchantId && payload.merchant_id !== cfg.midtransMerchantId) {
    return NextResponse.json({ error: "Merchant mismatch" }, { status: 403 });
  }
  if (payload.currency && payload.currency !== "IDR") {
    return NextResponse.json({ error: "Invalid currency" }, { status: 400 });
  }

  // 2. Record webhook event idempotently for auditability
  const eventKey = `${payload.order_id}:${payload.transaction_status}:${payload.transaction_id || ""}`;
  await query(
    `INSERT INTO webhook_events (provider, event_key, payload)
     VALUES ('midtrans', $1, $2::jsonb)
     ON CONFLICT (event_key) DO NOTHING`,
    [eventKey, JSON.stringify(payload)]
  );

  // 3. Look up order & verify amount matches exactly
  const orderRes = await query<{ id: string; amount: number; status: string }>(
    `SELECT id, amount, status FROM orders WHERE id = $1 LIMIT 1`,
    [payload.order_id]
  );

  if (orderRes.rows.length === 0) {
    // Unknown order (e.g. direct Payment Link outside Snap) — acknowledge cleanly so Midtrans doesn't retry forever
    console.warn(`[midtrans-webhook] Order tidak ditemukan di tabel orders: ${payload.order_id}`);
    return NextResponse.json({ ok: true, ignored: true });
  }

  const order = orderRes.rows[0];
  const grossNumber = Math.round(Number.parseFloat(payload.gross_amount));
  if (!Number.isFinite(grossNumber) || grossNumber !== order.amount) {
    console.error(
      `[midtrans-webhook] Amount mismatch order=${order.id} expected=${order.amount} got=${payload.gross_amount}`
    );
    return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
  }

  const status = payload.transaction_status;
  const fraud = payload.fraud_status || "";

  // 4. Paid settlement / accepted capture -> grant entitlement, email temp password, fire Meta CAPI Purchase
  const isSettled =
    status === "settlement" || (status === "capture" && (fraud === "" || fraud === "accept"));

  if (isSettled) {
    const settled = await settlePaidOrder({
      orderId: order.id,
      midtransTransactionId: payload.transaction_id || "",
      midtransPaymentType: payload.payment_type || "",
    });
    return NextResponse.json({
      ok: true,
      settled: Boolean(settled),
      alreadyPaid: settled?.alreadyPaid ?? false,
    });
  }

  // 5. Handle expired / cancelled / denied / refunded statuses
  if (status === "expire" || status === "cancel" || status === "deny") {
    await query(
      `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 AND status <> 'paid'`,
      [order.id, status]
    );
  } else if (status === "refund" || status === "partial_refund" || status === "chargeback") {
    await query(
      `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1`,
      [order.id, status]
    );
    await query(
      `UPDATE entitlements SET revoked_at = NOW() WHERE order_id = $1`,
      [order.id]
    );
  }

  return NextResponse.json({ ok: true, status });
}
