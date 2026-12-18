"use client";

import React from "react";
import Link from "next/link";
import { Award, Lock, Printer, ArrowRight } from "lucide-react";
import { useCourse } from "../components/course/CourseContext";
import { CourseHeader } from "../components/course/CourseHeader";
import { LmsFooter } from "../components/course/LmsFooter";

export default function CertificatePage() {
  const { state, isCourseOwned, setCertificateName } = useCourse();
  const posttest = state.quizScores["posttest-gtm"];
  const unlocked = isCourseOwned("anti-gtm") && Boolean(posttest?.passed);

  const displayName = state.certificateName.trim() || "Bunda dan Ayah";
  const completedDate = posttest?.completedAt
    ? new Date(posttest.completedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <CourseHeader />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
        {!unlocked ? (
          <div className="km-card p-8 sm:p-10 text-center max-w-xl mx-auto">
            <span className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF2C7] text-[#C99300]">
              <Lock className="h-7 w-7" />
            </span>
            <h1 className="font-display text-2xl font-bold text-[#1A2744] mb-2">
              Sertifikat belum terbuka
            </h1>
            <p className="text-sm text-[#4A546B] mb-6 leading-relaxed">
              Selesaikan <strong>Post-test</strong> pada unit Penutup dengan skor minimal <strong>75%</strong> untuk membuka dan mencetak Sertifikat Penyelesaian Kursus Anti-GTM Kidomido.
            </p>
            <Link
              href="/kelas/anti-gtm/penutup/rencana-aksi-14-hari-posttest"
              className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm no-underline"
            >
              <span>Buka Halaman Post-Test</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div>
            <div className="no-print mb-6 km-card p-5 flex flex-wrap items-end justify-between gap-4">
              <label className="flex-1 min-w-[220px] block text-xs font-semibold text-[#1A2744]">
                Nama yang ditampilkan di sertifikat
                <input
                  type="text"
                  value={state.certificateName}
                  onChange={(e) => setCertificateName(e.target.value)}
                  placeholder="Tulis nama Bunda atau Ayah..."
                  className="mt-1.5 w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-3.5 text-base font-medium text-[#1A2744]"
                />
              </label>
              <button
                type="button"
                onClick={() => window.print()}
                className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm"
              >
                <Printer className="h-4 w-4" />
                Cetak / Simpan PDF
              </button>
            </div>

            {/* Printable Certificate Frame */}
            <div className="rounded-[28px] border-4 border-[#1A2744] bg-white p-8 sm:p-14 text-center shadow-[0_18px_48px_rgba(26,39,68,0.14)] relative overflow-hidden">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D5F1E8]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-[#FFF2C7]"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <img
                    src="/brand/logo-mark.svg"
                    alt="Kidomido"
                    className="h-12 w-12"
                  />
                  <div className="text-left leading-none">
                    <div className="font-display text-2xl font-bold text-[#1A2744]">
                      Kidomido
                    </div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5B6B8F] mt-0.5">
                      TEMAN PARENTING
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D5F1E8] px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#0E7C64] mb-4">
                  <Award className="h-4 w-4" />
                  SERTIFIKAT PENYELESAIAN
                </span>

                <p className="text-sm text-[#4A546B] mb-2">Diberikan kepada</p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1A2744] mb-4">
                  {displayName}
                </h1>
                <p className="text-sm sm:text-base text-[#4A546B] max-w-xl mx-auto leading-relaxed mb-8">
                  Atas keberhasilan menyelesaikan seluruh rangkaian{" "}
                  <strong className="text-[#1A2744]">
                    Kursus Online Anti-GTM Kidomido (5 Modul)
                  </strong>{" "}
                  dengan skor Post-test{" "}
                  <strong className="tabular-nums text-[#0E7C64]">
                    {posttest?.score}/{posttest?.total}
                  </strong>
                  .
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E5DD] pt-6 text-xs text-[#4A546B] max-w-lg mx-auto">
                  <div className="text-left">
                    <div className="font-display font-bold text-[#1A2744]">
                      Tanggal Penyelesaian
                    </div>
                    <div>{completedDate}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-[#1A2744]">
                      Tim Kurikulum Kidomido
                    </div>
                    <div>Teman Parenting · Kursus Anti-GTM</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <LmsFooter />
    </div>
  );
}
