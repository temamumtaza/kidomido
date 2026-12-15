import React from "react";
import { createRoot } from "react-dom/client";
import { CourseProvider } from "@/app/components/course/CourseContext";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { getAllLessons, getAdjacentLessons } from "@/lib/curriculum";
import { bridge } from "./progress";

const root = document.getElementById("course")!;
const { page, uid, plan, done, video } = root.dataset;
const progress = bridge(uid!, done!);
async function load() {
  switch (page) {
    case "dashboard":
      return (await import("@/app/dashboard/page")).default;
    case "library": {
      const { AntiGtmCourseDetailClient } = await import(
        "@/app/belajar/anti-gtm/AntiGtmAccessBox"
      );
      return () => (
        <>
          <CourseHeader />
          <AntiGtmCourseDetailClient plan={plan!} />
        </>
      );
    }
    case "tools":
      return (await import("@/app/kelas/anti-gtm/alat/page")).default;
    case "hub":
      return (await import("@/app/alat/page")).default;
    case "sources":
      return (await import("@/app/kelas/anti-gtm/sumber/page")).default;
    case "certificate":
      return (await import("@/app/sertifikat/page")).default;
    default: {
      const lesson = getAllLessons().find((l) => l.id === page)!;
      const [{ LessonShell }, { COURSE_MDX_COMPONENTS }, unit] =
        await Promise.all([
          import("@/app/components/course/LessonShell"),
          import("@/app/components/course/mdx-components"),
          import(new URL("./unit-" + lesson.id + ".js", import.meta.url).href),
        ]);
      const { prev, next } = getAdjacentLessons(lesson.id);
      const { default: Content, frontmatter, headings } = unit;
      const meta = {
        ...frontmatter,
        video: video === "true" ? { mp4: "/video/" + lesson.id } : {},
      };
      return () => (
        <LessonShell
          lesson={lesson}
          frontmatter={meta}
          headings={headings}
          prevLesson={prev}
          nextLesson={next}
          isAuthored
        >
          <Content components={COURSE_MDX_COMPONENTS} />
        </LessonShell>
      );
    }
  }
}
load()
  .then((Page) =>
    createRoot(root).render(
      <CourseProvider uid={uid!} owned plan={plan} progress={progress}>
        <Page />
      </CourseProvider>,
    ),
  )
  .catch(() => {
    root.textContent =
      "Halaman belum bisa dimuat. Muat ulang atau masuk kembali, Bunda.";
  });
