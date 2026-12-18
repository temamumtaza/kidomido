import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import { checkRateLimit } from "@/lib/server/auth";
import { getServerConfig } from "@/lib/server/env";
import {
  maskEmailAddress,
  normalizeEmailStrict,
  normalizeWhatsApp,
  resolveOrderAccessToken,
  verifyOrderAccessToken,
} from "@/lib/server/identity";
import { sendPaymentInvoiceEmail } from "@/lib/server/email";
import { extractRequestMeta } from "@/lib/server/request-meta";
import {
  getPlanDisplayLabel,
  reconcilePendingOrder,
} from "@/lib/server/order-reconcile";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  if (!orderId || orderId.length > 80) {
    return NextResponse.json({ error: "Nomor pesanan tidak valid." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan sedang dalam pemeliharaan. Coba lagi sebentar." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`resend-inv:ip:${meta.ip || "local"}`, 6, 600);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan kirim ulang email. Tunggu beberapa menit lalu coba lagi." },
      { status: 429 }
    );
  }

  const orderLimit = await checkRateLimit(`resend-inv:order:${orderId}`, 1, 60);
  if (!orderLimit.allowed) {
    return NextResponse.json(
      { error: "Email tagihan baru saja dikirim. Tunggu 60 detik sebelum mengirim ulang." },
      { status: 429 }
    );
  }

  let body: { token?: string; email?: string; phone?: string } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {
    // Allow empty body when called with cookie/query token
  }

  const row = await reconcilePendingOrder(orderId);
  if (!row) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  if (row.status === "paid") {
    return NextResponse.json(
      {
        error:
          "Pesanan ini sudah lunas. Periksa email Bunda dan Ayah untuk detail login ruang belajar.",
      },
      { status: 409 }
    );
  }

  if (row.status !== "pending") {
    return NextResponse.json(
      { error: "Tagihan ini sudah tidak aktif. Silakan buat pesanan baru." },
      { status: 409 }
    );
  }

  // Authorize via capability token (query/body/cookie) OR matching registered email/WhatsApp.
  // Never leaks token or raw email in HTTP response; always sends strictly to row.email on file.
  const tokenFromReq = resolveOrderAccessToken(
    req,
    row.id,
    body.token || req.nextUrl.searchParams.get("t")
  );
  const tokenValid = verifyOrderAccessToken(row.access_token, tokenFromReq);
  const suppliedEmail = normalizeEmailStrict(body.email || "");
  const suppliedPhone = normalizeWhatsApp(body.phone || "");
  const contactValid =
    (Boolean(suppliedEmail) && suppliedEmail === row.email) ||
    (Boolean(suppliedPhone) && Boolean(row.phone_normalized) && suppliedPhone === row.phone_normalized);

  if (!tokenValid && !contactValid) {
    return NextResponse.json(
      { error: "Permintaan tidak dapat diverifikasi untuk pesanan ini." },
      { status: 403 }
    );
  }

  const cfg = getServerConfig();
  const fullInvoiceUrl = `${cfg.marketingUrl}/bayar/${encodeURIComponent(
    row.id
  )}?t=${encodeURIComponent(row.access_token)}`;

  const sent = await sendPaymentInvoiceEmail({
    to: row.email,
    name: row.name,
    planLabel: getPlanDisplayLabel(row.course_slug, row.extra_tools),
    orderId: row.id,
    amount: row.amount,
    expiresAtIso: row.expires_at || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    invoiceUrl: fullInvoiceUrl,
    isSandbox: row.midtrans_env === "sandbox",
  });

  if (!sent) {
    return NextResponse.json(
      {
        error:
          "Gagal mengirim ulang email tagihan saat ini. Coba lagi sebentar atau hubungi Admin Kidomido.",
      },
      { status: 502 }
    );
  }

  await query(
    `UPDATE orders
     SET invoice_email_sent = TRUE,
         invoice_email_sent_at = NOW(),
         updated_at = NOW()
     WHERE id = $1`,
    [row.id]
  );

  return NextResponse.json({
    ok: true,
    sent: true,
    maskedEmail: maskEmailAddress(row.email),
  });
}
