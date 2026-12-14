import React from "react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { AntiGtmCourseDetailClient } from "./AntiGtmAccessBox";

export const metadata = {
  title: "Kursus Anti-GTM — Kidomido Kelas Parenting",
  description:
    "Halaman utama Kursus Anti-GTM: daftar modul & progres per unit, 6 alat praktik, 4 worksheet PDF A4, dan 106 sumber ilmiah WHO, IDAI, AAP, ESPGHAN, & AAPD.",
};

import {account,guard} from "@/lib/shop";
export default async function AntiGtmDetailPage() {
  await guard();
  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />
      <AntiGtmCourseDetailClient plan={(await account())?.plan||null} />
      <footer className="border-t border-[#E7E5DD] bg-white py-8 text-center text-xs text-[#4A546B]">
        <p className="font-display font-semibold text-[#1A2744] mb-1">
          Kidomido · Kelas Parenting Berbasis Bukti Ilmiah (@kidomido)
        </p>
        <p>
          Konten ini disusun untuk tujuan edukasi orang tua dan bukan pengganti pemeriksaan medis langsung oleh dokter spesialis anak.
        </p>
      </footer>
    </div>
  );
}
