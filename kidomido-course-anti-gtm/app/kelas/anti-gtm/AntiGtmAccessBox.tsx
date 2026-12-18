"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  CreditCard,
  FileText,
  KeyRound,
  Library,
  Lock,
  Mail,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Unlock,
  Wrench,
  X,
} from "lucide-react";
import { COURSE_MODULES, getAllLessons, lessonHref } from "@/lib/curriculum";
import { getCourseBySlug } from "@/lib/catalog";
import { getMarketingHref } from "@/lib/domains";
import { useCourse } from "@/app/components/course/CourseContext";
import { CheckoutModal, type LivePricingData } from "@/app/components/course/CheckoutModal";
import {
  InlinePromoTimer,
  StickyOfferBar,
} from "@/app/components/course/LandingConversionKit";
import {
  formatWhatsAppDisplay,
  getWhatsAppSupportUrl,
} from "@/lib/support";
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

const PAIN_SCENARIOS = [
  {
    title: "Drama 1 jam setiap jam makan",
    body: "Sudah masak sepenuh hati, tapi begitu sendok didekatkan, mulut si kecil langsung rapat.",
  },
  {
    title: "Mingkem, melepeh, atau mengemut lama",
    body: "Baru lihat sendok langsung bereaksi negatif. Akhirnya anak menangis dan Bunda dan Ayah ikut merasa bersalah.",
  },
  {
    title: "Susu habis, tapi nasi dan lauk ditolak",
    body: "Botol susu selalu habis, tapi begitu ditawarkan makanan keluarga, anak langsung menggelengkan kepala atau kabur dari kursi makan.",
  },
  {
    title: "Cemas setiap menimbang berat badan di kurva KIA",
    body: "Berat badan anak melandai atau naik tipis, sementara komentar orang sekitar membuat Bunda dan Ayah makin tertekan.",
  },
  {
    title: "Banjir saran yang simpang siur di media sosial",
    body: "Satu konten menyarankan menyuapi sambil main gadget, konten lain melarang total. Akhirnya Bunda dan Ayah bingung harus mulai membenahi dari mana.",
  },
  {
    title: "Waswas ada penyebab medis yang terlewat",
    body: "Ragu apakah ini sekadar fase perilaku wajar, salah jadwal atau tekstur, atau tanda Anemia Defisiensi Besi, alergi susu sapi, sembelit, hingga refluks.",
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

const FIT_FOR = [
  "Bunda dan Ayah yang memiliki anak usia 6 hingga 36 bulan dengan kondisi GTM, pilih-pilih makanan, atau susah naik tekstur.",
  "Orang tua yang ingin menyiapkan fondasi MPASI dengan tepat sejak awal agar tidak terjebak dalam pola paksaan dan distraksi layar.",
  "Orang tua sibuk yang butuh materi ringkas 5 hingga 10 menit per unit dan bisa langsung dibuka di HP kapan saja.",
  "Bunda dan Ayah yang ingin tahu pasti kapan GTM bisa dibenahi di meja makan, atau kapan wajib segera dirujuk ke Dokter Spesialis Anak.",
  "Keluarga yang menginginkan panduan berdasarkan pedoman medis resmi (WHO dan IDAI), bukan mitos turun-temurun.",
];

const NOT_FIT_FOR = [
  "Mencari \"trik sulap 1 hari\" agar anak langsung lahap tanpa mau membenahi jadwal, suasana makan, atau akar penyebabnya.",
  "Mengharapkan diagnosis medis sebagai pengganti pemeriksaan langsung oleh Dokter Spesialis Anak (kelas ini bersifat edukasi).",
  "Hanya mencari kumpulan ratusan resep tanpa peduli pada pola lapar-kenyang, tekstur, dan respons makan anak.",
];

const PAYMENT_METHODS = [
  "QRIS Otomatis",
  "GoPay",
  "BCA VA",
  "BNI VA",
  "BRI VA",
  "Mandiri",
  "BSI",
  "Permata",
];

const SALES_FAQS = [
  {
    q: "Setelah bayar lewat QRIS atau Virtual Account, apakah akses kelas langsung aktif atau harus menunggu admin manual?",
    a: "Otomatis dan instan. Begitu pembayaran terkonfirmasi oleh sistem Midtrans, tautan ruang belajar beserta password sementara akan langsung terkirim ke email Bunda dan Ayah. Saat login pertama kali, Bunda dan Ayah akan langsung diminta membuat password pribadi.",
  },
  {
    q: "Apa bedanya Paket Belajar (Rp 109.000) dan Paket Lengkap + Ekstra Tools (Rp 129.000)?",
    a: "Cuma dengan tambah Rp 20.000, Paket Lengkap sudah berisi seluruh 21 unit materi sekaligus 6 alat praktik harian di HP (Food Journal Digital, Skala BAB mBSFS-C, Kalkulator Susu, Penyusun Jadwal Makan, Food Chaining, Red Flag Checker) dan 4 worksheet PDF A4 siap cetak untuk dibawa kontrol ke dokter anak.",
  },
  {
    q: "Apakah bisa dibuka di HP Android lama tanpa mengunduh aplikasi?",
    a: "Bisa. Bunda dan Ayah cukup membuka ruang belajar Kidomido langsung dari browser HP (Chrome atau Safari) tanpa menginstal aplikasi tambahan. Tampilannya kami buat ringan agar tetap lancar dipakai di HP dengan RAM terbatas.",
  },
  {
    q: "Bagaimana cara kerja Garansi Kepuasan 7 Hari?",
    a: "Jika dalam 7 hari kalender sejak pembayaran Bunda dan Ayah merasa materinya tidak membantu atau tidak sesuai harapan, cukup hubungi Admin Kidomido melalui WhatsApp atau email dengan menyertakan nomor pesanan. Selama progres selesai masih di bawah 25% dan paket PDF belum diunduh penuh, kami kembalikan dana 100%.",
  },
  {
    q: "Untuk anak usia berapa Kursus Anti-GTM ini paling relevan?",
    a: "Kami menyusun kelas ini khusus untuk orang tua dengan anak usia 6 hingga 36 bulan (masa MPASI sampai batita). Meski begitu, prinsip Feeding Rules, Division of Responsibility (sDOR), Food Chaining, dan evaluasi tanda bahaya tetap berguna hingga anak usia prasekolah.",
  },
  {
    q: "Apakah ada biaya langganan bulanan atau perpanjangan?",
    a: "Tidak ada. Bunda dan Ayah cukup bayar sekali untuk akses selamanya ke Kursus Anti-GTM beserta pembaruan materinya. Kelas Kidomido lain nanti bisa dipilih terpisah sesuai kebutuhan fase anak.",
  },
  {
    q: "Apakah kelas ini menggantikan konsultasi dokter spesialis anak?",
    a: "Tidak. Seluruh materi bersifat edukatif untuk mendampingi orang tua di rumah dan tidak menggantikan pemeriksaan langsung dokter. Kelas ini justru membantu Bunda dan Ayah mengenali tanda bahaya sejak awal dan menyiapkan catatan Food Journal agar sesi konsultasi ke dokter anak lebih terarah.",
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
    authLoading,
    authUser,
    isCourseOwned,
    hasExtraTools,
    isLessonCompleted,
  } = useCourse();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<"basic" | "extra">("extra");
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    "modul-00": true,
    "modul-01": true,
    "modul-02": true,
  });
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const course = getCourseBySlug("anti-gtm")!;
  const owned =
    surface === "marketing" ? false : hydrated ? isCourseOwned("anti-gtm") : false;
  const ownsExtraTools = hydrated && hasExtraTools("anti-gtm");

  const basicAmount = livePricing?.basic.amount ?? 109_000;
  const basicOriginal = livePricing?.basic.originalAmount ?? 249_000;
  const extraAmount = livePricing?.extra.amount ?? 129_000;
  const extraOriginal = livePricing?.extra.originalAmount ?? 299_000;
  const priceDiff = Math.max(0, extraAmount - basicAmount);
  const basicDiscPct = Math.round(((basicOriginal - basicAmount) / basicOriginal) * 100);
  const extraDiscPct = Math.round(((extraOriginal - extraAmount) / extraOriginal) * 100);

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

  const toggleModule = (slug: string) => {
    setOpenModules((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const allExpanded = COURSE_MODULES.every((m) => Boolean(openModules[m.slug]));
  const toggleAllModules = () => {
    const next: Record<string, boolean> = {};
    for (const m of COURSE_MODULES) {
      next[m.slug] = !allExpanded;
    }
    setOpenModules(next);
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

  /* =========================================================================
   * VIEW A: OWNED COURSE HOME (Kelasku -> /belajar/anti-gtm -> Kurikulum Modul)
   * ========================================================================= */
  if (owned) {
    return (
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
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
              Progres belajar Bunda dan Ayah tersimpan otomatis di akun Kidomido. Lanjutkan dari materi terakhir atau pilih modul di bawah.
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
                Cari seluruh pedoman resmi &amp; studi terverifikasi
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
                  ? "Terbuka, siap diunduh dan dicetak"
                  : "Selesaikan Post-test (≥75%) untuk membuka"}
              </div>
            </div>
          </Link>
        </section>

        {/* KURIKULUM KURSUS ANTI-GTM: Daftar Modul & Progres per Unit */}
        <section id="silabus">
          <div className="mb-5">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              KURIKULUM KURSUS ANTI-GTM
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mt-0.5">
              Daftar Modul &amp; Progres per Unit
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
   * LMS GATE: When accessed at /belajar/anti-gtm without active ownership
   * ========================================================================= */
  if (surface === "lms" && !owned) {
    return (
      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
        <div className="km-card p-8 sm:p-10 text-center">
          <img
            src="/brand/illo-bowl.svg"
            alt="Ilustrasi Kursus Anti-GTM Kidomido"
            className="mx-auto h-24 w-24 mb-4"
          />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBF2] px-3 py-1 font-display text-xs font-bold text-[#45557A] mb-3">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            RUANG BELAJAR MEMBER · KURSUS ANTI-GTM
          </span>
          <h1 className="font-display text-2xl font-bold text-[#1A2744] mb-2">
            {authLoading
              ? "Memeriksa akses kelas..."
              : authUser
                ? "Akun ini belum memiliki akses Kursus Anti-GTM"
                : "Masuk untuk membuka ruang belajar Kursus Anti-GTM"}
          </h1>
          <p className="text-sm text-[#4A546B] max-w-md mx-auto mb-6 leading-relaxed">
            {authUser
              ? `Bunda dan Ayah masuk sebagai ${authUser.email}. Jika sudah membeli dengan email berbeda, silakan keluar lalu masuk memakai email pembelian.`
              : "Gunakan email pembelian dan password akun Kidomido Bunda dan Ayah untuk mengakses 21 unit belajar, alat praktik, dan progres tersinkronisasi."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {!authUser && (
              <Link
                href="/login?next=/belajar/anti-gtm"
                className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-6 text-sm no-underline"
              >
                <KeyRound className="h-4 w-4" aria-hidden="true" />
                <span>Masuk Akun Member</span>
              </Link>
            )}
            <a
              href={getMarketingHref("/kelas/anti-gtm")}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[14px] border border-[#E7E5DD] bg-[#F6F7F4] px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#E8EBF2] no-underline transition-colors"
            >
              <span>Lihat Detail &amp; Beli Kelas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>
    );
  }

  /* =========================================================================
   * VIEW B: DIRECT-RESPONSE PRODUCT SALES LANDING PAGE (ANTI-SLOP COPY)
   * ========================================================================= */
  return (
    <>
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        initialPlan={checkoutPlan}
        pricing={livePricing}
      />

      {/* BLOCK 1: ABOVE-THE-FOLD HERO */}
      <section className="relative overflow-hidden border-b border-[#E7E5DD] bg-white">
        <div
          className="km-dots pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4E0] px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#C9332B]">
                  PROMO RILIS PERDANA · HEMAT S.D. {extraDiscPct}%
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D5F1E8] px-3 py-1.5 font-display text-xs font-semibold text-[#0E7C64]">
                  Usia 6–36 Bulan
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1A2744] leading-[1.14] mb-4">
                Akhiri drama GTM dan{" "}
                <span className="text-[#5B6B8F]">pahami penyebab si kecil susah makan</span>.{" "}
                <span className="text-[#12977A]">Tanpa suap paksa</span>,{" "}
                <span className="text-[#FF5757]">tanpa stres</span>.
              </h1>

              <p className="text-base sm:text-lg text-[#4A546B] leading-relaxed mb-6 max-w-xl">
                Kelas online ringkas yang disusun dari <strong>106 sumber ilmiah WHO dan IDAI</strong>. Kami bantu Bunda dan Ayah memahami penyebab perilaku dan medis, menata jadwal serta tekstur makanan, lengkap dengan 6 alat praktik harian dan 4 lembar kerja (worksheet) PDF siap cetak.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-5">
                <a
                  href="#paket"
                  className="km-btn-primary inline-flex min-h-[54px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-[14px] px-7 text-sm sm:text-base no-underline shadow-[0_10px_24px_rgba(18,151,122,0.28)]"
                >
                  <Unlock className="h-5 w-5" aria-hidden="true" />
                  <span>Dapatkan Harga Perdana: Mulai Rp {basicAmount.toLocaleString("id-ID")}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#4A546B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                  Garansi Uang Kembali 7 Hari
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                  Bayar sekali, akses selamanya
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                  QRIS · GoPay · VA Instan
                </span>
              </div>
            </div>

            {/* Hero Offer Card */}
            <div className="flex justify-center">
              <div className="relative rounded-[28px] border-2 border-[#12977A]/35 bg-[#F6F7F4] p-6 sm:p-7 shadow-[0_20px_52px_rgba(26,39,68,0.12)] max-w-md w-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A2744] px-3 py-1 font-display text-[11px] font-bold text-[#FCBF10]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PAKET PALING LENGKAP</span>
                  </span>
                  <span className="rounded-full bg-[#FFE4E0] px-2.5 py-1 font-display text-[11px] font-bold text-[#C9332B]">
                    Hemat {extraDiscPct}%
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="/brand/illo-bowl.svg"
                    alt="Ilustrasi Kursus Anti-GTM Kidomido"
                    width={96}
                    height={96}
                    className="h-24 w-24 shrink-0 rounded-2xl bg-white p-2 shadow-xs"
                  />
                  <div>
                    <div className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F]">
                      Kursus Anti-GTM + Ekstra Tools
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#0E7C64]">
                        Rp {extraAmount.toLocaleString("id-ID")}
                      </span>
                      <span className="text-xs font-medium text-[#8A91A3] line-through tabular-nums">
                        Rp {extraOriginal.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#4A546B] mt-0.5">
                      Atau pilih Paket Belajar saja:{" "}
                      <span className="line-through text-[#8A91A3]">
                        Rp {basicOriginal.toLocaleString("id-ID")}
                      </span>{" "}
                      <strong className="text-[#1A2744] tabular-nums">
                        Rp {basicAmount.toLocaleString("id-ID")}
                      </strong>
                    </div>
                  </div>
                </div>

                <ul className="rounded-2xl bg-white p-4 shadow-xs mb-4 space-y-2 text-xs text-[#1A2744]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
                    <span>21 Unit Ringkas (11 Video Inti + 10 Panduan Interaktif)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
                    <span>6 Alat Praktik Harian di HP + 4 Worksheet PDF A4</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
                    <span>Akses Instan via Email + Garansi 7 Hari Uang Kembali</span>
                  </li>
                </ul>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openCheckout("extra")}
                    className="km-btn-primary inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-sm cursor-pointer"
                  >
                    <Unlock className="h-4 w-4" aria-hidden="true" />
                    <span>Ambil Paket Lengkap: Rp {extraAmount.toLocaleString("id-ID")}</span>
                  </button>
                  <a
                    href="#paket"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E7E5DD] px-4 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#E8EBF2] transition-colors no-underline"
                  >
                    <span>Bandingkan Paket Rp 109rb vs Rp 129rb</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-3 pt-3 border-t border-[#E7E5DD] flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-display font-semibold text-[#5B6B8F]">
                  <span>QRIS</span>
                  <span>·</span>
                  <span>GoPay</span>
                  <span>·</span>
                  <span>BCA / BNI / BRI / Mandiri VA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 2: SUMBER ILMIAH TRUST BAR */}
      <section className="border-b border-[#E7E5DD] bg-[#1A2744] py-4 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FCBF10]">
            DISUSUN BERDASARKAN 106 PEDOMAN RESMI DAN LITERATUR KLINIS
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {GUIDELINES.map((g) => (
              <span
                key={g}
                className="rounded-full bg-white/10 px-3 py-1 font-display text-xs font-semibold text-[#E8EBF2]"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 3: MASALAH YANG SERING DIHADAPI + MENGAPA PERLU SEGERA DITANGANI */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] leading-tight">
            Sering mengalami hal ini saat jam makan?
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-7">
          {PAIN_SCENARIOS.map((item, idx) => (
            <div key={item.title} className="km-card p-5 flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFE4E0] font-display text-sm font-bold text-[#C9332B] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-bold text-[#1A2744] leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[#4A546B] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Urgency Banner */}
        <div className="rounded-[24px] bg-[#1A2744] p-6 sm:p-8 text-white grid gap-5 md:grid-cols-[1fr_auto] items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5757] px-3 py-1 font-display text-[11px] font-bold text-white mb-3">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              MENGAPA PERLU SEGERA DITANGANI?
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mb-2">
              Usia 6 hingga 23 bulan adalah masa pertumbuhan otak dan gizi paling cepat yang tidak terulang.
            </h3>
            <p className="text-sm text-[#D5F1E8] leading-relaxed max-w-2xl">
              Menunggu sambil terus memaksa atau menyuapi lewat gadget justru membuat anak makin menolak makan. Kita juga bisa melewatkan tanda medis penting seperti Anemia Defisiensi Besi.
            </p>
          </div>
          <a
            href="#paket"
            className="km-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 text-sm no-underline shrink-0"
          >
            <span>Benahi mulai hari ini dengan panduan yang jelas</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* BLOCK 4: LIHAT ISI RUANG BELAJAR KIDOMIDO */}
      <section className="border-y border-[#E7E5DD] bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              LIHAT ISI RUANG BELAJAR KIDOMIDO
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-2">
              Ruang belajar interaktif langsung di browser HP, lengkap dengan video, kuis, dan alat catat harian.
            </h2>
            <p className="text-sm sm:text-base text-[#4A546B] mt-2">
              Dirancang khusus untuk orang tua sibuk. Materinya ringan dibuka di browser HP tanpa perlu instal aplikasi, dibagi menjadi unit 5 hingga 10 menit, dan dilengkapi alat praktik harian.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Preview 1: LMS Lesson Player */}
            <div className="km-card p-6 bg-[#F6F7F4] flex flex-col justify-between">
              <div>
                <div className="rounded-2xl border border-[#E7E5DD] bg-white p-4 mb-5 shadow-xs">
                  <div className="flex items-center justify-between text-[10px] font-display font-bold text-[#5B6B8F] mb-2">
                    <span className="inline-flex items-center gap-1 text-[#0E7C64]">
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      RUANG BELAJAR LMS
                    </span>
                    <span className="tabular-nums">21 Unit</span>
                  </div>
                  <div className="rounded-xl bg-[#1A2744] p-3 text-white mb-2.5 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12977A]">
                      <PlayCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold truncate">
                        1.2 Tiga Jebakan Pengasuhan
                      </div>
                      <div className="text-[10px] text-[#D5F1E8]">
                        Video Inti 3:19 · Kuis + Checklist
                      </div>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#EFEEE8] overflow-hidden">
                    <div className="h-full w-2/3 rounded-full bg-[#12977A]" />
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1A2744] mb-1.5">
                  21 Unit (11 Video + 10 Panduan)
                </h3>
                <p className="text-sm text-[#4A546B] leading-relaxed">
                  Alur belajar tersusun rapi dari dasar hingga mahir, tidak tumpang tindih, dilengkapi diagram, studi kasus, dan kuis pemahaman singkat.
                </p>
              </div>
            </div>

            {/* Preview 2: 6 Daily Interactive Tools */}
            <div className="km-card p-6 bg-[#F6F7F4] flex flex-col justify-between">
              <div>
                <div className="rounded-2xl border border-[#E7E5DD] bg-white p-4 mb-5 shadow-xs">
                  <div className="flex items-center justify-between text-[10px] font-display font-bold text-[#0E7C64] mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      6 ALAT PRAKTIK HARIAN
                    </span>
                    <span className="rounded-full bg-[#D5F1E8] px-2 py-0.5 text-[9px]">
                      EKSTRA TOOLS
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] font-display font-semibold text-[#1A2744]">
                    {[
                      "Food Journal",
                      "Skala BAB mBSFS-C",
                      "Kalkulator Susu",
                      "Penyusun Jadwal",
                      "Food Chaining",
                      "Red Flag Checker",
                    ].map((tool) => (
                      <div
                        key={tool}
                        className="rounded-lg bg-[#F6F7F4] border border-[#EFEEE8] px-2 py-1.5 truncate"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1A2744] mb-1.5">
                  6 Alat Praktik Harian di HP
                </h3>
                <p className="text-sm text-[#4A546B] leading-relaxed">
                  Hitung batas susu sesuai usia, susun jadwal makan dan tidur, catat Food Journal harian, dan cek tanda bahaya kapan saja.
                </p>
              </div>
            </div>

            {/* Preview 3: 4 Printable A4 Worksheets */}
            <div className="km-card p-6 bg-[#F6F7F4] flex flex-col justify-between">
              <div>
                <div className="rounded-2xl border border-[#E7E5DD] bg-white p-4 mb-5 shadow-xs">
                  <div className="flex items-center justify-between text-[10px] font-display font-bold text-[#8A5F00] mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      4 WORKSHEET PDF A4
                    </span>
                    <span className="rounded-full bg-[#FFF2C7] px-2 py-0.5 text-[9px]">
                      SIAP CETAK
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-[#4A546B]">
                    {[
                      "Food Journal 7 Hari (Bawa ke Sp.A)",
                      "Checklist Red Flags Pertumbuhan",
                      "Jadwal Makan & Tekstur per Usia",
                      "Rencana Aksi 14 Hari di Rumah",
                    ].map((pdf) => (
                      <li key={pdf} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#12977A]" aria-hidden="true" />
                        <span className="truncate font-medium text-[#1A2744]">{pdf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <h3 className="font-display text-lg font-bold text-[#1A2744] mb-1.5">
                  4 Worksheet PDF A4 Siap Cetak
                </h3>
                <p className="text-sm text-[#4A546B] leading-relaxed">
                  Tempel di kulkas atau bawa saat kontrol ke Dokter Spesialis Anak agar sesi konsultasi 15 menit menjadi lebih terarah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 5: SILABUS LENGKAP (5 MODUL + 21 UNIT) */}
      <section id="silabus" className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              SILABUS LENGKAP: 5 MODUL + 21 UNIT BELAJAR
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1">
              Kurikulum tersusun rapi dari dasar hingga mahir
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleAllModules}
              className="rounded-xl border border-[#E7E5DD] bg-white px-3.5 py-2 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#E8EBF2] transition-colors cursor-pointer"
            >
              {allExpanded ? "Ringkas Semua Modul" : "Buka Semua 7 Bagian"}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {COURSE_MODULES.map((mod) => {
            const isOpen = Boolean(openModules[mod.slug]);
            const videoCount = mod.lessons.filter((l) => Boolean(l.video)).length;
            return (
              <div key={mod.slug} className="km-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleModule(mod.slug)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-[#F6F7F4]/60 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex rounded-full bg-[#E8EBF2] px-3 py-0.5 font-display text-xs font-bold text-[#45557A]">
                        {mod.code === "END" ? "PENUTUP" : `MODUL ${mod.code}`}
                      </span>
                      <span className="rounded-full bg-[#F6F7F4] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#5B6B8F]">
                        {mod.lessons.length} unit{videoCount > 0 ? ` · ${videoCount} video` : ""}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#1A2744]">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A546B] mt-1 max-w-3xl">
                      {mod.description}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#5B6B8F] mt-1 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-[#EFEEE8]">
                    <div className="grid gap-2 sm:grid-cols-2 mt-3">
                      {mod.lessons.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => openCheckout("extra")}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFEEE8] bg-[#F6F7F4]/50 px-4 py-3 text-left text-sm transition-colors hover:border-[#12977A]/30 hover:bg-[#F6F7F4] cursor-pointer"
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
                          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#5B6B8F]">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            Member
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BLOCK 6: SIAPA YANG COCOK MENGIKUTI KELAS INI? */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-14">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="km-card p-6 sm:p-7 border-[#12977A]/30 bg-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D5F1E8] px-3 py-1 font-display text-xs font-bold text-[#0E7C64] mb-3">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              SIAPA YANG COCOK MENGIKUTI KELAS INI?
            </span>
            <ul className="space-y-3 mt-2">
              {FIT_FOR.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1A2744] leading-relaxed">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="km-card p-6 sm:p-7 bg-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4E0] px-3 py-1 font-display text-xs font-bold text-[#C9332B] mb-3">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              KELAS INI KURANG COCOK JIKA:
            </span>
            <ul className="space-y-3 mt-2">
              {NOT_FIT_FOR.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A546B] leading-relaxed">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFE4E0] text-[#C9332B]">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BLOCK 7: PILIH PAKET BELAJAR · HARGA RILIS PERDANA */}
      <section id="paket" className="border-y border-[#E7E5DD] bg-white py-16 scroll-mt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              PILIH PAKET BELAJAR · HARGA RILIS PERDANA
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-1.5 mb-3">
              Bayar sekali untuk ketenangan di setiap jam makan. Akses selamanya.
            </h2>
            <p className="text-sm text-[#4A546B] mb-5">
              Bandingkan kedua paket di bawah. Cuma tambah{" "}
              <strong className="text-[#0E7C64]">
                Rp {priceDiff.toLocaleString("id-ID")}
              </strong>
              , Bunda dan Ayah langsung mendapat 6 alat praktik harian dan 4 worksheet PDF A4 siap cetak.
            </p>
            <InlinePromoTimer />
          </div>

          {/* 2-Tier Pricing Comparison Grid */}
          <div className="grid gap-6 md:grid-cols-2 items-stretch mb-8">
            {/* Tier 1: Basic */}
            <div className="rounded-[24px] border border-[#E7E5DD] bg-[#F6F7F4] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EBF2] px-3 py-1 font-display text-[11px] font-bold text-[#45557A]">
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    PAKET BELAJAR
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 font-display text-[11px] font-bold text-[#5B6B8F]">
                    Hemat {basicDiscPct}%
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#1A2744]">
                  Materi Lengkap Kursus Anti-GTM
                </h3>
                <p className="text-xs text-[#4A546B] mt-1 mb-5">
                  Cocok jika Bunda dan Ayah hanya membutuhkan akses materi belajar dan referensi ilmiah.
                </p>

                <div className="rounded-2xl bg-white p-4 mb-5 border border-[#EFEEE8]">
                  <div className="text-xs text-[#8A91A3] line-through tabular-nums">
                    Harga Normal Rp {basicOriginal.toLocaleString("id-ID")}
                  </div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#1A2744]">
                      Rp {basicAmount.toLocaleString("id-ID")}
                    </span>
                    <span className="text-xs text-[#5B6B8F]">/ sekali bayar</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm mb-6">
                  {[
                    { ok: true, text: "5 Modul + 21 Unit (11 Video Inti + 10 Panduan Interaktif)" },
                    { ok: true, text: "Pre-test, Kuis Evaluasi, Post-test & Sertifikat Kelulusan" },
                    { ok: true, text: "106 Daftar Pustaka Ilmiah Terverifikasi (WHO, IDAI, AAP)" },
                    { ok: true, text: "Akses Selamanya di HP & Laptop tanpa langganan" },
                    { ok: true, text: "Garansi Kepuasan 7 Hari (100% Uang Kembali)" },
                    { ok: false, text: "6 Alat Praktik Harian Interaktif di HP" },
                    { ok: false, text: "4 Worksheet PDF A4 Siap Cetak untuk kontrol ke dokter" },
                  ].map((feat) => (
                    <li
                      key={feat.text}
                      className={`flex items-start gap-2.5 ${
                        feat.ok ? "text-[#1A2744]" : "text-[#8A91A3] line-through"
                      }`}
                    >
                      {feat.ok ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
                      ) : (
                        <X className="h-4 w-4 shrink-0 text-[#C2C7D0] mt-0.5" aria-hidden="true" />
                      )}
                      <span className="text-xs sm:text-sm leading-snug">{feat.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openCheckout("basic")}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[14px] border-2 border-[#1A2744] bg-white px-5 font-display text-sm font-bold text-[#1A2744] hover:bg-[#1A2744] hover:text-white transition-colors cursor-pointer"
              >
                <span>Pilih Paket Belajar: Rp {basicAmount.toLocaleString("id-ID")}</span>
              </button>
            </div>

            {/* Tier 2: Extra Tools (Highlighted Best Value) */}
            <div className="relative rounded-[24px] border-2 border-[#12977A] bg-[#1A2744] p-6 sm:p-7 text-white shadow-[0_22px_54px_rgba(18,151,122,0.22)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCBF10] px-3 py-1 font-display text-[11px] font-bold text-[#1A2744]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    PAKET LENGKAP · TAMBAH Rp {priceDiff.toLocaleString("id-ID")} DAPAT 6 ALAT &amp; 4 PDF
                  </span>
                  <span className="rounded-full bg-[#FF5757] px-2.5 py-1 font-display text-[11px] font-bold text-white">
                    Hemat {extraDiscPct}%
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  Paket Lengkap + Ekstra Tools &amp; 4 PDF
                </h3>
                <p className="text-xs text-[#D5F1E8] mt-1 mb-5">
                  Rekomendasi lengkap agar Bunda dan Ayah langsung memiliki alat catat harian dan lembar cetak untuk kontrol ke dokter.
                </p>

                <div className="rounded-2xl bg-white/10 p-4 mb-5 border border-white/15">
                  <div className="text-xs text-[#A9B7D0] line-through tabular-nums">
                    Harga Normal Rp {extraOriginal.toLocaleString("id-ID")}
                  </div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-[#FCBF10]">
                      Rp {extraAmount.toLocaleString("id-ID")}
                    </span>
                    <span className="text-xs text-[#D5F1E8]">/ sekali bayar</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm mb-6">
                  {[
                    "Semua isi Paket Belajar (5 Modul, 21 Unit, Kuis, 106 Referensi, Sertifikat)",
                    "BONUS: 6 Alat Praktik Harian Interaktif di HP (Food Journal Digital, Skala BAB mBSFS-C, Kalkulator Batas Susu, Penyusun Jadwal Makan, Food Chaining, Red Flag Checker)",
                    "BONUS: 4 Worksheet PDF A4 Siap Cetak (Food Journal 7 Hari, Checklist Red Flags, Jadwal per Usia, Rencana Aksi 14 Hari)",
                    "Akses Selamanya + Update Materi Gratis tanpa biaya bulanan",
                    "Garansi Kepuasan 7 Hari: 100% Uang Kembali",
                  ].map((text) => (
                    <li key={text} className="flex items-start gap-2.5 text-white">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DC995] mt-0.5" aria-hidden="true" />
                      <span className="text-xs sm:text-sm leading-snug">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openCheckout("extra")}
                className="km-btn-primary inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-sm sm:text-base cursor-pointer shadow-[0_10px_24px_rgba(18,151,122,0.35)]"
              >
                <Unlock className="h-4 w-4" aria-hidden="true" />
                <span>Ambil Paket Lengkap: Rp {extraAmount.toLocaleString("id-ID")}</span>
              </button>
            </div>
          </div>

          {/* Cara Mulai + Metode Pembayaran Midtrans */}
          <div className="rounded-[20px] border border-[#E7E5DD] bg-[#F6F7F4] p-5 sm:p-6 mb-6">
            <div className="grid gap-4 sm:grid-cols-3 mb-5">
              {[
                {
                  step: "1",
                  Icon: CreditCard,
                  title: "Bayar Instan dalam 1 Menit",
                  desc: "Isi nama, email, dan nomor WhatsApp, lalu bayar melalui QRIS, GoPay, atau Virtual Account secara otomatis.",
                },
                {
                  step: "2",
                  Icon: Mail,
                  title: "Akses Terkirim ke Email",
                  desc: "Tautan masuk dan password sementara akan langsung terkirim otomatis setelah pembayaran berhasil.",
                },
                {
                  step: "3",
                  Icon: Smartphone,
                  title: "Langsung Belajar di HP",
                  desc: "Buat password pribadi saat login pertama, lalu pelajari 21 unit kapan saja seumur hidup.",
                },
              ].map(({ step, Icon, title, desc }) => (
                <div key={step} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0E7C64] border border-[#E7E5DD] shadow-xs">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold text-[#1A2744]">
                      {step}. {title}
                    </div>
                    <p className="text-xs text-[#4A546B] mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E7E5DD] pt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {PAYMENT_METHODS.map((pm) => (
                  <span
                    key={pm}
                    className="rounded-lg bg-white border border-[#E7E5DD] px-2.5 py-1 font-display text-[11px] font-semibold text-[#45557A]"
                  >
                    {pm}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-medium text-[#5B6B8F]">
                Pembayaran aman dan otomatis melalui <strong>Midtrans</strong> (PT Infinity Grup Indonesia).
              </span>
            </div>
          </div>

          {/* Garansi Kepuasan 7 Hari */}
          <div className="rounded-[20px] border border-[#12977A]/30 bg-[#D5F1E8]/35 p-5 sm:p-6 flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#12977A] text-white">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#1A2744]">
                Garansi Kepuasan 7 Hari: 100% Uang Kembali
              </h3>
              <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                Belajar tanpa rasa khawatir. Jika dalam 7 hari Bunda dan Ayah merasa materi Kursus Anti-GTM tidak membantu atau tidak sesuai harapan, ajukan pengembalian dana 100% sesuai syarat dan ketentuan di{" "}
                <Link href="/kebijakan-pengembalian" className="font-semibold text-[#0E7C64] underline">
                  Kebijakan Pengembalian Dana
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 8: KOMITMEN PADA FAKTA ILMIAH */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
        <div className="km-card p-6 sm:p-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              KOMITMEN PADA FAKTA ILMIAH
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mt-1 mb-2.5">
              Disusun berdasarkan 106 sumber primer, bukan opini viral atau mitos.
            </h2>
            <p className="text-sm text-[#4A546B] leading-relaxed mb-3">
              Setiap angka, batas asupan susu, tangga tekstur, hingga daftar tanda bahaya (Red Flags) di kelas ini diverifikasi merujuk pada pedoman resmi <strong>WHO (2023)</strong>, <strong>IDAI</strong>, <strong>AAP</strong>, <strong>NASPGHAN/ESPGHAN</strong>, <strong>AAPD</strong>, <strong>IAUI</strong>, dan studi klinis <em>peer-reviewed</em>. Kami menyertakan sitasi yang bisa Bunda dan Ayah cek langsung.
            </p>
            <p className="text-xs text-[#5B6B8F] leading-relaxed">
              <em>Catatan medis: Seluruh materi bersifat edukatif untuk mendampingi orang tua di rumah, dan bukan pengganti pemeriksaan langsung oleh Dokter Spesialis Anak.</em>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center">
            {[
              { val: "106", label: "Sumber ilmiah terverifikasi", icon: BookOpenCheck },
              { val: "21", label: "Unit video & panduan", icon: PlayCircle },
              { val: "6+4", label: "Alat praktik & PDF A4", icon: ClipboardList },
              { val: "7 Hari", label: "Garansi uang kembali", icon: ShieldCheck },
            ].map(({ val, label, icon: Icon }) => (
              <div key={label} className="rounded-2xl bg-[#F6F7F4] p-4 border border-[#EFEEE8]">
                <Icon className="h-5 w-5 text-[#0E7C64] mx-auto mb-1.5" aria-hidden="true" />
                <div className="font-display text-xl font-bold tabular-nums text-[#1A2744]">
                  {val}
                </div>
                <div className="text-[11px] text-[#4A546B] leading-snug mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOCK 9: PERTANYAAN YANG SERING DIAJUKAN + TAUTAN ADMIN WHATSAPP */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
        <div className="text-center mb-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            PERTANYAAN YANG SERING DIAJUKAN
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-1">
            Masih ada keraguan sebelum mendaftar?
          </h2>
        </div>

        <div className="space-y-3 mb-7">
          {SALES_FAQS.map((item, idx) => {
            const expanded = openFaqIdx === idx;
            return (
              <div key={item.q} className="km-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                  aria-expanded={expanded}
                  className="w-full p-5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-[#F6F7F4]/60 transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#1A2744]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#5B6B8F] transition-transform duration-200 ${
                      expanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div className="px-5 pb-5 text-sm text-[#4A546B] leading-relaxed border-t border-[#EFEEE8] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#5B6B8F]">
          Masih ada kendala pembayaran atau pertanyaan singkat?{" "}
          <a
            href={getWhatsAppSupportUrl(
              "Halo Admin Kidomido, saya butuh bantuan mengenai pendaftaran Kursus Anti-GTM."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-display font-semibold text-[#0E7C64] hover:underline no-underline"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hubungi Admin Kidomido melalui WhatsApp ({formatWhatsAppDisplay()})</span>
          </a>
        </p>
      </section>

      {/* BLOCK 10: FOOTER CTA BAND (SINGLE BUY CTA) */}
      <section className="bg-[#1A2744] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5757] px-3.5 py-1 font-display text-xs font-bold text-white mb-4">
            PROMO RILIS PERDANA · GARANSI 7 HARI
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3 leading-tight">
            Jangan biarkan drama makan semakin panjang dan melelahkan.
          </h2>
          <p className="text-sm sm:text-base text-[#D5F1E8] max-w-xl mx-auto mb-6">
            Amankan Paket Lengkap + 6 Alat Praktik + 4 PDF Cetak hari ini hanya{" "}
            <strong className="text-[#FCBF10]">
              Rp {extraAmount.toLocaleString("id-ID")}
            </strong>{" "}
            (dari{" "}
            <span className="line-through text-[#A9B7D0]">
              Rp {extraOriginal.toLocaleString("id-ID")}
            </span>
            ). Bayar sekali, akses selamanya.
          </p>
          <div className="flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openCheckout("extra")}
              className="km-btn-primary inline-flex min-h-[54px] items-center gap-2 rounded-[14px] px-8 text-base cursor-pointer shadow-[0_10px_24px_rgba(18,151,122,0.35)]"
            >
              <Unlock className="h-5 w-5" aria-hidden="true" />
              <span>Ambil Paket Lengkap: Rp {extraAmount.toLocaleString("id-ID")}</span>
            </button>
            <button
              type="button"
              onClick={() => openCheckout("basic")}
              className="text-xs font-display font-medium text-[#D5F1E8] hover:text-white underline cursor-pointer bg-transparent border-0"
            >
              Atau pilih Paket Belajar: Rp {basicAmount.toLocaleString("id-ID")}
            </button>
          </div>
        </div>
      </section>

      {/* STICKY BOTTOM CTA BAR */}
      <StickyOfferBar
        basicAmount={basicAmount}
        extraAmount={extraAmount}
        originalExtraAmount={extraOriginal}
        onOpenCheckout={() => openCheckout("extra")}
      />
    </>
  );
}
