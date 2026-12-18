import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query, withTransaction } from "@/lib/server/db";
import { checkRateLimit } from "@/lib/server/auth";
import {
  attachOrderAuthCookie,
  generateOrderAccessToken,
  isValidWhatsApp,
  maskEmailAddress,
  maskPhoneNumber,
  normalizeEmailStrict,
  normalizeWhatsApp,
  readOrderAuthCookies,
  verifyOrderAccessToken,
} from "@/lib/server/identity";
import {
  type AntiGtmPlanTier,
  ORDER_EXPIRY_HOURS,
  createMidtransSnapTransaction,
  getAntiGtmPricing,
} from "@/lib/server/midtrans";
import { getServerConfig } from "@/lib/server/env";
import { extractRequestMeta } from "@/lib/server/request-meta";
import { sendMetaCapiEvent } from "@/lib/server/meta-capi";
import { sendPaymentInvoiceEmail } from "@/lib/server/email";
import {
  type OrderRecord,
  cancelPendingOrderSafely,
  getPlanDisplayLabel,
  reconcilePendingOrder,
} from "@/lib/server/order-reconcile";

export const dynamic = "force-dynamic";

function buildInvoicePath(orderId: string, accessToken: string): string {
  return `/bayar/${encodeURIComponent(orderId)}?t=${encodeURIComponent(accessToken)}`;
}

async function findActivePendingOrder(
  email: string,
  phoneNormalized: string,
  courseSlug: string,
  midtransEnv: string
): Promise<OrderRecord | null> {
  const res = await query<OrderRecord>(
    `SELECT id, email, name, phone, phone_normalized, course_slug, plan_tier, extra_tools,
            amount, currency, status, midtrans_transaction_id, midtrans_payment_type,
            snap_token, snap_redirect_url, access_token, midtrans_env,
            welcome_email_sent, invoice_email_sent, invoice_email_sent_at,
            expires_at, paid_at, created_at, updated_at
     FROM orders
     WHERE course_slug = $3
       AND midtrans_env = $4
       AND status = 'pending'
       AND (email = $1 OR (phone_normalized <> '' AND phone_normalized = $2))
     ORDER BY created_at DESC
     LIMIT 1`,
    [email, phoneNormalized, courseSlug, midtransEnv]
  );
  return res.rows[0] ?? null;
}

async function checkAlreadyEnrolled(
  email: string,
  phoneNormalized: string,
  courseSlug: string,
  midtransEnv: string
): Promise<{ enrolled: boolean; maskedEmail: string }> {
  // 1. Check active entitlement via email or normalized WhatsApp
  const entRes = await query<{ email: string }>(
    `SELECT u.email
     FROM entitlements e
     INNER JOIN users u ON u.id = e.user_id
     WHERE e.course_slug = $3
       AND e.revoked_at IS NULL
       AND (u.email = $1 OR (u.phone_normalized <> '' AND u.phone_normalized = $2))
     LIMIT 1`,
    [email, phoneNormalized, courseSlug]
  );
  if (entRes.rows.length > 0) {
    return {
      enrolled: true,
      maskedEmail: maskEmailAddress(entRes.rows[0].email),
    };
  }

  // 2. Also check paid orders in the active Midtrans environment (guards against partial sync)
  const paidRes = await query<{ email: string }>(
    `SELECT email
     FROM orders
     WHERE course_slug = $3
       AND midtrans_env = $4
       AND status = 'paid'
       AND (email = $1 OR (phone_normalized <> '' AND phone_normalized = $2))
     LIMIT 1`,
    [email, phoneNormalized, courseSlug, midtransEnv]
  );
  if (paidRes.rows.length > 0) {
    return {
      enrolled: true,
      maskedEmail: maskEmailAddress(paidRes.rows[0].email),
    };
  }

  return { enrolled: false, maskedEmail: "" };
}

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
  const ipLimit = await checkRateLimit(`checkout:ip:${meta.ip || "local"}`, 20, 600);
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
    replacePending?: boolean;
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
  const email = normalizeEmailStrict(body.email || "");
  const rawPhone = (body.phone || "").trim();
  const phoneNormalized = normalizeWhatsApp(rawPhone);
  const plan: AntiGtmPlanTier = body.plan === "extra" ? "extra" : "basic";
  const courseSlug = (body.courseSlug || "anti-gtm").trim().toLowerCase();
  const replacePending = Boolean(body.replacePending);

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
      { error: "Masukkan alamat email aktif yang valid (tagihan dan akses akun dikirim ke email ini)." },
      { status: 400 }
    );
  }
  if (!isValidWhatsApp(phoneNormalized)) {
    return NextResponse.json(
      { error: "Masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890)." },
      { status: 400 }
    );
  }

  // Step 1: Check if this email or WhatsApp is already enrolled/paid for this course
  const enrollmentCheck = await checkAlreadyEnrolled(
    email,
    phoneNormalized,
    courseSlug,
    cfg.midtransEnv
  );
  if (enrollmentCheck.enrolled) {
    return NextResponse.json(
      {
        ok: false,
        code: "ALREADY_ENROLLED",
        error: "Email atau nomor WhatsApp ini sudah terdaftar di Kursus Anti-GTM.",
        maskedEmail: enrollmentCheck.maskedEmail,
        loginUrl: `${cfg.lmsUrl}/login`,
        forgotPasswordUrl: `${cfg.lmsUrl}/lupa-password`,
      },
      { status: 409 }
    );
  }

  // Step 2: Check if there is an existing active pending order for this email OR WhatsApp
  const existingCandidate = await findActivePendingOrder(
    email,
    phoneNormalized,
    courseSlug,
    cfg.midtransEnv
  );

  if (existingCandidate) {
    // Reconcile live status with Midtrans first so we never block an expired order or miss a settlement
    const reconciled = await reconcilePendingOrder(existingCandidate.id);

    if (reconciled?.status === "paid") {
      return NextResponse.json(
        {
          ok: false,
          code: "ALREADY_ENROLLED",
          error: "Pembayaran untuk email atau nomor WhatsApp ini sudah lunas dan akses kelas sudah aktif.",
          maskedEmail: maskEmailAddress(reconciled.email),
          loginUrl: `${cfg.lmsUrl}/login`,
          forgotPasswordUrl: `${cfg.lmsUrl}/lupa-password`,
        },
        { status: 409 }
      );
    }

    if (reconciled && reconciled.status === "pending") {
      const cookieMap = readOrderAuthCookies(req);
      const cookieToken = cookieMap[reconciled.id] || "";
      const hasValidCookie = verifyOrderAccessToken(reconciled.access_token, cookieToken);
      const exactContactMatch =
        reconciled.email === email &&
        reconciled.phone_normalized === phoneNormalized;
      const isVerifiedOwner = hasValidCookie || exactContactMatch;

      // Ensure legacy pending row has an access_token if missing
      let activeToken = reconciled.access_token;
      if (!activeToken) {
        activeToken = generateOrderAccessToken();
        await query(
          `UPDATE orders SET access_token = $2, updated_at = NOW() WHERE id = $1`,
          [reconciled.id, activeToken]
        );
      }

      if (!isVerifiedOwner) {
        // Privacy protection: another contact pair matched one field (email OR WA) from a different browser.
        // Never leak token or redirect directly; offer rate-limited email resend to registered address.
        return NextResponse.json(
          {
            ok: false,
            code: "PENDING_OTHER_CONTACT",
            error:
              "Sudah ada tagihan aktif untuk Kursus Anti-GTM yang terhubung dengan email atau nomor WhatsApp ini.",
            existingOrderId: reconciled.id,
            maskedEmail: maskEmailAddress(reconciled.email),
            maskedPhone: maskPhoneNumber(reconciled.phone_normalized),
            canResendInvoice: true,
          },
          { status: 409 }
        );
      }

      const existingInvoicePath = buildInvoicePath(reconciled.id, activeToken);

      // Owner matches and selected the SAME plan: resume seamlessly!
      if (reconciled.plan_tier === plan && reconciled.snap_token) {
        const res = NextResponse.json({
          ok: true,
          resumed: true,
          orderId: reconciled.id,
          amount: reconciled.amount,
          planLabel: getPlanDisplayLabel(reconciled.course_slug, reconciled.extra_tools),
          invoiceUrl: existingInvoicePath,
          expiresAt: reconciled.expires_at,
          invoiceEmailSent: reconciled.invoice_email_sent,
        });
        attachOrderAuthCookie(req, res, reconciled.id, activeToken);
        return res;
      }

      // Owner matches but picked a DIFFERENT plan (basic vs extra)
      if (!replacePending && reconciled.snap_token) {
        const res = NextResponse.json(
          {
            ok: false,
            code: "PENDING_PLAN_CONFLICT",
            error:
              "Bunda dan Ayah masih memiliki tagihan aktif untuk paket lain. Pilih lanjutkan tagihan lama atau batalkan untuk berganti paket.",
            existingOrderId: reconciled.id,
            existingPlanTier: reconciled.plan_tier,
            existingPlanLabel: getPlanDisplayLabel(reconciled.course_slug, reconciled.extra_tools),
            existingAmount: reconciled.amount,
            existingInvoiceUrl: existingInvoicePath,
            expiresAt: reconciled.expires_at,
          },
          { status: 409 }
        );
        attachOrderAuthCookie(req, res, reconciled.id, activeToken);
        return res;
      }

      // Owner explicitly confirmed replacing the old unpaid order (or old row had no snap_token)
      const cancelResult = await cancelPendingOrderSafely(reconciled.id);
      if (cancelResult.outcome === "already_paid") {
        return NextResponse.json(
          {
            ok: false,
            code: "ALREADY_ENROLLED",
            error: "Tagihan sebelumnya baru saja terkonfirmasi lunas. Akses kelas Bunda dan Ayah sudah aktif.",
            maskedEmail: maskEmailAddress(reconciled.email),
            loginUrl: `${cfg.lmsUrl}/login`,
            forgotPasswordUrl: `${cfg.lmsUrl}/lupa-password`,
          },
          { status: 409 }
        );
      }
      if (cancelResult.outcome === "error") {
        return NextResponse.json(
          {
            error:
              "Tagihan sebelumnya belum dapat dibatalkan saat ini. Coba beberapa saat lagi atau lanjutkan tagihan sebelumnya.",
          },
          { status: 502 }
        );
      }
    }
  }

  // Step 3: Authoritative server-side price lookup
  const pricing = await getAntiGtmPricing();
  const selectedPlan = plan === "extra" ? pricing.extra : pricing.basic;
  const orderId = `KM-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const accessToken = generateOrderAccessToken();
  const expiresAt = new Date(Date.now() + ORDER_EXPIRY_HOURS * 60 * 60 * 1000);
  const expiresAtIso = expiresAt.toISOString();

  const attribution = {
    ip: meta.ip,
    userAgent: meta.userAgent,
    fbp: meta.fbp,
    fbc: meta.fbc,
    ...meta.utm,
  };

  // Step 4: Atomic insert with advisory lock + PostgreSQL partial unique index protection
  try {
    const insertResult = await withTransaction(async (client) => {
      // Deterministic lock ordering prevents deadlocks across concurrent requests
      const lockKeys = [
        `checkout:${courseSlug}:${cfg.midtransEnv}:e:${email}`,
        `checkout:${courseSlug}:${cfg.midtransEnv}:p:${phoneNormalized}`,
      ].sort();

      for (const k of lockKeys) {
        await client.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [k]);
      }

      // Double-check inside transaction for concurrent double-click race conditions
      const raceExisting = await client.query<{
        id: string;
        access_token: string;
        plan_tier: string;
        extra_tools: boolean;
        amount: number;
        expires_at: string | null;
        email: string;
        phone_normalized: string;
        invoice_email_sent: boolean;
      }>(
        `SELECT id, access_token, plan_tier, extra_tools, amount, expires_at,
                email, phone_normalized, invoice_email_sent
         FROM orders
         WHERE course_slug = $3
           AND midtrans_env = $4
           AND status = 'pending'
           AND (email = $1 OR (phone_normalized <> '' AND phone_normalized = $2))
         LIMIT 1`,
        [email, phoneNormalized, courseSlug, cfg.midtransEnv]
      );

      if (raceExisting.rows.length > 0) {
        return { kind: "race_pending" as const, row: raceExisting.rows[0] };
      }

      await client.query(
        `INSERT INTO orders (
           id, email, name, phone, phone_normalized, course_slug, plan_tier, extra_tools,
           amount, currency, status, access_token, midtrans_env, expires_at, attribution
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'IDR', 'pending', $10, $11, $12, $13::jsonb)`,
        [
          orderId,
          email,
          name,
          rawPhone,
          phoneNormalized,
          courseSlug,
          selectedPlan.tier,
          selectedPlan.extraTools,
          selectedPlan.amount,
          accessToken,
          cfg.midtransEnv,
          expiresAtIso,
          JSON.stringify(attribution),
        ]
      );

      return { kind: "created" as const };
    });

    if (insertResult.kind === "race_pending") {
      const r = insertResult.row;
      if (r.email === email && r.phone_normalized === phoneNormalized && r.access_token) {
        const res = NextResponse.json({
          ok: true,
          resumed: true,
          orderId: r.id,
          amount: r.amount,
          planLabel: getPlanDisplayLabel(courseSlug, r.extra_tools),
          invoiceUrl: buildInvoicePath(r.id, r.access_token),
          expiresAt: r.expires_at,
          invoiceEmailSent: r.invoice_email_sent,
        });
        attachOrderAuthCookie(req, res, r.id, r.access_token);
        return res;
      }
      return NextResponse.json(
        {
          ok: false,
          code: "PENDING_OTHER_CONTACT",
          error:
            "Sudah ada tagihan aktif untuk Kursus Anti-GTM yang terhubung dengan email atau nomor WhatsApp ini.",
          existingOrderId: r.id,
          maskedEmail: maskEmailAddress(r.email),
          maskedPhone: maskPhoneNumber(r.phone_normalized),
          canResendInvoice: true,
        },
        { status: 409 }
      );
    }
  } catch (err) {
    console.error("[checkout-midtrans] Gagal menyimpan pesanan:", err);
    return NextResponse.json(
      {
        error:
          "Permintaan pendaftaran sedang diproses. Tunggu beberapa detik lalu muat ulang halaman.",
      },
      { status: 409 }
    );
  }

  // Step 5: Create Midtrans Snap transaction (24h expiry + persistent /bayar callbacks)
  try {
    const snap = await createMidtransSnapTransaction({
      orderId,
      accessToken,
      amount: selectedPlan.amount,
      itemId: `${courseSlug}-${selectedPlan.tier}`,
      itemName: selectedPlan.title,
      customerName: name,
      customerEmail: email,
      customerPhone: phoneNormalized,
      expiryHours: ORDER_EXPIRY_HOURS,
      paymentMethod: body.paymentMethod || "all",
    });

    await query(
      `UPDATE orders SET snap_token = $2, snap_redirect_url = $3, updated_at = NOW() WHERE id = $1`,
      [orderId, snap.token, snap.redirectUrl]
    );

    const invoicePath = buildInvoicePath(orderId, accessToken);
    const fullInvoiceUrl = `${cfg.marketingUrl}${invoicePath}`;

    // Step 6: Immediately send persistent invoice email (bounded by 5s wait so checkout stays snappy)
    const invoiceEmailSent = await Promise.race<boolean>([
      sendPaymentInvoiceEmail({
        to: email,
        name,
        planLabel: selectedPlan.title,
        orderId,
        amount: selectedPlan.amount,
        expiresAtIso,
        invoiceUrl: fullInvoiceUrl,
        isSandbox: cfg.midtransEnv === "sandbox",
      }),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 5_000)),
    ]);

    if (invoiceEmailSent) {
      await query(
        `UPDATE orders
         SET invoice_email_sent = TRUE,
             invoice_email_sent_at = NOW(),
             updated_at = NOW()
         WHERE id = $1`,
        [orderId]
      );
    }

    const checkoutEventId = `ic_${orderId}`;
    void sendMetaCapiEvent({
      eventName: "InitiateCheckout",
      eventId: checkoutEventId,
      eventSourceUrl: `${cfg.marketingUrl}/checkout/${courseSlug}`,
      email,
      phone: phoneNormalized,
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

    const res = NextResponse.json({
      ok: true,
      resumed: false,
      orderId,
      amount: selectedPlan.amount,
      planLabel: selectedPlan.shortLabel,
      invoiceUrl: invoicePath,
      expiresAt: expiresAtIso,
      invoiceEmailSent,
      checkoutEventId,
      midtransEnv: cfg.midtransEnv,
    });
    attachOrderAuthCookie(req, res, orderId, accessToken);
    return res;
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
