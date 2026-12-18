import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { consumePasswordResetToken } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan atur ulang password sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  let body: { token?: string; newPassword?: string; confirmPassword?: string };
  try {
    body = (await req.json()) as {
      token?: string;
      newPassword?: string;
      confirmPassword?: string;
    };
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const token = (body.token || "").trim();
  const newPassword = (body.newPassword || "").trim();
  const confirmPassword = (body.confirmPassword || "").trim();

  if (!token) {
    return NextResponse.json(
      { error: "Tautan atur ulang password tidak lengkap. Silakan buka kembali tautan dari email." },
      { status: 400 }
    );
  }
  if (newPassword.length < 8) {
    return NextResponse.json(
      { error: "Password baru minimal 8 karakter." },
      { status: 400 }
    );
  }
  if (newPassword.length > 128) {
    return NextResponse.json({ error: "Password maksimal 128 karakter." }, { status: 400 });
  }
  if (newPassword !== confirmPassword) {
    return NextResponse.json({ error: "Konfirmasi password tidak cocok." }, { status: 400 });
  }

  const result = await consumePasswordResetToken(token, newPassword);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    email: result.email,
    message: "Password berhasil diperbarui. Silakan masuk menggunakan password baru.",
  });
}
