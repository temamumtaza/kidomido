# Production Brief — Lesson 3.2: Tangga Tekstur, Frekuensi & Porsi per Usia

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `3.2` Kursus Anti-GTM Kidomido. Seluruh angka kalori (`200 / 300 / 550 kkal/hari`), klarifikasi porsi 9–11 bulan tabel resmi IDAI (`125 mL`), penyelarasan ritme makan (`3× utama + 2× selingan` dalam rentang `3–4× + 1–2×`), rasio energi (`70:30 → 50:50 → 30:70`), teknik dapur (`uji sendok miring`, `75:25`, `Uji Penyet Dua Jari`), dan batas susu batita selaras Lesson `2.3` telah disinkronkan 100% dengan `content/modul-03/03-02-tangga-tekstur-porsi.mdx` dan `research/modul-03-evidence.md` (`M3-C02`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.2` · `videos/l-3-2/` (HTML: `/videos/l-3-2/index.html`, MP4: `/videos/l-3-2.mp4`, Poster: `/videos/l-3-2.jpg`, Captions: `/videos/l-3-2.vtt`) |
| **Judul & Subjudul** | **Tangga Tekstur, Frekuensi & Porsi per Usia** — *Panduan praktis 6–8 bulan, 9–11 bulan, dan 12–23 bulan* |
| **Sumber MDX & Evidence** | `content/modul-03/03-02-tangga-tekstur-porsi.mdx` · `research/modul-03-evidence.md` (`M3-C02`) · 5 sumber terverifikasi (`idai-2020-nutrisi-batita`, `idai-2018-mpasi-booklet`, `dewey-brown-2003-cf-energy`, `who-cf-health-topic`, `who-2023-cf`) + sinkronisasi batas susu Lesson `2.3` (`idai-2015-gtm`, `espghan-2017-cf`) |
| **Target Durasi & Frame** | **3:54** (`234 detik`, `7.020 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **513 kata** (plain text di `videos/l-3-2/vo-script.txt`), ritme presenter natural **~131,5 WPM** efektif (~135 WPM bicara + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO menyampaikan alur naik tekstur, porsi, dan prinsip kunci secara renyah layaknya konsultan gizi anak yang mengobrol di depan tabel interaktif (tanpa kaku membacakan deretan `200/300/550 kkal`, silsilah PAHO/WHO/Dewey-Brown, atau klarifikasi editorial berbelit); sementara panggung visual menampilkan angka presisi (`200 / 300 / 550 kkal`, `2–3 sdm → 125 mL`, `150–250 mL`, catatan klarifikasi `IDAI 2018 & 2020: 125 mL`, rasio `70:30 → 50:50 → 30:70`, `500–600 mL IDAI / < 500 mL ESPGHAN`, dan keamanan potongan `< 5 thn`) secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) agar tetap **bold kinetik, lega, anti-slide PPT, dan anti-website** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `3.3` |
| **Arc Emosi** | Empati hangat ("takut tersedak & bingung takaran") → Lega mendapat peta angka presisi 3 anak tangga (`200 / 300 / 550 kkal`) → Teliti di tiap jenjang usia (termasuk campuran `75:25`, penyelarasan ritme `3× + 2×`, & klarifikasi `125 mL` IDAI) → Terbuka matanya melihat pergeseran rasio `70:30` agar tidak terbalik di usia 1 tahun → Percaya diri naik tekstur dengan Uji Penyet Dua Jari → Sigap konsultasi Sp.A & siap masuk Lesson `3.3` |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka energi (`200`, `300`, `550 kkal`), volume (`125 mL`, `150–250 mL`), rasio (`70:30`, `50:50`), & slab pill · **Poppins** (`400`–`600`) untuk rincian tekstur, catatan akurasi, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Gunakan mangkuk gelas ukur geometris, tangga progresif, sendok miring uji kekentalan, diagram potongan aman, gelombang akustik *gagging* vs *choking*, dan ikon kapsul jari geometris — semua dengan border keliling penuh (`rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark kanan-atas penutup (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk ukur `250 mL` bertanda garis skala `½ (125 mL)` & `¾–1 (150–250 mL)`.
  - `illo-abacus.svg` — aksen hitung kalkulator energi (`s08`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `nine-month-pause-bowl.svg` — mangkuk bubur saring terlalu halus berlabel `9 Bulan` + ikon tanda tanya Coral dan botol susu mendominasi di kanan.
  2. `three-step-texture-ladder.svg` — tangga visual 3 anak tangga menanjak (`6–8 bln · 200 kkal`, `9–11 bln · 300 kkal`, `12–23 bln · 550 kkal`) dengan badge harmonisasi `IDAI 2018 & 2020 · PAHO/WHO 2003 · Selaras WHO 2023`.
  3. `spoon-tilt-viscosity.svg` — dua sendok miring `45°` berdampingan: kiri Teal (`Bubur Kental · Menempel Stabil`) vs kanan Coral dicoret (`Bubur Encer · Menetes Cair`) + mangkuk ukur `2–3 sdm → 125 mL`.
  4. `stage2-125ml-clarify-rhythm.svg` — mangkuk ukur `250 mL` terisi tepat garis **`125 mL (½ Mangkuk · Tabel Resmi IDAI)`** dengan badge klarifikasi `IDAI 2018 & 2020: 125 mL (Bukan 125–200 mL)` + kartu penyelarasan ritme makan **`3× Utama + 2× Selingan`** di dalam rentang anjuran IDAI **`3–4× Utama + 1–2× Selingan`**.
  5. `family-table-safe-cuts.svg` — piring makanan keluarga `150–250 mL` + 3 ikon potongan aman geometris (buah bulat dibelah empat memanjang, kubus sayur empuk, ikon kacang utuh dicoret `< 5 thn`).
  6. `energy-ratio-flip-bars.svg` — 3 batang horizontal bertumpuk animatif (`70% ASI : 30% MPASI` → `50% : 50%` → **`30% ASI/Susu : 70% MPASI`**) dengan penanda batas susu batita `500–600 mL (IDAI) / < 500 mL (ESPGHAN)` selaras Lesson `2.3`.
  7. `gums-and-gagging-panel.svg` — kiri: skema abstrak busur gusi melumat kubus lunak (tanpa wajah); kanan: perbandingan gelombang akustik `Gagging` (gelombang suara aktif Teal) vs `Choking` (garis datar senyap Crimson).
  8. `squish-test-calculator.svg` — animasi 2 kapsul jari menekan kubus kukus hingga penyet lumat (`Uji Penyet Dua Jari`) + miniatur antarmuka `<Calculator mode="mpasi-energy" />`.
  9. `next-lesson-density-bridge.svg` — mangkuk ukur `125 mL` bercahaya yang membuka komposisi 3 segmen warna menuju `Lesson 3.3 · Kepadatan Energi`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `TrendingUp`, `Utensils`, `Clock`, `Scale`, `Info`, `Scissors`, `Volume2`, `VolumeX`, `Calculator`, `AlertTriangle`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *finger food* | **FING-ger fud** | Akrab dan natural |
| *i-de-a-i* | **i-de-a-i** | Di `vo-script.txt` ditulis `i-de-a-i` agar TTS melafalkan tiap huruf secara jernih |
| *WHO* | **we-ha-o** | Natural Indonesia |
| *MPASI* | **em-pe-a-si** | Konsisten di seluruh seri |
| *GTM* | **ge-te-em** | Dieja lembut, bukan *"getem"* |
| *gagging* | **GE-ging** | Kontras jelas dengan *choking* |
| *choking* | **CO-king** | Tegas saat menyebut kondisi darurat |
| *PAHO / Dewey & Brown / ESPGHAN / minced-chopped* *(on-screen)* | Tampil presisi di grafik, tabel tangga, dan kartu batas susu layar | Tidak perlu dibacakan kaku di VO agar narasi mengalir akrab seperti presenter |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi gizi anak yang hangat, renyah, dan praktis — seperti sahabat ahli yang sedang menunjuk tangga tekstur dan mangkuk ukur interaktif bersama **"Bunda dan Ayah"** di dapur. Nada santai-meyakinkan tanpa kaku membacakan tabel angka; ajak mata penonton melihat detail layar (`"sudah terpetakan rapi di layar"`, `"sesuai jadwal dan rasio di layar"`, `"di batas aman pada layar"`), tekankan lembut saat meluruskan patokan setengah mangkuk usia 9–11 bulan (`s04`) dan kunci rasio `tujuh puluh persen` padat (`s06`), lalu beralih tenang-protektif pada keamanan potongan (`s05`), *choking* (`s07`), dan tanda Sp.A (`s09`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-3-2/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-3-2/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, conversational, practical Indonesian like a trusted parenting educator presenting beside an interactive texture ladder and portion chart for Indonesian parents (Bunda dan Ayah). Keep a smooth, natural presenter pace around 133 to 135 words per minute with crisp breathing pauses between paragraphs—never sounding stiff or reading off a spreadsheet. Pronounce terms cleanly: MPASI (em-pe-a-si), GTM (ge-te-em), WHO (we-ha-o), i-de-a-i, finger food (FING-ger fud), gagging (GE-ging), choking (CO-king). Sound reassuring when explaining the 9-11 month half-bowl guideline and the 70-30 solid-food ratio at one year, and shift to a calm protective tone during choking cut safety and pediatrician red flags."*

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `92 BPM`, kunci **D Mayor** (*upbeat-calm instructional*), instrumen *soft marimba*, *felt piano*, *light acoustic guitar*, dan *warm pluck bass* halus yang memberi sensasi naik tangga bertahap.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat berpindah anak tangga usia (`1:12`, `1:44`, `2:10`) dan `+4 dB` di penutup (`3:48–3:54`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + pluck ringan (membuka peta besar 3 anak tangga).
    - `s03`–`s05`: marimba ritmis lembut masuk — tiap naik tangga usia sedikit lebih cerah secara harmonis.
    - `s06`–`s08`: ritme data yang jernih dan praktis saat rasio 70:30 & Uji Penyet Dua Jari.
    - `s09` (Alert Crimson): perkusi berhenti; *calm low strings pad* protektif.
    - `s10`: kembali hangat menyambut jembatan ke Lesson `3.3`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_step_ascend.wav` — 3 nada marimba menanjak untuk 3 anak tangga usia (`s02`).
  - `sfx_spoon_drop.wav` — tetes halus vs klik padat saat uji kemiringan sendok (`s03`).
  - `sfx_info_chime.wav` — denting jernih saat kotak klarifikasi `125 mL` & kartu penyelarasan ritme muncul (`s04`).
  - `sfx_bar_slide.wav` — geseran lembut saat batang rasio `70:30 → 50:50 → 30:70` berbalik (`s06`).
  - `sfx_squish_soft.wav` — bunyi tekan lembut saat animasi Uji Penyet Dua Jari (`s08`).
  - `sfx_caution_pulse.wav` — denyut lembut pada *choking* (`s07`) dan blok Sp.A (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini (tanpa `[...]` dan `**`) identik 100% (513 kata) karakter-demi-karakter dengan plain text di `videos/l-3-2/vo-script.txt`.

### [s01 · 0:00–0:22] Hook — Gigi Baru Dua, Takut Naik Tekstur? *(49 kata)*
[hangat, menirukan curhatan orang tua] Anakku **sembilan bulan** masih bubur saring halus soalnya giginya baru dua, takut tersedak. Tapi kok sekarang malah melepeh dan cuma mau susu ya? [empatik, meyakinkan] Curhatan ini akrab sekali, Bunda dan Ayah. Di **Lesson tiga titik dua**, kita bedah **tangga tekstur, frekuensi, dan porsi** agar si kecil naik kelas tanpa drama.

### [s02 · 0:22–0:45] Peta Besar 3 Anak Tangga Usia & Harmonisasi WHO 2023 *(50 kata)*
[presenter natural, memandu mata ke tangga layar] Secara garis besar, MPASI naik bertahap lewat **tiga tangga usia**: **enam sampai delapan bulan**, **sembilan sampai sebelas bulan**, lalu **satu sampai dua tahun**. [hangat, melegakan] Angka kalori, frekuensi, dan takarannya sudah terpetakan rapi di layar mengikuti panduan **i-de-a-i**, dan tenang saja, semuanya **selaras penuh** dengan **pedoman WHO terbaru** tanpa ada yang bertabrakan.

### [s03 · 0:45–1:13] Tahap 1 (6–8 Bulan) — Bubur Kental & Transisi 75:25 *(62 kata)*
[rapi, praktis] **Tangga pertama**, **enam sampai delapan bulan**. Kuncinya **bubur kental lumat atau tim saring** yang tidak jatuh menetes saat sendok dimiringkan, supaya perut mungilnya tak cepat penuh air. Mulai dari **beberapa sendok makan** lalu naik perlahan ke **setengah mangkuk**, sesuai jadwal dan rasio di layar. [ringan, solutif] Jelang akhir delapan bulan, kurangi saringan lewat **campuran saring dan lumat garpu**, sambil kenalkan **finger food super lembut**.

### [s04 · 1:13–1:45] Tahap 2 (9–11 Bulan) — Cincang, Penyelarasan Ritme & Klarifikasi `125 mL` IDAI *(71 kata)*
[terstruktur, penuh ketelitian] Naik ke **tangga kedua**, **sembilan sampai sebelas bulan**: tekstur beralih ke **cincang halus, cincang kasar, dan finger food lunak**. [hangat, menyelaraskan] Ritme praktis **tiga kali utama plus dua selingan** yang kita pakai di kursus ini sudah berada tepat di dalam rentang anjuran **i-de-a-i** di layar. [jeda 0.3s] [santai, jernih meluruskan] Nah, soal porsi, patokan resmi **i-de-a-i** tetap di sekitar **setengah mangkuk** dulu ya, lalu pelan-pelan naik jelang setahun; kalorinya bertambah lewat **frekuensi makan** dan **tekstur yang makin padat**.

### [s05 · 1:45–2:11] Tahap 3 (12–23 Bulan) — Meja Makan Keluarga & Keamanan Potongan *(58 kata)*
[cerah, protektif di akhir] **Tangga ketiga**, usia **satu sampai dua tahun**: si kecil sudah ikut menyantap **makanan keluarga** yang dimasak empuk dan dipotong seperlunya, dengan porsi naik menuju **tiga perempat hingga satu mangkuk penuh** sesuai detail di layar. [tegas-tenang] Jaga keamanan potongan: **belah empat memanjang** anggur, tomat ceri, bakso, atau sosis, masak sayur keras empuk, dan **nol kacang utuh di bawah lima tahun**.

### [s06 · 2:11–2:42] Pergeseran Rasio Energi 70:30 — Jangan Sampai Terbalik! *(69 kata)*
[analitis ringan, menekankan poin kunci] Kunci paling besar mencegah GTM di usia satu tahun ada pada **grafik pergeseran rasio energi** di layar: dari dominan ASI, seimbang di sembilan bulan, hingga di usia setahun **tujuh puluh persen energi** datang dari **makanan padat** dan **tiga puluh persen** dari susu. Panduan **i-de-a-i** mengingatkan tegas, **jangan sampai terbalik**. [jeda 0.3s] Selaras **Lesson dua titik tiga**, jaga susu batita di batas aman pada layar agar tak memicu kenyang susu dan anemia.

### [s07 · 2:42–3:02] Pengingat Singkat Lesson 2.1 — Gusi Kuat & *Gagging* vs *Choking* *(44 kata)*
[menenangkan, kontras jernih] Seperti dibahas di **Lesson dua titik satu**, jangan tunggu gigi geraham karena **gusi bayi kuat melumat makanan lunak matang**. Di hari-hari awal naik tekstur, refleks hoek atau **gagging** yang masih bersuara atau batuk itu wajar, [lebih fokus] berbeda dari tersedak atau **choking** yang **senyap dan darurat**.

### [s08 · 3:02–3:19] Coba di Rumah — Uji Penyet Dua Jari & Kalkulator Energi *(37 kata)*
[praktis, ringan] Coba di rumah minggu ini: lakukan **Uji Penyet Dua Jari** untuk potongan sembilan sampai sebelas bulan. Bila **langsung penyet lumat** ditekan ibu jari dan telunjuk, gusi si kecil siap melumatnya. Pakai juga **kalkulator energi** di halaman kursus.

### [s09 · 3:19–3:37] Kapan Harus ke Sp.A Saat Kesulitan Naik Tekstur? *(39 kata)*
[serius, tenang, protektif] **Segera ke dokter spesialis anak** bila setiap mencoba makanan padat lembut muncul **batuk hebat, suara basah, atau tersedak berulang**; **muntah terus-menerus atau tolak total tekstur** lewat **sepuluh sampai dua belas bulan**; atau berat badan melambat karena hanya mau cairan.

### [s10 · 3:37–3:54] Ringkasan & Jembatan ke Lesson 3.3 *(34 kata)*
[hangat, menyemangati] Sekarang peta **tiga tangga tekstur**, takaran mangkuk, dan kunci rasio **tujuh puluh persen padat** sudah di tangan Bunda dan Ayah. Kerjakan kuis di bawah, lalu lanjut ke **Lesson tiga titik tiga** tentang **kepadatan energi**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Deep Teal → `s05` Off-white → `s06` Dark Navy → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook: Gigi Baru Dua, Takut Naik Tekstur?
- **Timing & Act:** `0:00–0:22` (`22s` · frame `0–660`) · Act 1: Dilema Umum di Dapur MPASI
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow **Coral** `#FF5757` (`opacity 0.15`) kiri + **Teal** `#12977A` (`opacity 0.17`) kanan + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.2 · PORSI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 110`): pill `MODUL 3 · LESSON 3.2` (`#12977A` teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tangga Tekstur, Frekuensi & Porsi`**.
  - Tengah (`y: 350–780`): `nine-month-pause-bowl.svg` — mangkuk bubur saring halus bertag `Usia 9 Bln · Gigi Baru 2` + 2 chip masalah Coral (`Melepeh`, `Cuma Mau Susu`) yang meluncur teratur ke 3 titik tangga naik di kanan.
- **Visual Hero:** `nine-month-pause-bowl.svg` yang memperlihatkan kontras "bubur terus-terusan di 9 bulan" menuju peta presisi 3 anak tangga.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sembilan bulan masih bubur saring halus soalnya giginya baru dua"* → Mangkuk kiri + tag `9 Bulan · Gigi Baru 2` pop-in.
  - Saat VO: *"malah melepeh dan cuma mau susu"* → Chip Coral `Melepeh` & ikon botol susu menyala.
  - Saat VO: *"tangga tekstur, frekuensi, dan porsi"* → 3 chip Teal + 1 chip aksen (`Tekstur`, `Frekuensi`, `Porsi`, `Kalori`) berjejer rapi di jalur tangga kanan.
- **Detail Visual di Luar VO (Balanced Presentation):** *Progressive reveal* tiga penanda titik pratinjau di jalur tangga kanan (`6–8 Bln` · `9–11 Bln` · `12–23 Bln`) + tag acuan kecil `IDAI (2018 & 2020) · PAHO/WHO · WHO (2023)` — membingkai kredibilitas peta sejak pembuka tanpa memadatkan ruang dan tanpa dibacakan di VO.
- **Sitasi Mikro (`source_on_screen`):** `Acuan: UKK NPM IDAI (2018); IDAI (2020); PAHO/WHO (2003); WHO (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`, muncul saat 3 titik tangga menyala).
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`21.2s–22.0s`):** 3 titik tangga di kanan membesar membentuk struktur tangga 3 tingkat di atas kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + pluck ringan `92 BPM`; `sfx_wood_tick` pada chip; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Peta Besar 3 Anak Tangga Usia & Harmonisasi WHO 2023
- **Timing & Act:** `0:22–0:45` (`23s` · frame `660–1350`) · Act 1: Peta Energi & Harmonisasi Pedoman
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + halo lembut **Teal Tint** `#D5F1E8` di puncak tangga kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `200·300·550` (`Fredoka 700 tabular-nums`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`3 ANAK TANGGA EMAS MPASI (IDAI 2018 & 2020 · PAHO/WHO 2003)`**.
  - Tengah (`y: 230–780`): `three-step-texture-ladder.svg` — 3 kartu tangga bertingkat dari kiri bawah ke kanan atas (`#FFFFFF`, `rx: 20px`, border keliling `2px`, nol left-border stripe):
    1. **Tangga 1 · `6–8 Bulan`** (border Coral `#E5483F`): **`200 kkal/hari`** · *Bubur kental / lumat* · `2–3× utama + 1–2× selingan` · `2–3 sdm → 125 mL`.
    2. **Tangga 2 · `9–11 Bulan`** (border Star Yellow `#FCBF10`): **`300 kkal/hari`** · *Cincang & finger food* · `3–4× utama + 1–2× selingan` · `125 mL (½ mangkuk)`.
    3. **Tangga 3 · `12–23 Bulan`** (border Teal `#12977A`): **`550 kkal/hari`** · *Makanan keluarga* · `3–4× utama + 1–2× selingan` · `150–250 mL`.
  - **Strip Harmonisasi di Bawah (`y: 820`, fill `#D5F1E8`, border keliling `#12977A`, `rx: 16px`):** chip `Info` Teal + **`Selaras Penuh WHO (2023):`** *WHO 2023 tidak menerbitkan tabel kkal/mL baru — angka PAHO/WHO & Dewey-Brown (2003) serta tabel IDAI (2018 & 2020) tetap harmonis (nol kontradiksi)*.
- **Visual Hero:** `three-step-texture-ladder.svg` dengan counter `tabular-nums` (`200` → `300` → `550 kkal/hari`) menyala menanjak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam sampai delapan bulan, sembilan sampai sebelas bulan, lalu satu sampai dua tahun"* → Tangga 1, 2, dan 3 meluncur naik berurutan sambil memunculkan counter `200`, `300`, `550 kkal/hari`.
  - Saat VO: *"Angka kalori, frekuensi, dan takarannya sudah terpetakan rapi di layar"* → *Scrubber spotlight* menyorot baris frekuensi & volume mL di ketiga kartu tangga.
  - Saat VO: *"selaras penuh dengan pedoman WHO terbaru tanpa ada yang bertabrakan"* → Strip harmonisasi Teal bawah menyala dengan ikon centang.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO memandu dengan ringan tanpa membaca tabel kalori, 3 anak tangga menampilkan angka eksak **`200 / 300 / 550 kkal/hari`**, rentang volume **`2–3 sdm → 125 mL` / `125 mL` / `150–250 mL`**, catatan rentang Booklet IDAI 2018 (`6–9`, `9–12`, `12–24 bln`), serta keterangan harmonisasi eksplisit **`WHO (2023) tidak menerbitkan tabel kkal/mL baru — landasan Dewey & Brown (2003) & IDAI (2018, 2020) tetap selaras`** — terbaca lega dalam 3 tangga bertingkat, bukan slide tabel penuh sesak.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2018 & 2020); PAHO/WHO (2003) / Dewey & Brown (2003); WHO Guideline (2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut naik mengikuti tangga. **Transisi keluar (`44.2s–45.0s`):** kamera zoom-in tepat ke kartu Tangga 1 (`6–8 Bulan`), membaliknya ke panggung gelap Navy `s03`.
- **Cue Musik & SFX:** 3× `sfx_step_ascend` naik; `sfx_info_chime` pada strip WHO 2023; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Tahap 1 (6–8 Bulan): Bubur Kental & Transisi 75:25
- **Timing & Act:** `0:45–1:13` (`28s` · frame `1350–2190`) · Act 2: Bedah Rinci 3 Anak Tangga (Tahap 1)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Glow hangat **Teal** `#12977A` (`opacity 0.16`) di kiri + grid ukur halus `#5B6B8F` (`opacity 0.18`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–8 BLN` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`TAHAP 1 · USIA 6–8 BULAN (200 KKAL/HARI)`**.
  - **Sisi Kiri (`760px`) — `spoon-tilt-viscosity.svg`:** Dua sendok miring `45°`:
    - Atas (Teal `#12977A` centang): **`Bubur Kental / Lumat`** — *Stabil di sendok, padat kalori*.
    - Bawah (Coral `#FF5757` dicoret): ~~`Bubur Encer Menetes`~~ — *Penuh air, kalori minim*.
  - **Sisi Kanan (`820px`) — 4 Kartu Instrumen Presisi (`#0F1A30`, border keliling `1.8px` `#12977A`, `rx: 20px`, nol left-border stripe):**
    1. **Frekuensi:** **`2–3× makan utama + 1–2× selingan`** *(mulai 2× di awal 6 bln · IDAI 2018 & PAHO/WHO 2003)*.
    2. **Volume:** **`2–3 sdm → bertahap 125 mL`** *(½ mangkuk 250 mL)*.
    3. **Rasio Energi:** **`70% ASI/Susu : 30% MPASI`** (`200 kkal/hari`).
    4. **Transisi Akhir 8 Bln:** *Campuran **75% saring + 25% lumat garpu** & finger food lembut*.
- **Visual Hero:** `spoon-tilt-viscosity.svg` dengan animasi sendok miring dan tetesan air yang dicoret tegas.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bubur kental lumat atau tim saring yang tidak jatuh menetes saat sendok dimiringkan"* → Kedua sendok beranimasi miring `45°`, versi encer dicoret.
  - Saat VO: *"beberapa sendok makan lalu naik perlahan ke setengah mangkuk, sesuai jadwal dan rasio di layar"* → Kartu 1 (`2–3× + 1–2×`), Kartu 2 (`2–3 sdm → 125 mL` + skala mangkuk), dan Kartu 3 (`70% ASI : 30% MPASI · 200 kkal`) *spotlight* berurutan.
  - Saat VO: *"campuran saring dan lumat garpu, sambil kenalkan finger food super lembut"* → Kartu 4 memantul dengan badge besar **`75% : 25%`**.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO berbicara mengalir tanpa mengulang semua angka, 4 kartu kanan melakukan *progressive reveal* untuk seluruh angka presisi: **`2–3× utama (mulai 2× awal 6 bln) + 1–2× selingan`**, **`2–3 sdm → 125 mL (½ mangkuk 250 mL)`**, **`70% ASI : 30% MPASI (200 kkal/hari)`**, serta **`75% saring + 25% lumat garpu`** dengan contoh mikro *finger food* lulus uji penyet (`Labu kukus · Alpukat matang · Pisang lunak`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018); IDAI (2020); PAHO/WHO (2003)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`1:12.2–1:13.0`):** garis skala `125 mL` di mangkuk membesar vertikal dan menyapu layar menjadi Color-block Deep Teal `s04`.
- **Cue Musik & SFX:** Marimba ritmis masuk; `sfx_spoon_drop`; 4× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Tahap 2 (9–11 Bulan): Cincang, Penyelarasan Ritme & Klarifikasi `125 mL` IDAI
- **Timing & Act:** `1:13–1:45` (`32s` · frame `2190–3150`) · Act 2: Bedah Rinci Tahap 2 + Penyelarasan Ritme & Kalibrasi `125 mL`
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola garis tangga halus `#12977A` (`opacity 0.35`) + dua panel putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `125 mL` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`TAHAP 2 · USIA 9–11 BULAN (300 KKAL/HARI · 50:50)`**.
  - `stage2-125ml-clarify-rhythm.svg` — 2 panel sejajar (`780×680px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#FCBF10`) — `Tekstur, Frekuensi & Penyelarasan Ritme`:**
      - Tekstur: **`Cincang Halus (Minced) · Cincang Kasar (Chopped) · Finger Food Lunak`**.
      - Frekuensi & Rasio: **`3–4× utama + 1–2× selingan`** · **`50% ASI : 50% MPASI`** (`300 kkal/hari`).
      - **Kartu Penyelarasan Lintas Modul (`#D5F1E8` border `#12977A`, `rx: 16px`):** **`Ritme 3× Utama + 2× Selingan`** (Modul 2 & 4) berada tepat di dalam rentang anjuran IDAI **`3–4× Utama + 1–2× Selingan`**.
    - **Panel Kanan (Border `#1A2744`) — `Klarifikasi Volume Resmi IDAI (125 mL)`:**
      - Mangkuk ukur berhenti tepat di **`125 mL (½ Mangkuk 250 mL)`** — *"Tabel resmi IDAI 2018 & 2020 = 125 mL (bukan 125–200 mL)"*.
      - Penjelasan padat: *Energi naik ke 300 kkal/hari berkat frekuensi 3–4× & tekstur padat; bertahap menuju ¾ mangkuk (~187,5 mL) menjelang 12 bulan*.
- **Visual Hero:** `stage2-125ml-clarify-rhythm.svg` dengan penanda ritme `3× + 2×` mengunci di dalam rentang `3–4× + 1–2×` dan jarum ukur mangkuk mengunci tepat di `125 mL`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cincang halus, cincang kasar, dan finger food lunak"* → Baris tekstur kiri (`Minced · Chopped · Finger Food`) + badge `300 kkal · 50:50` menyala.
  - Saat VO: *"Ritme praktis tiga kali utama plus dua selingan... tepat di dalam rentang anjuran i-de-a-i di layar"* → Kartu penyelarasan Teal kiri memantul masuk mengunci `3×+2×` di dalam pita rentang `3–4× + 1–2×`.
  - Saat VO: *"patokan resmi i-de-a-i tetap di sekitar setengah mangkuk dulu ya, lalu pelan-pelan naik jelang setahun; kalorinya bertambah lewat frekuensi makan dan tekstur yang makin padat"* → Panel kanan menyala tegas pada garis ukur **`125 mL`** lalu panah halus bergeser naik ke `~¾ mangkuk (~187,5 mL) jelang 12 bln`.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menjelaskan klarifikasi dengan santai (*"tetap di sekitar setengah mangkuk dulu ya"*), panel kanan menampilkan detail presisi yang meluruskan kebingungan infografik internet: **`IDAI (2018 & 2020): 125 mL (½ mangkuk 250 mL) — bukan 125–200 mL`**, formula kenaikan energi **`200 → 300 kkal/hari = Frekuensi 3–4× + Tekstur Lebih Padat`**, serta kutipan mikro Booklet IDAI 2018 hal. 9 & 11 (`"3 hingga 4 kali makan dan 1 sampai 2 kali selingan"`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 9 & 11); IDAI (2020 — Tabel 1 = 125 mL)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kiri (ritme) ke kanan (klarifikasi `125 mL`). **Transisi keluar (`1:44.2–1:45.0`):** garis panah kanan `menjelang 12 bulan` menyapu layar membuka kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** `sfx_info_chime` saat kartu penyelarasan & kotak `125 mL` muncul; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Tahap 3 (12–23 Bulan): Meja Makan Keluarga & Keamanan Potongan
- **Timing & Act:** `1:45–2:11` (`26s` · frame `3150–3930`) · Act 2: Bedah Rinci Tahap 3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid lembut **Slate Tint** `#E8EBF2` + pita peringatan bawah **Coral Tint** `#FFE4E0`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `12–23 BLN` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`TAHAP 3 · USIA 12–23 BULAN (550 KKAL/HARI)`**.
  - **Baris Atas (`y: 230–560`) — 3 Kartu Target Harian (`#FFFFFF`, `rx: 20px`, border keliling `2px` `#12977A`, nol left-border stripe):**
    1. **Tekstur:** **`Makanan Keluarga`** — *Dimasak empuk & dipotong seperlunya (tidak perlu bubur terpisah)*.
    2. **Frekuensi:** **`3–4× Utama + 1–2× Selingan`** *(IDAI 2018 & PAHO/WHO 2003)*.
    3. **Volume & Energi:** **`150–250 mL`** *(¾–1 mangkuk 250 mL)* · **`550 kkal/hari`**.
  - **Baris Bawah (`y: 595–895`) — `family-table-safe-cuts.svg` (`#FFFFFF`, border keliling `2px` `#D93B3B`, `rx: 22px`):**
    - Label `Keamanan Bentuk Potongan Anti-Tersedak`:
      - Ikon `Scissors` + diagram buah bulat (anggur/tomat ceri/bakso/sosis) **dibelah empat memanjang**.
      - Ikon kubus sayur keras (wortel) dimasak **empuk**.
      - Stempel Crimson: **`NOL KACANG UTUH < 5 TAHUN`**.
- **Visual Hero:** `family-table-safe-cuts.svg` — animasi garis potong vertikal membelah empat bentuk bulat licin.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"makanan keluarga yang dimasak empuk... porsi naik menuju tiga perempat hingga satu mangkuk penuh sesuai detail di layar"* → 3 kartu atas pop-in berurutan menyoroti angka `3–4× + 1–2×`, `150–250 mL`, dan `550 kkal/hari`.
  - Saat VO: *"belah empat memanjang anggur, tomat ceri, bakso, atau sosis, masak sayur keras empuk, dan nol kacang utuh di bawah lima tahun"* → 3 ikon keamanan bawah menyala dengan stempel Crimson.
- **Detail Visual di Luar VO (Balanced Presentation):** Baris atas memaparkan angka presisi **`150–250 mL (¾–1 mangkuk 250 mL)`** dan **`550 kkal/hari`** (`3–4× utama + 1–2× selingan`) saat VO cukup memandu *"tiga perempat hingga satu mangkuk penuh sesuai detail di layar"*; baris bawah menampilkan diagram potongan geometris `Belah 4 Memanjang (Nol Bulat Utuh)` dan label rujukan keamanan `< 5 thn` (`NIAID 2017`) — kontras bersih dan mudah dipindai seketika.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2018 Leaflet ¾–1 mangkuk; 2020 = 150–250 mL · 550 kkal); NIAID (2017 — nol kacang utuh < 5 thn)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah. **Transisi keluar (`2:10.2–2:11.0`):** angka `550 kkal/hari` memanjang horizontal membentuk 3 batang rasio energi bertumpuk di atas panggung gelap Navy `s06`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_stamp_clear` pada `NOL KACANG UTUH < 5 THN`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Pergeseran Rasio Energi 70:30 — Jangan Sampai Terbalik!
- **Timing & Act:** `2:11–2:42` (`31s` · frame `3930–4860`) · Act 3: Kunci Anti-GTM Usia 1 Tahun
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Glow kontras **Slate** `#5B6B8F` (`opacity 0.16`) di kiri + **Teal** `#12977A` (`opacity 0.22`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `70 : 30` (`Fredoka 700 tabular-nums`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`PERGESERAN RASIO ENERGI HARIAN (IDAI 2020)`**.
  - Tengah (`y: 230–650`): `energy-ratio-flip-bars.svg` — 3 batang horizontal besar (`rx: 14px`, angka `tabular-nums`):
    1. **`6–8 Bln`:** `70% ASI/Susu` (Slate `#5B6B8F`) | `30% MPASI` (Teal `#12977A`) · `200 kkal`.
    2. **`9–11 Bln`:** `50% ASI/Susu` | `50% MPASI` · `300 kkal`.
    3. **`12–23 Bln`:** `30% ASI/Susu` | **`70% MPASI / MAKANAN KELUARGA`** (Teal bersinar) · `550 kkal`.
  - **Kartu Kutipan & Batas Susu di Bawah (`y: 685–925`, 2 kotak sejajar `#1A2744`, border keliling `2px`, nol left-border stripe):**
    - Kiri (border Star Yellow `#FCBF10`): *"Pada usia 12–23 bulan komposisinya 70% MPASI dan 30% ASI/susu, **jangan sampai terbalik**"* — `dr. Maria Galuh K. Sari, Sp.A (IDAI, 2020)`.
    - Kanan (border Coral `#FF5757`): **`Batas Susu Batita ≥ 12 Bln (Selaras Lesson 2.3):`** `500–600 mL/hari (IDAI 2015)` · batas konservatif **`< 500 mL/hari (ESPGHAN 2017)`** → cegah *overfeeding* susu & ADB.
- **Visual Hero:** `energy-ratio-flip-bars.svg` — transisi halus batang Teal meluas dari 30% ke 50% hingga mendominasi 70% penuh.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"dari dominan ASI, seimbang di sembilan bulan, hingga di usia setahun tujuh puluh persen energi datang dari makanan padat dan tiga puluh persen dari susu"* → Ketiga batang meluncur terisi berurutan (`70:30` → `50:50` → `30:70`) diikuti counter `200`, `300`, `550 kkal`.
  - Saat VO: *"Panduan i-de-a-i mengingatkan tegas, jangan sampai terbalik"* → Kotak kutipan kiri berkilau kuning.
  - Saat VO: *"Selaras Lesson dua titik tiga, jaga susu batita di batas aman pada layar agar tak memicu kenyang susu dan anemia"* → Kotak batas susu kanan menyala tegas menyorot **`500–600 mL/hari (IDAI)`** dan **`< 500 mL/hari (ESPGHAN)`**.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menghindari tumpukan akronim & angka ganda, kotak kanan menyajikan angka komparatif presisi lintas pedoman: **`IDAI (2015): 500–600 mL/hari`** berdampingan dengan **`ESPGHAN (2017): < 500 mL/hari`**, disertai sub-catatan mekanisme `Susu berlebih → lambung penuh cairan (overfeeding) → nafsu makan padat turun + risiko ADB` — seimbang, jernih, dan langsung mengikat Lesson `2.3`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020 — rasio 70:30); batas susu batita selaras Lesson 2.3 (IDAI 2015; ESPGHAN 2017)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke batang `70% MPASI`. **Transisi keluar (`2:41.2–2:42.0`):** batang `70% MPASI` membelah di tengah dan menyibak Color-block Slate `s07`.
- **Cue Musik & SFX:** 3× `sfx_bar_slide`; `sfx_info_chime` pada kutipan IDAI; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Pengingat Singkat Lesson 2.1: Gusi Kuat & *Gagging* vs *Choking*
- **Timing & Act:** `2:42–3:02` (`20s` · frame `4860–5460`) · Act 3: Percaya Diri & Aman Saat Naik Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal halus `#5B6B8F` (`opacity 0.25`) + 2 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AMAN` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`NAIK TEKSTUR AMAN TANPA TUNGGU GERAHAM (INGAT LESSON 2.1)`**.
  - `gums-and-gagging-panel.svg` — 2 kartu berdampingan (`770×610px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#12977A`) — `Gusi Kuat Melumat + Gagging (Wajar)`:**
      - Skema geometris dua lengkung gusi menekan kubus lunak hingga lumat (`Nol perlu tunggu geraham!`).
      - Chip `Volume2` Teal + gelombang suara aktif: **`Gagging (Hoek / Batuk Terdengar)`** — *Adaptasi wajar 2–3 hari awal saat lidah belajar mendorong makanan*.
    - **Kartu Kanan (Border `#D93B3B`) — `Choking (Tersedak · DARURAT)`:**
      - Chip `VolumeX` Crimson + garis gelombang datar: **`Senyap / Napas Tercekik · Tanpa Batuk Efektif`**.
      - Banner Crimson solid `#B82B2B` teks putih: **`KONDISI DARURAT · PERTOLONGAN PERTAMA SEGERA!`**.
- **Visual Hero:** `gums-and-gagging-panel.svg` dengan kontras gelombang akustik hidup vs datar.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Seperti dibahas di Lesson dua titik satu... gusi bayi kuat melumat makanan lunak matang"* → Animasi lengkung gusi melumat kubus lunak di kiri.
  - Saat VO: *"refleks hoek atau gagging yang masih bersuara atau batuk itu wajar"* → Gelombang akustik Teal berdenyut aktif.
  - Saat VO: *"tersedak atau choking yang senyap dan darurat"* → Kartu kanan + banner Crimson memantul tegas.
- **Detail Visual di Luar VO (Balanced Presentation):** Di kaki Kartu Kiri muncul *progressive micro-tip* dapur: `Jembatan transisi 2–3 hari pertama: padukan nasi tim lembek + lauk cincang berkuah kental agar mudah meluncur` (sesuai Tab 9–11 bln MDX), sedangkan Kartu Kanan menandai 2 indikator akustik visual cepat (`Suara/Batuk = Gagging → Tetap tenang` vs `Senyap/Tidak bisa batuk = Choking → Tindak darurat`) — tetap sangat lapang dan langsung aplikatif.
- **Sitasi Mikro (`source_on_screen`):** `Edukasi keselamatan transisi tekstur selaras Lesson 2.1 & IDAI (2018, 2020)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`3:01.2–3:02.0`):** ikon kubus lunak di kartu kiri melayang membesar menjadi sasaran Uji Penyet Dua Jari di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** `sfx_caution_pulse` singkat pada kata *choking*; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Coba di Rumah: Uji Penyet Dua Jari & Kalkulator Energi
- **Timing & Act:** `3:02–3:19` (`17s` · frame `5460–5970`) · Act 3: Aksi Praktis di Dapur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo hangat **Star Yellow Tint** `#FFF2C7` (`opacity 0.55`) di kiri + **Teal Tint** `#D5F1E8` (`opacity 0.5`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PRAKTIK` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`COBA DI RUMAH MINGGU INI`**.
  - `squish-test-calculator.svg` — 2 kartu interaktif sejajar (`770×540px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#FCBF10`) — `01 · Uji Penyet Dua Jari (9–11 Bln)`:** Animasi 2 kapsul jari geometris menekan kubus lauk/sayur kukus hingga pipih lembut → badge Teal **`Langsung Penyet Lumat = Aman untuk Gusi!`**.
    - **Kartu Kanan (Border `#12977A`) — `02 · Kalkulator Energi Interaktif`:** Miniatur UI `<Calculator mode="mpasi-energy" />` menampilkan tombol usia (`6–8` · `9–11` · `12–23` · `≥24`) + `illo-abacus.svg` → badge Navy **`Cek Target kkal, Frekuensi & mL Hari Ini`**.
- **Visual Hero:** Animasi kubus memipih lembut sinkron dengan tombol kalkulator usia berganti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Uji Penyet Dua Jari... langsung penyet lumat ditekan ibu jari dan telunjuk"* → Animasi tekanan lembut pada kubus kiri memipih.
  - Saat VO: *"kalkulator energi di halaman kursus"* → Miniatur kalkulator kanan menyala dan *scrubber* mengklik tab usia `6–8` → `9–11` → `12–23`.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu kiri menampilkan badge penanda gagal uji (`Masih keras / membal = kukus lebih lama sebelum disajikan`), sementara miniatur kalkulator di Kartu Kanan mensimulasikan perubahan otomatis angka `200 / 300 / 550 kkal` + chip kecil `Tersedia juga di menu Alat Praktik (termasuk ≥ 24 bln)` — memperkaya utilitas visual tanpa perlu dibacakan panjang di VO.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia Kalkulator MPASI Interaktif di halaman Lesson 3.2 & menu Alat Praktik (tabel IDAI 2018 & 2020)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`3:18.2–3:19.0`):** bingkai kalkulator membesar dan terbelah menjadi 3 kartu peringatan putih di atas panggung Alert Crimson `s09`.
- **Cue Musik & SFX:** `sfx_squish_soft` pada animasi tekanan; `sfx_wood_tick` pada kalkulator; perkusi berhenti masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Sp.A Saat Kesulitan Naik Tekstur? (Blok Alert Crimson)
- **Timing & Act:** `3:19–3:37` (`18s` · frame `5970–6510`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `Sp.A` (`Fredoka 700`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`KAPAN HARUS KE Sp.A SAAT KESULITAN NAIK TEKSTUR?`**.
  - 3 kartu vertikal sejajar (`510×490px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    1. **Kartu 1 (`AlertTriangle`):** **`Batuk Hebat / Suara Basah / Tersedak Berulang`** — *"Setiap kali mencoba makanan padat lembut; napas tampak terengah"*.
    2. **Kartu 2 (`Clock`):** **`Muntah Terus / Tolak Total Tekstur > 10–12 Bln`** — *"Butuh evaluasi keterampilan oromotor dan menelan"*.
    3. **Kartu 3 (`Scale`):** **`Berat Badan Melambat / Turun`** — *"Karena anak hanya mau cairan atau bubur sangat encer"*.
- **Visual Hero:** 3 kartu klinis bersih dengan ikon Lucide 2px Crimson.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"batuk hebat, suara basah, atau tersedak berulang"* → Kartu 1 pop-in.
  - Saat VO: *"muntah terus-menerus atau tolak total tekstur lewat sepuluh sampai dua belas bulan"* → Kartu 2 pop-in, **`> 10–12 bln`** bold.
  - Saat VO: *"berat badan melambat karena hanya mau cairan"* → Kartu 3 pop-in.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah header muncul pita penenang tipis `#FDECEC` teks `#B82B2B`: `Adaptasi normal butuh beberapa hari hingga 1–2 minggu — namun segera periksa bila muncul 1 dari 3 tanda berikut`, plus sub-tag tindakan evaluasi di kaki tiap kartu (`Cek jalur napas & menelan` · `Evaluasi oromotor Sp.A` · `Audit grafik kurva BB`) — seimbang dan menenangkan.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis oromotor & menelan — konsultasi Dokter Spesialis Anak (Sp.A)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`3:36.2–3:37.0`):** 3 kartu melakukan **3D flip** (`rotateY 0→180deg`) membuka mangkuk ukur `125 mL` di atas panggung Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; 3 ketukan lembut; *warm D-Major swell* menyambut `s10`.

---

### Scene `s10` — Ringkasan & Jembatan ke Lesson 3.3
- **Timing & Act:** `3:37–3:54` (`17s` · frame `6510–7020`) · Act 4: Penutup & Jembatan Lesson 3.3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 15%, **Coral** `#FF5757` 10%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.3` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` Kidomido (`56×56px`).
  - Tengah-atas (`y: 175`): 3 badge angka presisi sejajar (`6–8 Bln · 200 kkal` → `9–11 Bln · 300 kkal` → `12–23 Bln · 550 kkal`) + pill Star Yellow **`70% Padat : 30% Susu (12–23 Bln)`**.
  - Tengah-bawah (`y: 540`): `next-lesson-density-bridge.svg` — dua kartu langkah berikutnya (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Kerjakan Kuis Lesson 3.2`** (`4 pertanyaan cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Lanjut Lesson 3.3 →`** — *Kepadatan Energi & Komposisi Menu (Isi Mangkuk 125 mL)*.
- **Visual Hero:** Mangkuk `125 mL` di kartu kanan terpecah manis menjadi 3 cincin warna makronutrien (Karbo, Lemak, Protein).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"peta tiga tangga tekstur, takaran mangkuk, dan kunci rasio tujuh puluh persen padat"* → 3 badge angka (`200 · 300 · 550 kkal` + `125 mL / 150–250 mL`) & pill `70:30` menyala serempak.
  - Saat VO: *"Kerjakan kuis di bawah, lalu lanjut ke Lesson tiga titik tiga tentang kepadatan energi"* → Kartu kiri lalu kartu kanan `Lesson 3.3` menyala terang.
- **Detail Visual di Luar VO (Balanced Presentation):** Tiga badge rangkuman atas menyematkan angka eksak (`200 kkal · 125 mL`, `300 kkal · 125 mL`, `550 kkal · 150–250 mL`) sebagai *cheat-sheet* cepat di layar saat VO menutup secara hangat tanpa mengulang angka, diikuti pratinjau 3 cincin makronutrien (`Karbo · Protein · Lemak + Panduan Gula/Garam`) di kartu `Lesson 3.3`.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 3.3)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `3:54`.
- **Cue Musik & SFX:** *Warm D-Major resolve* berakhir bersih di `3:54`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Target energi MPASI harian: **`200 kkal/hari` (6–8 bln)**, **`300 kkal/hari` (9–11 bln)**, **`550 kkal/hari` (12–23 bln)** | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy` (`edukasi_klinis`) | Harmonisasi PAHO/WHO 2003 & WHO 2023 tampil eksak di layar (nol kontradiksi), VO memandu natural |
| Rasio energi harian: **`70% ASI : 30% MPASI` (6–8 bln)** → **`50:50` (9–11 bln)** → **`70% MPASI : 30% ASI/susu` (12–23 bln)** | Ya | `idai-2020-nutrisi-batita` (`edukasi_klinis`) | Kutipan resmi IDAI 2020: *"jangan sampai terbalik"* |
| **Porsi 9–11 bulan tabel resmi IDAI = `~125 mL` (½ mangkuk 250 mL)** — bukan `125–200 mL` | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita` (`edukasi_klinis`) | **WAJIB:** Jangan mengatribusikan `125–200 mL` ke tabel resmi IDAI; VO menjelaskan santai *"tetap di sekitar setengah mangkuk dulu ya"* dan layar menampilkan klarifikasi eksak `125 mL (bukan 125–200 mL)` |
| Frekuensi makan: **`2–3×` utama (6–8 bln)**, **`3–4×` utama (9–11 & 12–23 bln)** + **`1–2×` selingan** (selaras ritme praktis `3× utama + 2× selingan` di Modul 2 & 4) | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita` (`edukasi_klinis`), PAHO/WHO (2003) | `1–2× selingan` wajib dikutip bersama Booklet IDAI 2018 & PAHO/WHO 2003 (tidak tercetak di Tabel 1 IDAI 2020) |
| Volume 6–8 bln **`2–3 sdm → 125 mL`**; volume 12–23 bln **`150–250 mL` (¾–1 mangkuk 250 mL)** | Ya | `idai-2018-mpasi-booklet` (Leaflet: ¾–1 mangkuk), `idai-2020-nutrisi-batita` (`150–250 mL`) | Eksak sesuai kedua sumber primer |
| Batas susu batita ≥ 12 bln: **`500–600 mL/hari` (IDAI 2015)** atau batas konservatif **`< 500 mL/hari` (ESPGHAN)** | Ya | Konsistensi Lesson `2.3` (`idai-2015-gtm`, `espghan-2017-cf`) | **WAJIB:** Rujuk Lesson `2.3`, dan abaikan contoh pelengkap `2–3 gelas × 250 mL` (= 750 mL) di paragraf IDAI 2020 |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menyebut rentang `125–200 mL` sebagai angka tabel resmi IDAI untuk usia 9–11 bulan tanpa klarifikasi — angka terverifikasi Tabel IDAI (2018 & 2020) adalah **`125 mL` (½ mangkuk 250 mL)**.
2. **DILARANG** mengutip *"2–3 gelas susu (500–750 mL)"* dari paragraf contoh IDAI (2020) — pertahankan batas susu batita selaras Lesson `2.3` (**`500–600 mL/hari` IDAI 2015** atau **`< 500 mL/hari` ESPGHAN**).
3. **DILARANG** menyisipkan studi kohort jendela tekstur yang tidak ada di MDX `3.2` (cukup rujuk ringkas ke Lesson `2.1`) atau memakai nama tes tekstur lama — selalu gunakan **`Uji Penyet Dua Jari`**.
4. **DILARANG** menampilkan anggur/tomat ceri/bakso utuh atau kacang utuh sebagai contoh *finger food* aman bagi batita (`< 5 tahun` nol kacang utuh!).
5. **DILARANG** menyebut merek komersial (merek mangkuk, *food maker*, biskuit bayi, keju, atau susu).
6. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan dan Star Yellow `#FCBF10` di tengah-bawah, plus angka hantu `70:30` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · LESSON 3.2` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris):
    - Baris 1: **`TANGGA TEKSTUR`** (`#FCBF10`)
    - Baris 2: **`& TAKARAN PORSI`** (`#FFFFFF`)
    - Baris 3: **`6–23 BULAN`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `200 → 300 → 550 kkal · Porsi 125 mL · Rasio 70:30`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero `three-step-texture-ladder.svg` (3 anak tangga bercahaya + mangkuk ukur `125 mL` dan pita `70% MPASI`).
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-02-tangga-tekstur-porsi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Peta Lengkap 3 Tahap Usia: 6–8, 9–11, dan 12–23 Bulan` | `<Timestamp t="0:22" label="Peta 3 Anak Tangga 200/300/550 kkal & Harmonisasi WHO 2023" />` | Sebelum `<TextureLadder />` dan tabel rangkuman |
| `<Callout type="info" title="Catatan Akurasi Angka: Porsi 9–11 Bulan...">` | `<Timestamp t="1:13" label="Penyelarasan Ritme 3×+2× & Klarifikasi Porsi 125 mL IDAI (9–11 Bln)" />` | Penjelasan presisi `125 mL` IDAI & penyelarasan ritme makan |
| `## Pergeseran Rasio Energi 6–23 Bulan: Jangan Sampai Terbalik di Usia 1 Tahun!` | `<Timestamp t="2:11" label="Rasio 70:30 → 50:50 → 30:70 & Batas Susu Batita (Selaras Lesson 2.3)" />` | Sebelum rincian pergeseran rasio energi & batas susu |
| `## Panduan Praktis Naik Tekstur Tanpa Drama di Dapur` | `<Timestamp t="0:45" label="Teknik Dapur 6–8, 9–11 & 12–23 Bln (Sendok Miring, 75:25, Potongan Aman)" />` | Sebelum `<Tabs>` tahapan tekstur |
| `<Callout type="tip" title="Coba di Rumah: Uji Penyet Dua Jari Sebelum Menyajikan">` | `<Timestamp t="3:02" label="Uji Penyet Dua Jari & Cara Pakai Kalkulator Energi" />` | Sebelum `<Callout type="tip">` dan tautan kalkulator energi |
| `<Callout type="doctor" title="Kapan Harus ke Dokter Saat Kesulitan Naik Tekstur?">` | `<Timestamp t="3:19" label="3 Tanda Evaluasi Sp.A Saat Kesulitan Naik Tekstur" />` | Blok Alert Crimson keselamatan oromotor |
