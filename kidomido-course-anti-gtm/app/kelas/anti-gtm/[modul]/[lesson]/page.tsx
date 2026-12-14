import {guard} from "@/lib/shop";
import React from "react";
import { notFound } from "next/navigation";
import {
  getAdjacentLessons,
  getAllLessons,
  getLessonMeta,
} from "@/lib/curriculum";
import { loadLessonMdx } from "@/lib/mdx";
import { LessonShell } from "@/app/components/course/LessonShell";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({
    modul: l.moduleSlug,
    lesson: l.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ modul: string; lesson: string }>;
}) {
  const { modul, lesson } = await params;
  const meta = getLessonMeta(modul, lesson);
  if (!meta) return { title: "Lesson tidak ditemukan — Kidomido" };
  return {
    title: `${meta.id} ${meta.title} — Kursus Anti-GTM Kidomido`,
    description: meta.subtitle,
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

  if(!meta.freePreview) await guard();
  const compiled = await loadLessonMdx(meta);
  const { prev, next } = getAdjacentLessons(meta.id);

  return (
    <LessonShell
      lesson={meta}
      frontmatter={compiled?.frontmatter ?? null}
      headings={compiled?.headings ?? []}
      prevLesson={prev}
      nextLesson={next}
      isAuthored={Boolean(compiled)}
    >
      {compiled?.content ?? null}
    </LessonShell>
  );
}
