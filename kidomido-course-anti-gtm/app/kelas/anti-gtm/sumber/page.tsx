import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";
import { getAllBibliographySources } from "@/lib/mdx";
import { SourcesBrowser } from "./SourcesBrowser";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const metadata = {
  title: "Daftar Pustaka Ilmiah | Kursus Anti-GTM Kidomido",
  description:
    "Kumpulan seluruh pedoman resmi (WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, CDC) dan publikasi klinis terverifikasi yang dirujuk dalam Kursus Anti-GTM.",
  robots: NOINDEX_ROBOTS,
};

export default function SourcesPage() {
  const sources = getAllBibliographySources();

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6B8F]"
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
          <span className="font-semibold text-[#1A2744]">Daftar Pustaka</span>
        </nav>

        <header className="mb-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            DAFTAR PUSTAKA TERVERIFIKASI · KURSUS ANTI-GTM
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
            Sumber Ilmiah & Pedoman Klinis
          </h1>
          <p className="text-sm sm:text-base text-[#4A546B] mt-1 max-w-2xl">
            Setiap angka dan rekomendasi di kelas Anti-GTM merujuk langsung pada pedoman resmi dan studi klinis berikut.
          </p>
        </header>

        <SourcesBrowser sources={sources} />
      </main>
      <LmsFooter />
    </div>
  );
}
