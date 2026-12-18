import { NextRequest, NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import {
  resolveOrderAccessToken,
  verifyOrderAccessToken,
} from "@/lib/server/identity";
import {
  cancelPendingOrderSafely,
  loadOrderById,
} from "@/lib/server/order-reconcile";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  if (!orderId || orderId.length > 80) {
    return NextResponse.json({ error: "Nomor pesanan tidak valid." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Layanan sedang dalam pemeliharaan. Coba lagi sebentar." },
      { status: 503 }
    );
  }

  let body: { token?: string } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {
    // Allow cookie-based auth
  }

  const existing = await loadOrderById(orderId);
  if (!existing) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const providedToken = resolveOrderAccessToken(
    req,
    existing.id,
    body.token || req.nextUrl.searchParams.get("t")
  );
  if (!verifyOrderAccessToken(existing.access_token, providedToken)) {
    return NextResponse.json(
      { error: "Tidak memiliki izin untuk membatalkan pesanan ini." },
      { status: 403 }
    );
  }

  const result = await cancelPendingOrderSafely(existing.id);

  if (result.outcome === "already_paid") {
    return NextResponse.json(
      {
        ok: false,
        alreadyPaid: true,
        status: "paid",
        error: "Pembayaran pesanan ini sudah diterima sehingga tidak dapat dibatalkan.",
      },
      { status: 409 }
    );
  }

  if (result.outcome === "error") {
    return NextResponse.json(
      { error: "Gagal membatalkan tagihan di Midtrans saat ini. Coba beberapa saat lagi." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    status: result.order?.status || "cancel",
  });
}
