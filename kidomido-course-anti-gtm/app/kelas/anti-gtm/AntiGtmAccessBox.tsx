"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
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
import { getLmsHref } from "@/lib/domains";
import { useCourse } from "@/app/components/course/CourseContext";
import { CheckoutModal, type LivePricingData } from "@/app/components/course/CheckoutModal";
import { trackMetaPixel } from "@/app/components/course/MetaPixel";

const MODULE_ILLOS: Record<number, string> = {
  0: "/brand/illo-video.svg",
  1: "/brand/illo-bowl.svg",
  2: "/brand/illo-puzzle.svg",
  3: "/brand/illo-sprout.svg",
  4: "/brand/illo-journal.svg",
  5: "/brand/illo-heart.svg",
  6: "/brand/illo-star.svg",
};

const BENEFITS = [
  {
    title: "Bedah akar masalah",
    body: "Kenali perbedaan GTM perilaku sehari-hari vs penyebab medis samar seperti ADB, alergi susu sapi, refluks, sembelit, atau ISK.",
    Icon: Stethoscope,
    chip: "bg-[#D5F1E8] text-[#0E7C64]",
  },
  {
    title: "106 sumber terverifikasi",
    body: "Seluruh angka dan langkah praktik merujuk pada WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, dan jurnal peer-reviewed.",
    Icon: BookOpenCheck,
    chip: "bg-[#E8EBF2] text-[#45557A]",
  },
  {
    title: "6 alat + 4 worksheet PDF",
    body: "Food Journal digital, skala BAB anak mBSFS-C, kalkulator susu, jadwal makan, Food Chaining, Red Flag Checker, & PDF siap cetak.",
    Icon: ClipboardList,
    chip: "bg-[#FFF2C7] text-[#8A5F00]",
  },
  {
    title: "Hangat tanpa menghakimi",
    body: "Dirancang khusus untuk Bunda & Ayah yang lelah dengan drama makan — jelas, terstruktur, dan langsung bisa dipraktikkan di rumah.",
    Icon: ShieldCheck,
    chip: "bg-[#FFE4E0] text-[#E5483F]",
  },
];

const GUIDELINES = [
  "WHO (2023)",
  "IDAI",
  "AAP",
  "NASPGHAN & ESPGHAN",
  "AAPD",
  "IAUI",
  "CDC",
];

const FAQS = [
  {
    q: "Untuk usia anak berapa Kursus Anti-GTM ini cocok?",
    a: "Dirancang utama untuk orang tua anak usia 6–36 bulan (masa MPASI dan batita), namun prinsip Feeding Rules, sDOR, Food Chaining, dan Red Flags tetap relevan hingga usia prasekolah.",
  },
  {
    q: "Apakah pembelian kelas ini terpisah dari kelas Kidomido lainnya?",
    a: "Ya. Kursus Anti-GTM dibeli satuan satu kali saja untuk akses selamanya tanpa biaya langganan bulanan. Jika nanti kelas lain rilis (seperti Tidur Nyenyak atau Stimulasi Bicara), Bunda/Ayah bebas memilih hanya kelas yang dibutuhkan.",
  },
  {
    q: "Apakah kelas ini menggantikan konsultasi dokter spesialis anak?",
    a: "Tidak. Seluruh materi bersifat edukatif berbasis bukti ilmiah. Justru kelas ini membantu Bunda/Ayah mengenali Red Flags lebih dini dan menyiapkan Food Journal sebagai bekal konsultasi 15 menit yang efektif ke Sp.A.",
  },
  {
    q: "Berapa lama waktu belajar yang dibutuhkan per hari?",
    a: "Setiap unit dirancang ringkas — video 3–5 menit untuk topik inti atau panduan bacaan interaktif 7–10 menit — sehingga nyaman dipelajari 1 unit per hari saat si kecil tidur siang atau malam.",
  },
];

export function AntiGtmCourseDetailClient({
  surface = "hybrid",
  livePricing,
}: {
  surface?: "marketing" | "lms" | "hybrid";
  livePricing?: LivePricingData;
}) {
  const {
    state,
    hydrated,
    isCourseOwned,
    hasExtraTools,
    isLessonCompleted,
  } = useCourse();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<"basic" | "extra">("extra");

  const course = getCourseBySlug("anti-gtm")!;
  // On marketing domain (kidomido.id/kelas/anti-gtm), ALWAYS show VIEW B (Sales Page).
  // On LMS domain (learn.kidomido.id) or hybrid, show VIEW A only if member actually owns Anti-GTM.
  const owned =
    surface === "marketing" ? false : hydrated ? isCourseOwned("anti-gtm") : false;
  const ownsExtraTools = hydrated && hasExtraTools("anti-gtm");

  const basicAmount = livePricing?.basic.amount ?? 109_000;
  const extraAmount = livePricing?.extra.amount ?? 129_000;

  useEffect(() => {
    if (!owned) {
      trackMetaPixel("ViewContent", {
        currency: "IDR",
        value: extraAmount,
        content_ids: ["anti-gtm"],
        content_type: "product",
        content_name: course.shortTitle,
      });
    }
  }, [owned, extraAmount, course.shortTitle]);

  const openCheckout = (plan: "basic" | "extra") => {
    setCheckoutPlan(plan);
    setCheckoutOpen(true);
  };
  const allLessons = getAllLessons();
  const doneTotal = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const pctTotal = Math.round((doneTotal / allLessons.length) * 100);
  const posttestPassed = Boolean(state.quizScores["posttest-gtm"]?.passed);

  const resumeLesson =
    (state.lastVisited &&
      allLessons.find((l) => l.id === state.lastVisited?.lessonId)) ||
    allLessons.find((l) => !isLessonCompleted(l.id)) ||
    allLessons[0];

  const otherCourses = getComingSoonCourses().slice(0, 3);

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

          {!ownsExtraTools && (
            <button
              type="button"
              onClick={() => openCheckout("extra")}
              className="rounded-full border border-[#12977A]/30 bg-[#D5F1E8] px-3.5 py-1.5 font-display text-xs font-semibold text-[#0E7C64] hover:bg-[#12977A] hover:text-white transition-colors cursor-pointer"
            >
              Upgrade + Ekstra Tools (Rp {extraAmount.toLocaleString("id-ID")})
            </button>
          )}
        </div>
        <CheckoutModal
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          initialPlan={checkoutPlan}
          pricing={livePricing}
        />

        {/* Course Home Hero & Continue Learning */}
        <section className="rounded-[24px] bg-[#1A2744] p-6 sm:p-8 text-white shadow-[0_18px_48px_rgba(26,39,68,0.16)] mb-8 grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                KELASKU · KURSUS ANTI-GTM
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-display text-xs font-medium text-[#E8EBF2]">
                6–36 Bulan · 5 Modul · 21 Unit (11 Video + 10 Panduan)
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
          <Link
            href="/kelas/anti-gtm/alat"
            className="km-card flex items-center gap-4 p-4 hover:shadow-md transition-shadow no-underline"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-display text-base font-bold text-[#1A2744]">
                Alat Praktik
              </div>
              <div className="text-xs text-[#4A546B]">
                Food Journal, Kalkulator, Jadwal, Red Flag Checker
              </div>
            </div>
          </Link>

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

          <div className="grid gap-5 md:grid-cols-2">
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
                  className="km-card p-5 flex flex-col justify-between"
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
                              <span className="shrink-0 hidden sm:inline-flex items-center gap-1.5 text-[11px] text-[#8A91A3]">
                                {l.video ? (
                                  <>
                                    <PlayCircle className="h-3 w-3 text-[#12977A]" aria-hidden="true" />
                                    <span>{l.durationVideo}</span>
                                  </>
                                ) : (
                                  <>
                                    <BookOpen className="h-3 w-3 text-[#5B6B8F]" aria-hidden="true" />
                                    <span>{l.durationRead}</span>
                                  </>
                                )}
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

  /* =========================================================================
   * VIEW B: PUBLIC SALES / DETAIL VIEW (Belum Beli -> Preview Gratis & Beli)
   * ========================================================================= */
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E7E5DD] bg-white">
        <div
          className="km-dots pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#5B6B8F]"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#1A2744] no-underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Katalog Kelas</span>
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#1A2744]">
              Kursus Anti-GTM
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D5F1E8] px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64] mb-4">
                KELAS ONLINE ANTI-GTM · BELI TERPISAH
              </span>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1A2744] leading-[1.12] mb-5">
                Bantu Bunda{" "}
                <span className="text-[#5B6B8F]">pahami akar</span>,{" "}
                <span className="text-[#12977A]">terapkan aturan makan</span>,
                dan <span className="text-[#FF5757]">akhiri drama GTM</span>{" "}
                bersama si kecil.
              </h1>

              <p className="text-base sm:text-lg text-[#4A546B] leading-relaxed mb-7 max-w-xl">
                Tenang, Bunda dan Ayah — kamu nggak sendirian. Pelajari pendekatan
                terpadu berbasis 106 referensi pedoman WHO & IDAI: dari bedah
                penyebab medis & non-medis, fondasi MPASI, hingga praktik meja
                makan yang tenang tanpa paksaan.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-7">
                <Link
                  href="/kelas/anti-gtm/modul-00/trailer-cara-belajar"
                  className="km-btn-primary inline-flex min-h-[50px] items-center gap-2.5 rounded-[14px] px-6 text-sm sm:text-base no-underline"
                >
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Coba Trailer & Preview Gratis</span>
                </Link>
                <a
                  href="#silabus"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-[14px] border border-[#E7E5DD] bg-[#F6F7F4] px-5 font-display text-sm sm:text-base font-semibold text-[#1A2744] hover:bg-[#E8EBF2] no-underline transition-colors"
                >
                  <span>Lihat 21 Unit Silabus</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-[#4A546B]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#12977A]"
                    aria-hidden="true"
                  />
                  5 Modul + 21 Unit Belajar (11 Video Inti)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#12977A]"
                    aria-hidden="true"
                  />
                  6 Alat Praktik + 4 PDF Cetak
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#12977A]"
                    aria-hidden="true"
                  />
                  106 Sumber Ilmiah Terverifikasi
                </span>
              </div>
            </div>

            {/* Purchase Card */}
            <div className="flex justify-center">
              <div className="relative rounded-[28px] border border-[#E7E5DD] bg-[#F6F7F4] p-6 sm:p-8 shadow-[0_18px_48px_rgba(26,39,68,0.1)] max-w-md w-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2C7] px-3 py-1 font-display text-[11px] font-bold text-[#8A5F00]">
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Beli Terpisah · Satuan</span>
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-[#5B6B8F]">
                    {course.ageRange}
                  </span>
                </div>

                <img
                  src="/brand/illo-bowl.svg"
                  alt="Ilustrasi mangkuk MPASI hangat Kidomido"
                  className="mx-auto h-36 w-36 mb-4"
                />

                <div className="rounded-2xl bg-white p-4 shadow-xs mb-4 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-display font-semibold text-[#5B6B8F]">
                        Paket Belajar (21 Unit)
                      </div>
                      <div className="font-display text-xl font-bold tabular-nums text-[#1A2744]">
                        Rp {basicAmount.toLocaleString("id-ID")}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-display font-semibold text-[#0E7C64]">
                        + Ekstra Tools &amp; 4 PDF
                      </div>
                      <div className="font-display text-xl font-bold tabular-nums text-[#0E7C64]">
                        Rp {extraAmount.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-[#7A849A] pt-1 border-t border-[#F1F0EA]">
                    <span>Beli sekali, akses selamanya · Tanpa langganan bulanan</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckout("extra")}
                    className="km-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-sm cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Beli Kelas Ini · Mulai Rp {basicAmount.toLocaleString("id-ID")}</span>
                  </button>
                  <a
                    href={getLmsHref("/kelas/anti-gtm/modul-00/trailer-cara-belajar")}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E7E5DD] px-4 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] transition-colors no-underline"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Coba Preview Gratis (Lesson 0.0 & 1.1)</span>
                  </a>
                </div>
                <CheckoutModal
                  open={checkoutOpen}
                  onClose={() => setCheckoutOpen(false)}
                  initialPlan={checkoutPlan}
                  pricing={livePricing}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDELINES TRUST BAR */}
      <section className="border-b border-[#E7E5DD] bg-[#1A2744] py-5 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FCBF10]">
            MERUJUK 106 SUMBER PEDOMAN RESMI & LITERATUR KLINIS
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {GUIDELINES.map((g) => (
              <span
                key={g}
                className="rounded-full bg-white/10 px-3.5 py-1 font-display text-xs font-semibold text-[#E8EBF2]"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4 BENEFITS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            KENAPA KELAS INI BERBEDA
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-2">
            Ilmiah, praktis, dan tetap manusiawi untuk keseharian keluarga
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ title, body, Icon, chip }) => (
            <div key={title} className="km-card p-6">
              <span
                className={`mb-4 inline-flex h-13 w-13 items-center justify-center rounded-full ${chip}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#1A2744] mb-2">
                {title}
              </h3>
              <p className="text-sm text-[#4A546B] leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LOCKED / PREVIEW SYLLABUS */}
      <section id="silabus" className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              SILABUS LENGKAP KURSUS ANTI-GTM
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
              Kurikulum terstruktur dari hulu ke hilir
            </h2>
          </div>
          <Link
            href="/kelas/anti-gtm/modul-01/apa-itu-gtm"
            className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0E7C64] hover:underline no-underline"
          >
            <span>Coba Preview Gratis Lesson 1.1</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4">
          {COURSE_MODULES.map((mod) => (
            <div key={mod.slug} className="km-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex rounded-full bg-[#E8EBF2] px-3 py-0.5 font-display text-xs font-bold text-[#45557A] mb-1.5">
                    {mod.code === "END" ? "PENUTUP" : `MODUL ${mod.code}`}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A2744]">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-[#4A546B] mt-1 max-w-3xl">
                    {mod.description}
                  </p>
                </div>
                <span className="rounded-full bg-[#F6F7F4] px-3 py-1 font-display text-xs font-semibold text-[#5B6B8F]">
                  {mod.lessons.length} unit
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {mod.lessons.map((l) => (
                  <Link
                    key={l.id}
                    href={lessonHref(l)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors no-underline ${
                      l.freePreview
                        ? "border-[#EFEEE8] bg-[#F6F7F4]/70 hover:border-[#12977A]/40 hover:bg-white"
                        : "border-[#EFEEE8] bg-[#F6F7F4]/40 hover:bg-[#F6F7F4]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-[#1A2744] truncate">
                        <span className="text-[#5B6B8F] mr-1.5 tabular-nums">
                          {l.id}
                        </span>
                        {l.title}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-[#8A91A3] mt-0.5">
                        {l.video ? (
                          <span className="inline-flex items-center gap-1 text-[#0E7C64] font-medium">
                            <PlayCircle className="h-3 w-3" aria-hidden="true" />{" "}
                            Video {l.durationVideo}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#5B6B8F] font-medium">
                            <BookOpen className="h-3 w-3" aria-hidden="true" />{" "}
                            Panduan interaktif
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />{" "}
                          {l.durationRead}
                        </span>
                      </div>
                    </div>
                    {l.freePreview ? (
                      <span className="shrink-0 rounded-full bg-[#D5F1E8] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#0E7C64]">
                        Gratis
                      </span>
                    ) : (
                      <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#5B6B8F]">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Terkunci
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
        <div className="text-center mb-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            PERTANYAAN UMUM
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-1">
            Yang sering ditanyakan tentang Kursus Anti-GTM
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <div key={item.q} className="km-card p-5">
              <h3 className="font-display text-base font-bold text-[#1A2744] mb-1.5">
                {item.q}
              </h3>
              <p className="text-sm text-[#4A546B] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OTHER UPCOMING COURSES */}
      <section className="border-t border-[#E7E5DD] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B8F]">
                SEGERA HADIR DI KIDOMIDO
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mt-1">
                Kelas lain yang sedang disiapkan (beli terpisah saat rilis)
              </h2>
            </div>
            <Link
              href="/#katalog"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0E7C64] hover:underline no-underline"
            >
              <span>Lihat semua 6 kelas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {otherCourses.map((c) => (
              <Link
                key={c.slug}
                href={c.detailHref}
                className="km-card flex items-start gap-4 p-4 hover:shadow-md transition-shadow no-underline"
              >
                <img
                  src={c.illustration}
                  alt={`Ilustrasi ${c.shortTitle}`}
                  className="h-14 w-14 shrink-0 rounded-xl bg-[#F6F7F4] p-1.5 opacity-80"
                />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[10px] font-bold text-[#45557A] mb-1">
                    <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                    Segera Hadir · {c.ageRange}
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#1A2744] leading-snug">
                    {c.shortTitle}
                  </h3>
                  <p className="text-xs text-[#4A546B] mt-1 line-clamp-2">
                    {c.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
