import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";

export const dynamic = "force-dynamic";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  if (!orderId || orderId.length > 80) {
    return NextResponse.json({ error: "Order ID tidak valid." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database belum terhubung." }, { status: 503 });
  }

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

  if (res.rows.length === 0) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const row = res.rows[0];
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
