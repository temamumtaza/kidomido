import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { ORDER_AUTH_COOKIE_NAME } from "@/lib/server/identity";
import { getLmsHref, getMarketingHref } from "@/lib/domains";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pembayaran Berhasil · Kidomido",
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

export default async function CheckoutSelesaiBridgePage({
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
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Cek Status Pembayaran
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Buka tautan tagihan dari email Bunda dan Ayah
              </h1>
            </div>
          </div>

          {orderId && (
            <div className="rounded-2xl bg-[#F6F7F4] p-4 text-sm text-[#4A546B]">
              <span className="text-xs text-[#5B6B8F]">Nomor Pesanan: </span>
              <strong className="font-mono text-[#1A2744]">{orderId}</strong>
            </div>
          )}

          <p className="text-sm text-[#4A546B] leading-relaxed">
            Demi keamanan data transaksi, tautan pengecekan status pesanan dikirim langsung ke email pembelian Bunda dan Ayah. Jika pembayaran sudah lunas, email kedua berisi <strong>password sementara</strong> juga sudah dikirim agar bisa langsung login ke ruang belajar.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={getLmsHref("/login")}
              className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <span>Masuk ke Ruang Belajar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={getMarketingHref("/kontak")}
              className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Hubungi Admin Kidomido
            </Link>
          </div>

          <div className="pt-4 border-t border-[#EFEEE8] flex items-center gap-2 text-xs text-[#5B6B8F]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
            <span>Transaksi diproses oleh PT Infinity Grup Indonesia melalui Midtrans.</span>
          </div>
        </div>
      </main>
    </div>
  );
}
