import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import {
  getComingSoonCourses,
  getCourseBySlug,
} from "@/lib/catalog";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { ComingSoonWaitlistCard } from "./ComingSoonWaitlistCard";
import { NOINDEX_ROBOTS, buildPublicMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getComingSoonCourses().map((c) => ({ courseSlug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) {
    return {
      title: "Kelas Tidak Ditemukan | Kidomido",
      robots: NOINDEX_ROBOTS,
    };
  }
  return buildPublicMetadata({
    title: `${course.shortTitle} (Segera Hadir) | Kidomido Teman Parenting`,
    description: course.description,
    path: `/kelas/${course.slug}`,
  });
}

export default async function ComingSoonCoursePage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);

  if (!course || course.status !== "coming_soon") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader variant="landing-product" />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E7E5DD] bg-white">
        <div
          className="km-dots pointer-events-none absolute inset-0 opacity-45"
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
              {course.shortTitle}
            </span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBF2] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#45557A]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  SEGERA HADIR · {course.category}
                </span>
                <span className="rounded-full bg-[#FFF2C7] px-3 py-1 font-display text-xs font-semibold text-[#8A5F00]">
                  Usia {course.ageRange}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2744] leading-[1.15] mb-4">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#4A546B] leading-relaxed mb-6 max-w-xl">
                {course.description}
              </p>

              <ul className="space-y-2.5 mb-6 max-w-xl">
                {course.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1A2744]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#12977A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6B8F] mr-1">
                  Rencana acuan pedoman:
                </span>
                {course.guidelines.map((g) => (
                  <span
                    key={g}
                    className="rounded-full bg-[#F6F7F4] border border-[#E7E5DD] px-3 py-1 font-display text-xs font-semibold text-[#45557A]"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <ComingSoonWaitlistCard
                slug={course.slug}
                shortTitle={course.shortTitle}
                priceLabel={course.priceLabel}
                accessModel={course.accessModel}
                releaseNote={course.releaseNote}
                illustration={course.illustration}
                ageRange={course.ageRange}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PLANNED MODULES (LOCKED PREVIEW) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
        <div className="mb-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B8F]">
            RENCANA KURIKULUM · TERKUNCI HINGGA RILIS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-1">
            Peta modul yang sedang kami susun & verifikasi
          </h2>
          <p className="text-sm text-[#4A546B] mt-1.5">
            Estimasi {course.modulesCount} modul inti ({course.lessonsCount} unit video + bacaan interaktif). Seluruh klaim sedang melewati proses verifikasi sumber primer dan review klinis.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {course.plannedModules.map((m) => (
            <div
              key={m.code}
              className="km-card p-5 flex items-start justify-between gap-4 bg-white/85"
            >
              <div>
                <span className="inline-flex rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#45557A] mb-2">
                  MODUL {m.code}
                </span>
                <h3 className="font-display text-base font-bold text-[#1A2744] mb-1">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A546B] leading-relaxed">
                  {m.summary}
                </p>
              </div>
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6F7F4] text-[#7A849A]"
                aria-label="Materi terkunci hingga kelas dirilis"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* AVAILABLE NOW CROSS-PROMO */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-16">
        <div className="rounded-[24px] bg-[#1A2744] p-6 sm:p-8 text-white grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3 py-1 font-display text-[11px] font-bold text-white mb-3">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              SUDAH TERSEDIA HARI INI
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold mb-2">
              Sambil menunggu rilis, mulai dari Kursus Anti-GTM sekarang
            </h2>
            <p className="text-sm text-[#D5F1E8] max-w-xl mb-5">
              21 unit belajar ringkas (11 video inti + 10 panduan interaktif), 6 alat praktik, 4 worksheet PDF A4, dan 106 referensi terverifikasi WHO dan IDAI. Harga Rilis Perdana mulai Rp 109.000 dengan Garansi Kepuasan 7 Hari.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/kelas/anti-gtm"
                className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Kursus Anti-GTM</span>
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 font-display text-sm font-semibold text-white hover:bg-white/20 transition-colors no-underline"
              >
                <span>Kembali ke Katalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <img
            src="/brand/illo-bowl.svg"
            alt="Ilustrasi mangkuk MPASI Kidomido"
            className="hidden md:block h-32 w-32"
          />
        </div>
      </section>
    </div>
  );
}
