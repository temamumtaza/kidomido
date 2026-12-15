import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { COURSE_MODULES, CourseSource, LessonFrontmatter } from "./curriculum";
const CONTENT_ROOT = path.join(process.cwd(), "content");
const BIBLIOGRAPHY_PATH = path.join(
  process.cwd(),
  "research",
  "bibliography.json",
);
export interface MasterSourceEntry extends CourseSource {
  modules: number[];
  lessons: string[];
}

export function getAllBibliographySources(): MasterSourceEntry[] {
  const map = new Map<string, MasterSourceEntry>();

  // 1. Read bibliography.json if populated
  if (fs.existsSync(BIBLIOGRAPHY_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(BIBLIOGRAPHY_PATH, "utf8")) as {
        sources?: CourseSource[];
      };
      for (const s of parsed.sources ?? []) {
        if (!s.id) continue;
        map.set(s.id, { ...s, modules: [], lessons: [] });
      }
    } catch {
      // ignore malformed JSON
    }
  }

  // 2. Scan all authored lesson frontmatters
  for (const mod of COURSE_MODULES) {
    for (const lesson of mod.lessons) {
      const fullPath = path.join(
        CONTENT_ROOT,
        lesson.moduleSlug,
        lesson.fileName,
      );
      if (!fs.existsSync(fullPath)) continue;
      try {
        const { data } = matter(fs.readFileSync(fullPath, "utf8"));
        const fm = data as LessonFrontmatter;
        for (const s of fm.sources ?? []) {
          const existing = map.get(s.id);
          if (existing) {
            if (!existing.modules.includes(mod.number))
              existing.modules.push(mod.number);
            if (!existing.lessons.includes(lesson.id))
              existing.lessons.push(lesson.id);
          } else {
            map.set(s.id, {
              ...s,
              modules: [mod.number],
              lessons: [lesson.id],
            });
          }
        }
      } catch {
        // skip
      }
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    a.title.localeCompare(b.title),
  );
}
