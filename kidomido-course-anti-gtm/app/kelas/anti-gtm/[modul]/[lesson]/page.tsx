import React from "react";
import { notFound, redirect } from "next/navigation";
import {
  getAdjacentLessons,
  getLessonMeta,
} from "@/lib/curriculum";
import { loadLessonMdx } from "@/lib/mdx";
import { isDatabaseConfigured } from "@/lib/server/db";
import { getSessionUser } from "@/lib/server/auth";
import { LessonShell } from "@/app/components/course/LessonShell";
import { NOINDEX_ROBOTS } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ modul: string; lesson: string }>;
}) {
  const { modul, lesson } = await params;
  const meta = getLessonMeta(modul, lesson);
  if (!meta) return { title: "Materi tidak ditemukan | Kidomido", robots: NOINDEX_ROBOTS };
  return {
    title: `${meta.id} ${meta.title} | Kursus Anti-GTM Kidomido`,
    description: meta.subtitle,
    robots: NOINDEX_ROBOTS,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ modul: string; lesson: string }>;
}) {
  const { modul, lesson: lessonSlug } = await params;
  const meta = getLessonMeta(modul, lessonSlug);
  if (!meta) notFound();

  const dbReady = isDatabaseConfigured();
  const user = dbReady ? await getSessionUser() : null;

  if (user?.mustSetPassword && !meta.freePreview) {
    redirect("/atur-password");
  }

  // Server-side paywall:
  // - Free Preview lessons (0.0 & 1.1) are always readable publicly.
  // - Paid lessons (1.2 - 6.0) ONLY load & send MDX content when the authenticated
  //   member has an active PostgreSQL entitlement for "anti-gtm".
  const serverUnlocked =
    Boolean(meta.freePreview) ||
    Boolean(user?.ownedCourses.includes("anti-gtm"));

  const compiled = serverUnlocked ? await loadLessonMdx(meta) : null;
  const { prev, next } = getAdjacentLessons(meta.id);

  return (
    <LessonShell
      lesson={meta}
      frontmatter={compiled?.frontmatter ?? null}
      headings={compiled?.headings ?? []}
      prevLesson={prev}
      nextLesson={next}
      isAuthored={Boolean(compiled)}
      serverUnlocked={serverUnlocked}
    >
      {compiled?.content ?? null}
    </LessonShell>
  );
}
