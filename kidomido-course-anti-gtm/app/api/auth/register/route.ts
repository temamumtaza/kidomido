import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import {
  checkRateLimit,
  createEmailVerificationToken,
  hashPassword,
  normalizeEmail,
} from "@/lib/server/auth";
import { getServerConfig } from "@/lib/server/env";
import { normalizeWhatsApp } from "@/lib/server/identity";
import { sendAccountVerificationEmail } from "@/lib/server/email";
import { extractRequestMeta } from "@/lib/server/request-meta";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan pendaftaran akun sedang dalam pemeliharaan. Coba lagi sebentar ya, Bunda." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`register:ip:${meta.ip || "local"}`, 10, 900);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan pendaftaran. Tunggu 15 menit lalu coba lagi ya, Bunda." },
      { status: 429 }
    );
  }

  let body: {
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = normalizeEmail(body.email || "");
  const phone = (body.phone || "").trim();
  const phoneNormalized = phone ? normalizeWhatsApp(phone) : "";
  const password = (body.password || "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Isi nama lengkap Bunda atau Ayah minimal 2 huruf." },
      { status: 400 }
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Masukkan alamat email aktif yang valid." },
      { status: 400 }
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password minimal 8 karakter agar akun Bunda aman." },
      { status: 400 }
    );
  }

  const emailLimit = await checkRateLimit(`register:email:${email}`, 5, 900);
  if (!emailLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan untuk email ini. Tunggu beberapa menit ya, Bunda." },
      { status: 429 }
    );
  }

  const existing = await query<{
    id: number;
    email_verified_at: string | null;
  }>(
    `SELECT id, email_verified_at FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );

  if (existing.rows.length > 0) {
    const row = existing.rows[0];
    if (!row.email_verified_at) {
      return NextResponse.json(
        {
          ok: false,
          code: "UNVERIFIED_ACCOUNT",
          error:
            "Email ini sudah terdaftar namun belum diverifikasi. Silakan periksa kotak masuk Bunda atau kirim ulang email verifikasi.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_EXISTS",
        error:
          "Alamat email ini sudah terdaftar di Kidomido. Silakan masuk ke akun Bunda atau gunakan menu Lupa Password.",
      },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);
  const inserted = await query<{ id: number }>(
    `INSERT INTO users (email, name, phone, phone_normalized, password_hash, must_set_password, email_verified_at)
     VALUES ($1, $2, $3, $4, $5, FALSE, NULL)
     RETURNING id`,
    [email, name, phone, phoneNormalized, passwordHash]
  );
  const userId = inserted.rows[0].id;

  // Send verification email via noreply@kidomido.id.
  // Delivery failure is logged only and MUST NEVER fail registration.
  let verificationEmailSent = false;
  try {
    const rawToken = await createEmailVerificationToken(userId);
    const cfg = getServerConfig();
    const verifyUrl = `${cfg.lmsUrl}/verifikasi-email?token=${encodeURIComponent(rawToken)}`;
    verificationEmailSent = await sendAccountVerificationEmail({
      to: email,
      name,
      verifyUrl,
    });
  } catch (err) {
    console.error("[auth-register] Gagal mengirim email verifikasi (akun tetap dibuat):", err);
    verificationEmailSent = false;
  }

  return NextResponse.json(
    {
      ok: true,
      email,
      verificationEmailSent,
      message: verificationEmailSent
        ? "Akun berhasil dibuat. Kami telah mengirim tautan verifikasi ke email Bunda. Periksa kotak masuk atau folder Spam/Promosi."
        : "Akun berhasil dibuat. Jika email verifikasi belum masuk dalam beberapa menit, klik Kirim Ulang Verifikasi atau hubungi cs@kidomido.id.",
    },
    { status: 201 }
  );
}
