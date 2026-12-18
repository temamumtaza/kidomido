import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import { checkRateLimit } from "@/lib/server/auth";
import { getServerConfig } from "@/lib/server/env";
import { extractRequestMeta } from "@/lib/server/request-meta";
import { sendMetaCapiEvent } from "@/lib/server/meta-capi";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const meta = extractRequestMeta(req);
  if (isDatabaseConfigured()) {
    const ipLimit = await checkRateLimit(`waitlist:ip:${meta.ip || "local"}`, 20, 900);
    if (!ipLimit.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan. Coba lagi beberapa menit lagi ya." },
        { status: 429 }
      );
    }
  }

  let body: { courseSlug?: string; contact?: string; name?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Data formulir tidak terbaca. Muat ulang halaman lalu coba lagi." },
      { status: 400 }
    );
  }

  const courseSlug = (body.courseSlug || "").trim();
  const contact = (body.contact || "").trim();
  const name = (body.name || "").trim();

  if (!courseSlug || !contact || contact.length < 5) {
    return NextResponse.json(
      { error: "Masukkan alamat email atau nomor WhatsApp yang valid ya, Bunda dan Ayah." },
      { status: 400 }
    );
  }

  if (isDatabaseConfigured()) {
    await query(
      `INSERT INTO waitlist_leads (course_slug, contact, name, attribution)
       VALUES ($1, $2, $3, $4::jsonb)`,
      [
        courseSlug.slice(0, 80),
        contact.slice(0, 160),
        name.slice(0, 100),
        JSON.stringify({ ip: meta.ip, fbp: meta.fbp, fbc: meta.fbc, ...meta.utm }),
      ]
    );
  }

  const cfg = getServerConfig();
  const isEmail = contact.includes("@");
  const eventId = `lead_${crypto.randomBytes(8).toString("hex")}`;
  void sendMetaCapiEvent({
    eventName: "Lead",
    eventId,
    eventSourceUrl: `${cfg.marketingUrl}/kelas/${courseSlug}`,
    email: isEmail ? contact : undefined,
    phone: !isEmail ? contact : undefined,
    name,
    ip: meta.ip,
    userAgent: meta.userAgent,
    fbp: meta.fbp,
    fbc: meta.fbc,
    customData: {
      content_ids: [courseSlug],
      content_type: "product",
    },
  });

  return NextResponse.json({ ok: true, eventId });
}
