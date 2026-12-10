---
name: kidomido-design
description: Use this skill to generate well-branded interfaces and assets for Kidomido — an online-course (LMS) brand for mothers ("Bunda") of children 0–7, selling separate classes (Anti-GTM, Sleep Training, Montessori, Fonik & Speak, Tantrum & Emosi, Stimulasi/Screen Time, Toilet Training, Calistung & Persiapan Sekolah…). Contains brand guidelines, colours, type, tokens, the K lettermark, spot illustrations, a mobile-first PWA kit, and UI kits for production code or prototypes.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

Key files:
- `AGENTS.md` — **AI agents start here**: what to read per task and the non-negotiables.
- `docs/COMPONENTS.md` — reference for every component (file, props, variants, when to use, rules).
- `docs/ILLUSTRATION_STYLE.md` + `docs/illustration-spec.json` + `docs/illustration-template.svg` — how to draw NEW illustrations in the house style (the 15 existing ones are references, not a closed set).
- `index.html` — asset hub: every file in this system, previewed and downloadable from one page.
- `README.md` — brand context, voice (Indonesian, to "Bunda"), visual foundations, logo, mobile/PWA rules, manifest.
- `colors_and_type.css` — colour, type, spacing and mobile tokens (Fredoka display, Poppins body).
- `brand-guidelines/Kidomido Brand Guidelines.html` — the full guideline document (17 sections incl. Mobile & PWA).
- `assets/` — `logo-mark.svg` (K master), lockup PNGs, `illustrations/illo-*.svg` (15), `pwa/` icons + manifest.
- `ui_kits/mobile/` — mobile-first PWA screens and every mobile component with states + do/don'ts. **Start here for app UI.**
- `ui_kits/website/`, `ui_kits/planner/`, `ui_kits/social/`, `ui_kits/etsy/` — landing site, desktop LMS dashboard, social templates, marketplace kit.

Everything opens from disk (`file://`), no server. UI kits: edit `*.jsx`, then run `node tools/compile-kits.mjs` to regenerate the `*.js` the pages load.

If creating visual artifacts (mocks, prototypes, ads), copy assets out and create static HTML files.
If working on production code, copy assets and follow the rules here.

Quick brand reminders: (palette v1.1 "Teal Kalem") Navy `#1A2744` text, Teal `#12977A` = the one
CTA/success colour, Kidomido Red `#FF5757` promo only, Star Yellow `#FCBF10` highlights & halos, Slate
`#5B6B8F` info/secondary (`--blue` token), off-white `#F6F7F4` backgrounds,
crimson `#D93B3B` only for errors/red flags. Headings **Fredoka**, body **Poppins**. Rounded corners,
soft navy shadows. Logo = red K (`#FF5757`) with a yellow orbit + star (`#FCBF10`), the same red & yellow as the UI palette. **No mascot, no emoji in copy** — warmth comes from spot illustrations.
**Mobile-first:** design at 390×844, touch targets ≥ 44px, one sticky primary CTA, bottom nav ≤ 5 tabs,
bottom sheets, 16px inputs, offline-friendly. **One class = one product**; course pages double as
Meta-ads landing pages (hero illustration → proof → isi kelas → testimoni → FAQ → sticky CTA).

If the user invokes this skill without any other guidance, ask what they want to build, then act as
an expert designer who outputs HTML artifacts _or_ production code.
