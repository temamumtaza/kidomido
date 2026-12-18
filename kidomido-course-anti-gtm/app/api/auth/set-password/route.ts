import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, hashPassword } from "@/lib/server/auth";
import { isDatabaseConfigured, query } from "@/lib/server/db";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan penyimpanan password sedang dalam pemeliharaan. Coba lagi beberapa saat lagi." },
      { status: 503 }
    );
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Sesi belum aktif. Silakan masuk terlebih dahulu." }, { status: 401 });
  }

  let body: { newPassword?: string; confirmPassword?: string };
  try {
    body = (await req.json()) as { newPassword?: string; confirmPassword?: string };
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const newPassword = (body.newPassword || "").trim();
  const confirmPassword = (body.confirmPassword || "").trim();

  if (newPassword.length < 8) {
    return NextResponse.json(
      { error: "Password baru minimal 8 karakter agar akun Bunda dan Ayah aman." },
      { status: 400 }
    );
  }
  if (newPassword.length > 128) {
    return NextResponse.json({ error: "Password terlalu panjang (maks. 128 karakter)." }, { status: 400 });
  }
  if (newPassword !== confirmPassword) {
    return NextResponse.json({ error: "Konfirmasi password tidak cocok." }, { status: 400 });
  }

  const newHash = await hashPassword(newPassword);
  await query(
    `UPDATE users
     SET password_hash = $1, must_set_password = FALSE, updated_at = NOW()
     WHERE id = $2`,
    [newHash, user.id]
  );

  return NextResponse.json({ ok: true });
}
