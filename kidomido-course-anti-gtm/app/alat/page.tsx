import React from "react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";
import { AdaptiveToolsHub } from "./AdaptiveToolsHub";

export const metadata = {
  title: "Alat Praktik Harian | Kidomido Teman Parenting",
  description:
    "Kotak alat praktik harian lintas kelas Kidomido yang otomatis menyesuaikan kelas yang Bunda dan Ayah miliki dan dapat diaktifkan atau disembunyikan sesuai fase usia si kecil.",
};

export default function GlobalToolsPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />
      <AdaptiveToolsHub />
      <LmsFooter />
    </div>
  );
}
