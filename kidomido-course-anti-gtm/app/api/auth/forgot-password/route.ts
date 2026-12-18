import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import {
  checkRateLimit,
  createPasswordResetToken,
  normalizeEmail,
} from "@/lib/server/auth";
import { getServerConfig } from "@/lib/server/env";
import { sendPasswordResetEmail } from "@/lib/server/email";
import { extractRequestMeta } from "@/lib/server/request-meta";

export const dynamic = "force-dynamic";

const NEUTRAL_OK_MESSAGE =
  "Jika email tersebut terdaftar sebagai member aktif Kidomido, tautan atur ulang password (berlaku 30 menit) telah kami kirim ke kotak masuk atau folder spam Bunda dan Ayah.";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan atur ulang password sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`forgot:ip:${meta.ip || "local"}`, 10, 900);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi dalam 15 menit ya, Bunda dan Ayah." },
      { status: 429 }
    );
  }

  let body: { email?: string };
  try {
    body = (await req.json()) as { email?: string };
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const email = normalizeEmail(body.email || "");
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400 });
  }

  const emailLimit = await checkRateLimit(`forgot:email:${email}`, 3, 900);
  if (!emailLimit.allowed) {
    // Still neutral to prevent account enumeration
    return NextResponse.json({ ok: true, message: NEUTRAL_OK_MESSAGE });
  }

  // Allow password reset for any registered Kidomido account (self-registered or buyer).
  const userRes = await query<{ id: number; email: string; name: string }>(
    `SELECT u.id, u.email, u.name
     FROM users u
     WHERE u.email = $1
     LIMIT 1`,
    [email]
  );

  if (userRes.rows.length > 0) {
    const user = userRes.rows[0];
    try {
      const rawToken = await createPasswordResetToken(user.id);
      const cfg = getServerConfig();
      const resetUrl = `${cfg.lmsUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;
      await sendPasswordResetEmail({
        to: user.email,
        name: user.name,
        resetUrl,
      });
    } catch (err) {
      console.error("[auth-forgot-password] Gagal kirim email reset password:", err);
    }
  }

  return NextResponse.json({ ok: true, message: NEUTRAL_OK_MESSAGE });
}
