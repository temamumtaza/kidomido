# Kidomido — Social Media Post Kit

Ready-to-post social templates for **@kidomido** (Instagram, TikTok, YouTube), built on the brand
foundations — Fredoka + Poppins, brand palette, the K-and-star lettermark, flat-vector spot
illustrations, confetti & dot decoration. **No mascot.** Copy is in warm, everyday Indonesian,
addressed to "Bunda".

## Run it
Open `index.html`. Each template is drawn at **native pixel size** and scaled down in a gallery via
a `PostFrame` wrapper. To export a real asset, render the post component at 1:1 and screenshot at
native resolution.

## Templates (`posts.jsx`)
| Component | Size | Use |
|-----------|------|-----|
| `PromoPost` | 1080×1080 | Sale / "Hemat 50%" promotion with star-badge illustration. |
| `QuotePost` | 1080×1080 | Encouraging quote ("Proses, bukan sulap") with sprout illustration. |
| `FeaturePost` | 1080×1080 | Feature launch (Food Journal Harian) with a mini dashboard. |
| `TipPost` | 1080×1080 | Numbered tips list (feeding rules) with meal-bowl illustration. |
| `AvatarPost` | 1080×1080 | Profile picture — K mark on a soft cream halo over navy. |
| `AnnouncementPost` (posts-extra.jsx) | 1080×1080 | Live class / webinar invite (blue) with date·time·perk rows and meal-bowl illustration. |
| `StatPost` (posts-extra.jsx) | 1080×1080 | Big statistic / data highlight (white, giant teal numeral) with source line placeholder. |
| `ThisOrThatPost` (posts-extra.jsx) | 1080×1080 | Split "pilih yang mana" engagement poll with VS badge. |
| `ReviewPost` (posts-extra.jsx) | 1080×1080 | Single 5-star Bunda testimonial card (warm yellow). |
| `CountdownPost` (posts-extra.jsx) | 1080×1080 | Class-launch countdown (navy) with hari/jam/menit boxes. |
| `StoryPost` | 1080×1920 | Vertical story with swipe-up CTA and heart-check illustration. |
| `QuoteStory` (posts-extra.jsx) | 1080×1920 | Vertical encouraging-quote story with soft blobs. |
| `PollStory` (posts-extra.jsx) | 1080×1920 | Vertical story with a working poll-sticker (filled result bars). |
| `PinPost` (posts-extra.jsx) | 1000×1500 | Pinterest pin (2:3) — saveable numbered-tips layout with URL. |
| `CoverBanner` (posts-extra.jsx) | 1200×630 | Link preview / cover (1.91:1) with star-badge illustration. |
| `EduSlide` (carousel.jsx) | 1080×1080 ×6 | Educational carousel: cover + 4 numbered steps + save/follow CTA. Topic: "Cara membaca sinyal lapar & kenyang." |

## Carousel packs — four distinct styles
| File | Export | Style | Use |
|------|--------|-------|-----|
| `carousel.jsx` | `EduSlide` / `EDU_SLIDES` | Clean & friendly (teal) | How-to / educational value content. |
| `carousel-mistakes.jsx` | `MistakesSlide` / `MIST_COUNT` | Bold dark editorial (near-black + giant outlined numerals, coral) | Listicle / "kebiasaan yang bikin GTM" hooks. |
| `carousel-wins.jsx` | `WinsSlide` / `WINS_COUNT` | Warm & soft (off-white, blobs, quote cards, stars) | Bunda testimonials / social proof. |
| `carousel-tour.jsx` | `TourSlide` / `TOUR_COUNT` | Clean & techy (white, slate accent, framed mock UI screens) | Learner-app walkthrough. |

Shared helpers in `posts.jsx`: `Lockup` (K mark + Fredoka wordmark, light/dark), `Handle`
(@kidomido), `DotGrid` (decorative dot pattern).

## Notes
- Backgrounds rotate between navy, off-white, white and teal — never more than one bright per post.
- Illustrations (in `../../assets/illustrations/`): star (promo, wins), sprout (quote, edu CTA),
  bowl (tips, workshop, mistakes cover), journal (poll), heart (story, review, CTA slides).
- Copy follows the brand voice: warm, calm, science-based, guilt-free, no emoji.
- These are cosmetic templates — swap copy/numbers per campaign. The stat post source line is a
  placeholder: always cite the real study.
