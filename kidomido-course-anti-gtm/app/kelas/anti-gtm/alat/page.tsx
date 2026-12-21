import React from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { FoodJournal } from "@/app/components/course/FoodJournal";
import { Calculator } from "@/app/components/course/Calculator";
import { ScheduleBuilder } from "@/app/components/course/ScheduleBuilder";
import { RedFlagChecker } from "@/app/components/course/RedFlagChecker";
import { FoodChainBuilder } from "@/app/components/course/FoodChainBuilder";
import { WorksheetDownloadsCard } from "@/app/components/course/WorksheetDownloadsCard";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata = {
  title: "Alat Praktik Kursus Anti-GTM | Kidomido",
  description:
    "Kumpulan alat praktik interaktif khusus Kursus Anti-GTM: Food Journal digital, Kalkulator Susu & Energi MPASI, Penyusun Jadwal Makan, Food Chaining, Red Flag Checker, dan 4 Worksheet PDF siap cetak.",
  robots: NOINDEX_ROBOTS,
};

export default function AntiGtmToolsPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6B8F]"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1 hover:text-[#1A2744] no-underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kelasku</span>
            </Link>
            <span>/</span>
            <Link
              href="/belajar/anti-gtm"
              className="hover:text-[#1A2744] no-underline"
            >
              Kursus Anti-GTM
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#1A2744]">Alat Praktik</span>
          </nav>

          <Link
            href="/alat"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E7E5DD] bg-white px-3.5 font-display text-xs font-semibold text-[#0E7C64] hover:bg-[#D5F1E8] transition-colors no-underline"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Atur di Alat Praktik Harian</span>
          </Link>
        </div>

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              ALAT PRAKTIK · KURSUS ANTI-GTM
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
              Semua alat meja makan di satu tempat
            </h1>
            <p className="text-sm sm:text-base text-[#4A546B] mt-1 max-w-2xl">
              Gunakan alat di bawah ini langsung dari HP atau laptop. Data Food Journal tersimpan otomatis di perangkat dan sinkron dengan halaman{" "}
              <Link href="/alat" className="font-semibold text-[#0E7C64] hover:underline">
                Alat Praktik Harian
              </Link>
              .
            </p>
          </div>
          <img
            src="/brand/illo-journal.svg"
            alt="Ilustrasi jurnal Kidomido"
            className="hidden sm:block h-24 w-24"
          />
        </header>

        <nav
          aria-label="Lompat ke alat"
          className="no-print flex flex-wrap gap-2 mb-6"
        >
          {[
            { href: "#food-journal", label: "Food Journal" },
            { href: "#kalkulator-susu", label: "Kalkulator Susu" },
            { href: "#kalkulator-mpasi", label: "Target Energi MPASI" },
            { href: "#jadwal-makan", label: "Penyusun Jadwal" },
            { href: "#red-flag-checker", label: "Red Flag Checker" },
            { href: "#food-chaining", label: "Food Chaining" },
            { href: "#worksheet-pdf", label: "Worksheet PDF (4)" },
          ].map((t) => (
            <a
              key={t.href}
              href={t.href}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#E7E5DD] bg-white px-4 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] no-underline"
            >
              {t.label}
            </a>
          ))}
        </nav>

        <div id="food-journal" className="scroll-mt-24">
          <FoodJournal />
        </div>
        <div id="kalkulator-susu" className="scroll-mt-24">
          <Calculator mode="milk-limit" />
        </div>
        <div id="kalkulator-mpasi" className="scroll-mt-24">
          <Calculator mode="mpasi-energy" />
        </div>
        <div id="jadwal-makan" className="scroll-mt-24">
          <ScheduleBuilder />
        </div>
        <div id="red-flag-checker" className="scroll-mt-24">
          <RedFlagChecker />
        </div>
        <div id="food-chaining" className="scroll-mt-24">
          <FoodChainBuilder />
        </div>
        <div id="worksheet-pdf" className="scroll-mt-24">
          <WorksheetDownloadsCard />
        </div>
      </main>
    </div>
  );
}
