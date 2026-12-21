import React from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Clock, Mail, MessageCircle } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import {
  SUPPORT_EMAIL,
  formatWhatsAppDisplay,
  getSupportEmailHref,
  getWhatsAppSupportUrl,
} from "@/lib/support";
import { buildPublicMetadata } from "@/lib/seo";

export const metadata = buildPublicMetadata({
  title: "Kontak & Bantuan | Kidomido Teman Parenting",
  description:
    "Hubungi tim dukungan Kidomido Teman Parenting melalui WhatsApp Admin atau email cs@kidomido.id untuk pertanyaan kelas, bantuan pembayaran, akses member, dan Garansi 7 Hari.",
  path: "/kontak",
});

export default function KontakPage() {
  const waDisplay = formatWhatsAppDisplay();
  const waHref = getWhatsAppSupportUrl(
    "Halo Admin Kidomido, saya butuh bantuan mengenai kelas Kidomido."
  );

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

        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-10 shadow-sm space-y-6">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
              Layanan Bantuan Member &amp; Calon Peserta
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-1">
              Hubungi Tim Kidomido
            </h1>
            <p className="text-sm text-[#4A546B] mt-2 leading-relaxed">
              Ada pertanyaan sebelum membeli, kendala pembayaran QRIS/VA, email akses belum masuk, atau pengajuan Garansi 7 Hari? Tim kami siap membantu Bunda dan Ayah.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#12977A]/30 bg-[#D5F1E8]/35 p-5 space-y-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#12977A] text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-base font-bold text-[#1A2744]">
                WhatsApp Admin
              </h2>
              <p className="text-sm">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-bold text-[#0E7C64] hover:underline"
                >
                  {waDisplay}
                </a>
              </p>
              <p className="text-xs text-[#4A546B]">
                Respon tercepat untuk pertanyaan paket &amp; bantuan pembayaran.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E7E5DD] bg-[#F6F7F4] p-5 space-y-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D5F1E8] text-[#0E7C64]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-base font-bold text-[#1A2744]">
                Email Dukungan
              </h2>
              <p className="text-sm text-[#4A546B]">
                <a
                  href={getSupportEmailHref("Bantuan Kidomido")}
                  className="font-semibold text-[#0E7C64] hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <p className="text-xs text-[#5B6B8F]">
                Sertakan nomor pesanan (<code>KM-...</code>) dan email pendaftaran.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E7E5DD] bg-[#F6F7F4] p-5 space-y-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8EBF2] text-[#45557A]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-base font-bold text-[#1A2744]">
                Jam Operasional
              </h2>
              <p className="text-sm text-[#4A546B]">Senin – Sabtu · 09.00 – 17.00 WIB</p>
              <p className="text-xs text-[#5B6B8F]">
                Ruang belajar <code>learn.kidomido.id</code> aktif 24 jam.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E5DD] bg-white p-5 flex items-start gap-3">
            <Building2 className="h-5 w-5 shrink-0 text-[#5B6B8F] mt-0.5" aria-hidden="true" />
            <div className="text-xs text-[#5B6B8F] leading-relaxed">
              <strong className="text-[#1A2744] font-display text-sm block mb-0.5">
                Identitas Pengelola
              </strong>
              Kidomido Teman Parenting dikelola oleh <strong>PT Infinity Grup Indonesia</strong> · Instagram &amp; Facebook resmi: <code>@kidomido.id</code>.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
