# Master Video Production Playbook & Index: Kursus Anti-GTM Kidomido

Dokumen ini adalah pusat kendali untuk memproduksi **11 video inti** Kursus Anti-GTM Kidomido (dari total **21 unit**: **11 unit video inti + 10 unit panduan interaktif tanpa video**) satu per satu secara konsisten, baik memakai **HyperFrames** (HTML + CSS + GSAP `1920×1080`, 30 fps) maupun studio motion graphic (*After Effects / DaVinci / Motion*).

- **Total Video Inti:** **11 video** (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`, `l-2-2`, `l-2-3`, `l-3-1`, `l-3-2`, `l-4-1`, `l-4-2`, `l-5-1`)
- **Total Adegan (*Scenes*):** **107 scene**
- **Total Naskah VO:** **5.658 kata** (`43 menit 08 detik` / `~0,72 jam` total durasi pada ritme presenter hangat `~130–132 kata/menit`)
- **Kelengkapan per Folder (`videos/l-X-Y/`):**
  1. `PRODUCTION-BRIEF.md` (`43–69 KB` per video): Kartu produksi, Visual DNA, kontrak **Hyper-Editing / Rapid Cuts (hampir tiap kata ada visualnya)**, prinsip **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*)**, pagar Anti-Slop on-screen & VO, panduan pelafalan, spesifikasi **HeyGen TTS (`hf-media`, engine `Orca`, suara Bahasa Indonesia `Putri – Soft & Friendly`)** & urutan terkunci (VO dulu → Storyboard → Komposisi), desain musik/SFX, *Director's Read* VO beranotasi, *Shot Sheet* scene-by-scene lengkap (`1920×1080`, hex Palette v1.1, spesifikasi SVG & grafik data yang lebih detail secara *balanced*, kinetic word-sync, sitasi mikro di layar, transisi morfik nol *fade-slide*), guardrail akurasi medis + tabel verifikasi angka, brief thumbnail `1920×1080`, dan peta saran `<Timestamp />` MDX.
  2. `vo-script.txt`: **100% plain text bersih siap rekam / TTS** (tanpa `#`, `[`, `]`, markdown, em dash, atau emoji; paragraf dipisah baris kosong tepat per scene; angka & satuan ditulis ramah telinga; `i-de-a-i` konsisten di seluruh 11 naskah).

---

## 1. Standar Visual DNA Global (Palette v1.1 "Teal Kalem")

| Token / Peran | Kode Hex Resmi | Pemakaian Wajib di Video |
| :--- | :--- | :--- |
| **Navy (Panggung Gelap & Teks Utama)** | `#1A2744` · `#0F1A30` | Latar panggung gelap, teks headline terang, wordmark, kontras tinggi |
| **Teal (Ketenangan, Solusi, CTA Primer)** | `#12977A` · `#0E7C64` · `#D5F1E8` | Satu-satunya warna CTA primer, panggung solusi, centang, highlight sehat |
| **Kidomido Red (Masalah Terkontrol & Aksen Brand)** | `#FF5757` · `#E5483F` · `#FFE4E0` | Sorotan masalah pengasuhan/mitos, elemen mark logo |
| **Star Yellow (Sorotan Energi & Kutipan)** | `#FCBF10` · `#FFF2C7` | Halo hangat, masa penting dan sorotan angka |
| **Slate (Data Ilmiah & Sitasi)** | `#5B6B8F` · `#45557A` · `#E8EBF2` | Panggung blok data, diagram ilmiah, chip metadata & sumber |
| **Alert Crimson (Khusus Red Flags & IGD)** | `#D93B3B` · `#B82B2B` · `#FDECEC` | **Hanya** untuk tanda bahaya klinis/pertumbuhan, larangan bahaya, & Kapan ke Dokter |
| **Off-White (Kanvas Terang)** | `#F6F7F4` · `#FFFFFF` | Kanvas utama terang, kartu instrumen, tabel/grafik bersih |

### Aturan Visual & Motion Keras (Berlaku untuk Seluruh 11 Video Inti)
1. **Resolusi & Frame Rate:** `1920×1080`, `30 fps`, *safe area* tipografi `96px` horizontal × `72px` vertikal agar terbaca nyaman di layar HP (mayoritas orang tua menonton dari HP).
2. **Tipografi:** **Fredoka** (`600`–`700`, sentence-case display kinetik + `font-variant-numeric: tabular-nums` wajib untuk angka/grafik) + **Poppins** (`400`–`600`, label instrumen & sitasi mikro `24px–28px` di pojok bawah layar). File font: `public/fonts/Fredoka.woff2`.
3. **Nol Generative Image (100% Vektor SVG / Three.js / Kode Prosedural), Nol Maskot, Nol Wajah/Karakter Manusia, Nol Emoji, Nol *Left-Border Stripe*:** Dilarang memakai gambar raster hasil AI (*generative image* / PNG/JPG AI / *hero cutout* PNG / foto stok). Visual hanya boleh dibuat dari **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (deterministik & *seek-safe*), atau **Canvas 2D / CSS 3D**, dipadukan dengan ikon Lucide `stroke-width: 2px` dalam **chip lingkaran tint-100**, serta aset vektor brand siap pakai di `public/brand/` (`logo-mark.svg` + 15 `illo-*.svg`).
4. **Selang-Seling Permukaan (≥ 2 lapis per scene):** Jangan pernah menaruh dua scene berturutan dengan permukaan latar identik. Gunakan rotasi panggung gelap (`#0F1A30`/`#1A2744`) ↔ terang (`#F6F7F4`) ↔ *color-block* (`#12977A`/`#45557A`/`#D93B3B`), selalu diperkaya lapis latar (*dot-grid*, mesh glow lembut, teks/angka hantu `opacity 0.05–0.08`).
5. **Tanda Tangan Gerak (Hyper-Editing / Kinetic Editing / Fast-Paced Rapid Cuts, Zero Generic Fade-Slide):** Tipografi display Fredoka **bold super kinetik** dengan potongan cepat (`0.15s–0.28s` *snap-slam*, *whip-cut*, *match-cut*, *punch-in*, *kinetic cascade*, *slab pill* miring `-2deg` s.d. `-3deg`), drift kamera `#world` dinamis, dan **transisi morfik bermotivasi** (iris wipe, split, zoom-dive, card flip 3D, morph batang ke kurva, ribbon pan, curtain rise). Dilarang animasi lambat/mengambang.
6. **Densitas Visual Tingkat Kata (*Word-Level Visual Density*: Hampir Tiap Kata Ada Visualnya):** Berdasarkan word-level timestamps VO (`vo-sXX.transcript.json`), hampir setiap **`1–3 kata` (`0.3–1.2 detik`)** wajib memicu kejadian visual nyata & super kinetik (teks kinetik berganti/menghentak, ilustrasi/ikon SVG muncul atau bereaksi, angka/gauge melompat, *cut-in* callout, highlight sweep, atau perubahan sudut kamera). **Dilarang layar diam > `1.2 detik` saat VO berbicara.**
7. **Sitasi Mikro Wajib di Layar (`source_on_screen`):** Setiap angka statistik, batas porsi/susu, atau rekomendasi pedoman yang muncul di layar wajib disertai sitasi kecil (`Poppins 22–28px`) di sudut bawah layar pada momen angka itu tampil, dan nilainya harus **100% identik** dengan bacaan `.mdx` dan `research/modul-0X-evidence.md`.
8. **Prinsip Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** Perlakukan **VO hanya sebagai patokan alur & pemandu cerita yang natural** (selayaknya presenter hangat berbicara mengalir, tanpa membacakan setiap angka, tahun studi, atau daftar teknis secara kaku). Sebaliknya, **isi visual di layar boleh dan dianjurkan lebih detail dari ucapan VO secara seimbang (*balanced*)**, menampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, serta diagram mendalam melalui *rapid progressive reveal / spotlight / scrubber* dengan ruang bernapas lega (`25–35%` whitespace), tetap 0 overlap dan anti-PPT/anti-website.
9. **Pagar Anti-Slop On-Screen & VO:** Nol em dash (`U+2014`) pada seluruh teks layar, kartu, sitasi mikro, disclaimer, subtitle `.vtt`, dan naskah VO; judul serta slab pill memakai sentence case Fredoka (ALL-CAPS hanya untuk akronim atau tag mikro maksimal 3 kata); hindari frasa klise AI (`berbasis`, `jendela emas`, `data emas`, `standar emas`, `Bukan sekadar X, melainkan Y`); sapaan konsisten **`Bunda dan Ayah`**.
10. **Nol Reuse Mentah `Kidomido Intro`:** Proyek `Kidomido Intro` hanya menjadi acuan teknis/rasa gerak, bukan dipakai mentah (dan klaim `>60%` nasional tidak boleh digunakan di mana pun).

---

## 2. Alur Produksi Terkunci 1-per-1 (WAJIB URUT: VO Dulu → Storyboard → Komposisi)

Untuk setiap video `videos/l-X-Y/` (JANGAN melompati urutan!):

1. **Tahap 1: Generate Audio VO Dulu (HeyGen TTS · `hf-media` · Engine `Orca`):**
   - **Engine Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**.
   - **Suara Wajib:** Bahasa Indonesia (`id`), **`Putri – Soft & Friendly`** (konsisten di seluruh 11 video agar identitas suara Kidomido seragam).
   - **Input & Output:** Pecah `videos/l-X-Y/vo-script.txt` tepat 1 paragraf per scene (`s01`..`sNN`), lalu generate ke `public/videos/l-X-Y/assets/audio/vo-s01.mp3`..`vo-sNN.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-sNN.transcript.json`.
   - Ukur durasi aktual setiap clip VO dengan `ffprobe` untuk mengunci `data-start` & `data-duration` tiap scene di `index.html` (durasi VO aktual + jeda napas/transisi `0.3s–0.6s`).
   - *(Opsional hanya jika memakai voice talent manusia: berikan Bagian 3 Director's Read + `vo-script.txt`, lalu hasilkan `vo-sXX.transcript.json` lewat `npx hyperframes transcribe`.)*
2. **Tahap 2: Susun & Kunci Storyboard + Word-Level Beat Sheet:**
   - Buka `vo-s01.transcript.json`..`vo-sNN.transcript.json` (detik aktual tiap kata) dan `videos/l-X-Y/PRODUCTION-BRIEF.md`.
   - Susun `storyboard.md` / beat-sheet di dalam folder proyek (`public/videos/l-X-Y/`) yang memetakan **hampir setiap kata / mikro-frasa (`1–3 kata`, tiap `0.3–1.2 detik`)** ke aksi visual super kinetik: *kinetic word-slam*, pop ilustrasi SVG kustom, *rapid cut-in* detail/sumber/diagram (*Voice Guides, Visual Details*), *snap-zoom*, *whip-cut*, dan pemicu SFX mikro.
3. **Tahap 3: Bangun Komposisi HyperFrames (`s01`..`sNN`) + Mixing Audio:**
   - Pasang **Track 2 (`voice`, `data-audio-group="voiceover"`)** berisi `vo-s01.mp3`..`vo-sNN.mp3` langsung sejak awal.
   - **Desain Musik Bed & Ducking:** BGM lembut-hangat (`bgm-at-ease.mp3`, `88–104 BPM`; melandai di segmen *Alert Crimson*) dengan `voiceover carve` / auto-ducking `-16 dB` hingga `-18 dB` di bawah `voiceover`; *swell* halus di transisi antar-babak (`0.4s–0.8s`).
   - **SFX Mikro Rapat (Hyper-Editing):** Sinkronkan bunyi organik halus (`sfx-whoosh.mp3`, `sfx-pop.mp3`, `sfx-chime.mp3`, `sfx-strike.mp3`, `sfx-tick.mp3`, `sfx-bell.mp3`) pada tiap *rapid cut*, hentakan teks kunci, dan reveal instrumen, tetap bersih tanpa kartun keras.
   - Ikuti **Bagian 4 (Shot Sheet)** + **Bagian 5 (Guardrail Akurasi Medis & DO NOT SAY/SHOW)** di `PRODUCTION-BRIEF.md`, serta pastikan **10 Hukum Produksi** di `docs/HYPERFRAMES-APP-PROMPT-KIT.md` terpenuhi 100%.
4. **Tahap 4: Check Strict, Preview & Export Final ke `public/videos/`:**
   - Jalankan `npx -y hyperframes check --strict --json` (wajib 0 error, 0 warning) + inspeksi `snapshot` 3–4 titik per scene.
   - Setelah preview disetujui, ekspor ke jalur web app:
     - HTML generatif HyperFrames: `public/videos/l-X-Y/index.html`
     - Video MP4 (`H.264`, `1920×1080`, `30 fps`, AAC stereo `-14 LUFS`): `public/videos/l-X-Y.mp4`
     - Subtitle WebVTT (diturunkan dari `vo-sXX.transcript.json` aktual): `public/videos/l-X-Y.vtt`
     - Thumbnail / Poster (`1920×1080`, ikuti Bagian 6 brief): `public/videos/l-X-Y.jpg`
   - Kalibrasi peta `<Timestamp t="m:ss" />` ke detik aktual VO lalu tempelkan pada file `content/modul-0X/*.mdx` terkait.

---

## 3. Glosarium Pelafalan Global (Referensi Talent / TTS)

| Istilah | Pelafalan / Panduan Lisan | Muncul di Video |
| :--- | :--- | :--- |
| **IDAI** | "i-de-a-i" (atau "Ikatan Dokter Anak Indonesia" pada penyebutan pertama) | Hampir semua video |
| **WHO / AAP / AAPD / ESPGHAN / NASPGHAN / NIAID / IAUI** | "we-ha-o", "a-a-pe", "a-a-pe-de", "es-pe-gan", "nas-pe-gan", "ni-aid", "i-a-u-i" | M1–M5 |
| **Food Neophobia** | "fud ni-o-fo-bi-a" | `1.1`, `4.4` |
| **Mindless Eating** | "maind-les i-ting" | `2.2` |
| **Weight Faltering / Growth Faltering** | "weit fol-te-ring" / "grot fol-te-ring" | `5.1` |
| **Pocketing / Messy Play** | "po-ke-ting", "me-si plei" | `1.1`, `2.1` |
| **Benzocaine / Methemoglobinemia** | "ben-zo-kain", "met-he-mo-glo-bi-ne-mi-a" | `2.1` |
| **Grazing / Self-Regulation** | "grei-zing", "self-re-gyu-lei-syen" | `2.3`, `4.1` |
| **PFD (Pediatric Feeding Disorder)** | "pe-ef-de" | `2.3` |
| **Lumpy Solids / ALSPAC** | "lam-pi so-lids", "al-spak" | `2.1`, `3.2` |
| **sDOR (Ellyn Satter)** | "es-de-o-er" / "e-lin se-ter" | `2.2`, `4.2` |
| **ECC / Dental Home / Fluoride 1.000 ppm** | "i-si-si", "den-tal hom", "flu-o-raid seribu pe-pe-em" | `2.1` |
| **Disfagia / NICE NG75** | "dis-fa-gi-a", "nais en-ge tujuh lima" | `5.1` |

---

## 4. Indeks 11 Video Inti Produksi

| ID | Folder | Judul Lesson | Scene | Kata VO | Est. Durasi (`~131 WPM`) | Brief (`KB`) | Berkas Siap Pakai |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **0.0** | `l-0-0` | Trailer & Cara Belajar | 9 | 399 | `3:03` | `49.6 KB` | `videos/l-0-0/PRODUCTION-BRIEF.md` · `videos/l-0-0/vo-script.txt` |
| **1.1** | `l-1-1` | Apa itu GTM? Normal vs Bermasalah | 9 | 471 | `3:35` | `49.2 KB` | `videos/l-1-1/PRODUCTION-BRIEF.md` · `videos/l-1-1/vo-script.txt` |
| **1.2** | `l-1-2` | Tiga Jebakan Pengasuhan | 8 | 438 | `3:19` | `43.3 KB` | `videos/l-1-2/PRODUCTION-BRIEF.md` · `videos/l-1-2/vo-script.txt` |
| **2.1** | `l-2-1` | Rasa, Tekstur, Oromotor & Tumbuh Gigi | 10 | 564 | `4:17` | `62.8 KB` | `videos/l-2-1/PRODUCTION-BRIEF.md` · `videos/l-2-1/vo-script.txt` |
| **2.2** | `l-2-2` | Suasana Meja Makan, Screen Time & Pola Pengasuh | 10 | 604 | `4:36` | `68.9 KB` | `videos/l-2-2/PRODUCTION-BRIEF.md` · `videos/l-2-2/vo-script.txt` |
| **2.3** | `l-2-3` | Sinyal Lapar, Batas Susu & Pilih-Pilih Makan | 10 | 587 | `4:30` | `64.1 KB` | `videos/l-2-3/PRODUCTION-BRIEF.md` · `videos/l-2-3/vo-script.txt` |
| **3.1** | `l-3-1` | Empat Pilar MPASI WHO & IDAI | 10 | 510 | `3:53` | `53.0 KB` | `videos/l-3-1/PRODUCTION-BRIEF.md` · `videos/l-3-1/vo-script.txt` |
| **3.2** | `l-3-2` | Tangga Tekstur, Frekuensi & Porsi per Usia | 10 | 513 | `3:54` | `52.5 KB` | `videos/l-3-2/PRODUCTION-BRIEF.md` · `videos/l-3-2/vo-script.txt` |
| **4.1** | `l-4-1` | Tiga Pilar Feeding Rules & Ergonomi Duduk | 10 | 502 | `3:49` | `51.7 KB` | `videos/l-4-1/PRODUCTION-BRIEF.md` · `videos/l-4-1/vo-script.txt` |
| **4.2** | `l-4-2` | Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak | 11 | 532 | `4:05` | `56.7 KB` | `videos/l-4-2/PRODUCTION-BRIEF.md` · `videos/l-4-2/vo-script.txt` |
| **5.1** | `l-5-1` | Red Flags Pertumbuhan & Klinis | 10 | 538 | `4:07` | `66.0 KB` | `videos/l-5-1/PRODUCTION-BRIEF.md` · `videos/l-5-1/vo-script.txt` |
| **TOTAL** | **11 folder inti** | **11 Video Inti Kursus Anti-GTM** | **107** | **5.658** | **43:08 (~0,72 jam)** | **~0,62 MB** | **22 berkas inti terverifikasi (10 Hukum · Hyper-Editing · HeyGen Orca `Putri` · 0 overlap)** |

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

## 5. Hasil Audit Otomatis Lintas 22 Berkas Video Inti (2026-12-16)

- **Kelengkapan:** `11/11` `PRODUCTION-BRIEF.md` (`43,3–68,9 KB` per video) dan `11/11` `vo-script.txt` tersedia & non-kosong; **100% menerapkan 10 Hukum Produksi (Hyper-Editing / Rapid Cuts, hampir tiap kata ada visualnya, *Voice Guides × Visual Details*, pagar Anti-Slop on-screen & VO, dan urutan terkunci VO HeyGen `hf-media` Orca `Putri – Soft & Friendly` dulu → Storyboard → Komposisi)**, **100% sinkron verbatim `Director's Read` ↔ `vo-script.txt`**, serta **100% sinkron durasi `lib/curriculum.ts` === MDX === Brief**.
- **Kebersihan TTS (`vo-script.txt`):** `0` karakter markdown (`#`, `[`, `]`, `*`, `_`, backtick, `<`, `>`, `%`), `0` emoji, `0` akronim `IDAI` mentah (semua dieja `i-de-a-i`), pemisahan paragraf tepat `107` adegan, satuan diucapkan ramah telinga, konsisten menyapa **`Bunda dan Ayah`** (`0` `Bun/Ayah`, `0` `"detektif"`).
- **Akurasi Medis & Etika:** `0` klaim nasional `60,3%` / `41,9%` di VO, `0` sitasi keliru `PMC7272047` (Ghrayeb dewasa), `0` merek produk komersial, `0` maskot/wajah manusia/emoji, dan seluruh 11 brief dilengkapi `source_on_screen`, tabel verifikasi angka, `DO NOT SAY/SHOW`, spesifikasi **HeyGen TTS (`hf-media`, engine `Orca`, suara Bahasa Indonesia `Putri – Soft & Friendly`)**, kontrak **Hyper-Editing / Fast-Paced Rapid Cuts (hampir tiap kata ada visualnya)**, urutan terkunci **VO dulu → Storyboard → Komposisi**, brief thumbnail `1920×1080`, serta peta estimasi `<Timestamp />`.
- **Urutan Produksi yang Disarankan:** **`l-1-1` (Preview Gratis)** → **`l-0-0` (Trailer)** → **`l-1-2`** → **`l-2-1` s.d. `l-2-3`** → **`l-3-1` & `l-3-2`** → **`l-4-1` & `l-4-2`** → **`l-5-1`**.
