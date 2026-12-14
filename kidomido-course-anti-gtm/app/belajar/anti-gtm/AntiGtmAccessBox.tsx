"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Library,
  Lock,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Unlock,
  Wrench,
} from "lucide-react";
import { COURSE_MODULES, getAllLessons, lessonHref } from "@/lib/curriculum";
import { getComingSoonCourses, getCourseBySlug } from "@/lib/catalog";
import { useCourse } from "@/app/components/course/CourseContext";

const MODULE_ILLOS: Record<number, string> = {
  0: "/brand/illo-video.svg",
  1: "/brand/illo-bowl.svg",
  2: "/brand/illo-puzzle.svg",
  3: "/brand/illo-sprout.svg",
  4: "/brand/illo-journal.svg",
  5: "/brand/illo-heart.svg",
  6: "/brand/illo-star.svg",
};

export function AntiGtmCourseDetailClient({plan}:{plan:string|null}) {
  const {
    state,
    hydrated,
    isCourseOwned,
    setCourseOwned,
    isLessonCompleted,
  } = useCourse();

  const course = getCourseBySlug("anti-gtm")!;
  const owned = hydrated ? isCourseOwned("anti-gtm") : false;
  const allLessons = getAllLessons();
  const doneTotal = state.completedLessons.length;
  const pctTotal = Math.round((doneTotal / allLessons.length) * 100);
  const posttestPassed = Boolean(state.quizScores["posttest-gtm"]?.passed);

  const resumeLesson =
    (state.lastVisited &&
      allLessons.find((l) => l.id === state.lastVisited?.lessonId)) ||
    allLessons.find((l) => !isLessonCompleted(l.id)) ||
    allLessons[0];



  /* =========================================================================
   * VIEW A: OWNED COURSE HOME (Kelasku -> Kursus Anti-GTM -> Kurikulum Modul)
   * ========================================================================= */
  if (owned) {
    return (
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        {/* Breadcrumb & Mode Preview Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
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
            <span className="font-semibold text-[#1A2744]">Kursus Anti-GTM</span>
          </nav>

        </div>

        {/* Course Home Hero & Continue Learning */}
        <section className="rounded-[24px] bg-[#1A2744] p-6 sm:p-8 text-white shadow-[0_18px_48px_rgba(26,39,68,0.16)] mb-8 grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                KELASKU · KURSUS ANTI-GTM
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-display text-xs font-medium text-[#E8EBF2]">
                6–36 Bulan · 5 Modul · 27 Unit
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold mb-2">
              {course.title}
            </h1>
            <p className="text-sm text-[#D5F1E8] mb-5 max-w-xl">
              Progres belajar Anda tersimpan otomatis di perangkat ini. Lanjutkan tepat dari lesson terakhir atau pilih modul di bawah.
            </p>

            <div className="mb-5 max-w-md">
              <div className="flex justify-between font-display text-xs font-semibold mb-1.5">
                <span>Progres keseluruhan</span>
                <span className="tabular-nums text-[#FCBF10]">
                  {doneTotal}/{allLessons.length} unit ({pctTotal}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#12977A] transition-all duration-300"
                  style={{ width: `${pctTotal}%` }}
                />
              </div>
            </div>

            <Link
              href={lessonHref(resumeLesson)}
              className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm no-underline"
            >
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
              <span>
                Lanjutkan: {resumeLesson.id} {resumeLesson.title}
              </span>
            </Link>
          </div>

          <img
            src="/brand/illo-bowl.svg"
            alt="Ilustrasi mangkuk makan Kidomido"
            className="hidden md:block h-40 w-40"
          />
        </section>

        {/* Course Quick Tools & Resources */}
        <section className="grid gap-4 sm:grid-cols-3 mb-10">
          {plan!=="belajar"&&<Link
            href="/kelas/anti-gtm/alat"
            className="km-card flex items-center gap-4 p-4 hover:shadow-md transition-shadow no-underline"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-base font-bold text-[#1A2744]">
                {plan==="cetak"?"Worksheet PDF":"Alat Praktik"}
              </div>
              <div className="text-xs text-[#4A546B]">
                {plan==="cetak"?"4 lembar kerja siap cetak":"Jurnal, kalkulator, jadwal dan PDF"}
              </div>
            </div>
          </Link>}

          <Link
            href="/kelas/anti-gtm/sumber"
            className="km-card flex items-center gap-4 p-4 hover:shadow-md transition-shadow no-underline"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8EBF2] text-[#45557A]">
              <Library className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-base font-bold text-[#1A2744]">
                Daftar Pustaka
              </div>
              <div className="text-xs text-[#4A546B]">
                Cari seluruh pedoman resmi & studi terverifikasi
              </div>
            </div>
          </Link>

          <Link
            href="/sertifikat"
            className="km-card flex items-center gap-4 p-4 hover:shadow-md transition-shadow no-underline"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFF2C7] text-[#8A5F00]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-base font-bold text-[#1A2744]">
                Sertifikat Kelas
              </div>
              <div className="text-xs text-[#4A546B]">
                {posttestPassed
                  ? "Terbuka — Siap diunduh & dicetak"
                  : "Selesaikan Post-test (≥75%) untuk membuka"}
              </div>
            </div>
          </Link>
        </section>

        {/* KURIKULUM KURSUS ANTI-GTM — Daftar Modul & Progres per Unit */}
        <section id="silabus">
          <div className="mb-5">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              KURIKULUM KURSUS ANTI-GTM
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mt-0.5">
              Daftar Modul & Progres per Unit
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {COURSE_MODULES.map((mod) => {
              const modDone = mod.lessons.filter((l) =>
                isLessonCompleted(l.id)
              ).length;
              const modPct = Math.round((modDone / mod.lessons.length) * 100);
              const firstIncomplete =
                mod.lessons.find((l) => !isLessonCompleted(l.id)) ??
                mod.lessons[0];

              return (
                <div
                  key={mod.slug}
                  className="km-card min-w-0 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4 mb-3">
                      <img
                        src={MODULE_ILLOS[mod.number] ?? "/brand/illo-bowl.svg"}
                        alt=""
                        className="h-16 w-16 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#45557A]">
                            {mod.code === "END"
                              ? "PENUTUP"
                              : `MODUL ${mod.code}`}
                          </span>
                          <span className="font-display text-xs font-bold tabular-nums text-[#0E7C64]">
                            {modDone}/{mod.lessons.length} selesai
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#1A2744] leading-snug">
                          {mod.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A546B] mb-4">
                      {mod.description}
                    </p>

                    <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#EFEEE8]">
                      <div
                        className="h-full rounded-full bg-[#12977A] transition-all"
                        style={{ width: `${modPct}%` }}
                      />
                    </div>

                    <ul className="space-y-1.5 mb-5">
                      {mod.lessons.map((l) => {
                        const done = isLessonCompleted(l.id);
                        return (
                          <li key={l.id}>
                            <Link
                              href={lessonHref(l)}
                              className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <CheckCircle2
                                  className={`h-4 w-4 shrink-0 ${
                                    done ? "text-[#12977A]" : "text-[#E7E5DD]"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="truncate">
                                  <strong className="font-display mr-1 tabular-nums text-[#5B6B8F]">
                                    {l.id}
                                  </strong>
                                  {l.title}
                                </span>
                              </span>
                              <span className="shrink-0 text-[11px] text-[#8A91A3] hidden sm:inline">
                                {l.durationRead}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <Link
                    href={lessonHref(firstIncomplete)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F6F7F4] px-4 font-display text-sm font-bold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] transition-colors no-underline"
                  >
                    <span>
                      {modDone > 0 ? "Lanjutkan modul" : "Mulai modul"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    );
  }
  return null;
}
