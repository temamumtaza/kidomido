# Kidomido — Illustration style guide (for designers & AI agents)

The 15 SVGs in `assets/illustrations/` are a **reference set, not a closed library**. When a
course, screen, ad or document needs an object that doesn't exist yet (a bathtub, a toothbrush,
a lunchbox, a fever thermometer…), **draw a new one** by following this spec. If you follow it,
the new illustration will sit next to the existing ones without anyone noticing it was added later.

- Machine-readable version of this spec: [`illustration-spec.json`](illustration-spec.json)
- Annotated starter file: [`illustration-template.svg`](illustration-template.svg) (copy it, keep the layer order)
- Best references to study first: `illo-heart.svg` (simple form), `illo-bowl.svg` (food + steam),
  `illo-moon.svg` (night / slate), `illo-blocks.svg` (multi-part object), `illo-journal.svg` (device / paper)

---

## 1. The look in one sentence

**One friendly, chunky, flat object on a soft tinted circle, with three bits of confetti** —
rounded geometry, solid brand colours, one darker shade shape, one white highlight stroke.
No outlines, no gradients, no faces, no characters.

## 2. Canvas & anatomy (draw in this exact layer order)

| # | Layer | Spec |
|---|---|---|
| 1 | **Halo** | `<circle cx="120" cy="124" r="96" fill="TINT"/>` — always this exact circle, always first. |
| 2 | **Confetti** | Exactly **3** (max 4) small shapes near **three different corners**, 30–60px from the canvas edge, never touching the object: one circle `r 5–8`, one rounded rect `11×22 rx 4` rotated ±20–30°, one circle `r 5–6`. Optional extra: one squiggle path, stroke 5, round caps. |
| 3 | **Object base** | Flat solid fills. Keep it inside the safe area **x 44–196, y 44–214**, visual centre ≈ (120,122). The bottom may dip slightly below the halo; the sides may not leave it. |
| 4 | **Shade** | One shape in the **700 value of the same hue**, `opacity .35–.55`, on the lower or right side of the main form. |
| 5 | **Detail / symbol** | The single focal mark that tells the meaning — a check, heart, play triangle, letters, a star. Usually white `#FFFFFF` or a second accent. |
| 6 | **Highlight** | One white round-cap stroke, `stroke-width 6–8`, `opacity .45–.6`, curving along the upper-left of the main form. (Alternative: a white fill band at `opacity .14–.18`.) |

`viewBox="0 0 240 240"`, no `width`/`height` attributes.

## 3. Colour

Only these values. Anything else (including near-misses) breaks the system.

| Role | Values |
|---|---|
| Teal | `#12977A` · 700 `#0E7C64` |
| Kidomido Red | `#FF5757` · 700 `#E5483F` |
| Star Yellow | `#FCBF10` · 700 `#C99300` |
| Slate | `#5B6B8F` · 700 `#45557A` · 900 `#34446A` |
| Navy (device frames, sparingly) | `#1A2744` |
| White (symbols, highlights) | `#FFFFFF` |
| Neutral (steam, strings, rails, rods) | `#B8C0CF` |
| Halo tints (also allowed as light fills) | teal `#D5F1E8` · yellow `#FFF2C7` · red `#FFE4E0` · slate `#E8EBF2` |

Rules:
- **Max 3 hue families inside the object** (+ white). Most good ones use 2.
- **Confetti colours differ from the halo family** (yellow halo → teal / red / slate confetti).
- **Pick the halo by mood:**
  teal = success, calm, growth, health · yellow = celebration, food, energy, play ·
  red = warmth, emotion, care (use sparingly — red is the promo colour) · slate = night, learning, info, tech.
- Red is never the halo *and* the main fill at the same time.
- No gradients, no filters, no drop shadows, no black, no transparency except the shade/highlight overlays.

## 4. Geometry

- Corner radii: small parts **4–6**, medium **12–16**, large bodies **18–24**. Nothing sharp.
- Lines: `stroke-width 5–8` for rods, steam, strings; **10–14** for symbol strokes (checks, zigzags).
  Always `stroke-linecap="round"` and `stroke-linejoin="round"`.
- Smallest feature **5px** — it must survive a 48px render.
- Chunky proportions: objects are slightly squat and toy-like, never realistic or thin.
- Slight tilt (−8° to +8°) is allowed for playfulness (see `illo-blocks`), never more.

## 5. Content rules

- **One hero object** per illustration, plus at most one tiny secondary element (steam, "z", sparkle, star).
- **Forbidden:** people, hands, faces, characters, mascots, animals with faces, brand logos, sentences,
  emoji. Kidomido is mascot-free by design.
- Text: at most **2 glyphs** (e.g. "Ab", "z", "1"), Fredoka 700, white or navy.
- Child-safety sense: show age-appropriate food and objects; nothing frightening or medical-gory.
- The object must read at a glance at **48px** — test it.

## 6. File rules

- Name: `illo-<concept>.svg` — kebab-case English noun (`illo-lunchbox.svg`, `illo-toothbrush.svg`).
- Root: `xmlns`, `viewBox`, `role="img"`, `aria-label="<Object> — <meaning>"`.
- No `<style>`, no classes, no ids, no embedded raster, no editor metadata.
- Integer or one-decimal coordinates; target ≤ 3 KB.
- Save to `assets/illustrations/` and copy to `brand-guidelines/assets/illustrations/`,
  `export/src/assets/illustrations/`, `etsy-kit/assets/illustrations/` if those docs should show it.

## 7. Workflow for an AI agent

1. **Name the concept** in one noun + one meaning ("Lunchbox — school readiness").
2. **Choose the halo** by mood (§3) and **2 object hues**.
3. **Copy `docs/illustration-template.svg`** and replace layers 3–6; keep layers 1–2 as they are,
   only moving confetti to corners that the object doesn't occupy.
4. Build the object from **rounded rects, circles and smooth cubic paths** — big shapes first,
   then one shade shape, then the focal symbol, then the highlight stroke.
5. **Validate** (render it — don't trust the code):
   - [ ] Halo circle is exactly `cx 120 cy 124 r 96`
   - [ ] Exactly 3 confetti, in 3 different corners, not touching the object
   - [ ] Every hex is in §3 (grep the file)
   - [ ] No stroke without round caps; no gradient / filter / `<style>`
   - [ ] Recognisable at 48px and at 240px
   - [ ] Placed side by side with `illo-heart.svg` and `illo-bowl.svg` it looks like the same artist
6. Add it to the catalogue: `ILN` list in the hub generator or simply link it where it's used.

## 8. Using illustrations

| Context | Size | Container |
|---|---|---|
| Course card thumbnail | 80–104px | 100-tint box of the course colour, radius 14 |
| Carousel tile | 104px | tint header, radius 18 |
| Empty state | 128px | centred, above title + one line + one CTA |
| Course page / ad hero | 190–320px | on the course tint, nothing overlapping |
| Banners / social | 200–560px | off-white, navy or teal fields (on red fields use a white plate) |

Never crop the halo, never place text on top of an illustration, never recolour an existing file
outside the palette, never show more than 3 illustrations in one view.

## 9. Going beyond spot illustrations

**Scenes and banners.** Combine up to 3 spot objects on one field, each keeping its own halo, or drop
the halos and share one large tinted blob. Confetti stays sparse (≤ 6 bits in a whole banner) and sits
at the edges.

**Patterns.** Dot grids (`radial-gradient` dots 1.5px every 16px, slate or teal at low contrast) and
scattered confetti. No other textures.

**Icons.** UI icons are **Lucide** (2px stroke, rounded), not illustrations. Don't draw custom UI icons
in illustration style, and don't use illustrations as tiny icons below 48px.

**Generating with an image model (raster).** When an SVG is not required (e.g. an ad mock-up), use:

> Flat vector spot illustration of a {OBJECT}, single chunky toy-like object with rounded corners,
> centred on a soft solid {TINT NAME} circle ({TINT HEX}), three small confetti shapes (dot,
> rounded bar, dot) near the corners, solid flat colours only from this palette: teal #12977A,
> dark teal #0E7C64, red #FF5757, yellow #FCBF10, slate #5B6B8F, navy #1A2744, white.
> One darker shade on the lower right, one thin white highlight stroke on the upper left.
> No outlines, no gradients, no shadows, no text, no people, no faces, no characters, no mascot.
> Plain off-white background #F6F7F4, square 1:1.

Then check the result against §3–§5 — image models drift on colour, so recolour if needed.

**Photography** (not illustration): real Bunda-and-child moments, bright natural light, warm-neutral
tones; never moody, never staged-stock, never shock imagery. See the Photography section of the
brand guidelines.

## 10. Do & don't

| Do | Don't |
|---|---|
| One clear object, flat colours, rounded | Characters, mascots, faces, hands |
| Exact halo circle + 3 confetti | Missing halo, confetti everywhere |
| Palette hex values only | Near-miss colours, gradients, drop shadows |
| One shade + one highlight | Outlines around shapes, realistic lighting |
| Test at 48px | Thin lines and tiny details that vanish |
| Pick the halo by mood | Red halo with a red object |
