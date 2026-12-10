# AGENTS.md — Kidomido Design System for AI agents

You are working with the Kidomido design system: an online-course (LMS) brand for mothers ("Bunda")
of children 0–7, mobile-first PWA, one class = one product. Read this file first, then follow the links.

## What to read, by task

| Task | Read |
|---|---|
| Any task | `README.md` (brand, voice, foundations) → `colors_and_type.css` (tokens) |
| Build a screen, page or component | **`docs/COMPONENTS.md`** — every component: file, props, variants, when to use, rules. Then open the matching kit in `ui_kits/` (mobile first). |
| Make a new illustration / SVG asset | **`docs/ILLUSTRATION_STYLE.md`** (rules) + `docs/illustration-spec.json` (machine-readable) + `docs/illustration-template.svg` (copy this) |
| Course landing page / Meta ad | `docs/COMPONENTS.md` §1 `ScreenDetail` pattern + `ui_kits/website/` |
| Social posts, carousels, marketplace images | `docs/COMPONENTS.md` §4–5 + `ui_kits/social/`, `ui_kits/etsy/` |
| See everything visually | `index.html` (asset hub) and `brand-guidelines/Kidomido Brand Guidelines.html` |

## The existing assets are references, not limits

The 15 illustrations, the screens and the templates show the style. When you need something that
doesn't exist — a new course illustration, a new screen, a new banner size — **make it yourself** by
following the guides above, rather than reusing an asset that only roughly fits.

## Non-negotiables

1. Palette only (v1.1 "Teal Kalem"): navy `#1A2744`, off-white `#F6F7F4`, teal `#12977A` (the one CTA colour),
   red `#FF5757` (promo), yellow `#FCBF10` (highlights), slate `#5B6B8F` (info), crimson `#D93B3B` (errors) + their 700/100 values.
2. Fredoka (display) + Poppins (body). Rounded corners, soft navy shadows, Lucide icons.
3. **No mascot, no characters, no faces, no emoji.** Warmth comes from spot illustrations and copy.
4. Indonesian copy addressed to "Bunda", calm and evidence-based, never fear-based.
5. Mobile first: 390×844, tap targets ≥ 44px, one sticky primary CTA, bottom nav ≤ 5.
6. The logo (`assets/logo-mark.svg`) is never redrawn or recoloured.
7. Render and look at your output before calling it done.
8. UI kits: edit the `.jsx` source, then run `node tools/compile-kits.mjs` (needs `npm i @babel/core @babel/preset-react`).
   The `.js` files are generated — never edit them by hand. Every page opens from disk (`file://`), no server needed;
   keep it that way: no `type="text/babel"`, no `fetch()` of local files, no ES-module imports between local files.
