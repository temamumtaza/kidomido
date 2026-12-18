# Production Brief: Lesson 4.2 · Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak (`l-4-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **DILARANG** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-2` · Modul 4 · Lesson `4.2`: **Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak** |
| **Sumber MDX & Evidence** | [04-02-sdor-protokol-7-langkah.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-02-sdor-protokol-7-langkah.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C02`) · Acuan Visual: `public/videos/l-1-1/` |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO berperan sebagai pemandu cerita hangat selayaknya edukator parenting berbicara di depan layar interaktif (tanpa kaku membacakan nama peneliti, deretan angka studi, atau pasal pedoman), sementara layar menampilkan sitasi lengkap & tahun, metrik presisi, diagram perbandingan usia, dan contoh skrip mikro secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) sehingga tetap **bold kinetik, lega, anti-slide PowerPoint, dan anti-website** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Target Durasi** | **4:05** (`245 detik` · `7.350 frame` pada 30 fps) |
| **Jumlah Kata VO** | **551 kata** ([vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt)) · Ritme efektif **134,9 WPM** (bicara aktif ~`138 WPM` + jeda napas antar-scene) |
| **Jumlah Scene** | **11 scene** (`s01`–`s11`) dalam 5 Act |
| **Arc Emosi** | **Melepaskan Beban "Piring Harus Bersih"** (`s01`) → **Kejernihan Batas Peran sDOR, Nuansa Usia & Kalibrasi Dessert** (`s02–s04`) → **Kejelasan Protokol 7 Langkah & Izin Stop Dini Bila Stres** (`s05–s08`) → **Ketenangan Melewati Extinction Burst & Siap Praktik** (`s09–s11`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan: Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Wilayah Orang Tua** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Wilayah Anak, Responsive Feeding & Ketenangan** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Adu Kuat Meja Makan & Kalibrasi Dessert** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Masa Transisi, Batas 10–15 Mnt & Extinction Burst** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Sintesis Protokol & Observasi Langkah 6** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Batas Menetap ≥2 Minggu → Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge miring (`-2deg` s.d. `-3deg`)**. Zero merek komersial.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido (`s01`, `s11`).
   - `illo-bowl.svg`: Mangkuk makan & sendok netral (`s01`, `s06`).
   - `illo-heart.svg`: Aksen kehangatan & ketenangan emosi pengasuh (`s09`, `s11`).
   - `illo-moon.svg`: Kesiapan tidur–makan pada Langkah 3 (`s06`).
   - `illo-speech.svg`: Kalimat penutup netral tanpa marah (`s08`, `s09`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-2`):**
   - `tug-of-war-spoon.svg`: Skema tarik-menarik garis panah merah di atas mangkuk yang terpotong rapi oleh garis batas Teal (`s01`).
   - `sdor-split-board.svg`: Papan dua wilayah berhadapan: Kiri Navy (`What · When · Where`) vs Kanan Teal (`Whether · How Much`) dengan garis pembatas berdenyut (`s02`).
   - `rf-evidence-twinbars.svg`: Dua instrumen data meta-analisis Elorriaga (2021): panah turun `Penolakan makan menurun (MD −0,69)` & batang naik `> +14% suapan makan mandiri (+14,42%)` (`s03`).
   - `sdor-age-timeline.svg`: Garis waktu 3 tahap usia (`0–6 bln On-Demand` → `6–12 bln Transisi` → `1–3 thn+ sDOR Penuh`) + kartu kalibrasi `Nol dessert manis < 2 thn` (`s04`).
   - `synthesis-3badges-bridge.svg`: Tiga lencana sumber (`IDAI 2015/2016` + `sDOR Ellyn Satter` + `WHO 2023`) menyatu ke kapsul `Protokol 7 Langkah Kidomido` (`s05`).
   - `protocol-steps-1to4.svg`: 4 blok langkah berurutan horizontal berpanah (`Jeda 2–3 jam` → `Tanda lapar` → `Tidak mengantuk` → `Duduk 90–90–90 & porsi kecil + 1–2 familier`) (`s06`).
   - `decision-timer-10to15.svg`: Stopwatch melingkar `tabular-nums` menampilkan zona aman berhenti dini (`5–7 mnt` bila tegas menolak/stres), patokan stop IDAI (`10–15 mnt`), dan batas total (`30 mnt`) (`s07`).
   - `rejection-branch-6to7.svg`: Diagram bercabang 2 kolom observasi awal Langkah 6 (`6A: 1–2 suap dilepeh` vs `6B: Langsung menolak`) menyatu ke Langkah 7 (`Tutup netral · Tanpa menu darurat`) (`s08`).
   - `adaptation-curve-chill.svg`: Kurva bukit kecil sementara di Hari 1–3 (*extinction burst*) lalu melandai tenang menuju zona stabil Teal (`s09`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `scale`, `check-circle-2`, `trending-down`, `trending-up`, `clock`, `sparkles`, `moon`, `armchair`, `timer`, `search`, `message-circle`, `shield-alert`, `stethoscope`, `clipboard-list`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| **sDOR** | *"es-dor"* | Akronim ringkas *Satter Division of Responsibility* (judul lengkap tampil di layar) |
| **Ellyn Satter** | *"e-lin se-ter"* | Nama pencetus konsep sDOR (nama lembaga lengkap tampil di layar) |
| **responsive feeding** | *"res-pon-sif fi-ding"* | Lembut dan jelas |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **i-de-a-i** *(on-screen: IDAI)* | *"i-de-a-i"* | Ditulis fonetik di `vo-script.txt` untuk TTS |
| **MPASI** | *"em-pe-a-si"* | Lancar natural |
| **on demand** | *"on di-mand"* | Natural untuk pola menyusu bayi 0–6 bln |
| **dessert** | *"di-zert"* | Diikuti langsung *"manis"* |
| **Feeding Rules** | *"fi-ding ruls"* | Lancar natural |
| **extinction burst** | *"eks-ting-syen berst"* | Jelas, lembut, tidak menakuti |
| **Food Journaling** | *"fud jur-na-ling"* | Jembatan ke Lesson `4.3` |
| **BAB** | *"be-a-be"* | Ejaan baku Indonesia |
| **Elorriaga / AAPD / PFD** *(on-screen)* | Tidak diucapkan di VO; tampil lengkap di grafik & sitasi layar | Menjaga alur VO tetap santai, hangat, dan bebas dikte jurnal |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang hangat, santai namun terpercaya, berbicara layaknya pendamping meja makan yang membantu Bunda dan Ayah merasa lebih tenang sambil menunjuk poin penting di papan visual interaktif (bukan membaca naskah jurnal atau diktat).
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** Bicara aktif **~138 WPM** (efektif **134,9 WPM** termasuk jeda antar-scene), santai dan mengalir seperti obrolan presentasi; sedikit melambat (~126 WPM) saat menyebut batas usia sDOR (`s04`), patokan stop `sepuluh sampai lima belas menit` vs `menit kelima sampai ketujuh` (`s07`), dan validasi *extinction burst* (`s09`).
- **Dinamika Emosi:**
  - `s01`: Hangat, ringan dan sedikit teatrikal lembut di *"pesawatnya mau masuk"*, lalu langsung terasa empatik dan melegakan.
  - `s02–s04`: Mengalir jernih layaknya presenter menunjuk layar visual (*"Angka lengkapnya bisa dilihat di grafik layar"*), hangat saat memetakan tahapan usia & pengganti *dessert* manis.
  - `s05–s08`: Praktis, tertata, ramah telinga, dan tenang saat memberi izin berhenti lebih awal bila anak stres.
  - `s09–s11`: Menguatkan (*extinction burst*), membumi, dan optimis mengajak praktik 3 hari.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-4-2/vo-script.txt` (pecah tepat **11 paragraf = `s01`–`s11`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-4-2/assets/audio/vo-s01.mp3`..`vo-s11.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s11.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT):** **(1) Generate VO dulu** untuk seluruh 11 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang sangat natural, hangat, tenang, dan mengalir seperti presenter edukasi parenting yang sedang berbicara santai namun terpercaya di depan layar visual interaktif, bukan gaya membaca buku teks atau makalah. Tempo sekitar 132 sampai 138 kata per menit dengan jeda napas alami; perlambat halus saat menyebut tahapan usia nol sampai enam bulan, enam sampai dua belas bulan, satu hingga tiga tahun ke atas, patokan sepuluh sampai lima belas menit, izin menit kelima sampai ketujuh, serta istilah extinction burst. Lafalkan dengan mulus dan ramah telinga: sDOR (es-dor), Ellyn Satter (e-lin se-ter), responsive feeding (res-pon-sif fi-ding), WHO (we-ha-o), i-de-a-i secara lancar natural, MPASI (em-pe-a-si), on demand (on di-mand), dessert (di-zert), Feeding Rules (fi-ding ruls), extinction burst (eks-ting-syen berst), Food Journaling (fud jur-na-ling), dan BAB (be-a-be)."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Peaceful Dinner-Table Acoustic* (**92–98 BPM**), *warm felt piano* + petikan gitar nilon akustik lembut + *soft brush snare* halus yang memunculkan rasa lega dan tenang.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:24`, `1:42`, `3:07`) & Outro (`4:00–4:05`):** Naik lembut ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s08` & `s09` (Langkah 6–7 & *extinction burst*):** Aransemen lebih lapang (piano + bass hangat saja) agar penekanan ketenangan terasa sangat jernih.

### Palet SFX Mikro Halus
- `sfx-line-draw.wav`: Goresan garis bersih lembut saat batas peran sDOR ditarik (`s01–s02`, `-20 dB`).
- `sfx-wood-pop.wav`: Ketukan marimba hangat untuk setiap kartu langkah 1–7 dan metrik data (`-18 dB`).
- `sfx-metric-rise.wav`: Nada naik sangat halus untuk `> +14%` makan mandiri (`s03`, `-19 dB`).
- `sfx-stamp-soft.wav`: Ketukan lembut saat stempel *dessert* manis / menu darurat dicoret (`s04`, `s08`, `-19 dB`).
- `sfx-timer-chime.wav`: Denting lembut pada penanda `10–15 menit` (`s07`, `-18 dB`).
- `sfx-branch-click.wav`: Klik ringan 2 nada saat cabang `6A` & `6B` terbuka (`s08`, `-19 dB`).
- `sfx-breath-chime.wav`: Kord lonceng hangat menenangkan saat kurva *extinction burst* melandai (`s09`, `-18 dB`).
- `sfx-check-bell.wav`: Denting centang pada komitmen 3 hari (`s10`, `-16 dB`).
- `sfx-soft-whoosh.wav`: Transisi morfik sangat halus (`-22 dB`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter (**551 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt).

### [s01 · 0:00–0:24] Pembuka: Menghentikan Adu Kuat di Meja Makan *(57 kata)*
`[hangat, sedikit teatrikal lembut di kalimat pertama, lalu empatik]`  
Ayo satu suap lagi, pesawatnya mau masuk. Makin keras Bunda dan Ayah membujuk, justru makin rapat mulut si kecil mengatup, ya? `[jeda 0.3s]` Jadwal dan posisi duduk sudah rapi di Lesson empat titik satu, tapi suasana makan sering kembali tegang kalau kita masih merasa **piring harus bersih**. `[jeda 0.3s]` Hari ini, kita akhiri **adu kuat** itu dengan **batas peran yang jelas**. `[jeda 0.4s]`

### [s02 · 0:24–0:46] Konsep sDOR: Wilayah Orang Tua vs Wilayah Anak *(47 kata)*
`[jernih, melegakan, gaya presenter menunjuk papan dua sisi]`  
Kuncinya adalah **pembagian tanggung jawab makan**, atau **sDOR** dari **Ellyn Satter**. `[jeda 0.3s]` Tugas Bunda dan Ayah berhenti di tiga hal: menentukan **apa** menu bergizinya, **kapan** jadwalnya, dan **di mana** tempat makan yang tenang. Tugas si kecil hanya menentukan **apakah** ia mau makan, dan **seberapa banyak** sesuai sinyal tubuhnya. `[jeda 0.4s]`

### [s03 · 0:46–1:07] Bukti Kuat Responsive Feeding: 26 RCT WHO *(45 kata)*
`[mengalir, hangat namun meyakinkan]`  
Menghormati sinyal lapar dan kenyang ini adalah inti **responsive feeding**. `[jeda 0.3s]` Riset besar **WHO** dari **dua puluh enam studi klinis** membuktikan, saat kita menerapkan makan responsif tanpa paksaan, **penolakan makan benar-benar menurun** dan **si kecil lebih aktif menyuap sendiri**. `[jeda 0.2s]` Angka lengkapnya bisa dilihat di grafik layar. `[jeda 0.4s]`

### [s04 · 1:07–1:42] Nuansa Usia sDOR & Kalibrasi Dessert < 2 Tahun *(77 kata)*
`[hangat, terstruktur, sedikit melambat di rentang usia]`  
Ingat ya, **sDOR berjalan bertahap mengikuti usia**. Bayi **nol sampai enam bulan** sebelum MPASI masih menyusu **on demand**, orang tua hanya menentukan **apa** yang diberikan. Usia **enam sampai dua belas bulan** adalah **masa transisi**, barulah **jadwal penuh tiap dua sampai tiga jam** berlaku di usia **satu hingga tiga tahun ke atas**. `[jeda 0.4s]` `[penekanan lembut]` Khusus **di bawah dua tahun**, Kidomido juga tidak mengikuti saran **dessert manis** agar **nol gula tambahan** tetap terjaga; ganti saja dengan buah segar atau lauk familier. `[jeda 0.4s]`

### [s05 · 1:42–1:53] Dari Prinsip ke Praktik: Protokol 7 Langkah Kidomido *(24 kata)*
`[ramah, praktis, bersahabat]`  
Agar praktis dijalankan tiap hari, **Kidomido** merangkum **Feeding Rules i-de-a-i**, **sDOR**, dan **responsive feeding WHO** menjadi satu alur sederhana: **Protokol Tujuh Langkah Meja Makan**. `[jeda 0.3s]`

### [s06 · 1:53–2:12] Langkah 1 sampai 4: Persiapan Singkat Sebelum Suapan Pertama *(41 kata)*
`[ritmis, santai, teratur]`  
**Langkah pertama sampai keempat** adalah persiapan singkat dari Lesson empat titik satu: jaga **jeda dua sampai tiga jam** dengan **air putih** saja, tangkap **tanda laparnya**, pastikan **tidak mengantuk**, lalu dudukkan stabil bebas layar dengan **porsi kecil** plus satu dua **lauk familier**. `[jeda 0.4s]`

### [s07 · 2:12–2:41] Langkah 5: Patokan IDAI 10–15 Menit & Izin Stop Lebih Awal Bila Stres *(65 kata)*
`[tenang, mantap, melegakan]`  
**Langkah kelima** adalah momen paling menantang. Bila si kecil menolak, tawarkan ulang secara **netral** tanpa membujuk apalagi memaksa. `[jeda 0.3s]` Patokan resmi **i-de-a-i** adalah mengakhiri sesi dengan tenang setelah **sepuluh sampai lima belas menit** bila tetap menolak, dengan batas total **tiga puluh menit**. Namun bila sejak **menit kelima sampai ketujuh** ia sudah menangis atau menolak tegas karena stres, Bunda dan Ayah **boleh mengakhiri lebih awal** tanpa marah. `[jeda 0.4s]`

### [s08 · 2:41–3:07] Langkah 6 & 7: Observasi Awal & Tutup Tanpa Menu Darurat *(57 kata)*
`[analitis lembut, jelas]`  
**Langkah keenam** membantu **observasi awal di rumah**. Bila **satu dua suap dilepeh**, cek **tekstur, suhu, atau gusinya**; bila **langsung menolak seketika**, cek **aroma, tampilan baru, atau mungkin belum lapar**, sambil tetap mewaspadai sariawan atau nyeri mulut. `[jeda 0.3s]` Lalu **langkah ketujuh**: tutup dengan kalimat netral, tahan diri **tidak memberi susu atau camilan darurat**, dan tawarkan kembali di jadwal berikutnya. `[jeda 0.4s]`

### [s09 · 3:07–3:29] Validasi Extinction Burst: Kenapa Hari Kedua Terasa "Makin Susah"? *(54 kata)*
`[hangat, menenangkan, menguatkan]`  
Satu hal penting agar tidak kaget di hari kedua: bila dulu sering ada bujukan atau paksaan, **protes anak bisa sempat menguat sementara**. Inilah **extinction burst**, saat ia menguji apakah meja makan sungguh aman dan konsisten. `[jeda 0.3s]` Yang paling membantu di fase ini adalah **sikap kita yang tetap tenang** dan obrolan santai di luar hitungan suapan. `[jeda 0.4s]`

### [s10 · 3:29–3:47] Latihan 3 Hari & Kapan Butuh Dokter Spesialis Anak *(40 kata)*
`[praktis, lalu tegas tenang pada tanda rujukan]`  
Tiga hari ini, yuk latih komitmen tenang di ceklis bawah. Bila protokol sudah konsisten tetapi **penolakan menetap hampir di tiap sesi** selama **dua minggu atau lebih**, atau berat badan membuat cemas, catat datanya dan jadwalkan konsultasi ke **Dokter Spesialis Anak**. `[jeda 0.4s]`

### [s11 · 3:47–4:05] Penutup & Jembatan ke Lesson 4.3 *(44 kata)*
`[hangat, optimis, memberdayakan]`  
Melepas kendali jumlah suapan justru membantu mengembalikan nafsu makan alami si kecil. Di **Lesson empat titik tiga**, kita belajar mencatat **pola makan harian** lewat **Food Journaling** dan **skala BAB anak** sebagai bekal evaluasi maupun konsultasi dokter. Yuk coba simulasi skenario dan kuis di bawah. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

### Scene `s01`: Pembuka · Menghentikan Adu Kuat di Meja Makan
- **Timing & Durasi + Act/Beat:** `0:00–0:24` (`24s` · frame `0–720`) · **Act 1: Empati & Garis Batas sDOR** · Beat 1 (Pembuka Konflik → Solusi Batas Peran).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.16`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"04.2"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · 4.2` + `logo-mark.svg`. Tengah (`y: 240..690`): `tug-of-war-spoon.svg` (dua panah tegangan tarik-menarik saling berhadapan di atas `illo-bowl.svg` tanpa karakter manusia, dengan balon teks `"Satu suap lagi, pesawatnya masuk"` yang meredup). Bawah (`y: 760..890`): slab pill miring `-2.5deg` Teal.
- **Visual Hero:** Di menit `0:18`, garis vertikal bercahaya Teal `#12977A` melesat membelah dua panah tegangan, mengubah tanda tarik-menarik menjadi simbol keseimbangan (`scale`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "pesawatnya mau masuk ... mulut si kecil mengatup, ya?"` (`0:02.0`) → Dua panah Coral bergetar saling tarik di atas mangkuk.
  - `Saat VO: "suasana makan sering kembali tegang ... piring harus bersih"` (`0:14.2`) → Stempel Coral tipis `"Beban: piring harus bersih"` dicoret rapi.
  - `Saat VO: "akhiri adu kuat ... batas peran yang jelas"` (`0:18.5`) → Garis Teal membelah tengah; slab pill miring Teal `"Tarik garis batas peran"`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - *Progressive reveal* 3 chip mini peta topik Lesson `4.2` di kaki bawah (`sDOR & nuansa usia` · `Protokol 7 langkah` · `Extinction burst`) muncul tenang di `0:19.5` sebagai orientasi visual tanpa diucapkan panjang di VO; tetap menyisakan >40% ruang lega di sekeliling `tug-of-war-spoon.svg`.
  - Lencana jembatan halus `Dari Lesson 4.1: jadwal · ruang · porsi kecil · 90–90–90` muncul singkat di sudut kiri atas (`0:09.5–0:14.0`) lalu meredup saat fokus berpindah ke stempel `"Beban: piring harus bersih"`.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:23.2–0:24.0`):** Garis vertikal Teal di tengah membelah layar ke kiri dan kanan seperti pintu geser membuka papan sDOR terang `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:18.5` `sfx-line-draw.wav`; `0:23.2` `sfx-soft-whoosh.wav`.

### Scene `s02`: Konsep sDOR · Wilayah Orang Tua vs Wilayah Anak
- **Timing & Durasi + Act/Beat:** `0:24–0:46` (`22s` · frame `720–1380`) · **Act 1** · Beat 2 (Pembagian Peran Ellyn Satter Institute).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Split Wash: Lapisan lembut Navy tint `#E8EBF2` di separuh kiri & Teal tint `#D5F1E8` di separuh kanan (`opacity 0.55`).
  3. Lapisan Kedalaman: Teks hantu `"sDOR"` (`Fredoka 700`, `340px`, Navy `opacity 0.05`, pusat).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): judul `Satter Division of Responsibility (sDOR)` + pill Teal `"Peta peran Ellyn Satter Institute"`. Tengah (`y: 220..870`): `sdor-split-board.svg` (2 kartu besar simetris `780×610px`, gap `60px`, tanpa left-border stripe).
- **Visual Hero (`sdor-split-board.svg`):**
  - **Kartu Kiri (Navy `#1A2744`, badge `Wilayah orang tua`):** 3 baris besar Star Yellow `#FCBF10` + sub-label putih:
    1. **`Apa (What)`**: *Menu bergizi + 1–2 lauk familier*
    2. **`Kapan (When)`**: *Jadwal makan & selingan teratur*
    3. **`Di mana (Where)`**: *Meja makan tenang tanpa layar*
  - **Kartu Kanan (Putih beraksen Teal `#12977A`, badge `Wilayah si kecil`):** 2 baris besar Teal `#0E7C64` + sub-label Navy:
    1. **`Mau atau tidak (Whether)`**: *Memilih mencicipi atau belum mau hari ini*
    2. **`Seberapa banyak (How Much)`**: *Berhenti saat kenyang, tambah saat lapar*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "pembagian tanggung jawab makan, atau sDOR dari Ellyn Satter"` (`0:25.2`) → Judul lengkap `Satter Division of Responsibility (sDOR)` & garis batas vertikal menyala bersih.
  - `Saat VO: "apa menu bergizinya, kapan jadwalnya, dan di mana tempat makan"` (`0:31.0`) → 3 baris di Kartu Kiri menyala berurutan (`What`, `When`, `Where`).
  - `Saat VO: "apakah ia mau makan, dan seberapa banyak sesuai sinyal tubuhnya"` (`0:38.5`) → 2 baris di Kartu Kanan menyala berurutan (`Whether`, `How Much`).
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Di kaki Kartu Kiri dan Kanan muncul pita mikro kutipan asli Inggris secara *progressive reveal* (`"Adult's job: what, when, where"` vs `"Child's job: whether & how much"`) plus sub-catatan `+ 1–2 lauk familier` dan `tanpa layar` tanpa perlu didaftarkan kaku di VO.
  - Saat VO menyorot Kartu Kiri (`0:31.0–0:38.0`), Kartu Kanan berada di `opacity 0.55` lalu *spotlight* berpindah ke Kartu Kanan (`0:38.5`) dan keduanya sejajar penuh di `0:43.0` agar mata langsung menangkap kontras batas peran tanpa terasa seperti slide teks.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (The Satter Division of Responsibility in Feeding, 2026)"` (tampil `0:26.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:45.2–0:46.0`):** Kartu Kiri Navy meluas penuh menyapu layar ke panggung data gelap `s03`.
- **Cue Musik & SFX:** BGM `0.19`. `0:31.0` (3 ketukan) & `0:38.5` (2 ketukan) `sfx-wood-pop.wav`; `0:45.2` `sfx-soft-whoosh.wav`.

### Scene `s03`: Bukti Kuat Responsive Feeding · 26 RCT WHO
- **Timing & Durasi + Act/Beat:** `0:46–1:07` (`21s` · frame `1380–2010`) · **Act 2: Bukti Ilmiah & Nuansa Usia** · Beat 1 (WHO 2023 & Elorriaga 2021).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Tekstur: Grid teknik halus Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Angka hantu `"26 RCT"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"Bukti responsive feeding · WHO Guideline (2023)"` + badge data `Elorriaga et al. (2021) · 26 RCT · n = 10.009 (6–23 bln)`. Tengah (`y: 235..710`): `rf-evidence-twinbars.svg` (2 kartu data putih besar berdampingan). Bawah (`y: 755..875`): strip alur 3 simpul (`Isyarat anak → Respons hangat & cepat → Self-regulation · Pérez-Escamilla 2021`).
- **Visual Hero (`rf-evidence-twinbars.svg`):**
  - **Kartu Kiri (chip `#FFE4E0`, ikon `trending-down`):** Headline Teal besar: **`Penolakan makan menurun`**, sub-metrik mikro `MD −0,69 (IK 95% −1,28 s.d. −0,09) · 3 RCT (n = 458) · Bukti sedang`.
  - **Kartu Kanan (chip `#D5F1E8`, ikon `trending-up`):** Angka besar `Fredoka 700 tabular-nums · 84px` Teal: **`+14,42%`** (`> +14%`), **`Suapan makan mandiri (self-feeding) meningkat`**, sub-metrik mikro `IK 95% 6,45%–22,39% · Kepastian bukti tinggi`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "inti responsive feeding"` (`0:48.5`) → Slab pill `Bukti responsive feeding · WHO Guideline (2023)` & badge `Elorriaga et al. (2021) · 26 RCT · n = 10.009` menyala.
  - `Saat VO: "penolakan makan benar-benar menurun"` (`0:56.0`) → Kartu Kiri animasi panah turun + bar perbandingan menyala terang.
  - `Saat VO: "lebih aktif menyuap sendiri"` (`0:59.5`) → Kartu Kanan batang naik + angka `+14,42%` (`> +14%`) & lencana `Bukti tinggi`.
  - `Saat VO: "Angka lengkapnya bisa dilihat di grafik layar"` (`1:02.5`) → Sub-metrik interval kepercayaan (`IK 95%`) & strip 3 simpul `Self-regulation` di bawah ter-reveal lembut selama 3,5 detik bersih.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Seluruh detail akademis yang tidak dibacakan kaku di VO: penulis & tahun (`Elorriaga et al., 2021`), ukuran sampel (`26 RCT · n = 10.009 anak usia 6–23 bln`), besaran efek presisi (`MD −0,69` & `+14,42% self-feeding`), interval kepercayaan (`IK 95%`), kepastian bukti (`Sedang` vs `Tinggi`), `WHO Guideline (2023)`, serta rantai 3 langkah timbal balik `Pérez-Escamilla et al. (2021)` masuk bertahap (*progressive reveal* 2 lapis: angka hero dulu, lalu anotasi mikro di bawahnya) sehingga grafik tetap **bold, lega, dan sangat ilmiah** tanpa membuat VO terdengar seperti membaca abstrak jurnal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: WHO Guideline (2023); Elorriaga et al., 2021 (SRMA 26 RCT, n = 10.009, 6–23 bln); Pérez-Escamilla et al., 2021"` (tampil `0:51.0`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +12px → -12px`. **Transisi keluar (`1:06.2–1:07.0`):** Tiga simpul di strip bawah memanjang horizontal berubah menjadi **garis waktu 3 tahap usia** di kanvas terang `s04`.
- **Cue Musik & SFX:** BGM `0.18`. `0:56.0` `sfx-wood-pop.wav`; `0:59.5` `sfx-metric-rise.wav`; `1:06.2` `sfx-soft-whoosh.wav`.

### Scene `s04`: Nuansa Usia sDOR & Kalibrasi Dessert < 2 Tahun
- **Timing & Durasi + Act/Beat:** `1:07–1:42` (`35s` · frame `2010–3060`) · **Act 2** · Beat 2 (Transisi Usia `0–6 bln → 6–12 bln → 1–3 thn+` + Kalibrasi Nol Gula `< 2 Thn`).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"USIA"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`, kanan atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 76px`): slab pill miring `-2deg` Navy `"Nuansa usia sDOR · Tidak kaku sejak lahir"`. Tengah (`y: 200..560`): `sdor-age-timeline.svg` (3 kartu tahap usia berpanah horizontal `lebar 520px`, gap `50px`, tanpa left-border stripe). Bawah (`y: 620..880`): kartu kalibrasi Kidomido beraksen Coral tint `#FFE4E0` & Teal `#D5F1E8`.
- **Visual Hero (`sdor-age-timeline.svg`):**
  1. **`0–6 bulan (sebelum MPASI)`** (chip `#E8EBF2`): **`On-demand`** (*Orang tua hanya tentukan what (ASI/formula); bayi tentukan kapan & seberapa banyak*).
  2. **`6–12 bulan (mulai MPASI)`** (chip `#FFF2C7`): **`Masa transisi`** (*Sebagian on-demand, sebagian mulai jadwal MPASI; anak tetap pegang whether & how much*).
  3. **`1–3 tahun ke atas`** (chip `#D5F1E8`): **`sDOR penuh`** (*Jadwal tiap 2–3 jam · Air putih di sela jadwal · 1–2 lauk familier · Bukan penenang tantrum*).
  - **Kartu Bawah Kalibrasi Kidomido (chip `#FFE4E0`):** **`Kalibrasi < 2 tahun: tidak mengadopsi dessert manis`**, dicoret halus *"Dessert manis bersamaan makan utama (literatur asli anak besar)"* → diganti pill Teal `"Buah segar potong aman / 1–2 lauk familier (nol gula tambahan · WHO 2023 & AAPD 2025)"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "nol sampai enam bulan sebelum MPASI masih menyusu on demand"` (`1:11.0`) → *Scrubber* timeline menyorot Kartu 1 Slate (`0–6 bln · Hanya what`).
  - `Saat VO: "enam sampai dua belas bulan adalah masa transisi"` (`1:17.5`) → *Scrubber* bergeser menyalakan Kartu 2 Star Yellow (`6–12 bln · Transisi`).
  - `Saat VO: "jadwal penuh tiap dua sampai tiga jam ... satu hingga tiga tahun ke atas"` (`1:22.0`) → *Scrubber* mengunci Kartu 3 Teal (`1–3 thn+ · sDOR penuh`).
  - `Saat VO: "tidak mengikuti saran dessert manis ... nol gula tambahan ... buah segar atau lauk familier"` (`1:29.5`) → Kartu bawah kalibrasi terangkat; pill dessert dicoret, pill buah segar & badge `WHO 2023 · AAPD 2025` menyala Teal.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - *Scrubber* garis usia horizontal bergerak halus menyorot detail pembagian peran mikro tiap tahap (`0–6 bln: Orang tua = what saja; Bayi = when/where/whether/how much` → `6–12 bln: Sebagian on-demand + mulai jadwal MPASI` → `1–3 thn+: Penuh what/when/where + tidak pakai makanan penenang tantrum`) sementara kartu non-aktif meredup lembut ke `opacity 0.50` agar tidak penuh sesak.
  - Pada kartu bawah `< 2 tahun`, tampilkan perbandingan visual ringkas sumber kalibrasi **`WHO Guideline (2023)` + `AAPD ECC Policy (2025)` (nol gula tambahan `< 2 tahun`, dibahas tuntas di Lesson `4.5`)** yang tidak perlu dieja kaku di VO.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026); WHO (2023) & AAPD ECC Policy (2025)"` (tampil `1:11.0`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:41.2–1:42.0`):** Tiga kartu tahap usia melipat menumpuk ke pusat lalu mekar menjadi **3 lencana landasan praktis** di panggung Slate `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:41.2`. 3 ketukan `sfx-wood-pop.wav`; `1:31.5` `sfx-stamp-soft.wav`; `1:41.2` `sfx-soft-whoosh.wav`.

### Scene `s05`: Dari Prinsip ke Praktik · Protokol 7 Langkah Kidomido
- **Timing & Durasi + Act/Beat:** `1:42–1:53` (`11s` · frame `3060–3390`) · **Act 3: Protokol 7 Langkah Meja Makan** · Beat 1 (Jembatan Sintesis 3 Landasan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Tekstur: Garis blueprint halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Angka hantu `"07"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.06`, pusat belakang).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 86px`): pill Star Yellow `"Dari prinsip ke praktik harian"`. Tengah (`y: 230..840`): `synthesis-3badges-bridge.svg` (3 kartu sumber di atas menyatu melalui garis penghubung ke kapsul besar Navy di bawah).
- **Visual Hero (`synthesis-3badges-bridge.svg`):**
  - 3 Lencana Landasan (kartu putih, tanpa left-border stripe): **`1. 3 pilar Feeding Rules IDAI (2015 & 2016)`** + **`2. sDOR (Ellyn Satter Institute, 2026)`** + **`3. Responsive feeding WHO (2023)`**.
  - Panah menyatu ke kapsul besar Navy `#0F1A30`: **`Protokol 7 Langkah Meja Makan Kidomido`** + sub-pill Teal `"Sintesis operasional praktis sehari-hari (bukan '7 Langkah WHO')"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Feeding Rules i-de-a-i, sDOR, dan responsive feeding WHO"` (`1:44.5`) → Ketiga lencana sumber menyala berurutan dan mengalirkan garis ke bawah.
  - `Saat VO: "Protokol Tujuh Langkah Meja Makan"` (`1:49.0`) → Kapsul utama tengah menyala terang bersama sub-pill sintesis operasional.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Tag mikro di bawah kapsul memetakan struktur cepat **`Langkah 1–4: Persiapan (4.1)` · `Langkah 5–6: Inti respons & observasi` · `Langkah 7: Tutup netral`**, disertai catatan transparan tahun sumber (`IDAI 2015/2016 · Ellyn Satter 2026 · WHO 2023`) yang memberi kejelasan asal-usul sintesis tanpa membebani VO.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Landasan sintesis Kidomido: IDAI (2015, 2016) · Ellyn Satter Institute (2026) · WHO (2023)"` (tampil `1:44.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`1:52.2–1:53.0`):** Kapsul `"Protokol 7 Langkah"` membuka secara horizontal ke kiri-kanan menjadi **jalur 4 langkah persiapan** di kanvas terang `s06`.
- **Cue Musik & SFX:** BGM `0.18`. `1:44.5` 3 ketukan `sfx-wood-pop.wav`; `1:52.2` `sfx-soft-whoosh.wav`.

### Scene `s06`: Langkah 1 sampai 4 · Persiapan Singkat Sebelum Suapan Pertama
- **Timing & Durasi + Act/Beat:** `1:53–2:12` (`19s` · frame `3390–3960`) · **Act 3** · Beat 2 (Alur Persiapan Ringkas Langkah 1–4).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Samping: Radial wash lembut Teal tint `#D5F1E8` (`opacity 0.60`, kanan bawah).
  3. Lapisan Kedalaman: Teks hantu `"1–4"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kiri bawah).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 80px`): slab pill miring `-2deg` Teal `"Langkah 1–4 · Persiapan singkat (Lesson 4.1)"`. Tengah (`y: 250..790`): `protocol-steps-1to4.svg` (4 kartu vertikal putih sejajar berpanah `lebar 390px`, `tinggi 500px`, gap `40px`, tanpa left-border stripe).
- **Visual Hero (`protocol-steps-1to4.svg`):**
  1. **`01 · Jeda 2–3 jam`** (chip `#D5F1E8`, ikon `clock`): *Hanya air putih di sela jadwal makan & susu agar lapar alami muncul*.
  2. **`02 · Tanda lapar`** (chip `#FFF2C7`, ikon `sparkles`): *Antusias ke meja, meraih sendok, atau jam makan rutin*.
  3. **`03 · Tidak mengantuk`** (chip `#E8EBF2`, `illo-moon.svg` mini): *Energi cukup; selaras rutinitas tidur–makan*.
  4. **`04 · Duduk + 1–2 familier`** (chip `#D5F1E8`, `illo-bowl.svg` mini): *Posisi 90–90–90, porsi kecil, nol layar, + 1–2 lauk familier*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "jeda dua sampai tiga jam dengan air putih saja"` (`1:56.8`) → Kartu `01` memantul masuk.
  - `Saat VO: "tangkap tanda laparnya"` (`2:00.8`) → Panah meluncur + Kartu `02` memantul masuk.
  - `Saat VO: "pastikan tidak mengantuk"` (`2:02.8`) → Panah meluncur + Kartu `03` memantul masuk.
  - `Saat VO: "dudukkan stabil bebas layar ... satu dua lauk familier"` (`2:05.0`) → Kartu `04` menyala Teal dengan tag `90–90–90` & `1–2 menu familier`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Masing-masing kartu hanya menyala penuh saat *spotlight* VO melintas lalu meredup halus (`opacity 0.72`) sehingga 4 spesifikasi teknis singkat yang tak perlu dibacakan ulang di VO (`posisi 90–90–90`, `meraih sendok`, `selaras rutinitas tidur–makan`, `pengaman psikologis di samping menu baru`) dapat terbaca sekejap dengan tata letak lega dan bersih.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016) · Ellyn Satter Institute (2026) · Pérez-Escamilla et al. (2021)"` (tampil `1:56.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan mengikuti alur `1→4`. **Transisi keluar (`2:11.2–2:12.0`):** Kartu `04` menukik ke depan (*dive-zoom*) membentuk **lingkar stopwatch Langkah 5** di panggung gelap `s07`.
- **Cue Musik & SFX:** BGM `0.19`. 4 ketukan ritmis `sfx-wood-pop.wav`; `2:11.2` `sfx-soft-whoosh.wav`.

### Scene `s07`: Langkah 5 · Patokan IDAI 10–15 Menit & Izin Stop Lebih Awal Bila Stres
- **Timing & Durasi + Act/Beat:** `2:12–2:41` (`29s` · frame `3960–4830`) · **Act 3** · Beat 3 (Batas Waktu Berhenti Tenang + Opsi Menit 5–7).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Star Yellow `#FCBF10` (`opacity 0.16`, kiri di belakang stopwatch) + Teal `#12977A` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"#05"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"Langkah 5 · Tawarkan netral & berhenti tenang"`. Kiri (`x: 130..820`): `decision-timer-10to15.svg` (stopwatch melingkar `tabular-nums` 3 zona). Kanan (`x: 890..1800`): 3 kartu aturan berurutan vertikal (tanpa left-border stripe).
- **Visual Hero (`decision-timer-10to15.svg`):**
  - Stopwatch datar dengan 3 sektor berwarna pada lingkar `30 menit`:
    - Sektor Teal **`5–7 mnt`** *(Kelonggaran sDOR: boleh stop lebih awal bila menangis/meronta/tegas selesai karena stres)*.
    - Sektor Star Yellow **`10–15 mnt`** *(Patokan resmi stop netral IDAI 2015/2016 bila konsisten tetap menolak)*.
    - Batas garis tegas **`30 mnt`** *(Batas maksimal total sesi, hanya bila anak masih aktif makan)*.
  - 3 Kartu Kanan (permukaan `#1A2744`, border Slate):
    1. **`Tawarkan ulang secara netral`** *(Tanpa membujuk, memaksa, atau menyalakan layar)*.
    2. **`Patokan resmi IDAI: stop di 10–15 menit`** *(Bila tetap menolak; maks total 30 mnt bila aktif makan)*.
    3. **`Fleksibel sDOR: boleh lebih awal (5–7 menit)`** *(Bila anak menangis/stres agar kursi makan bukan hukuman)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tawarkan ulang secara netral tanpa membujuk apalagi memaksa"` (`2:15.5`) → Kartu 1 menyala; jarum stopwatch mulai menyapu tenang.
  - `Saat VO: "Patokan resmi i-de-a-i ... sepuluh sampai lima belas menit ... tiga puluh menit"` (`2:20.5`) → Sektor Star Yellow `10–15 mnt` menyala terang & Kartu 2 terkunci dengan catatan `30 mnt = jika aktif makan`.
  - `Saat VO: "sejak menit kelima sampai ketujuh ia sudah menangis ... boleh mengakhiri lebih awal"` (`2:30.5`) → Sektor Teal `5–7 mnt` berdenyut lembut & Kartu 3 menyala penuh.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - *Stopwatch scrubber* memvisualkan perbedaan kritis yang sering disalahpahami: badge mikro pada tanda `30 mnt` menegaskan `"Bukan kewajiban menahan anak yang sudah menolak"`, sementara pada sektor `5–7 mnt` tampil chip mikro `"Sinyal stres: menangis keras · meronta · mendorong piring"` secara *progressive reveal* tanpa membuat VO bertele-tele.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015 & 2016: stop 10–15 mnt, maks 30 mnt) & Ellyn Satter Institute (2026)"` (tampil `2:20.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`2:40.2–2:41.0`):** Jarum stopwatch bercabang menjadi **dua panah diagonal** yang menyapu panggung berubah menjadi Deep Teal `s08`.
- **Cue Musik & SFX:** BGM `0.18`. `2:22.0` `sfx-timer-chime.wav`; `2:31.5` `sfx-wood-pop.wav`; `2:40.2` `sfx-soft-whoosh.wav`.

### Scene `s08`: Langkah 6 & 7 · Observasi Awal & Tutup Tanpa Menu Darurat
- **Timing & Durasi + Act/Beat:** `2:41–3:07` (`26s` · frame `4830–5610`) · **Act 3** · Beat 4 (Observasi Awal Langkah 6 & Penutup Netral Langkah 7).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"6 · 7"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill Navy `"Langkah 6 · Observasi awal di rumah (bukan diagnosis medis)"`. Tengah (`y: 195..545`): `rejection-branch-6to7.svg` (2 kartu cabang putih berdampingan `780×310px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 590..875`): kartu lebar Navy `"Langkah 7 · Tutup netral & tanpa 'menu darurat'"`.
- **Visual Hero (`rejection-branch-6to7.svg`):**
  - **Kartu 6A (chip `#FFF2C7`, ikon `search`):** **`1–2 suap lalu dilepeh`** → *Cek tekstur (kering, berserat keras, lengket), suhu makanan, atau ketidaknyamanan gusi*.
  - **Kartu 6B (chip `#E8EBF2`, ikon `search`):** **`Langsung menolak seketika`** → *Cek aroma, tampilan baru (food neophobia), atau kemungkinan belum lapar*.
  - Tag jembatan di tengah: *"Tetap waspadai sariawan, nyeri gigi, atau refluks di kedua kondisi"*.
  - **Blok Bawah Langkah 7 (`#0F1A30`, `illo-speech.svg`):** Contoh skrip netral (`"Oke, makan siangnya selesai ya. Nanti kita makan lagi di jam selingan sore."`) + stempel Coral dicoret `"Susu / camilan pengganti darurat"` + pill Teal `"Air putih bila haus · Ulangi di jadwal berikut"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "satu dua suap dilepeh, cek tekstur, suhu, atau gusinya"` (`2:44.0`) → Cabang `6A` memantul menyala dengan chip detail tekstur.
  - `Saat VO: "langsung menolak seketika, cek aroma, tampilan baru, atau mungkin belum lapar"` (`2:48.5`) → Cabang `6B` memantul menyala; tag sariawan/nyeri gigi/refluks muncul lembut di tengah.
  - `Saat VO: "langkah ketujuh: tutup dengan kalimat netral ... tidak memberi susu atau camilan darurat"` (`2:56.0`) → Blok Langkah 7 terangkat; contoh kalimat penutup netral tampil, lalu stempel menu darurat dicoret rapi.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Contoh konkret kalimat penutup netral (`"Oke, makan siangnya selesai ya. Nanti kita makan lagi di jam selingan sore."`), rincian sub-tekstur (`kering / berserat keras / lengket`), istilah *food neophobia*, dan catatan `Bukan alat diagnosis medis pasti` + `Air putih bila haus` tampil dalam hirarki mikro rapi saat *spotlight* bergeser dari atas (`6A/6B`) ke bawah (`Langkah 7`) tanpa membuat VO kepanjangan.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Sumber: Panduan observasi awal Kidomido (IDAI 2015/2016 & Ellyn Satter Institute, 2026)"` (tampil `2:43.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:06.2–3:07.0`):** Panah `"Ulangi di jadwal berikut"` di kanan bawah melesat memanjang menjadi **kurva *extinction burst*** di kanvas terang `s09`.
- **Cue Musik & SFX:** BGM `0.17`, swell halus `0.28` di `3:06.2`. `2:44.0` & `2:48.5` `sfx-branch-click.wav`; `3:00.0` `sfx-stamp-soft.wav`; `3:06.2` `sfx-soft-whoosh.wav`.

### Scene `s09`: Validasi Extinction Burst · Kenapa Hari Kedua Terasa "Makin Susah"?
- **Timing & Durasi + Act/Beat:** `3:07–3:29` (`22s` · frame `5610–6270`) · **Act 4: Menjaga Ketenangan & Latihan 3 Hari** · Beat 1 (*Extinction Burst* & Sikap Tenang).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Halo: Lingkaran lembut Teal tint `#D5F1E8` (`radius 360px`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"TENANG"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1040`): `adaptation-curve-chill.svg` (grafik kurva intensitas protes: bukit sementara di Hari 1–3 berlabel `Extinction burst` lalu turun stabil di zona aman Teal). Kanan (`x: 1100..1810`): kartu penenang `illo-heart.svg` + `illo-speech.svg`.
- **Visual Hero (`adaptation-curve-chill.svg`):**
  - Kurva halus bezier dengan *scrubber* penanda hari: puncak kecil berwarna Star Yellow `#FCBF10` berlabel `"Hari 1–3 · Extinction burst (protes sempat menguat)"` → menurun mulus di `"Hari 4+"` menjadi garis Teal `#12977A` `"Ritme tenang & selera alami terbentuk"`.
  - Kartu kanan putih (tanpa left-border stripe): **`Sikap pengasuh: tetap tenang (chill)`**, *"Hadir hangat tanpa raut kecewa · Obrolan santai di luar hitungan suapan"* + gelembung contoh mikro (`"Hari ini warna labunya cerah ya."`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tidak kaget di hari kedua ... protes anak bisa sempat menguat sementara"` (`3:09.5`) → Titik *scrubber* mendaki puncak kuning kecil (`Hari 1–3`).
  - `Saat VO: "extinction burst, saat ia menguji apakah meja makan sungguh aman"` (`3:15.5`) → Label `Extinction burst` menyala; titik melewati puncak dan meluncur landai ke zona Teal.
  - `Saat VO: "sikap kita yang tetap tenang dan obrolan santai"` (`3:22.0`) → Kartu kanan + `illo-heart.svg` berdenyut lembut bersama contoh kalimat obrolan santai.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Sumbu waktu eksplisit `Hari 1 → Hari 2–3 (fase adaptasi / uji batas baru) → Hari 4+ (stabil)` beserta contoh kalimat percakapan santai (`"Hari ini warna labunya cerah ya."`) dan catatan mekanisme uji batas (*"menguji apakah tangisan memicu layar/bujukan kembali"*) tampil bertahap lewat animasi *scrubber* sehingga orang tua langsung menangkap contoh nyata tanpa VO berpanjang lebar.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026)"` (tampil `3:15.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`3:28.2–3:29.0`):** Kurva Teal yang datar meluas vertikal menjadi **4 baris ceklis** di panggung Slate `s10`.
- **Cue Musik & SFX:** BGM `0.18`. `3:22.0` `sfx-breath-chime.wav`; `3:28.2` `sfx-soft-whoosh.wav`.

### Scene `s10`: Latihan 3 Hari & Kapan Butuh Dokter Spesialis Anak
- **Timing & Durasi + Act/Beat:** `3:29–3:47` (`18s` · frame `6270–6810`) · **Act 4** · Beat 2 (Ceklis 3 Hari & Batas Rujukan ≥2 Minggu).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Tekstur: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"3 HARI"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"Latihan meja makan tenang · 3 hari"`. Tengah (`y: 200..590`): 4 kartu ceklis putih ringkas grid 2×2 (tanpa left-border stripe). Bawah (`y: 650..875`): strip rujukan Alert Crimson `#B82B2B`.
- **Visual Hero:**
  - **4 Kartu Ceklis (chip ikon + centang animasi Teal):**
    1. `utensils`: **`Sertakan 1–2 makanan familier`** *(di samping menu baru)*
    2. `message-circle`: **`Ganti bujukan → obrolan netral`** *(bebas hitung suapan)*
    3. `timer`: **`Stop 10–15 mnt (5–7 mnt bila stres)`** *(tutup tanpa marah)*
    4. `shield-alert`: **`Siap extinction burst · tanpa menu darurat`** *(air putih bila haus)*
  - **Strip Alert Crimson (`#B82B2B`, chip `stethoscope`):** **`Kapan butuh evaluasi Sp.A?`** (*Protokol sudah konsisten, namun penolakan menetap hampir tiap sesi `≥ 2 minggu`, asupan makin menyempit, atau cemas berat badan → bawa Food Journal Lesson 4.3 & skrining PFD ke Sp.A*).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Tiga hari ini, yuk latih komitmen tenang di ceklis bawah"` (`3:30.2`) → 4 kartu ceklis tercentang berurutan cepat (`stagger 0.3s`).
  - `Saat VO: "penolakan menetap hampir di tiap sesi selama dua minggu atau lebih ... Dokter Spesialis Anak"` (`3:36.5`) → Strip Alert Crimson bawah menyala tegas dengan badge `≥ 2 minggu`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Ke-4 kebiasaan inti ceklis interaktif MDX (termasuk butir ke-5 `Tanpa menu darurat` yang diringkas presisi di Kartu 4) plus detail klinis kriteria rujukan (`asupan sangat menyempit`, `skrining akar medis & PFD`, `bawa Food Journal`) tampil terstruktur secara *progressive reveal* di bawah kartu ceklis tanpa perlu didaftar kaku satu per satu oleh VO.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016) & Konsensus PFD Goday et al., 2019 (kriteria ≥ 2 minggu)"` (tampil `3:36.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +6px → -6px`. **Transisi keluar (`3:46.2–3:47.0`):** Kartu ceklis & strip rujukan berputar **3D flip** membuka penutup Navy `s11`.
- **Cue Musik & SFX:** BGM `0.20`. `3:30.5` 4 denting `sfx-check-bell.wav`; `3:37.0` `sfx-wood-pop.wav`; `3:46.2` `sfx-soft-whoosh.wav`.

### Scene `s11`: Penutup & Jembatan ke Lesson 4.3
- **Timing & Durasi + Act/Beat:** `3:47–4:05` (`18s` · frame `6810–7350`) · **Act 5: Penutup & Navigasi** · Beat 1 (Rangkuman & Preview Lesson 4.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"4.3 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg`. Tengah-atas (`y: 235..385`): headline kinetik + 3 pill rangkuman (`sDOR jelas` · `7 langkah tenang` · `Siap extinction burst`). Tengah-bawah (`y: 465..695`): kartu preview `Lesson 4.3`. Bawah (`y: 770..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #45557A`, `rx: 26px`) bertajuk `"Berikutnya · Lesson 4.3: Food Journaling & Skala BAB mBSFS-C"` dengan chip ikon `clipboard-list` dan tag `"Catatan harian 7 hari"`. Tombol pill Teal `#12977A`: `"Latih simulasi skenario & kuis di bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Melepas kendali jumlah suapan justru membantu mengembalikan nafsu makan alami"` (`3:47.8`) → Headline & 3 pill rangkuman menyala lembut.
  - `Saat VO: "Lesson empat titik tiga ... pola makan harian lewat Food Journaling dan skala BAB anak"` (`3:53.5`) → Kartu preview `Lesson 4.3` muncul terang dengan tag `mBSFS-C · Catatan harian 7 hari`.
  - `Saat VO: "Yuk coba simulasi skenario dan kuis di bawah"` (`3:59.0`) → Tombol CTA Teal berdenyut halus; hold bersih `3.0s`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Menampilkan nama skala klinis lengkap **`mBSFS-C`** + tag **`Catatan harian 7 hari`** pada kartu pratinjau Lesson `4.3` serta pill rangkuman 3 pilar Lesson `4.2` (`sDOR jelas` · `7 langkah tenang` · `Siap extinction burst`) yang mengunci ingatan visual tanpa diucapkan berulang di penutup.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson `4.3`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `4:00.0` BGM swell ke `0.36`, resolve chord & fade out di `4:03.5–4:05.0`. `3:48.0` `sfx-breath-chime.wav`; `3:59.0` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| sDOR: tugas orang tua = *what, when, where*; tugas anak = *whether, how much* (`s02`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-sdor`) (`edukasi_klinis`) |
| *Responsive feeding* (WHO 2023): VO memandu esensi bukti 26 studi klinis (penolakan turun, makan mandiri naik), sementara visual layar menyajikan lengkap **`26` RCT (`n = 10.009`, 6–23 bln)**, **`MD −0,69`** (`IK 95% −1,28 s.d. −0,09`), & **`+14,42%` (`> +14%`, `IK 95% 6,45%–22,39%`, kepastian tinggi)** (`s03`) | 100% cocok (`04-02` & `M4-C02`) | **Elorriaga et al. (2021)** (SRMA WHO) & **WHO Guideline (2023)** (`systematic_review` & `pedoman`) |
| Nuansa usia sDOR: `0–6 bln` (sebelum MPASI) = *on demand* (orang tua hanya *what*); `6–12 bln` mulai MPASI = masa transisi; **`1–3 thn ke atas`** = sDOR penuh tiap `2–3 jam`; protes awal (*extinction burst*) sempat menguat bila sebelumnya sering dipaksa (`s04`, `s09`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-feeding-ages`) (`edukasi_klinis`) |
| Kalibrasi Kidomido: TIDAK mengadopsi saran *dessert* manis bersamaan makan utama untuk anak **`< 2 tahun`** (nol gula tambahan `< 2 tahun`; WHO 2023 & AAPD 2025 di layar) (`s04`) | 100% cocok (`04-02` & `M4-C02`) | **WHO (2023)** & **AAPD ECC Policy (2025)** (`pedoman`) |
| **Protokol 7 Langkah Meja Makan** = panduan operasional Kidomido yang memadukan IDAI (2015/2016) + sDOR + *responsive feeding* WHO (2023); transparansi asal sintesis tampil di visual & Accordion MDX (`s05`) | 100% cocok (`04-02` & `M4-C02`) | Sintesis operasional Kidomido (`M4-C02`) |
| Langkah 5: patokan resmi **IDAI** tawarkan netral & akhiri setelah **`10–15 menit`** bila tetap menolak (maks total **30 menit**); selaras sDOR boleh lebih awal (`5–7 mnt`) bila anak tegas menolak/stres (`s07`) | 100% cocok (`04-02` & `M4-C02`) | **IDAI (2015 & 2016)** & **Ellyn Satter Institute (2026)** (`edukasi_klinis`) |
| Langkah 6 (1–2 suap dilepeh vs langsung menolak) = panduan observasi awal di rumah sambil tetap mewaspadai sariawan/nyeri mulut (`s08`) | 100% cocok (`04-02` & `M4-C02`) | Kalibrasi klinis `M4-C02` |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menyebut "Protokol 7 Langkah" sebagai pedoman resmi bernama "7 Langkah WHO"; selalu posisikan sebagai panduan praktis Kidomido yang menyatukan IDAI, sDOR, dan WHO 2023.
- **DILARANG** menyamaratakan sDOR jadwal kaku pada bayi `0–6 bulan` (sebelum MPASI wajib tetap *on demand*) atau menimbulkan tumpang tindih rentang usia (`6–12 bln transisi → 1–3 thn ke atas sDOR penuh`).
- **DILARANG** menganjurkan penyajian *dessert* manis bersamaan makan utama pada anak `< 2 tahun`.
- **DILARANG** mengganti patokan resmi IDAI `10–15 menit` dengan aturan kaku `"5–10 menit"` tanpa menyebut `10–15 menit` sebagai patokan IDAI (dan `5–7 menit` sebagai kelonggaran berhenti lebih awal bila anak tegas menolak/stres).
- **DILARANG** menjadikan cabang Langkah 6 sebagai alat diagnosis medis pasti.
- **DILARANG** menyebut merek komersial atau menampilkan maskot, wajah/karakter manusia, emoji, *left-border stripe*, atau transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-2.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-tengah dan Star Yellow `#FCBF10` di kiri-bawah; angka hantu `"07"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · 4.2"`
  - Judul besar 2 baris (`Fredoka 700 · 80px`, putih, sentence case): `"Pembagian peran (sDOR)"` / slab pill miring `-2.5deg` Teal `#12977A` `"& 7 langkah saat menolak"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Bagi peran tanpa konflik · Stop tenang 10–15 menit"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Diagram mini papan belah dua (`Orang tua: What · When · Where` vs `Anak: Whether · How Much`) di atas 7 titik langkah bernomor `1–7` (**nol wajah/maskot, nol emoji**).

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-02-sdor-protokol-7-langkah.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:24" label="Pembagian peran sDOR: wilayah orang tua vs anak" />` | What, When, Where vs Whether, How Much | `## Peta Pembagian Peran sDOR & Landasan Responsive Feeding` |
| `<Timestamp t="0:46" label="Bukti 26 RCT WHO: penolakan turun, mandiri naik" />` | Elorriaga (2021) & WHO (2023) | Paragraf *Responsive Feeding* |
| `<Timestamp t="1:07" label="Nuansa usia sDOR & kalibrasi nol dessert <2 tahun" />` | 0–6 bln on demand → 6–12 bln transisi → 1–3 thn+ penuh | Sub-bab Nuansa Usia sDOR |
| `<Timestamp t="1:42" label="Protokol 7 Langkah Meja Makan Kidomido" />` | Paduan IDAI + sDOR + WHO 2023 | `## Protokol 7 Langkah Meja Makan Kidomido` |
| `<Timestamp t="1:53" label="Langkah 1–4: persiapan singkat & 1–2 lauk familier" />` | Jeda 2–3 jam, lapar, tidak mengantuk, familier | Daftar Langkah 1–4 & Flowchart |
| `<Timestamp t="2:12" label="Langkah 5: stop netral 10–15 mnt & izin 5–7 mnt bila stres" />` | Tawarkan netral & opsi berhenti lebih awal | Langkah 5 & `<CaseStudy>` |
| `<Timestamp t="2:41" label="Langkah 6–7: observasi awal & tanpa menu darurat" />` | Cek tekstur/aroma & tutup netral | Langkah 6–7 |
| `<Timestamp t="3:07" label="Kenali extinction burst di hari ke-1 sampai ke-3" />` | Uji batas aman & sikap tenang pengasuh | Sub-bab Extinction Burst |
| `<Timestamp t="3:29" label="Latihan 3 hari & batas konsultasi Sp.A (≥2 minggu)" />` | Ceklis komitmen & kriteria rujukan | `## Coba di Rumah: Latihan Meja Makan Tenang 3 Hari` |
