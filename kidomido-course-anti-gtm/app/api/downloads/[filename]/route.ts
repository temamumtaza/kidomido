import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/server/auth";
import { isDatabaseConfigured } from "@/lib/server/db";

export const dynamic = "force-dynamic";

const ALLOWED_PDFS = new Set([
  "food-journal-7-hari.pdf",
  "checklist-red-flags.pdf",
  "jadwal-makan-per-usia.pdf",
  "rencana-aksi-14-hari.pdf",
]);

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!ALLOWED_PDFS.has(filename)) {
    return NextResponse.json({ error: "Berkas tidak ditemukan." }, { status: 404 });
  }

  // Enforce server-side member + extra_tools entitlement when DB is configured
  if (isDatabaseConfigured()) {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json(
        { error: "Silakan masuk ke akun member Kidomido untuk mengunduh lembar kerja PDF." },
        { status: 401 }
      );
    }
    if (!user.extraToolsCourses.includes("anti-gtm")) {
      return NextResponse.json(
        { error: "Paket 4 Worksheet PDF A4 tersedia pada varian Kursus Anti-GTM + Ekstra Tools." },
        { status: 403 }
      );
    }
  }

  const filePath = path.join(process.cwd(), "private-downloads", filename);
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Berkas PDF belum tersedia." }, { status: 404 });
  }

  const bytes = fs.readFileSync(filePath);
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
