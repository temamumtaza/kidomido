import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import {
  checkRateLimit,
  createEmailVerificationToken,
  normalizeEmail,
} from "@/lib/server/auth";
import { getServerConfig } from "@/lib/server/env";
import { sendAccountVerificationEmail } from "@/lib/server/email";
import { extractRequestMeta } from "@/lib/server/request-meta";

export const dynamic = "force-dynamic";

const NEUTRAL_MESSAGE =
  "Jika email tersebut terdaftar dan belum diverifikasi, tautan verifikasi baru (berlaku 24 jam) telah kami kirim ke kotak masuk Bunda.";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan verifikasi sedang dalam pemeliharaan. Coba lagi sebentar." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`resend-verify:ip:${meta.ip || "local"}`, 8, 900);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Tunggu beberapa menit lalu coba lagi ya, Bunda." },
      { status: 429 }
    );
  }

  let body: { email?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca." },
      { status: 400 }
    );
  }

  const email = normalizeEmail(body.email || "");
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400 });
  }

  const emailLimit = await checkRateLimit(`resend-verify:email:${email}`, 1, 60);
  if (!emailLimit.allowed) {
    return NextResponse.json(
      { error: "Email verifikasi baru saja dikirim. Tunggu 60 detik sebelum mengirim ulang." },
      { status: 429 }
    );
  }

  const res = await query<{
    id: number;
    email: string;
    name: string;
    email_verified_at: string | null;
  }>(
    `SELECT id, email, name, email_verified_at
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [email]
  );

  if (res.rows.length > 0 && !res.rows[0].email_verified_at) {
    const user = res.rows[0];
    try {
      const rawToken = await createEmailVerificationToken(user.id);
      const cfg = getServerConfig();
      const verifyUrl = `${cfg.lmsUrl}/verifikasi-email?token=${encodeURIComponent(rawToken)}`;
      await sendAccountVerificationEmail({
        to: user.email,
        name: user.name,
        verifyUrl,
      });
    } catch (err) {
      console.error("[auth-resend-verify] Gagal mengirim ulang email verifikasi:", err);
    }
  }

  return NextResponse.json({ ok: true, message: NEUTRAL_MESSAGE });
}
