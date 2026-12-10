# Kidomido — Mobile PWA UI Kit

The **mobile-first learner app**, designed at 390×844 (safe for 360–430px) and shipped as a
Progressive Web App. Each class is a separate product, so the app is built around a catalogue,
a per-course sales page (which doubles as the Meta-ads landing pattern), checkout, the player and
the learner's own classes.

## Files
| File | What it is |
|------|------------|
| `index.html` | 8 reference screens in device frames (card `Mobile PWA — app screens`). |
| `components.html` | Every component with states + specs, and 8 visual do/don't pairs (card `Mobile PWA — components & do/don't`). |
| `lib.jsx` | Shared `K` palette, `Icon` (Lucide), `Button`. |
| `data.jsx` | `COURSES` catalogue (live + "Segera hadir"), `AGES`, `rp()` price helper. |
| `parts.jsx` | Mobile primitives (below). |
| `screens.jsx` | `ScreenLogin`, `ScreenHome`, `ScreenExplore`, `ScreenDetail`, `ScreenCheckout`, `ScreenLesson`, `ScreenMine`, `ScreenJournal`. |

## Components (`parts.jsx`)
- **Frame:** `Phone`, `StatusBar` (presentation only).
- **Navigation:** `AppBar` (home / back / on-dark), `IconBtn` (44px), `BottomNav` (5 tabs), `Tabs`.
- **Actions:** `MButton` (lg 52 / md 44 / sm 36; primary, promo, secondary, navy, ghost, disabled), `StickyCTA`.
- **Inputs:** `Field` (default / focus / error, prefix, icon), `OTP`, `SearchBar`, `Chip`, `Toggle`, `Check`.
- **Content:** `CourseCard` (row / tile; live, owned, soon), `LessonRow` (done / play / open / lock), `Badge`, `Progress`, `Ring`, `ListItem`.
- **Feedback & PWA:** `Toast`, `OfflineBanner`, `InstallCard`, `Skeleton`, `EmptyState`, `Sheet`.

## Rules
Touch ≥ 44px · one primary CTA per screen, at the bottom · bottom nav max 5 with labels ·
bottom sheets for choices · inputs 16px with labels above · skeletons + offline banner ·
install prompt only after the first finished lesson · respect safe-area insets.
Tokens: `--tap-min`, `--tap-comfort`, `--btn-lg`, `--m-gutter`, `--appbar-h`, `--navbar-h`,
`--sheet-radius`, `--safe-top`, `--safe-bottom` in `colors_and_type.css`.
