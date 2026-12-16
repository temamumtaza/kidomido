# Production Brief — Lesson 1.1: Apa itu GTM? Normal vs Bermasalah (`l-1-1`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido — **DILARANG** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-1` · Modul 1 — Lesson `1.1`: **Apa itu GTM? Normal vs Bermasalah** |
| **Sumber MDX & Evidence** | [01-01-apa-itu-gtm.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-01-apa-itu-gtm.mdx) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C01`, `M1-C02`) |
| **Target Durasi** | **3:35** (`215 detik` · `6.450 frame` pada 30 fps) |
| **Jumlah Kata VO** | **471 kata** (`videos/l-1-1/vo-script.txt`) · Ritme **~131,4 WPM** (hangat, mengalir natural seperti presenter) |
| **Jumlah Scene** | **9 scene** (`s01`–`s09`) dalam 3 Act |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO memandu alur cerita dan analogi dengan bahasa lisan yang ringan serta empatik (tanpa membacakan kaku deretan nama penulis, tahun, atau jumlah artikel jurnal); sementara visual menyajikan sumber & tahun lengkap (`IDAI 2015`, `RSA UGM 2025`, `Dovey 2008`, `Lafraire 2016`, `Torres 2020 · 19 studi`, `Del Campo 2024 · 142 artikel`), rentang angka spesifik, contoh kalimat mikro, dan spektrum 3 zona secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) sehingga tetap **bold kinetik, lega, anti-slide PPT, dan anti-website**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | **Relatable & Hentikan Panik** (`s01`) → **Kejelasan Definisi Ilmiah (Analogi Demam)** (`s02–s04`) → **Lega Memahami Fase Evolusioner *Food Neophobia*** (`s05–s06`) → **Berdaya di 60 Detik Pertama & Pengamatan 3 Hari** (`s07–s09`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & Zona Wajar** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Masalah & Penolakan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Zona *Food Neophobia* & Sorotan** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Klasifikasi Ilmiah & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Zona 3 GTM Bermasalah & Rujukan** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark Kidomido (`s01`, `s09`).
   - `illo-bowl.svg` — Motif dasar mangkuk & sendok (`s01`, `s02`, `s07`).
   - `illo-sprout.svg` — Motif daun/sayuran baru untuk perisai *food neophobia* (`s05`).
   - `illo-journal.svg` — Referensi catatan pengamatan 3 hari (`s08`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `fever-thermometer.svg` — Termometer klinis datar dengan skala merah-kuning (`s02`).
   - `analysis-funnel-dual.svg` — Corong pemilah dua cabang (*Inappropriate Feeding Practice* vs *Faktor Fisik/Medis*) (`s04`).
   - `brain-shield-timeline.svg` — Perisai pelindung geometris + garis waktu usia `18–24 bln → 2–5 thn → 2–6 thn` (`s05`).
   - `spectrum-ruler-3zone.svg` — Bilah spektrum 3 zona proporsional (Teal / Star Yellow / Alert Crimson) (`s06`).
   - `stopwatch-60s.svg` — Stopwatch datar `00:60` dengan busur progres detik (`s07`, `s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `thermometer`, `help-circle`, `clock`, `layers`, `alert-circle`, `shield-check`, `timer`, `tag`, `eye`, `stethoscope`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca — Putri) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* | Dieja lembut, bukan *"getem"* |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai di VO agar tidak dibaca *"idai"* |
| **pocketing** | *"po-ke-ting"* | Diucapkan santai setelah *"mengemut atau"* |
| **food neophobia** | *"fud ne-o-fo-bi-a"* | Pelafalan ilmiah jernih & ramah |
| **familier** | *"fa-mi-li-er"* | Baku KBBI |
| **Lesson satu titik dua** | Dieja utuh Bahasa Indonesia | TTS-safe tanpa tanda angka desimal |
| **RSA UGM / inappropriate feeding practice** *(on-screen)* | Tampil detail di visual; VO menggunakan istilah natural Bahasa Indonesia | Menjaga VO luwes seperti presenter |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter & mentor parenting ilmiah yang hangat, santai, jernih, dan penuh empati — berbicara natural di depan layar grafis interaktif sehingga orang tua merasa *"oh, masuk akal banget!"* tanpa terasa seperti mendengarkan pembacaan makalah.
- **Sapaan Wajib:** **"Bunda, Ayah"** / **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~131 WPM** — mengalir santai dengan jeda mikro `0.3–0.5s` saat berpindah daftar 5 perilaku (`s03`) dan saat menunjuk perbandingan 3 zona di layar (`s06`) agar mata penonton sempat menyerap detail visual.
- **Dinamika Emosi:**
  - `s01`: Ringan, akrab, menyentuh pengalaman harian di meja makan.
  - `s02–s04`: Jernih, melegakan, tidak menghakimi saat menjelaskan analogi demam dan penyebab tersering dari cara memberi makan.
  - `s05–s06`: Penuh rasa ingin tahu yang hangat saat menjelaskan *"sistem keamanan bawaan otak"*, lalu tenang dan terstruktur saat mengarahkan pandangan ke 3 zona di layar.
  - `s07–s08`: Sigap namun lembut pada *"enam puluh detik pertama"* dan latihan 3 hari; mantap pada pengingat konsultasi Dokter Spesialis Anak.
  - `s09`: Hangat, membangun rasa ingin tahu ke Lesson 1.2.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-1-1/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-1-1/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, santai, jernih, dan empatik saat memandu orang tua di depan layar visual interaktif — bukan gaya membaca laporan atau jurnal kaku. Tempo nyaman sekitar 131 kata per menit, beri jeda mikro alami saat menyebut lima perilaku dan saat membedakan neophobia dengan GTM bermasalah. Eja akronim secara natural Indonesia: GTM dibaca ge-te-em, i-de-a-i mengalir lembut. Lafalkan food neophobia (fud ne-o-fo-bi-a), pocketing (po-ke-ting), dan familier secara jernih dan tidak kaku."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Curious Calm Acoustic Explainer* — **96–100 BPM**, tangga nada mayor cerah lembut (mis. C mayor atau D mayor), memberi kesan rasa ingin tahu yang tenang dan terarah.
- **Instrumen:** Pizzicato string/plucked acoustic guitar halus, felt piano hangat, marimba kayu lembut, dan *soft shaker* ringan mulai `s03`.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** di bawah VO (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Act (`1:26`, `2:22`) & Outro (`3:31–3:35`):** Naik lembut ke **`-10 dB`** (`data-volume="0.34"` s.d. `"0.40"`).
  - **Saat rujukan Dokter Spesialis Anak di ujung `s08`:** Perkusi melandai 2 detik agar pesan klinis terdengar bersih.

### Palet SFX Mikro Halus
- `sfx-spoon-hover.wav` — Sentuhan sendok halus saat berhenti di udara (`s01`, `-20 dB`).
- `sfx-soft-whoosh.wav` — Transisi iris/split/ribbon (`-18 dB`).
- `sfx-wood-pop.wav` — Ketukan kayu hangat saat 5 stempel IDAI & 3 kartu zona muncul (`-18 dB`).
- `sfx-pencil-strike.wav` — Goresan coret lembut saat membatalkan label *"Anak Nakal"* dan pill paksaan (`-16 dB`).
- `sfx-shield-chime.wav` — Harmoni kaca/marimba lembut saat perisai *food neophobia* aktif (`s05`, `-17 dB`).
- `sfx-tick-60s.wav` — 4 klik stopwatch mekanik halus (`s07`, `-22 dB`).
- `sfx-check-bell.wav` — Nada dua tangga saat 3 ceklis latihan 3 hari tercentang (`s08`, `-16 dB`).
- `sfx-card-flip.wav` — Balik kertas halus di `s08 → s09` (`-18 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik 100% dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/vo-script.txt).

### [s01 · 0:00–0:20] Pembuka — Minggu Lalu Lahap, Hari Ini Menolak *(44 kata)*
`[akrab, ringan, empatik]`  
Bunda, Ayah, pernah nggak? Minggu lalu **nasi dan lauknya** habis lahap, eh hari ini begitu ditambah **brokoli baru**, mulut si kecil langsung **menutup rapat**. `[jeda 0.4s]` Sebelum buru-buru bilang ia susah makan, yuk kita samakan dulu: **GTM itu apa, sih**, dan kapan menolak makan masih **wajar**? `[jeda 0.4s]`

### [s02 · 0:20–0:41] Analogi Demam — GTM Itu Sinyal, Bukan Penyakit *(47 kata)*
`[jernih, menenangkan]`  
Menurut **Ikatan Dokter Anak Indonesia**, GTM atau Gerakan Tutup Mulut **bukan nama penyakit**, apalagi tanda **anak nakal**. `[jeda 0.3s]` Bayangkan saja seperti **demam**. Demam kan cuma sinyal, bukan penyakitnya sendiri. GTM juga begitu: ia **tanda** ada pemicu di baliknya. Jadi jangan berhenti di labelnya ya, kita **cari tahu penyebabnya**. `[jeda 0.4s]`

### [s03 · 0:41–1:06] Lima Perilaku IDAI + Catatan Klinis Mengemut *(55 kata)*
`[terstruktur, ritmis, beri jeda mikro antar-butir]`  
Mengacu ke **i-de-a-i**, ada **lima perilaku** GTM pada batita: **mulut mengatup rapat**, **kepala dipalingkan**, **menangis**, **menyemburkan**, dan **melepeh makanan**. `[jeda 0.4s]` `[nada tambahan jujur & teliti]` Di luar lima itu, ada satu kebiasaan lain yang sering banget ditemui di rumah, yaitu **mengemut** atau **pocketing**. Makanan cuma ditahan di mulut tanpa dikunyah, biasanya karena **otot mulut**, **tekstur belum pas**, **bosan**, atau **sudah kenyang**. `[jeda 0.4s]`

### [s04 · 1:06–1:27] Akar Tersering Menurut IDAI — Cara Memberi Makan vs Kondisi Fisik *(46 kata)*
`[melegakan, hangat]`  
Kabar baiknya, temuan **i-de-a-i** menunjukkan penyebab GTM **tersering** pada batita bukan penyakit langka, melainkan **cara memberi makan yang belum sesuai usia**. Misalnya **jadwal acak**, **tekstur telat naik**, atau **suasana makan yang tegang**. `[jeda 0.4s]` `[seimbang, waspada tenang]` Meski begitu, **kondisi fisiknya** tetap perlu kita cek: **tumbuh gigi**, **sariawan**, **sembelit**, atau **anemia**. `[jeda 0.4s]`

### [s05 · 1:27–1:54] Food Neophobia — Sistem Keamanan Bawaan Otak Anak *(59 kata)*
`[penuh rasa ingin tahu, menghangatkan]`  
Nah, nggak semua penolakan makan itu tanda bahaya, Bunda, Ayah. Ada fase normal bernama **food neophobia**, yaitu sikap hati-hati alami pada **makanan baru**. `[jeda 0.3s]` Banyak riset melihatnya sebagai **sistem keamanan bawaan otak**, supaya anak nggak asal memasukkan sembarang benda ke mulut. Fase ini mulai menguat di usia **delapan belas sampai dua puluh empat bulan**, saat si kecil makin lancar berjalan. `[jeda 0.4s]`

### [s06 · 1:54–2:23] Peta Spektrum 3 Zona — Fluktuasi, Neophobia, atau Bermasalah? *(64 kata)*
`[jelas, presenter mengarahkan pandangan ke 3 zona di layar]`  
Riset menunjukkan fase ini wajar terjadi di usia **dua sampai enam tahun**, puncaknya di **dua sampai lima tahun**, lalu pelan-pelan mereda. **Selera makan naik-turun sesekali** juga masih wajar. `[jeda 0.4s]` Bedanya bisa Bunda dan Ayah lihat di layar: pada **neophobia**, yang ditolak cuma **makanan baru**, menu **familier** tetap mau. `[jeda 0.3s]` Pada **GTM bermasalah**, menu **baru dan lama** sama-sama ditolak, sampai variasi gizi menyempit atau berat badan melambat. `[jeda 0.4s]`

### [s07 · 2:23–2:46] 60 Detik Pertama — Respons Kita Menentukan *(51 kata)*
`[sigap namun lembut]`  
Hati-hati ya, fase yang tadinya normal bisa memanjang kalau reaksi kita di **enam puluh detik pertama** keliru. Misalnya **memaksa sendok masuk**, atau kapok lalu **berhenti menyajikan sayur** itu selamanya. `[jeda 0.4s]` Pesan **i-de-a-i** sederhana: saat si kecil memalingkan kepala, **tetap tenang**. Biarkan makanan baru hadir di piring, lalu **tawarkan lagi nanti tanpa memaksa**. `[jeda 0.4s]`

### [s08 · 2:46–3:14] Coba di Rumah — Latihan Pengamatan Tenang 3 Hari *(61 kata)*
`[praktis, mengajak bertindak ringan]`  
Minggu ini, coba pengamatan tenang selama **tiga hari**. Satu, **stop menyebut anak susah makan** di depan si kecil. Dua, **amati polanya**: yang ditolak cuma menu baru, atau menu kesukaannya juga? Tiga, **latih jeda enam puluh detik pertama**: **tarik napas**, **jaga ekspresi netral**, lalu **tawarkan lagi tanpa memaksa**. `[jeda 0.4s]` `[mantap, peduli]` Kalau penolakan menetap, nyeri menelan, atau berat badan turun, segera ke **Dokter Spesialis Anak**. `[jeda 0.4s]`

### [s09 · 3:14–3:35] Penutup & Jembatan ke Lesson 1.2 *(44 kata)*
`[hangat, memotivasi ke langkah berikutnya]`  
Sekarang kacamata kita makin jernih: **GTM itu cara si kecil menyampaikan sesuatu**, bukan tanda ia membangkang. `[jeda 0.3s]` Di **Lesson satu titik dua** nanti, kita bedah **tiga jebakan pengasuhan** yang tanpa sadar paling sering bikin GTM makin panjang. Yuk, lanjut ke simulasi dan kuis di bawah. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

### Scene `s01` — Pembuka: Minggu Lalu Lahap, Hari Ini Menolak
- **Timing & Durasi + Act/Beat:** `0:00–0:20` (`20s` · frame `0–600`) · **Act 1: Menyamakan Definisi GTM** · Beat 1 (Hook & Pertanyaan Utama).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Dual Mesh Glow: Radial glow Teal `#12977A` (`opacity 0.20`, kiri-bawah) + Coral `#FF5757` (`opacity 0.16`, kanan-atas).
  3. Lapisan Kedalaman: Teks hantu `"01.1 · GTM"` (`Fredoka 700 tabular-nums`, `270px`, putih `opacity 0.06`, horizontal tengah).
- **Komposisi Layar (`1920×1080`):** Kiri-atas (`x: 96, y: 72`): badge kecil `MODUL 1 · LESSON 1.1` + `logo-mark.svg` di kanan-atas. Pusat (`x: 960, y: 410`): mangkuk & sendok hero. Bawah (`y: 670..895`): 2 slab pill judul bertumpuk dengan kemiringan berlawanan + 3 tag subtopik.
- **Visual Hero:** Flat-vector `illo-bowl.svg` (`300×300px`) dengan sendok geometris datar datang dari kanan (`x: +140 → +26`) lalu berhenti mendadak dengan getaran halus `±3px` di depan mangkuk (tanpa wajah manusia), ditemani 3 garis tanda jeda Star Yellow `#FCBF10`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "nasi dan lauknya habis lahap ... brokoli baru"` (`0:03.0`) → Mangkuk terbit lembut; potongan brokoli hijau hadir lalu sendok mengerem seketika di udara.
  - `Saat VO: "GTM itu apa, sih"` (`0:13.2`) → Slab pill miring `-2.5deg` Kidomido Red `#FF5757` (teks putih `Fredoka 700 · 74px`): `"Apa itu GTM?"` masuk dinamis (`back.out(1.5)`).
  - `Saat VO: "menolak makan masih wajar"` (`0:16.8`) → Pill miring `+2deg` Teal `#12977A` (`Fredoka 600 · 44px`, putih): `"Normal vs Bermasalah"` memantul tepat di bawah kanan.
- **Detail Visual di Luar VO (Balanced Presentation):** Di samping mangkuk muncul 2 tag konteks mikro bergantian (*spotlight*): `Minggu Lalu · Nasi & Sup Ayam (✓)` → `Hari Ini · + Brokoli Kukus Baru (Mulut Mengatup)` (`Skenario Batita 20–24 Bulan`); lalu di kaki layar muncul 3 mikro-chip peta isi Lesson 1.1 (`Definisi IDAI 2015` · `Food Neophobia` · `Spektrum 3 Zona`) secara bertahap agar penonton langsung melihat struktur materi dengan lapang.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka Lesson 1.1).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:19.2–0:20.0`):** Kepala sendok berayun ke tengah lalu melingkar membesar (`scale: 1 → 22`, fill `#F6F7F4`) menjadi **iris wipe** terang membuka `s02`.
- **Cue Musik & SFX:** `0:00` BGM intro `0.34`, duck ke `0.18` di `0:00.6`. `0:05.2` `sfx-spoon-hover.wav`; `0:13.2` & `0:16.8` `sfx-wood-pop.wav`; `0:19.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Analogi Demam: GTM Itu Sinyal, Bukan Penyakit
- **Timing & Durasi + Act/Beat:** `0:20–0:41` (`21s` · frame `600–1230`) · **Act 1** · Beat 2 (Reframing Definisi IDAI).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2` (`spacing 36px`).
  3. Lapisan Kedalaman: Teks hantu `"GEJALA"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 118px`): slab pill miring Teal `"GTM = Gejala Perilaku"` + stempel Coral kecil `"Anak Nakal"` di kanan atas yang dicoret. Tengah (`y: 330..770`): persamaan visual `Kiri (Termometer Demam) ≈ Kanan (Mangkuk + Tanda Tanya)` dengan simbol `≈` besar di pusat (`x: 960`).
- **Visual Hero:**
  - Kiri (`x: 220..740`): Kartu putih (`520×420px`, `rx: 28px`, tanpa left-border stripe) berisi `fever-thermometer.svg` (batang merkuri naik `#FF5757` + `#FCBF10`) dan label `"DEMAM · Gejala, telusuri penyebabnya"`.
  - Tengah (`x: 960, y: 540`): Simbol `≈` raksasa (`Fredoka 700 · 150px`, Navy `#1A2744`).
  - Kanan (`x: 1180..1700`): Kartu putih berisi `illo-bowl.svg` + chip ikon Lucide `help-circle` dalam `#D5F1E8` dan label `"GTM · Perilaku penolakan, telusuri pemicunya"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bukan nama penyakit"` (`0:23.0`) → Slab pill miring `-2.5deg` Teal `"GTM = Gejala Perilaku, Bukan Penyakit Tunggal"` masuk di puncak.
  - `Saat VO: "apalagi tanda anak nakal"` (`0:26.0`) → Stempel Coral `"Anak Nakal"` muncul singkat lalu dicoret diagonal tegas oleh garis Teal.
  - `Saat VO: "Bayangkan saja seperti demam"` (`0:28.5`) → Kartu Termometer terbit dari kiri, simbol `≈` berdenyut di tengah, Kartu Mangkuk terbit dari kanan.
  - `Saat VO: "jangan berhenti di labelnya ya, kita cari tahu penyebabnya"` (`0:35.8`) → Pita bawah Slate tint `#E8EBF2`: `"Berhenti di Label → Mulai Menelusuri Pemicu"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di dalam 2 kartu persamaan muncul baris anotasi mikro bertahap (*progressive reveal*): Kartu Kiri (`Sebab beragam: virus ringan · tumbuh gigi · infeksi`), Kartu Kanan (`Pemicu beragam: praktik makan · fase usia · kondisi fisik`), serta rujukan dokumen penuh pada footer (`Hanindita, Widjaja, Hidayati & Irawan — IDAI, 4 Juli 2015, merujuk konsensus UKK NPM IDAI 2014`) sehingga presisi ilmiah terjaga sementara VO tetap mengalir santai.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, warna `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: IDAI — Hanindita, Widjaja, Hidayati & Irawan (2015), merujuk konsensus UKK NPM IDAI (2014)"` — tampil sejak `0:21.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`0:40.2–0:41.0`):** Simbol `≈` di pusat memanjang vertikal (`scaleY: 1 → 14`) membentuk garis pembelah tegak lalu membuka kanvas ke kiri-kanan menyingkap panggung gelap `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:26.4` `sfx-pencil-strike.wav`; `0:28.5` `sfx-wood-pop.wav`; `0:40.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Lima Perilaku IDAI + Satu Catatan Klinis Mengemut
- **Timing & Durasi + Act/Beat:** `0:41–1:06` (`25s` · frame `1230–1980`) · **Act 1** · Beat 3 (Presisi Definisi Operasional `M1-C01`).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Glow: Radial glow Coral `#FF5757` (`opacity 0.16`, di belakang grup 5 perilaku) + Slate `#45557A` di panel bawah.
  3. Lapisan Kedalaman: Angka hantu `"05 + 1"` (`Fredoka 700 tabular-nums`, `310px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Zona atas (`y: 105..615`): grup `"TERCANTUM TERTULIS DI ARTIKEL IDAI (2015)"` berisi 5 stempel kartu miring `-2deg` dalam grid 3 atas + 2 bawah terpusat. Garis pemisah putus-putus horizontal (`y: 662px`, Slate `#5B6B8F`). Zona bawah (`y: 702..935`): panel terpisah beraksen Slate `#E8EBF2` khusus `"DI LUAR 5 BUTIR TEKS IDAI · OBSERVASI KLINIS DI RUMAH"`.
- **Visual Hero:**
  - **5 Stempel Miring IDAI (putih / Navy-cerah, tanpa left-border stripe, badge nomor `tabular-nums` Coral `#FF5757`):**
    1. `01 · Mengatupkan Mulut Rapat`
    2. `02 · Memalingkan Kepala`
    3. `03 · Menangis`
    4. `04 · Menyemburkan Makanan`
    5. `05 · Melepehkan Makanan`
  - **Kartu Terpisah di Bawah (Permukaan Slate Tint `#E8EBF2`, teks Navy, chip ikon Lucide `info` dalam `#FFF2C7`):** `"Mengemut (Pocketing)"` — subteks `Poppins 500 · 24px`: `"Observasi klinis di luar 5 butir teks IDAI 2015 · Menahan makanan di pipi/mulut tanpa dikunyah atau ditelan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lima perilaku GTM pada batita"` (`0:43.0`) → Label grup atas menyala.
  - `Saat VO: "mulut mengatup rapat, kepala dipalingkan, menangis, menyemburkan, dan melepeh makanan"` (`0:45.2–0:51.5`) → Kelima stempel muncul satu per satu tepat pada tiap kata (`stagger` tersinkronisasi VO, `back.out(1.4)`).
  - `Saat VO: "Di luar lima itu ... mengemut atau pocketing"` (`0:53.8`) → Garis putus-putus tergambar dari kiri ke kanan, lalu kartu bawah Slate tint terangkat rapi menegaskan pemisahan sumber.
  - `Saat VO: "otot mulut, tekstur belum pas, bosan, atau sudah kenyang"` (`0:59.5`) → 4 mikro-chip penyebab di kanan kartu bawah menyala berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah label grup atas tertera kredit sumber spesifik **`IDAI (4 Juli 2015) — Hanindita dkk.`** dan setiap kartu nomor `01–05` menampilkan 1 frasa mikro operasional (mis. `01 · Menutup rapat saat sendok mendekat`, `05 · Mengeluarkan setelah masuk mulut`) yang muncul tipis tanpa menambah keramaian. Di panel bawah yang dipisahkan garis putus-putus, 4 mikro-chip (`Oromotor`, `Tekstur`, `Bosan`, `Tidak Lapar`) plus tag `Bedah detail di Modul 2` menyorot bergantian (*spotlight*) menjaga pemisahan ketat antara daftar tertulis IDAI 2015 dan observasi klinis mengemut.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: IDAI, 2015 (5 perilaku tertulis); mengemut/pocketing dipisahkan sebagai observasi klinis & oromotor"` — tampil `0:42.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: 0 → -12px`. **Transisi keluar (`1:05.2–1:06.0`):** Kelima stempel IDAI dan kartu mengemut tersedot secara magnetis ke titik pusat bawah (`x: 960, y: 860`), membentuk **corong analisis** yang membuka panggung Slate `s04`.
- **Cue Musik & SFX:** BGM `0.18` (shaker lembut mulai aktif). 5 ketukan ritmis `sfx-wood-pop.wav` (`0:45.2`–`0:51.5`); `0:54.5` `sfx-wood-pop.wav` (nada sedikit lebih hangat); `1:05.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Akar Tersering Menurut IDAI: Cara Memberi Makan vs Kondisi Fisik
- **Timing & Durasi + Act/Beat:** `1:06–1:27` (`21s` · frame `1980–2610`) · **Act 1** · Beat 4 (Akar Penyebab Utama vs Faktor Fisik).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Garis Sirkuit Halus: Garis cabang putus-putus putih (`opacity 0.14`) memancar dari corong puncak ke dua kolom bawah.
  3. Lapisan Kedalaman: Teks hantu `"AKAR"` (`Fredoka 700`, `340px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak tengah (`y: 108..265`): corong `analysis-funnel-dual.svg` bertuliskan `"1 GEJALA (GTM) → BANYAK AKAR"`. Bawah terbelah proporsional 56% kiri (penyebab tersering — lebih besar & bercahaya) vs 40% kanan (faktor fisik/medis pendamping).
- **Visual Hero:**
  - **Cabang Kiri (Utama · 840×545px, kartu putih bersih + pill miring `-2deg` Star Yellow `#FCBF10` berteks Navy `"PENYEBAB TERSERING (IDAI)"`):** Judul `Fredoka 700 · 42px`: `"Inappropriate Feeding Practice"` (`Praktik Pemberian Makan Tidak Tepat / Belum Sesuai Usia`), dilengkapi 4 chip ikon Lucide tint `#D5F1E8`: `Jadwal Acak` (`clock`), `Tekstur Terlambat Naik` (`layers`), `Suasana Penuh Tekanan` (`alert-circle`), `Susu Berlebih` (`droplet`).
  - **Cabang Kanan (Pendamping · 640×545px, kartu putih bersih + pill Coral tint `#FFE4E0` berteks `#B82B2B` `"TETAP PERLU DISARING"`):** Judul `"Faktor Fisik & Medis"`, 5 chip ikon Lucide tint `#FFE4E0`: `Tumbuh Gigi`, `Sariawan`, `Sembelit`, `Refluks`, `Anemia (ADB)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "penyebab GTM tersering pada batita bukan penyakit langka"` (`1:08.5`) → Aliran cahaya Teal-Yellow mengalir dari corong ke cabang kiri.
  - `Saat VO: "cara memberi makan yang belum sesuai usia ... jadwal acak, tekstur telat naik, atau suasana makan yang tegang"` (`1:11.8`) → 4 chip di kartu kiri menyala berurutan seiring pengucapan.
  - `Saat VO: "kondisi fisiknya tetap perlu kita cek: tumbuh gigi, sariawan, sembelit, atau anemia"` (`1:19.5`) → Aliran Coral mengalir ke cabang kanan; chip faktor medis menyala berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):** Sementara VO memakai bahasa sehari-hari (*"cara memberi makan yang belum sesuai usia"*), kartu kiri menampilkan istilah klinis lengkap **`Inappropriate Feeding Practice`** + kredit **`Penelitian Multisenter IDAI (2015)`** + chip ke-4 (`Susu Berlebih`) sebagai jembatan halus ke Lesson 1.2. Kartu kanan menampilkan kredit **`RSA UGM — dr. Fita Wirastuti, Sp.A (2025)`** dan menambahkan indikator `Refluks` + `(ADB)` di sebelah Anemia secara rapi tanpa membuat kartu terasa penuh.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: Penelitian Multisenter IDAI (2015) & RSA UGM (dr. Fita Wirastuti, Sp.A, 2025)"` — tampil `1:08.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:26.2–1:27.0`):** Di pojok kanan-atas muncul siluet **perisai daun pelindung** Star Yellow `#FFF2C7` yang melakukan **zoom-in cepat** memenuhi seluruh frame membuka kanvas terang `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:26.2`. `1:12.0` & `1:19.8` `sfx-wood-pop.wav`; `1:26.2` `sfx-shield-chime.wav`.

### Scene `s05` — Food Neophobia: Sistem Keamanan Bawaan Otak Anak
- **Timing & Durasi + Act/Beat:** `1:27–1:54` (`27s` · frame `2610–3420`) · **Act 2: Membedakan Fase Normal vs Bermasalah** · Beat 1 (Biologi & Bukti *Food Neophobia*).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Halo Besar: Lingkaran radial lembut Star Yellow `#FFF2C7` (`radius 540px`, kiri-tengah).
  3. Lapisan Kedalaman: Teks hantu `"NEOPHOBIA"` (`Fredoka 700`, `250px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1040`): perisai daun pelindung + definisi singkat & contoh mikro. Kanan (`x: 1100..1810`): 2 kartu bukti ilmiah sistematis bertumpuk. Bawah (`y: 745..930`): garis waktu usia horizontal `tabular-nums`.
- **Visual Hero:**
  - **Kiri (`brain-shield-timeline.svg`):** Perisai datar Navy-Teal (`235×265px`) berpelindung halo Star Yellow `#FCBF10` memayungi motif sayuran baru `illo-sprout.svg` di atas piring kecil (melambangkan "sistem keamanan bawaan otak"). Di sampingnya slab pill miring `-2.5deg` Star Yellow `#FCBF10` (teks Navy `Fredoka 700 · 52px`): `"Food Neophobia"` + subjudul `"Kehati-hatian Alami pada Makanan Baru"`.
  - **Kanan (2 Kartu Bukti Slate Tint `#E8EBF2`, tanpa left-border stripe):**
    - Kartu 1: **`142` Artikel Ilmiah** (`Del Campo et al., 2024 · Foods`) — *"Mekanisme protektif evolusioner, mulai menguat 18–24 bln saat mobilitas meningkat"*.
    - Kartu 2: **`19` Studi (`12,8%–100%`)** (`Torres et al., 2020`) — *"Sangat umum secara global; puncak usia 2–5 tahun"*.
  - **Bawah (Garis Waktu Usia Proporsional `0..6 tahun`):** Titik penanda menyala urut: `18–24 bln (Mulai Menguat)` → pita kuning `2–5 thn (Puncak)` → `2–6 thn (Fase Normal · RSA UGM)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "food neophobia, yaitu sikap hati-hati alami pada makanan baru"` (`1:31.5`) → Perisai + slab pill `"Food Neophobia"` memantul masuk.
  - `Saat VO: "Banyak riset melihatnya sebagai sistem keamanan bawaan otak"` (`1:36.8`) → Kartu `142 Artikel Ilmiah (Del Campo et al., 2024)` menyala (*spotlight*); aura perisai berdenyut lembut.
  - `Saat VO: "delapan belas sampai dua puluh empat bulan, saat si kecil makin lancar berjalan"` (`1:46.2`) → Garis waktu bawah tergambar dari kiri ke kanan, mengunci titik `18–24 bln`, lalu Kartu `19 Studi (Torres et al., 2020)` menyala pendamping.
- **Detail Visual di Luar VO (Balanced Presentation):** VO sengaja tidak membacakan *"Tinjauan 142 artikel ilmiah Del Campo 2024..."* agar mengalir natural; semua bobot ilmiah itu tampil bersih di layar lewat *progressive reveal*: (1) Kartu `142 artikel (Del Campo et al., 2024)` + Kartu `19 studi · prevalensi 12,8%–100% (Torres et al., 2020)`; (2) Kotak catatan mikro di bawah perisai kiri: *"Termasuk bentuk/olahan baru — mis. telur orak-arik vs telur rebus (Dovey et al., 2008; Lafraire et al., 2016)"*; (3) Garis waktu `tabular-nums` menampilkan seluruh rentang usia `18–24 bln → 2–5 thn → 2–6 thn` sekaligus sebagai jembatan ke spektrum `s06`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: Dovey et al., 2008; Lafraire et al., 2016; Torres et al., 2020 (19 studi); Del Campo et al., 2024 (142 artikel); RSA UGM, 2025"` — tampil `1:32.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `x: 0 → -12px`. **Transisi keluar (`1:53.2–1:54.0`):** Garis waktu horizontal di bawah naik ke puncak layar (`y: 820 → 155`) sambil membelah menjadi **penggaris spektrum 3 warna** (Teal | Yellow | Crimson) di atas panggung Navy gelap `s06`.
- **Cue Musik & SFX:** BGM `0.19`. `1:31.8` `sfx-shield-chime.wav`; `1:37.2` & `1:46.5` `sfx-wood-pop.wav`; `1:53.2` `sfx-soft-whoosh.wav`.

### Scene `s06` — Peta Spektrum 3 Zona: Fluktuasi, Neophobia, atau Bermasalah?
- **Timing & Durasi + Act/Beat:** `1:54–2:23` (`29s` · frame `3420–4290`) · **Act 2** · Beat 2 (Komparasi 3 Zona Spektrum — Inti Pemahaman Lesson).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Grid Teknis: Dot-grid halus Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Teks hantu `"SPEKTRUM"` (`Fredoka 700`, `240px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 115..170`): bilah spektrum *scrubber* 3 segmen bercahaya (`lebar total 1680px`, dibagi 3 segmen `540px` + gap `30px`). Tengah (`y: 215..885`): 3 kartu instrumen vertikal sejajar (`lebar 540px`, `tinggi 650px`, `rx: 28px`, tanpa left-border stripe) tepat di bawah masing-masing segmen warna.
- **Visual Hero (`spectrum-ruler-3zone.svg` + 3 Kartu Instrumen Putih/Navy-Clean):**
  - **Kartu 1 — ZONA 1 · WAJAR (`Teal #12977A` · Chip `#D5F1E8`):** *"Fluktuasi Harian"* — Makan sedikit 1–2 hari (lelah/ngantuk) · Menu familier tetap masuk · Anak aktif, kurva BB naik.
  - **Kartu 2 — ZONA 2 · FASE NORMAL (`Star Yellow #FCBF10` · Chip `#FFF2C7`):** *"Food Neophobia"* — Usia `2–6 thn` (puncak `2–5 thn`) · Waspada pada **MENU BARU** · **Menu familier tetap masuk** · Mereda seiring waktu.
  - **Kartu 3 — ZONA 3 · PERLU EVALUASI (`Alert Crimson #D93B3B` · Chip `#FDECEC`):** *"Picky Eating / GTM Bermasalah"* — Tolak **MENU BARU & FAMILIER** · Variasi gizi menyempit · Konflik menetap · Kurva BB melambat/turun.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "usia dua sampai enam tahun, puncaknya di dua sampai lima tahun"` (`1:56.8`) → Bilah tengah Yellow dan Kartu 2 menyala penuh dengan badge `tabular-nums` `2–6 thn (Puncak 2–5 thn)`.
  - `Saat VO: "Selera makan naik-turun sesekali juga masih wajar"` (`2:02.8`) → Sorotan *scrubber* bergeser cepat menyalakan Kartu 1 Teal (`Fluktuasi Harian`).
  - `Saat VO: "Bedanya bisa Bunda dan Ayah lihat di layar: pada neophobia, yang ditolak cuma makanan baru, menu familier tetap mau"` (`2:07.2`) → Kartu 2 menyala terang; badge kontras **`Menu Baru (×) · Menu Familier (✓)`** menyala tajam.
  - `Saat VO: "Pada GTM bermasalah, menu baru dan lama sama-sama ditolak ... berat badan melambat"` (`2:14.2`) → *Scrubber* bergeser tegas ke Kartu 3 Alert Crimson; label **`Baru (×) + Familier (×)`** & **`BB Melambat / Variasi Sempit`** menyala tegas.
- **Detail Visual di Luar VO (Balanced Presentation):** *Spotlight* bergerak mengikuti VO (Zona 2 → Zona 1 → Zona 2 → Zona 3) sehingga tiap kartu dapat membawa detail studi & tanda klinis dari tabel MDX tanpa terlihat seperti slide penuh teks: Kartu 1 memuat mikro-baris `"Amati pola 1–2 minggu, bukan 1 kali makan"`; Kartu 2 memuat badge sumber **`RSA UGM 2025 · Torres et al., 2020 (19 studi, 12,8%–100%)`** + `"Bisa memanjang jika dipaksa"`; Kartu 3 memuat badge **`Dovey 2008 · Lafraire 2016`** + `"Bisa muncul sejak MPASI 6–12 bln · Evaluasi Sp.A"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: Dovey et al., 2008; Lafraire et al., 2016; Torres et al., 2020 (19 studi); RSA UGM, 2025"` — tampil `1:55.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan mengikuti sorotan zona (`x: +14px → -14px`). **Transisi keluar (`2:22.2–2:23.0`):** Kamera **menukik tepat di batas antara Zona 2 (Yellow) dan Zona 3 (Crimson)**, di mana ikon stopwatch `00:60` muncul dan membesar memenuhi layar menjadi kanvas terang `s07`.
- **Cue Musik & SFX:** BGM `0.18`. 3 ketukan `sfx-wood-pop.wav` per kartu zona; `2:22.2` `sfx-lens-zoom.wav`.

### Scene `s07` — 60 Detik Pertama: Mengapa Respons Kita Menentukan?
- **Timing & Durasi + Act/Beat:** `2:23–2:46` (`23s` · frame `4290–4980`) · **Act 3: Respons Pertama & Aksi di Rumah** · Beat 1 (Respons Emosional Orang Tua).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Dual Wash Samping: Kiri sapuan tipis Coral tint `#FFE4E0` (`opacity 0.55`) | Kanan sapuan tipis Teal tint `#D5F1E8` (`opacity 0.60`).
  3. Lapisan Kedalaman: Angka hantu `"60s"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Poros tengah (`x: 960, y: 485`): `stopwatch-60s.svg` (`270×270px`) dengan angka `00:60` `tabular-nums`. Sisi kiri (`x: 105..775`): 2 respons keliru yang dicoret. Sisi kanan (`x: 1145..1815`): kartu respons tenang sesuai kutipan IDAI (2015).
- **Visual Hero:**
  - **Tengah:** Stopwatch flat-vector Navy-Yellow dengan jarum menyapu 60 detik.
  - **Kiri (Coral Tint · Dicoret):** 2 pill miring Coral `"Paksa / Sembunyikan di Nasi"` & `"Berhenti Sajikan Sayur Selamanya"` → panah Coral `"Memperpanjang Neophobia"`.
  - **Kanan (Teal Tint · Tercentang):** Kartu putih bersih dengan chip ikon Lucide `check-circle` `#D5F1E8` + slab pill miring `-2deg` Teal `#12977A`: `"1. Tetap Tenang · 2. Hadirkan di Piring · 3. Tawarkan Kembali Tanpa Paksa"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "reaksi kita di enam puluh detik pertama keliru"` (`2:26.5`) → Stopwatch berdenyut, angka `00:60` menyala.
  - `Saat VO: "memaksa sendok masuk, atau kapok lalu berhenti menyajikan sayur itu selamanya"` (`2:30.2`) → Kedua pill kiri muncul lalu dicoret garis Navy/Coral.
  - `Saat VO: "Pesan i-de-a-i sederhana ... tetap tenang. Biarkan makanan baru hadir di piring, lalu tawarkan lagi nanti tanpa memaksa"` (`2:36.2`) → Sisi kanan menyala penuh Teal dengan 3 langkah tercentang rapi.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah 2 pill kiri yang dicoret muncul alasan mikro singkat (`Rusak rasa percaya meja makan` & `Hilangkan paparan sensori · RSA UGM 2025`); di dalam kartu kanan muncul kotak kutipan verbatim resmi **`IDAI (2015)`** (`"Tawarkan kembali makanan tanpa memaksa"`) serta 1 baris pratinjau tipis di bawah kartu (`Teknik Repeated Exposure & Food Chaining → Modul 4`) via *progressive reveal*.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: IDAI (2015) — \"tawarkan kembali makanan tanpa memaksa\" & RSA UGM (2025)"` — tampil `2:35.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`2:45.2–2:46.0`):** Lingkaran ikon centang Teal di kanan memanjang menjadi **pita horizontal penuh Deep Teal `#0E7C64`** (*ribbon pan*) yang menyapu seluruh layar ke `s08`.
- **Cue Musik & SFX:** BGM `0.18`. `2:26.5` `sfx-tick-60s.wav`; `2:32.0` `sfx-pencil-strike.wav`; `2:37.5` `sfx-check-bell.wav`; `2:45.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Coba di Rumah: Latihan Pengamatan Tenang 3 Hari
- **Timing & Durasi + Act/Beat:** `2:46–3:14` (`28s` · frame `4980–5820`) · **Act 3** · Beat 2 (Aksi Praktis & Peringatan Rujukan Klinis).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Dot-grid halus `#D5F1E8` (`opacity 0.14`, spacing `38px`).
  3. Lapisan Kedalaman: Teks hantu `"3 HARI"` (`Fredoka 700 tabular-nums`, `310px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 92px`): slab pill miring `-2deg` Star Yellow `#FCBF10` (teks Navy) `"COBA DI RUMAH · PENGAMATAN TENANG 3 HARI"`. Tengah (`y: 220..755`): 3 kartu ceklis putih lebar horizontal (`1560×152px`, `rx: 22px`, tanpa left-border stripe). Bawah (`y: 795..940`): strip tegas Alert Crimson `#B82B2B` sebagai pengingat rujukan dokter.
- **Visual Hero:**
  - **Kartu 1:** Chip `#FFE4E0` (ikon `tag`) — **`1. Hentikan Label "Anak Susah Makan"`**
  - **Kartu 2:** Chip `#E8EBF2` (ikon `eye`) — **`2. Amati Pola Penolakan (3 Hari)`**
  - **Kartu 3:** Chip `#D5F1E8` (ikon `timer`) — **`3. Latih Jeda 60 Detik Pertama`**
  - **Strip Bawah Alert Crimson (`#B82B2B`, `rx: 18px`, ikon `stethoscope` putih):** `"Penolakan Menetap · Tolak Hampir Semua Menu · Nyeri/Tersedak Saat Menelan · Kurva BB Mendatar/Turun → Segera ke Dokter Spesialis Anak (Sp.A)"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "stop menyebut anak susah makan"` (`2:49.5`) → Kartu 1 masuk + centang animasi Teal.
  - `Saat VO: "amati polanya: yang ditolak cuma menu baru, atau menu kesukaannya juga"` (`2:53.5`) → Kartu 2 masuk + centang animasi Teal.
  - `Saat VO: "latih jeda enam puluh detik pertama: tarik napas, jaga ekspresi netral, lalu tawarkan lagi tanpa memaksa"` (`2:58.5`) → Kartu 3 masuk + centang animasi Teal + miniatur ikon stopwatch `60s` berdenyut lembut seirama napas.
  - `Saat VO: "penolakan menetap, nyeri menelan, atau berat badan turun, segera ke Dokter Spesialis Anak"` (`3:06.5`) → Strip Alert Crimson di bawah naik mantap dan menyala jelas.
- **Detail Visual di Luar VO (Balanced Presentation):** Di dalam tiap kartu ceklis muncul 1 baris contoh praktis mikro (`Poppins 400 · 22px`, `#45557A`) secara bertahap saat kartu di-*spotlight* (tetap tanpa mengulang tugas Buku KIA dari `l-0-0`): Kartu 1 (*"Ganti 'Yah, GTM lagi!' → 'Oke, hari ini belum mau coba wortelnya, tidak apa-apa.'"*), Kartu 2 (*"Cek: menu baru saja (neophobia), jam ngantuk/habis susu, atau semua menu familier?"*), Kartu 3 (*"Tarik napas · Ekspresi netral · Tawarkan ulang di lain hari tanpa paksa"*); di ujung strip Crimson tampil tag mikro `Daftar Red Flags Lengkap → Modul 5`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 36px`: `"Sumber: Adaptasi Edukasi Klinis IDAI (2015) & RSA UGM (2025)"` — tampil `2:49.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift vertikal halus `y: +8px → -8px`. **Transisi keluar (`3:13.2–3:14.0`):** Kartu ketiga berputar **3D flip horizontal** (`rotateY: 0 → 180deg`) membalik kanvas menuju panggung gelap Navy `s09`.
- **Cue Musik & SFX:** BGM `0.18` (perkusi melandai lembut pada `3:06.5` saat strip Crimson masuk). 3 ketukan `sfx-check-bell.wav`; `3:13.2` `sfx-card-flip.wav`.

### Scene `s09` — Penutup & Jembatan ke Lesson 1.2
- **Timing & Durasi + Act/Beat:** `3:14–3:35` (`21s` · frame `5820–6450`) · **Act 3** · Beat 3 (Kesimpulan & Preview Lesson Berikutnya).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1.2 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 118px`): `logo-mark.svg` versi terang. Tengah-atas (`y: 235..430`): tipografi kinetik kesimpulan + 3 chip ringkas. Tengah-bawah (`y: 505..725`): kartu preview `Lesson 1.2` dengan 3 ikon jebakan. Bawah (`y: 795..915`): tombol pill Teal CTA.
- **Visual Hero:** Teks `Fredoka 700 · 78px` putih `"GTM = Pesan Komunikasi,"` / `"Bukan Pembangkangan."` (kata `"Pesan Komunikasi"` digarisbawahi swoosh Star Yellow `#FCBF10`). Kartu preview Navy-terang (`#0F1A30`, border `#45557A`) bertajuk `"Berikutnya · Lesson 1.2: Tiga Jebakan Pengasuhan"` dengan 3 chip ikon tint-100: sendok (`Suap Paksa`), layar (`Distraksi`), botol (`Susu Berlebih`). Tombol pill Teal `#12977A`: `"Lanjut Simulasi Brokoli & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "GTM itu cara si kecil menyampaikan sesuatu, bukan tanda ia membangkang"` (`3:16.5`) → Tipografi hero muncul per kata + swoosh kuning.
  - `Saat VO: "Lesson satu titik dua nanti, kita bedah tiga jebakan pengasuhan"` (`3:22.2`) → Kartu preview Lesson 1.2 dan 3 chip ikon memantul masuk berurutan.
  - `Saat VO: "lanjut ke simulasi dan kuis di bawah"` (`3:29.2`) → Tombol CTA Teal memantul masuk + hold bersih `2.5s`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tipografi hero tampil 3 chip rangkuman kecil Lesson 1.1 (`Gejala ≠ Penyakit` · `Neophobia 2–6 Thn` · `Jeda 60 Detik`) secara cepat lalu meredup halus saat fokus berpindah ke kartu preview Lesson 1.2; di bawah tombol CTA muncul mikro-label `"Skenario: Brokoli Pertama di Usia 22 Bulan + 4 Soal Kuis"`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson 1.2).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.02 → 1.00`, berhenti tenang di *end card*.
- **Cue Musik & SFX:** `3:31.5` BGM swell ke `0.38`, resolve chord & fade out di `3:33.8–3:35.0`. `3:16.8` `sfx-breath-chime.wav`; `3:22.5` `sfx-wood-pop.wav`; `3:29.4` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| GTM adalah gejala perilaku penolakan makan, bukan penyakit tunggal (`s02`) | 100% cocok (`01-01-apa-itu-gtm.mdx` & `M1-C01`) | **IDAI (2015)** — Hanindita dkk. (`edukasi_klinis`, merujuk konsensus UKK NPM IDAI 2014) |
| 5 perilaku tertulis IDAI: mengatupkan mulut rapat, memalingkan kepala, menangis, menyemburkan, melepehkan (`s03`) | 100% cocok (`M1-C01`) | **IDAI (2015)** (`edukasi_klinis`) |
| Mengemut (*pocketing*) disajikan **terpisah** di luar 5 butir teks IDAI 2015 sebagai observasi klinis/oromotor (`s03`) | 100% cocok dengan koreksi `M1-C01` | Observasi klinis/oromotor (eksplisit dipisahkan dari teks IDAI 2015) |
| Penyebab tersering GTM pada batita = *inappropriate feeding practice* (`s04`) | 100% cocok (`M1-C01`) | Penelitian multisenter **IDAI (2015)** (`edukasi_klinis`) |
| Ketidaknyamanan fisik (tumbuh gigi, sariawan, sembelit, refluks, anemia) tetap perlu disaring (`s04`) | 100% cocok (`01-01-apa-itu-gtm.mdx`) | **RSA UGM (dr. Fita Wirastuti, Sp.A, 2025)** (`edukasi_klinis`) |
| *Food neophobia* = kehati-hatian pada makanan baru (termasuk bentuk/cara olah baru); beda dari *picky eating* yang menolak baru & familier (`s05–s06`) | 100% cocok (`M1-C02`) | **Dovey et al. (2008)** & **Lafraire et al. (2016)** (tinjauan ilmiah) |
| Mekanisme protektif evolusioner, mulai menguat usia `18–24 bulan` (`142` artikel ilmiah tampil di visual `s05`) | 100% cocok (`M1-C02`) | **Del Campo et al. (2024)**, *Foods* `PMC11720204` (`systematic_review`, 142 artikel) |
| Fase normal *food neophobia* `2–6 tahun`, bisa memanjang bila salah ditangani (`s06–s07`) | 100% cocok (`M1-C02`) | **RSA UGM (2025)** (`edukasi_klinis`) |
| Prevalensi luas `12,8%–100%` (`19` studi), memuncak di usia `2–5 tahun` (`s05–s06`) | 100% cocok (`M1-C02`) | **Torres et al. (2020/2021)**, `PMC7649857` (`systematic_review`, 19 studi) |
| Respons IDAI saat anak menolak: tawarkan kembali makanan tanpa memaksa (`s07`) | 100% cocok (`M1-C01` kutipan verbatim) | **IDAI (2015)** (`edukasi_klinis`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** memasukkan kata *"mengemut"* ke dalam daftar 5 perilaku yang diatribusikan langsung ke teks artikel IDAI (2015) — wajib dipisahkan tegas seperti pada `s03`.
- **DILARANG** mengulang tugas persiapan Buku KIA dari `l-0-0` di dalam 3 langkah Coba di Rumah `s08` (langkah ke-3 tetap **Latih Jeda 60 Detik Pertama**).
- **DILARANG** menyamakan *food neophobia* (menolak makanan baru saja) dengan GTM bermasalah/*picky eating* (menolak menu familier maupun baru hingga variasi gizi menyempit/BB melambat).
- **DILARANG** mengutip angka prevalensi sekunder viral yang belum terverifikasi (`60,3%`, `41,9%`) sebagai data GTM nasional atau provinsi resmi.
- **DILARANG** menyebut WHO 2023 menetapkan batas susu mL/hari atau mendaur ulang `Kidomido Intro` mentah.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, merek komersial, atau *left-border stripe* pada kartu.
- **DILARANG** memakai transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-1.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Star Yellow `#FCBF10` di sisi kanan dan grid tipis Slate `#45557A`; teks hantu `"1.1"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Badge pill Slate tint `#E8EBF2` (`Poppins 600 · 28px`, Navy): `"MODUL 1 · LESSON 1.1"`
  - Judul besar 2 baris (`Fredoka 700 · 94px`, putih): `"Apa itu GTM?"` / slab pill miring `-2.5deg` Teal `#12977A` `"Normal vs Bermasalah"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Beda Food Neophobia & GTM Menurut IDAI"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1800`):** Visual hero datar `spectrum-ruler-3zone.svg` bergaya dial/spektrum 3 warna (`Teal · Yellow · Crimson`) dengan ikon `illo-bowl.svg` dan perisai daun `illo-sprout.svg` di atasnya — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`01-01-apa-itu-gtm.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:20" label="GTM seperti demam: gejala, bukan penyakit" />` | Analogi demam & definisi IDAI | `## Apa Sebenarnya Definisi GTM Menurut IDAI?` |
| `<Timestamp t="0:41" label="5 perilaku IDAI vs kebiasaan mengemut" />` | Rincian 5 perilaku tertulis & *pocketing* | Daftar bernomor 1–5 & catatan mengemut |
| `<Timestamp t="1:06" label="Akar tersering menurut penelitian IDAI" />` | *Inappropriate feeding practice* vs fisik | `### Mengapa GTM Terjadi? Satu Gejala, Banyak Kemungkinan Akar` |
| `<Timestamp t="1:27" label="Food neophobia: sistem keamanan bawaan" />` | Mekanisme evolusioner 18–24 bln | `## Mengenal Food Neophobia` |
| `<Timestamp t="1:54" label="Peta spektrum 3 zona penolakan makan" />` | Zona 1, Zona 2, Zona 3 | `## Membedakan Spektrum: Adaptasi Normal, Food Neophobia, vs GTM Bermasalah` |
| `<Timestamp t="2:23" label="Respons krusial pada 60 detik pertama" />` | Hindari paksa & tetap hadirkan di piring | `## Simulasi Singkat: Reaksi Pertama Sangat Menentukan` |
| `<Timestamp t="2:46" label="Latihan pengamatan tenang 3 hari" />` | Ceklis aksi rumah & tanda ke Sp.A | `## Coba di Rumah: Latihan Pengamatan 3 Hari Tanpa Label` |
