import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";
import matter from "gray-matter";
import { compile } from "@mdx-js/mdx";
import gfm from "remark-gfm";
import { createRequire } from "node:module";

const dir = "../app/course";
fs.mkdirSync(dir, { recursive: true });
const require = createRequire(import.meta.url);
const node = await build({
  stdin: {
    contents:
      'export * from "./lib/bibliography";export * from "./lib/curriculum";export * from "./lib/headings"',
    resolveDir: process.cwd(),
  },
  platform: "node",
  bundle: true,
  write: false,
  packages: "external",
});
const lib = {};
new Function("module", "require", node.outputFiles[0].text)(lib, require);
const {
  getAllLessons,
  lessonHref,
  extractHeadings,
  getAllBibliographySources,
} = lib.exports;
const units = getAllLessons();
const virtual = new Map();
const entries = { member: "course-go/entry.tsx" };
for (const u of units) {
  const { data, content } = matter.read(
    path.join("content", u.moduleSlug, u.fileName),
  );
  if (data.id !== u.id) throw Error(u.id);
  const key = "unit-" + u.id;
  entries[key] = "virtual:" + key;
  const mdx = String(await compile(content, { remarkPlugins: [gfm] }));
  virtual.set(
    key,
    mdx +
      "\nexport const frontmatter=" +
      JSON.stringify(data) +
      ",headings=" +
      JSON.stringify(extractHeadings(content)),
  );
}
virtual.set(
  "sources",
  "export const getAllBibliographySources=()=>" +
    JSON.stringify(getAllBibliographySources()),
);
virtual.set(
  "link",
  'export default "a";export const usePathname=()=>location.pathname',
);
virtual.set(
  "locked",
  'import React from "react";const Locked=()=>React.createElement("p",null,"Tersedia di paket Ekstra Tools.");export default Locked;export {Locked as Calculator,Locked as FoodJournal,Locked as ScheduleBuilder,Locked as FoodChainBuilder,Locked as StoolScale,Locked as RedFlagChecker,Locked as WorksheetDownloadsCard}',
);
const files = new Map();
for (const plan of ["basic", "extra"]) {
  const built = await build({
    entryPoints: entries,
    outdir: plan,
    write: false,
    format: "esm",
    platform: "browser",
    splitting: true,
    minify: true,
    jsx: "automatic",
    bundle: true,
    target: "es2020",
    legalComments: "inline",
    plugins: [
      {
        name: "kidomido",
        setup(b) {
          b.onResolve({ filter: /^next\/(link|navigation)$/ }, () => ({
            path: "link",
            namespace: "v",
          }));
          b.onResolve({ filter: /^@\/lib\/mdx$/ }, () => ({
            path: "sources",
            namespace: "v",
          }));
          b.onResolve({ filter: /^virtual:/ }, (a) => ({
            path: a.path.slice(8),
            namespace: "v",
          }));
          if (plan === "basic")
            b.onResolve(
              {
                filter:
                  /\/(Calculator|FoodJournal|ScheduleBuilder|FoodChainBuilder|StoolScale|RedFlagChecker|WorksheetDownloadsCard|alat\/page)$/,
              },
              () => ({ path: "locked", namespace: "v" }),
            );
          b.onLoad({ filter: /.*/, namespace: "v" }, (a) => ({
            contents: virtual.get(a.path),
            resolveDir: process.cwd(),
          }));
        },
      },
    ],
  });
  for (const f of built.outputFiles)
    files.set(
      plan + "-" + path.basename(f.path) + ".gz",
      gzipSync(f.contents, { level: 9 }),
    );
}
const css = execFileSync(
  "../app/node_modules/.bin/tailwindcss",
  ["-i", "app/globals.css", "--minify"],
  { encoding: "utf8" },
).replaceAll("/fonts/Fredoka.woff2", "/static/fredoka.woff2");
files.set(
  "member.css.gz",
  gzipSync(
    css +
      "\n@font-face{font-family:Poppins;src:url(/static/poppins.woff2);font-display:swap}:root{--font-poppins:Poppins}",
  ),
);
files.set(
  "routes.json",
  JSON.stringify(
    units.map((u) => ({ ID: u.id, Title: u.title, Path: lessonHref(u) })),
    null,
    2,
  ),
);
for (const [name, data] of files) fs.writeFileSync(path.join(dir, name), data);
for (const name of fs.readdirSync(dir))
  if (name.endsWith(".gz") && !files.has(name))
    fs.unlinkSync(path.join(dir, name));
for (const name of fs.readdirSync("public/brand"))
  if (name.endsWith(".svg"))
    fs.copyFileSync("public/brand/" + name, "../app/static/" + name);
