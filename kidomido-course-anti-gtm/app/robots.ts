import type { MetadataRoute } from "next";
import { MARKETING_BASE_URL } from "@/lib/domains";

const PRIVATE_DISALLOW = [
  "/api/",
  "/checkout/",
  "/checkout",
  "/bayar/",
  "/dashboard",
  "/login",
  "/daftar",
  "/verifikasi-email",
  "/lupa-password",
  "/reset-password",
  "/atur-password",
  "/belajar/",
  "/alat",
  "/sertifikat",
  "/hf-player",
  "/kelas/anti-gtm/modul-",
  "/kelas/anti-gtm/penutup",
  "/kelas/anti-gtm/alat",
  "/kelas/anti-gtm/sumber",
];

const AI_AND_SEARCH_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_DISALLOW,
      },
      ...AI_AND_SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_DISALLOW,
      })),
    ],
    sitemap: `${MARKETING_BASE_URL}/sitemap.xml`,
    host: MARKETING_BASE_URL,
  };
}
