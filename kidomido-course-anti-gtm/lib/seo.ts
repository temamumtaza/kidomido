import type { Metadata } from "next";
import { MARKETING_BASE_URL } from "@/lib/domains";

export const SITE_URL = MARKETING_BASE_URL;
export const SITE_NAME = "Kidomido";
export const SITE_TAGLINE = "Kidomido Teman Parenting";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/og-kidomido.png`,
  width: 1200,
  height: 630,
  alt: "Kidomido Teman Parenting — Platform Kelas Parenting Ilmiah Indonesia",
};

export const ANTI_GTM_OG_IMAGE = {
  url: `${SITE_URL}/og-anti-gtm.png`,
  width: 1200,
  height: 630,
  alt: "Kursus Anti-GTM Kidomido — Panduan Praktis Mengatasi GTM Sesuai Pedoman WHO & IDAI",
};

export const PUBLIC_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export function buildPublicMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${cleanPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: PUBLIC_ROBOTS,
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: SITE_NAME,
      url: canonicalUrl,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
