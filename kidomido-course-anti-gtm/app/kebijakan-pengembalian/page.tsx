import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { WhatsAppHelpButton } from "@/app/components/course/LandingConversionKit";
import { buildPublicMetadata } from "@/lib/seo";

export const metadata = buildPublicMetadata({
  title: "Kebijakan Pengembalian Dana (Garansi 7 Hari) | Kidomido Teman Parenting",
  description:
    "Ketentuan Garansi Kepuasan 7 Hari (100% uang kembali) untuk pembelian kelas parenting di Kidomido serta cara pengajuan pengembalian dana.",
  path: "/kebijakan-pengembalian",
});

export default function KebijakanPengembalianPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-main" />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6B8F] hover:text-[#1A2744] no-underline mb-5"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Beranda Kidomido</span>
        </Link>

        <article className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Garansi Kepuasan 7 Hari
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744]">
                Kebijakan Pengembalian Dana (Refund)
              </h1>
            </div>
          </div>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">
              1. Garansi Kepuasan 7 Hari: 100% Uang Kembali
            </h2>
            <p>
              Kidomido berkomitmen menghadirkan materi parenting yang praktis, tenang, dan sesuai pedoman ilmiah. Jika dalam{" "}
              <strong>7 hari kalender sejak tanggal pembayaran berhasil</strong> Bunda dan Ayah merasa kelas yang dibeli tidak sesuai atau belum membantu, Bunda dan Ayah berhak mengajukan pengembalian dana <strong>100%</strong> dengan ketentuan wajar berikut:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Pengajuan dilakukan maksimal <strong>7 hari kalender</strong> sejak transaksi lunas.</li>
              <li>Progres penyelesaian materi di akun member belum melebihi <strong>25%</strong> dari total unit kelas dan belum menerbitkan sertifikat kelulusan.</li>
              <li>Untuk mencegah penyalahgunaan berkas digital, seluruh paket worksheet PDF A4 belum diunduh seluruhnya.</li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">
              2. Pengembalian Tanpa Syarat Progres
            </h2>
            <p>
              Pengembalian dana 100% juga selalu berlaku tanpa syarat progres apabila terjadi:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Pembayaran ganda (double charge)</strong> untuk produk dan email yang sama.</li>
              <li>Kendala teknis dari sistem Kidomido yang menyebabkan peserta tidak dapat mengakses materi dan tidak terselesaikan dalam 3×24 jam kerja.</li>
            </ul>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">
              3. Cara Mengajukan Pengembalian Dana
            </h2>
            <p>
              Kirimkan <strong>nomor pesanan (<code>KM-...</code>)</strong>, alamat email pembelian, dan alasan singkat melalui WhatsApp Admin atau email di halaman{" "}
              <Link href="/kontak" className="text-[#0E7C64] font-semibold">
                Kontak Kidomido
              </Link>
              . Setelah disetujui, akses kelas dinonaktifkan dan dana dikembalikan ke rekening/e-wallet asal dalam <strong>3–7 hari kerja</strong>.
            </p>
            <div className="pt-2">
              <WhatsAppHelpButton
                variant="soft"
                label="Hubungi Admin via WhatsApp"
                message="Halo Admin Kidomido, saya ingin menanyakan mengenai Garansi Kepuasan 7 Hari / pengembalian dana."
              />
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
