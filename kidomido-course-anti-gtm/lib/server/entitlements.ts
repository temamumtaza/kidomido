import "server-only";
import { withTransaction } from "./db";
import { generateTempPassword, hashPassword, normalizeEmail } from "./auth";
import { normalizeWhatsApp } from "./identity";
import { getServerConfig } from "./env";
import { sendPaymentReceiptEmail } from "./email";
import { sendMetaCapiEvent } from "./meta-capi";

export interface OrderSettlementResult {
  alreadyPaid: boolean;
  userId: number;
  email: string;
  isNewAccount: boolean;
  welcomeEmailSent: boolean;
  metaPurchaseSent: boolean;
}

/**
 * Atomically settle a paid Midtrans order:
 * 1. Lock order row (FOR UPDATE) so duplicate webhooks are 100% idempotent
 * 2. Upsert user (if new buyer: create with scrypt-hashed temporary password & must_set_password=TRUE)
 * 3. Upsert entitlement (upgrades extra_tools TRUE if buyer purchases extra tier)
 * 4. Send email with temporary password & login link to learn.kidomido.id/login
 * 5. Fire deduplicated Meta CAPI Purchase event (event_id = orderId)
 */
export async function settlePaidOrder(params: {
  orderId: string;
  midtransTransactionId: string;
  midtransPaymentType: string;
}): Promise<OrderSettlementResult | null> {
  const cfg = getServerConfig();

  const txResult = await withTransaction(async (client) => {
    const orderRes = await client.query<{
      id: string;
      email: string;
      name: string;
      phone: string;
      course_slug: string;
      plan_tier: string;
      extra_tools: boolean;
      amount: number;
      status: string;
      attribution: Record<string, unknown> | null;
      meta_purchase_sent: boolean;
      welcome_email_sent: boolean;
    }>(
      `SELECT id, email, name, phone, course_slug, plan_tier, extra_tools, amount,
              status, attribution, meta_purchase_sent, welcome_email_sent
       FROM orders
       WHERE id = $1
       FOR UPDATE`,
      [params.orderId]
    );

    if (orderRes.rows.length === 0) return null;
    const order = orderRes.rows[0];
    const email = normalizeEmail(order.email);

    if (order.status === "paid") {
      const existingUser = await client.query<{ id: number }>(
        `SELECT id FROM users WHERE email = $1 LIMIT 1`,
        [email]
      );
      return {
        alreadyPaid: true,
        userId: existingUser.rows[0]?.id ?? 0,
        email,
        name: order.name,
        phone: order.phone,
        courseSlug: order.course_slug,
        planTier: order.plan_tier,
        extraTools: order.extra_tools,
        amount: order.amount,
        attribution: order.attribution ?? {},
        isNewAccount: false,
        tempPassword: undefined as string | undefined,
        needWelcomeEmail: false,
        needMetaPurchase: false,
      };
    }

    // Mark order paid
    await client.query(
      `UPDATE orders
       SET status = 'paid',
           midtrans_transaction_id = $2,
           midtrans_payment_type = $3,
           paid_at = NOW(),
           updated_at = NOW()
       WHERE id = $1`,
      [order.id, params.midtransTransactionId, params.midtransPaymentType]
    );

    // Find or create user account
    const phoneNorm = normalizeWhatsApp(order.phone || "");
    const userRes = await client.query<{
      id: number;
      name: string;
      phone_normalized: string;
    }>(
      `SELECT id, name, phone_normalized FROM users WHERE email = $1 LIMIT 1`,
      [email]
    );

    let userId: number;
    let isNewAccount = false;
    let tempPassword: string | undefined;

    if (userRes.rows.length === 0) {
      isNewAccount = true;
      tempPassword = generateTempPassword();
      const pwHash = await hashPassword(tempPassword);
      const inserted = await client.query<{ id: number }>(
        `INSERT INTO users (email, name, phone, phone_normalized, password_hash, must_set_password, email_verified_at)
         VALUES ($1, $2, $3, $4, $5, TRUE, NOW())
         RETURNING id`,
        [email, order.name.trim(), order.phone.trim(), phoneNorm, pwHash]
      );
      userId = inserted.rows[0].id;
    } else {
      userId = userRes.rows[0].id;
      await client.query(
        `UPDATE users
         SET name = CASE WHEN $2 <> '' AND name = '' THEN $2 ELSE name END,
             phone = CASE WHEN $3 <> '' AND phone = '' THEN $3 ELSE phone END,
             phone_normalized = CASE WHEN $4 <> '' AND phone_normalized = '' THEN $4 ELSE phone_normalized END,
             email_verified_at = COALESCE(email_verified_at, NOW()),
             updated_at = NOW()
         WHERE id = $1`,
        [userId, order.name.trim(), order.phone.trim(), phoneNorm]
      );
    }

    // Grant or upgrade entitlement (extra_tools never downgraded)
    await client.query(
      `INSERT INTO entitlements (user_id, course_slug, plan_tier, extra_tools, order_id, granted_at, revoked_at)
       VALUES ($1, $2, $3, $4, $5, NOW(), NULL)
       ON CONFLICT (user_id, course_slug) DO UPDATE
       SET extra_tools = entitlements.extra_tools OR EXCLUDED.extra_tools,
           plan_tier = CASE
             WHEN entitlements.extra_tools OR EXCLUDED.extra_tools THEN 'extra'
             ELSE EXCLUDED.plan_tier
           END,
           order_id = EXCLUDED.order_id,
           revoked_at = NULL`,
      [userId, order.course_slug, order.plan_tier, order.extra_tools, order.id]
    );

    return {
      alreadyPaid: false,
      userId,
      email,
      name: order.name,
      phone: order.phone,
      courseSlug: order.course_slug,
      planTier: order.plan_tier,
      extraTools: order.extra_tools,
      amount: order.amount,
      attribution: order.attribution ?? {},
      isNewAccount,
      tempPassword,
      needWelcomeEmail: !order.welcome_email_sent,
      needMetaPurchase: !order.meta_purchase_sent,
    };
  });

  if (!txResult) return null;

  let welcomeEmailSent = false;
  let metaPurchaseSent = false;

  if (txResult.needWelcomeEmail) {
    const planLabel = txResult.extraTools
      ? "Kursus Anti-GTM Kidomido + Ekstra Tools"
      : "Kursus Anti-GTM Kidomido (Paket Belajar)";

    try {
      welcomeEmailSent = await sendPaymentReceiptEmail({
        to: txResult.email,
        name: txResult.name,
        tempPassword: txResult.tempPassword,
        isNewAccount: txResult.isNewAccount,
        planLabel,
        orderId: params.orderId,
        amount: txResult.amount,
        midtransTransactionId: params.midtransTransactionId,
        midtransPaymentType: params.midtransPaymentType,
        paidAtIso: new Date().toISOString(),
        extraTools: txResult.extraTools,
        isSandbox: cfg.midtransEnv === "sandbox",
        lmsLoginUrl: `${cfg.lmsUrl}/login`,
      });
    } catch (err) {
      console.error("[entitlements] Gagal kirim email bukti bayar (tidak menggagalkan settlement):", err);
      welcomeEmailSent = false;
    }

    if (welcomeEmailSent) {
      await withTransaction(async (c) => {
        await c.query(
          `UPDATE orders
           SET welcome_email_sent = TRUE,
               receipt_email_sent_at = NOW(),
               updated_at = NOW()
           WHERE id = $1`,
          [params.orderId]
        );
      });
    }
  }

  if (txResult.needMetaPurchase) {
    const attr = txResult.attribution as Record<string, string | undefined>;
    metaPurchaseSent = await sendMetaCapiEvent({
      eventName: "Purchase",
      eventId: params.orderId,
      eventSourceUrl: `${cfg.marketingUrl}/kelas/${txResult.courseSlug}`,
      email: txResult.email,
      phone: txResult.phone,
      name: txResult.name,
      ip: attr.ip,
      userAgent: attr.userAgent,
      fbp: attr.fbp,
      fbc: attr.fbc,
      customData: {
        currency: "IDR",
        value: txResult.amount,
        content_ids: [txResult.courseSlug],
        content_type: "product",
        content_name: txResult.extraTools
          ? "Kursus Anti-GTM + Ekstra Tools"
          : "Kursus Anti-GTM (Paket Belajar)",
        order_id: params.orderId,
      },
    });

    if (metaPurchaseSent) {
      await withTransaction(async (c) => {
        await c.query(
          `UPDATE orders SET meta_purchase_sent = TRUE, updated_at = NOW() WHERE id = $1`,
          [params.orderId]
        );
      });
    }
  }

  return {
    alreadyPaid: txResult.alreadyPaid,
    userId: txResult.userId,
    email: txResult.email,
    isNewAccount: txResult.isNewAccount,
    welcomeEmailSent,
    metaPurchaseSent,
  };
}
