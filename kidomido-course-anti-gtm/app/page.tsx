import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { CATALOG_COURSES } from "@/lib/catalog";
import { CourseHeader } from "./components/course/CourseHeader";
import { CourseCatalogSection } from "./components/course/CourseCatalogSection";
import {
  PromoAnnouncementBar,
  WhatsAppHelpButton,
} from "./components/course/LandingConversionKit";
import { SUPPORT_EMAIL, getSupportEmailHref } from "@/lib/support";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  buildPublicMetadata,
} from "@/lib/seo";

export const metadata = buildPublicMetadata({
  title: "Kidomido Teman Parenting | Katalog Kursus Parenting Ilmiah",
  description:
    "Teman parenting Bunda dan Ayah dengan kelas yang disusun dari pedoman resmi WHO, IDAI, AAP, dan AAPD. Beli terpisah per kelas sesuai fase tumbuh kembang si kecil, dimulai dari Kursus Anti-GTM.",
  path: "/",
  ogImage: DEFAULT_OG_IMAGE,
});

const PLATFORM_PILLARS = [
  {
    title: "Beli terpisah, tanpa langganan",
    body: "Cukup beli kelas yang sedang dibutuhkan si kecil saat ini. Tidak ada biaya bulanan otomatis atau paket paksa.",
    Icon: Wallet,
    chip: "bg-[#D5F1E8] text-[#0E7C64]",
  },
  {
    title: "Merujuk pedoman resmi",
    body: "Setiap materi diverifikasi langsung ke pedoman WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, dan jurnal primer.",
    Icon: BookOpenCheck,
    chip: "bg-[#E8EBF2] text-[#45557A]",
  },
  {
    title: "Alat praktik & PDF cetak",
    body: "Setiap kelas dilengkapi alat interaktif di HP dan lembar kerja A4 yang bisa dibawa saat kontrol ke dokter.",
    Icon: ClipboardList,
    chip: "bg-[#FFF2C7] text-[#8A5F00]",
  },
  {
    title: "Hangat tanpa menghakimi",
    body: "Bahasa tenang untuk Bunda dan Ayah: mengutamakan keselamatan medis, kejujuran bukti, dan langkah kecil yang realistis.",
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

const PLATFORM_FAQS = [
  {
    q: "Apakah saya harus membeli semua kelas sekaligus atau berlangganan bulanan?",
    a: "Tidak. Di Kidomido, setiap kelas dibeli terpisah satu per satu sesuai fase usia dan tantangan si kecil saat ini. Sekali membeli satu kelas, Bunda dan Ayah mendapatkan akses selamanya untuk kelas tersebut.",
  },
  {
    q: "Kelas apa saja yang sudah bisa langsung diikuti hari ini?",
    a: "Saat ini Kursus Anti-GTM (21 unit belajar ringkas: 11 video inti + 10 panduan interaktif, 6 alat praktik, 4 worksheet PDF A4, dan 106 sumber ilmiah terverifikasi) sudah terbuka penuh. Lima kelas lainnya (MPASI Pertama, Tidur Nyenyak, Bicara Dini, Toilet Training, dan Emosi & Disiplin Positif) sedang dalam tahap kurasi dan dapat diikuti waitlist-nya.",
  },
  {
    q: "Bagaimana jika saya sudah membeli tapi merasa materinya belum cocok?",
    a: "Tenang, Bunda dan Ayah dilindungi Garansi Kepuasan 7 Hari (100% uang kembali) sesuai syarat wajar di Kebijakan Pengembalian Dana, atau bisa tanya-tanya dulu ke Admin WhatsApp kami sebelum mendaftar.",
  },
  {
    q: "Apakah kelas di Kidomido menggantikan konsultasi dokter anak?",
    a: "Tidak. Seluruh kelas bersifat edukatif sesuai pedoman ilmiah dan dilengkapi panduan Red Flags serta catatan terstruktur (seperti Food Journal) untuk membantu Bunda dan Ayah berkolaborasi lebih efektif dengan Dokter Spesialis Anak.",
  },
];

export default function HomePage() {
  const antiGtm = CATALOG_COURSES[0];
  const comingSoonCount = CATALOG_COURSES.filter(
    (c) => c.status === "coming_soon"
  ).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: "Kidomido Teman Parenting",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/logo-512.png`,
          width: 512,
          height: 512,
        },
        email: SUPPORT_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          email: SUPPORT_EMAIL,
          contactType: "customer support",
          availableLanguage: ["id"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "id-ID",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: PLATFORM_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PromoAnnouncementBar
        href="/kelas/anti-gtm#paket"
        ctaLabel="Lihat Paket Anti-GTM"
        message="Promo Rilis Perdana Kursus Anti-GTM: Hemat s.d. 57% (Mulai Rp 109.000) · Garansi 7 Hari"
      />
      <CourseHeader variant="landing-main" />

      {/* HERO SECTION: Multi-Course Platform */}
      <section className="relative overflow-hidden border-b border-[#E7E5DD] bg-white">
        <div
          className="km-dots pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-18 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D5F1E8] px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64] mb-4">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              TEMAN PARENTING · KIDOMIDO
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1A2744] leading-[1.12] mb-5">
              Teman parenting{" "}
              <span className="text-[#5B6B8F]">merujuk pedoman medis</span>,{" "}
              <span className="text-[#12977A]">pilih kelas</span> sesuai{" "}
              <span className="text-[#FF5757]">fase si kecil</span>.
            </h1>

            <p className="text-base sm:text-lg text-[#4A546B] leading-relaxed mb-7 max-w-xl">
              Tenang, Bunda dan Ayah. Setiap fase tumbuh kembang ada panduannya. Pilih kelas yang paling dibutuhkan hari ini tanpa langganan bulanan, dimulai dari kelas perdana kami:{" "}
              <Link
                href="/kelas/anti-gtm"
                className="font-semibold text-[#0E7C64] underline decoration-[#12977A]/40 underline-offset-4 hover:text-[#1A2744]"
              >
                Kursus Anti-GTM
              </Link>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href="#katalog"
                className="km-btn-primary inline-flex min-h-[52px] items-center gap-2.5 rounded-[14px] px-7 text-base no-underline"
              >
                <span>Lihat Daftar Kelas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#kenapa"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-[14px] border border-[#E7E5DD] bg-[#F6F7F4] px-6 font-display text-base font-semibold text-[#1A2744] hover:bg-[#E8EBF2] no-underline transition-colors"
              >
                <span>Cara Kerja Kidomido</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-[#4A546B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                1 Kelas Tersedia · {comingSoonCount} Kelas Segera Hadir
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                Beli Satuan · Akses Selamanya
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#12977A]" aria-hidden="true" />
                Garansi Kepuasan 7 Hari
              </span>
            </div>
          </div>

          {/* Right Featured First-Release Course Card */}
          <div className="flex justify-center">
            <div className="relative rounded-[28px] border border-[#12977A]/30 bg-[#F6F7F4] p-6 sm:p-7 shadow-[0_18px_48px_rgba(26,39,68,0.1)] max-w-md w-full">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12977A] px-3 py-1 font-display text-[11px] font-bold text-white">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  RILIS PERDANA · TERSEDIA
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-[#5B6B8F]">
                  {antiGtm.ageRange}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={antiGtm.illustration}
                  alt="Ilustrasi mangkuk MPASI hangat Kidomido"
                  className="h-24 w-24 shrink-0 rounded-2xl bg-white p-2 shadow-xs"
                />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1A2744] leading-snug">
                    {antiGtm.shortTitle}
                  </h2>
                  <p className="text-xs text-[#4A546B] mt-1 leading-relaxed">
                    {antiGtm.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center mb-5">
                <div className="rounded-2xl bg-white p-2.5 shadow-xs">
                  <div className="font-display text-lg font-bold tabular-nums text-[#1A2744]">
                    21
                  </div>
                  <div className="text-[11px] font-medium text-[#4A546B]">
                    Unit belajar
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-2.5 shadow-xs">
                  <div className="font-display text-lg font-bold tabular-nums text-[#0E7C64]">
                    106
                  </div>
                  <div className="text-[11px] font-medium text-[#4A546B]">
                    Sumber valid
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-2.5 shadow-xs">
                  <div className="font-display text-lg font-bold tabular-nums text-[#8A5F00]">
                    4 PDF
                  </div>
                  <div className="text-[11px] font-medium text-[#4A546B]">
                    Worksheet A4
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-3.5 shadow-xs mb-4 flex items-center justify-between gap-3 border border-[#EFEEE8]">
                <div>
                  <div className="text-[11px] font-display font-semibold text-[#5B6B8F]">
                    Harga Rilis Perdana
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold tabular-nums text-[#0E7C64]">
                      Mulai Rp 109.000
                    </span>
                    <span className="text-xs text-[#8A91A3] line-through tabular-nums">
                      Rp 249.000
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FFE4E0] px-2.5 py-1 font-display text-[11px] font-bold text-[#C9332B]">
                  Hemat 57%
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Link
                  href="/kelas/anti-gtm"
                  className="km-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm no-underline"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Lihat Isi &amp; Paket Anti-GTM</span>
                </Link>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5B6B8F] pt-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>
                    +{comingSoonCount} kelas lain segera menyusul (beli terpisah)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDELINES TRUST BAR */}
      <section className="border-b border-[#E7E5DD] bg-[#1A2744] py-5 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FCBF10]">
            STANDAR KURASI KURIKULUM KIDOMIDO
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

      {/* INTERACTIVE MULTI-COURSE CATALOG */}
      <CourseCatalogSection />

      {/* 4 PILLARS OF A LA CARTE MODEL */}
      <section id="kenapa" className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            KENAPA BELAJAR DI KIDOMIDO
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1A2744] mt-2">
            Beli sesuai fase anak, pelajari dengan tenang selamanya
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_PILLARS.map(({ title, body, Icon, chip }) => (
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

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-16">
        <div className="text-center mb-8">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            PERTANYAAN UMUM PLATFORM
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A2744] mt-1">
            Tentang katalog & sistem pembelian terpisah
          </h2>
        </div>
        <div className="space-y-3">
          {PLATFORM_FAQS.map((item) => (
            <div key={item.q} className="km-card p-5">
              <h3 className="font-display text-base font-bold text-[#1A2744] mb-1.5">
                {item.q}
              </h3>
              <p className="text-sm text-[#4A546B] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-[#4A546B]">
          Ingin melihat rincian kurikulum? Baca halaman{" "}
          <Link
            href="/kelas/anti-gtm"
            className="font-semibold text-[#0E7C64] hover:underline"
          >
            Kursus Anti-GTM untuk anak 6–36 bulan
          </Link>{" "}
          atau kunjungi halaman{" "}
          <Link
            href="/kontak"
            className="font-semibold text-[#0E7C64] hover:underline"
          >
            Kontak &amp; Bantuan Kidomido
          </Link>
          .
        </p>
      </section>

      {/* FINAL NAVY CTA BAND */}
      <section className="bg-[#1A2744] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <img
            src="/brand/illo-bowl.svg"
            alt="Ilustrasi mangkuk MPASI Kidomido"
            className="mx-auto h-24 w-24 mb-4"
          />
          <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3">
            Siap mulai dari tantangan makan hari ini?
          </h2>
          <p className="text-sm sm:text-base text-[#D5F1E8] max-w-xl mx-auto mb-7">
            Dapatkan Harga Rilis Perdana Kursus Anti-GTM mulai{" "}
            <strong className="text-[#FCBF10]">Rp 109.000</strong> (akses selamanya dengan Garansi Kepuasan 7 Hari), atau tanya tim admin kami lewat WhatsApp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/kelas/anti-gtm#paket"
              className="km-btn-primary inline-flex min-h-[52px] items-center gap-2 rounded-[14px] px-8 text-base no-underline"
            >
              <span>Lihat Paket Anti-GTM</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <WhatsAppHelpButton
              variant="dark"
              label="Tanya Admin via WhatsApp"
              message="Halo Admin Kidomido, saya ingin bertanya tentang kelas di Kidomido Teman Parenting."
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7E5DD] bg-white py-8 text-center text-xs text-[#4A546B] px-4">
        <p className="font-display font-semibold text-[#1A2744] mb-1">
          Kidomido · Teman Parenting Ilmiah (@kidomido.id)
        </p>
        <p className="mb-2">
          Butuh bantuan? Hubungi tim kami di{" "}
          <a
            href={getSupportEmailHref("Bantuan Kidomido")}
            className="font-display font-semibold text-[#0E7C64] hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p className="mb-3">
          Konten ini disusun untuk tujuan edukasi orang tua dan bukan pengganti pemeriksaan medis langsung oleh dokter spesialis anak.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-[#5B6B8F]">
          <Link href="/syarat-ketentuan" className="hover:text-[#1A2744] no-underline">
            Syarat &amp; Ketentuan
          </Link>
          <Link href="/kebijakan-privasi" className="hover:text-[#1A2744] no-underline">
            Kebijakan Privasi
          </Link>
          <Link href="/kebijakan-pengembalian" className="hover:text-[#1A2744] no-underline">
            Kebijakan Pengembalian
          </Link>
          <Link href="/kontak" className="hover:text-[#1A2744] no-underline">
            Kontak &amp; Bantuan
          </Link>
        </div>
      </footer>
    </div>
  );
}
