import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getServerConfig } from "@/lib/server/env";
import {
  attachOrderAuthCookie,
  maskEmailAddress,
  maskPhoneNumber,
  resolveOrderAccessToken,
  verifyOrderAccessToken,
} from "@/lib/server/identity";
import {
  getPlanDisplayLabel,
  reconcilePendingOrder,
} from "@/lib/server/order-reconcile";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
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

  const row = await reconcilePendingOrder(orderId);
  if (!row) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const queryToken = req.nextUrl.searchParams.get("t");
  const resolvedToken = resolveOrderAccessToken(req, row.id, queryToken);
  const hasStoredToken = Boolean(row.access_token);
  const authorized = hasStoredToken
    ? verifyOrderAccessToken(row.access_token, resolvedToken)
    : true; // Legacy orders before capability token still return basic masked status only

  if (!authorized) {
    return NextResponse.json(
      {
        error:
          "Tautan tagihan tidak valid atau belum lengkap. Buka tautan lengkap dari email tagihan Kidomido.",
      },
      { status: 403 }
    );
  }

  const cfg = getServerConfig();
  const canExposeSnap =
    hasStoredToken &&
    authorized &&
    row.status === "pending" &&
    row.midtrans_env === cfg.midtransEnv &&
    Boolean(row.snap_token);

  const res = NextResponse.json(
    {
      orderId: row.id,
      customerName: row.name,
      maskedEmail: maskEmailAddress(row.email),
      maskedPhone: row.phone_normalized ? maskPhoneNumber(row.phone_normalized) : "",
      courseSlug: row.course_slug,
      planTier: row.plan_tier,
      planLabel: getPlanDisplayLabel(row.course_slug, row.extra_tools),
      extraTools: row.extra_tools,
      amount: row.amount,
      status: row.status,
      midtransEnv: row.midtrans_env,
      midtransPaymentType: row.midtrans_payment_type,
      welcomeEmailSent: row.welcome_email_sent,
      invoiceEmailSent: row.invoice_email_sent,
      invoiceEmailSentAt: row.invoice_email_sent_at,
      expiresAt: row.expires_at,
      createdAt: row.created_at,
      paidAt: row.paid_at,
      snapToken: canExposeSnap ? row.snap_token : "",
      snapRedirectUrl: canExposeSnap ? row.snap_redirect_url : "",
      snapScriptUrl: `${cfg.midtransSnapBase}/snap/snap.js`,
      clientKey: cfg.midtransClientKey,
      lmsLoginUrl: `${cfg.lmsUrl}/login`,
      environmentMismatch: row.midtrans_env !== cfg.midtransEnv && row.status === "pending",
    },
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );

  // Persist ownership cookie when opened via valid ?t= link (e.g. from email on a new device)
  if (hasStoredToken && authorized) {
    attachOrderAuthCookie(req, res, row.id, row.access_token);
  }

  return res;
}
