import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import * as runtime from "react/jsx-runtime";
import {account} from "./shop";
import React from "react";
import {
  LessonFrontmatter,
  LessonMeta,
} from "./curriculum";
import { COURSE_MDX_COMPONENTS } from "@/app/components/course/mdx-components";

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
import {extractHeadings} from "./headings";
export {extractHeadings};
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

export {getAllBibliographySources, type MasterSourceEntry} from "./bibliography";
