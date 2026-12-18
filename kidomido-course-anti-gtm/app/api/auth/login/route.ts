import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import {
  attachSessionCookie,
  checkRateLimit,
  createSession,
  normalizeEmail,
  verifyPassword,
} from "@/lib/server/auth";
import { extractRequestMeta } from "@/lib/server/request-meta";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan masuk akun sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  const meta = extractRequestMeta(req);
  const ipLimit = await checkRateLimit(`login:ip:${meta.ip || "local"}`, 20, 900);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan masuk. Tunggu 15 menit lalu coba lagi ya, Bunda dan Ayah." },
      { status: 429 }
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = (await req.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const email = normalizeEmail(body.email || "");
  const password = (body.password || "").trim();

  if (!email || !email.includes("@") || !password) {
    return NextResponse.json(
      { error: "Masukkan alamat email dan password yang valid." },
      { status: 400 }
    );
  }

  const emailLimit = await checkRateLimit(`login:email:${email}`, 8, 900);
  if (!emailLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan gagal untuk akun ini. Gunakan menu Lupa Password atau coba lagi dalam 15 menit." },
      { status: 429 }
    );
  }

  const userRes = await query<{
    id: number;
    email: string;
    name: string;
    password_hash: string;
    must_set_password: boolean;
    email_verified_at: string | null;
  }>(
    `SELECT id, email, name, password_hash, must_set_password, email_verified_at
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [email]
  );

  if (userRes.rows.length === 0) {
    return NextResponse.json(
      { error: "Email atau password tidak sesuai, atau email ini belum memiliki kelas aktif." },
      { status: 401 }
    );
  }

  const user = userRes.rows[0];
  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return NextResponse.json(
      { error: "Email atau password tidak sesuai, atau email ini belum memiliki kelas aktif." },
      { status: 401 }
    );
  }

  const entRes = await query<{ course_slug: string; extra_tools: boolean }>(
    `SELECT course_slug, extra_tools
     FROM entitlements
     WHERE user_id = $1 AND revoked_at IS NULL`,
    [user.id]
  );

  // Self-registered accounts without an active purchase must verify email before logging in.
  // Paid members created via checkout are auto-verified upon settlement.
  if (entRes.rows.length === 0 && !user.email_verified_at && !user.must_set_password) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_UNVERIFIED",
        error:
          "Email akun Bunda belum diverifikasi. Klik tautan verifikasi di kotak masuk atau kirim ulang email verifikasi.",
      },
      { status: 403 }
    );
  }

  const rawToken = await createSession(user.id, {
    ip: meta.ip,
    userAgent: meta.userAgent,
  });

  const res = NextResponse.json({
    ok: true,
    mustSetPassword: user.must_set_password,
    user: {
      email: user.email,
      name: user.name,
      ownedCourses: entRes.rows.map((r) => r.course_slug),
      extraToolsCourses: entRes.rows.filter((r) => r.extra_tools).map((r) => r.course_slug),
    },
  });

  attachSessionCookie(res, rawToken);
  return res;
}
