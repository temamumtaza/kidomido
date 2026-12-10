# Kidomido — Planner (Learner App) UI Kit

The **Kidomido learner app ("Kelasku")** — the LMS dashboard a Bunda sees after enrolling: learning
progress, the child's weekly eating pattern from the food journal, a daily routine planner and
learning goals. Same layout and components as the master planner kit; mascot removed, logo replaced
by the K-and-star lettermark.

## Run it
Open `index.html`. It's a single-page React prototype (opens straight from disk, no server). Use the **sidebar** to
switch views, the **month switcher** in the top bar, and click **checkboxes** to tick off tasks
and priorities — state is live.

## Views
- **Dashboard / Kelas Saya** — three KPI tiles (Modul Selesai / Porsi Habis / Streak Journal), a
  weekly eating-pattern line chart, a plate-composition donut, and an Upcoming Tasks checklist.
- **Jadwal Harian** — a timeline of the child's day, checkable Bunda priorities, and a Notes card
  (food-journal illustration).
- **Target** — learning-goal cards with progress bars and a heart-check encouragement banner.

## Components
| File | What it is |
|------|------------|
| `lib.jsx` | Shared `K` palette/fonts, `Icon` (Lucide), `Button`. |
| `Sidebar.jsx` | Nav rail with logo, active states, and a navy "Paket Lengkap" upsell card. |
| `Topbar.jsx` | Page title, month dropdown, search, avatar. |
| `Dashboard.jsx` | `KpiTile`, `Panel`, `CashFlowChart` (SVG, reused as eating-pattern chart), `DonutBreakdown` (conic-gradient). |
| `DailyPlanner.jsx` | Timeline schedule, priorities checklist, notes. |
| `Goals` | Defined inline in `index.html`. |

## Notes
- Fonts: **Fredoka** + **Poppins** from `../../colors_and_type.css`. Icons: **Lucide** via CDN.
- Charts are hand-built SVG / CSS — illustrative, not data-bound.
- Component names (`CashFlowChart`, `DonutBreakdown`) are kept from the master kit so the two stay
  diff-able; only data and copy changed.
