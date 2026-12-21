import React from "react";
import Link from "next/link";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { PromoAnnouncementBar } from "@/app/components/course/LandingConversionKit";
import { ANTI_GTM_SALES_FAQS } from "@/lib/anti-gtm-faqs";
import {
  ANTI_GTM_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  buildPublicMetadata,
} from "@/lib/seo";
import { getAntiGtmPricing } from "@/lib/server/midtrans";
import { SUPPORT_EMAIL, getSupportEmailHref } from "@/lib/support";
import { AntiGtmCourseDetailClient } from "./AntiGtmAccessBox";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "Kursus Anti-GTM | Kidomido Teman Parenting";
const PAGE_DESCRIPTION =
  "Akhiri drama GTM dan pahami penyebab si kecil susah makan tanpa suap paksa. 5 modul, 21 unit (11 video inti + 10 panduan interaktif), 6 alat praktik, 4 worksheet PDF A4, dan 106 sumber ilmiah WHO dan IDAI. Harga perdana mulai Rp 109.000 dengan Garansi 7 Hari.";

export const metadata = buildPublicMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/kelas/anti-gtm",
  ogImage: ANTI_GTM_OG_IMAGE,
});

export default async function AntiGtmSalesLandingPage() {
  const livePricing = await getAntiGtmPricing();
  const canonicalUrl = `${SITE_URL}/kelas/anti-gtm`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${canonicalUrl}#course`,
        name: "Kursus Anti-GTM: Panduan Praktis Mengatasi Gerakan Tutup Mulut",
        description: PAGE_DESCRIPTION,
        url: canonicalUrl,
        inLanguage: "id-ID",
        image: ANTI_GTM_OG_IMAGE.url,
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "parent",
          audienceType: "Orang tua anak usia 6-36 bulan",
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          inLanguage: "id-ID",
        },
        offers: [
          {
            "@type": "Offer",
            name: "Paket Belajar — Kursus Anti-GTM",
            price: livePricing.basic.amount,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
            category: "Paid",
          },
          {
            "@type": "Offer",
            name: "Paket Lengkap + Ekstra Tools — Kursus Anti-GTM",
            price: livePricing.extra.amount,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
            category: "Paid",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: ANTI_GTM_SALES_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Kelas",
            item: `${SITE_URL}/#katalog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Kursus Anti-GTM",
            item: canonicalUrl,
          },
        ],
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
        href="#paket"
        ctaLabel="Lihat Paket"
        message={`Harga Perdana Kursus Anti-GTM: Hemat s.d. 57% (Mulai Rp ${livePricing.basic.amount.toLocaleString("id-ID")})`}
      />
      <CourseHeader variant="landing-product" />
      <AntiGtmCourseDetailClient surface="marketing" livePricing={livePricing} />
      <footer className="border-t border-[#E7E5DD] bg-white pt-8 pb-24 sm:pb-20 text-center text-xs text-[#4A546B] px-4">
        <p className="font-display font-semibold text-[#1A2744] mb-1">
          Kidomido · Teman Parenting Ilmiah (@kidomido.id)
        </p>
        <p className="mb-2">
          Kontak bantuan:{" "}
          <a
            href={getSupportEmailHref("Bantuan Kursus Anti-GTM")}
            className="font-display font-semibold text-[#0E7C64] hover:underline"
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p className="mb-3 max-w-xl mx-auto">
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
            Kebijakan Pengembalian (Garansi 7 Hari)
          </Link>
          <Link href="/kontak" className="hover:text-[#1A2744] no-underline">
            Kontak &amp; Bantuan
          </Link>
        </div>
      </footer>
    </div>
  );
}
