import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { buildPublicMetadata } from "@/lib/seo";

export const metadata = buildPublicMetadata({
  title: "Kebijakan Privasi | Kidomido Teman Parenting",
  description:
    "Kebijakan privasi dan perlindungan data pribadi peserta Kidomido Teman Parenting, termasuk keamanan akun dan pemrosesan pembayaran melalui Midtrans.",
  path: "/kebijakan-privasi",
});

export default function KebijakanPrivasiPage() {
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
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Privasi &amp; Perlindungan Data
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744]">
                Kebijakan Privasi Kidomido
              </h1>
            </div>
          </div>

          <p className="text-xs text-[#5B6B8F]">
            Diperbarui: 16 Desember 2026 · Pengelola: <strong>PT Infinity Grup Indonesia (Kidomido)</strong>
          </p>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">1. Data yang Kami Kumpulkan</h2>
            <p>
              Saat Bunda dan Ayah mendaftar kelas atau waitlist, kami mengumpulkan nama, alamat email, nomor WhatsApp (opsional), serta data progres belajar, catatan pribadi, dan entri Food Journal yang Bunda dan Ayah simpan sendiri di ruang member. Kidomido <strong>tidak pernah menyimpan nomor kartu kredit atau kredensial rekening bank</strong>; seluruh pemrosesan pembayaran ditangani langsung oleh Midtrans berstandar PCI-DSS.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">2. Penggunaan Data &amp; Cookie</h2>
            <p>
              Data digunakan untuk memberikan akses ruang belajar, mengirim detail akun dan pemulihan password melalui email, menyinkronkan progres antar perangkat, serta mengukur efektivitas kampanye edukasi kami (termasuk melalui Meta Pixel &amp; Conversions API dengan hashing SHA-256). Kami tidak pernah menjual data pribadi orang tua kepada pihak ketiga mana pun.
            </p>
          </section>

          <section className="space-y-2.5 text-sm text-[#4A546B] leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#1A2744]">3. Hak Penghapusan &amp; Keamanan</h2>
            <p>
              Password akun disimpan dalam bentuk hash kriptografis satu arah (<code>scrypt</code>) dan sesi login dilindungi cookie <code>httpOnly</code> terenkripsi HTTPS. Bunda dan Ayah dapat meminta pembaruan atau penghapusan data akun kapan saja melalui halaman{" "}
              <Link href="/kontak" className="text-[#0E7C64] font-semibold">
                Kontak Kidomido
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
