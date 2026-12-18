"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Check,
  Eye,
  EyeOff,
  Lock,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Unlock,
} from "lucide-react";
import { COURSE_TOOLS, CourseToolItem, ToolWidgetKey } from "@/lib/tools-registry";
import { useCourse } from "@/app/components/course/CourseContext";
import { FoodJournal } from "@/app/components/course/FoodJournal";
import { Calculator } from "@/app/components/course/Calculator";
import { ScheduleBuilder } from "@/app/components/course/ScheduleBuilder";
import { RedFlagChecker } from "@/app/components/course/RedFlagChecker";
import { FoodChainBuilder } from "@/app/components/course/FoodChainBuilder";
import { WorksheetDownloadsCard } from "@/app/components/course/WorksheetDownloadsCard";
import { CheckoutModal } from "@/app/components/course/CheckoutModal";
import { getMarketingHref } from "@/lib/domains";

function renderToolWidget(key: ToolWidgetKey) {
  switch (key) {
    case "food-journal":
      return <FoodJournal />;
    case "kalkulator-susu":
      return <Calculator mode="milk-limit" />;
    case "kalkulator-mpasi":
      return <Calculator mode="mpasi-energy" />;
    case "jadwal-makan":
      return <ScheduleBuilder />;
    case "red-flag-checker":
      return <RedFlagChecker />;
    case "food-chaining":
      return <FoodChainBuilder />;
    case "worksheet-pdf":
      return <WorksheetDownloadsCard />;
  }
}

export function AdaptiveToolsHub() {
  const {
    hydrated,
    hasExtraTools,
    isToolHidden,
    toggleToolHidden,
    resetHiddenTools,
    isWaitlisted,
    toggleWaitlist,
  } = useCourse();

  const [activeTab, setActiveTab] = useState<"active" | "other">("active");
  const [manageOpen, setManageOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const isToolUnlocked = (tool: CourseToolItem) => {
    if (tool.status !== "available") return false;
    const ownedTools = hydrated ? hasExtraTools(tool.courseSlug) : false;
    return ownedTools || Boolean(tool.freePreview);
  };

  const unlockedTools = COURSE_TOOLS.filter(isToolUnlocked);
  const lockedTools = COURSE_TOOLS.filter((t) => !isToolUnlocked(t));

  const visibleTools = unlockedTools.filter(
    (t) => !(hydrated && isToolHidden(t.id))
  );
  const hiddenCount = unlockedTools.length - visibleTools.length;
  const antiGtmOwned = hydrated ? hasExtraTools("anti-gtm") : false;

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      {/* Header */}
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            ALAT PRAKTIK HARIAN · KIDOMIDO
          </span>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
            Kotak alat yang menyesuaikan kelas Bunda dan Ayah
          </h1>
          <p className="text-sm sm:text-base text-[#4A546B] mt-1 max-w-2xl">
            Alat praktik terbuka otomatis mengikuti kelas yang Bunda dan Ayah miliki. Aktifkan atau sembunyikan alat sesuai fase usia si kecil agar tampilan harian tetap ringkas.
          </p>
        </div>
        <img
          src="/brand/illo-journal.svg"
          alt="Ilustrasi jurnal Kidomido"
          className="hidden sm:block h-24 w-24 shrink-0"
        />
      </header>

      {/* Top Controls Bar: Tabs + Atur Alat Button */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="Kategori alat praktik"
          className="inline-flex rounded-full border border-[#E7E5DD] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "active"}
            onClick={() => setActiveTab("active")}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 font-display text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "active"
                ? "bg-[#1A2744] text-white"
                : "text-[#4A546B] hover:text-[#1A2744]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Alat Aktif Saya ({visibleTools.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "other"}
            onClick={() => setActiveTab("other")}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 font-display text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "other"
                ? "bg-[#1A2744] text-white"
                : "text-[#4A546B] hover:text-[#1A2744]"
            }`}
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Alat di Kelas Lain ({lockedTools.length})</span>
          </button>
        </div>

        {activeTab === "active" && unlockedTools.length > 1 && (
          <button
            type="button"
            onClick={() => setManageOpen((v) => !v)}
            aria-expanded={manageOpen}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 font-display text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              manageOpen
                ? "border-[#12977A] bg-[#D5F1E8] text-[#0E7C64]"
                : "border-[#E7E5DD] bg-white text-[#1A2744] hover:bg-[#E8EBF2]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>
              Atur Alat Harian{hiddenCount > 0 ? ` (${hiddenCount} disembunyikan)` : ""}
            </span>
          </button>
        )}
      </div>

      {/* === TAB 1: ALAT AKTIF SAYA (CLEAN DAILY WORKSPACE) === */}
      {activeTab === "active" && (
        <>
          {/* Activate / Deactivate Drawer */}
          {manageOpen && (
            <section
              aria-label="Pengaturan aktif dan nonaktif alat harian"
              className="no-print mb-6 rounded-[22px] border border-[#12977A]/35 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-display text-base font-bold text-[#1A2744]">
                    Pilih alat yang ingin ditampilkan setiap hari
                  </h2>
                  <p className="text-xs text-[#4A546B]">
                    Menyembunyikan alat tidak menghapus data Bunda dan Ayah. Alat dapat diaktifkan kembali kapan saja.
                  </p>
                </div>
                {hiddenCount > 0 && (
                  <button
                    type="button"
                    onClick={resetHiddenTools}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F7F4] px-3 py-1.5 font-display text-xs font-semibold text-[#0E7C64] hover:bg-[#D5F1E8] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tampilkan semua</span>
                  </button>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {unlockedTools.map((tool) => {
                  const hidden = hydrated && isToolHidden(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleToolHidden(tool.id)}
                      className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                        hidden
                          ? "border-[#EFEEE8] bg-[#F6F7F4]/60 text-[#7A849A]"
                          : "border-[#12977A]/35 bg-[#D5F1E8]/35 text-[#1A2744]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold truncate">
                          {tool.shortLabel}
                        </div>
                        <div className="text-[11px] text-[#5B6B8F]">
                          {tool.courseTitle} · {tool.ageRange}
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-display text-[11px] font-bold ${
                          hidden
                            ? "bg-[#E8EBF2] text-[#5B6B8F]"
                            : "bg-[#12977A] text-white"
                        }`}
                      >
                        {hidden ? (
                          <>
                            <EyeOff className="h-3 w-3" aria-hidden="true" />
                            <span>Nonaktif</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3 w-3" aria-hidden="true" />
                            <span>Aktif</span>
                          </>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Quick Jump Pills (only active visible tools) */}
          {visibleTools.length > 0 && (
            <nav
              aria-label="Lompat cepat ke alat aktif"
              className="no-print flex flex-wrap gap-2 mb-6"
            >
              {visibleTools.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E7E5DD] bg-white px-4 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#D5F1E8] hover:text-[#0E7C64] no-underline"
                >
                  <span>{t.shortLabel}</span>
                  {t.freePreview && !antiGtmOwned && (
                    <span className="rounded-full bg-[#D5F1E8] px-2 py-0.5 text-[10px] font-bold text-[#0E7C64]">
                      Gratis
                    </span>
                  )}
                </a>
              ))}
            </nav>
          )}

          {/* Active Tools Stack */}
          {visibleTools.length > 0 ? (
            <div className="space-y-6">
              {visibleTools.map((tool) => (
                <div key={tool.id} id={tool.id} className="scroll-mt-24">
                  {tool.widgetKey && renderToolWidget(tool.widgetKey)}
                </div>
              ))}
            </div>
          ) : (
            <section className="km-card p-8 text-center">
              <h2 className="font-display text-lg font-bold text-[#1A2744] mb-1.5">
                Semua alat harian sedang disembunyikan
              </h2>
              <p className="text-sm text-[#4A546B] mb-4">
                Aktifkan kembali alat yang ingin Bunda dan Ayah gunakan sehari-hari lewat tombol di bawah.
              </p>
              <button
                type="button"
                onClick={resetHiddenTools}
                className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tampilkan Semua Alat Milik Saya</span>
              </button>
            </section>
          )}

          {/* Friendly Upsell Banner ONLY when Anti-GTM is not yet owned (Free Preview Mode) */}
          {!antiGtmOwned && (
            <section className="no-print mt-8 rounded-[24px] bg-[#1A2744] p-6 sm:p-7 text-white flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold text-[#FCBF10] mb-2.5">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  6 ALAT ANTI-GTM LAINNYA MASIH TERKUNCI
                </span>
                <h2 className="font-display text-xl font-bold mb-1.5">
                  Buka Food Journal 7 Hari, Jadwal Makan, Red Flag Checker & 4 PDF
                </h2>
                <p className="text-xs sm:text-sm text-[#D5F1E8] leading-relaxed">
                  Kalkulator Susu di atas dapat digunakan gratis. Untuk membuka seluruh alat praktik Anti-GTM beserta 21 unit belajarnya, beli Kursus Anti-GTM secara terpisah sekali saja.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm cursor-pointer"
                >
                  <Unlock className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Paket + Ekstra Tools</span>
                </button>
                <a
                  href={getMarketingHref("/kelas/anti-gtm")}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 font-display text-xs sm:text-sm font-semibold text-white hover:bg-white/20 no-underline"
                >
                  <span>Lihat Isi Kelas</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </section>
          )}
        </>
      )}

      {/* === TAB 2: ALAT DI KELAS LAIN (ISOLATED LOCKED DISCOVERY) === */}
      {activeTab === "other" && (
        <section aria-label="Alat praktik di kelas lain">
          <div className="mb-5 rounded-2xl border border-[#E7E5DD] bg-white p-4 text-xs sm:text-sm text-[#4A546B]">
            Setiap alat praktik otomatis terbuka saat Bunda dan Ayah membeli kelas terkait secara terpisah. Alat dari kelas yang belum dimiliki disimpan di tab ini agar tampilan harian tetap ringkas.
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {lockedTools.map((tool) => {
              const isAntiGtmTool = tool.courseSlug === "anti-gtm";
              const waitlisted = hydrated && isWaitlisted(tool.courseSlug);

              return (
                <article
                  key={tool.id}
                  className="km-card p-5 flex flex-col justify-between bg-white/95"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[11px] font-bold ${
                          isAntiGtmTool
                            ? "bg-[#FFF2C7] text-[#8A5F00]"
                            : "bg-[#E8EBF2] text-[#45557A]"
                        }`}
                      >
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {isAntiGtmTool
                            ? "Bagian dari Kursus Anti-GTM"
                            : `Segera Hadir · ${tool.courseTitle}`}
                        </span>
                      </span>
                      <span className="rounded-full bg-[#F6F7F4] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#5B6B8F]">
                        {tool.ageRange}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5 mb-4">
                      {tool.illustration && (
                        <img
                          src={tool.illustration}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-xl bg-[#F6F7F4] p-1.5 opacity-80"
                        />
                      )}
                      <div>
                        <h3 className="font-display text-base font-bold text-[#1A2744] leading-snug">
                          {tool.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EFEEE8] flex flex-wrap items-center gap-2">
                    {isAntiGtmTool ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setCheckoutOpen(true)}
                          className="km-btn-primary inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs sm:text-sm cursor-pointer"
                        >
                          <Unlock className="h-4 w-4" aria-hidden="true" />
                          <span>Buka + Ekstra Tools</span>
                        </button>
                        <a
                          href={getMarketingHref("/kelas/anti-gtm")}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-3.5 font-display text-xs font-semibold text-[#1A2744] no-underline"
                        >
                          Lihat Isi Kelas
                        </a>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleWaitlist(tool.courseSlug)}
                          className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 font-display text-xs font-semibold transition-colors cursor-pointer ${
                            waitlisted
                              ? "bg-[#D5F1E8] text-[#0E7C64]"
                              : "bg-[#F6F7F4] text-[#1A2744] hover:bg-[#E8EBF2]"
                          }`}
                        >
                          {waitlisted ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Terdaftar Waitlist</span>
                            </>
                          ) : (
                            <>
                              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Ingatkan Saat Kelas Rilis</span>
                            </>
                          )}
                        </button>
                        <Link
                          href={`/kelas/${tool.courseSlug}`}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#E7E5DD] bg-white px-3.5 font-display text-xs font-semibold text-[#5B6B8F] hover:text-[#1A2744] no-underline"
                        >
                          Lihat Kelas
                        </Link>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        initialPlan="extra"
      />
    </main>
  );
}
