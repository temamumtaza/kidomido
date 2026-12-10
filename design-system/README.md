# Kidomido — Design System

A complete brand & UI design system for **Kidomido**, an online-course (LMS) brand for
**mothers ("Bunda") of children aged 0–7**. Kidomido sells short, practical video classes on
parenting and child development — each class sold **on its own**, BWA-style, and released in
stages. Planned catalogue:

| Class | Age | Illustration |
|---|---|---|
| Anti-GTM (picky eating / food refusal) | 6–24 bln | `illo-bowl` |
| Sleep Training | 0–3 thn | `illo-moon` |
| Montessori di Rumah | 1–6 thn | `illo-blocks` |
| Fonik & Speak Training | 2–7 thn | `illo-speech` |
| Mengatasi Tantrum & Emosi | 1–7 thn | `illo-cloud` |
| Stimulasi & Pengganti Screen Time | 0–7 thn | `illo-puzzle` |
| Toilet Training | 18 bln–4 thn | `illo-potty` |
| Calistung & Persiapan Sekolah | 4–7 thn | `illo-abacus` / `illo-backpack` |
| …more to come | | |

Some classes also get a **dedicated landing page for Meta ads**; that page follows the same
structure as the in-app course page (see *Mobile & PWA* in the brand guidelines).
The learner app is **mobile-first and ships as a PWA**.

Handle **@kidomido** · domain **kidomido.id** (placeholder) · tagline lockup **KELAS PARENTING**.

> **No mascot.** Kidomido deliberately has no character. The identity is carried by the
> **K lettermark** (a red K circled by a yellow orbit and star), the Fredoka wordmark, and a family of
> flat-vector **spot illustrations** — one per concept and one per class.

This system is a rebrand of the master design system: palette, type, spacing, radii, shadows,
motion, components and kit structure are unchanged; logo, mascot, copy and the product context
were replaced, and a mobile PWA kit was added.

---

## CONTENT FUNDAMENTALS — how Kidomido writes

Copy is **Indonesian**, warm and practical, addressed to **"Bunda"** (never "Ibu-ibu", never "you
guys"). Documentation inside this system stays in English.

- **Person:** Speak to "Bunda", refer to the child as "si kecil". The brand is "kami" / "Kidomido".
- **Tone:** Friendly & warm · clear & simple · encouraging · empowering. A calm friend who happens
  to know the science (WHO, IDAI) — never a lecturing expert, never fear-based.
- **Casing:** Sentence case. Caps only for eyebrows and the `KELAS PARENTING` tagline.
- **Sentence style:** Short, plain, benefit-first ("Si kecil lahap tanpa drama").
- **Emphasis device:** colour **2–3 verbs** with brand colours — e.g. "Bantu Bunda **belajar**
  (blue), **praktik** (teal), dan **tumbuh bareng** (coral)."
- **Numbers & promos:** concrete and kind — "Hemat 50%", "Akses seumur hidup", "5 modul · 40+ video",
  "Usia 6–12 bulan", prices as **Rp149rb**. Time-bound, never pushy, never "SEBELUM TERLAMBAT!!".
- **Emoji:** not used in course copy. Illustrations carry warmth.
- **Vibe in three words:** Hangat · Jelas · Menguatkan.

**Example copy**
- Hero: "Bantu Bunda belajar, praktik, dan tumbuh bareng si kecil."
- Course line: "Kelas Sleep Training — tidur nyenyak, Bunda ikut istirahat."
- CTA: "Mulai belajar" · "Beli kelas" · "Lanjut tonton" · "Ingatkan saya"
- Empty state: "Belum ada catatan hari ini — catat 1 menit saja, Bun."
- Success: "Modul ditandai selesai. Bunda hebat!"

---

## VISUAL FOUNDATIONS

**Colors — palette v1.1 "Teal Kalem".** Navy `#1A2744` (text, dominant), Off-white `#F6F7F4`
(background), **Teal `#12977A`** (the one action colour: primary CTA, success, links), **Kidomido Red
`#FF5757`** (promo, sale badges — same red as the logo), **Star Yellow `#FCBF10`** (highlights,
illustration halos — same yellow as the logo star), **Slate `#5B6B8F`** (quiet navy-family tone for
info and secondary accents). Alert crimson `#D93B3B` only for errors and red flags. No extra blue or
coral: the logo's red and yellow are the only warm brights, used in small doses. Ratio ≈ 60% neutral ·
25% navy · 15% accents (mostly teal). White on teal is 3.7:1 — use it only for bold 15px+ button
labels; hover/pressed uses teal-700 `#0E7C64` (5.1:1). Token names `--blue` / `--coral` are kept for
compatibility (aliases `--slate` / `--red`).

**Type.** **Fredoka** (display, 500–700) for headings, wordmark, buttons, labels. **Poppins** for
body. Two families only.

**Spacing.** 4px base grid (4/8/12/16/24/32/48/64/96). Mobile tokens: `--tap-min 44px`,
`--tap-comfort 48px`, `--btn-lg 52px`, `--m-gutter 16px`, `--appbar-h 56px`, `--navbar-h 64px`,
`--sheet-radius 24px`, `--safe-top/--safe-bottom` (safe-area insets).

**Backgrounds.** Flat off-white or white. Subtle dotted patterns, soft pastel blobs, sparse
confetti at the edges. The only glow is the tinted halo behind spot illustrations.

**Imagery.** (1) **Spot illustrations** — flat vector, rounded, on-palette, one object per concept,
tinted circular halo + three confetti bits, `viewBox 0 0 240 240`. (2) **Photography** — warm,
bright real family moments (Bunda + si kecil at mealtime, playing, reading).

**Motion.** 150–250ms, `cubic-bezier(.2,.8,.2,1)` for entrances; small lift on hover (desktop),
scale .97 on press; a little confetti for wins.

**Radii.** Buttons/inputs 12–14px, cards 14–20px, sheets 24px, pills 999px.

**Shadows.** Soft, navy-tinted (`--shadow-xs` … `--shadow-lg`) plus a teal `--shadow-cta` glow.

**Cards.** White, rounded, soft shadow, colour shown as icon chips or values — never left-border stripes.

---

## LOGO

- **K lettermark** — `assets/logo-mark.svg` (SVG master, transparent). Two flat logo colours —
  Kidomido Red `#FF5757` (the K) and Star Yellow `#FCBF10` (orbit + star) — fixed artwork:
  never recolour, redraw, drop the star or add gradients. The UI palette reuses the same red and yellow.
- **Lockups** — vertical (`logo-primary.png`), horizontal (`logo-horizontal.png`,
  `logo-horizontal-dark.png`), icon (`logo-icon.png`, 1024px transparent). On screen, build lockups
  from the K mark + live Fredoka "Kidomido" wordmark + wide-tracked `KELAS PARENTING` tagline.
- Clear space = ½ K height. Minimum: vertical 120px, horizontal 160px, icon 32px.

---

## ICONOGRAPHY

**Lucide** (CDN) — rounded caps, ~2px stroke — inside soft circular tinted chips
(`--teal-100`, `--blue-100`, `--coral-100`, `--yellow-100`). No emoji as icons.

---

## MOBILE & PWA

The learner app is designed **phone-first** at 390×844 (check 360 and 430). Full spec, Meta-ads
landing pattern and mobile do/don'ts live in the brand guidelines (§14) and
`ui_kits/mobile/components.html`. Headlines:

- Touch targets ≥ 44px, one primary CTA per screen in the thumb zone (sticky "Beli kelas").
- Bottom nav: Beranda · Jelajah · Kelasku · Jurnal · Profil (max 5, icon + label).
- Bottom sheets for choices & checkout (QRIS / e-wallet / VA). OTP login via WhatsApp.
- Inputs 16px, labels above, errors under the field.
- Offline: soft yellow banner + downloaded lessons still play. Skeletons, not spinners.
- Install prompt only after the first finished lesson, dismissible.
- PWA kit: `assets/pwa/` (icons 192/512, maskable, apple-touch, favicon, `manifest.webmanifest`
  with `theme_color #1A2744`, `background_color #F6F7F4`).

---

## Index / manifest

**Root**
- **`index.html` — start here.** One page that opens and downloads every asset: guidelines, UI kits,
  marketing exports, logo files, colours (click to copy), 15 illustrations, mobile screens, PWA icons,
  specimen cards and code files, with search. **Everything opens straight from the unzipped folder
  (double-click, `file://`) — no server needed**, including the live React UI kits.
- `README.md` — this file. `SKILL.md` — Agent-Skill manifest. `AGENTS.md` — entry point for AI agents.

**UI kit source vs. compiled files** — each kit's `*.jsx` is the source; the matching `*.js` next to
it is compiled (plain JavaScript, so the pages work without a server or in-browser Babel). Each page's
own script lives in `<page>.app.jsx`. After editing any `.jsx`, run
`npm i @babel/core @babel/preset-react && node tools/compile-kits.mjs` from the root. Never edit the `.js` files by hand.

**`tools/compile-kits.mjs`** — the compiler above.

**`docs/`** — guides for AI agents and designers
- `COMPONENTS.md` — every component: file, props, variants/states, when to use, rules, plus a checklist for building new ones.
- `ILLUSTRATION_STYLE.md` — how to draw new spot illustrations in the Kidomido style (anatomy, colour, geometry, content rules, agent workflow, image-model prompt).
- `illustration-spec.json` — the same spec, machine-readable.
- `illustration-template.svg` — annotated starter SVG (lunchbox example) with the 6 layers in order.
- `colors_and_type.css` — colour, type, spacing and mobile tokens + helper classes.
- `_ds_manifest.json`, `_ds_bundle.js` — design-system manifest and compiled UI-kit bundle.

**`assets/`**
- `logo-mark.svg` — K lettermark master. `logo-icon.png`, `logo-primary.png`,
  `logo-horizontal.png`, `logo-horizontal-dark.png` — rendered lockups.
- `illustrations/illo-*.svg` — 15 spot illustrations: heart, star, sprout, journal, bowl, moon,
  blocks, speech, cloud, puzzle, potty, abacus, backpack, video, community.
- `pwa/` — app icons + `manifest.webmanifest` template.
- `mobile/screen-*.png` — rendered phone screens used in the guidelines.
- `hub/` — thumbnails and full-page screenshots used by `index.html`.

**`brand-guidelines/`** — `Kidomido Brand Guidelines.html` (+ `tokens.css`, `guidelines.css`, assets).
**`Kidomido Brand Guidelines (standalone).html`** — single-file version with everything inlined.
**`export/`** — the guidelines source (`src/`) and a standalone export.

**`preview/`** — Design-System-tab cards (colours, type, spacing, radii, shadows, buttons, inputs,
badges, cards, icon chips, logo, spot illustrations…).

**`ui_kits/`**
- `mobile/` — **mobile-first PWA learner app**: 8 screens (`index.html`) and the full component
  sheet with states, specs and visual do/don't pairs (`components.html`).
- `website/` — course landing / marketing site (desktop).
- `planner/` — "Kelasku" learner dashboard (desktop / tablet LMS view).
- `social/` — Instagram/TikTok post, story and carousel templates.
- `etsy/` — marketplace-style listing gallery & shop branding kit, adapted to course products.

**`etsy-kit/`** — banners, shop icon, access/thank-you card and exported PNGs.
**`uploads/`** — the original `logo Kidomido.svg`.
