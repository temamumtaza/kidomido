"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BellRing,
  BookOpen,
  CheckCircle2,
  Lock,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { CATALOG_COURSES, CatalogCourse } from "@/lib/catalog";
import { getAllLessons } from "@/lib/curriculum";
import { useCourse } from "./CourseContext";

type FilterTab = "all" | "available" | "coming_soon";

export function CourseCatalogSection({price}:{price:string}) {
  const [filter, setFilter] = useState<FilterTab>("all");
  const { state, hydrated, isCourseOwned, isWaitlisted, toggleWaitlist } =
    useCourse();

  const totalAntiGtmLessons = getAllLessons().length;
  const doneAntiGtm = state.completedLessons.length;
  const pctAntiGtm = Math.round((doneAntiGtm / totalAntiGtmLessons) * 100);

  const filteredCourses = CATALOG_COURSES.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const availableCount = CATALOG_COURSES.filter(
    (c) => c.status === "available"
  ).length;
  const comingSoonCount = CATALOG_COURSES.filter(
    (c) => c.status === "coming_soon"
  ).length;

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            KATALOG KELAS KIDOMIDO · BELI TERPISAH PER KELAS
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
            Pilih kelas sesuai fase tumbuh kembang si kecil
          </h2>
          <p className="text-sm sm:text-base text-[#4A546B] mt-2 max-w-2xl">
            Setiap kelas berdiri sendiri dan dibeli satuan tanpa langganan bulanan. Kelas pertama (<strong>Kursus Anti-GTM</strong>) sudah siap dipelajari hari ini, sementara kelas lain dapat diikuti daftar tunggunya.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter status kelas"
          className="flex flex-wrap items-center gap-2"
        >
          {[
            { id: "all" as const, label: `Semua (${CATALOG_COURSES.length})` },
            { id: "available" as const, label: `Tersedia (${availableCount})` },
            {
              id: "coming_soon" as const,
              label: `Segera Hadir (${comingSoonCount})`,
            },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex min-h-[42px] items-center rounded-full px-4 font-display text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1A2744] text-white"
                    : "border border-[#E7E5DD] bg-white text-[#4A546B] hover:bg-[#E8EBF2] hover:text-[#1A2744]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCatalogCard
            key={course.slug}
            course={course.slug==="anti-gtm"?{...course,priceLabel:price}:course}
            owned={hydrated ? isCourseOwned(course.slug) : false}
            waitlisted={hydrated ? isWaitlisted(course.slug) : false}
            progressPct={course.slug === "anti-gtm" ? pctAntiGtm : 0}
            doneLessons={course.slug === "anti-gtm" ? doneAntiGtm : 0}
            onToggleWaitlist={() => toggleWaitlist(course.slug)}
          />
        ))}
      </div>
    </section>
  );
}

function CourseCatalogCard({
  course,
  owned,
  waitlisted,
  progressPct,
  doneLessons,
  onToggleWaitlist,
}: {
  course: CatalogCourse;
  owned: boolean;
  waitlisted: boolean;
  progressPct: number;
  doneLessons: number;
  onToggleWaitlist: () => void;
}) {
  const isAvailable = course.status === "available";

  return (
    <article
      className={`km-card flex flex-col justify-between overflow-hidden transition-shadow ${
        isAvailable
          ? "border-[#12977A]/35 shadow-[0_8px_28px_rgba(18,151,122,0.1)] hover:shadow-[0_14px_34px_rgba(18,151,122,0.16)]"
          : "bg-white/90 hover:shadow-md"
      }`}
    >
      <div>
        {/* Top Visual Header */}
        <div
          className={`relative flex items-center justify-between px-5 pt-5 pb-4 ${
            isAvailable ? "bg-[#D5F1E8]/45" : "bg-[#F6F7F4]"
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {isAvailable ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3 py-1 font-display text-[11px] font-bold text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {owned ? "Dimiliki · Aktif" : "Tersedia Sekarang"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBF2] px-3 py-1 font-display text-[11px] font-bold text-[#45557A]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Terkunci · Segera Hadir
              </span>
            )}
            <span className="rounded-full bg-white/90 px-2.5 py-1 font-display text-[11px] font-semibold text-[#5B6B8F]">
              {course.ageRange}
            </span>
          </div>

          <div
            className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xs ${
              !isAvailable ? "opacity-80 grayscale-[20%]" : ""
            }`}
          >
            <img
              src={course.illustration}
              alt={`Ilustrasi ${course.shortTitle}`}
              className="h-full w-full object-contain"
            />
            {!isAvailable && (
              <span
                className="absolute -bottom-1.5 -right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A2744] text-white shadow-xs"
                aria-hidden="true"
              >
                <Lock className="h-3 w-3" />
              </span>
            )}
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5">
          <div className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6B8F] mb-1">
            {course.category} · {course.modulesCount} Modul · {course.lessonsCount} Unit
          </div>

          <h3 className="font-display text-lg font-bold text-[#1A2744] leading-snug mb-2">
            <Link
              href={course.detailHref}
              className="text-[#1A2744] hover:text-[#0E7C64] no-underline transition-colors"
            >
              {course.shortTitle}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-[#4A546B] leading-relaxed mb-4">
            {course.description}
          </p>

          {/* Compact highlights */}
          <ul className="space-y-1.5 mb-4">
            {course.highlights.slice(0, 2).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-[#4A546B]"
              >
                <CheckCircle2
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                    isAvailable ? "text-[#12977A]" : "text-[#8A91A3]"
                  }`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Progress strip if available & owned */}
          {isAvailable && owned && (
            <div className="rounded-xl bg-[#F6F7F4] p-3 mb-2">
              <div className="flex items-center justify-between font-display text-[11px] font-semibold mb-1">
                <span className="text-[#4A546B]">Progres belajarmu</span>
                <span className="tabular-nums text-[#0E7C64]">
                  {doneLessons}/{course.lessonsCount} unit ({progressPct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E7E5DD]">
                <div
                  className="h-full rounded-full bg-[#12977A] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Price + Actions */}
      <div className="border-t border-[#EFEEE8] px-5 py-4 bg-white">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <div>
            <div className="font-display text-base font-bold text-[#1A2744] tabular-nums">
              {isAvailable ? (
                owned ? (
                  <span className="text-[#0E7C64]">Akses Penuh Aktif</span>
                ) : (
                  <>
                    {course.priceLabel}
                    {course.originalPriceLabel && (
                      <span className="ml-2 text-xs font-medium text-[#8A91A3] line-through">
                        {course.originalPriceLabel}
                      </span>
                    )}
                  </>
                )
              ) : (
                <span className="text-sm text-[#5B6B8F]">
                  {course.priceLabel}
                </span>
              )}
            </div>
            <div className="text-[11px] text-[#7A849A]">
              {course.accessModel}
            </div>
          </div>
        </div>

        {isAvailable ? (
          <div className="flex flex-col gap-2">
            <Link
              href={course.detailHref}
              className="km-btn-primary inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm no-underline"
            >
              {owned ? (
                <>
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Halaman Kelas</span>
                </>
              ) : (
                <>
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Lihat Detail & Beli Terpisah</span>
                </>
              )}
            </Link>
            {course.previewHref && (
              <a
                href={course.previewHref}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F6F7F4] px-3 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] transition-colors no-underline"
              >
                <span>{owned ? "Lanjut ke Ruang Belajar" : "Coba Preview Gratis (2 Unit)"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onToggleWaitlist}
              className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 font-display text-sm font-semibold transition-colors cursor-pointer ${
                waitlisted
                  ? "bg-[#D5F1E8] text-[#0E7C64] border border-[#12977A]/30"
                  : "bg-[#F6F7F4] text-[#1A2744] border border-[#E7E5DD] hover:bg-[#E8EBF2]"
              }`}
            >
              {waitlisted ? (
                <>
                  <BellRing className="h-4 w-4" aria-hidden="true" />
                  <span>Terdaftar di Waitlist</span>
                </>
              ) : (
                <>
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  <span>Ingatkan Saat Rilis</span>
                </>
              )}
            </button>
            <Link
              href={course.detailHref}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 font-display text-xs font-semibold text-[#5B6B8F] hover:bg-[#F6F7F4] hover:text-[#1A2744] transition-colors no-underline"
            >
              <span>Intip Rencana Kurikulum</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
