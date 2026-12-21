import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { ORDER_AUTH_COOKIE_NAME } from "@/lib/server/identity";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pembayaran Belum Selesai · Kidomido",
  robots: NOINDEX_ROBOTS,
};

async function readCookieToken(orderId: string): Promise<string> {
  try {
    const store = await cookies();
    const raw = store.get(ORDER_AUTH_COOKIE_NAME)?.value;
    if (!raw) return "";
    const parsed = JSON.parse(
      Buffer.from(raw, "base64url").toString("utf8")
    ) as Record<string, unknown>;
    const v = parsed?.[orderId];
    return typeof v === "string" ? v : "";
  } catch {
    return "";
  }
}

export default async function CheckoutGagalPage({
  searchParams,
}: {
  searchParams: Promise<{ order_id?: string }>;
}) {
  const sp = await searchParams;
  const orderId = (sp.order_id || "").trim();

  if (orderId) {
    const token = await readCookieToken(orderId);
    if (token) {
      redirect(
        `/bayar/${encodeURIComponent(orderId)}?t=${encodeURIComponent(token)}&from=midtrans`
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-product" />
      <main className="mx-auto max-w-xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE4E0] text-[#E5483F]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#E5483F]">
                Pembayaran Belum Selesai
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Transaksi dibatalkan atau kedaluwarsa
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed mb-6">
            Tenang, Bunda dan Ayah. Tidak ada tagihan yang dipotong jika pembayaran belum berhasil. Pendaftaran bisa diulang kapan saja, atau hubungi Admin Kidomido bila mengalami kendala pada metode pembayaran.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/checkout/anti-gtm"
              className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Coba Daftar Lagi</span>
            </Link>
            <Link
              href="/kontak"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Hubungi Admin Kidomido</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
