import { NextResponse } from "next/server";
import { isDatabaseConfigured, query } from "@/lib/server/db";
import { getServerConfig } from "@/lib/server/env";

export const dynamic = "force-dynamic";

export async function GET() {
  const cfg = getServerConfig();
  let dbOk = false;

  if (isDatabaseConfigured()) {
    try {
      await query("SELECT 1");
      dbOk = true;
    } catch {
      dbOk = false;
    }
  }

  const healthy = !isDatabaseConfigured() || dbOk;
  return NextResponse.json(
    {
      ok: healthy,
      env: cfg.appEnv,
      db: isDatabaseConfigured() ? (dbOk ? "connected" : "error") : "not_configured",
      midtrans: {
        mode: cfg.midtransEnv,
        configured: Boolean(cfg.midtransServerKey),
      },
      smtp: Boolean(cfg.smtpHost && cfg.smtpUser && cfg.smtpPass),
      mail: {
        from: cfg.smtpFrom,
        support: cfg.supportEmail,
      },
      meta: {
        pixel: Boolean(cfg.metaPixelId),
        capi: Boolean(cfg.metaPixelId && cfg.metaCapiToken),
      },
      timestamp: new Date().toISOString(),
    },
    { status: healthy ? 200 : 503 }
  );
}
