# Inventaris Lisensi Aset & Atribusi — KidoMido Course Anti-GTM

Dokumen ini mencatat seluruh aset visual, font, audio, dan adaptasi ilustrasi instrumen klinis yang digunakan dalam platform web maupun proyek video HyperFrames KidoMido Course Anti-GTM.

---

## 1. Aset Brand & Ilustrasi SVG KidoMido

| Aset | Lokasi | Sumber / Pembuat | Lisensi / Status |
| :--- | :--- | :--- | :--- |
| `logo-mark.svg` | `public/brand/logo-mark.svg` | KidoMido (`KidoMido Intro`) | Hak milik brand KidoMido (internal proyek) |
| `illo-*.svg` (15 spot illustrations: abacus, backpack, blocks, bowl, cloud, community, heart, journal, moon, potty, puzzle, speech, sprout, star, video) | `public/brand/illo-*.svg` | Kidomido Master Design System (`/Users/temamumtaza/Documents/Kidomido Design System/assets/illustrations/`) | Hak milik brand Kidomido (internal proyek) |
| Seluruh diagram SVG lesson & komponen UI | `app/components/course/` & `videos/l-*/compositions/` | Dibuat orisinal oleh tim produksi KidoMido | Orisinal proyek (bebas hak cipta pihak ketiga) |

## 2. Tipografi (Font)

| Font | Lokasi / Sumber | Lisensi |
| :--- | :--- | :--- |
| **Fredoka** (variable `300–700`) | `public/fonts/Fredoka.woff2` (disalin dari `KidoMido Intro/assets/fonts/`) | SIL Open Font License 1.1 (OFL-1.1) |
| **Poppins** (`400, 500, 600, 700`) | Google Fonts (`next/font/google`) | SIL Open Font License 1.1 (OFL-1.1) |

## 3. Ikon UI

| Paket | Sumber | Lisensi |
| :--- | :--- | :--- |
| `lucide-react` | Lucide Contributors | ISC License |

## 4. Aset Audio Video (dari `KidoMido Intro` untuk Lesson 0 & Template Modul 1–5)

| Aset | Lokasi | Sumber | Catatan Lisensi |
| :--- | :--- | :--- | :--- |
| `Hazelwood - At Ease.mp3` | `videos/l-0-0/assets/` | Musik latar proyek referensi `KidoMido Intro` | Free-to-use / royalty-free BGM (verifikasi atribusi creator bila dipublikasikan komersial ke YouTube/platform terbuka) |
| `Building-Dreams-by-Aylex--Free-To-Use.mp3` | `videos/l-0-0/assets/` | Aylex (Free To Use Music) | Free To Use dengan atribusi *"Music track: Building Dreams by Aylex"* |
| `sfx-whoosh.mp3`, `sfx-pop.mp3` | `videos/l-0-0/assets/audio/` | Aset SFX proyek referensi `KidoMido Intro` | Royalty-free SFX proyek |
| `voiceover.mp3` (l-0-0 & lesson baru) | `videos/l-*/assets/audio/` | Dihasilkan via Gemini TTS (OpenRouter) dari naskah orisinal KidoMido | Konten audio orisinal produksi KidoMido |

## 5. Ilustrasi Ulang Instrumen & Kerangka Klinis (Atribusi Akademik)

Seluruh instrumen klinis di bawah ini **TIDAK disalin mentah** dari publikasi aslinya; seluruh visual digambar ulang sebagai flat-vector SVG orisinal KidoMido dengan atribusi eksplisit di UI:

| Instrumen | Komponen | Atribusi Resmi |
| :--- | :--- | :--- |
| **Modified Bristol Stool Form Scale for Children (mBSFS-C)** | `StoolScale.tsx` | Adaptasi ilustrasi edukatif berdasarkan Lane MM, Czyzewski DI, Chumpitazi BP, Shulman RJ. *J Pediatr.* 2011;159(3):437–441.e1. |
| **Kurva Pertumbuhan BB/U WHO (Demo Edukatif)** | `GrowthCurveDemo.tsx` | Ilustrasi edukatif pola kurva (bukan grafik diagnostik pengganti Buku KIA/WHO Anthro). Mengacu pada WHO Child Growth Standards. |
| **Satter Division of Responsibility in Feeding (sDOR)** | Konten & Diagram Modul 4 | Mengacu pada konsep resmi Ellyn Satter Institute (*Division of Responsibility in Feeding*). |
| **Kerangka Picky Eater vs Problem Feeder** | `SelfAssessment.tsx` | Rangkuman edukatif non-diagnostik mengacu pada konsep SOS Approach to Feeding (Dr. Kay Toomey). |
| **Kerangka 4 Domain Pediatric Feeding Disorder (PFD)** | Diagram Modul 2 & 5 | Mengacu pada definisi konsensus Goday PS et al. *J Pediatr Gastroenterol Nutr.* 2019;68(1):124–129. |
