import React from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";

export default function CheckoutGagalPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-main" />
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
            Tenang, Bunda/Ayah — tidak ada tagihan yang dipotong jika pembayaran belum berhasil. Bunda/Ayah bisa mencoba mengulangi pendaftaran kapan saja atau menghubungi tim dukungan Kidomido bila mengalami kendala di metode pembayaran.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/kelas/anti-gtm"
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
              <span>Hubungi Bantuan</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
