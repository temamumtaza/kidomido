# Production Brief — Lesson 4.2: Division of Responsibility + Protokol 7 Langkah (`l-4-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-2` · Modul 4 — Lesson `4.2`: **Division of Responsibility + Protokol 7 Langkah** |
| **Sumber MDX & Evidence** | [04-02-sdor-protokol-7-langkah.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-02-sdor-protokol-7-langkah.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C02`) · Acuan Visual: [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/STORYBOARD.md) |
| **Target Durasi** | **4:13** (`253 detik` · `7.590 frame` pada 30 fps) |
| **Jumlah Kata VO** | **548 kata** (`videos/l-4-2/vo-script.txt`) · Ritme **130,0 WPM** |
| **Jumlah Scene** | **11 scene** (`s01`–`s11`) dalam 5 Act |
| **Arc Emosi** | **Melepaskan Beban "Piring Harus Bersih"** (`s01`) → **Kejernihan Batas Peran sDOR, Nuansa Usia & Kalibrasi Dessert** (`s02–s04`) → **Kejelasan Protokol 7 Langkah & Izin Stop Dini Bila Stres** (`s05–s08`) → **Ketenangan Melewati Extinction Burst & Siap Praktik** (`s09–s11`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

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
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s11`).
   - `illo-bowl.svg` — Mangkuk makan & sendok netral (`s01`, `s06`).
   - `illo-heart.svg` — Aksen kehangatan & ketenangan emosi pengasuh (`s09`, `s11`).
   - `illo-moon.svg` — Kesiapan tidur–makan pada Langkah 3 (`s06`).
   - `illo-speech.svg` — Kalimat penutup netral tanpa marah (`s08`, `s09`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-2`):**
   - `tug-of-war-spoon.svg` — Skema tarik-menarik garis panah merah di atas mangkuk yang terpotong rapi oleh garis batas Teal (`s01`).
   - `sdor-split-board.svg` — Papan dua wilayah berhadapan: Kiri Navy (`WHAT · WHEN · WHERE`) vs Kanan Teal (`WHETHER · HOW MUCH`) dengan garis pembatas berdenyut (`s02`).
   - `rf-evidence-twinbars.svg` — Dua instrumen data meta-analisis Elorriaga (2021): panah turun `Penolakan Makan Menurun` & batang naik `> +14% Suapan Makan Mandiri` (`s03`).
   - `sdor-age-timeline.svg` — Garis waktu 3 tahap usia (`0–6 bln On-Demand` → `6–12 bln Transisi` → `1–3 thn+ sDOR Penuh`) + kartu kalibrasi `Nol Dessert Manis <2 Thn` (`s04`).
   - `synthesis-3badges-bridge.svg` — Tiga lencana sumber (`IDAI 2015/2016` + `sDOR Ellyn Satter` + `WHO 2023`) menyatu ke kapsul `Protokol 7 Langkah KidoMido` (`s05`).
   - `protocol-steps-1to4.svg` — 4 blok langkah berurutan horizontal berpanah (`Jeda 2–3 Jam` → `Tanda Lapar` → `Tidak Mengantuk` → `Duduk & Porsi Kecil + 1–2 Familier`) (`s06`).
   - `decision-timer-10to15.svg` — Stopwatch melingkar `tabular-nums` menampilkan zona aman berhenti dini (`5–7 mnt` bila tegas menolak/stres), patokan stop IDAI (`10–15 mnt`), dan batas total (`30 mnt`) (`s07`).
   - `rejection-branch-6to7.svg` — Diagram bercabang 2 kolom observasi awal Langkah 6 (`6A: 1–2 Suap Dilepeh` vs `6B: Langsung Menolak`) menyatu ke Langkah 7 (`Tutup Netral · Tanpa Menu Darurat`) (`s08`).
   - `adaptation-curve-chill.svg` — Kurva bukit kecil sementara di Hari 1–3 (*extinction burst*) lalu melandai tenang menuju zona stabil Teal (`s09`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `scale`, `check-circle-2`, `trending-down`, `trending-up`, `clock`, `sparkles`, `moon`, `armchair`, `timer`, `search`, `message-circle`, `shield-alert`, `stethoscope`, `clipboard-list`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **Satter Division of Responsibility** | *"se-ter di-vi-syen of res-pon-si-bi-li-ti"* | Jelas, hangat, tidak tergesa |
| **sDOR** | *"es-dor"* | Akronim ringkas yang mudah diingat |
| **Ellyn Satter Institute** | *"e-lin se-ter in-sti-tyut"* | Nama lembaga konseling nutrisi |
| **responsive feeding** | *"res-pon-sif fi-ding"* | Lembut dan jelas |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **i-de-a-i** *(on-screen: IDAI)* | *"i-de-a-i"* | Ditulis fonetik di `vo-script.txt` untuk TTS |
| **AAPD** | *"a-a-pe-de"* | American Academy of Pediatric Dentistry |
| **Elorriaga** | *"e-lo-ri-a-ga"* | Penulis utama SRMA WHO 2021 |
| **on demand** | *"on di-mand"* | Natural untuk pola menyusu bayi 0–6 bln |
| **dessert** | *"di-zert"* | Diikuti langsung *"manis"* |
| **Feeding Rules** | *"fi-ding ruls"* | Lancar natural |
| **extinction burst** | *"eks-ting-syen berst"* | Jelas, lembut, tidak menakuti |
| **Food Journaling** | *"fud jur-na-ling"* | Jembatan ke Lesson `4.3` |
| **BAB** | *"be-a-be"* | Ejaan baku Indonesia |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Pendamping meja makan yang tenang, menentramkan, dan praktis — membantu Bunda dan Ayah menurunkan bahu yang tegang dan percaya pada proses.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **130,0 WPM** — tenang dan terukur; sedikit melambat (~122 WPM) saat menyebut batas usia sDOR (`s04`), patokan stop `10 sampai 15 menit` vs `menit ke-5 sampai ke-7` (`s07`), dan validasi *extinction burst* (`s09`).
- **Dinamika Emosi:**
  - `s01`: Empatik, ringan saat menirukan *"pesawatnya mau masuk"*, lalu melegakan.
  - `s02–s04`: Jernih, meyakinkan, hangat saat membahas nuansa usia & pengganti *dessert* manis.
  - `s05–s08`: Terstruktur, praktis, tenang pada izin berhenti lebih awal bila anak stres.
  - `s09–s11`: Hangat, menenangkan (*extinction burst*), penuh harapan realistis.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-4-2/vo-script.txt \
  --out videos/l-4-2/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang hangat, tenang, melegakan, dan sangat praktis untuk orang tua Indonesia yang sedang menghadapi stres di meja makan. Tempo sekitar 130 kata per menit, sedikit lebih pelan dan jernih saat membacakan tahapan usia 0 sampai 6 bulan, 6 sampai 12 bulan, 1 sampai 3 tahun ke atas, batas 10 sampai 15 menit, serta istilah extinction burst. Eja i-de-a-i secara natural dan lancar, serta WHO (we-ha-o), AAPD (a-a-pe-de), ASI (a-si), MPASI (em-pe-a-si), BAB (be-a-be). Lafalkan Satter Division of Responsibility, sDOR (es-dor), Ellyn Satter, responsive feeding, on demand, dessert, Feeding Rules, extinction burst, dan Food Journaling dengan lancar dan ramah telinga."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Peaceful Dinner-Table Acoustic* — **92–98 BPM**, *warm felt piano* + petikan gitar nilon akustik lembut + *soft brush snare* halus yang memunculkan rasa lega dan *chill*.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:24`, `1:50`, `3:17`) & Outro (`4:08–4:13`):** Naik lembut ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s08` & `s09` (Langkah 6–7 & *extinction burst*):** Aransemen lebih lapang (piano + bass hangat saja) agar penekanan ketenangan terasa sangat jernih.

### Palet SFX Mikro Halus
- `sfx-line-draw.wav` — Goresan garis bersih lembut saat batas peran sDOR ditarik (`s01–s02`, `-20 dB`).
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk setiap kartu langkah 1–7 dan metrik data (`-18 dB`).
- `sfx-metric-rise.wav` — Nada naik sangat halus untuk `> +14%` makan mandiri (`s03`, `-19 dB`).
- `sfx-timer-chime.wav` — Denting lembut pada penanda `10–15 menit` (`s07`, `-18 dB`).
- `sfx-branch-click.wav` — Klik ringan 2 nada saat cabang `6A` & `6B` terbuka (`s08`, `-19 dB`).
- `sfx-breath-chime.wav` — Kord lonceng hangat menenangkan saat kurva *extinction burst* melandai (*chill*) (`s09`, `-18 dB`).
- `sfx-check-bell.wav` — Denting centang pada komitmen 3 hari (`s10`, `-16 dB`).
- `sfx-soft-whoosh.wav` — Transisi morfik sangat halus (`-22 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt).

### [s01 · 0:00–0:24] Pembuka — Menghentikan Adu Kuat di Meja Makan *(52 kata)*
`[hangat, sedikit teatrikal lembut di kalimat pertama, lalu empatik]`  
Ayo satu suap lagi, pesawatnya mau masuk. Makin keras Bunda dan Ayah membujuk, makin rapat mulut si kecil mengatup. `[jeda 0.3s]` Di Lesson empat titik satu rangka meja makan sudah rapi, tetapi aturan sering runtuh bila kita masih merasa **piring harus bersih**. `[jeda 0.4s]` Hari ini kita akhiri **adu kuat** itu dengan **batas peran yang jelas**. `[jeda 0.4s]`

### [s02 · 0:24–0:46] Konsep sDOR — Wilayah Orang Tua vs Wilayah Anak *(47 kata)*
`[jernih, melegakan]`  
Kuncinya adalah **Satter Division of Responsibility** atau **sDOR** dari **Ellyn Satter Institute**. `[jeda 0.3s]` Tugas **orang tua** berhenti di tiga hal: menentukan **apa** menu bergizinya, **kapan** jadwalnya, dan **di mana** tempat makan yang tenang. Tugas **si kecil** adalah menentukan **apakah** ia mau makan dan **seberapa banyak** sesuai sinyal tubuhnya. `[jeda 0.4s]`

### [s03 · 0:46–1:10] Bukti Kuat Responsive Feeding — 26 RCT WHO *(52 kata)*
`[sedikit lebih pelan, mantap dan hangat]`  
Menghormati sinyal lapar dan kenyang ini adalah inti **responsive feeding** anjuran **WHO 2023**. `[jeda 0.3s]` Meta-analisis WHO oleh **Elorriaga** tahun **2021** atas **26 uji acak terkontrol** pada **lebih dari sepuluh ribu anak** usia 6 sampai 23 bulan membuktikan pemberian makan responsif nyata **menurunkan penolakan makan** dan **meningkatkan suapan makan mandiri lebih dari 14 persen**. `[jeda 0.4s]`

### [s04 · 1:10–1:50] Nuansa Usia sDOR & Kalibrasi Dessert < 2 Tahun *(86 kata)*
`[terstruktur, sangat jelas pada batas usia]`  
Ingat, **sDOR berubah bertahap sesuai usia**. Bayi **0 sampai 6 bulan** sebelum MPASI masih **on demand**, orang tua hanya menentukan **apa** berupa ASI atau formula. Usia **6 sampai 12 bulan** setelah mulai MPASI adalah **masa transisi**, barulah **sDOR penuh** berlaku di usia **1 sampai 3 tahun ke atas** setiap **2 sampai 3 jam**. `[jeda 0.4s]` `[penekanan lembut]` KidoMido juga **tidak mengadopsi** saran **dessert manis** bersamaan makan untuk anak **di bawah 2 tahun** agar selaras **WHO 2023** dan **AAPD** soal **nol gula tambahan**. Ganti saja dengan buah segar atau lauk familier. `[jeda 0.4s]`

### [s05 · 1:50–2:01] Dari Prinsip ke Praktik — Protokol 7 Langkah KidoMido *(23 kata)*
`[hangat, praktis, bersahabat]`  
Agar mudah dijalankan setiap hari, **KidoMido** menyatukan **Feeding Rules i-de-a-i**, **sDOR**, dan **responsive feeding WHO 2023** ke dalam **Protokol 7 Langkah Meja Makan**. `[jeda 0.3s]`

### [s06 · 2:01–2:21] Langkah 1 sampai 4 — Persiapan Singkat Sebelum Suapan Pertama *(44 kata)*
`[ritmis, praktis, teratur]`  
**Langkah 1 sampai 4** adalah persiapan singkat dari Lesson empat titik satu: jaga **jeda 2 sampai 3 jam** dengan **air putih** saja, tangkap **tanda lapar**, pastikan si kecil **tidak mengantuk**, lalu dudukkan stabil bebas layar dengan **porsi kecil** serta satu sampai dua **makanan familier**. `[jeda 0.4s]`

### [s07 · 2:21–2:51] Langkah 5 — Patokan IDAI 10–15 Menit & Izin Stop Lebih Awal Bila Stres *(64 kata)*
`[tenang, mantap, melegakan]`  
**Langkah 5** adalah momen paling menantang. Bila si kecil menolak, tawarkan ulang secara **netral** tanpa membujuk atau memaksa. `[jeda 0.3s]` Patokan resmi **i-de-a-i** adalah **mengakhiri sesi dengan tenang** setelah **10 sampai 15 menit** bila tetap menolak, dengan batas total **30 menit**. Selaras **sDOR**, bila sejak **menit ke-5 sampai ke-7** ia sudah menangis atau menolak tegas karena stres, Bunda dan Ayah **boleh mengakhiri lebih awal** tanpa marah. `[jeda 0.4s]`

### [s08 · 2:51–3:17] Langkah 6 & 7 — Observasi Awal & Tutup Tanpa Menu Darurat *(57 kata)*
`[analitis lembut, jelas]`  
**Langkah 6** membantu **observasi awal di rumah**: bila **1 sampai 2 suap dilepeh**, cek **tekstur, suhu, atau gusi**; bila **langsung menolak seketika**, cek **aroma, tampilan baru, atau belum lapar**, sambil tetap mewaspadai sariawan atau nyeri mulut. `[jeda 0.3s]` Lalu **Langkah 7**: tutup netral, tahan diri untuk **tidak langsung memberi susu atau camilan darurat**, dan ulangi paparan di jadwal berikutnya. `[jeda 0.4s]`

### [s09 · 3:17–3:40] Validasi Extinction Burst — Kenapa Hari Kedua Terasa "Makin Susah"? *(50 kata)*
`[hangat, menenangkan, menguatkan]`  
Satu hal yang sering membuat orang tua hampir menyerah di hari kedua: bila dulu sering ada bujukan atau paksaan, **protes anak bisa sempat menguat sementara**, yang dikenal sebagai **extinction burst**, saat ia menguji apakah meja makan sungguh aman. `[jeda 0.3s]` Kuncinya adalah **ketenangan emosi pengasuh** dan obrolan santai di luar hitungan suapan. `[jeda 0.4s]`

### [s10 · 3:40–3:57] Latihan 3 Hari & Kapan Butuh Dokter Spesialis Anak *(38 kata)*
`[praktis, lalu tegas hati-hati pada tanda rujukan]`  
Tiga hari ini, latih komitmen tenang di ceklis bawah. Bila protokol sudah konsisten tetapi **penolakan menetap hampir tiap sesi** selama **dua minggu atau lebih**, atau berat badan membuat cemas, segera catat data dan konsultasikan ke **Dokter Spesialis Anak**. `[jeda 0.4s]`

### [s11 · 3:57–4:13] Penutup & Jembatan ke Lesson 4.3 *(35 kata)*
`[hangat, optimis, memberdayakan]`  
Melepas kendali jumlah suapan justru mengembalikan nafsu makan si kecil. Di **Lesson empat titik tiga**, kita belajar mencatat data emas lewat **Food Journaling** dan **skala BAB anak**. Yuk coba simulasi skenario dan kuis di bawah! `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

### Scene `s01` — Pembuka: Menghentikan Adu Kuat di Meja Makan
- **Timing & Durasi + Act/Beat:** `0:00–0:24` (`24s` · frame `0–720`) · **Act 1: Empati & Garis Batas sDOR** · Beat 1 (Pembuka Konflik → Solusi Batas Peran).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.16`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"04.2"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · LESSON 4.2` + `logo-mark.svg`. Tengah (`y: 240..690`): `tug-of-war-spoon.svg` — dua panah tegangan tarik-menarik saling berhadapan di atas `illo-bowl.svg` (tanpa karakter manusia) dengan balon teks `"1 suap lagi, pesawat masuk!"` yang meredup. Bawah (`y: 760..890`): slab pill miring `-2.5deg` Teal.
- **Visual Hero:** Di menit `0:18`, garis vertikal bercahaya Teal `#12977A` melesat membelah dua panah tegangan, mengubah tanda tarik-menarik menjadi simbol keseimbangan (`scale`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "pesawatnya mau masuk ... mulut si kecil mengatup"` (`0:02.0`) → Dua panah Coral bergetar saling tarik di atas mangkuk.
  - `Saat VO: "piring harus bersih"` (`0:13.8`) → Stempel Coral tipis `"Beban: Piring Harus Bersih"` dicoret rapi.
  - `Saat VO: "akhiri adu kuat ... batas peran yang jelas"` (`0:19.0`) → Garis Teal membelah tengah; slab pill miring Teal `"Tarik Garis Batas Peran"`.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:23.2–0:24.0`):** Garis vertikal Teal di tengah membelah layar ke kiri dan kanan seperti pintu geser membuka papan sDOR terang `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:19.0` `sfx-line-draw.wav`; `0:23.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Konsep sDOR: Wilayah Orang Tua vs Wilayah Anak
- **Timing & Durasi + Act/Beat:** `0:24–0:46` (`22s` · frame `720–1380`) · **Act 1** · Beat 2 (Pembagian Peran Ellyn Satter Institute).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Split Wash: Lapisan lembut Navy tint `#E8EBF2` di separuh kiri & Teal tint `#D5F1E8` di separuh kanan (`opacity 0.55`).
  3. Lapisan Kedalaman: Teks hantu `"sDOR"` (`Fredoka 700`, `340px`, Navy `opacity 0.05`, pusat).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): judul `Division of Responsibility (sDOR)` + pill Teal `"Peta Peran Ellyn Satter Institute"`. Tengah (`y: 220..870`): `sdor-split-board.svg` — 2 kartu besar simetris (`780×610px`, gap `60px`, tanpa left-border stripe).
- **Visual Hero (`sdor-split-board.svg`):**
  - **Kartu Kiri — Navy `#1A2744` (`WILAYAH ORANG TUA`):** 3 baris besar Star Yellow `#FCBF10` + sub-label putih:
    1. **`APA (What)`** — *Menu bergizi + 1–2 lauk familier*
    2. **`KAPAN (When)`** — *Jadwal teratur*
    3. **`DI MANA (Where)`** — *Meja makan tenang tanpa layar*
  - **Kartu Kanan — Putih beraksen Teal `#12977A` (`WILAYAH SI KECIL`):** 2 baris besar Teal `#0E7C64` + sub-label Navy:
    1. **`MAU ATAU TIDAK (Whether)`** — *Memilih mencicipi atau belum mau*
    2. **`SEBERAPA BANYAK (How Much)`** — *Sesuai sinyal lapar–kenyang tubuhnya*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Satter Division of Responsibility atau sDOR"` (`0:25.5`) → Judul & garis batas vertikal menyala bersih.
  - `Saat VO: "apa menu bergizinya, kapan jadwalnya, dan di mana tempat makan"` (`0:31.5`) → 3 baris di Kartu Kiri menyala berurutan (`WHAT`, `WHEN`, `WHERE`).
  - `Saat VO: "apakah ia mau makan dan seberapa banyak"` (`0:39.0`) → 2 baris di Kartu Kanan menyala berurutan (`WHETHER`, `HOW MUCH`).
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (The Satter Division of Responsibility in Feeding, 2026)"` — tampil `0:27.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:45.2–0:46.0`):** Kartu Kiri Navy meluas penuh menyapu layar ke panggung data gelap `s03`.
- **Cue Musik & SFX:** BGM `0.19`. `0:31.5` (3 ketukan) & `0:39.0` (2 ketukan) `sfx-wood-pop.wav`; `0:45.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Bukti Kuat Responsive Feeding: 26 RCT WHO
- **Timing & Durasi + Act/Beat:** `0:46–1:10` (`24s` · frame `1380–2100`) · **Act 2: Bukti Ilmiah & Nuansa Usia** · Beat 1 (WHO 2023 & Elorriaga 2021).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Tekstur: Grid teknik halus Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Angka hantu `"26 RCT"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"BUKTI RESPONSIVE FEEDING · WHO 2023"` + badge `Elorriaga et al., 2021 · 26 RCT · >10.000 anak (6–23 bln)`. Tengah (`y: 240..720`): `rf-evidence-twinbars.svg` (2 kartu data putih besar berdampingan). Bawah (`y: 760..870`): strip alur 3 simpul (`Sinyal Anak → Respons Hangat → Self-Regulation`).
- **Visual Hero (`rf-evidence-twinbars.svg`):**
  - **Kartu Kiri (chip `#FFE4E0`, ikon `trending-down`):** Headline Teal besar: **`Penolakan Makan Menurun`** *(Bukti meta-analisis WHO · Elorriaga et al., 2021)*.
  - **Kartu Kanan (chip `#D5F1E8`, ikon `trending-up`):** Angka besar `Fredoka 700 tabular-nums · 84px` Teal: **`> +14%`** — **`Suapan Makan Mandiri Meningkat`** *(+14,42% · Kepastian Bukti Tinggi)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "26 uji acak terkontrol pada lebih dari sepuluh ribu anak"` (`0:53.5`) → Counter badge `26 RCT · 10.009 anak` menyala.
  - `Saat VO: "nyata menurunkan penolakan makan"` (`1:00.5`) → Kartu Kiri animasi panah turun menyala.
  - `Saat VO: "meningkatkan suapan makan mandiri lebih dari 14 persen"` (`1:04.0`) → Kartu Kanan batang naik + angka `> +14%` & lencana `Bukti Tinggi`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: WHO (2023) & Elorriaga et al., 2021 (SRMA 26 RCT, n = 10.009 anak usia 6–23 bulan)"` — tampil `0:53.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +12px → -12px`. **Transisi keluar (`1:09.2–1:10.0`):** Tiga simpul di strip bawah memanjang horizontal berubah menjadi **garis waktu 3 tahap usia** di kanvas terang `s04`.
- **Cue Musik & SFX:** BGM `0.18`. `1:00.5` `sfx-wood-pop.wav`; `1:04.0` `sfx-metric-rise.wav`; `1:09.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Nuansa Usia sDOR & Kalibrasi Dessert < 2 Tahun
- **Timing & Durasi + Act/Beat:** `1:10–1:50` (`40s` · frame `2100–3300`) · **Act 2** · Beat 2 (Transisi Usia `0–6 bln → 6–12 bln → 1–3 thn+` + Kalibrasi Nol Gula `<2 Thn`).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"USIA"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`, kanan atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 76px`): slab pill miring `-2deg` Navy `"NUANSA USIA sDOR · TIDAK KAKU SEJAK LAHIR"`. Tengah (`y: 200..560`): `sdor-age-timeline.svg` — 3 kartu tahap usia berpanah horizontal (`lebar 520px`, gap `50px`, tanpa left-border stripe). Bawah (`y: 620..880`): kartu kalibrasi KidoMido beraksen Coral tint `#FFE4E0` & Teal `#D5F1E8`.
- **Visual Hero (`sdor-age-timeline.svg`):**
  1. **`0–6 Bulan (Sebelum MPASI)`** (chip `#E8EBF2`): **`On-Demand`** — *Orang tua HANYA tentukan WHAT (ASI/formula); bayi tentukan kapan–seberapa banyak*.
  2. **`6–12 Bulan (Mulai MPASI)`** (chip `#FFF2C7`): **`Masa Transisi`** — *Sebagian on-demand, sebagian mulai jadwal MPASI*.
  3. **`1–3 Tahun ke Atas`** (chip `#D5F1E8`): **`sDOR Penuh`** — *Jadwal tiap 2–3 jam · What/When/Where vs Whether/How Much*.
  - **Kartu Bawah Kalibrasi KidoMido (chip `#FFE4E0`):** **`Kalibrasi < 2 Tahun: Tidak Mengadopsi Dessert Manis`** — dicoret halus *"Dessert manis di makan utama"* → diganti pill Teal `"Buah Segar / Lauk Familier (Nol Gula Tambahan · WHO 2023 & AAPD)"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "0 sampai 6 bulan sebelum MPASI masih on demand"` (`1:14.0`) → Kartu tahap 1 menyala Slate.
  - `Saat VO: "6 sampai 12 bulan setelah mulai MPASI adalah masa transisi"` (`1:22.0`) → Kartu tahap 2 menyala Star Yellow.
  - `Saat VO: "sDOR penuh berlaku di usia 1 sampai 3 tahun ke atas setiap 2 sampai 3 jam"` (`1:28.0`) → Kartu tahap 3 menyala Teal.
  - `Saat VO: "tidak mengadopsi saran dessert manis ... di bawah 2 tahun ... nol gula tambahan"` (`1:35.0`) → Kartu bawah kalibrasi terangkat; pill dessert dicoret, pill buah segar menyala Teal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026); WHO (2023) & AAPD (2025)"` — tampil `1:14.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:49.2–1:50.0`):** Tiga kartu tahap usia melipat menumpuk ke pusat lalu mekar menjadi **3 lencana landasan praktis** di panggung Slate `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:49.2`. 3 ketukan `sfx-wood-pop.wav`; `1:36.5` `sfx-stamp-soft.wav`; `1:49.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Dari Prinsip ke Praktik: Protokol 7 Langkah KidoMido
- **Timing & Durasi + Act/Beat:** `1:50–2:01` (`11s` · frame `3300–3630`) · **Act 3: Protokol 7 Langkah Meja Makan** · Beat 1 (Jembatan Sintesis 3 Landasan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Tekstur: Garis blueprint halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Angka hantu `"07"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.06`, pusat belakang).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 86px`): pill Star Yellow `"DARI PRINSIP KE PRAKTIK HARIAN"`. Tengah (`y: 230..840`): `synthesis-3badges-bridge.svg` — 3 kartu sumber di atas menyatu melalui garis penghubung ke kapsul besar Navy di bawah.
- **Visual Hero (`synthesis-3badges-bridge.svg`):**
  - 3 Lencana Landasan (kartu putih, tanpa left-border stripe): **`1. Feeding Rules IDAI`** + **`2. sDOR (Ellyn Satter)`** + **`3. Responsive Feeding WHO (2023)`**.
  - Panah menyatu ke kapsul besar Navy `#0F1A30`: **`Protokol 7 Langkah Meja Makan KidoMido`** + sub-pill Teal `"Panduan Operasional Praktis Sehari-hari"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Feeding Rules i-de-a-i, sDOR, dan responsive feeding WHO 2023"` (`1:52.5`) → Ketiga lencana sumber menyala dan mengalirkan garis ke bawah.
  - `Saat VO: "Protokol 7 Langkah Meja Makan"` (`1:57.0`) → Kapsul utama tengah menyala terang.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Landasan: IDAI (2015, 2016) · Ellyn Satter Institute (2026) · WHO (2023)"` — tampil `1:52.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`2:00.2–2:01.0`):** Kapsul `"Protokol 7 Langkah"` membuka secara horizontal ke kiri-kanan menjadi **jalur 4 langkah persiapan** di kanvas terang `s06`.
- **Cue Musik & SFX:** BGM `0.18`. `1:52.5` 3 ketukan `sfx-wood-pop.wav`; `2:00.2` `sfx-soft-whoosh.wav`.

### Scene `s06` — Langkah 1 sampai 4: Persiapan Singkat Sebelum Suapan Pertama
- **Timing & Durasi + Act/Beat:** `2:01–2:21` (`20s` · frame `3630–4230`) · **Act 3** · Beat 2 (Alur Persiapan Ringkas Langkah 1–4).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Samping: Radial wash lembut Teal tint `#D5F1E8` (`opacity 0.60`, kanan bawah).
  3. Lapisan Kedalaman: Teks hantu `"1–4"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kiri bawah).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 80px`): slab pill miring `-2deg` Teal `"LANGKAH 1–4 · PERSIAPAN SINGKAT (LESSON 4.1)"`. Tengah (`y: 250..790`): `protocol-steps-1to4.svg` — 4 kartu vertikal putih sejajar berpanah (`lebar 390px`, `tinggi 500px`, gap `40px`, tanpa left-border stripe).
- **Visual Hero (`protocol-steps-1to4.svg`):**
  1. **`01 · Jeda 2–3 Jam`** (chip `#D5F1E8`, ikon `clock`): *Hanya air putih di sela jadwal*.
  2. **`02 · Tanda Lapar`** (chip `#FFF2C7`, ikon `sparkles`): *Antusias, meraih sendok, atau jam rutin*.
  3. **`03 · Tidak Mengantuk`** (chip `#E8EBF2`, `illo-moon.svg` mini): *Energi cukup; selaras tidur–makan*.
  4. **`04 · Duduk + 1–2 Familier`** (chip `#D5F1E8`, `illo-bowl.svg` mini): *Stabil, porsi kecil, nol layar, + 1–2 makanan familier*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "jeda 2 sampai 3 jam dengan air putih saja"` (`2:04.5`) → Kartu `01` memantul masuk.
  - `Saat VO: "tangkap tanda lapar"` (`2:08.5`) → Panah meluncur + Kartu `02` memantul masuk.
  - `Saat VO: "tidak mengantuk"` (`2:11.0`) → Panah meluncur + Kartu `03` memantul masuk.
  - `Saat VO: "dudukkan stabil bebas layar ... satu sampai dua makanan familier"` (`2:13.5`) → Kartu `04` menyala Teal dengan tag `1–2 Menu Familier`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016) · Ellyn Satter Institute (2026) · Pérez-Escamilla et al. (2021)"` — tampil `2:04.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan mengikuti alur `1→4`. **Transisi keluar (`2:20.2–2:21.0`):** Kartu `04` menukik ke depan (*dive-zoom*) membentuk **lingkar stopwatch Langkah 5** di panggung gelap `s07`.
- **Cue Musik & SFX:** BGM `0.19`. 4 ketukan ritmis `sfx-wood-pop.wav`; `2:20.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Langkah 5: Patokan IDAI 10–15 Menit & Izin Stop Lebih Awal Bila Stres
- **Timing & Durasi + Act/Beat:** `2:21–2:51` (`30s` · frame `4230–5130`) · **Act 3** · Beat 3 (Batas Waktu Berhenti Tenang + Opsi Menit 5–7).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Star Yellow `#FCBF10` (`opacity 0.16`, kiri di belakang stopwatch) + Teal `#12977A` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"#05"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"LANGKAH 5 · TAWARKAN NETRAL & BERHENTI TENANG"`. Kiri (`x: 130..820`): `decision-timer-10to15.svg` (stopwatch melingkar `tabular-nums` 3 zona). Kanan (`x: 890..1800`): 3 kartu aturan berurutan vertikal (tanpa left-border stripe).
- **Visual Hero (`decision-timer-10to15.svg`):**
  - Stopwatch datar dengan 3 sektor berwarna pada lingkar `30 menit`:
    - Sektor Teal **`5–7 mnt`** *(Boleh stop lebih awal jika menangis / tegas menolak karena stres — sDOR)*.
    - Sektor Star Yellow **`10–15 mnt`** *(Patokan resmi stop netral IDAI bila tetap menolak)*.
    - Batas garis tegas **`30 mnt`** *(Batas maksimal total sesi bila anak masih aktif makan)*.
  - 3 Kartu Kanan (permukaan `#1A2744`, border Slate):
    1. **`Tawarkan Ulang Secara Netral`** *(Tanpa membujuk, tanpa memaksa)*.
    2. **`Patokan Resmi IDAI: Stop di 10–15 Menit`** *(Bila konsisten tetap menolak; maks total 30 mnt)*.
    3. **`Fleksibel sDOR: Boleh Lebih Awal (5–7 Menit)`** *(Bila anak menangis / stres agar meja makan bukan hukuman)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tawarkan ulang secara netral tanpa membujuk atau memaksa"` (`2:24.5`) → Kartu 1 menyala; jarum stopwatch mulai berjalan tenang.
  - `Saat VO: "Patokan resmi i-de-a-i ... 10 sampai 15 menit ... batas total 30 menit"` (`2:30.5`) → Sektor Star Yellow `10–15 MNT` menyala terang & Kartu 2 terkunci.
  - `Saat VO: "sejak menit ke-5 sampai ke-7 ia sudah menangis ... boleh mengakhiri lebih awal"` (`2:40.5`) → Sektor Teal `5–7 MNT` berdenyut lembut & Kartu 3 menyala.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015 & 2016: patokan 10–15 mnt, maks 30 mnt) & Ellyn Satter Institute (2026)"` — tampil `2:30.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`2:50.2–2:51.0`):** Jarum stopwatch bercabang menjadi **dua panah diagonal** yang menyapu panggung berubah menjadi Deep Teal `s08`.
- **Cue Musik & SFX:** BGM `0.18`. `2:32.0` `sfx-timer-chime.wav`; `2:42.0` `sfx-wood-pop.wav`; `2:50.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Langkah 6 & 7: Observasi Awal & Tutup Tanpa Menu Darurat
- **Timing & Durasi + Act/Beat:** `2:51–3:17` (`26s` · frame `5130–5910`) · **Act 3** · Beat 4 (Observasi Awal Langkah 6 & Penutup Netral Langkah 7).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"6 · 7"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill Navy `"LANGKAH 6 · OBSERVASI AWAL DI RUMAH"`. Tengah (`y: 195..545`): `rejection-branch-6to7.svg` — 2 kartu cabang putih berdampingan (`780×310px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 590..875`): kartu lebar Navy `"LANGKAH 7 · TUTUP NETRAL & TANPA 'MENU DARURAT'"`.
- **Visual Hero (`rejection-branch-6to7.svg`):**
  - **Kartu 6A (chip `#FFF2C7`, ikon `search`):** **`1–2 Suap Lalu Dilepeh`** → *Cek tekstur (kering/kasar), suhu, atau gusi*.
  - **Kartu 6B (chip `#E8EBF2`, ikon `search`):** **`Langsung Menolak Seketika`** → *Cek aroma, tampilan baru (neophobia), atau belum lapar*.
  - Tag kecil di tengah jembatan: *"Tetap waspadai sariawan, nyeri mulut, atau refluks di kedua kondisi"*.
  - **Blok Bawah Langkah 7 (`#0F1A30`, `illo-speech.svg`):** Kalimat netral (`"Makan sudah selesai ya, kita makan lagi di jam selingan"`) + stempel Coral dicoret `"Susu / Camilan Pengganti Darurat"` + pill Teal `"Ulangi Paparan Tenang"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "1 sampai 2 suap dilepeh, cek tekstur, suhu, atau gusi"` (`2:54.5`) → Cabang `6A` memantul menyala.
  - `Saat VO: "langsung menolak seketika, cek aroma, tampilan baru, atau belum lapar"` (`2:59.0`) → Cabang `6B` memantul menyala; tag sariawan/nyeri mulut muncul lembut.
  - `Saat VO: "Langkah 7: tutup netral ... tidak langsung memberi susu atau camilan darurat"` (`3:06.5`) → Blok Langkah 7 terangkat; stempel menu darurat dicoret rapi.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Sumber: Panduan operasional KidoMido (IDAI 2015/2016 & sDOR 2026)"` — tampil `2:54.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:16.2–3:17.0`):** Panah `"Ulangi Paparan Tenang"` di kanan bawah melesat memanjang menjadi **kurva *extinction burst*** di kanvas terang `s09`.
- **Cue Musik & SFX:** BGM `0.17`, swell halus `0.28` di `3:16.2`. `2:54.5` & `2:59.0` `sfx-branch-click.wav`; `3:10.0` `sfx-stamp-soft.wav`; `3:16.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Validasi Extinction Burst: Kenapa Hari Kedua Terasa "Makin Susah"?
- **Timing & Durasi + Act/Beat:** `3:17–3:40` (`23s` · frame `5910–6600`) · **Act 4: Menjaga Ketenangan & Latihan 3 Hari** · Beat 1 (*Extinction Burst* & Sikap *Chill*).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Halo: Lingkaran lembut Teal tint `#D5F1E8` (`radius 360px`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"TENANG"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1040`): `adaptation-curve-chill.svg` (grafik kurva intensitas protes: bukit sementara di Hari 1–3 berlabel `Extinction Burst` lalu turun stabil di zona aman Teal). Kanan (`x: 1100..1810`): kartu penenang `illo-heart.svg` + `illo-speech.svg`.
- **Visual Hero (`adaptation-curve-chill.svg`):**
  - Kurva halus bezier: puncak kecil berwarna Star Yellow `#FCBF10` berlabel `"Hari 1–3 · Extinction Burst (Protes Sempat Menguat)"` → menurun mulus menjadi garis Teal `#12977A` `"Ritme Tenang Terbentuk"`.
  - Kartu kanan putih (tanpa left-border stripe): **`Kunci Pengasuh: Emosi Tenang (Chill)`** — *"Hadir hangat · Obrolan santai di luar hitungan suapan"*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hampir menyerah di hari kedua ... protes anak bisa sempat menguat sementara"` (`3:20.0`) → Kurva menanjak membentuk puncak kuning kecil.
  - `Saat VO: "extinction burst, saat ia menguji apakah meja makan sungguh aman"` (`3:26.5`) → Label `Extinction Burst` menyala; titik kurva melewati puncak dan melandai ke zona Teal.
  - `Saat VO: "ketenangan emosi pengasuh dan obrolan santai"` (`3:33.0`) → Kartu kanan + `illo-heart.svg` berdenyut lembut.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026)"` — tampil `3:26.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`3:39.2–3:40.0`):** Kurva Teal yang datar meluas vertikal menjadi **4 baris ceklis** di panggung Slate `s10`.
- **Cue Musik & SFX:** BGM `0.18`. `3:33.0` `sfx-breath-chime.wav`; `3:39.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Latihan 3 Hari & Kapan Butuh Dokter Spesialis Anak
- **Timing & Durasi + Act/Beat:** `3:40–3:57` (`17s` · frame `6600–7110`) · **Act 4** · Beat 2 (Ceklis 3 Hari & Batas Rujukan ≥2 Minggu).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Tekstur: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"3 HARI"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"LATIHAN MEJA MAKAN TENANG · 3 HARI"`. Tengah (`y: 200..590`): 4 kartu ceklis putih ringkas grid 2×2 (tanpa left-border stripe). Bawah (`y: 650..875`): strip rujukan Alert Crimson `#B82B2B`.
- **Visual Hero:**
  - **4 Kartu Ceklis (chip ikon + centang animasi Teal):**
    1. `utensils` — **`Sertakan 1–2 Makanan Familier`**
    2. `message-circle` — **`Ganti Bujukan → Obrolan Netral`**
    3. `timer` — **`Stop 10–15 Mnt (5–7 Mnt Bila Stres)`**
    4. `shield-alert` — **`Siap Hadapi Extinction Burst · Tanpa Menu Darurat`**
  - **Strip Alert Crimson (`#B82B2B`, chip `stethoscope`):** **`Kapan Butuh Evaluasi Sp.A?`** — *Protokol sudah konsisten, namun penolakan menetap hampir tiap sesi `≥ 2 minggu`, asupan menyempit, atau cemas berat badan → catat Food Journal & konsultasi Sp.A*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "latih komitmen tenang di ceklis bawah"` (`3:41.5`) → 4 kartu ceklis tercentang berurutan cepat (`stagger 0.3s`).
  - `Saat VO: "penolakan menetap hampir tiap sesi selama dua minggu atau lebih ... Dokter Spesialis Anak"` (`3:47.0`) → Strip Alert Crimson bawah menyala tegas.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016) & Konsensus PFD Goday et al., 2019 (kriteria ≥2 minggu)"` — tampil `3:47.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +6px → -6px`. **Transisi keluar (`3:56.2–3:57.0`):** Kartu ceklis & strip rujukan berputar **3D flip** membuka penutup Navy `s11`.
- **Cue Musik & SFX:** BGM `0.20`. `3:41.8` 4 denting `sfx-check-bell.wav`; `3:47.5` `sfx-wood-pop.wav`; `3:56.2` `sfx-soft-whoosh.wav`.

### Scene `s11` — Penutup & Jembatan ke Lesson 4.3
- **Timing & Durasi + Act/Beat:** `3:57–4:13` (`16s` · frame `7110–7590`) · **Act 5: Penutup & Navigasi** · Beat 1 (Rangkuman & Preview Lesson 4.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"4.3 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg`. Tengah-atas (`y: 235..385`): headline kinetik + 2 pill rangkuman (`sDOR Jelas` · `7 Langkah Tenang`). Tengah-bawah (`y: 465..695`): kartu preview `Lesson 4.3`. Bawah (`y: 770..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #45557A`, `rx: 26px`) bertajuk `"Berikutnya · Lesson 4.3: Food Journaling & Skala BAB mBSFS-C"` dengan chip ikon `clipboard-list` dan tag `"Data Emas 7 Hari"`. Tombol pill Teal `#12977A`: `"Latih Simulasi Skenario & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Melepas kendali jumlah suapan justru mengembalikan nafsu makan"` (`3:57.5`) → Headline & 2 pill rangkuman menyala lembut.
  - `Saat VO: "Lesson empat titik tiga ... Food Journaling dan skala BAB anak"` (`4:03.0`) → Kartu preview `Lesson 4.3` muncul terang.
  - `Saat VO: "coba simulasi skenario dan kuis di bawah"` (`4:08.2`) → Tombol CTA Teal berdenyut halus; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson `4.3`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `4:08.0` BGM swell ke `0.36`, resolve chord & fade out di `4:11.5–4:13.0`. `3:58.0` `sfx-breath-chime.wav`; `4:08.2` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| sDOR: tugas orang tua = *what, when, where*; tugas anak = *whether, how much* (`s02`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-sdor`) (`edukasi_klinis`) |
| *Responsive feeding* (WHO 2023): meta-analisis **`26` RCT (>10.000 anak, 6–23 bln)** nyata menurunkan penolakan makan & meningkatkan suapan mandiri **> +14%** (`+14,42%`, kepastian tinggi); detail CI & konteks studi ada di Accordion MDX (`s03`) | 100% cocok (`04-02` & `M4-C02`) | **Elorriaga et al. (2021)** (SRMA WHO) & **WHO Guideline (2023)** (`systematic_review` & `pedoman`) |
| Nuansa usia sDOR: `0–6 bln` (sebelum MPASI) = *on demand* (orang tua hanya *what*); `6–12 bln` mulai MPASI = masa transisi; **`1–3 thn ke atas`** = sDOR penuh tiap `2–3 jam`; protes awal (*extinction burst*) sempat menguat bila sebelumnya sering dipaksa (`s04`, `s09`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-feeding-ages`) (`edukasi_klinis`) |
| Kalibrasi KidoMido: TIDAK mengadopsi saran *dessert* manis bersamaan makan utama untuk anak **`< 2 tahun`** (nol gula tambahan `< 2 tahun`) (`s04`) | 100% cocok (`04-02` & `M4-C02`) | **WHO (2023)** & **AAPD ECC Policy (2025)** (`pedoman`) |
| **Protokol 7 Langkah Meja Makan** = panduan operasional KidoMido yang memadukan IDAI (2015/2016) + sDOR + *responsive feeding* WHO (2023); penjelasan asal sintesis ditaruh di Accordion MDX (`s05`) | 100% cocok (`04-02` & `M4-C02`) | Sintesis operasional KidoMido (`M4-C02`) |
| Langkah 5: patokan resmi **IDAI** tawarkan netral & akhiri setelah **`10–15 menit`** bila tetap menolak (maks total **30 menit**); selaras sDOR boleh lebih awal (`5–7 mnt`) bila anak tegas menolak/stres (`s07`) | 100% cocok (`04-02` & `M4-C02`) | **IDAI (2015 & 2016)** & **Ellyn Satter Institute (2026)** (`edukasi_klinis`) |
| Langkah 6 (1–2 suap dilepeh vs langsung menolak) = panduan observasi awal di rumah sambil tetap mewaspadai sariawan/nyeri mulut (`s08`) | 100% cocok (`04-02` & `M4-C02`) | Kalibrasi klinis `M4-C02` |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menyebut "Protokol 7 Langkah" sebagai pedoman resmi bernama "7 Langkah WHO" — selalu posisikan sebagai panduan praktis KidoMido yang menyatukan IDAI, sDOR, dan WHO 2023.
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
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · LESSON 4.2"`
  - Judul besar 2 baris (`Fredoka 700 · 84px`, putih): `"sDOR +"` / slab pill miring `-2.5deg` Teal `#12977A` `"Protokol 7 Langkah"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Bagi Peran Tanpa Konflik · Stop Tenang 10–15 Menit"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Diagram mini papan belah dua (`Orang Tua: What·When·Where` vs `Anak: Whether·How Much`) di atas 7 titik langkah bernomor `1–7` — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-02-sdor-protokol-7-langkah.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:24" label="Pembagian peran sDOR: wilayah orang tua vs anak" />` | What, When, Where vs Whether, How Much | `## Peta Pembagian Peran sDOR & Landasan Responsive Feeding` |
| `<Timestamp t="0:46" label="Bukti 26 RCT WHO: penolakan turun, mandiri naik" />` | Elorriaga (2021) & WHO (2023) | Paragraf *Responsive Feeding* |
| `<Timestamp t="1:10" label="Nuansa usia sDOR & kalibrasi nol dessert <2 tahun" />` | 0–6 bln on demand → 6–12 bln transisi → 1–3 thn+ penuh | `### Nuansa Usia sDOR yang Sering Disalahpahami!` |
| `<Timestamp t="1:50" label="Protokol 7 Langkah Meja Makan KidoMido" />` | Paduan IDAI + sDOR + WHO 2023 | `## Protokol 7 Langkah Meja Makan KidoMido` |
| `<Timestamp t="2:01" label="Langkah 1–4: persiapan singkat & 1–2 lauk familier" />` | Jeda 2–3 jam, lapar, tidak mengantuk, familier | Daftar Langkah 1–4 & Flowchart |
| `<Timestamp t="2:21" label="Langkah 5: stop netral 10–15 mnt & izin 5–7 mnt bila stres" />` | Tawarkan netral & opsi berhenti lebih awal | Langkah 5 & `<CaseStudy>` |
| `<Timestamp t="2:51" label="Langkah 6–7: observasi awal & tanpa menu darurat" />` | Cek tekstur/aroma & tutup netral | Langkah 6–7 |
| `<Timestamp t="3:17" label="Kenali extinction burst di hari ke-1 sampai ke-3" />` | Uji batas aman & ketenangan pengasuh (chill) | `## Mengapa Hari-Hari Pertama Kadang Terasa "Makin Susah"? Kenali Extinction Burst!` |
