# Kidomido × HyperFrames.app — Prompt Kit Produksi 11 Video Inti

Dokumen ini menyediakan **11 prompt siap copy-paste per lesson** langsung ke **HyperFrames.app (Framey)** untuk seluruh **11 video inti** Kursus Anti-GTM Kidomido (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`, `l-2-2`, `l-2-3`, `l-3-1`, `l-3-2`, `l-4-1`, `l-4-2`, `l-5-1`).

- **Konteks tetap di project:** Kamu **tidak perlu** menempelkan isi panjang `PRODUCTION-BRIEF.md` atau `vo-script.txt` ke chat. Setiap prompt langsung mengarahkan HyperFrames membaca file konteks asli di dalam repo ini.
- **Lokasi output eksplisit di setiap prompt:** Semua jalur proyek HyperFrames (`public/videos/<id>/index.html`) serta hasil render final (`public/videos/<id>.mp4`, `.jpg`, `.vtt`) sudah dicantumkan persis sesuai kontrak `lib/curriculum.ts` & `app/components/course/VideoPlayer.tsx`.
- **Catatan 10 unit lain (`1.3`, `2.4`, `3.3`, `3.4`, `4.3`, `4.4`, `4.5`, `5.2`, `5.3`, `6.0`):** Berformat panduan interaktif tanpa video pada kurikulum rilis saat ini (`lib/curriculum.ts`), sehingga tidak memerlukan produksi video.

---

## Peta Cepat 11 Video Inti & Lokasi Output Web App

| ID | Folder Konteks (Baca) | Folder Proyek HyperFrames (Output HTML) | Output Render Final (`public/videos/`) | Scene · Kata · Durasi |
| :---: | :--- | :--- | :--- | :---: |
| **`l-0-0`** | `videos/l-0-0/` | `public/videos/l-0-0/` (`index.html`) | `l-0-0.mp4` · `l-0-0.jpg` · `l-0-0.vtt` | 9 · 399 · `3:03` |
| **`l-1-1`** | `videos/l-1-1/` | `public/videos/l-1-1/` *(sudah ada — acuan visual)* | `l-1-1.mp4` · `l-1-1.jpg` · `l-1-1.vtt` | 9 · 471 · `3:35` |
| **`l-1-2`** | `videos/l-1-2/` | `public/videos/l-1-2/` (`index.html`) | `l-1-2.mp4` · `l-1-2.jpg` · `l-1-2.vtt` | 8 · 438 · `3:19` |
| **`l-2-1`** | `videos/l-2-1/` | `public/videos/l-2-1/` (`index.html`) | `l-2-1.mp4` · `l-2-1.jpg` · `l-2-1.vtt` | 10 · 564 · `4:17` |
| **`l-2-2`** | `videos/l-2-2/` | `public/videos/l-2-2/` (`index.html`) | `l-2-2.mp4` · `l-2-2.jpg` · `l-2-2.vtt` | 10 · 604 · `4:36` |
| **`l-2-3`** | `videos/l-2-3/` | `public/videos/l-2-3/` (`index.html`) | `l-2-3.mp4` · `l-2-3.jpg` · `l-2-3.vtt` | 10 · 587 · `4:30` |
| **`l-3-1`** | `videos/l-3-1/` | `public/videos/l-3-1/` (`index.html`) | `l-3-1.mp4` · `l-3-1.jpg` · `l-3-1.vtt` | 10 · 510 · `3:53` |
| **`l-3-2`** | `videos/l-3-2/` | `public/videos/l-3-2/` (`index.html`) | `l-3-2.mp4` · `l-3-2.jpg` · `l-3-2.vtt` | 10 · 513 · `3:54` |
| **`l-4-1`** | `videos/l-4-1/` | `public/videos/l-4-1/` (`index.html`) | `l-4-1.mp4` · `l-4-1.jpg` · `l-4-1.vtt` | 10 · 502 · `3:49` |
| **`l-4-2`** | `videos/l-4-2/` | `public/videos/l-4-2/` (`index.html`) | `l-4-2.mp4` · `l-4-2.jpg` · `l-4-2.vtt` | 11 · 532 · `4:05` |
| **`l-5-1`** | `videos/l-5-1/` | `public/videos/l-5-1/` (`index.html`) | `l-5-1.mp4` · `l-5-1.jpg` · `l-5-1.vtt` | 10 · 538 · `4:07` |

> **Cara Pakai Manual di HyperFrames.app (3 Langkah):**
> 1. Buat atau buka folder output lesson di `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/<lesson-id>/` via HyperFrames.app (`File → Open`).
> 2. Salin langsung blok **Prompt Lesson `<lesson-id>`** di Bagian 2 ke chat Framey / HyperFrames.app. Framey akan berhenti di tahap **preview 0-defect** (belum render MP4).
> 3. Setelah visual disetujui dan file VO final siap (pakai perintah CLI `tts-openrouter.mjs` di Bagian 2 `PRODUCTION-BRIEF.md` atau rekaman talent), jalankan **Prompt D** di Bagian 3 untuk memasang VO, menyinkronkan timing, lalu ekspor `.mp4`, `.jpg`, dan `.vtt` ke `public/videos/`.

---

## Bagian 1 — Standar Visual, Bank Mekanik Motion & Kontrak Zero-Defect (Konteks Global di Project)

*(Semua prompt per lesson di Bagian 2 merujuk langsung ke standar di bagian ini agar tidak perlu diulang panjang-panjang di setiap chat.)*

### 1.1 Delapan Hukum Gaya Visual, Narasi & Motion (WAJIB 100% — NOL KOMPROMI)
Bangun setiap video sebagai **explainer bold kinetik interaktif kelas studio premium** (craft setara **Kurzgesagt × Vox × bang-motion × Apple launch film**, `1920×1080`, `30 fps`):

1. **HARUS BOLD KINETIK:** Tipografi display Fredoka berskala berani dan kinetik (kata kunci menghentak, membengkak variabel `wght 320→700`, membelah/menggeser panggung, *slab pill* miring `-2.5deg`, *oversized ghost typography* di latar, setiap ketukan VO memicu gerak tipografi tegas).
2. **TIDAK BOLEH KAYA WEBSITE (ANTI-WEB-UI):** DILARANG KERAS merancang panggung seperti landing page, halaman blog, dashboard SaaS, kartu UI berjejer (*card grid*), navbar/sidebar/tombol web generik, atau boks teks berbingkai tipis seperti komponen Tailwind. Ini adalah **FILM MOTION GRAPHIC**, bukan tampilan web!
3. **TIDAK BOLEH KAYA SLIDE (ANTI-POWERPOINT):** DILARANG KERAS layout presentasi statis (judul di atas + 3 kotak di bawah, daftar bullet vertikal, transisi *fade-slide* standar, atau mengulang template 3-kolom antar scene).
4. **ANIMASI HARUS ALL OUT:** Koreografi gerak penuh yang hidup di setiap detik — multi-layer parallax, kamera morfik (`#world` drift, zoom-dive, whip-pan, 3D tilt), fisika elastis/overshoot, reaksi kausal antar-objek (*reactive displacement*), *secondary motion*, dan micro-motion organik. **Nol detik mati/statis** (`no dead_stretch`).
5. **PAKAI ASET YANG ADA:** Wajib memanfaatkan aset resmi yang sudah tersedia di project sebagai fondasi konsistensi brand (`public/fonts/Fredoka.woff2`, `public/brand/*.svg`, `public/videos/l-1-1/assets/audio/` BGM & SFX, serta `public/videos/l-1-1/assets/custom/` bila relevan).
6. **SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR BARU UNTUK ILUSTRASI TAMBAHAN:** Jangan puas memakai ikon kecil/kotak generik! Sangat dianjurkan untuk **menggambar aset vektor SVG kustom baru yang multi-part & animatable** (`assets/custom/illo-*.svg` atau inline `<svg>` modular dengan garis luar `#3A4B6C` bulat tebal & 5 warna brand Kidomido) — dipadukan dengan Hero Cutout PNG transparan bila diperlukan — agar setiap bagian objek (tutup panci, jarum jam, mangkuk, gusi, layar, timbangan, kurva, stetoskop, kursi makan) bisa bergerak independen dan presisi.
7. **GAYA EKSPLAINER INTERAKTIF · CIAMIK, SUPER NIAT & TERASA MAHAL:** Buat visualnya terasa seolah **instrumen interaktif yang benar-benar dimainkan hidup di depan penonton** — dial & gauge yang menyapu lalu mengunci angka, kursor/scrubber yang menyusuri kurva data real-time, kaca pembesar/scanner yang membedah objek, tuas/toggle/slider yang bergeser memicu reaksi berantai satu panggung. Detail mikro (pencahayaan mesh lembut, tekstur dot-grid, jalur vektor tergambar presisi, timing audio-visual rapat) wajib terasa **super duper niat, presisi, dan mahal**.
8. **PRINSIP PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*VOICE GUIDES, VISUAL DETAILS*):** Perlakukan **VO hanya sebagai patokan alur & pemandu cerita yang natural** (selayaknya presenter hangat berbicara mengalir — tidak harus membacakan setiap angka, tahun studi, atau daftar teknis). Sebaliknya, **isi konten visual di video BOLEH dan DIANJURKAN lebih detail dari VO secara seimbang (*balanced*)**: tampilkan sumber primer & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro yang melengkapi ucapan, serta diagram/anotasi lebih mendalam. **Aturan Keseimbangan (*Balance*):** terapkan hierarki 3 lapis (*Lapis 1: Fokus Utama bold kinetik* → *Lapis 2: Detail Terarah via progressive reveal / spotlight / scrubber seiring alur VO* → *Lapis 3: Sitasi mikro & metadata aman di sudut*) dengan ruang bernapas lega (~25–35% whitespace), tetap 0 overlap, bukan tembok teks penuh sesak seperti slide PPT/website!

- **DILARANG KERAS (GUARDRAIL BRAND & MEDIS):** ALL-CAPS massal, maskot, wajah/karakter manusia/tangan, mata pada benda, emoji, *left-border stripe*, merek komersial, kata `"detektif"`, singkatan `"Bun/Ayah"`, atau klaim statistik `>60%` / `60,3%` / `41,9%` nasional.
- **TIPOGRAFI:** **Fredoka** (`300–700`, `public/fonts/Fredoka.woff2`, **sentence case**, `font-variant-numeric: tabular-nums` wajib untuk angka/timer/counter) + **Poppins** (`400–600`). Lantai ukuran baca minimal `28px` (`34px` bila ada zoom-out 3D), sitasi mikro (`22–24px`, beri `data-layout-ignore`) di pojok kanan bawah tiap kali data/pedoman klinis tampil.
- **PALET KIDOMIDO v1.1 ("TEAL KALEM") & KONTRAS WCAG AA (≥ 4.5:1):**
  - Deep Navy: `#0F1A30` · `#1A2744` (panggung gelap, teks utama di kanvas terang, teks di atas kuning)
  - Calm Teal: `#12977A` · `#0E7C64` · Deep Teal teks `#0B6652` · Mint Tint `#D5F1E8` (di atas `#D5F1E8` wajib teks `#0B6652` atau `#0F1A30`, JANGAN `#0E7C64`; di atas `#12977A`/`#0E7C64` wajib `#FFFFFF`)
  - Warm Coral: `#FF5757` · `#E5483F` · `#FFE4E0` (sorotan masalah/mitos; di atas `#FFE4E0` pakai `#B82B2B`)
  - Star Yellow: `#FCBF10` · `#FFF2C7` (sorotan emas; di atas `#FCBF10` WAJIB `#0F1A30`)
  - Soft Slate: `#5B6B8F` · `#45557A` · `#E8EBF2` (data ilmiah, catatan terpisah, metadata)
  - Off-White: `#F6F7F4` · `#FFFFFF` (kanvas terang — wajib ≥2 lapis: dot-grid halus, aura radial, atau geometri orbit)
  - **Alert Crimson (`#B82B2B` · `#D93B3B` · `#FDECEC`):** **HANYA** untuk *Red Flags* klinis, larangan bahaya, atau rujukan Sp.A / Sp.KGA / IGD.
- **SELANG-SELING PERMUKAAN:** 0 pengulangan warna latar dasar pada 2 scene berturutan.

### 1.2 Bank 11 Mekanik Motion HyperFrames (Wajib Berbeda per Scene)
Pilih **1 mekanik visual utama berbeda untuk setiap scene** dalam satu video (jangan ulang template sama):
1. **Reactive Displacement + Ballistic Particle Burst** — objek masuk menggeser objek lama secara kausal + partikel balistik deterministik.
2. **Variable-Weight Axis Morph (`Fredoka wght 320→700`) + Circular Iris Reveal** — bobot huruf menebal mulus di tempat saat judul mengunci.
3. **Counting Dynamic Scale + Vox Annotate** — counter/angka naik membesar tanpa reflow + garis lingkaran/panah coretan tangan (`getTotalLength()`).
4. **Gliding Spotlight (`yt-feather-highlight` radial mask) + Kaca Pembesar** — sorot elips meluncur menerangi node petunjuk satu per satu.
5. **3D Orbital Wheel (`orbit-3d-entry`) + 3D Depth Flip (`rotateY`)** — 4–5 node ilustrasi mengorbit pusat lalu panggung berbalik 3D.
6. **Animated SVG Flow Cutaway + Rack-Focus Depth of Field (`--dof`) + Directional Motion-Blur Whip Sweep (`feGaussianBlur`)** — pipa alur menggambar lalu fokus lensa berpindah tajam (`blur 0px ↔ 7px`).
7. **Winding Explorer Path (`getPointAtLength`)** — jalur melengkung tergambar bersama titik penjelajah & milestone.
8. **Broadcast Semicircular Spectrum Gauge (`svgOrigin`) + Physics Tilting Balance Scale** — jarum gauge berayun + timbangan fisika miring.
9. **Stopwatch Countdown Ring (`yt-circle-pointer`) + 3D Kinetic Word Pan (`rotateY` dolly horizontal)** — pita kata besar meluncur perspektif 3D.
10. **Continuous 3D Camera Flight (`perspective` + single `cam={x,y,z,rx,ry}` writer) + Interactive Chart Scrub Readout (`chart-scrub-readout`)** — kamera 3D terbang melintasi peta menuju grafik berkursor live.
11. **3D Split-Tilt Cards (`rotateY +14° / 0° / -14°`, counter-phase idle bob)** + **Live Drawing ECG / Waveform** + **Zoom-Through Brand Finale**.

### 1.3 Kontrak Teknis Zero-Defect HyperFrames (`hyperframes check --strict`)
- Struktur modular: `index.html` sebagai host timeline + `compositions/s01.html`..`compositions/sNN.html` (≤290 baris/file agar bebas `composition_file_too_large`).
- Setiap `compositions/sXX.html` membungkus `<style>`, `<div id="sXX-root" data-composition-id="sXX" data-width="1920" data-height="1080">`, dan `<script>(() => { ... window.__timelines["sXX"] = tl; })();</script>` di dalam `<template>`.
- `#root` pada `index.html` memakai `width: 100%; height: 100%;`, semua script sub-comp memakai IIFE, GSAP 3.15 dari CDN.
- **10 Aturan Anti-Error:**
  1. Frame `t = 0` di tiap scene langsung menampilkan konten nyata (no `first_frame_empty`).
  2. Elemen/zona tertunda mulai `opacity: 0` di CSS dan memakai `immediateRender: false` di `tl.fromTo(...)`.
  3. Setelah `clip-path` wipe menutup zona lama, **WAJIB set `opacity: 0`** pada zona lama (cegah `content_overlap`, `text_occluded`, dan false `contrast_aa_failure`).
  4. JANGAN menulis CSS `transform:` pada elemen yang dianimasikan GSAP (`gsap_css_transform_conflict`).
  5. Rotasi elemen dalam `<svg>` (jarum gauge, balok timbangan, jarum jam) WAJIB memakai `svgOrigin: "cx cy"`.
  6. JANGAN memakai `z-index: -1` (pakai `isolation: isolate` + `z-index: 0` latar + `z-index: 1` konten).
  7. JANGAN memakai template literal di `querySelector` — pakai string literal.
  8. JANGAN menduplikasi `<img src="...">` identik di dalam satu scene.
  9. Cegah `dead_stretch` (>3 detik diam): beri micro-motion hidup di jeda baca; pasang `data-hold` khusus di end-card final.
  10. Beri `data-layout-ignore` pada dekorasi/partikel/SVG non-teks/sitasi mikro, dan `data-layout-allow-overflow` pada wrapper zoom/pan/3D.
- **Susunan Track Timeline (`index.html`):**
  - Track 1 (`graphics`): Scene `s01`..`sNN`
  - Track 2 (`voice`): Kosongkan/cadangkan untuk `assets/audio/vo-s01.mp3`..`vo-sNN.mp3` (atau pasang jika sudah tersedia)
  - Track 3 (`sfx`): Transisi whoosh antar scene (`sfx-whoosh.mp3`, volume `0.2`)
  - Track 4 (`sfx`): Micro-SFX organik non-overlapping (`sfx-pop.mp3`, `sfx-chime.mp3`, `sfx-strike.mp3`, `sfx-tick.mp3`, `sfx-bell.mp3`)
  - Track 5 & 6 (`music`): Crossfade BGM `bgm-at-ease.mp3` (`data-media-start="4"`, durasi per clip ≤ `102s` agar lulus `clip_media_fit`)

---

## Bagian 2 — 11 Prompt Siap Copy-Paste per Lesson

> Setiap blok di bawah sudah lengkap dan siap langsung di-paste ke **HyperFrames.app** tanpa perlu mengisi placeholder apa pun.

---

### Prompt Lesson 0.0 — Trailer & Cara Belajar (`l-0-0`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-0-0
- Judul: Trailer & Cara Belajar
- Spesifikasi Target: 9 scene (s01..s09) · 399 kata VO · Estimasi durasi 3:03

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-0-0/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-0-0/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-00/00-00-trailer-cara-belajar.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-journal.svg, illo-sprout.svg, illo-star.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Hero Cutout & Custom SVG untuk dicek reuse: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/custom/ (hero-meal-bowl.png, hero-texture-stairs.png, hero-stethoscope.png, hero-kia-journal.png)

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-0-0/
  - Host timeline: public/videos/l-0-0/index.html
  - Adegan modular: public/videos/l-0-0/compositions/s01.html s.d. s09.html
  - Aset proyek: public/videos/l-0-0/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-0-0.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-0-0.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-0-0.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 0.0
- Fokus visual hero: jam meja 30 menit, rasio 5 mangkuk normalisasi data, peta 5 modul kursus, tangga tekstur MPASI, dan stetoskop + Buku KIA untuk batas aman medis.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: 100% orisinal (dilarang daur ulang Kidomido Intro), dilarang menyebut angka sekunder 60,3% / 41,9% nasional, dilarang mengklaim "sembuh dalam X hari" atau menggantikan Sp.A, dilarang kata "detektif" atau singkatan "Bun/Ayah" (wajib "Bunda/Ayah"), nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-0-0/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 1.1 — Apa itu GTM? Normal vs Bermasalah (`l-1-1`)

> **Catatan:** Folder `public/videos/l-1-1/` sudah ada sebagai acuan visual utama. Gunakan prompt ini bila ingin menyinkronkan/memperbarui `public/videos/l-1-1/` ke naskah terbaru `videos/l-1-1/vo-script.txt` (471 kata) tanpa merusak kualitas ilustrasionalnya.

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-1-1
- Judul: Apa itu GTM? Normal vs Bermasalah
- Spesifikasi Target: 9 scene (s01..s09) · 471 kata VO · Estimasi durasi 3:35
- Status Folder: public/videos/l-1-1/ SUDAH ADA sebagai acuan standar visual. Audit & sinkronkan komposisi serta timing terhadap PRODUCTION-BRIEF.md dan vo-script.txt terbaru tanpa menurunkan kualitas ilustrasionalnya.

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-01-apa-itu-gtm.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Aset Eksisting di Proyek Ini: public/videos/l-1-1/assets/ (Fredoka.woff2, brand SVG, audio BGM & SFX, hero-*.png, illo-*.svg)

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (perbarui di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
  - Host timeline: public/videos/l-1-1/index.html
  - Adegan modular: public/videos/l-1-1/compositions/s01.html s.d. s09.html
  - Aset proyek: public/videos/l-1-1/assets/
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 1.1
- Fokus visual hero: termometer analogi demam, corong pemilah 2 penyebab (praktik makan vs medis), perisai evolusioner food neophobia, spektrum 3 zona (Wajar / Food Neophobia / GTM Bermasalah), dan stopwatch 60 detik + kartu pengamatan 3 hari (tanpa mengulang tugas Buku KIA agar 0 overlap dengan Lesson 1.3!).
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: pisahkan tegas "mengemut" dari daftar 5 perilaku verbatim artikel IDAI (2015), bedakan food neophobia vs GTM bermasalah, dilarang angka 60,3% / 41,9% nasional, dilarang menyebut WHO 2023 menetapkan batas susu mL/hari, nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-1-1/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene yang diubah dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 1.2 — Tiga Jebakan Pengasuhan (`l-1-2`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-1-2
- Judul: Tiga Jebakan Pengasuhan
- Spesifikasi Target: 8 scene (s01..s08) · 438 kata VO · Estimasi durasi 3:19

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-02-tiga-jebakan-pengasuhan.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-video.svg, illo-heart.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-padlock-spoon.png, hero-stopwatch.png, illo-padlock.svg, illo-trap-tablet.svg, illo-trap-bottle.svg, illo-pressure.svg, illo-clock.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-2/
  - Host timeline: public/videos/l-1-2/index.html
  - Adegan modular: public/videos/l-1-2/compositions/s01.html s.d. s08.html
  - Aset proyek: public/videos/l-1-2/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-2.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-2.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-2.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 1.2
- Fokus visual hero: eksperimen 2 mangkuk sup tanpa paksaan, siklus tekanan 4 kuadran + kapsul pemutus Teal, 4 larangan distraksi IDAI + gawai, gelas ukur lambung susu 80% & domino ADB, serta patokan pengaman 12 bulan (arahkan hitung batas mL/hari & kalkulator susu ke Lesson 2.3 agar 0 overlap!). Buat hero PNG cutout / SVG kustom baru bila perlu (sendok suap paksa, layar magnet, timbangan botol susu vs mangkuk nasi).
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: JANGAN tumpahkan tabel 6 pedoman susu atau kalkulator mL di video ini (rumah utamanya Lesson 2.3), pisahkan tegas usia < 12 bln (Alert Crimson nol susu sapi) vs ≥ 12 bln, nol merek susu/suplemen komersial, nol maskot/wajah/tangan/emoji/left-border stripe.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-1-2/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 2.1 — Rasa, Tekstur, Oromotor & Tumbuh Gigi (`l-2-1`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-2-1
- Judul: Rasa, Tekstur, Oromotor & Tumbuh Gigi
- Spesifikasi Target: 10 scene (s01..s10) · 564 kata VO · Estimasi durasi 4:17

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-1/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-1/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-heart.svg, illo-video.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-texture-stairs.png, hero-stethoscope.png, hero-kia-journal.png, illo-clock.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-1/
  - Host timeline: public/videos/l-2-1/index.html
  - Adegan modular: public/videos/l-2-1/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-2-1/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-1.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-1.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-1.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 2.1
- Fokus visual hero: peta Modul 2 (3 fondasi harian 2.1–2.3 → 1 kondisi kesehatan 2.4), donat lemak sehat 30–45% IDAI + kotak terpisah Kiat Kuliner Rumahan & messy play buah matang, bagan cepat 2 jalur diemut vs dilepeh, jendela emas naik tekstur < 9–10 bulan + skematik "Uji Penyet Dua Jari" (tanpa gambar tangan realistis), 3 manfaat mengunyah + kapsul penenang bila lewat 10 bulan, kit tumbuh gigi aman (dingin kulkas bukan beku) + tanda visual bercak putih kapur (karies dini/ECC — rutinitas sikat gigi harian diarahkan ke Lesson 4.5 & Dental Home ke 5.2), layar khusus Alert Crimson larangan gel benzokain/lidokain/kalung amber & Tumbuh Gigi ≠ Demam Tinggi/Diare, serta 4 tanda rujukan dokter.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: pisahkan tegas anjuran IDAI (lemak 30–45% + variasi) dari kiat kuliner rempah rumahan, contoh messy play khusus buah matang, dilarang mengklaim makanan lunak pasti memicu gigi berjejal/overjet, dilarang menganjurkan benda beku keras / pasta non-fluoride / gel benzokain-lidokain, nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-2-1/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 2.2 — Suasana Meja Makan, Screen Time & Pola Pengasuh (`l-2-2`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-2-2
- Judul: Suasana Meja Makan, Screen Time & Pola Pengasuh
- Spesifikasi Target: 10 scene (s01..s10) · 604 kata VO · Estimasi durasi 4:36

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-video.svg, illo-moon.svg, illo-speech.svg, illo-journal.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, illo-trap-tablet.svg, illo-pressure.svg, illo-clock.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-2/
  - Host timeline: public/videos/l-2-2/index.html
  - Adegan modular: public/videos/l-2-2/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-2-2/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-2.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-2.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-2.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 2.2
- Fokus visual hero: batas screen time WHO (2019) & bukti Avery (2017) TV menyala saat makan bersama, kurva sapih layar bertahap 7 hari & fase penyesuaian 3–5 hari, peralihan suasana penuh tekanan ke tenang tanpa paksaan (pembagian peran resmi sDOR disimpan untuk Lesson 4.2), trio pemicu harian (ngantuk/dorongan makan mandiri teknik dua sendok/small eater), penyelarasan 3 aturan sepakat serumah + naskah komunikasi hangat untuk pasangan/kakek-nenek/pengasuh, serta pratinjau Matriks 11 Pemicu.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: DILARANG menyalahkan orang tua, kakek/nenek, atau pengasuh; nyatakan jujur layar bukan satu-satunya penyebab GTM melainkan pemicu besar yang saling menguatkan; jangan melabeli anak small eater aktif-sehat sebagai bermasalah; nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-2-2/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 2.3 — Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak (`l-2-3`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-2-3
- Judul: Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak
- Spesifikasi Target: 10 scene (s01..s10) · 587 kata VO · Estimasi durasi 4:30

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-3/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-3/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-journal.svg, illo-abacus.svg, illo-heart.svg, illo-sprout.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-stopwatch.png, illo-trap-bottle.svg, illo-clock.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-3/
  - Host timeline: public/videos/l-2-3/index.html
  - Adegan modular: public/videos/l-2-3/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-2-3/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-3.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-3.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-2-3.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 2.3
- Fokus visual hero: kompas rewind makan siang, gelombang lapar-kenyang (grazing meratakan kurva lapar), gelas lambung + penghambatan serapan zat besi (kalsium/kasein), penggaris batas susu per usia (< 12 bln Alert Crimson nol susu sapi vs ≥ 12 bln), lintasan 3 langkah 7 hari, cincin 4 domain PFD, dan matriks pilih-pilih wajar vs perlu evaluasi ahli.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: DILARANG mengklaim WHO (2023) menetapkan batas susu 200–500 mL/hari (WHO 2023 tidak menetapkan angka mL/hari pasti; patuhi rentang konsisten IDAI/AAP/ESPGHAN/NASEM di brief), pisahkan jelas bayi < 12 bln vs batita ≥ 12 bln, jangan menakut-nakuti dengan label diagnosis PFD/ARFID mandiri, nol merek susu komersial, nol maskot/wajah/tangan/emoji/left-border stripe.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-2-3/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 3.1 — Empat Pilar MPASI WHO & IDAI (`l-3-1`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-3-1
- Judul: Empat Pilar MPASI WHO & IDAI
- Spesifikasi Target: 10 scene (s01..s10) · 510 kata VO · Estimasi durasi 3:53

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-1/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-1/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-03/03-01-empat-pilar-mpasi.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-sprout.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-stethoscope.png, illo-clock.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-1/
  - Host timeline: public/videos/l-3-1/index.html
  - Adegan modular: public/videos/l-3-1/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-3-1/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-1.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-1.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-1.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 3.1
- Fokus visual hero: grafik celah energi & zat besi di usia 6 bulan, jembatan peta 4 Pilar WHO/IDAI (2018) ↔ 7 Rekomendasi WHO (2023), split Tepat Waktu & Adekuat, grid 5 kunci keamanan dapur (Safe), panggung pemberian makan responsif, kartu tanda siap MPASI, dan checklist 6 poin dapur.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: bedakan tegas 4 Pilar (WHO Complementary Feeding / IDAI 2018) vs 7 Rekomendasi WHO (2023), pakai redaksi resmi Booklet IDAI 2018 hal. 3 untuk kesiapan duduk ("duduk dengan leher tegak dan mengangkat kepala sendiri tanpa memerlukan bantuan"), DILARANG menganjurkan MPASI < 6 bulan tanpa evaluasi Sp.A, DILARANG menampilkan madu untuk < 1 tahun atau botol dot untuk bubur, nol merek komersial/maskot/wajah/tangan/emoji/left-border stripe.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-3-1/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 3.2 — Tangga Tekstur, Frekuensi & Porsi per Usia (`l-3-2`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-3-2
- Judul: Tangga Tekstur, Frekuensi & Porsi per Usia
- Spesifikasi Target: 10 scene (s01..s10) · 513 kata VO · Estimasi durasi 3:54

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-2/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-2/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-03/03-02-tangga-tekstur-porsi.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-abacus.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-texture-stairs.png, illo-texture-stairs.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-2/
  - Host timeline: public/videos/l-3-2/index.html
  - Adegan modular: public/videos/l-3-2/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-3-2/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-2.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-2.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-3-2.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 3.2
- Fokus visual hero: tangga 3 tahap tekstur & kalori (200 / 300 / 550 kkal), uji sendok miring (kekentalan), klarifikasi jujur porsi 125 mL tahap 9–11 bln & jendela < 10 bln, potongan aman makanan keluarga (hindari bahaya tersedak), grafik pembalikan rasio energi ASI vs MPASI, panel gusi kuat & refleks gagging, serta skematik uji penyet dua jari.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: jaga akurasi angka tabel IDAI (125 mL untuk 9–11 bln, bukan klaim polos 125–200 mL tanpa klarifikasi), jaga konsistensi batas susu batita 500–600 mL/hari (jangan kutip 500–750 mL), DILARANG menampilkan anggur/tomat ceri/bakso/kacang utuh sebagai finger food aman (< 5 thn nol kacang utuh), jangan menakut-nakuti keterlambatan naik tekstur, nol merek komersial/maskot/wajah/tangan/emoji/left-border stripe.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-3-2/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 4.1 — Tiga Pilar Feeding Rules & Ergonomi Duduk (`l-4-1`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-4-1
- Judul: Tiga Pilar Feeding Rules & Ergonomi Duduk
- Spesifikasi Target: 10 scene (s01..s10) · 502 kata VO · Estimasi durasi 3:49

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-1/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-1/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-01-tiga-pilar-feeding-rules.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-video.svg, illo-heart.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-stopwatch.png, illo-clock.svg, illo-trap-tablet.svg, illo-trap-bottle.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-1/
  - Host timeline: public/videos/l-4-1/index.html
  - Adegan modular: public/videos/l-4-1/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-4-1/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-1.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-1.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-1.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 4.1
- Fokus visual hero: jam maraton 50 menit → batas 30 menit, lengkung 3 Pilar Feeding Rules IDAI (Terjadwal, Lingkungan Netral, Prosedur), gelombang jadwal lapar, grid larangan distraksi, urutan makanan padat dulu lalu cairan (solid first fluid last), diagram rantai stabilitas proksimal, dan blueprint 4 titik kursi makan (high chair dengan footrest).
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: DILARANG mengklaim ada RCT kursi makan pada batita sehat atau menyebut footrest menyembuhkan GTM secara tunggal, DILARANG mengutip angka "90°-90°-90°" sebagai kutipan langsung abstrak Redstone & West (2004), beri pagar khusus batita ≥ 12 bulan untuk batas susu 500–600 mL/hari, sertakan sitasi IDAI 2015 & 2016, nol merek kursi makan/perlengkapan komersial, nol maskot/wajah/tangan/emoji/left-border stripe.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-4-1/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 4.2 — Division of Responsibility + Protokol 7 Langkah (`l-4-2`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-4-2
- Judul: Division of Responsibility + Protokol 7 Langkah
- Spesifikasi Target: 11 scene (s01..s11) · 532 kata VO · Estimasi durasi 4:05

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-02-sdor-protokol-7-langkah.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-bowl.svg, illo-heart.svg, illo-moon.svg, illo-speech.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-meal-bowl.png, hero-padlock-spoon.png, hero-stopwatch.png, illo-pressure.svg, illo-stopwatch.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-2/
  - Host timeline: public/videos/l-4-2/index.html
  - Adegan modular: public/videos/l-4-2/compositions/s01.html s.d. s11.html
  - Aset proyek: public/videos/l-4-2/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-2.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-2.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-4-2.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 4.2
- Fokus visual hero: tarik-tambang sendok yang dilepas, papan pembagian peran sDOR (Orang Tua: Apa/Kapan/Di Mana vs Anak: Mau Makan/Berapa Banyak), batang kembar bukti 26 RCT Responsive Feeding WHO, garis usia sDOR (0–6 bln on demand → MPASI), jembatan 3 lencana sintesis Protokol 7 Langkah, alur Langkah 1–4, timer keputusan 10–15 menit IDAI, dan percabangan tenang Langkah 6–7 saat anak menolak.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: jujur bahwa "Protokol 7 Langkah" adalah sintesis praktik berbasis WHO/IDAI/sDOR (bukan pedoman bernama resmi WHO), jangan menyamaratakan jadwal kaku pada bayi 0–6 bln (tetap on demand), dilarang menganjurkan dessert manis bersamaan makan utama untuk < 2 thn, pertahankan patokan resmi IDAI 10–15 menit, nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-4-2/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

### Prompt Lesson 5.1 — Red Flags Pertumbuhan & Klinis (`l-5-1`)

```text
Kamu adalah Director & Motion Designer untuk video edukasi Kidomido — Course Anti-GTM di HyperFrames (1920×1080, 30 fps).

### TARGET LESSON
- Lesson ID: l-5-1
- Judul: Red Flags Pertumbuhan & Klinis
- Spesifikasi Target: 10 scene (s01..s10) · 538 kata VO · Estimasi durasi 4:07

### BACA KONTEKS LANGSUNG DARI PROJECT (JANGAN MINTA SAYA PASTE ULANG)
1. Brief & Shot Sheet Lengkap: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/PRODUCTION-BRIEF.md
2. Naskah VO Final: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt
3. Bacaan MDX Lesson: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx
4. Standar Visual, Bank 11 Mekanik Motion & Kontrak Zero-Defect: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/HYPERFRAMES-APP-PROMPT-KIT.md (Bagian 1) dan /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/docs/VIDEO-PRODUCTION-INDEX.md
5. Referensi Kualitas Visual & Struktur Modular: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/
6. Aset Bersama yang Boleh Disalin/Reuse:
   - Font: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/fonts/Fredoka.woff2
   - Brand SVG: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/brand/ (logo-mark.svg, illo-journal.svg, illo-heart.svg, illo-sprout.svg)
   - Audio & SFX Approved: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-1-1/assets/audio/ (bgm-at-ease.mp3 + sfx-*.mp3)
   - Aset Reuse dari l-1-1/assets/custom/: hero-kia-journal.png, hero-stethoscope.png, hero-thermometer.png, illo-kia-book.svg, illo-stethoscope.svg

### LOKASI OUTPUT WAJIB
- Folder Proyek HyperFrames (bangun di sini sekarang):
  /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-5-1/
  - Host timeline: public/videos/l-5-1/index.html
  - Adegan modular: public/videos/l-5-1/compositions/s01.html s.d. s10.html
  - Aset proyek: public/videos/l-5-1/assets/ (fonts/, brand/, custom/, audio/)
- Jalur Render Final (HANYA saat saya minta render nanti, JANGAN render sekarang):
  - Video MP4 (1920×1080, 30 fps): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-5-1.mp4
  - Poster/Thumbnail (1920×1080, ikut Bagian 6 brief): /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-5-1.jpg
  - Subtitle WebVTT: /Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/l-5-1.vtt

### ARAHAN KHUSUS & GUARDRAIL LESSON 5.1
- Fokus visual hero: timbangan 2 kutub kecemasan (panik 2 hari vs menunda 2 bulan), 3 kurva tren KMS/Buku KIA, grafik batang weight increment P5 WHO (2009), tangga persentil NICE NG75 (2017) berdasarkan berat lahir, pemisahan 2 kelompok Red Flags Kerzner (2015) — 7 tanda organik & 5 tanda perilaku, serta pratinjau alat Red Flag Checker.
- Patuhi Bagian 5 PRODUCTION-BRIEF.md: tahun terbit resmi WHO Growth Velocity adalah 2009 (JANGAN tulis 2006), pisahkan tegas 2 kelompok Kerzner (2015), tampilkan nuansa berat lahir NICE NG75 (2017) (bukan menyederhanakan "selalu 2 garis" untuk semua bayi), pakai nada tenang-protektif pada layar Alert Crimson (nol efek sirene/horor), nol maskot/wajah/tangan/emoji/left-border stripe/merek komersial.
- GAYA WAJIB (8 HUKUM): (1) BOLD KINETIK (tipografi raksasa berdaya hentak, variable-weight morph, slab pill miring, sinkron per ketukan VO); (2) TIDAK BOLEH KAYA WEBSITE (nol layout landing page, nol card-grid SaaS/UI web, nol kotak Tailwind statis); (3) TIDAK BOLEH KAYA SLIDE (nol PowerPoint, nol bullet list, nol fade-slide generik); (4) ANIMASI ALL OUT (multi-layer parallax, kamera morfik, fisika elastis/overshoot, secondary motion hidup setiap detik — 1 mekanik berbeda per scene dari Bank 11 Mekanik di Bagian 1); (5) PAKAI ASET YANG ADA di project (font, brand SVG, audio/SFX, custom aset relevan); (6) SANGAT DIREKOMENDASIKAN BIKIN ASET VEKTOR SVG BARU multi-part animatable (`assets/custom/illo-*.svg` / inline SVG presisi) untuk ilustrasi tambahan agar tiap bagian objek bergerak hidup; (7) GAYA EKSPLAINER INTERAKTIF YANG CIAMIK, SUPER DUPER NIAT & TERASA MAHAL (dial/gauge/scrubber/scanner/toggle yang bergerak responsif memicu reaksi satu panggung, Palette v1.1 "Teal Kalem" WCAG AA ≥ 4.5:1, selang-seling latar tiap scene, sitasi mikro tiap data, pelafalan IDAI = "i-de-a-i"); (8) PRESENTASI NATURAL × VISUAL DETAIL SEIMBANG (*Voice Guides, Visual Details*): perlakukan VO sebagai patokan alur cerita yang natural, sementara visual di layar boleh & dianjurkan LEBIH DETAIL (tampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, & diagram lebih mendalam secara *balanced* via progressive reveal/spotlight/scrubber dengan 25–35% ruang bernapas lega — tetap 0 overlap, anti-PPT, & anti-website).

### VERIFIKASI & BATAS BERHENTI
1. Jalankan `npx -y hyperframes check --strict --json` di folder public/videos/l-5-1/ sampai 0 error, 0 warning di seluruh 7 gate.
2. Ambil `npx -y hyperframes snapshot` di 2–3 titik per scene dan inspeksi visual semua frame.
3. STOP di tahap preview 0-defect — JANGAN render ke MP4 dulu sampai saya menyetujui preview & memasang audio VO final.
```

---

## Bagian 3 — Prompt Pendukung (Aset Baru, Revisi 1 Scene, & Render Final)

### Prompt B1 — Bikin Aset Vektor SVG Kustom Animatable Baru *(Sangat Direkomendasikan)*

```text
Buatkan 1 aset ilustrasi vektor SVG kustom multi-part yang SIAP DIANIMASIKAN untuk video Kidomido yang menggambarkan: <DESKRIPSI OBJEK/INSTRUMEN>.

Aturan gaya & craft wajib:
- Flat-vector editorial Kidomido dengan garis luar dark navy-slate (#3A4B6C) tebal membulat (`stroke-linecap="round" stroke-linejoin="round"`), proporsi chunky, super niat & mahal (bukan ikon standar generik).
- Pisahkan tiap komponen bergerak ke dalam `<g id="...">` terstruktur (mis. jarum, tutup, isi, tuas, gelombang, kilau) supaya GSAP bisa menggerakkan masing-masing bagian secara independen dengan `svgOrigin` presisi.
- HANYA pakai palet Kidomido v1.1: Calm Teal (#12977A, #0E7C64, #D5F1E8), Warm Coral (#FF5757, #FFE4E0), Star Yellow (#FCBF10, #FFF2C7), Soft Slate (#5B6B8F), Deep Navy (#0F1A30), Off-White (#F6F7F4).
- NOL teks di dalam gambar (teks hidup dibuat terpisah secara kinetik), NOL wajah manusia, NOL mata pada benda, NOL tangan realistis, NOL emoji, NOL bayangan lantai kotor.
- Simpan rapi ke `assets/custom/illo-<nama>.svg` di folder proyek lesson aktif (atau inline langsung di `compositions/sXX.html` bila butuh manipulasi stroke/path langsung).
```

### Prompt B2 — Generate Aset Ilustrasi PNG Cutout Baru *(Pelengkap Hero Visual)*

```text
Buatkan 1 ilustrasi editorial flat-vector untuk video Kidomido yang menggambarkan: <DESKRIPSI OBJEK>.

Aturan gaya wajib:
- Flat-vector edukasi gizi anak modern dengan soft cel-shading halus, garis luar dark navy-slate (#3A4B6C) tebal membulat, proporsi ramah & chunky.
- HANYA pakai palet Kidomido: Calm Teal (#12977A, #0E7C64, #D5F1E8), Warm Coral (#FF5757, #FFE4E0), Star Yellow (#FCBF10, #FFF2C7), Soft Slate (#5B6B8F), Deep Navy (#0F1A30).
- Latar belakang putih polos rata (#FFFFFF) dengan margin putih lega di sekeliling objek.
- NOL teks, NOL huruf, NOL angka, NOL wajah manusia, NOL mata pada benda, NOL tangan, NOL bayangan lantai.
- Hapus background putih luar menjadi PNG transparan bersih (pastikan bidang putih di dalam outline seperti halaman buku/muka jam TIDAK ikut bolong), trim tipis, lalu simpan ke assets/custom/hero-<nama>.png di folder proyek lesson aktif.
```

### Prompt C — Revisi Cepat 1 Scene di HyperFrames.app

```text
Revisi khusus scene `compositions/sXX.html` saja di proyek `public/videos/<lesson-id>/` (jangan ubah scene lain):
- Masalah saat ini: <mis: terlalu mirip website/UI card / terlalu mirip slide presentasi / animasi kurang all-out & mahal / butuh ilustrasi vektor tambahan / detail data & diagram belum cukup kaya atau justru terlalu penuh sesak>.
- Upgrade wajib: bikin BOLD KINETIK, buang nuansa website & slide, tambah ilustrasi vektor SVG kustom multi-part yang bergerak hidup, terapkan prinsip **Presentasi Natural × Visual Detail Seimbang** (VO jadi patokan alur, layar menyajikan sumber/angka/teks penjelas & diagram lebih rinci via *progressive reveal* yang lega), dan ubah konsep visualnya menjadi explainer interaktif mahal memakai <pilih 1 mekanik dari Bagian 1.2 docs/HYPERFRAMES-APP-PROMPT-KIT.md>.
- Tetap patuhi Palette v1.1 "Teal Kalem", kontras WCAG AA ≥ 4.5:1, nol teks terpotong, set `opacity: 0` pada zona lama sesudah `clip-path` wipe, lalu jalankan `npx -y hyperframes check --strict` + snapshot 3 titik di scene ini. Jangan render MP4 dulu.
```

### Prompt D — Pasang VO Final, Kalibrasi Timing, & Ekspor Output Final ke `public/videos/`

Gunakan setelah visual preview disetujui dan audio VO final selesai di-generate (via perintah CLI di Bagian 2 `videos/<lesson-id>/PRODUCTION-BRIEF.md`) atau direkam talent:

```text
Audio VO final untuk `<lesson-id>` sudah tersedia di `public/videos/<lesson-id>/assets/audio/` (`vo-s01.mp3`..`vo-sNN.mp3` atau `vo.wav`).
Tolong lakukan secara berurutan:
1. Ukur durasi aktual tiap clip VO dengan `ffprobe`, lalu pasang ke Track 2 (`data-audio-group="voice"`) di `public/videos/<lesson-id>/index.html`.
2. Sesuaikan `data-start` & `data-duration` tiap scene `s01`..`sNN`, posisi whoosh/micro-SFX (Track 3–4), dan panjang crossfade BGM `bgm-at-ease.mp3` (Track 5–6) dengan auto-ducking `-16` s.d. `-18 dB` di bawah VO.
3. Sinkronkan beat animasi di tiap `compositions/sXX.html` ke detik kata kunci VO (ingat prinsip *Voice Guides, Visual Details*: gunakan VO sebagai patokan alur untuk memicu *progressive reveal* detail angka, sumber, teks pendukung, dan diagram secara seimbang tanpa membuat layar penuh sesak).
4. Jalankan `npx -y hyperframes check --strict --json` sampai 0 error, 0 warning.
5. Jika saya tulis "RENDER SEKARANG", ekspor seluruh file output final ke jalur yang terhubung ke web app:
   - Video MP4 (1920×1080, 30 fps, H.264, AAC -14 LUFS): `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/<lesson-id>.mp4`
   - Poster / Thumbnail (1920×1080, sesuai Bagian 6 brief): `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/<lesson-id>.jpg`
   - Subtitle WebVTT (sinkron VO aktual): `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/public/videos/<lesson-id>.vtt`
   Lalu tampilkan peta `<Timestamp t="m:ss" />` aktual untuk ditempel ke file MDX terkait.
```
