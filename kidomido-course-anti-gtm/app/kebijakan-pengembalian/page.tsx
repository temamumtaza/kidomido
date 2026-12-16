import React from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";

export const metadata = {
  title: "Kebijakan Pengembalian Dana — Kidomido Kelas Parenting",
};

export default function KebijakanPengembalianPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6B8F] hover:text-[#1A2744] no-underline mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Katalog Kidomido</span>
        </Link>

        <article className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF2C7] text-[#8A5F00]">
              <RefreshCw className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#8A5F00]">
                Transparansi Pembelian
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744]">
                Kebijakan Pengembalian Dana (Refund)
              </h1>
            </div>
          </div>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">1. Coba Preview Gratis Sebelum Membeli</h2>
            <p>
              Kidomido menyediakan akses <strong>Preview Gratis</strong> (Lesson 0.0 Trailer &amp; Cara Belajar, Lesson 1.1 Apa itu GTM?, serta Kalkulator Batas Susu Harian) agar Bunda dan Ayah dapat menilai langsung kualitas materi, gaya penyampaian, dan kenyamanan platform sebelum melakukan pembayaran.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">2. Ketentuan Produk Digital</h2>
            <p>
              Karena produk berbentuk kelas digital dan lembar kerja PDF yang aksesnya terbuka penuh seketika setelah pembayaran terkonfirmasi, pembelian yang sudah aktif umumnya <strong>tidak dapat dibatalkan</strong>, kecuali pada kondisi berikut:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Terjadi <strong>pembayaran ganda (double charge)</strong> untuk pesanan dan email yang sama.</li>
              <li>Kendala teknis dari sistem Kidomido yang menyebabkan peserta tidak dapat mengakses materi sama sekali dan tidak terselesaikan dalam 3×24 jam kerja.</li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">3. Cara Mengajukan Bantuan</h2>
            <p>
              Kirimkan nomor pesanan (<code>KM-...</code>), alamat email pembelian, dan bukti transaksi dalam maksimal 7 hari kalender melalui halaman{" "}
              <Link href="/kontak" className="text-[#0E7C64] font-semibold">
                Kontak Kidomido
              </Link>
              . Pengembalian dana yang disetujui diproses ke rekening asal dalam 5–10 hari kerja.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
