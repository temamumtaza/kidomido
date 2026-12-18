import React from "react";
import Link from "next/link";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { PromoAnnouncementBar } from "@/app/components/course/LandingConversionKit";
import { getAntiGtmPricing } from "@/lib/server/midtrans";
import { SUPPORT_EMAIL, getSupportEmailHref } from "@/lib/support";
import { AntiGtmCourseDetailClient } from "./AntiGtmAccessBox";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kursus Anti-GTM | Kidomido Teman Parenting",
  description:
    "Akhiri drama GTM dan pahami penyebab si kecil susah makan tanpa suap paksa. 5 modul, 21 unit (11 video inti + 10 panduan interaktif), 6 alat praktik, 4 worksheet PDF A4, dan 106 sumber ilmiah WHO dan IDAI. Harga perdana mulai Rp 109.000 dengan Garansi 7 Hari.",
};

export default async function AntiGtmSalesLandingPage() {
  const livePricing = await getAntiGtmPricing();

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <PromoAnnouncementBar
        href="#paket"
        ctaLabel="Lihat Paket"
        message={`Harga Perdana Kursus Anti-GTM: Hemat s.d. 57% (Mulai Rp ${livePricing.basic.amount.toLocaleString("id-ID")})`}
      />
      <CourseHeader variant="landing-product" />
      <AntiGtmCourseDetailClient surface="marketing" livePricing={livePricing} />
      <footer className="border-t border-[#E7E5DD] bg-white pt-8 pb-24 sm:pb-20 text-center text-xs text-[#4A546B] px-4">
        <p className="font-display font-semibold text-[#1A2744] mb-1">
          Kidomido · Teman Parenting Ilmiah (@kidomido.id)
        </p>
        <p className="mb-2">
          Kontak bantuan:{" "}
          <a
            href={getSupportEmailHref("Bantuan Kursus Anti-GTM")}
            className="font-display font-semibold text-[#0E7C64] hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p className="mb-3 max-w-xl mx-auto">
          Konten ini disusun untuk tujuan edukasi orang tua dan bukan pengganti pemeriksaan medis langsung oleh dokter spesialis anak.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-[#5B6B8F]">
          <Link href="/syarat-ketentuan" className="hover:text-[#1A2744] no-underline">
            Syarat &amp; Ketentuan
          </Link>
          <Link href="/kebijakan-privasi" className="hover:text-[#1A2744] no-underline">
            Kebijakan Privasi
          </Link>
          <Link href="/kebijakan-pengembalian" className="hover:text-[#1A2744] no-underline">
            Kebijakan Pengembalian (Garansi 7 Hari)
          </Link>
          <Link href="/kontak" className="hover:text-[#1A2744] no-underline">
            Kontak &amp; Bantuan
          </Link>
        </div>
      </footer>
    </div>
  );
}
