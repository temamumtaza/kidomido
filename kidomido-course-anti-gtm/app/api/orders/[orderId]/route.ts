import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import { getServerConfig } from "@/lib/server/env";
import { fetchMidtransTransactionStatus } from "@/lib/server/midtrans";
import { settlePaidOrder } from "@/lib/server/entitlements";

export const dynamic = "force-dynamic";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

async function loadOrder(orderId: string) {
  const res = await query<{
    id: string;
    email: string;
    course_slug: string;
    plan_tier: string;
    extra_tools: boolean;
    amount: number;
    status: string;
    welcome_email_sent: boolean;
    paid_at: string | null;
  }>(
    `SELECT id, email, course_slug, plan_tier, extra_tools, amount, status, welcome_email_sent, paid_at
     FROM orders
     WHERE id = $1
     LIMIT 1`,
    [orderId]
  );
  return res.rows[0] ?? null;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  if (!orderId || orderId.length > 80) {
    return NextResponse.json({ error: "Nomor pesanan tidak valid." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Pengecekan status pesanan sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  let row = await loadOrder(orderId);
  if (!row) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  // If still pending, reconcile directly with Midtrans Status API so settlement
  // succeeds instantaneously even if the asynchronous Midtrans webhook lags.
  if (row.status === "pending") {
    const cfg = getServerConfig();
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
          const refreshed = await loadOrder(row.id);
          if (refreshed) row = refreshed;
        } else if (st === "expire" || st === "cancel" || st === "deny") {
          await query(
            `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 AND status <> 'paid'`,
            [row.id, st]
          );
          const refreshed = await loadOrder(row.id);
          if (refreshed) row = refreshed;
        }
      }
    }
  }

  return NextResponse.json({
    orderId: row.id,
    maskedEmail: maskEmail(row.email),
    courseSlug: row.course_slug,
    planTier: row.plan_tier,
    extraTools: row.extra_tools,
    amount: row.amount,
    status: row.status,
    welcomeEmailSent: row.welcome_email_sent,
    paidAt: row.paid_at,
  });
}
