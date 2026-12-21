import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { buildPublicMetadata } from "@/lib/seo";

export const metadata = buildPublicMetadata({
  title: "Syarat & Ketentuan | Kidomido Teman Parenting",
  description:
    "Syarat dan ketentuan layanan platform kelas parenting Kidomido yang dikelola PT Infinity Grup Indonesia, termasuk disclaimer medis, hak akses, dan kekayaan intelektual.",
  path: "/syarat-ketentuan",
});

export default function SyaratKetentuanPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-main" />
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
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EBF2] text-[#45557A]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F]">
                Dokumen Legal · Kidomido
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744]">
                Syarat &amp; Ketentuan Layanan
              </h1>
            </div>
          </div>

          <p className="text-xs text-[#5B6B8F]">
            Diperbarui: 16 Desember 2026 · Pengelola: <strong>PT Infinity Grup Indonesia (Kidomido)</strong>
          </p>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">1. Ruang Lingkup Layanan</h2>
            <p>
              Kidomido menyediakan kelas edukasi parenting digital sesuai pedoman ilmiah (termasuk Kursus Anti-GTM) yang dapat dibeli secara terpisah per kelas untuk akses pribadi melalui portal member di <code>learn.kidomido.id</code>.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">2. Disclaimer Medis Penting</h2>
            <p>
              Seluruh bacaan, video, alat hitung, dan lembar kerja PDF di Kidomido bersifat <strong>edukatif bagi orang tua</strong> dan <strong>bukan pengganti pemeriksaan, diagnosis, maupun tatalaksana medis langsung oleh Dokter Spesialis Anak (Sp.A)</strong> atau tenaga kesehatan berwenang. Bila si kecil menunjukkan tanda bahaya (<em>Red Flags</em>) pertumbuhan atau klinis, segera bawa ke fasilitas kesehatan terdekat.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">3. Pembelian, Akun &amp; Hak Akses</h2>
            <p>
              Pembayaran diproses secara resmi melalui gerbang pembayaran Midtrans. Setelah pembayaran berstatus lunas, akses kelas diberikan selamanya pada akun email yang didaftarkan saat pembelian (tanpa biaya langganan berulang). Akun bersifat pribadi untuk keluarga pembeli dan tidak diperkenankan untuk diperjualbelikan ulang atau disebarluaskan tanpa izin tertulis Kidomido.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">4. Hak Kekayaan Intelektual</h2>
            <p>
              Seluruh teks kurikulum, ilustrasi, lembar kerja PDF, kode alat interaktif, dan video pembelajaran adalah milik Kidomido dan dilindungi undang-undang hak cipta. Lembar kerja PDF diperbolehkan dicetak untuk penggunaan pribadi di rumah maupun sebagai bekal konsultasi dokter anak.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
