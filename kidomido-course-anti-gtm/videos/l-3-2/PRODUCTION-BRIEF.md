# Production Brief · Lesson 3.2: Tangga Tekstur, Frekuensi & Porsi per Usia (`l-3-2`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `3.2` Kursus Anti-GTM Kidomido. Seluruh angka target kalori (`200 / 300 / 550 kkal/hari`), frekuensi, volume per porsi (termasuk fakta tabel resmi IDAI `125 mL` di usia `9–11 bulan`), teknik dapur (`Uji Sendok Miring` & `campuran 75:25`), keamanan potongan, serta pergeseran rasio `70% MPASI : 30% susu` telah disinkronkan dengan [03-02-tangga-tekstur-porsi.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-03/03-02-tangga-tekstur-porsi.mdx) dan [modul-03-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-03-evidence.md) (`M3-C02`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.2` · `videos/l-3-2/` (HTML: `/videos/l-3-2/index.html`, MP4: `/videos/l-3-2.mp4`, Poster: `/videos/l-3-2.jpg`, Captions: `/videos/l-3-2.vtt`) |
| **Judul & Subjudul** | **Tangga Tekstur, Frekuensi & Porsi per Usia**: *Panduan praktis 6–8 bulan, 9–11 bulan, dan 12–23 bulan* |
| **Sumber MDX & Evidence** | `content/modul-03/03-02-tangga-tekstur-porsi.mdx` · `research/modul-03-evidence.md` (`M3-C02`) · 5 sumber terverifikasi (`idai-2020-nutrisi-batita`, `idai-2018-mpasi-booklet`, `dewey-brown-2003-cf-energy`, `who-cf-health-topic`, `who-2023-cf`) |
| **Target Durasi & Frame** | **3:40** (`220 detik`, `6.600 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **484 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-2/vo-script.txt)), ritme presenter natural **~132,0 WPM** efektif (~136 WPM bicara aktif + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Angka Kunci Diucapkan Langsung × Visual Kinetik Memperkuat (*Spoken Core Numbers, Kinetic Visual Depth*):** VO langsung menyebutkan target kalori (`200`, `300`, `550 kalori`), frekuensi, tekstur, dan volume porsi tiap rentang usia plus teknik dapur `Uji Sendok Miring` & `75:25` (`0×` frasa "di layar"). Panggung visual memvisualkan mangkuk ukur `250 mL`, sendok miring `45°`, campuran `75:25`, potongan buah dibelah empat, dan pergeseran rasio `70:30` secara kinetik lega, anti-slide PPT, dan anti-website. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **9 Scene** (`s01`–`s09`), 4 Act terstruktur + jembatan ke Lesson `3.3` |
| **Arc Emosi** | Mematahkan mitos "gigi baru dua masih bubur saring" (`s01`) → Jelas menguasai tangga `6–8 bulan` (`200 kkal`, `Uji Sendok Miring`, `75:25`) (`s02`–`s03`) → Lega melihat fakta `9–11 bulan` porsi tetap `125 mL` tapi kalori naik ke `300 kkal` (`s04`) → Terarah di `12–23 bulan` (`550 kkal`, makanan keluarga, potongan aman) (`s05`–`s06`) → Paham pergeseran rasio `70% MPASI : 30% susu` (`s07`) → Praktis memakai Tangga Tekstur & Kalkulator Energi di Alat Praktik (`s08`) → Penasaran masuk Lesson `3.3` (`s09`) |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, *sentence case* wajib untuk judul/kartu ≥ 4 kata; ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata seperti `MODUL 3 · 3.2`, `6–8 BLN`, `75 : 25`, `125 mL`, `70 : 30`; `font-variant-numeric: tabular-nums`) · **Poppins** (`400`–`600`) untuk rincian tekstur & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, dan tanpa garis tepi kiri (*left-border stripe*).** Gunakan mangkuk ukur `250 mL` geometris, sendok miring `45°`, rasio campuran `75:25`, diagram potongan belah empat, batang rasio `70:30`, dan miniatur antarmuka alat interaktif dengan border keliling penuh (`rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: identitas Kidomido di pembuka (`s01`), penutup (`s09`), & thumbnail poster.
  - `illo-bowl.svg`: mangkuk ukur `250 mL` dengan garis skala `½ (125 mL)` & `¾–1 (150–250 mL)`.
  - `illo-abacus.svg`: aksen hitung Kalkulator Energi MPASI (`s08`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `nine-month-myth-bowl.svg`: mangkuk bubur saring halus bertag `9 bulan · Gigi baru 2` + stempel mitos Coral yang bergeser menjadi jalur 3 anak tangga naik (`6–8`, `9–11`, `12–23 bln`).
  2. `stage1-bowl-gauge.svg`: mangkuk ukur `250 mL` dengan indikator naik dari `2–3 sdm` ke garis `125 mL (½ mangkuk)` + kartu target `200 kkal/hari` dan `2–3× utama + 1–2× selingan`.
  3. `spoon-tilt-and-7525.svg`: dua panel visual: kiri animasi `Uji Sendok Miring 45°` (Teal stabil vs Coral encer menetes dicoret); kanan diagram proporsi `75% tekstur lama + 25% tekstur baru` menjelang usia 8 bulan.
  4. `stage2-125ml-density.svg`: mangkuk ukur tetap di garis **`125 mL (½ mangkuk)`** sementara meteran kalori melonjak `200 → 300 kkal/hari` berkat 2 panah pendorong (`Kepadatan bahan` + `Frekuensi 3–4×`).
  5. `stage3-family-bowl.svg`: piring makanan keluarga `550 kkal/hari` dengan pengukur volume `150–250 mL (¾–1 mangkuk)` dan ritme `3–4× utama + 1–2× selingan`.
  6. `safe-cuts-anatomy.svg`: 3 modul keamanan geometris: bentuk bulat licin (anggur, tomat ceri, bakso) dibelah 4 memanjang oleh garis potong Teal, kubus sayur empuk, dan stempel Alert Crimson **`Nol kacang utuh < 5 tahun`**.
  7. `energy-ratio-flip-bars.svg`: 3 batang horizontal bertumpuk animatif (`6–8 bln: 70% ASI / 30% MPASI` → `9–11 bln: 50% / 50%` → **`12–23 bln: 30% susu / 70% MPASI`**) beserta kutipan resmi IDAI (2020).
  8. `texture-tools-bridge.svg`: dua kartu antarmuka interaktif (kiri: miniatur `Tangga Tekstur` di bawah bacaan; kanan: miniatur `Kalkulator Energi MPASI` di menu `Alat Praktik`) + pita catatan evaluasi dokter bila selalu muntah lewat 10 bulan.
  9. `next-lesson-density-bridge.svg`: mangkuk ukur `125 mL` bercahaya yang membuka 3 cincin makronutrien menuju `Lesson 3.3`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `TrendingUp`, `Utensils`, `Clock`, `Scale`, `Info`, `Scissors`, `Calculator`, `AlertTriangle`, `Stethoscope`, `ArrowRight`, `Layers`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| *finger food* | **FING-ger fud** | Akrab dan natural (`s04`) |
| *i-de-a-i* | **i-de-a-i** | Di `vo-script.txt` ditulis `i-de-a-i` agar TTS melafalkan tiap huruf secara jernih |
| *MPASI* | **em-pe-a-si** | Konsisten di seluruh seri |
| *ASI* | **a-si** | Natural |
| *GTM* | **ge-te-em** | Dieja lembut, bukan *"getem"* |
| *mililiter* | **mi-li-LI-ter** | Jernih saat menyebut seratus dua puluh lima dan dua ratus lima puluh mililiter |
| *kalori* | **ka-LO-ri** | Ringkas dan ramah telinga orang tua (`200 / 300 / 550 kalori`) |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi gizi anak yang hangat, renyah, dan praktis di dapur bersama **"Bunda dan Ayah"** dan **"si kecil"**. Nada akrab saat mengutip mitos gigi baru dua lalu langsung lugas meluruskannya (`s01`), artikulasi jernih pada setiap angka kalori dan mililiter (`s02`–`s05`), sedikit penekanan hangat saat mengungkap fakta porsi tetap seratus dua puluh lima mililiter di usia sembilan sampai sebelas bulan (`s04`), tegas-protektif pada keamanan potongan belah empat dan nol kacang utuh (`s06`), serta praktis saat mengarahkan ke Tangga Tekstur dan menu Alat Praktik (`s08`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-3-2/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text TTS-safe bebas markdown, angka mentah, dan simbol)
- **Output Wajib per Scene:** `public/videos/l-3-2/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, conversational, practical Indonesian like a trusted parenting educator standing in the kitchen with Indonesian parents (Bunda dan Ayah). Keep an energetic yet relaxed pace around 132 to 136 words per minute with clean natural pauses between paragraphs. Pronounce all numbers clearly without sounding robotic: dua ratus kalori, tiga ratus kalori, lima ratus lima puluh kalori, seratus dua puluh lima mililiter, tujuh puluh lima banding dua puluh lima. Pronounce MPASI (em-pe-a-si), GTM (ge-te-em), i-de-a-i, finger food (FING-ger fud) smoothly. Add a friendly eye-opening emphasis on the 9-11 month 125 mL insight and stay calm and protective during safe cutting rules."*

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `92 BPM`, kunci **D Mayor** (*upbeat-calm instructional*), instrumen *soft marimba*, *felt piano*, *light acoustic guitar*, dan *warm pluck bass* halus.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat berpindah anak tangga usia (`0:49`, `1:18`, `1:49`, `2:34`) dan `+4 dB` di penutup (`3:34–3:40`).
  - **Modulasi Babak:**
    - `s01`: felt piano + pluck gitar ringan.
    - `s02`–`s05`: marimba ritmis lembut masuk, naik harmonis tiap anak tangga usia.
    - `s06`: perkusi menipis sesaat agar aturan keamanan potongan terasa jernih.
    - `s07`–`s08`: ritme data yang jernih saat rasio `70:30` & panduan alat praktik.
    - `s09`: hangat menuju Lesson `3.3`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_step_ascend.wav`: nada marimba menanjak tiap naik tangga usia (`s02`, `s04`, `s05`).
  - `sfx_spoon_drop.wav`: klik lembut vs tetes halus pada Uji Sendok Miring (`s03`).
  - `sfx_info_chime.wav`: denting jernih pada fakta `125 mL` tetap (`s04`) & alat praktik (`s08`).
  - `sfx_stamp_clear.wav`: stempel halus pada `Nol kacang utuh < 5 tahun` (`s06`).
  - `sfx_bar_slide.wav`: geseran lembut saat batang rasio `70:30 → 50:50 → 30:70` berbalik (`s07`).
  - `sfx_soft_whoosh.wav`: transisi morfik lembut antar-scene.

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini (tanpa `[...]` dan `**`) identik 100% (**484 kata**) karakter-demi-karakter dengan plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-2/vo-script.txt).

### [s01 · 0:00–0:21] Hook Mitos: Gigi Baru Dua, Masih Bubur Saring? *(46 kata)*
[hangat, menirukan ucapan populer lalu langsung lugas meluruskan] Anakku **sembilan bulan** masih bubur saring halus soalnya giginya baru dua. Kalimat ini sangat sering kita dengar, padahal **menunda naik tekstur** lewat **sembilan sampai sepuluh bulan** justru salah satu pemicu paling sering munculnya **GTM**. Mari kita ukur langsung **target kalori, tekstur, dan porsi** tiap tahap usia.

### [s02 · 0:21–0:49] Tangga 1 (6–8 Bulan): 200 Kalori, Frekuensi & Volume Bertahap *(62 kata)*
[rapi, jelas pada setiap angka] **Tangga pertama** adalah usia **enam sampai delapan bulan**. Target energinya **dua ratus kalori per hari** dari MPASI, dibagi ke **dua sampai tiga kali makan utama** plus **satu sampai dua selingan**. Teksturnya **bubur lumat kental**. Untuk volume, mulai dari **dua sampai tiga sendok makan** lalu naik bertahap hingga **setengah mangkuk** ukuran **dua ratus lima puluh mililiter**, atau sekitar **seratus dua puluh lima mililiter**.

### [s03 · 0:49–1:18] Teknik Dapur 6–8 Bulan: Uji Sendok Miring & Campuran 75:25 *(64 kata)*
[praktis, ringan seperti demo dapur] Agar kekentalannya pas di dapur, lakukan **Uji Sendok Miring**. Ambil sesendok bubur lalu miringkan; bubur yang tepat **tidak langsung tumpah mengalir** seperti sup encer sehingga perut mungil bayi tidak keburu penuh air. [jeda 0.3s] Menjelang **delapan bulan**, kurangi saringan memakai metode **campuran tujuh puluh lima banding dua puluh lima**: **tujuh puluh lima persen** tekstur lama dicampur **dua puluh lima persen** tekstur baru agar transisi terasa mulus.

### [s04 · 1:18–1:49] Tangga 2 (9–11 Bulan): 300 Kalori & Fakta Volume Tetap 125 mL *(69 kata)*
[terstruktur, penekanan hangat saat meluruskan volume] Masuk **tangga kedua**, usia **sembilan sampai sebelas bulan**. Target kalori naik menjadi **tiga ratus kalori per hari**, lewat **tiga sampai empat kali makan utama** ditambah **satu sampai dua selingan**. Teksturnya beralih ke **cincang halus hingga kasar** dan **finger food lembut**. [jeda 0.3s] [ramah, mencerahkan] Fakta penting dari tabel **i-de-a-i**: **volume per porsi tetap di kisaran seratus dua puluh lima mililiter**. Jadi kenaikan kalori datang dari **kepadatan bahan dan frekuensi**, bukan memaksa mangkuk penuh.

### [s05 · 1:49–2:15] Tangga 3 (12–23 Bulan): 550 Kalori & Makanan Keluarga *(57 kata)*
[cerah, mantap] Di **tangga ketiga**, usia **dua belas sampai dua puluh tiga bulan**, target energi MPASI mencapai **lima ratus lima puluh kalori per hari**. Frekuensinya tetap **tiga sampai empat kali makan utama** plus **satu sampai dua selingan**. Si kecil menyantap **makanan keluarga** yang dicincang sesuai kemampuannya, dengan volume sekitar **seratus tujuh puluh lima sampai dua ratus lima puluh mililiter**.

### [s06 · 2:15–2:34] Keamanan Bentuk Potongan Makanan Keluarga *(43 kata)*
[tenang, tegas-protektif] Begitu makanan keluarga masuk piring, jaga **keamanan bentuk potongannya**. Buah dan lauk bulat licin seperti **anggur, tomat ceri, dan bakso** wajib **dibelah empat memanjang**. Masak sayuran keras hingga empuk, serta pastikan **nol kacang utuh** bagi anak **di bawah usia lima tahun**.

### [s07 · 2:34–2:58] Pergeseran Rasio Energi 70% MPASI : 30% Susu di Usia Batita *(53 kata)*
[jernih, analitis ringan] Perubahan besar di usia batita juga tampak pada **pembagian sumber energinya**. Sejalan dengan lonjakan kebutuhan energi di Lesson tiga titik satu, memasuki usia **satu tahun** komposisinya bergeser menjadi **tujuh puluh persen MPASI** dan **tiga puluh persen susu**. Panduan **i-de-a-i** mengingatkan agar rasio ini **tidak terbalik**, supaya makanan padat benar-benar menopang energi harian si kecil.

### [s08 · 2:58–3:22] Sinyal Evaluasi Spesifik & Akses Tangga Tekstur + Kalkulator Energi *(54 kata)*
[menenangkan, praktis] Adaptasi tekstur baru wajar butuh beberapa hari latihan. Namun bila **lewat sepuluh bulan** si kecil **selalu muntah** setiap menyentuh tekstur sedikit berbutir, catat agar dievaluasi dokter. [jeda 0.3s] Untuk mengintip detail tiap rentang usia kapan saja, buka **Tangga Tekstur interaktif** di bawah bacaan ini, dan hitung target harian lewat **Kalkulator Energi MPASI** di menu **Alat Praktik**.

### [s09 · 3:22–3:40] Penutup & Jembatan ke Lesson 3.3 *(36 kata)*
[hangat, memicu rasa ingin tahu ke pelajaran berikut] Dengan ukuran mangkuk dan anak tangga tekstur yang jelas, tantangan dapur berikutnya tinggal satu: bagaimana memadatkan gizi di dalam porsi **seratus dua puluh lima mililiter** yang kecil itu? Kita bahas racikannya di **Lesson tiga titik tiga**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy → `s02` Off-white → `s03` Deep Teal → `s04` Dark Navy → `s05` Off-white → `s06` Deep Slate → `s07` Dark Navy → `s08` Off-white → `s09` Deep Navy. *(0 permukaan sama berurutan, ≥ 2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` · Hook Mitos: Gigi Baru Dua, Masih Bubur Saring?
- **Timing & Act:** `0:00–0:21` (`21s` · frame `0–630`) · Act 1: Mematahkan Mitos Menunda Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow **Coral** `#FF5757` (`opacity 0.16`) kiri + **Teal** `#12977A` (`opacity 0.18`) kanan + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.2 · PORSI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas (`x: 1740, y: 80`): `logo-mark.svg` (`56×56px`).
  - Atas (`y: 110`): pill `MODUL 3 · 3.2` (`#12977A` teks putih) + slab miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tangga tekstur, frekuensi, dan porsi per usia`**.
  - Tengah (`y: 350–800`): `nine-month-myth-bowl.svg`: mangkuk bubur saring halus bertag `9 bulan · Gigi baru 2` dengan stempel Coral `"Tunda naik tekstur > 9–10 bln → pemicu GTM"` lalu 3 titik tangga usia (`6–8`, `9–11`, `12–23 bln`) menyala menanjak ke kanan.
- **Visual Hero:** `nine-month-myth-bowl.svg` yang mematahkan stempel bubur halus terus-terusan menjadi jalur tangga terukur.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Anakku sembilan bulan masih bubur saring halus soalnya giginya baru dua"* → Mangkuk bubur halus + balon mitos Coral pop-in.
  - Saat VO: *"menunda naik tekstur lewat sembilan sampai sepuluh bulan justru salah satu pemicu paling sering munculnya GTM"* → Stempel Coral `> 9–10 bulan` dicoret dengan panah peringatan GTM.
  - Saat VO: *"target kalori, tekstur, dan porsi tiap tahap usia"* → 3 anak tangga pratinjau (`6–8`, `9–11`, `12–23 bln`) meluncur naik.
- **Detail Visual Pelengkap:** Sub-badge `IDAI (2018 & 2020) · PAHO/WHO (2003) · Selaras WHO (2023)` muncul rapi di bawah tangga kanan.
- **Sitasi Mikro (`source_on_screen`):** `Acuan: UKK NPM IDAI (2018); IDAI (2020); PAHO/WHO (2003); WHO (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.03`. **Transisi keluar (`20.2s–21.0s`):** anak tangga pertama `6–8 bln` membesar menyapu layar ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + pluck gitar `92 BPM`; `sfx_wood_tick`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` · Tangga 1 (6–8 Bulan): 200 Kalori, Frekuensi & Volume Bertahap
- **Timing & Act:** `0:21–0:49` (`28s` · frame `630–1470`) · Act 2: Tiga Anak Tangga Usia (Tahap 1)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + halo **Coral Tint** `#FFE4E0` lembut di sudut kanan-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–8 BLN` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`Tangga 1 · Usia 6 sampai 8 bulan`**.
  - Kiri (`x: 120–860, y: 240–860`): `stage1-bowl-gauge.svg`: mangkuk ukur `250 mL` (`illo-bowl.svg`) dengan skala isi bergerak mulus dari **`2–3 sdm`** naik ke garis **`125 mL (½ mangkuk 250 mL)`**.
  - Kanan (`x: 910–1800, y: 240–860`): 3 kartu instrumen putih bertumpuk (`#FFFFFF`, `rx: 20px`, border keliling `2px` `#12977A`, nol left-border stripe):
    1. **Target energi:** **`200 kkal/hari`** (`Fredoka 700 tabular-nums`, `56px`).
    2. **Frekuensi:** **`2–3× makan utama + 1–2× selingan`** *(mulai 2× di awal 6 bln)*.
    3. **Tekstur:** **`Bubur lumat kental`** *(puree / mashed / tim saring)*.
- **Visual Hero:** `stage1-bowl-gauge.svg` dengan animasi level isi mangkuk naik bertahap dan counter `200 kkal/hari`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"dua ratus kalori per hari dari MPASI"* → Counter `200 kkal/hari` di Kartu 1 menyala.
  - Saat VO: *"dua sampai tiga kali makan utama plus satu sampai dua selingan"* → Kartu 2 pop-in.
  - Saat VO: *"Teksturnya bubur lumat kental"* → Kartu 3 memantul masuk.
  - Saat VO: *"dua sampai tiga sendok makan lalu naik bertahap hingga setengah mangkuk ukuran dua ratus lima puluh mililiter, atau sekitar seratus dua puluh lima mililiter"* → Skala mangkuk ukur kiri naik mulus dari `2–3 sdm` mengunci tepat di garis `125 mL`.
- **Detail Visual Pelengkap:** Chip mikro di bawah mangkuk `Rasio 6–8 bln: 70% ASI · 30% MPASI (IDAI 2020)` melengkapi konteks tanpa memperpanjang VO.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018); IDAI (2020); PAHO/WHO (2003)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kiri. **Transisi keluar (`48.2s–49.0s`):** sendok ukur melesat dari mangkuk kiri membuka Color-block Deep Teal `s03`.
- **Cue Musik & SFX:** Marimba masuk; `sfx_step_ascend`; 3× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` · Teknik Dapur 6–8 Bulan: Uji Sendok Miring & Campuran 75:25
- **Timing & Act:** `0:49–1:18` (`29s` · frame `1470–2340`) · Act 2: Teknik Transisi Dapur 6–8 Bulan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola garis ukur halus `#12977A` (`opacity 0.35`) + 2 panel putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `75 : 25` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Teknik dapur: Uji Sendok Miring dan campuran 75:25`**.
  - `spoon-tilt-and-7525.svg`: 2 panel sejajar (`780×670px`, `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#12977A`) · `Uji Sendok Miring (6–8 bulan)`:**
      - Sendok atas miring `45°` (Teal centang): **`Bubur kental · Menempel stabil`** *(padat kalori)*.
      - Sendok bawah miring `45°` (Coral dicoret): ~~`Sup encer · Langsung tumpah mengalir`~~ *(cepat penuh air)*.
    - **Panel Kanan (Border `#FCBF10`) · `Metode campuran 75:25 (jelang 8 bulan)`:**
      - Diagram lingkaran/batang terbagi tegas: **`75% tekstur lama`** (saring) + **`25% tekstur baru`** (lumat garpu) → panah **`Transisi mulus tanpa kaget`**.
- **Visual Hero:** Animasi kemiringan sendok `45°` di kiri dan pembagian batang `75% : 25%` yang membaur lembut di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"lakukan Uji Sendok Miring. Ambil sesendok bubur lalu miringkan; bubur yang tepat tidak langsung tumpah mengalir seperti sup encer"* → Kedua sendok miring `45°`; versi encer menetes lalu dicoret tegas.
  - Saat VO: *"Menjelang delapan bulan, kurangi saringan memakai metode campuran tujuh puluh lima banding dua puluh lima"* → Panel kanan menyala dengan angka besar `75 : 25`.
  - Saat VO: *"tujuh puluh lima persen tekstur lama dicampur dua puluh lima persen tekstur baru agar transisi terasa mulus"* → Segmen `75%` dan `25%` meluncur menyatu.
- **Detail Visual Pelengkap:** Tag mikro di kaki Panel Kanan `Mulai kenalkan finger food lembut menjelang akhir 8 bulan` menjaga kontinuitas menuju Tahap 2.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018); panduan praktik transisi tekstur MPASI` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`1:17.2–1:18.0`):** segmen `25% tekstur baru` meluas menyapu layar menjadi Dark Navy `s04`.
- **Cue Musik & SFX:** `sfx_spoon_drop` pada sendok miring; `sfx_wood_tick` pada `75:25`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` · Tangga 2 (9–11 Bulan): 300 Kalori & Fakta Volume Tetap 125 mL
- **Timing & Act:** `1:18–1:49` (`31s` · frame `2340–3270`) · Act 2: Tiga Anak Tangga Usia (Tahap 2)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#1A2744`.
  - Lapis 2: Radial glow **Star Yellow** `#FCBF10` (`opacity 0.16`) kanan + **Teal** `#12977A` (`opacity 0.15`) kiri + garis grid `#45557A` (`opacity 0.20`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `125 mL` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tangga 2 · Usia 9 sampai 11 bulan (300 kkal/hari)`**.
  - **Sisi Kiri (`760px`) · 3 Kartu Spesifikasi (`#0F1A30`, border keliling `1.8px` `#FCBF10`, `rx: 20px`):**
    1. **Target kalori:** **`300 kkal/hari`** *(naik dari 200 kkal)*.
    2. **Frekuensi:** **`3–4× makan utama + 1–2× selingan`** *(ritme praktis 3× + 2× berada di dalamnya)*.
    3. **Tekstur:** **`Cincang halus hingga kasar dan finger food lembut`**.
  - **Sisi Kanan (`820px`) · `stage2-125ml-density.svg` (Kartu Sorotan Putih `#FFFFFF`, `rx: 24px`, border keliling `2px` `#12977A`):**
    - Mangkuk ukur terkunci tetap di **`125 mL (½ mangkuk 250 mL)`** dengan lencana **`Fakta penting tabel IDAI (2018 & 2020)`**.
    - Formula visual besar: **`Kalori naik = Kepadatan bahan + Frekuensi`** · stempel Coral dicoret ~~`Memaksa mangkuk penuh`~~.
- **Visual Hero:** `stage2-125ml-density.svg` dengan garis mangkuk tetap di `125 mL` sementara bar kalori melonjak `200 → 300 kkal`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Target kalori naik menjadi tiga ratus kalori per hari, lewat tiga sampai empat kali makan utama ditambah satu sampai dua selingan"* → Kartu 1 & 2 kiri menyala.
  - Saat VO: *"cincang halus hingga kasar dan finger food lembut"* → Kartu 3 kiri pop-in (`Minced · Chopped · Finger food`).
  - Saat VO: *"volume per porsi tetap di kisaran seratus dua puluh lima mililiter"* → Kartu kanan bersinar terang, jarum mangkuk mengunci di `125 mL`.
  - Saat VO: *"kenaikan kalori datang dari kepadatan bahan dan frekuensi, bukan memaksa mangkuk penuh"* → Formula Teal menyala, stempel paksa mangkuk penuh dicoret.
- **Detail Visual Pelengkap:** Catatan mikro di kaki kartu kanan `Tabel resmi IDAI 2018 & 2020 = 125 mL (bukan 125–200 mL); naik perlahan jelang 12 bln mengikuti sinyal lapar`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 9 & 11); IDAI (2020, Tabel 1 = 125 mL)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`1:48.2–1:49.0`):** meteran `300 kkal` meluncur naik menjadi `550 kkal` membuka kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** `sfx_step_ascend`; `sfx_info_chime` pada fakta `125 mL` tetap; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` · Tangga 3 (12–23 Bulan): 550 Kalori & Makanan Keluarga
- **Timing & Act:** `1:49–2:15` (`26s` · frame `3270–4050`) · Act 2: Tiga Anak Tangga Usia (Tahap 3)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid lembut **Slate Tint** `#E8EBF2` + halo **Teal Tint** `#D5F1E8` (`opacity 0.55`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `550 KKAL` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`Tangga 3 · Usia 12 sampai 23 bulan`**.
  - `stage3-family-bowl.svg`: 3 kartu target berdampingan (`520×555px`, `#FFFFFF`, `rx: 22px`, border keliling `2px` `#12977A`, nol left-border stripe):
    1. **Target energi:** **`550 kkal/hari`** + sub-label `Makanan padat sumber utama`.
    2. **Frekuensi:** **`3–4× makan utama + 1–2× selingan`** (`IDAI 2018 & PAHO/WHO 2003`).
    3. **Tekstur & volume:** **`Makanan keluarga dicincang seperlunya`** + mangkuk ukur **`¾ sampai 1 mangkuk (150–250 mL)`**.
- **Visual Hero:** `stage3-family-bowl.svg` dengan piring keluarga dan skala mangkuk naik menuju `¾–1 mangkuk`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"target energi MPASI mencapai lima ratus lima puluh kalori per hari"* → Kartu 1 memantul dengan counter `550 kkal/hari`.
  - Saat VO: *"tiga sampai empat kali makan utama plus satu sampai dua selingan"* → Kartu 2 menyala.
  - Saat VO: *"makanan keluarga yang dicincang sesuai kemampuannya, dengan volume sekitar seratus tujuh puluh lima sampai dua ratus lima puluh mililiter"* → Kartu 3 & indikator mangkuk `¾–1 mangkuk` (`150–250 mL`) menyala penuh.
- **Detail Visual Pelengkap:** Sub-note mikro pada Kartu 3 menampilkan rentang verifikasi tabel `IDAI 2020: 150–250 mL · Leaflet IDAI 2018: ¾–1 mangkuk 250 mL`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet & Leaflet UKK NPM IDAI (2018); IDAI (2020); PAHO/WHO (2003)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:14.2–2:15.0`):** ikon potongan piring keluarga membesar berubah menjadi panggung keamanan Deep Slate `s06`.
- **Cue Musik & SFX:** `sfx_step_ascend`; 3× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` · Keamanan Bentuk Potongan Makanan Keluarga
- **Timing & Act:** `2:15–2:34` (`19s` · frame `4050–4620`) · Act 3: Keselamatan Potongan Anti-Tersedak
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal tipis `#5B6B8F` (`opacity 0.25`) + pita bawah Alert Crimson `#B82B2B`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AMAN` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Keamanan bentuk potongan makanan keluarga`**.
  - `safe-cuts-anatomy.svg`: 2 kartu putih atas sejajar (`770×430px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu Kiri (chip `#D5F1E8`, ikon `Scissors`):** **`Belah empat memanjang`**: Diagram vektor anggur, tomat ceri, & bakso terbelah 4 garis vertikal memanjang (*nol bentuk bulat licin utuh*).
    2. **Kartu Kanan (chip `#FFF2C7`, ikon `Utensils`):** **`Masak sayuran keras hingga empuk`**: Diagram kubus wortel kukus lunak.
  - **Banner Tegas Bawah (`y: 740`, fill `#B82B2B`, `rx: 20px`, border keliling `#FDECEC`):** **`Aturan tegas: nol kacang utuh di bawah usia 5 tahun`** *(keamanan jalan napas · NIAID 2017)*.
- **Visual Hero:** Animasi garis potong membelah 4 bentuk bulat licin + stempel tegas `Nol kacang utuh < 5 tahun`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"anggur, tomat ceri, dan bakso wajib dibelah empat memanjang"* → Garis potong animasi membelah 4 bentuk bulat pada Kartu Kiri.
  - Saat VO: *"Masak sayuran keras hingga empuk"* → Kartu Kanan menyala.
  - Saat VO: *"nol kacang utuh untuk anak di bawah usia lima tahun"* → Banner Crimson bawah mengunci tegas.
- **Detail Visual Pelengkap:** Tag mikro `Berlaku juga untuk sosis & buah bulat licin lainnya` melengkapi Kartu Kiri secara ringkas.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Panduan keamanan potongan MPASI IDAI (2018) & NIAID (2017, nol kacang utuh < 5 tahun)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus ke bawah. **Transisi keluar (`2:33.2–2:34.0`):** banner bawah meluncur menyibak panggung Dark Navy `s07`.
- **Cue Musik & SFX:** Perkusi menipis; `sfx_stamp_clear` tegas pada `Nol kacang utuh < 5 tahun`; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` · Pergeseran Rasio Energi 70% MPASI : 30% Susu di Usia Batita
- **Timing & Act:** `2:34–2:58` (`24s` · frame `4620–5340`) · Act 3: Komposisi Energi Usia 1 Tahun
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#0F1A30`.
  - Lapis 2: Glow kontras **Slate** `#5B6B8F` (`opacity 0.16`) kiri + **Teal** `#12977A` (`opacity 0.22`) kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `70 : 30` (`Fredoka 700 tabular-nums`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Pergeseran rasio energi usia 6 sampai 23 bulan`**.
  - Tengah (`y: 235–665`): `energy-ratio-flip-bars.svg`: 3 batang horizontal besar (`rx: 14px`, angka `tabular-nums`):
    1. **`6–8 bln`**: `70% ASI` (Slate `#5B6B8F`) | `30% MPASI` (Teal `#12977A`).
    2. **`9–11 bln`**: `50% ASI` | `50% MPASI`.
    3. **`12–23 bln`**: `30% Susu` | **`70% MPASI (makanan padat)`** (Teal bersinar).
  - **Kartu Kutipan Resmi IDAI Bawah (`y: 715–900`, `#1A2744`, border keliling `2px` `#FCBF10`, `rx: 22px`):**
    - *"Pada usia 12–23 bulan komposisinya 70% MPASI dan 30% ASI/susu, **jangan sampai terbalik**."* (`IDAI, 2020`).
- **Visual Hero:** `energy-ratio-flip-bars.svg` dengan batang Teal meluas dari `30% → 50% → 70%`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Sejalan dengan lonjakan kebutuhan energi di Lesson tiga titik satu, memasuki usia satu tahun komposisinya bergeser menjadi tujuh puluh persen MPASI dan tiga puluh persen susu"* → Ketiga batang meluncur terisi berurutan hingga batang bawah berkilau `70% MPASI`.
  - Saat VO: *"Panduan i-de-a-i mengingatkan agar rasio ini tidak terbalik"* → Kartu kutipan IDAI (2020) menyala kuning hangat.
- **Detail Visual Pelengkap:** Penanda halus di samping batang bawah `Pengaturan batas volume susu harian dibahas lengkap di Lesson 2.3`, menjaga materi bebas pengulangan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: dr. Maria Galuh K. Sari, Sp.A, M.Kes. (IDAI, 2020)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke batang `70% MPASI`. **Transisi keluar (`2:57.2–2:58.0`):** batang `70% MPASI` membelah membuka kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** 3× `sfx_bar_slide`; `sfx_info_chime` pada kutipan IDAI; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` · Sinyal Evaluasi Spesifik & Akses Tangga Tekstur + Kalkulator Energi
- **Timing & Act:** `2:58–3:22` (`24s` · frame `5340–6060`) · Act 4: Evaluasi Spesifik & Alat Interaktif
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.50`) kiri + **Star Yellow Tint** `#FFF2C7` (`opacity 0.50`) kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ALAT` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Catatan adaptasi dan alat bantu praktik`**.
  - **Pita Catatan Spesifik Atas (`y: 225–360`, `#FFF2C7`, border keliling `2px` `#E5483F`, `rx: 20px`):** chip `Stethoscope` Crimson + teks Navy: **`Lewat 10 bulan selalu muntah menyentuh tekstur sedikit berbutir?`** *Catat polanya agar dievaluasi dokter*.
  - **Bawah (`y: 410–895`) · `texture-tools-bridge.svg` (2 kartu putih sejajar `775×460px`, `rx: 24px`, border keliling `2px`, nol left-border stripe):**
    - **Kartu Kiri (Border `#12977A`, ikon `Layers`):** **`Tangga Tekstur interaktif`** · lokasi pill Teal: `Tepat di bawah bacaan Lesson 3.2` · miniatur 3 tab usia (`6–8` · `9–11` · `12–23`).
    - **Kartu Kanan (Border `#FCBF10`, `illo-abacus.svg`):** **`Kalkulator Energi MPASI`** · lokasi pill Navy: `Buka di menu Alat Praktik` · miniatur input usia & target `200 / 300 / 550 kkal`.
- **Visual Hero:** Dua kartu alat interaktif beranimasi klik tab usia yang menunjukkan lokasi akurat di platform kursus.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"lewat sepuluh bulan si kecil selalu muntah setiap menyentuh tekstur sedikit berbutir, catat agar dievaluasi dokter"* → Pita catatan atas menyala tenang.
  - Saat VO: *"buka Tangga Tekstur interaktif di bawah bacaan ini"* → Kartu Kiri menyala & tab usia berganti `6–8 → 9–11 → 12–23`.
  - Saat VO: *"hitung target harian lewat Kalkulator Energi MPASI di menu Alat Praktik"* → Kartu Kanan menyala bersama badge lokasi `Menu Alat Praktik`.
- **Detail Visual Pelengkap:** Kartu kanan mencantumkan catatan mikro `Termasuk patokan usia ≥ 24 bulan di menu Alat Praktik`.
- **Sitasi Mikro (`source_on_screen`):** `Alat interaktif disusun dari tabel IDAI (2018 & 2020) dan PAHO/WHO (2003)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`3:21.2–3:22.0`):** mangkuk `125 mL` dari kalkulator kanan melayang ke tengah membuka Deep Navy `s09`.
- **Cue Musik & SFX:** `sfx_info_chime`; 2× `sfx_wood_tick` pada kartu alat; `sfx_soft_whoosh` ke `s09`.

---

### Scene `s09` · Penutup & Jembatan ke Lesson 3.3
- **Timing & Act:** `3:22–3:40` (`18s` · frame `6060–6600`) · Act 4: Penutup & Jembatan Lesson 3.3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 15%, **Coral** `#FF5757` 10%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.3` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` Kidomido (`56×56px`).
  - Tengah-atas (`y: 175`): 3 badge angka sejajar (`6–8 bln · 200 kkal` → `9–11 bln · 300 kkal` → `12–23 bln · 550 kkal`) + pill Star Yellow **`70% MPASI : 30% susu`**.
  - Tengah-bawah (`y: 520`): `next-lesson-density-bridge.svg`: kartu fokus besar `#0F1A30` (`border 2px solid #FCBF10`, `rx: 26px`) menampilkan mangkuk `125 mL` yang membuka 3 cincin warna makronutrien bertajuk **`Berikutnya · Lesson 3.3: Memadatkan gizi di dalam mangkuk 125 mL`**.
- **Visual Hero:** Mangkuk `125 mL` terpecah manis menjadi 3 cincin makronutrien (Karbohidrat, Protein, Lemak).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ukuran mangkuk dan anak tangga tekstur yang jelas"* → 3 badge tangga usia menyala serempak.
  - Saat VO: *"memadatkan gizi di dalam porsi seratus dua puluh lima mililiter yang kecil itu? Kita bahas racikannya di Lesson tiga titik tiga"* → Mangkuk `125 mL` di kartu `Lesson 3.3` membuka 3 cincin warna terang.
- **Detail Visual Pelengkap:** Chip kecil `Karbohidrat · Protein · Lemak · Panduan gula dan garam` memberi pratinjau jelas topik Lesson `3.3`.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup & jembatan ke Lesson 3.3).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `3:40`.
- **Cue Musik & SFX:** *Warm D-Major resolve* berakhir bersih di `3:40`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Target energi MPASI harian: **`200 kkal` (6–8 bln)**, **`300 kkal` (9–11 bln)**, **`550 kkal` (12–23 bln)** | Ya | `idai-2018-mpasi-booklet`, `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy` | Seluruh angka diucapkan langsung di VO dan tampil pada 3 anak tangga |
| Frekuensi: **`2–3× utama + 1–2× selingan`** (6–8 bln); **`3–4× utama + 1–2× selingan`** (9–11 & 12–23 bln) | Ya | `idai-2018-mpasi-booklet`, `idai-2020-nutrisi-batita`, PAHO/WHO (2003) | Selaras ritme praktis `3× utama + 2× selingan` |
| Volume: `2–3 sdm → 125 mL` (6–8 bln); **tetap `125 mL` tabel IDAI** (9–11 bln); `¾–1 mangkuk / 150–250 mL` (12–23 bln) | Ya | `idai-2018-mpasi-booklet` (Leaflet ¾–1 mangkuk), `idai-2020-nutrisi-batita` (`125 mL`; `150–250 mL`) | Fakta `125 mL` tetap di 9–11 bulan disorot tegas di VO & visual; VO menyebut kisaran `~175–250 mL` untuk 12–23 bulan sementara label layar menampilkan rentang resmi `150–250 mL (¾–1 mangkuk)` |
| Teknik transisi dapur khas 3.2: **`Uji Sendok Miring`** & **`campuran 75:25`**; keamanan potongan belah empat memanjang & **nol kacang utuh `< 5 tahun`** | Ya | `idai-2018-mpasi-booklet`, NIAID (2017) | Bebas pengulangan `Uji Penyet Dua Jari` & *gagging* vs *choking* (milik Lesson `2.1`) |
| Pergeseran rasio energi **`70% MPASI : 30% susu`** di usia 12–23 bulan | Ya | `idai-2020-nutrisi-batita` | Bebas pengulangan batas susu `500–600 mL` & anemia (milik Lesson `2.3`) |

### Daftar Larangan (Do Not Say / Do Not Show · Kepatuhan Wajib 100%)
1. **Dilarang** mengulang penjelasan *jangan tunggu gigi geraham*, *gusi kuat*, *gagging vs choking*, maupun *Uji Penyet Dua Jari* (milik Lesson `2.1`).
2. **Dilarang** mengulang kuliah anemia/zat besi atau batas susu `500–600 mL` (milik Lesson `2.3`).
3. **Dilarang** salah menyebut lokasi Kalkulator Energi MPASI (lokasi benar: **menu Alat Praktik**; lokasi Tangga Tekstur interaktif: **di bawah bacaan**).
4. **Dilarang** menempel blok 3 tanda umum rujukan dokter anak; cukup 1 kalimat organik khas muntah tekstur berbutir lewat 10 bulan di `s08`.
5. **Dilarang** menampilkan buah bulat licin atau kacang utuh sebagai contoh aman, menyebut merek komersial, atau menampilkan maskot, wajah manusia, emoji, generative raster image, maupun *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan dan Star Yellow `#FCBF10` di tengah-bawah, plus angka hantu `70:30` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · 3.2` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris, *sentence case*):
    - Baris 1: **`Tangga tekstur`** (`#FCBF10`)
    - Baris 2: **`dan takaran porsi`** (`#FFFFFF`)
    - Baris 3: **`6 sampai 23 bulan`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `200 → 300 → 550 kkal · 125 mL · Rasio 70:30`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero 3 anak tangga bercahaya + mangkuk ukur `125 mL` dan pita `70% MPASI`.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-02-tangga-tekstur-porsi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Panduan 3 Tahap Usia: 6–8, 9–11, dan 12–23 Bulan` | `<Timestamp t="0:21" label="Tangga 1 (6–8 Bln): 200 kkal, 2–3× Utama & Mangkuk 125 mL" />` | Sebelum `<TextureLadder />` dan tabel rangkuman |
| Tab `6–8 Bulan: Uji Sendok Miring & Campuran 75:25` | `<Timestamp t="0:49" label="Teknik Dapur: Uji Sendok Miring dan Campuran 75:25" />` | Sebelum `<Tabs>` tahapan tekstur |
| `<Callout type="info" title="Catatan Akurasi Angka: Porsi 9–11 Bulan...">` | `<Timestamp t="1:18" label="Tangga 2 (9–11 Bln): 300 kkal & Fakta Volume Tetap 125 mL IDAI" />` | Penjelasan presisi `125 mL` & kepadatan bahan |
| Tab `12–23 Bulan: Makanan Keluarga & Potongan Aman` | `<Timestamp t="1:49" label="Tangga 3 (12–23 Bln): 550 kkal, Makanan Keluarga & Potongan Aman" />` | Volume `¾–1 mangkuk`, belah empat & nol kacang utuh |
| `## Pergeseran Rasio Energi Susu dan MPASI di Usia 6–23 Bulan` | `<Timestamp t="2:34" label="Pergeseran Rasio 70% MPASI : 30% Susu di Usia Batita" />` | Sebelum kutipan IDAI (2020) |
| Tautan Kalkulator Energi & `<Callout type="doctor">` | `<Timestamp t="2:58" label="Catatan Evaluasi Muntah Tekstur, Tangga Tekstur & Kalkulator Energi" />` | Akses alat interaktif & evaluasi spesifik |
