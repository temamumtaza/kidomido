# ADR-001: Arsitektur Stack Platform Course Anti-GTM KidoMido

- **Status:** Diterima (Fase 0 — Fondasi)
- **Tanggal:** 2026-12-08
- **Keputusan oleh:** Lead Agent (Tim Produksi KidoMido Course)

## 1. Konteks

Platform course **KidoMido Anti-GTM** membutuhkan:
1. Halaman **lesson** yang menggabungkan **video HTML generatif HyperFrames** (dengan fallback MP4, seek dari teks bacaan via `<Timestamp>`, sticky mini-player saat scroll, kecepatan putar, subtitle `.vtt`, dan layar penuh) di bagian atas, serta **bacaan MDX interaktif** di bagian bawah.
2. **21+ komponen interaktif** yang berjalan di sisi klien (kuis dengan skor tersimpan, kalkulator gizi/susu, Food Journal dengan ekspor CSV/cetak, penyusun jadwal makan, matriks 11 pemicu non-medis, Red Flag Checker, skala BAB mBSFS-C, demo kurva pertumbuhan WHO, studi kasus bercabang, dsb.).
3. Penyimpanan progres belajar, catatan pribadi, hasil kuis, dan jurnal makan di `localStorage` untuk versi awal, dengan abstraksi state yang siap dipindahkan ke backend/autentikasi di masa depan.
4. Performa cepat, *mobile-first* (mayoritas orang tua mengakses dari ponsel), SEO baik untuk landing/sales page (`/`), serta aksesibilitas **WCAG AA (Lighthouse a11y ≥ 90)**.
5. Struktur folder proyek tunggal sesuai spesifikasi (`app/`, `content/`, `docs/`, `research/`, `videos/`, `public/`, `qa/`).

## 2. Pilihan Stack

| Lapis | Teknologi | Alasan |
| :--- | :--- | :--- |
| **Framework Web** | **Next.js (App Router) + React 19 + TypeScript** | Mendukung SSG/SSR untuk landing page & halaman lesson yang cepat, struktur folder `app/` cocok persis dengan struktur target, dan ekosistem komponen interaktif React sangat matang untuk 21+ widget course yang stateful. |
| **Styling** | **Tailwind CSS v4** + CSS custom properties brand KidoMido | Mobile-first cepat, konsisten dengan palet warna & token kontras WCAG AA KidoMido, mendukung `@media print` untuk ekspor cetak worksheet & sertifikat. |
| **Engine Konten MDX** | **`@mdx-js/mdx` + `remark-gfm` + `gray-matter`** | Kompilasi MDX langsung di Server Component tanpa konflik peer-dependency React 19, mendukung tabel GFM, ekstraksi otomatis Heading untuk Table of Contents (TOC), validasi frontmatter ketat, dan dapat diuji lewat skrip QA CLI. |
| **Ikon** | **`lucide-react`** + SVG flat-vector kustom KidoMido | Ringan, tree-shakeable, tajam di layar retina, konsisten dengan gaya garis bersih KidoMido tanpa maskot. |
| **Player Video** | **Custom Dual-Mode `VideoPlayer`** (HyperFrames HTML Runtime iframe + HTML5 `<video>` MP4 fallback + WebVTT parser) | Memutar komposisi HyperFrames 1920×1080 secara generatif dan responsif dengan sinkronisasi GSAP timeline & multi-track audio, mendukung lompat detik dari `<Timestamp t="m:ss" />`, sticky mini-player, dan otomatis jatuh ke MP4 bila diperlukan. |
| **Persistensi Klien** | **`localStorage` via `lib/storage.ts`** (adapter interface) | Nol friksi (tanpa login di versi ini) namun seluruh operasi baca/tulis dibungkus interface `CourseStorageAdapter` agar kelak mudah diganti ke Supabase/Postgres + Auth tanpa mengubah UI. |
| **Worksheet PDF** | Halaman/template cetak ramah PDF (`@media print`) + skrip generator PDF statis ke `public/downloads/` | Menghasilkan file PDF bermerek KidoMido yang siap unduh sekaligus memungkinkan cetak langsung dari Food Journal dan Jadwal Makan yang sudah diisi pengguna. |

## 3. Alternatif yang Dipertimbangkan

- **Astro + MDX + React Islands:** Sangat ringan untuk konten statis, tetapi karena hampir setiap lesson memiliki 2–5 komponen interaktif yang saling berbagi state (`VideoPlayer` ↔ `<Timestamp>`, `<Quiz>` ↔ progres modul ↔ `/sertifikat`, `<Cite>` ↔ daftar pustaka lesson, catatan pribadi), Next.js App Router dengan shared React Context (`CourseProvider`, `LessonPlayerContext`) jauh lebih rapi dan minim boilerplate *island hydration*.
- **`next-mdx-remote` v5:** Sering mengalami friksi kompatibilitas dengan React 19 / Next.js terbaru. Menggunakan `@mdx-js/mdx` langsung lebih transparan, stabil, dan mudah diaudit.

## 4. Konsekuensi & Mitigasi

- **Ukuran bundle klien:** Komponen interaktif berat (seperti `FoodJournal`, `GrowthCurveDemo`, `ScheduleBuilder`) dipisahkan sebagai Client Component modular agar halaman statis tetap ramping.
- **Ketersediaan Font Offline/Build:** Font `Fredoka.woff2` disalin langsung ke `public/fonts/` dari aset resmi `KidoMido Intro`, sedangkan `Poppins` dimuat lewat `next/font/google` dengan fallback lokal bersih agar tampilan tipografi tidak pernah rusak.
- **Sinkronisasi Video HTML Generatif:** Embed player HyperFrames dijalankan di halaman khusus `/hf-player` yang memuat `index.html`, `compositions/*.html`, GSAP, dan audio track secara deterministik, dikontrol via `postMessage` dari `VideoPlayer`.
