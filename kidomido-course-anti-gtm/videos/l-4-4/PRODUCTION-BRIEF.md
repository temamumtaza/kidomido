# Production Brief — Lesson 4.4: Food Chaining & Paparan Berulang (`l-4-4`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-4` · Modul 4 — Lesson `4.4`: **Food Chaining & Paparan Berulang** |
| **Sumber MDX & Evidence** | [04-04-food-chaining-paparan-berulang.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-04-food-chaining-paparan-berulang.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C04` — Prioritas 4.3) · Acuan Visual: [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/STORYBOARD.md) |
| **Target Durasi** | **4:12** (`252 detik` · `7.560 frame` pada 30 fps) |
| **Jumlah Kata VO** | **547 kata** (`videos/l-4-4/vo-script.txt`) · Ritme **130,2 WPM** |
| **Jumlah Scene** | **10 scene** (`s01`–`s10`) dalam 5 Act |
| **Arc Emosi** | **Empati & Pelurusan Label "Anti Sayur"** (`s01`) → **Fondasi Bukti Kuat Paparan Berulang 8–10+ Hari & 4 Nuansa USDA/NESR** (`s02–s04`) → **Kejujuran Bukti & Kreativitas Jembatan Food Chaining** (`s05–s07`) → **Messy Play Terpisah & Batas Stres Sensori Klinis** (`s08–s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Target Food** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Paparan 8–10+ Hari & Accepted Food** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Hari 1–3 Ditolak & Label "Anti Sayur"** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Hari 4–7 Adaptasi & Catatan Transparansi** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Batasan Ilmiah & Messy Play Luar Meja** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Tanda Stres Sensori Berat → Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di chip tint-100** atau **slab pill badge miring (`-2deg` s.d. `-3deg`)**. Zero merek komersial.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s10`).
   - `illo-sprout.svg` — Motif tunas sayur segar & pertumbuhan variasi rasa (`s01`, `s02`, `s10`).
   - `illo-journal.svg` — Integrasi catat paparan ke Food Journal (`s04`).
   - `illo-blocks.svg` — Simbol *messy play* di area bermain luar meja makan (`s08`).
   - `illo-bowl.svg` — Mangkuk menu dapur lokal Indonesia (`s07`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-4`):**
   - `day1to3-calendar-card.svg` — Kalender disobek di Hari 1–3 bertanda silang Coral yang merentang menjadi lintasan 10 hari (`s01`).
   - `nesr-exposure-curve.svg` — Kurva penerimaan 3 zona (`Hari 1–3 Waspada` Coral → `Hari 4–7 Sentuh/Cicip` Yellow → `Hari 8–10+ Penerimaan Naik` Teal) + funnel penyaringan `10.844 → 21 studi (14 RCT) · Grade Moderate` (`s02`).
   - `category-wall-diagram.svg` — Diagram dua kotak kategori terpisah: `Sayur A → Sayur B` (panah Teal nyambung) vs `Buah ↛ Sayur` (garis pemisah tegas — tidak lintas kategori) (`s03`).
   - `blindspot-progress-meter.svg` — Pengukur progres mikro (garis naik halus di layar jurnal) vs persepsi samar `"kayaknya sama saja"` (`s04`).
   - `evidence-scale-comparison.svg` — Timbangan kejujuran bukti berdampingan: Kiri Teal besar (`Repeated Exposure · 21 studi / 14 RCT · Grade Moderate`) vs Kanan Slate jujur (`Food Chaining · Retrospektif n = 10 aversi berat · Tanpa Kontrol · BUKAN RCT`) (`s05`).
   - `food-chain-4links.svg` — 4 batu loncatan terhubung mata rantai: `Kentang Goreng Stik` → `Kentang Panggang` → `Ubi Kuning Stik` → `Wortel Panggang Stik` dengan tag 1 sifat berubah di tiap tautan (`s06`).
   - `local-kitchen-3tracks.svg` — 3 jalur rantai bahan lokal datar (Ikan, Sayur, Zat Besi Heme) dengan ikon geometris bersih tanpa merek (`s07`).
   - `messy-play-zone-split.svg` — Split ruang `Area Bermain Sore (Messy Play ✓)` vs `Meja Makan Utama (Bebas Mainan IDAI ✓)` (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `calendar-days`, `trending-up`, `layers`, `eye`, `scale`, `link-2`, `utensils`, `hand`, `alert-triangle`, `stethoscope`, `sparkles`, `check-circle-2`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **Repeated Exposure** | *"ri-pi-tid eks-po-syer"* | Setelah *"Paparan Berulang atau"* |
| **USDA NESR** | *"u-es-de-a nes-er"* | Lembaga peninjau bukti nutrisi AS |
| **Spill** | *"spil"* | Penulis utama tinjauan sistematis 2019 |
| **Grade Bukti Moderate** | *"greid bukti mo-de-ret"* | Peringkat resmi NESR |
| **puree** | *"pyu-re"* | Konsisten dengan Modul 3 |
| **Food Journal** | *"fud jur-nal"* | Jembatan dari Lesson `4.3` |
| **Food Chaining** | *"fud cei-ning"* | Jelas dan natural |
| **accepted food** | *"ek-sep-tid fud"* | Setelah *"makanan yang sudah diterima atau"* |
| **Fishbein & Fraker** | *"fish-bain dan frei-ker"* | Penulis publikasi primer 2006 |
| **Feeding Rules** | *"fi-ding ruls"* | Konsisten dengan Lesson `4.1` |
| **messy play** | *"me-si plei"* | Jelas, hangat |
| **IDAI** | *"i-da-i"* | Ikatan Dokter Anak Indonesia |
| **Food Chain Builder** | *"fud cein bil-der"* | Nama widget interaktif di bawah video |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Mentor nutrisi yang optimis, realistis, dan sangat jujur pada kekuatan sains — memberi semangat maraton yang hangat sekaligus menjaga standar bukti ilmiah tetap transparan.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **130,2 WPM** — segar dan mengalir; perlambat halus (~122 WPM) saat membacakan statistik **USDA NESR** (`21 studi`, `14 uji acak terkontrol`, `Grade Moderate`, `8 sampai 10 hari`, `4 sampai 24 bulan`) di `s02` dan klarifikasi **Fishbein & Fraker** (`tinjauan rekam medis retrospektif`, `hanya 10 anak`, `tanpa kelompok kontrol`) di `s05`.
- **Dinamika Emosi:**
  - `s01`: Hangat, tersenyum ringan memeluk rasa frustrasi orang tua.
  - `s02–s04`: Antusias terkendali, membuka wawasan (*"Temuan keempat USDA NESR justru paling mengejutkan"*).
  - `s05`: Jernih, jujur, tidak *oversell* — membedakan fondasi bukti vs jembatan kreatif.
  - `s06–s08`: Praktis, membumi dengan contoh dapur lokal Indonesia.
  - `s09–s10`: Tegas penuh perhatian pada tanda stres sensori berat, ditutup penuh semangat menuju penutup Modul 4.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-4-4/vo-script.txt \
  --out videos/l-4-4/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang hangat, optimis, realistis, dan sangat jujur secara ilmiah untuk orang tua Indonesia. Tempo sekitar 130 kata per menit, sedikit lebih pelan dan jernih saat membacakan data USDA NESR (21 studi, 14 uji acak terkontrol, Grade Moderate, 8 sampai 10 hari, usia 4 sampai 24 bulan) serta klarifikasi studi Fishbein dan Fraker (tinjauan rekam medis retrospektif pada hanya 10 anak tanpa kelompok kontrol). Eja akronim dengan konsisten: USDA (u-es-de-a), NESR (nes-er), IDAI (i-da-i). Lafalkan Repeated Exposure, puree, Food Journal, Food Chaining, accepted food, Feeding Rules, messy play, dan Food Chain Builder secara natural."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Hopeful Kitchen Acoustic* — **100–106 BPM**, *warm ukulele/acoustic guitar pluck* + *marimba* ringan + *soft piano chords* yang membawa rasa proses bertahap yang menyenangkan tanpa tergesa.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:22`, `1:49`, `3:10`) & Outro (`4:07–4:12`):** Naik halus ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s05` (perbandingan jujur tingkat bukti):** Kurangi perkusi agar pembedaan `14 RCT` vs `retrospektif n = 10` terdengar tajam dan tenang.

### Palet SFX Mikro Halus
- `sfx-calendar-flip.wav` — Bunyi lembaran kalender cepat melompat dari Hari 1 ke Hari 10 (`s01–s02`, `-19 dB`).
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk 3 catatan USDA/NESR & 3 jalur dapur lokal (`-18 dB`).
- `sfx-chain-click.wav` — Klik tautan lembut saat 4 mata rantai Food Chaining tersambung satu per satu (`s06`, `-18 dB`).
- `sfx-stamp-soft.wav` — Klik datar saat dinding pemisah `Buah ↛ Sayur` dan badge `Bukan RCT` terkunci (`s03`, `s05`, `-18 dB`).
- `sfx-sparkle-chime.wav` — Denting hangat saat temuan *"ibu sering tak sadar progres"* tersambung ke Food Journal (`s04`, `-17 dB`).
- `sfx-soft-whoosh.wav` — Transisi morfik sangat halus (`-22 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-4/vo-script.txt).

### [s01 · 0:00–0:22] Pembuka — Penolakan Hari 1–3 Hanyalah Babak Pembuka *(48 kata)*
`[hangat, empatik, senyum ringan]`  
Sudah dua kali dimasak, dua-duanya dilepeh. Wajar jika Bunda dan Ayah mengira si kecil **anti sayur**. `[jeda 0.3s]` Padahal menurut sains nutrisi anak, penolakan **hari pertama sampai ketiga** hanyalah **babak pembuka belajar rasa**. Hari ini kita padukan dua strategi memperluas variasi makan secara tenang, dengan **jujur membedakan kekuatan bukti ilmiahnya**. `[jeda 0.4s]`

### [s02 · 0:22–0:55] Fondasi Bukti Terkuat — Repeated Exposure (USDA/NESR 2019) *(71 kata)*
`[sedikit lebih pelan ~124 WPM, meyakinkan dan akurat]`  
Fondasi bukti terkuat adalah **Paparan Berulang** atau **Repeated Exposure**. Semakin sering makanan hadir tanpa paksaan, otak menandainya sebagai **aman**. `[jeda 0.3s]` Tinjauan sistematis **USDA NESR** oleh **Spill** dan rekan tahun **2019** menyaring sepuluh ribu lebih referensi menjadi **21 studi** termasuk **14 uji acak terkontrol**, dengan **Grade Bukti Moderate**. Kesimpulannya: mencicipi sayur atau buah satu makanan per hari selama **8 sampai 10 hari atau lebih** cenderung meningkatkan penerimaan pada usia **4 sampai 24 bulan**. `[jeda 0.4s]`

### [s03 · 0:55–1:29] Tiga Nuansa Emas USDA/NESR Biar Ekspektasi Realistis *(74 kata)*
`[terstruktur, objektif, membuka wawasan]`  
Agar ekspektasi realistis, pahami **tiga catatan penting** laporan **USDA NESR**. **Pertama**, efek paparan berulang hanya tergeneralisasi **dalam kategori makanan yang sama**, misalnya sayur ke sayur lain, **bukan otomatis** dari buah manis ke sayur. `[jeda 0.3s]` **Kedua**, bukti uji acak terkuat berasal dari **puree sayur dan sebagian buah**, meski prinsip tenangnya tetap baik diterapkan pada protein dan makanan keluarga. **Ketiga**, ritme anak berbeda: bisa **kurang dari 8 kali**, dan wajar bila ada satu-dua bahan yang belum disukai. `[jeda 0.4s]`

### [s04 · 1:29–1:49] Temuan #4 — Banyak Ibu Tidak Menyadari Progres Anak *(44 kata)*
`[hangat, membuka mata, tersambung ke Lesson 4.3]`  
Temuan keempat **USDA NESR** justru paling mengejutkan. Saat penerimaan anak sebenarnya sudah naik secara objektif, **para ibu sering kali tidak menyadarinya**. `[jeda 0.3s]` Karena itu, catat tiap paparan di **Food Journal** agar Bunda dan Ayah melihat kemajuan kecil dan **tidak berhenti terlalu cepat di hari ketiga**. `[jeda 0.4s]`

### [s05 · 1:49–2:24] Mengenal Food Chaining & Kejujuran Tingkat Buktinya *(75 kata)*
`[jujur ilmiah, tenang, jelas membedakan]`  
Strategi pendampingnya adalah **Food Chaining**, yaitu **jembatan sensori** dari makanan yang sudah diterima atau **accepted food** menuju **makanan target**. `[jeda 0.3s]` Secara jujur, publikasi primer **Fishbein dan Fraker** tahun **2006** **bukanlah uji acak terkontrol**, melainkan **tinjauan rekam medis retrospektif skala kecil** pada hanya **10 anak** dengan aversi makan berat **tanpa kelompok kontrol**. Literatur terkini pun menyebutnya populer dipakai namun masih sedikit diteliti. `[jeda 0.3s]` Jadi, jadikan **Paparan Berulang** dan **Feeding Rules** fondasi utama, dan **Food Chaining** sebagai **jembatan kreatifnya**. `[jeda 0.4s]`

### [s06 · 2:24–2:46] Prinsip Teknis Food Chaining — Ubah 1 Sifat per Langkah *(48 kata)*
`[praktis, ritmis mengikuti 4 tautan]`  
Prinsip **Food Chaining** sederhana: **ubah satu sifat sensori saja per langkah**, seperti cara masak, warna, rasa, bentuk, atau suhu. `[jeda 0.3s]` Misal dari **kentang goreng stik**, pindah ke **kentang panggang** bumbu ringan, lanjut **ubi kuning panggang stik**, baru ke target **wortel panggang lembut stik**. Paparkan tiap langkah berulang sebelum berlanjut. `[jeda 0.4s]`

### [s07 · 2:46–3:10] Inspirasi Rantai Bahan Lokal Indonesia *(52 kata)*
`[membumi, hangat, segar]`  
Di dapur lokal, idenya melimpah. Untuk **ikan**: dari nugget ayam rumahan ke campuran sedikit ikan halus, lalu bola ikan panggang, hingga ikan kukus kuah soto. `[jeda 0.3s]` Untuk **sayur**: perkedel kentang ke perkedel campur labu halus lalu sup bayam cincang. Untuk **zat besi**: telur dadar lembut ke dadar tabur daging cincang atau hati ayam. `[jeda 0.4s]`

### [s08 · 3:10–3:28] Peran Messy Play — Wajib di Luar Jam Makan *(40 kata)*
`[ringan, tegas pada syarat pemisahan]`  
Bila tangan si kecil risi menyentuh tekstur basah atau lengket, ajak bermain **messy play**, yaitu meremas dan mencium bahan tanpa target harus masuk mulut. `[jeda 0.3s]` Syarat utamanya: lakukan **di luar jam makan**, supaya meja makan tetap **bebas mainan** sesuai panduan **IDAI**. `[jeda 0.4s]`

### [s09 · 3:28–3:49] Kapan Stres Sensori Butuh Evaluasi Sp.A & Terapi Makan? *(45 kata)*
`[tegas hati-hati, penuh empati]`  
Segera konsultasikan ke **Dokter Spesialis Anak** bila muncul tanda **stres sensori berat**: mual, muntah, atau panik hebat hanya saat melihat atau mencium makanan baru; menolak **seluruh kelompok gizi** atau **seluruh kategori tekstur**; atau jenis makanannya **kurang dari 20** dan terus menyusut disertai berat badan seret. `[jeda 0.4s]`

### [s10 · 3:49–4:12] Penutup & Jembatan ke Lesson 4.5 *(50 kata)*
`[hangat, menyemangati, optimis]`  
Memperluas variasi makan adalah **maraton hangat**, bukan lari cepat. Padukan **Paparan Berulang 8 sampai 10 hari** dengan jembatan **Food Chaining**. `[jeda 0.3s]` Di **Lesson empat titik lima**, penutup Modul 4, kita bahas **latihan oromotor** dan **pencegahan karies gigi dini**. Yuk rancang rantai makanan di **Food Chain Builder** dan kerjakan kuis di bawah! `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### Scene `s01` — Pembuka: Penolakan Hari 1–3 Hanyalah Babak Pembuka
- **Timing & Durasi + Act/Beat:** `0:00–0:22` (`22s` · frame `0–660`) · **Act 1: Empati & Peta 2 Strategi** · Beat 1 (Meluruskan Label "Anti Sayur").
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kanan) + Kidomido Red `#FF5757` (`opacity 0.14`, kiri).
  3. Lapisan Kedalaman: Angka hantu `"04.4"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · LESSON 4.4` + `logo-mark.svg`. Kiri (`x: 120..820`): `day1to3-calendar-card.svg` + `illo-sprout.svg` di samping stempel Coral `"Anti Sayur?"` yang dicoret rapi. Kanan (`x: 880..1800`): 2 kartu pratinjau bertingkat (`Repeated Exposure` = Fondasi Kuat + `Food Chaining` = Jembatan Kreatif).
- **Visual Hero (`day1to3-calendar-card.svg`):** 3 lembar kalender bertanda `Hari 1`, `Hari 2`, `Hari 3` terlempar ringan, lalu membuka pita timeline memanjang bertuliskan `"Hari 1–3 = Babak Pembuka Belajar Rasa"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Sudah dua kali dimasak, dua-duanya dilepeh ... anti sayur"` (`0:01.5`) → Kartu Hari 1–2 muncul + stempel Coral `"Anti Sayur?"`.
  - `Saat VO: "hari pertama sampai ketiga hanyalah babak pembuka belajar rasa"` (`0:09.2`) → Stempel Coral dicoret; pita Teal `"Babak Pembuka Belajar Rasa"` meluas.
  - `Saat VO: "jujur membedakan kekuatan bukti ilmiahnya"` (`0:16.5`) → Badge Star Yellow `"100% Transparan Tingkat Bukti"` mengunci di kanan.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:21.2–0:22.0`):** Kalender Hari 1–3 merentang lebar ke kanan menjadi **sumbu X kurva paparan 1–10+ hari** di kanvas terang `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:09.5` `sfx-calendar-flip.wav`; `0:21.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Fondasi Bukti Terkuat: Repeated Exposure (USDA/NESR 2019)
- **Timing & Durasi + Act/Beat:** `0:22–0:55` (`33s` · frame `660–1650`) · **Act 2: Paparan Berulang (USDA/NESR)** · Beat 1 (Klimaks Data 21 Studi / 14 RCT & Kurva 8–10+ Hari).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Angka hantu `"8–10"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kanan atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Teal `"FONDASI BUKTI TERKUAT · REPEATED EXPOSURE (PAPARAN BERULANG)"`. Kiri (`x: 110..1130`): `nesr-exposure-curve.svg` (grafik kurva 3 zona penerimaan). Kanan (`x: 1180..1810`): kartu bukti Navy `#1A2744` tanpa left-border stripe.
- **Visual Hero (`nesr-exposure-curve.svg`):**
  - Grafik kurva bezier naik mulus melintasi 3 blok warna transparan:
    - **`Hari 1–3` (`#FFE4E0`):** Waspada / sering ditolak.
    - **`Hari 4–7` (`#FFF2C7`):** Sentuh, jilat, cicip sedikit.
    - **`Hari 8–10+` (`#D5F1E8`):** Penerimaan makin baik *(asupan / kecepatan makan naik)*.
  - **Kartu Bukti Kanan (`USDA NESR · Spill et al., 2019`):**
    - Funnel angka `tabular-nums`: **`10.844 referensi`** → **`21 studi inklusi`** *(14 RCT, 5 terkontrol non-acak, 2 kohort; 16 ke sintesis)*.
    - Lencana Star Yellow: **`Grade Resmi NESR: MODERATE`**.
    - Pill Teal: **`1 Makanan/Hari · 8–10+ Hari · Usia 4–24 Bln`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Paparan Berulang atau Repeated Exposure ... menandainya sebagai aman"` (`0:23.0`) → Pill judul + tag `Learned Safety` menyala.
  - `Saat VO: "USDA NESR oleh Spill ... 21 studi termasuk 14 uji acak terkontrol ... Grade Bukti Moderate"` (`0:31.5–0:41.0`) → Kartu kanan menampilkan angka `10.844 → 21 studi (14 RCT)` & lencana `Grade: Moderate`.
  - `Saat VO: "8 sampai 10 hari atau lebih ... usia 4 sampai 24 bulan"` (`0:45.0–0:53.0`) → Kurva bezier Teal tergambar mulus hingga puncak di zona `Hari 8–10+` dengan badge `4–24 Bln`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Spill et al., AJCN 2019 (PMID 30982874) & USDA NESR 2019 (NBK582170; 21 studi, 14 RCT, Grade Moderate)"` — tampil `0:32.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:54.2–0:55.0`):** Zona hijau `Hari 8–10+` meluncur ke atas menjadi **3 kartu nuansa kritis** di panggung gelap Navy `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:36.0` `sfx-wood-pop.wav`; `0:46.0` `sfx-sparkle-chime.wav`; `0:54.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Tiga Nuansa Emas USDA/NESR Biar Ekspektasi Realistis
- **Timing & Durasi + Act/Beat:** `0:55–1:29` (`34s` · frame `1650–2670`) · **Act 2** · Beat 2 (3 Batasan Kritis Laporan USDA/NESR).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Tekstur: Grid teknik Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Teks hantu `"NUANSA"` (`Fredoka 700`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"3 BATASAN PENTING USDA / NESR (2019)"`. Tengah (`y: 210..860`): 3 kolom kartu putih bersih vertikal (`lebar 530px`, `tinggi 620px`, gap `45px`, tanpa left-border stripe).
- **Visual Hero (`category-wall-diagram.svg` di Kolom 1 + 2 kartu pendamping):**
  - **Kolom 1 (chip `#D5F1E8`, ikon `layers`):** **`1. Dalam Kategori Sama Saja`** — diagram mini `Sayur A → Sayur B` (panah Teal ✓) vs `Buah Manis ↛ Sayur` (dinding palang Coral ✕).
  - **Kolom 2 (chip `#E8EBF2`, ikon `utensils`):** **`2. Ruang Lingkup Bukti RCT`** — mayoritas uji memakai **puree sayur & sebagian buah**; prinsip tetap baik untuk protein/menu keluarga, tetapi jujur pada sumber RCT-nya.
  - **Kolom 3 (chip `#FFF2C7`, ikon `calendar-days`):** **`3. Ritme Tiap Anak Berbeda`** — sebagian cukup **`< 8` paparan**; tetap wajar jika ada 1–2 bahan yang memang belum disukai.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hanya tergeneralisasi dalam kategori makanan yang sama ... bukan otomatis dari buah manis ke sayur"` (`0:58.5`) → Kolom 1 menyala; dinding pemisah `Buah ↛ Sayur` terkunci.
  - `Saat VO: "bukti uji acak terkuat berasal dari puree sayur dan sebagian buah"` (`1:10.5`) → Kolom 2 menyala Slate.
  - `Saat VO: "bisa kurang dari 8 kali, dan wajar bila ada satu-dua bahan"` (`1:20.5`) → Kolom 3 menyala Star Yellow.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: USDA NESR Systematic Review (Spill et al., 2019, NBK582170 / PMID 35895850)"` — tampil `0:59.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +14px → -14px`. **Transisi keluar (`1:28.2–1:29.0`):** Kolom 3 membesar ke kanan menyapu layar menjadi **panggung Deep Teal `s04`** untuk temuan ke-4.
- **Cue Musik & SFX:** BGM `0.18`. `1:03.0` `sfx-stamp-soft.wav`; `1:11.0` & `1:21.0` `sfx-wood-pop.wav`; `1:28.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Temuan #4: Banyak Ibu Tidak Menyadari Progres Anak
- **Timing & Durasi + Act/Beat:** `1:29–1:49` (`20s` · frame `2670–3270`) · **Act 2** · Beat 3 (Blindspot Progres & Jembatan ke Food Journal).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"PROGRES"` (`Fredoka 700`, `300px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..960`): `blindspot-progress-meter.svg` (grafik mikro penerimaan yang diam-diam naik). Kanan (`x: 1020..1810`): kartu putih integrasi `illo-journal.svg` dari Lesson `4.3`.
- **Visual Hero (`blindspot-progress-meter.svg`):**
  - Dua garis kontras: garis persepsi buram `"Perasaan: Kayaknya masih tolak..."` vs garis data objektif menyala Star Yellow `"Realita Data: Penerimaan & Kecepatan Makan Sudah Naik!"` (kutipan ringkas USDA NESR: *mothers were often unaware*).
  - Kartu Kanan putih: `illo-journal.svg` + chip `eye` — **`Catat Paparan di Food Journal (Lesson 4.3)`** → `"Jangan Berhenti di Hari ke-3!"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "penerimaan anak sebenarnya sudah naik secara objektif, para ibu sering kali tidak menyadarinya"` (`1:32.0`) → Garis data kuning menyala di atas garis persepsi samar.
  - `Saat VO: "catat tiap paparan di Food Journal ... tidak berhenti terlalu cepat di hari ketiga"` (`1:40.0`) → Kartu Food Journal kanan memantul menyala dengan stempel `"Catat 1→10"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Sumber: USDA NESR (Spill et al., 2019, NBK582170)"` — tampil `1:32.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:48.2–1:49.0`):** Garis progres kuning berubah menjadi **balok timbangan horizontal** yang membuka kanvas terang `s05`.
- **Cue Musik & SFX:** BGM `0.19`, swell halus `0.28` di `1:48.2`. `1:36.5` `sfx-sparkle-chime.wav`; `1:48.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Mengenal Food Chaining & Kejujuran Tingkat Buktinya (PRIORITAS 4.3)
- **Timing & Durasi + Act/Beat:** `1:49–2:24` (`35s` · frame `3270–4320`) · **Act 3: Food Chaining & Transparansi Ilmiah** · Beat 1 (Perbandingan Jujur Bukti — ZERO Angka "20,5"!).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Samping: Bidang lengkung tipis Slate tint `#E8EBF2` di kanan (`opacity 0.65`).
  3. Lapisan Kedalaman: Teks hantu `"JUJUR"` (`Fredoka 700`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Navy `"FOOD CHAINING · JEMBATAN SENSORI & KEJUJURAN BUKTI"`. Tengah (`y: 205..720`): `evidence-scale-comparison.svg` — 2 kartu perbandingan kontras berdampingan (`780×490px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 760..880`): pita sintesis Teal.
- **Visual Hero (`evidence-scale-comparison.svg`):**
  - **Kartu Kiri — Fondasi Bukti Kuat (bingkai Teal `#12977A`, chip `#D5F1E8`):**
    - **`Repeated Exposure + Feeding Rules`**
    - Angka `tabular-nums`: **`21 Studi (14 RCT) · Grade: Moderate`** *(Spill et al. / USDA NESR, 2019)*
    - Pill Teal: **`Fondasi Utama Berbasis Bukti Kuat`**
  - **Kartu Kanan — Jembatan Kreatif (bingkai Slate `#5B6B8F`, chip `#FFF2C7`):**
    - **`Food Chaining (Fishbein, Fraker et al., 2006)`**
    - Pill tegas Coral tint (`#FFE4E0`, teks `#B82B2B`): **`BUKAN RCT!`**
    - Fakta jujur (TANPA angka `5 → 20,5`!): **`Tinjauan Rekam Medis Retrospektif · n = 10 Anak Aversi Makan Berat · Tanpa Kontrol`** · *Literatur kini: populer dipakai, namun masih sedikit diteliti (understudied)*.
  - **Pita Bawah Navy:** `"Fondasi: Repeated Exposure & Feeding Rules  +  Pendamping Kreatif: Food Chaining"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Food Chaining, yaitu jembatan sensori dari makanan yang sudah diterima ... menuju makanan target"` (`1:50.5`) → Ikon tautan `link-2` (`Accepted → Target`) muncul di puncak kanan.
  - `Saat VO: "Fishbein dan Fraker tahun 2006 bukanlah uji acak terkontrol ... retrospektif skala kecil ... hanya 10 anak ... tanpa kelompok kontrol"` (`1:58.5–2:11.0`) → Pill **`BUKAN RCT!`** & fakta `n = 10 · Retrospektif · Tanpa Kontrol` menyala jernih di Kartu Kanan.
  - `Saat VO: "jadikan Paparan Berulang dan Feeding Rules fondasi utama, dan Food Chaining sebagai jembatan kreatifnya"` (`2:16.5`) → Kartu Kiri & Pita Bawah menyala harmonis.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Fishbein, Fraker et al., Nutr Clin Pract 2006 (PMID 16556929, retrospective chart review, n = 10) & USDA NESR, 2019"` — tampil `1:59.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.015`. **Transisi keluar (`2:23.2–2:24.0`):** Ikon tautan `link-2` membesar dan menarik 4 kartu rantai meluncur masuk di panggung gelap Navy `s06`.
- **Cue Musik & SFX:** BGM `0.17` (perkusi tipis, jujur & fokus). `2:01.0` `sfx-stamp-soft.wav`; `2:17.0` `sfx-wood-pop.wav`; `2:23.2` `sfx-chain-click.wav`.

### Scene `s06` — Prinsip Teknis Food Chaining: Ubah 1 Sifat per Langkah
- **Timing & Durasi + Act/Beat:** `2:24–2:46` (`22s` · frame `4320–4980`) · **Act 3** · Beat 2 (Demo 4 Langkah Rantai Kentang → Wortel).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1 SIFAT"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"ATURAN EMAS: UBAH 1 SIFAT SENSORI PER LANGKAH"` + 5 chip mikro (`Cara Masak · Warna · Rasa · Bentuk · Suhu`). Tengah (`y: 250..760`): `food-chain-4links.svg` — 4 kartu batu loncatan horizontal berantai (`lebar 390px`, `tinggi 460px`, gap `40px`, tanpa left-border stripe). Bawah (`y: 805..885`): strip catatan `"Paparkan tiap langkah berulang sebelum naik"`.
- **Visual Hero (`food-chain-4links.svg`):**
  1. **`ACCEPTED` (Teal tint `#D5F1E8`):** **`Kentang Goreng Stik`** *(Sudah nyaman diterima)*.
  2. **`JEMBATAN 1` (Putih, aksen Yellow):** **`Kentang Panggang Ringan`** *(Ubah: cara masak · Tetap: bahan & stik)*.
  3. **`JEMBATAN 2` (Putih, aksen Slate):** **`Ubi Kuning Panggang Stik`** *(Ubah: warna & manis · Tetap: bentuk & tekstur)*.
  4. **`TARGET` (Navy `#1A2744`, border Teal):** **`Wortel Panggang Lembut Stik`** *(Warna & bentuk kini terasa familier)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "ubah satu sifat sensori saja per langkah"` (`2:25.2`) → 5 chip sifat sensori menyala di atas.
  - `Saat VO: "kentang goreng stik ... kentang panggang ... ubi kuning panggang stik ... wortel panggang lembut stik"` (`2:32.0–2:42.0`) → 4 kartu batu loncatan tersambung berurutan dengan panah rantai (`stagger 0.6s`).
  - `Saat VO: "Paparkan tiap langkah berulang sebelum berlanjut"` (`2:42.8`) → Strip bawah menyala lembut.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Prinsip jembatan sensori Fishbein et al., 2006 dipadukan Repeated Exposure Spill et al., 2019"` — tampil `2:32.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan mengikuti rantai `1→4`. **Transisi keluar (`2:45.2–2:46.0`):** Rantai horizontal berputar menjadi **3 rel bahan lokal dapur Indonesia** di kanvas terang `s07`.
- **Cue Musik & SFX:** BGM `0.19`. 4 klik rantai `sfx-chain-click.wav`; `2:45.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Inspirasi Rantai Bahan Lokal Indonesia
- **Timing & Durasi + Act/Beat:** `2:46–3:10` (`24s` · frame `4980–5700`) · **Act 3** · Beat 3 (3 Jalur Bahan Dapur Harian Tanpa Bahan Mahal).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"LOKAL"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Teal `"INSPIRASI DAPUR LOKAL INDONESIA"` + `illo-bowl.svg` mini. Tengah (`y: 210..870`): `local-kitchen-3tracks.svg` — 3 baris rel kartu putih horizontal bertumpuk (`tinggi 190px`, gap `30px`, tanpa left-border stripe).
- **Visual Hero (`local-kitchen-3tracks.svg`):**
  - **Rel 1 — Protein Ikan (chip `#D5F1E8`):** `Nugget Ayam Rumahan` → `Campur Sedikit Ikan Halus` → `Bola Ikan Panggang` → **`Ikan Kukus Kuah Soto`**.
  - **Rel 2 — Sayuran (chip `#FFF2C7`):** `Perkedel Kentang` → `Perkedel Campur Labu Halus` → **`Sup Labu & Bayam Cincang Halus`**.
  - **Rel 3 — Zat Besi Heme (chip `#FFE4E0`):** `Telur Dadar Lembut` → `Dadar Tabur Daging / Hati Cincang` → **`Semur Daging / Tim Hati Empuk`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Untuk ikan: dari nugget ayam rumahan ... hingga ikan kukus kuah soto"` (`2:49.0`) → Rel 1 tergambar panah demi panah dari kiri ke kanan.
  - `Saat VO: "Untuk sayur: perkedel kentang ... sup bayam cincang"` (`2:57.5`) → Rel 2 tergambar mulus.
  - `Saat VO: "Untuk zat besi: telur dadar lembut ... daging cincang atau hati ayam"` (`3:03.5`) → Rel 3 tergambar mulus.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Adaptasi dapur lokal KidoMido berbasis prinsip jembatan sensori & variasi zat besi heme"` — tampil `2:50.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +8px → -8px`. **Transisi keluar (`3:09.2–3:10.0`):** Rel 3 meluncur ke kiri sementara balok mainan `illo-blocks.svg` masuk dari kanan membawa panggung Slate `s08`.
- **Cue Musik & SFX:** BGM `0.19`, swell halus `0.28` di `3:09.2`. 3 ketukan `sfx-wood-pop.wav`; `3:09.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Peran Messy Play: Wajib di Luar Jam Makan
- **Timing & Durasi + Act/Beat:** `3:10–3:28` (`18s` · frame `5700–6240`) · **Act 4: Messy Play & Tanda Stres Sensori** · Beat 1 (Eksplorasi Tekstur Tanpa Merusak Aturan Meja Makan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"PLAY"` (`Fredoka 700`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"MESSY PLAY · WAJIB DI LUAR JAM MAKAN"`. Tengah (`y: 225..845`): `messy-play-zone-split.svg` — 2 kartu berdampingan (`780×580px`, gap `60px`, tanpa left-border stripe) dengan pemisah waktu tegas.
- **Visual Hero (`messy-play-zone-split.svg`):**
  - **Kartu Kiri — Area Bermain Sore (putih, chip `#D5F1E8`, `illo-blocks.svg` + ikon `hand`):** **`Messy Play Sensori ✓`** — *Meremas, menyentuh, mencium buah/tahu/sayur lembut tanpa target harus masuk mulut*.
  - **Kartu Kanan — Meja Makan Utama (Navy `#0F1A30`, border Teal, chip `utensils`):** **`Aturan IDAI Tetap Utuh ✓`** — *Meja makan tenang, bebas mainan, fokus mengunyah*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "risi menyentuh tekstur basah atau lengket ... messy play ... tanpa target harus masuk mulut"` (`3:11.0`) → Kartu Kiri menyala hangat dengan chip `"Tanpa Tekanan Masuk Mulut"`.
  - `Saat VO: "lakukan di luar jam makan, supaya meja makan tetap bebas mainan sesuai panduan IDAI"` (`3:19.8`) → Garis pemisah jam menyala; Kartu Kanan mengunci dengan badge `"IDAI 2015 & 2016"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Aturan meja makan bebas mainan IDAI (2015 & 2016)"` — tampil `3:21.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:27.2–3:28.0`):** Kartu kanan terangkat 3D (*card lift*) menyingkap kanvas terang tanda evaluasi klinis `s09`.
- **Cue Musik & SFX:** BGM `0.19`. `3:14.0` & `3:21.0` `sfx-wood-pop.wav`; `3:27.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Kapan Stres Sensori Butuh Evaluasi Sp.A & Terapi Makan?
- **Timing & Durasi + Act/Beat:** `3:28–3:49` (`21s` · frame `6240–6870`) · **Act 4** · Beat 2 (3 Red Flag Sensori Klinis).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pita Header Kontras: Blok Alert Crimson `#B82B2B` (`y: 72..188`, `x: 96..1824`, `rx: 22px`).
  3. Lapisan Kedalaman: Teks hantu `"Sp.A"` (`Fredoka 700`, `320px`, Navy `opacity 0.04`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72..188`): pita Alert Crimson `"KAPAN STRES SENSORI PERLU EVALUASI Sp.A & TERAPIS MAKAN?"` + chip `stethoscope`. Tengah (`y: 235..850`): 3 kartu vertikal putih sejajar (`lebar 530px`, `tinggi 560px`, gap `45px`, tanpa left-border stripe).
- **Visual Hero:** 3 Kartu Sinyal Klinis (chip `#FDECEC`, ikon `alert-triangle`):
  1. **`01 · Reaksi Panik / Muntah Hanya Melihat`** — *Mual, muntah, atau panik hebat saat melihat, mencium, atau menyentuh makanan baru*.
  2. **`02 · Tolak Seluruh Kategori Gizi / Tekstur`** — *Misal hanya mau kering renyah dan menolak semua makanan basah/lumat*.
  3. **`03 · Repertoar < 20 Jenis & Menyusut`** — *Variasi sangat sempit / food jag yang tak kembali, apalagi disertai BB seret*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "mual, muntah, atau panik hebat hanya saat melihat atau mencium makanan baru"` (`3:32.0`) → Kartu `01` menyala tegas.
  - `Saat VO: "menolak seluruh kelompok gizi atau seluruh kategori tekstur"` (`3:38.5`) → Kartu `02` menyala tegas.
  - `Saat VO: "kurang dari 20 dan terus menyusut disertai berat badan seret"` (`3:43.0`) → Kartu `03` menyala dengan angka besar `< 20 Jenis`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Evaluasi multidisiplin bersama Sp.A & tim rehabilitasi medik / terapis okupasi-wicara bila ada tanda berat"` — tampil `3:32.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`3:48.2–3:49.0`):** Ketiga kartu berputar **3D flip** membuka panggung gelap penutup `s10`.
- **Cue Musik & SFX:** BGM `0.18`. 3 ketukan `sfx-wood-pop.wav`; `3:48.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Penutup & Jembatan ke Lesson 4.5
- **Timing & Durasi + Act/Beat:** `3:49–4:12` (`23s` · frame `6870–7560`) · **Act 5: Penutup & Navigasi** · Beat 1 (Rangkuman & Preview Lesson 4.5).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"4.5 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg`. Tengah-atas (`y: 235..385`): headline `"Maraton Hangat, Bukan Lari Cepat"` + 2 pill (`Repeated Exposure 8–10+ Hari` · `Food Chaining 1 Sifat/Langkah`). Tengah-bawah (`y: 465..695`): kartu preview `Lesson 4.5`. Bawah (`y: 770..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #45557A`, `rx: 26px`) bertajuk `"Berikutnya · Lesson 4.5: Latihan Oromotor & Kebersihan Gigi-Mulut"` dengan `illo-sprout.svg` mini & tag `"Penutup Modul 4"`. Tombol pill Teal `#12977A`: `"Rancang di Food Chain Builder & Kerjakan Kuis →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "maraton hangat, bukan lari cepat ... Paparan Berulang 8 sampai 10 hari ... Food Chaining"` (`3:50.0`) → Headline & 2 pill rangkuman menyala.
  - `Saat VO: "Lesson empat titik lima, penutup Modul 4, kita bahas latihan oromotor dan pencegahan karies gigi dini"` (`3:58.5`) → Kartu preview `Lesson 4.5` muncul terang.
  - `Saat VO: "rancang rantai makanan di Food Chain Builder dan kerjakan kuis di bawah"` (`4:05.5`) → Tombol CTA Teal berdenyut halus; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson `4.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `4:07.0` BGM swell ke `0.36`, resolve chord & fade out di `4:10.5–4:12.0`. `3:51.0` `sfx-sparkle-chime.wav`; `4:05.5` `sfx-wood-pop.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| **Repeated Exposure** = fondasi bukti terkuat: penyaringan **`10.844` referensi** → **`21` studi** (`14` RCT, 5 terkontrol non-acak, 2 kohort; 16 ke sintesis), **Grade Resmi NESR: `Moderate`** (`s02`, `s05`) | 100% cocok (`04-04` & `M4-C04`) | **Spill et al. (2019)**, *AJCN* `PMID 30982874` & **USDA NESR (2019)** `NBK582170` / `PMID 35895850` (`systematic_review`) |
| Mencicipi sayur/buah **1 makanan/hari selama `8–10 hari` atau lebih** cenderung meningkatkan penerimaan pada usia **`4–24 bulan`** (`s02`) | 100% cocok (`04-04` & `M4-C04`) | **USDA NESR / Spill et al. (2019)** `NBK582170` (`systematic_review`) |
| Generalisasi **HANYA dalam kategori makanan yang sama** (sayur → sayur, bukan buah → sayur); bukti RCT terkuat dari **puree sayur & sebagian buah**; beberapa anak `<8` paparan & sebagian bahan tetap mungkin belum disukai; **para ibu sering tidak menyadari penerimaan anak sudah membaik** (`s03`, `s04`) | 100% cocok (`04-04` & `M4-C04`) | **USDA NESR / Spill et al. (2019)** `NBK582170` / `PMID 35895850` (`systematic_review`) |
| **Food Chaining (Fishbein, Fraker et al., 2006)**: jembatan sensori *accepted food* → *target food* (ubah 1 sifat sensori per langkah); bukti primer adalah **tinjauan rekam medis retrospektif skala kecil (`n = 10` anak aversi makan berat, tanpa kelompok kontrol — BUKAN RCT)**; literatur terkini (`PMC12043320`) menyebutnya populer namun masih sedikit diteliti (*understudied*) (`s05`, `s06`) | 100% cocok (`04-04` & `M4-C04` — Prioritas 4.3) | **Fishbein, Fraker et al. (2006)**, *Nutr Clin Pract* `PMID 16556929` (`observasional` retrospektif) |
| *Messy play* dilakukan **di luar jam makan** agar aturan meja makan bebas mainan tetap konsisten (`s08`) | 100% cocok (`04-04` & `M4-C01`) | **IDAI (2015 & 2016)** (`edukasi_klinis`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi — PRIORITAS 4.3!)
- **DILARANG KERAS** menyebut atau menampilkan angka median **"5 menjadi 20,5 jenis makanan"** (atau angka `"20,5"`) di VO maupun grafis layar sebagai klaim terverifikasi primer — PDF penuh Fishbein et al. (2006) berbayar dan berstatus `[[PERLU VERIFIKASI]]` pada `04-04` & `modul-04-evidence.md`.
- **DILARANG** menggambarkan *Food Chaining* (Fishbein et al., 2006) sebagai **RCT** atau seolah memiliki tingkat bukti setara dengan tinjauan sistematis 14 RCT *Repeated Exposure* (Spill et al., 2019).
- **DILARANG** mengklaim anak yang suka buah akan otomatis menyukai sayur lewat paparan berulang — wajib selalu tegaskan generalisasi **hanya dalam kategori makanan yang sama**.
- **DILARANG** menyembunyikan ruang lingkup bukti RCT USDA/NESR (mayoritas puree sayur & sebagian buah).
- **DILARANG** menyuruh melakukan *messy play* di tengah jam makan utama (melanggar Pilar Lingkungan bebas mainan IDAI).
- **DILARANG** menyebut merek produk makanan komersial (nugget/snack/saus kemasan) atau menampilkan maskot, wajah manusia, emoji, *left-border stripe*, atau transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-4.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Star Yellow `#FCBF10` di kiri-bawah; angka hantu `"10+"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · LESSON 4.4"`
  - Judul besar 2 baris (`Fredoka 700 · 84px`, putih): `"Paparan Berulang"` / slab pill miring `-2.5deg` Teal `#12977A` `"& Food Chaining"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"8–10+ Hari Tanpa Paksa · Jembatan 1 Sifat Sensori"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Kurva hijau menanjak `Hari 1 → 8–10+` (lencana `14 RCT · USDA/NESR`) di atas rantai 4 batu loncatan flat-vector (`Kentang → Wortel`) — **nol wajah/maskot, nol emoji, nol angka "20,5"**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-04-food-chaining-paparan-berulang.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:22" label="Fondasi terkuat: Repeated Exposure (USDA/NESR 2019)" />` | 21 studi (14 RCT), Grade Moderate, 8–10+ hari | `## Tulang Punggung Bukti Terkuat: Repeated Exposure` |
| `<Timestamp t="0:55" label="3 nuansa penting: kategori sama & ritme anak" />` | Bukan buah ke sayur; bukti puree sayur/buah | `### Empat Nuansa Emas dari Tinjauan USDA/NESR` |
| `<Timestamp t="1:29" label="Temuan #4: ibu sering tak sadar progres anak" />` | Kaitan erat dengan Food Journal (4.3) | Poin #4 & Diagram Kurva Paparan |
| `<Timestamp t="1:49" label="Kejujuran bukti Food Chaining (retrospektif n = 10)" />` | Pembedaan jujur bukan RCT | `## Food Chaining: Jembatan Sensori yang Praktis — dan Kejujuran Bukti Ilmiahnya` |
| `<Timestamp t="2:24" label="Aturan 1 sifat sensori: kentang ke wortel stik" />` | Demo jembatan 4 langkah | Diagram 4 Langkah & `<FoodChainBuilder />` |
| `<Timestamp t="2:46" label="3 inspirasi rantai bahan dapur lokal Indonesia" />` | Ikan, sayur, dan zat besi heme | `### Inspirasi Rantai Food Chaining Bahan Lokal Indonesia` |
| `<Timestamp t="3:10" label="Messy play: efektif asalkan di luar jam makan" />` | Menjaga aturan meja makan IDAI | `## Peran Messy Play di Luar Jam Makan` |
| `<Timestamp t="3:28" label="3 tanda stres sensori berat perlu evaluasi Sp.A" />` | Muntah lihat makanan, tolak 1 kategori, <20 jenis | `<Callout type="doctor" ...>` |
