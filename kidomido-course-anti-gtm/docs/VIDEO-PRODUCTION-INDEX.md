# Master Video Production Playbook & Index: Kursus Anti-GTM Kidomido

Dokumen ini adalah pusat kendali untuk memproduksi **11 video inti** Kursus Anti-GTM Kidomido (dari total **21 unit**: **11 unit video inti + 10 unit panduan interaktif tanpa video**) satu per satu secara konsisten, baik memakai **HyperFrames** (HTML + CSS + GSAP `1920×1080`, 30 fps) maupun studio motion graphic (*After Effects / DaVinci / Motion*).

- **Total Video Inti:** **11 video** (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`, `l-2-2`, `l-2-3`, `l-3-1`, `l-3-2`, `l-4-1`, `l-4-2`, `l-5-1`)
- **Total Adegan (*Scenes*):** **99 scene** (dirampingkan dari 107 scene pada perombakan anti-redundansi v2)
- **Total Naskah VO:** **5.167 kata** (`39 menit 15 detik` total durasi pada ritme presenter hangat `~130–133 kata/menit`)
- **Kelengkapan per Folder (`videos/l-X-Y/`):**
  1. `PRODUCTION-BRIEF.md` (`32–53 KB` per video): Kartu produksi, Visual DNA, kontrak **Hyper-Editing / Rapid Cuts (hampir tiap kata ada visualnya)**, prinsip **Satu Konsep, Satu Rumah Utama VO** (nol redundansi antar-video), **nol disclaimer medis di dalam video**, **angka kunci diucapkan langsung di VO (`0×` frasa "di layar")**, pagar Anti-Slop on-screen & VO, panduan pelafalan, spesifikasi **HeyGen TTS (`hf-media`, engine `Orca`, suara Bahasa Indonesia `Putri - Soft & Friendly`)** & urutan terkunci (VO dulu → Storyboard → Komposisi), desain musik/SFX, *Director's Read* VO beranotasi, *Shot Sheet* scene-by-scene lengkap (`1920×1080`, hex Palette v1.1, spesifikasi SVG & grafik data yang detail secara *balanced*, kinetic word-sync, sitasi mikro di layar, transisi morfik nol *fade-slide*), guardrail akurasi medis + tabel verifikasi angka, brief thumbnail `1920×1080`, dan peta saran `<Timestamp />` MDX.
  2. `vo-script.txt`: **100% plain text bersih siap rekam / TTS** (tanpa `#`, `[`, `]`, markdown, em dash, `!`, `%`, angka mentah, atau emoji; paragraf dipisah baris kosong tepat per scene; `i-de-a-i` konsisten di seluruh 11 naskah).

---

## 1. Standar Visual DNA Global (Palette v1.1 "Teal Kalem")

| Token / Peran | Kode Hex Resmi | Pemakaian Wajib di Video |
| :--- | :--- | :--- |
| **Navy (Panggung Gelap & Teks Utama)** | `#1A2744` · `#0F1A30` | Latar panggung gelap, teks headline terang, wordmark, kontras tinggi |
| **Teal (Ketenangan, Solusi, CTA Primer)** | `#12977A` · `#0E7C64` · `#D5F1E8` | Satu-satunya warna CTA primer, panggung solusi, centang, highlight sehat |
| **Kidomido Red (Masalah Terkontrol & Aksen Brand)** | `#FF5757` · `#E5483F` · `#FFE4E0` | Sorotan masalah pengasuhan/mitos, elemen mark logo |
| **Star Yellow (Sorotan Energi & Kutipan)** | `#FCBF10` · `#FFF2C7` | Halo hangat, masa penting, dan sorotan angka |
| **Slate (Data Ilmiah & Sitasi)** | `#5B6B8F` · `#45557A` · `#E8EBF2` | Panggung blok data, diagram ilmiah, chip metadata & sumber |
| **Alert Crimson (Khusus Red Flags & IGD)** | `#D93B3B` · `#B82B2B` · `#FDECEC` | **Hanya** untuk tanda bahaya klinis/pertumbuhan, larangan bahaya, & triase IGD/Sp.A |
| **Off-White (Kanvas Terang)** | `#F6F7F4` · `#FFFFFF` | Kanvas utama terang, kartu instrumen, tabel/grafik bersih |

### Aturan Visual, Editorial, & Motion Keras (Berlaku untuk Seluruh 11 Video Inti)
1. **Resolusi & Frame Rate:** `1920×1080`, `30 fps`, *safe area* tipografi `96px` horizontal × `72px` vertikal agar terbaca nyaman di layar HP.
2. **Tipografi:** **Fredoka** (`600`–`700`, sentence-case display kinetik + `font-variant-numeric: tabular-nums` wajib untuk angka/grafik) + **Poppins** (`400`–`600`, label instrumen & sitasi mikro `24px–28px` di pojok bawah layar). File font: `public/fonts/Fredoka.woff2`.
3. **Nol Generative Image (100% Vektor SVG / Three.js / Kode Prosedural), Nol Maskot, Nol Wajah/Karakter Manusia, Nol Emoji, Nol *Left-Border Stripe*:** Dilarang memakai gambar raster hasil AI (*generative image* / PNG/JPG AI / *hero cutout* PNG / foto stok). Visual hanya boleh dibuat dari **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (deterministik & *seek-safe*), atau **Canvas 2D / CSS 3D**, dipadukan dengan ikon Lucide `stroke-width: 2px` dalam **chip lingkaran tint-100**, serta aset vektor brand siap pakai di `public/brand/` (`logo-mark.svg` + 15 `illo-*.svg`).
4. **Selang-Seling Permukaan (≥ 2 lapis per scene):** Jangan pernah menaruh dua scene berturutan dengan permukaan latar identik. Gunakan rotasi panggung gelap (`#0F1A30`/`#1A2744`) ↔ terang (`#F6F7F4`) ↔ *color-block* (`#12977A`/`#45557A`/`#D93B3B`), selalu diperkaya lapis latar (*dot-grid*, mesh glow lembut, teks/angka hantu `opacity 0.05–0.08`).
5. **Tanda Tangan Gerak (Hyper-Editing / Kinetic Editing / Fast-Paced Rapid Cuts, Zero Generic Fade-Slide):** Tipografi display Fredoka **bold super kinetik** dengan potongan cepat (`0.15s–0.28s` *snap-slam*, *whip-cut*, *match-cut*, *punch-in*, *kinetic cascade*, *slab pill* miring `-2deg` s.d. `-3deg`), drift kamera `#world` dinamis, dan **transisi morfik bermotivasi**.
6. **Densitas Visual Tingkat Kata (*Word-Level Visual Density*):** Berdasarkan word-level timestamps VO (`vo-sXX.transcript.json`), hampir setiap **`1–3 kata` (`0.3–1.2 detik`)** memicu kejadian visual nyata & super kinetik. **Dilarang layar diam > `1.2 detik` saat VO berbicara.**
7. **Sitasi Mikro Wajib di Layar (`source_on_screen`):** Setiap angka statistik, batas porsi/susu, atau rekomendasi pedoman yang muncul di layar wajib disertai sitasi kecil (`Poppins 22–28px`) di sudut bawah layar, dan nilainya **100% identik** dengan bacaan `.mdx`.
8. **Nol Disclaimer Medis di Dalam Video:** Disclaimer medis (*"edukasi, bukan pengganti dokter"*) hanya tampil secara tekstual di halaman bacaan `.mdx`, **tidak boleh diucapkan di VO maupun ditempel di layar video** (`l-0-0` s.d. `l-5-1`).
9. **Satu Konsep, Satu Rumah Utama VO & Angka Kunci Diucapkan Langsung:** Setiap video memegang wilayahnya sendiri tanpa mengulang topik video lain (misalnya batas susu & anemia eksklusif `l-2-3`; gusi kuat, Uji Penyet Dua Jari, & *gagging* vs *choking* eksklusif `l-2-1`; sDOR eksklusif `l-4-2`; daftar penuh Red Flags & batas 2 minggu ke Sp.A eksklusif `l-5-1`). Hindari frasa `"di layar"` (target `0–1×` per video; seluruh 11 VO saat ini `0×`) dan ucapkan angka kunci langsung di VO.
10. **Pagar Anti-Slop On-Screen & VO:** Nol em dash (`U+2014`); judul dan slab pill ≥ 4 kata memakai sentence case Fredoka; hindari klise AI (`berbasis`, `jendela emas`, `data emas`, `kompas`, `peluk diri sendiri`, `kabar baiknya`, `bukan sekadar`); sapaan konsisten **`Bunda dan Ayah`**; variasi pembuka & penutup antar-video tanpa membacakan ulang checklist MDX.

---

## 2. Alur Produksi Terkunci 1-per-1 (WAJIB URUT: VO Dulu → Storyboard → Komposisi)

Untuk setiap video `videos/l-X-Y/` (JANGAN melompati urutan):

1. **Tahap 1: Generate Audio VO Dulu (HeyGen TTS · `hf-media` · Engine `Orca`):**
   - **Engine Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**.
   - **Suara Wajib:** Bahasa Indonesia (`id`), **`Putri - Soft & Friendly`**.
   - **Input & Output:** Pecah `videos/l-X-Y/vo-script.txt` tepat 1 paragraf per scene (`s01`..`sNN`), lalu generate ke `public/videos/l-X-Y/assets/audio/vo-s01.mp3`..`vo-sNN.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-sNN.transcript.json`.
   - Ukur durasi aktual setiap clip VO dengan `ffprobe` untuk mengunci `data-start` & `data-duration` tiap scene di `index.html`.
2. **Tahap 2: Susun & Kunci Storyboard + Word-Level Beat Sheet:**
   - Buka `vo-s01.transcript.json`..`vo-sNN.transcript.json` dan `videos/l-X-Y/PRODUCTION-BRIEF.md`.
   - Petakan hampir setiap `1–3 kata` (`0.3–1.2 detik`) ke aksi visual kinetik.
3. **Tahap 3: Bangun Komposisi HyperFrames (`s01`..`sNN`) + Mixing Audio:**
   - Pasang **Track 2 (`voice`, `data-audio-group="voiceover"`)**, BGM `bgm-at-ease.mp3` dengan auto-ducking `-16 dB` s.d. `-18 dB`, dan SFX mikro organik (`sfx-whoosh`, `sfx-pop`, `sfx-chime`, `sfx-strike`, `sfx-tick`, `sfx-bell`).
   - Ikuti Bagian 4 (*Shot Sheet*) & Bagian 5 (*Guardrail Akurasi Medis*) pada `PRODUCTION-BRIEF.md` serta `docs/HYPERFRAMES-APP-PROMPT-KIT.md`.
4. **Tahap 4: Check Strict, Preview & Export Final ke `public/videos/`:**
   - Jalankan `npx -y hyperframes check --strict --json` (wajib 0 error, 0 warning) + inspeksi `snapshot` per scene.
   - Ekspor ke `public/videos/l-X-Y/index.html`, `l-X-Y.mp4`, `l-X-Y.vtt`, dan `l-X-Y.jpg`.

---

## 3. Glosarium Pelafalan Global (Referensi Talent / TTS)

| Istilah | Pelafalan / Panduan Lisan | Muncul di Video |
| :--- | :--- | :--- |
| **IDAI** | "i-de-a-i" (atau "Ikatan Dokter Anak Indonesia" pada penyebutan pertama) | Hampir semua video |
| **WHO / AAP / AAPD / ESPGHAN** | "WHO", "AAP", "AAPD", "ESPGHAN" | M1–M5 |
| **Food Neophobia** | "fud ni-o-fo-bi-a" | `1.1` |
| **Mindless Eating** | "maind-les i-ting" | `1.2` |
| **Weight Faltering / Growth Faltering** | "weit fol-te-ring" / "grot fol-te-ring" | `5.1` |
| **Pocketing / Messy Play** | "po-ke-ting", "me-si plei" | `1.1`, `2.1` |
| **Benzocaine / Lidocaine** | "ben-zo-kain", "li-do-kain" | `2.1` |
| **Grazing / Early Satiety** | "grei-zing", "er-li se-tai-e-ti" | `1.2`, `2.3` |
| **sDOR (Ellyn Satter)** | "es-de-o-er" / "e-lin se-ter" | `4.2` |
| **Extinction Burst** | "eks-ting-syen berst" | `4.2` |
| **NICE NG75** | "nais en-ge tujuh puluh lima" | `5.1` |

---

## 4. Indeks 11 Video Inti Produksi (Revisi v2 Anti-Redundansi)

| ID | Folder | Judul Lesson | Scene | Kata VO | Est. Durasi | Brief (`KB`) | Berkas Siap Pakai |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **0.0** | `l-0-0` | Trailer & Cara Belajar | 8 | 370 | `2:51` | `34.2 KB` | `videos/l-0-0/PRODUCTION-BRIEF.md` · `videos/l-0-0/vo-script.txt` |
| **1.1** | `l-1-1` | Apa itu GTM? Normal vs Bermasalah | 8 | 438 | `3:22` | `34.5 KB` | `videos/l-1-1/PRODUCTION-BRIEF.md` · `videos/l-1-1/vo-script.txt` |
| **1.2** | `l-1-2` | Tiga Jebakan Pengasuhan | 8 | 392 | `3:02` | `32.4 KB` | `videos/l-1-2/PRODUCTION-BRIEF.md` · `videos/l-1-2/vo-script.txt` |
| **2.1** | `l-2-1` | Rasa, Tekstur, Oromotor & Tumbuh Gigi | 9 | 480 | `3:41` | `34.1 KB` | `videos/l-2-1/PRODUCTION-BRIEF.md` · `videos/l-2-1/vo-script.txt` |
| **2.2** | `l-2-2` | Suasana Meja Makan, Screen Time & Pola Pengasuh | 10 | 529 | `4:03` | `34.7 KB` | `videos/l-2-2/PRODUCTION-BRIEF.md` · `videos/l-2-2/vo-script.txt` |
| **2.3** | `l-2-3` | Sinyal Lapar, Batas Susu & Pilih-Pilih Makan | 10 | 523 | `3:58` | `35.6 KB` | `videos/l-2-3/PRODUCTION-BRIEF.md` · `videos/l-2-3/vo-script.txt` |
| **3.1** | `l-3-1` | Empat Pilar MPASI WHO & IDAI | 9 | 453 | `3:24` | `46.1 KB` | `videos/l-3-1/PRODUCTION-BRIEF.md` · `videos/l-3-1/vo-script.txt` |
| **3.2** | `l-3-2` | Tangga Tekstur, Frekuensi & Porsi per Usia | 9 | 483 | `3:40` | `43.8 KB` | `videos/l-3-2/PRODUCTION-BRIEF.md` · `videos/l-3-2/vo-script.txt` |
| **4.1** | `l-4-1` | Tiga Pilar Feeding Rules & Ergonomi Duduk | 9 | 476 | `3:35` | `42.6 KB` | `videos/l-4-1/PRODUCTION-BRIEF.md` · `videos/l-4-1/vo-script.txt` |
| **4.2** | `l-4-2` | Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak | 9 | 474 | `3:32` | `43.0 KB` | `videos/l-4-2/PRODUCTION-BRIEF.md` · `videos/l-4-2/vo-script.txt` |
| **5.1** | `l-5-1` | Red Flags Pertumbuhan & Klinis | 10 | 549 | `4:07` | `52.6 KB` | `videos/l-5-1/PRODUCTION-BRIEF.md` · `videos/l-5-1/vo-script.txt` |
| **TOTAL** | **11 folder inti** | **11 Video Inti Kursus Anti-GTM** | **99** | **5.167** | **39:15** | **~434 KB** | **22 berkas inti terverifikasi (0 disclaimer · 0 "di layar" · 0 redundansi)** |

### Unit Panduan Interaktif (Tanpa Video di Versi Rilis)
Sepuluh unit berikut berformat **Panduan Interaktif & Alat Praktik** langsung di platform web (tanpa kotak video dan tanpa folder brief di `videos/`):
- **`1.3`** Kenapa GTM Perlu Ditangani Serius
- **`2.4`** Kondisi Kesehatan yang Sering Menyamar Jadi GTM
- **`3.3`** Kepadatan Energi & Komposisi Menu
- **`3.4`** Pengenalan Alergen Dini
- **`4.3`** Food Journaling & Skala BAB mBSFS-C
- **`4.4`** Food Chaining & Paparan Berulang
- **`4.5`** Latihan Oromotor & Kebersihan Gigi-Mulut
- **`5.2`** Evaluasi Gigi & Rongga Mulut (Dental Home)
- **`5.3`** Memilih Tenaga Kesehatan & Bekal Konsultasi
- **`6.0`** Rencana Aksi 14 Hari, Post-Test & Sertifikat

---

## 5. Hasil Audit Otomatis Lintas 22 Berkas Video Inti (Revisi v2 · 2026-12-21)

- **Kelengkapan & Parity:** `11/11` `PRODUCTION-BRIEF.md` dan `11/11` `vo-script.txt` sinkron **99/99 scene (100% karakter-demi-karakter)** antara `Director's Read` dan `vo-script.txt`, serta sinkron durasi di `lib/curriculum.ts`, frontmatter 11 MDX, dan `docs/SALES-SYLLABUS.md`.
- **Nol Disclaimer Medis & Nol Redundansi:** `0` disclaimer medis di VO maupun on-screen (seluruh 11 video), `0` frasa `"di layar"`, `0` kalimat rekap `"Seperti di Lesson..."`, dan setiap konsep inti terkunci di 1 rumah utama.
- **Kebersihan TTS & Anti-Slop (`vo-script.txt`):** `0` em dash, `0` karakter markdown (`#`, `[`, `]`, `*`, `_`, backtick, `<`, `>`, `%`, `!`), `0` angka mentah, `0` emoji, `0` akronim `IDAI` mentah (semua `i-de-a-i`), `0` `Bunda/Ayah`, `0` `KidoMido`, `0` `"detektif"`.
- **Urutan Produksi yang Disarankan:** `l-0-0` → `l-1-1` → `l-1-2` → `l-2-1` s.d. `l-2-3` → `l-3-1` & `l-3-2` → `l-4-1` & `l-4-2` → `l-5-1`.
