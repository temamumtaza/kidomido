import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { getAntiGtmPricing } from "@/lib/server/midtrans";
import { AntiGtmCourseDetailClient } from "./AntiGtmAccessBox";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kursus Anti-GTM — Kidomido Kelas Parenting",
  description:
    "Halaman utama Kursus Anti-GTM: daftar modul & progres per unit, 6 alat praktik, 4 worksheet PDF A4, dan 106 sumber ilmiah WHO, IDAI, AAP, ESPGHAN, & AAPD.",
};

export default async function AntiGtmDetailPage() {
  const hdrs = await headers();
  const rawSurface = hdrs.get("x-km-surface");
  const surface: "marketing" | "lms" | "hybrid" =
    rawSurface === "marketing" || rawSurface === "lms" ? rawSurface : "hybrid";

  const livePricing = await getAntiGtmPricing();

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />
      <AntiGtmCourseDetailClient surface={surface} livePricing={livePricing} />
      <footer className="border-t border-[#E7E5DD] bg-white py-8 text-center text-xs text-[#4A546B] px-4">
        <p className="font-display font-semibold text-[#1A2744] mb-1">
          Kidomido · Kelas Parenting Berbasis Bukti Ilmiah (@kidomido.id)
        </p>
        <p className="mb-3">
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
            Kebijakan Pengembalian
          </Link>
          <Link href="/kontak" className="hover:text-[#1A2744] no-underline">
            Kontak &amp; Bantuan
          </Link>
        </div>
      </footer>
    </div>
  );
}
