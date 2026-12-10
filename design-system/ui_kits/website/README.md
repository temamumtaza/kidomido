# Kidomido — Website UI Kit

The **Kidomido course landing page** that sells the parenting classes (Anti-GTM, MPASI,
Tumbuh Kembang) to mothers of children aged 0–7. Same layout and components as the master kit —
mascot removed, logo replaced by the K-and-star lettermark.

## Run it
Open `index.html`. It's a single-page React prototype (opens straight from disk, no server). The "Mulai belajar",
"Ikut kelas", "Ambil promonya" and cart buttons all add to the cart and fire a confirmation
toast — a stand-in for the real checkout / course-enrolment flow.

## Components
| File | What it is |
|------|------------|
| `lib.jsx` | Shared primitives: `K` (palette/fonts), `Icon` (Lucide), `Confetti`, `Button` (primary/secondary/promo/navy/ghost with hover+press states). |
| `Header.jsx` | Sticky blurred nav — logo lockup, pill nav, cart with badge, primary CTA. |
| `Hero.jsx` | Colored-verb headline ("belajar / praktik / tumbuh bareng"), K mark on a yellow halo, dual CTA, star + avatar trust row, floating stat card. |
| `Features.jsx` | Four benefit cards with tinted icon chips and hover lift. |
| `Showcase.jsx` | Course section + `MiniDashboard` (stylized learning-dashboard preview: KPI tiles, line chart, donut). |
| `Promo.jsx` | Navy "Hemat 50%, promo terbatas" sales band (star-badge illustration) with strikethrough pricing. |
| `Footer.jsx` | Brand mark, link columns, Instagram/TikTok/YouTube (inline SVG), @kidomido. |

## Notes
- Fonts: **Fredoka** (headings/logo) + **Poppins** (body), from `../../colors_and_type.css`.
- Icons: **Lucide** via CDN; social glyphs are inline SVG (Lucide dropped brand icons).
- Logo art is `../../assets/logo-mark.svg`; spot illustrations live in `../../assets/illustrations/`. No mascot.
- This is a cosmetic recreation — checkout, video and links are non-functional stand-ins.
