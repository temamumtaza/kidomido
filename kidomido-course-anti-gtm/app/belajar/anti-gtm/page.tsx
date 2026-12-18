import React from "react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";
import { getAntiGtmPricing } from "@/lib/server/midtrans";
import { AntiGtmCourseDetailClient } from "@/app/kelas/anti-gtm/AntiGtmAccessBox";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ruang Kelas Anti-GTM | Kidomido LMS",
  description:
    "Halaman utama Kursus Anti-GTM di ruang belajar member Kidomido: daftar modul & progres per unit, alat praktik, daftar pustaka, dan sertifikat.",
};

export default async function BelajarAntiGtmPage() {
  const livePricing = await getAntiGtmPricing();

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader variant="lms" />
      <AntiGtmCourseDetailClient surface="lms" livePricing={livePricing} />
      <LmsFooter />
    </div>
  );
}
