# Kidomido — Etsy Marketing Kit

Everything needed to **sell Kidomido classes and printables on Etsy-style digital marketplaces**,
built on the brand foundations (Fredoka + Poppins, brand palette, K-and-star lettermark, spot
illustrations, confetti & dot decoration). **No mascot.** Same layouts as the master kit — copy is
in Indonesian, addressed to "Bunda".

## Run it
Open `index.html`. Each asset is drawn at **native pixel size** and scaled down in the gallery.
To export a real file, render the component at 1:1 and screenshot at native resolution.

## Listing gallery (`listing.jsx`) — the 9 images a buyer swipes through
Drawn at **2000×1500 (4:3, Etsy's recommended ratio)**. Product = the Anti-GTM class + printable
Food Journal & MPASI Planner bundle.

| # | Slide | Job |
|---|-------|-----|
| 1 | Main thumbnail | What it is + dashboard peek + AKSES INSTAN + price (this is the search image). |
| 2 | What's included | The 6 pieces of the bundle, as icon-chip cards. |
| 3 | Product showcase | Big learning-dashboard mockup with feature callouts. |
| 4 | How it works | 3-step access flow (beli → terima akses → mulai belajar). |
| 5 | Why you'll love it | 4 benefit cards (WHO & IDAI based, 5–10 min videos, any device, lifetime). |
| 6 | Reviews | 1.200+ Bunda, 5-star quote cards. |
| 7 | Compatibility | Web app, printable PDF, phone & tablet. |
| 8 | Bundle & price | Full inclusion list + Rp149rb (was Rp298rb) price card. |
| 9 | Add to cart | Final CTA + heart-check illustration. |

`ListingSlide({index})` dispatches; `LISTING_COUNT` / `LISTING_LABELS` drive the viewer.

## Shop branding & extras (`shop.jsx`)
| Component | Size | Use |
|-----------|------|-----|
| `ShopBanner` | 1600×400 | Shop cover banner (4:1). |
| `ShopIcon` | 500×500 | Shop icon — K mark on a soft cream halo over navy. |
| `SaleBadges` | board | Sticker set: 50%-HEMAT rosette, KELAS BARU starburst, TERLARIS ribbon, AKSES INSTAN pill. Re-theme colours per campaign. |
| `ThankYouCard` | 1240×1754 | A4 printable insert **delivered with the access email** — thanks Bunda and walks her through leaving a 5-star review. |
| `CrossSell` | 2000×1500 | "Bunda mungkin suka" — cross-sells the other classes. |

## Shared primitives (`etsy-lib.jsx`)
`ELockup` (K mark + wordmark), `InstantBadge` (the "akses instan" signal), `Stars`,
`CompatChip`, and `MockDash` — a reusable Kidomido learning dashboard inside a browser window,
used across the hero, showcase and banner.

## Notes
- Copy follows the brand voice: warm, calm, science-based, guilt-free, no emoji.
- Backgrounds rotate navy / off-white / white / teal — one bright per image.
- All prices/numbers are placeholders — swap per campaign.
- `lib.jsx` is shared with the social kit (`K`, `Icon`, `Confetti`, `Button`).
