"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  KeyRound,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { CATALOG_COURSES } from "@/lib/catalog";
import { getAllLessons, lessonHref } from "@/lib/curriculum";
import { getMarketingHref } from "@/lib/domains";
import { useCourse } from "../components/course/CourseContext";
import { CourseHeader } from "../components/course/CourseHeader";
import { LmsFooter } from "../components/course/LmsFooter";

export default function DashboardPage() {
  const {
    state,
    hydrated,
    authLoading,
    authUser,
    isLessonCompleted,
    isCourseOwned,
    hasExtraTools,
  } = useCourse();

  const allLessons = getAllLessons();
  const doneTotal = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const pctTotal = Math.round((doneTotal / allLessons.length) * 100);
  const posttestPassed = Boolean(state.quizScores["posttest-gtm"]?.passed);

  const ownedCourses = CATALOG_COURSES.filter((c) =>
    hydrated ? isCourseOwned(c.slug) : false
  );
  const antiGtmHasExtra = hydrated && hasExtraTools("anti-gtm");

  const resumeLesson =
    (state.lastVisited &&
      allLessons.find((l) => l.id === state.lastVisited?.lessonId)) ||
    allLessons.find((l) => !isLessonCompleted(l.id)) ||
    allLessons[0];

  const comingSoonCount = CATALOG_COURSES.filter(
    (c) => c.status === "coming_soon"
  ).length;

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        {/* Top Workspace Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              KELASKU · KIDOMIDO
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-0.5">
              Halo {authUser?.name ? authUser.name : "Bunda dan Ayah"}, siap lanjut belajar pelan-pelan hari ini?
            </h1>
            <p className="text-xs sm:text-sm text-[#4A546B] mt-1">
              {authUser
                ? `Terhubung sebagai ${authUser.email}. Progres belajar Bunda dan Ayah tersimpan otomatis di akun Kidomido.`
                : "Masuk menggunakan email pembelian untuk membuka kelas dan menyinkronkan progres belajar Bunda dan Ayah."}
            </p>
          </div>

          {!authLoading && !authUser && (
            <Link
              href="/login"
              className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Masuk Akun Member</span>
            </Link>
          )}
        </div>

        {/* OWNED COURSES ONLY */}
        {ownedCourses.length > 0 ? (
          <section aria-label="Daftar kelas yang dimiliki" className="mb-10">
            <div className="grid gap-6 md:grid-cols-2">
              {ownedCourses.map((course) => {
                const isAntiGtm = course.slug === "anti-gtm";
                const done = isAntiGtm ? doneTotal : 0;
                const total = isAntiGtm ? allLessons.length : course.lessonsCount;
                const pct = isAntiGtm ? pctTotal : 0;

                return (
                  <article
                    key={course.slug}
                    className="km-card flex flex-col justify-between overflow-hidden border-[#12977A]/30 shadow-[0_10px_30px_rgba(26,39,68,0.08)]"
                  >
                    <div>
                      {/* Top Navy Banner */}
                      <div className="bg-[#1A2744] p-5 sm:p-6 text-white flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3 py-0.5 font-display text-[11px] font-bold text-white">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Aktif · Akses Selamanya
                            </span>
                            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-display text-[11px] font-medium text-[#E8EBF2]">
                              {course.ageRange}
                            </span>
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                            <Link
                              href={course.lmsHref ?? course.detailHref}
                              className="text-white hover:text-[#D5F1E8] no-underline transition-colors"
                            >
                              {course.shortTitle}
                            </Link>
                          </h2>
                          <p className="text-xs sm:text-sm text-[#D5F1E8] mt-1 leading-relaxed">
                            {course.subtitle}
                          </p>
                        </div>

                        <img
                          src={course.illustration}
                          alt={`Ilustrasi ${course.shortTitle}`}
                          className="h-20 w-20 shrink-0 rounded-2xl bg-white p-2 shadow-xs"
                        />
                      </div>

                      {/* Progress & Meta */}
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between font-display text-xs font-semibold mb-1.5">
                          <span className="text-[#4A546B]">
                            Progres belajar keseluruhan
                          </span>
                          <span className="tabular-nums text-[#0E7C64]">
                            {done}/{total} unit ({pct}%)
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFEEE8] mb-4">
                          <div
                            className="h-full rounded-full bg-[#12977A] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A546B]">
                          <span className="rounded-full bg-[#F6F7F4] px-3 py-1 font-display font-semibold text-[#1A2744]">
                            {course.modulesCount} Modul · {total} Unit
                          </span>
                          {isAntiGtm && (
                            <span className="rounded-full bg-[#D5F1E8] px-3 py-1 font-display font-semibold text-[#0E7C64]">
                              {antiGtmHasExtra ? "Paket Lengkap + Ekstra Tools" : "Paket Belajar"}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2C7] px-3 py-1 font-display font-semibold text-[#8A5F00]">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            {posttestPassed
                              ? "Sertifikat Terbuka"
                              : "Sertifikat setelah Post-test"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions: Enter Detailed Course Home OR Resume Last Lesson */}
                    <div className="border-t border-[#EFEEE8] bg-white px-5 sm:px-6 py-4 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={course.lmsHref ?? course.detailHref}
                        className="km-btn-primary inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm no-underline"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>Buka Halaman Kelas</span>
                      </Link>
                      {isAntiGtm && (
                        <Link
                          href={lessonHref(resumeLesson)}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-4 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] transition-colors no-underline"
                        >
                          <PlayCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Lanjut {resumeLesson.id}</span>
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          /* Empty State when no course owned yet */
          <section className="km-card p-8 sm:p-12 text-center max-w-2xl mx-auto mb-10">
            <img
              src="/brand/illo-backpack.svg"
              alt="Ilustrasi tas belajar Kidomido"
              className="mx-auto h-28 w-28 mb-4"
            />
            <span className="inline-flex rounded-full bg-[#E8EBF2] px-3 py-1 font-display text-xs font-bold text-[#45557A] mb-2">
              BELUM ADA KELAS AKTIF
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mb-2">
              Kelasku masih kosong
            </h2>
            <p className="text-sm text-[#4A546B] max-w-md mx-auto mb-6 leading-relaxed">
              Setiap kelas di Kidomido dibeli terpisah sesuai kebutuhan usia si kecil. Masuk dengan email pembelian Bunda dan Ayah atau lihat isi Kursus Anti-GTM terlebih dulu.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {!authUser && (
                <Link
                  href="/login"
                  className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm no-underline"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Masuk Akun Pembeli</span>
                </Link>
              )}
              <a
                href={getMarketingHref("/kelas/anti-gtm")}
                className={`${
                  authUser ? "km-btn-primary" : "border border-[#E7E5DD] bg-[#F6F7F4] text-[#1A2744] hover:bg-[#E8EBF2]"
                } inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-5 font-display text-sm font-semibold no-underline transition-colors`}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Isi Kursus Anti-GTM</span>
              </a>
            </div>
          </section>
        )}

        {/* Lightweight footer link to Catalog (no locked cards grid on dashboard) */}
        <section className="rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-base font-bold text-[#1A2744]">
              Cari kelas lain untuk fase tumbuh kembang berikutnya?
            </div>
            <p className="text-xs sm:text-sm text-[#4A546B] mt-0.5">
              Lihat katalog lengkap Kidomido (termasuk {comingSoonCount} kelas baru yang segera hadir dan bisa diikuti daftar tunggunya).
            </p>
          </div>
          <a
            href={getMarketingHref("/#katalog")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F6F7F4] border border-[#E7E5DD] px-5 font-display text-sm font-bold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] transition-colors no-underline"
          >
            <span>Lihat Daftar Kelas</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </main>
      <LmsFooter />
    </div>
  );
}
