import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import * as runtime from "react/jsx-runtime";
import {account} from "./shop";
import React from "react";
import {
  COURSE_MODULES,
  CourseSource,
  LessonFrontmatter,
  LessonMeta,
} from "./curriculum";
import {
  COURSE_MDX_COMPONENTS,
  slugifyHeading,
} from "@/app/components/course/mdx-components";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface CompiledLesson {
  frontmatter: LessonFrontmatter;
  headings: TocHeading[];
  content: React.ReactElement;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");
const BIBLIOGRAPHY_PATH = path.join(process.cwd(), "research", "bibliography.json");

export function extractHeadings(markdown: string): TocHeading[] {
  const lines = markdown.split("\n");
  const out: TocHeading[] = [];
  for (const line of lines) {
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const raw = m[2].replace(/<[^>]+>/g, "").replace(/[*_`]/g, "").trim();
    if (!raw) continue;
    out.push({ id: slugifyHeading(raw), text: raw, level });
  }
  return out;
}

export function lessonFileExists(lesson: LessonMeta): boolean {
  const fullPath = path.join(CONTENT_ROOT, lesson.moduleSlug, lesson.fileName);
  return fs.existsSync(fullPath);
}

export async function loadLessonMdx(
  lesson: LessonMeta
): Promise<CompiledLesson | null> {
  const fullPath = path.join(CONTENT_ROOT, lesson.moduleSlug, lesson.fileName);
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content: body } = matter(raw);
  const frontmatter = data as LessonFrontmatter;
  const headings = extractHeadings(body);

  const { default: MDXContent } = await evaluate(body, {
    ...(runtime as unknown as Parameters<typeof evaluate>[1]),
    remarkPlugins: [remarkGfm],
    development: false,
  });

  const components={...COURSE_MDX_COMPONENTS}
  if((await account())?.plan!=='lengkap'){
    for(const name of ['Calculator','ScheduleBuilder','RedFlagChecker','FoodJournal','StoolScale','FoodChainBuilder'] as const){
      components[name]=()=>React.createElement('p',null,'Alat digital ini tersedia di paket Lengkap.')
    }
  }
  const rendered = React.createElement(MDXContent, {
    components,
  });

  return {
    frontmatter,
    headings,
    content: rendered,
  };
}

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
      const fullPath = path.join(CONTENT_ROOT, lesson.moduleSlug, lesson.fileName);
      if (!fs.existsSync(fullPath)) continue;
      try {
        const { data } = matter(fs.readFileSync(fullPath, "utf8"));
        const fm = data as LessonFrontmatter;
        for (const s of fm.sources ?? []) {
          const existing = map.get(s.id);
          if (existing) {
            if (!existing.modules.includes(mod.number)) existing.modules.push(mod.number);
            if (!existing.lessons.includes(lesson.id)) existing.lessons.push(lesson.id);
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

  return Array.from(map.values()).sort((a, b) => a.title.localeCompare(b.title));
}
