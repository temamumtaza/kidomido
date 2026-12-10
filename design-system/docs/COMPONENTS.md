# Kidomido — Component reference (for AI agents & developers)

Every component in this design system, with **where it lives, what it takes, when to use it and the
rules it must keep**. The kits are references: an agent may build new screens and new components,
as long as they are assembled from the tokens and patterns below. When something you need is
missing, extend the closest existing component instead of inventing a new look.

> Read first: `README.md` (brand, voice), `colors_and_type.css` (tokens).
> Illustrations: `docs/ILLUSTRATION_STYLE.md`. Live previews of everything: `index.html`.

---

## 0. Global rules every component obeys

| Topic | Rule |
|---|---|
| Colour | Navy `#1A2744` text · off-white `#F6F7F4` page · **teal `#12977A` = the only action colour** (one primary CTA per view) · red `#FF5757` = promo only · yellow `#FCBF10` = highlights · slate `#5B6B8F` = info/secondary · crimson `#D93B3B` = errors. Token names `--blue`/`--coral` hold slate/red (aliases `--slate`/`--red`). |
| Type | Fredoka (display 500–700: headings, buttons, labels, numbers) + Poppins (body). Nothing else. Inputs ≥ 16px on mobile. |
| Shape | Radius: buttons/inputs 12–14, cards 16–20, sheets 24, pills 999. No sharp corners. |
| Elevation | Soft navy-tinted shadows (`--shadow-xs…lg`), teal glow `--shadow-cta` only on the primary button. No left-border colour stripes on cards — show category with an icon chip or coloured value. |
| Icons | Lucide, 2px stroke, inside a 100-tint circle chip when decorative. No emoji. |
| Copy | Indonesian, to "Bunda", child = "si kecil". Sentence case. Prices `Rp149rb`. Never fear-based. |
| Mobile | Design at 390×844, check 360/430. Tap targets ≥ 44px, sticky CTA at the bottom, bottom nav ≤ 5. |
| Logo | `assets/logo-mark.svg` + live Fredoka "Kidomido" + `KELAS PARENTING`. Never recolour; on red fields put it on a white plate. |
| Motion | 150–250ms, `cubic-bezier(.2,.8,.2,1)`; press = scale .97. |

### Shared JS primitives — `ui_kits/*/lib.jsx` (identical copy in every kit)

| Export | Props | Notes |
|---|---|---|
| `K` | — | Palette + font constants. `K.teal`, `K.teal700`, `K.teal100`, `K.coral*` (= red), `K.blue*` (= slate), `K.yellow*`, `K.navy*`, `K.bg`, `K.surface`, `K.surfaceAlt`, `K.border`, `K.fg1/2/3`, `K.display`, `K.body`. Use these, never raw hex. |
| `Icon` | `name` (Lucide id), `size=20`, `color`, `strokeWidth=2`, `style` | Renders a Lucide SVG. |
| `Button` | `variant` = `primary` \| `promo` \| `navy` \| `secondary` \| `ghost`, `size` = `sm` \| `md` \| `lg`, `icon`, `onClick`, `style` | Desktop button with hover lift and press squish. One `primary` per view; `promo` only for sales. |
| `Confetti` | `items=[{x,y,s,r,color,round,o}]` | Sparse decorative bits at the edges. ≤ 6 per section, never behind text. |

### CSS helper classes

| Class | Source | Use |
|---|---|---|
| `.kidomido-type` (+ `.kidomido-h1…h4`, `-p`, `-lead`, `-eyebrow`, `-small`, `-label`, `-code`) | `colors_and_type.css` | Drop-in typographic scale for static pages. |
| `.btn` + `.btn-primary` / `-secondary` / `-promo` / `-ghost`, `.btn-row` | `brand-guidelines/guidelines.css` | Static HTML buttons. |
| `.badge` + `.b-success` / `-info` / `-promo` / `-warn` / `-neutral` | guidelines.css | Status pills. |
| `.icon-chip` + `.ic-teal` / `-blue` / `-coral` / `-yellow` | guidelines.css | 56px tinted circle for a Lucide icon. |
| `.kdm-logo` (+ `.v` vertical, `.dark`, `.icon`), `--ksz` | guidelines.css, `etsy-kit/banner.css` | Live logo lockup: `<span class="kdm-logo" style="--ksz:64px"><img class="kdm-icon" src="assets/logo-mark.svg"><span class="kdm-word"><span class="kdm-name">Kidomido</span><span class="kdm-tag">Kelas Parenting</span></span></span>` |
| `.card`, `.callout(.teal/.yellow)`, `.dd` (do/don't), `.tbl` | guidelines.css | Document layout pieces. |

---

## 1. Mobile PWA kit — `ui_kits/mobile/` ★ primary product surface

Source `.jsx` → compiled `.js` (run `node tools/compile-kits.mjs` after edits; pages load the `.js`).
Files: `lib.jsx` · `data.jsx` (`COURSES`, `AGES`, `rp()`, `IL`) · `parts.jsx` (components) · `screens.jsx` (8 screens).
Layout constants `T = { tap:44, tapLg:48, gutter:16, appbar:56, nav:64, r:16 }`.

### Navigation
| Component | Props | Use when / rules |
|---|---|---|
| `AppBar` | `title`, `back` (bool), `actions=[{name,label,badge}]`, `large`, `transparent`, `onDark` | Top of every screen, 56px. Home = K mark + ≤ 2 actions. Inner pages = back + title + ≤ 2 actions. `large` (22px title) for tab roots. `onDark` over video/navy. |
| `IconBtn` | `name`, `label` (required for a11y), `badge`, `onDark`, `bg` | Any icon-only action. Always 44×44. `badge` = coral dot for unread. |
| `BottomNav` | `active` (0–4) | Fixed tabs: Beranda · Jelajah · Kelasku · Jurnal · Profil. Don't add a 6th; hide on checkout, player and login. |
| `Tabs` | `items[]`, `active` | 2–3 equal views inside one page (Materi/Catatan/Unduhan). More than 3 → use `Chip` row. |

### Actions
| Component | Props | Use when / rules |
|---|---|---|
| `MButton` | `variant` = `primary` \| `promo` \| `secondary` \| `navy` \| `ghost` \| `disabled`; `size` = `lg` 52 \| `md` 44 \| `sm` 36; `icon`; `block`; `style` | Mobile button. `lg block` for the screen's main action. `sm` only for inline secondary actions. White-on-teal = bold 15px+ labels only. |
| `StickyCTA` | `price`, `was`, `label='Beli kelas'`, `note` | Bottom of every course page and every ad landing page. Strike-through price + price + note + one teal button. Respect safe area. |

### Inputs
| Component | Props | Use when / rules |
|---|---|---|
| `Field` | `label`, `value`, `placeholder`, `state` = — \| `focus` \| `error`, `help`, `icon`, `prefix` | Every text input. Label above, 52px tall, 16px text, error message under the field (crimson + icon). Pair with correct `inputmode`. |
| `OTP` | `digits` ("4 8 2 _ _ _") | WhatsApp login code, 6 boxes, `autocomplete="one-time-code"`. No passwords. |
| `SearchBar` | `placeholder` | Catalogue search, 48px. |
| `Chip` | `children`, `on`, `icon` | Filters (age, topic). Single horizontal scroll row. Active = navy fill. |
| `Toggle` | `on` | Settings that apply instantly (reminders). |
| `Check` | `on` | Task lists, multi-select. Whole row is tappable. |

### Content
| Component | Props | Use when / rules |
|---|---|---|
| `CourseCard` | `c` (a `COURSES` item), `layout` = `row` \| `tile`, `owned` | `row` for catalogue lists, `tile` (168px) for home carousels (show 2.2 tiles). `status:'soon'` → "Segera hadir" badge + bell button, desaturated art. Each course has its own illustration + tint. |
| `LessonRow` | `n`, `title`, `dur`, `state` = `done` \| `play` \| `open` \| `lock` | Curriculum lists. done = teal check, play = yellow + yellow-100 row, open = number + download, lock = grey. |
| `Badge` | `tone` = `teal` \| `blue`(slate) \| `coral`(red) \| `yellow` \| `navy` \| `red`(danger) | Age (`blue`/`navy`), promo/soon (`yellow`), owned/done (`teal`), red flag (`red`). 24px tall. |
| `Progress` | `pct`, `c`, `h=8` | Course progress bars; colour = course colour or teal. |
| `Ring` | `pct`, `size=56`, `c`, `label` | Compact progress summary on cards. |
| `ListItem` | `icon`, `title`, `sub`, `right`, `tint`, `c` | Settings, profile, reminders. ≥ 56px; `right` defaults to a chevron. |

### Feedback & PWA
| Component | Props | Use when / rules |
|---|---|---|
| `Toast` | `text`, `icon`, `tone` = `navy` \| `red`, `action` | Confirmations above the bottom nav, 4s, max 1 action. Red only for failures. |
| `OfflineBanner` | — | Under the status bar while offline; downloaded lessons stay playable. Never a browser error page. |
| `InstallCard` | `compact` | PWA install offer — only after the first finished lesson, dismissible, once per 14 days. iOS: show Share → Add to Home Screen steps. |
| `Skeleton` | — | Loading lists/cards. Same shape as final content. No spinners for lists. |
| `EmptyState` | `illo`, `title`, `text`, `cta` | Empty lists: illustration 128px + title + one line + one CTA. Encouraging tone. |
| `Sheet` | `title`, `children`, `handle=true` | Choices, filters, payment. Top radius 24, close button 44px, dim navy 50% behind. Prefer over centred modals. |

### Screens (`screens.jsx`) — patterns to copy
| Screen | Pattern |
|---|---|
| `ScreenLogin` | Illustration → title → WhatsApp number `Field` with `+62` prefix → `OTP` → full-width primary. |
| `ScreenHome` | Greeting → "Lanjutkan belajar" card with `Ring` + button → `InstallCard` → age `Chip` row → `CourseCard` tiles → `BottomNav`. |
| `ScreenExplore` | Large `AppBar` → `SearchBar` → topic chips → result count → `CourseCard` rows (live + soon). |
| `ScreenDetail` | **Course page = Meta-ads landing pattern**: tint hero + course illustration → badges → title + colored-verb benefit → 3 stat tiles → module accordion → `StickyCTA`. |
| `ScreenCheckout` | Detail dimmed + `Sheet`: course summary → payment radio rows (QRIS / e-wallet / VA) → price breakdown → "Bayar Rp…" with lock icon. |
| `ScreenLesson` | Navy player area (`AppBar onDark`) → module eyebrow + title → `Tabs` → `LessonRow` list → bottom bar (secondary "Catat" + primary "Tandai selesai"). |
| `ScreenMine` | `OfflineBanner` → course progress cards → streak card (`illo-star`) → recommendation → `Toast`. |
| `ScreenJournal` | Week strip → `EmptyState` → reminders with `ListItem` + `Toggle`. |

`Phone` and `StatusBar` are presentation frames for mock-ups only — never ship them in the product.

---

## 2. Website kit — `ui_kits/website/` (desktop course landing)

| Component | Props | Use when / rules |
|---|---|---|
| `Header` | `onNav`, `cartCount`, `onCart` | Sticky top nav: logo lockup, 4 links, cart, one primary "Mulai belajar". |
| `Hero` | `onBuy` | Colored-verb headline (2–3 verbs), 2-line support copy, primary + secondary CTA, avatar/rating trust row, K mark on a cream halo, one floating stat card. |
| `Features` / `FeatureCard` | `icon`, `tint`, `fg`, `title`, `body` | 4 benefit cards with tinted icon chips. Keep titles ≤ 3 words. |
| `Showcase` / `MiniDashboard` | `onBuy` | Copy + checklist left, decorative dashboard preview right. |
| `Promo` | `onBuy` | Navy promo band: red "Promo terbatas" pill, "Hemat 50%", price, red/yellow accents, illustration. The only place red dominates. |
| `Footer` | — | Logo, 3 link columns, social (Instagram, TikTok, YouTube), handle `@kidomido`. |

For a **per-course Meta-ads landing page on desktop**, reuse `Header` (minimal) + a `Hero` variant with
the course illustration + `Features` + curriculum + testimonials + FAQ + `Promo`, and keep a sticky
CTA on mobile widths.

## 3. Planner / learner dashboard — `ui_kits/planner/` (desktop/tablet LMS)

| Component | Props | Use when / rules |
|---|---|---|
| `Sidebar` | `view`, `setView` | Left rail: logo, 4 views, navy upsell card at the bottom. |
| `Topbar` | `title`, `month`, `setMonth` | Page title, month dropdown, search, avatar. |
| `Dashboard` | `tasks`, `toggleTask` | KPI row + weekly chart + donut + task list. |
| `KpiTile` | `label`, `value`, `delta`, `up`, `icon`, `tint`, `fg`, `valueColor` | One metric each; 3 per row. |
| `Panel` | `title`, `legend`, `action`, `children` | White card wrapper for charts and lists. |
| `CashFlowChart`, `DonutBreakdown` | — | Decorative SVG/conic charts (eating pattern, plate composition). Replace data, keep style: 3px round lines, teal/red/yellow/slate. |
| `DailyPlanner` | `priorities`, `togglePriority` | Child-day timeline + priorities + notes. |

## 4. Social kit — `ui_kits/social/` (fixed-size canvases)

All templates render at native pixel size; the gallery scales them.

| Component | Size | Use |
|---|---|---|
| `Lockup` (`dark`, `scale`), `Handle` (`dark`), `DotGrid` (`color,x,y,cols,rows,gap,r,opacity`) | — | Shared bits for every post. Lockup top-left, handle bottom. |
| `PromoPost` | 1080² | Sales — navy field, "HEMAT 50%" in white + red, teal price. |
| `QuotePost` | 1080² | Gentle quote, colored key word, sprout illustration. |
| `FeaturePost` | 1080² | Product/feature reveal with a mini dashboard. |
| `TipPost` | 1080² | Numbered tips on teal. |
| `StoryPost` | 1080×1920 | Vertical story with CTA sticker. |
| `AvatarPost` | 1080² | Profile picture: K mark on cream halo over navy. |
| `AnnouncementPost`, `StatPost`, `ThisOrThatPost`, `ReviewPost`, `CountdownPost` | 1080² | Event, big number, engagement, testimonial, launch countdown. |
| `QuoteStory`, `PollStory` | 1080×1920 | Story variants. |
| `PinPost` | 1000×1500 | Pinterest. |
| `CoverBanner` | 1200×630 | Link preview / blog cover. |
| `EduSlide` (`index`) / `EDU_SLIDES` | 1080² × 6 | Educational carousel: cover → numbered steps (`EduStep`: `step, accent, tint, icon, title, body`) → CTA. |
| `MistakesSlide`, `WinsSlide`, `TourSlide` (`index`) | 1080² | Carousel packs: listicle (navy, red outlined numerals), testimonials (warm, yellow blobs), app tour (white, slate accent). |

Rules: 1 message per slide, ≤ 25 words, lockup + handle on every slide, last slide = CTA
("Simpan · Bagikan · Ikuti" or "Cek link di bio").

## 5. Marketplace kit — `ui_kits/etsy/` + `etsy-kit/`

| Component | Use |
|---|---|
| `ELockup` (`dark`, `scale`), `InstantBadge` (`scale`, `light`), `Stars` (`n,size,color`), `CompatChip` (`label,tint,strong,icon`), `MockDash` (`width, compact`) | Shared listing primitives. |
| `ListingSlide` (`index` 0–8) | 9 listing images, 2000×1500: hero, included, showcase, how it works, benefits, reviews, compatibility, bundle, CTA. |
| `ShopBanner` 1600×400, `ShopIcon` 500², `SaleBadges` (`BadgeRosette`, `BadgeRibbon`, `BadgeStarburst`), `ThankYouCard` A4, `CrossSell` 2000×1500 | Storefront branding and inserts. |
| `etsy-kit/banners.html` | Static source for the 5 PNG exports in `etsy-kit/exports/`. |
| `etsy-kit/Thank You Card.html` | Printable access card (login, Food Journal, community, planner). |

---

## 6. Building something new — checklist for agents

1. **Find the closest existing component or screen** above and start from it.
2. Use `K` / CSS variables only — no new hex values. Need a lighter shade? use the `-100` tint.
3. One teal primary action per view; red only for promo; yellow only for highlights.
4. Mobile first: 390×844, 16px gutters, ≥ 44px targets, sticky bottom CTA, sheets over modals.
5. Need imagery? Use an existing illustration or draw a new one per `docs/ILLUSTRATION_STYLE.md`.
6. Copy in Indonesian, to "Bunda", benefit-first, no emoji, no fear.
7. Every state: default, pressed, disabled, loading (skeleton), empty (EmptyState), error (Field/Toast), offline.
8. Render and look at it at 360px and 430px before calling it done.
