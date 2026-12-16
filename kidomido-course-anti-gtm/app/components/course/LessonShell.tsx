"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ListTree,
  NotebookPen,
  Clock,
  PlayCircle,
  BookOpen,
  ExternalLink,
  Menu,
  X,
  Check,
  ShieldCheck,
  Lock,
  Unlock,
} from "lucide-react";
import {
  COURSE_MODULES,
  CourseSource,
  LessonFrontmatter,
  LessonMeta,
  getAllLessons,
  lessonHref,
} from "@/lib/curriculum";
import type { TocHeading } from "@/lib/mdx";
import { useCourse } from "./CourseContext";
import { LessonProvider } from "./LessonContext";
import { VideoPlayer } from "./VideoPlayer";
import { CourseHeader } from "./CourseHeader";
import { CheckoutModal } from "./CheckoutModal";
import { getLmsHref, getMarketingHref } from "@/lib/domains";

export function LessonShell({
  lesson,
  frontmatter,
  headings,
  prevLesson,
  nextLesson,
  isAuthored,
  serverUnlocked,
  children,
}: {
  lesson: LessonMeta;
  frontmatter: LessonFrontmatter | null;
  headings: TocHeading[];
  prevLesson: LessonMeta | null;
  nextLesson: LessonMeta | null;
  isAuthored: boolean;
  serverUnlocked?: boolean;
  children: React.ReactNode;
}) {
  const {
    state,
    hydrated,
    isLessonCompleted,
    toggleLessonComplete,
    markVisited,
    saveNote,
    isCourseOwned,
  } = useCourse();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightTab, setRightTab] = useState<"toc" | "notes">("toc");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const antiGtmOwned =
    serverUnlocked !== undefined
      ? serverUnlocked
      : hydrated
      ? isCourseOwned("anti-gtm")
      : false;
  const isLessonUnlocked = antiGtmOwned || Boolean(lesson.freePreview);

  useEffect(() => {
    if (isLessonUnlocked) {
      markVisited(lesson.id, lesson.moduleSlug, lesson.slug);
    }
  }, [isLessonUnlocked, lesson.id, lesson.moduleSlug, lesson.slug, markVisited]);

  const completed = isLessonCompleted(lesson.id);
  const allLessons = getAllLessons();
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const sources: CourseSource[] = frontmatter?.sources ?? [];
  const noteVal = state.notes[lesson.id] ?? "";
  const hasVideo = Boolean(lesson.video);
  const videoCfg = hasVideo ? (frontmatter?.video ?? lesson.video) : undefined;
  const videoDuration = hasVideo
    ? (frontmatter?.duration_video ?? lesson.durationVideo)
    : undefined;

  const currentModule = COURSE_MODULES.find((m) => m.slug === lesson.moduleSlug);

  const SidebarList = (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#1A2744] p-4 text-white">
        <div className="flex items-center justify-between text-xs font-display font-semibold mb-1.5">
          <span className="text-[#D5F1E8]">Progres kelas</span>
          <span className="tabular-nums text-[#FCBF10]">{progressPct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-[#12977A] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-2 text-[11px] text-[#E8EBF2] tabular-nums">
          {completedCount} dari {totalLessons} lesson selesai
        </div>
      </div>

      {COURSE_MODULES.map((mod) => (
        <div key={mod.slug} className="space-y-1">
          <div className="px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B6B8F]">
            {mod.code === "END" ? "Penutup" : `Modul ${mod.code}`} · {mod.shortTitle}
          </div>
          {mod.lessons.map((l) => {
            const active = l.id === lesson.id;
            const done = isLessonCompleted(l.id);
            const lockedItem = !antiGtmOwned && !l.freePreview;
            return (
              <Link
                key={l.id}
                href={lessonHref(l)}
                onClick={() => setSidebarOpen(false)}
                className={`flex min-h-[44px] items-start gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors no-underline ${
                  active
                    ? "bg-[#FFF2C7] text-[#1A2744] font-semibold"
                    : lockedItem
                    ? "text-[#8A91A3] hover:bg-[#F6F7F4] hover:text-[#4A546B]"
                    : "text-[#4A546B] hover:bg-[#F6F7F4] hover:text-[#1A2744]"
                }`}
              >
                <span className="mt-0.5 shrink-0">
                  {lockedItem ? (
                    <Lock className="h-3.5 w-3.5 text-[#8A91A3]" />
                  ) : done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#12977A]" />
                  ) : active ? (
                    l.video ? (
                      <PlayCircle className="h-4 w-4 text-[#C99300]" />
                    ) : (
                      <BookOpen className="h-4 w-4 text-[#0E7C64]" />
                    )
                  ) : (
                    <Circle className="h-4 w-4 text-[#8A91A3]" />
                  )}
                </span>
                <span className="flex-1 leading-snug">
                  <span className="font-display font-bold mr-1 tabular-nums">
                    {l.id}
                  </span>
                  {l.title}
                </span>
                {l.video && (
                  <PlayCircle
                    className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                      active ? "text-[#C99300]" : "text-[#8A91A3]/70"
                    }`}
                    aria-label="Materi video"
                  />
                )}
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <LessonProvider lessonId={lesson.id} sources={sources}>
      <div className="min-h-screen bg-[#F6F7F4]">
        <CourseHeader compact />

        {/* Mobile Curriculum Toggle Bar */}
        <div className="no-print lg:hidden sticky top-[101px] z-20 flex items-center justify-between gap-2 border-b border-[#E7E5DD] bg-[#F6F7F4]/95 px-4 py-2 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-white px-3.5 text-xs font-display font-bold text-[#1A2744] shadow-xs border border-[#E7E5DD]"
          >
            <Menu className="h-4 w-4 text-[#12977A]" />
            Daftar Materi ({completedCount}/{totalLessons})
          </button>
          <span className="font-display text-xs font-semibold text-[#5B6B8F] truncate">
            Lesson {lesson.id}
          </span>
        </div>

        {/* Mobile Curriculum Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#1A2744]/50"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="relative z-10 flex h-full w-[86vw] max-w-xs flex-col bg-white p-4 shadow-2xl overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-base font-bold text-[#1A2744]">
                  Kurikulum Anti-GTM
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Tutup daftar materi"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F7F4] text-[#1A2744]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {SidebarList}
            </div>
          </div>
        )}

        {/* 3-Column Desktop / Single-Column Mobile Workspace */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 lg:grid lg:grid-cols-[270px_minmax(0,1fr)_260px] lg:gap-7 items-start">
          {/* LEFT RAIL: Curriculum Sidebar */}
          <aside
            aria-label="Daftar kurikulum"
            className="no-print hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-[20px] border border-[#E7E5DD] bg-white p-4 shadow-[0_2px_8px_rgba(26,39,68,0.06)]"
          >
            {SidebarList}
          </aside>

          {/* CENTER: Video on Top + Interactive Reading Below */}
          <main className="min-w-0">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5B6B8F]"
            >
              <Link
                href={antiGtmOwned ? "/dashboard" : "/"}
                className="hover:text-[#1A2744] no-underline"
              >
                {antiGtmOwned ? "Kelasku" : "Katalog Kelas"}
              </Link>
              <span>/</span>
              <Link href="/kelas/anti-gtm" className="hover:text-[#1A2744] no-underline">
                Kursus Anti-GTM
              </Link>
              <span>/</span>
              <span>
                {currentModule
                  ? `${currentModule.code === "END" ? "Penutup" : `Modul ${currentModule.code}`}: ${currentModule.shortTitle}`
                  : lesson.moduleSlug}
              </span>
              <span>/</span>
              <span className="text-[#1A2744] font-semibold">Lesson {lesson.id}</span>
            </nav>

            {/* Title & Meta Header */}
            <header className="mb-5">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full bg-[#E8EBF2] px-3 py-1 font-display text-xs font-bold text-[#45557A]">
                  Lesson {lesson.id}
                </span>
                {lesson.freePreview && (
                  <span className="rounded-full bg-[#D5F1E8] px-3 py-1 font-display text-xs font-bold text-[#0E7C64]">
                    Preview gratis
                  </span>
                )}
                {frontmatter?.evidence_level && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2C7] px-3 py-1 font-display text-xs font-semibold text-[#C99300]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {frontmatter.evidence_level}
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] leading-tight mb-2">
                {frontmatter?.title ?? lesson.title}
              </h1>
              <p className="text-sm sm:text-base text-[#4A546B] mb-3">
                {frontmatter?.subtitle ?? lesson.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5B6B8F]">
                {hasVideo && videoDuration ? (
                  <span className="inline-flex items-center gap-1.5">
                    <PlayCircle className="h-4 w-4 text-[#12977A]" />
                    Video {videoDuration}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D5F1E8] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#0E7C64]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Panduan Interaktif
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#5B6B8F]" />
                  Baca {frontmatter?.duration_read ?? lesson.durationRead}
                </span>
              </div>
            </header>

            {/* TOP VIDEO STAGE (ONLY FOR VIDEO UNITS) */}
            {isLessonUnlocked ? (
              hasVideo && videoCfg ? (
                <div className="mb-7">
                  <VideoPlayer
                    video={videoCfg}
                    title={frontmatter?.title ?? lesson.title}
                    fallbackDurationLabel={videoDuration}
                  />
                </div>
              ) : null
            ) : (
              <div className="mb-7 rounded-[24px] bg-[#1A2744] p-6 sm:p-8 text-white shadow-[0_14px_36px_rgba(26,39,68,0.16)]">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold text-[#FCBF10]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    MATERI TERKUNCI · KURSUS ANTI-GTM
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-display text-xs font-medium text-[#D5F1E8]">
                    Beli terpisah · Mulai Rp 109.000 (akses selamanya)
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold mb-2">
                  {hasVideo
                    ? "Buka akses penuh Kursus Anti-GTM untuk menonton video & bacaan lesson ini"
                    : "Buka akses penuh Kursus Anti-GTM untuk membaca panduan interaktif lesson ini"}
                </h2>
                <p className="text-sm text-[#D5F1E8] max-w-2xl mb-5 leading-relaxed">
                  Lesson <strong>{lesson.id} — {frontmatter?.title ?? lesson.title}</strong> adalah bagian dari {totalLessons} unit lengkap Kursus Anti-GTM. Di Kidomido, setiap kelas dibeli terpisah satu kali tanpa langganan bulanan.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Beli Kursus Anti-GTM</span>
                  </button>
                  <a
                    href={getLmsHref("/login")}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[14px] border border-white/25 bg-white/10 px-5 font-display text-sm font-semibold text-white hover:bg-white/20 no-underline transition-colors"
                  >
                    <span>Sudah Beli? Masuk</span>
                  </a>
                  <Link
                    href="/kelas/anti-gtm/modul-01/apa-itu-gtm"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[14px] border border-white/25 bg-white/10 px-5 font-display text-sm font-semibold text-white hover:bg-white/20 no-underline transition-colors"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Preview Gratis (1.1)</span>
                  </Link>
                </div>
              </div>
            )}

            {/* LEARNING OBJECTIVES CARD */}
            {frontmatter?.objectives && frontmatter.objectives.length > 0 && (
              <section className="mb-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 shadow-[0_2px_8px_rgba(26,39,68,0.06)]">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <h2 className="font-display text-base font-bold text-[#1A2744]">
                    Yang akan Bunda & Ayah kuasai di lesson ini
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-[#1A2744]">
                  {frontmatter.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#12977A] text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* INTERACTIVE READING PANE */}
            {isLessonUnlocked ? (
            <article className="rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_2px_8px_rgba(26,39,68,0.06)]">
              {isAuthored ? (
                <div className="km-prose max-w-[70ch] mx-auto">{children}</div>
              ) : (
                <div className="py-10 text-center max-w-md mx-auto">
                  <img
                    src="/brand/illo-sprout.svg"
                    alt="Ilustrasi tunas bertumbuh Kidomido"
                    className="mx-auto h-28 w-28 mb-4"
                  />
                  <h2 className="font-display text-xl font-bold text-[#1A2744] mb-2">
                    Materi bacaan sedang disiapkan
                  </h2>
                  <p className="text-sm text-[#4A546B] mb-5">
                    Lesson <strong>{lesson.id} — {lesson.title}</strong> akan diisi setelah tahap verifikasi riset ilmiah (Fase 1) dan penulisan terverifikasi (Fase 2).
                  </p>
                  <Link
                    href="/kelas/anti-gtm/modul-00/trailer-cara-belajar"
                    className="km-btn-primary inline-flex min-h-[48px] items-center rounded-xl px-6 text-sm no-underline"
                  >
                    Mulai dari Lesson 0 (Trailer)
                  </Link>
                </div>
              )}

              {/* KEY TAKEAWAYS */}
              {frontmatter?.key_takeaways && frontmatter.key_takeaways.length > 0 && (
                <section className="mt-10 max-w-[70ch] mx-auto rounded-2xl bg-[#FFF2C7]/65 p-5">
                  <h3 className="font-display text-base font-bold text-[#1A2744] mb-2.5">
                    Ringkasan Inti Lesson {lesson.id}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#1A2744] list-disc pl-5">
                    {frontmatter.key_takeaways.map((kt, i) => (
                      <li key={i}>{kt}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* LESSON BIBLIOGRAPHY */}
              {sources.length > 0 && (
                <section
                  id="daftar-pustaka"
                  className="mt-10 max-w-[70ch] mx-auto border-t border-[#E7E5DD] pt-7"
                >
                  <h3 className="font-display text-lg font-bold text-[#1A2744] mb-3">
                    Daftar Pustaka Lesson {lesson.id}
                  </h3>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-[#4A546B] list-decimal pl-5">
                    {sources.map((src) => (
                      <li key={src.id} className="leading-relaxed">
                        <strong className="text-[#1A2744]">{src.title}</strong>.{" "}
                        {src.publisher} ({src.year}).{" "}
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0E7C64] font-medium hover:underline"
                        >
                          <span>Tautan sumber</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </article>
            ) : (
              <section className="rounded-[20px] border border-[#E7E5DD] bg-white p-6 sm:p-8 text-center shadow-[0_2px_8px_rgba(26,39,68,0.06)]">
                <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EBF2] text-[#45557A]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1A2744] mb-1.5">
                  Bacaan interaktif & kuis lesson ini terkunci
                </h3>
                <p className="text-sm text-[#4A546B] max-w-md mx-auto mb-5">
                  Aktifkan akses penuh Kursus Anti-GTM untuk membuka seluruh {totalLessons} unit materi & panduan interaktif, 6 alat praktik, kuis, dan sertifikat kelulusan.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Beli Kursus Anti-GTM</span>
                  </button>
                  <a
                    href={getMarketingHref("/kelas/anti-gtm")}
                    className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#E8EBF2] no-underline"
                  >
                    Lihat Detail &amp; Silabus
                  </a>
                </div>
              </section>
            )}

            {/* COMPLETE + PREV / NEXT BAR */}
            <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#E7E5DD] bg-white p-4 sm:p-5 shadow-[0_2px_8px_rgba(26,39,68,0.06)]">
              <div className="flex items-center gap-2">
                {prevLesson ? (
                  <Link
                    href={lessonHref(prevLesson)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-4 text-xs sm:text-sm font-display font-semibold text-[#1A2744] hover:bg-[#E8EBF2] no-underline"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Sebelumnya</span>
                  </Link>
                ) : (
                  <span />
                )}
              </div>

              {isLessonUnlocked ? (
                <button
                  type="button"
                  onClick={() => toggleLessonComplete(lesson.id)}
                  className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 font-display text-sm font-bold transition-all cursor-pointer ${
                    completed
                      ? "bg-[#D5F1E8] text-[#0E7C64] border border-[#12977A]/40"
                      : "km-btn-primary"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{completed ? "Sudah selesai — Bunda hebat!" : "Tandai selesai"}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 font-display text-sm font-bold cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" />
                    <span>Beli Kursus Anti-GTM</span>
                  </button>
                  <CheckoutModal
                    open={checkoutOpen}
                    onClose={() => setCheckoutOpen(false)}
                    initialPlan="extra"
                  />
                </>
              )}

              <div>
                {nextLesson && (
                  <Link
                    href={lessonHref(nextLesson)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1A2744] px-4 text-xs sm:text-sm font-display font-semibold text-white hover:bg-[#0F1A30] no-underline"
                  >
                    <span className="hidden sm:inline">Selanjutnya</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </main>

          {/* RIGHT RAIL: TOC & Personal Notes */}
          <aside
            aria-label="Daftar isi dan catatan pribadi"
            className="no-print mt-6 lg:mt-0 lg:sticky lg:top-20 rounded-[20px] border border-[#E7E5DD] bg-white p-4 shadow-[0_2px_8px_rgba(26,39,68,0.06)]"
          >
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#F6F7F4] p-1 mb-4">
              <button
                type="button"
                onClick={() => setRightTab("toc")}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg font-display text-xs font-bold transition-colors ${
                  rightTab === "toc"
                    ? "bg-white text-[#1A2744] shadow-xs"
                    : "text-[#4A546B]"
                }`}
              >
                <ListTree className="h-3.5 w-3.5" />
                Daftar Isi
              </button>
              <button
                type="button"
                onClick={() => setRightTab("notes")}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg font-display text-xs font-bold transition-colors ${
                  rightTab === "notes"
                    ? "bg-white text-[#1A2744] shadow-xs"
                    : "text-[#4A546B]"
                }`}
              >
                <NotebookPen className="h-3.5 w-3.5" />
                Catatan
              </button>
            </div>

            {rightTab === "toc" ? (
              headings.length > 0 ? (
                <ul className="space-y-1.5 text-xs">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                      <a
                        href={`#${h.id}`}
                        className="block rounded-lg px-2 py-1.5 text-[#4A546B] hover:bg-[#F6F7F4] hover:text-[#1A2744] leading-snug"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#8A91A3]">
                  Daftar isi otomatis muncul saat materi bacaan tersedia.
                </p>
              )
            ) : (
              <div>
                <label
                  htmlFor="lesson-personal-note"
                  className="block font-display text-xs font-bold text-[#1A2744] mb-1.5"
                >
                  Catatan pribadi Bunda/Ayah
                </label>
                <textarea
                  id="lesson-personal-note"
                  rows={8}
                  value={noteVal}
                  onChange={(e) => saveNote(lesson.id, e.target.value)}
                  placeholder="Tulis pengamatan tentang si kecil atau poin yang ingin dicoba di meja makan hari ini..."
                  className="w-full rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] p-3 text-base sm:text-xs text-[#1A2744] leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]"
                />
                <p className="mt-1.5 text-[11px] text-[#8A91A3]">
                  Tersimpan otomatis di perangkat ini.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </LessonProvider>
  );
}
