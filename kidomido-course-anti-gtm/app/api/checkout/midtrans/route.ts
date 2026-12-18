import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import { checkRateLimit, normalizeEmail } from "@/lib/server/auth";
import {
  type AntiGtmPlanTier,
  createMidtransSnapTransaction,
  getAntiGtmPricing,
} from "@/lib/server/midtrans";
import { getServerConfig } from "@/lib/server/env";
import { extractRequestMeta } from "@/lib/server/request-meta";
import { sendMetaCapiEvent } from "@/lib/server/meta-capi";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan pendaftaran sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  const cfg = getServerConfig();
  if (!cfg.checkoutEnabled || !cfg.midtransServerKey) {
    return NextResponse.json(
      { error: "Pembayaran online sedang dalam persiapan. Silakan hubungi Admin Kidomido melalui WhatsApp." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`checkout:ip:${meta.ip || "local"}`, 15, 600);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan pendaftaran. Tunggu beberapa menit lalu coba lagi." },
      { status: 429 }
    );
  }

  let body: {
    name?: string;
    email?: string;
    phone?: string;
    plan?: string;
    paymentMethod?: "all" | "qris" | "gopay" | "va";
    courseSlug?: string;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Data formulir pendaftaran belum terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = normalizeEmail(body.email || "");
  const phone = (body.phone || "").trim();
  const plan: AntiGtmPlanTier = body.plan === "extra" ? "extra" : "basic";
  const courseSlug = body.courseSlug || "anti-gtm";

  if (courseSlug !== "anti-gtm") {
    return NextResponse.json(
      { error: "Kelas yang dipilih belum dibuka untuk pembelian." },
      { status: 400 }
    );
  }
  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Isi nama lengkap Bunda atau Ayah terlebih dahulu." },
      { status: 400 }
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Masukkan alamat email aktif yang valid (akses akun dikirim ke email ini)." },
      { status: 400 }
    );
  }

  // Always fetch authoritative price server-side from Midtrans (never trust client price)
  const pricing = await getAntiGtmPricing();
  const selectedPlan = plan === "extra" ? pricing.extra : pricing.basic;
  const orderId = `KM-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

  const attribution = {
    ip: meta.ip,
    userAgent: meta.userAgent,
    fbp: meta.fbp,
    fbc: meta.fbc,
    ...meta.utm,
  };

  await query(
    `INSERT INTO orders (id, email, name, phone, course_slug, plan_tier, extra_tools, amount, currency, status, attribution)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'IDR', 'pending', $9::jsonb)`,
    [
      orderId,
      email,
      name,
      phone,
      courseSlug,
      selectedPlan.tier,
      selectedPlan.extraTools,
      selectedPlan.amount,
      JSON.stringify(attribution),
    ]
  );

  try {
    const snap = await createMidtransSnapTransaction({
      orderId,
      amount: selectedPlan.amount,
      itemId: `${courseSlug}-${selectedPlan.tier}`,
      itemName: selectedPlan.title,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      paymentMethod: body.paymentMethod || "all",
    });

    await query(
      `UPDATE orders SET snap_token = $2, snap_redirect_url = $3, updated_at = NOW() WHERE id = $1`,
      [orderId, snap.token, snap.redirectUrl]
    );

    const checkoutEventId = `ic_${orderId}`;
    // Fire non-blocking server-side InitiateCheckout to Meta CAPI
    void sendMetaCapiEvent({
      eventName: "InitiateCheckout",
      eventId: checkoutEventId,
      eventSourceUrl: `${cfg.marketingUrl}/kelas/${courseSlug}`,
      email,
      phone,
      name,
      ip: meta.ip,
      userAgent: meta.userAgent,
      fbp: meta.fbp,
      fbc: meta.fbc,
      customData: {
        currency: "IDR",
        value: selectedPlan.amount,
        content_ids: [courseSlug],
        content_type: "product",
        content_name: selectedPlan.title,
      },
    });

    return NextResponse.json({
      ok: true,
      orderId,
      amount: selectedPlan.amount,
      planLabel: selectedPlan.shortLabel,
      snapToken: snap.token,
      redirectUrl: snap.redirectUrl,
      checkoutEventId,
    });
  } catch (err) {
    await query(
      `UPDATE orders SET status = 'failed_init', updated_at = NOW() WHERE id = $1`,
      [orderId]
    );
    console.error("[checkout-midtrans] Gagal membuat transaksi:", err);
    return NextResponse.json(
      {
        error:
          "Sistem pembayaran sedang mengalami kendala sementara. Coba lagi sebentar atau hubungi Admin Kidomido melalui WhatsApp.",
      },
      { status: 502 }
    );
  }
}
