import type { MetadataRoute } from "next";
import { getComingSoonCourses } from "@/lib/catalog";
import { MARKETING_BASE_URL } from "@/lib/domains";

const LAST_MODIFIED = new Date("2026-12-21T00:00:00+07:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const comingSoonEntries: MetadataRoute.Sitemap = getComingSoonCourses().map(
    (course) => ({
      url: `${MARKETING_BASE_URL}/kelas/${course.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    {
      url: MARKETING_BASE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${MARKETING_BASE_URL}/kelas/anti-gtm`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...comingSoonEntries,
    {
      url: `${MARKETING_BASE_URL}/kontak`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${MARKETING_BASE_URL}/kebijakan-pengembalian`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${MARKETING_BASE_URL}/syarat-ketentuan`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${MARKETING_BASE_URL}/kebijakan-privasi`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
