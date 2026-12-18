import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { consumeEmailVerificationToken } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan verifikasi sedang dalam pemeliharaan. Coba lagi sebentar." },
      { status: 503 }
    );
  }

  let body: { token?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak terbaca. Buka ulang tautan verifikasi dari email Bunda." },
      { status: 400 }
    );
  }

  const token = (body.token || "").trim();
  if (!token || token.length < 16) {
    return NextResponse.json(
      { error: "Tautan verifikasi tidak lengkap atau tidak valid." },
      { status: 400 }
    );
  }

  const result = await consumeEmailVerificationToken(token);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    email: result.email,
    name: result.name,
    message: "Email akun Bunda berhasil diverifikasi. Sekarang Bunda bisa langsung masuk ke ruang belajar Kidomido.",
  });
}
