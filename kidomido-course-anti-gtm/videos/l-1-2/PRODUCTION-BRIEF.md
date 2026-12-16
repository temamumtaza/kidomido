# Production Brief — Lesson 1.2: Tiga Jebakan Pengasuhan (`l-1-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-2` · Modul 1 — Lesson `1.2`: **Tiga Jebakan Pengasuhan** |
| **Sumber MDX & Evidence** | [01-02-tiga-jebakan-pengasuhan.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-02-tiga-jebakan-pengasuhan.mdx) · [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/STORYBOARD.md) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C03`, `M1-C04`, `M1-C05`) |
| **Target Durasi** | **3:51** (`231 detik` · `6.930 frame` pada 30 fps) |
| **Jumlah Kata VO** | **499 kata** (`videos/l-1-2/vo-script.txt`) · Ritme **~129,6 WPM** |
| **Jumlah Scene** | **10 scene** (`s01`–`s10`) dalam 5 Act |
| **Arc Emosi** | **Pelukan Empatik Tanpa Menyalahkan** (`s01`) → **Bukti Tajam & Jujur Jebakan #1 Suap Paksa** (`s02–s04`) → **Tegas & Jernih Jebakan #2 Distraksi** (`s05`) → **Presisi Medis Jebakan #3 Susu & Klarifikasi WHO** (`s06–s08`) → **Berdaya Lewat 4 Audit Praktis** (`s09–s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Responsive Feeding & Batas Aman** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan 3 Jebakan & Distraksi** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Data Kohort, Rentang AAP & WHO** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Data Ilmiah, IDAI & Klarifikasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Larangan Susu Sapi < 12 Bln** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s10`).
   - `illo-bowl.svg` — Mangkuk makan & eksperimen sup (`s01`, `s02`, `s03`).
   - `illo-video.svg` — Motif layar/video untuk jebakan distraksi (`s01`, `s05`).
   - `illo-heart.svg` — Aksen kehangatan tanpa menyalahkan (`s01`, `s04`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `wlz-dual-gauge.svg` — Instrumen 2 dial meteran Lumeng 2018 (Asosiasi Konkuren vs WLZ datar) (`s02`).
   - `soup-experiment-bars.svg` — Perbandingan 2 mangkuk sup & batang Galloway 2006 (`s03`).
   - `pressure-cycle-4quad.svg` — Diagram siklus bidireksional 4 kuadran + kapsul pemutus Teal (`s04`).
   - `distraction-4cards-idai.svg` — 4 kartu ikon berpalang diagonal Navy (main, TV, jalan-jalan, sepeda) + kartu perluasan gawai (`s05`).
   - `stomach-milk-beaker.svg` — Skema lambung/gelas ukur terisi 80% cairan susu & 3 kartu domino ADB (`s06`).
   - `milk-limit-multibar.svg` — Grafik batang horizontal proporsional lintas pedoman (`473`, `<500`, `500–600`, `473–710 mL`) (`s07`).
   - `who-2023-vs-2005-cards.svg` — Kartu pelurusan berdampingan WHO 2023 (*research gap*) vs WHO 2005 (*non-ASI*) (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `utensils`, `tv`, `smartphone`, `bike`, `footprints`, `gamepad-2`, `milk`, `calculator`, `droplets`, `message-circle`, `users`, `check-circle-2`, `ban`, `bar-chart-3`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **pressuring feeding** | *"pre-syu-ring fi-ding"* | Jelas setelah *"suap paksa atau"* |
| **Lumeng** | *"lu-meng"* | Nama peneliti utama studi kohort 2018 |
| **Galloway** | *"ge-lo-wei"* | Nama peneliti utama eksperimen 2006 |
| **Wang** | *"wang"* | Nama peneliti utama SRMA 2022 |
| **picky eating** | *"pi-ki i-ting"* | Natural Inggris-Indonesia |
| **responsive feeding** | *"res-pon-sif fi-ding"* | Lembut dan jelas |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **IDAI** | *"i-de-a-i"* | Ikatan Dokter Anak Indonesia |
| **RSA UGM** | *"er-es-a u-ge-em"* | Rumah Sakit Akademik UGM |
| **NASEM** | *"na-sem"* | National Academies (AS) |
| **AAP** | *"a-a-pe"* | American Academy of Pediatrics |
| **ESPGHAN** | *"es-pe-gan"* | European Society for Paediatric Gastroenterology |
| **early satiety** | *"er-li sa-tai-e-ti"* | Setelah *"kenyang semu atau"* |
| **ASI / non-ASI** | *"a-si"* / *"non-a-si"* | Jelas dan tidak terpotong |
| **WLZ / fl oz / RWJF-HER** *(on-screen)* | Tidak dieja kaku di VO; diucapkan natural sebagai *"berat badan anak"*, *"mililiter"*, *"panduan konservatif lain"* | Angka & singkatan tetap presisi di grafis layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Mentor parenting hangat yang jujur dan tajam pada bukti ilmiah — mampu memeluk emosi orang tua di awal (`s01`) lalu mengurai mitos dengan lugas tanpa nada menggurui.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~130 WPM** — perlambat tipis (~122 WPM) saat menyebut rentang mililiter susu di `s07` dan pelurusan WHO 2023 vs WHO 2005 di `s08` agar penonton mudah mencerna angka.
- **Dinamika Emosi:**
  - `s01`: Hangat, merangkul (*"peluk diri sendiri dulu. Semua lahir dari rasa sayang"*).
  - `s02–s04`: Objektif, melegakan saat membuktikan paksaan tidak menaikkan berat badan, mantap di *"Cara memutusnya dimulai dari kita"*.
  - `s05`: Tegas namun tenang saat mengutip larangan distraksi IDAI & perluasan gawai.
  - `s06–s08`: Presisi klinis, artikulasi sangat jernih pada perbedaan usia `< 12 bulan` vs `≥ 12 bulan` serta pelurusan WHO 2023.
  - `s09–s10`: Praktis, optimis, memberdayakan.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-1-2/vo-script.txt \
  --out videos/l-1-2/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang hangat, empatik, tidak menghakimi, namun jernih dan terstruktur saat membacakan data penelitian untuk orang tua Indonesia. Tempo sekitar 130 kata per menit, sedikit lebih tenang dan jelas ketika membacakan batas mililiter susu dan pelurusan WHO 2023. Eja akronim Indonesia secara natural: GTM (ge-te-em), IDAI (i-de-a-i), WHO (we-ha-o), RSA UGM (er-es-a u-ge-em), NASEM (na-sem), AAP (a-a-pe), ESPGHAN (es-pe-gan), ASI (a-si). Lafalkan pressuring feeding, picky eating, responsive feeding, early satiety, dan smartphone dengan natural."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Empathetic Analytical Groove* — **96–102 BPM**, felt piano hangat + *muted acoustic guitar* + bass akustik lembut + perkusi *rim-click* ringan yang memberi denyut ritmis rapi pada segmen data (`s02–s08`).
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Jebakan (`0:20`, `1:30`, `1:54`, `3:12`) & Outro (`3:47–3:51`):** Naik halus ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.38"`).
  - **Khusus `s07` & `s08` (angka mililiter & pelurusan WHO):** Turunkan kompleksitas gitar agar VO angka mililiter terdengar sejernih kaca.

### Palet SFX Mikro Halus
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk kartu 3 jebakan, batang grafik, & 4 ceklis audit (`-18 dB`).
- `sfx-gauge-tick.wav` — Putaran jarum dial halus saat meteran Lumeng bergerak/mendatar (`s02`, `-20 dB`).
- `sfx-cycle-lock.wav` — Bunyi klik halus memutus siklus panah saat kapsul Teal masuk (`s04`, `-17 dB`).
- `sfx-stamp-soft.wav` — Cap datar halus (non-kartun) saat palang larangan IDAI terkunci (`s05`, `-18 dB`).
- `sfx-liquid-pour.wav` — Suara tuang cairan sangat lembut 1,2 detik saat gelas susu terisi (`s06`, `-22 dB`).
- `sfx-domino-tap.wav` — 3 ketukan kayu berurutan cepat saat 3 kartu domino jatuh (`s06`, `-18 dB`).
- `sfx-card-flip.wav` — Balik kartu kertas untuk klarifikasi WHO & audit (`-18 dB`).
- `sfx-check-bell.wav` — Denting lembut saat 4 audit rumah tercentang (`s09`, `-16 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/vo-script.txt).

### [s01 · 0:00–0:20] Pembuka — Tiga Refleks yang Lahir dari Rasa Sayang *(43 kata)*
`[hangat, merangkul, tidak menghakimi]`  
Si kecil baru makan **tiga suap** lalu menutup mulut rapat. Refleks kita biasanya cepat: membujuk sambil **menekan**, menyalakan **video** atau menggendong keliling, atau langsung membuatkan **sebotol susu**. `[jeda 0.4s]` `[lembut, empatik]` Kalau Bunda dan Ayah pernah melakukan ketiganya, **peluk diri sendiri dulu**. Semua lahir dari **rasa sayang**. `[jeda 0.5s]`

### [s02 · 0:20–0:44] Jebakan #1 (Bagian A) — Suap Paksa & Fakta Jujur Lumeng 2018 *(51 kata)*
`[jernih, informatif]`  
Jebakan pertama: **suap paksa** atau pressuring feeding, termasuk kalimat halus seperti *"lima suap lagi ya biar berat badannya naik"*. `[jeda 0.3s]` Faktanya, studi kohort **Lumeng** pada **222 batita** usia **21 sampai 33 bulan** menemukan paksaan dan picky eating memang **hadir bersamaan**, tetapi **tidak ada efek jangka panjang** yang terbukti **menaikkan berat badan** anak. `[jeda 0.4s]`

### [s03 · 0:44–1:09] Jebakan #1 (Bagian B) — Eksperimen, 14 Kohort & 26 RCT WHO *(54 kata)*
`[terstruktur, meyakinkan]`  
Sebaliknya, eksperimen **Galloway** pada **27 anak** usia 3 sampai 5 tahun membuktikan saat **tidak dipaksa**, anak justru makan sup **lebih banyak** dengan komentar negatif jauh lebih sedikit. `[jeda 0.3s]` Meta-analisis **14 kohort Wang** atas **15.348 anak** juga menunjukkan tekanan makan **menurunkan kenikmatan makan**, sehingga **WHO 2023** bersama **26 uji acak terkontrolnya** merekomendasikan **responsive feeding** tanpa paksaan. `[jeda 0.4s]`

### [s04 · 1:09–1:30] Memutus Lingkaran Setan di Meja Makan *(45 kata)*
`[ritmis mengikuti 4 tahap siklus, lalu tenang-mantap]`  
Jadi, memaksa makan tidak membantu berat badan si kecil, melainkan membentuk **lingkaran setan dua arah**: anak **menolak**, kita **cemas lalu menekan**, meja makan jadi **tegang**, dan **penolakan makin kuat**. `[jeda 0.4s]` Cara **memutusnya** dimulai dari kita: **tawarkan dengan tenang**, lalu berhenti saat si kecil memberi sinyal selesai. `[jeda 0.4s]`

### [s05 · 1:30–1:54] Jebakan #2 — Makan Sambil Bermain, Keliling, atau Layar *(52 kata)*
`[tegas lembut, artikulasi rapi]`  
Jebakan kedua: makan sambil **distraksi**. Artikel resmi **IDAI** sejak lama melarang makan sambil **bermain**, **menonton televisi**, **berjalan-jalan**, atau **naik sepeda**, dan panduan terkini dari **RSA UGM** serta **NASEM** tegas meluaskannya ke **gawai dan smartphone**. `[jeda 0.3s]` Mungkin mulut terbuka hari ini, tetapi **sinyal lapar-kenyang terputus**, keterampilan **mengunyah tertunda**, dan makan berubah menjadi **syarat hiburan**. `[jeda 0.4s]`

### [s06 · 1:54–2:20] Jebakan #3 — Efek Domino Kompensasi Susu Berlebih *(56 kata)*
`[menjelaskan mekanisme fisiologis dengan jelas]`  
Jebakan ketiga sering paling halus: langsung menebus nasi dan lauk yang ditolak dengan **susu berlebih**. Di lambung mungil batita, cairan susu cepat memicu **kenyang semu** atau **early satiety**, sehingga pada jadwal makan berikutnya si kecil makin menolak makanan padat. `[jeda 0.3s]` Susu sapi murni juga **rendah zat besi** dan menggeser lauk hewani, sehingga meningkatkan risiko **Anemia Defisiensi Besi**. `[jeda 0.4s]`

### [s07 · 2:20–2:52] Batas Susu Harian — Pisahkan Usia < 12 Bulan vs ≥ 12 Bulan *(70 kata)*
`[sedikit lebih pelan ~124 WPM, super jelas pada setiap angka]`  
Agar tidak bingung soal batas susu harian, **pisahkan dua kelompok usia**. Bayi **di bawah 12 bulan** **tidak dianjurkan** mendapat susu sapi murni sebagai minuman utama; utamakan **ASI atau formula bayi** sesuai indikasi. `[jeda 0.4s]` Untuk batita **12 bulan ke atas**, **IDAI** menganjurkan **500 sampai 600 mililiter** per hari, konsensus **AAP** **473 sampai 710 mililiter** disesuaikan makanan padat, sementara batas konservatif **ESPGHAN** **di bawah 500 mililiter** atau maksimal sekitar **473 mililiter** per hari. `[jeda 0.4s]`

### [s08 · 2:52–3:12] Klarifikasi Jujur — WHO 2023 Tidak Menetapkan Angka mL Baku *(43 kata)*
`[jujur, transparan, seperti meluruskan miskonsepsi dengan ramah]`  
Satu pelurusan penting soal WHO: pedoman **WHO 2023** **tidak menetapkan batas mililiter susu baku**, melainkan mencatatnya sebagai **kesenjangan riset**, sambil **melarang susu berpemanis atau berperisa**. `[jeda 0.3s]` Angka **200 sampai 400** atau **300 sampai 500 mililiter** berasal dari panduan lama **WHO 2005** khusus anak **non-ASI**. `[jeda 0.4s]`

### [s09 · 3:12–3:33] Coba di Rumah — 4 Langkah Audit Ringan Hari Ini *(45 kata)*
`[praktis, ringan, mengajak mencoba]`  
Mulai hari ini, Bunda dan Ayah bisa coba **empat audit ringan**: **hitung total mililiter susu** si kecil selama 24 jam lewat **kalkulator di bawah**, tawarkan hanya **air putih** di sela jadwal makan, ganti kalimat paksaan menjadi **respons netral**, dan sepakati komitmen **bebas distraksi** bersama pengasuh. `[jeda 0.4s]`

### [s10 · 3:33–3:51] Penutup & Jembatan ke Lesson 1.3 *(40 kata)*
`[hangat, optimis, memberdayakan]`  
Mengenali **tiga jebakan** ini sudah jadi **kemenangan besar**, karena perubahannya ada di tangan kita di rumah. `[jeda 0.3s]` Di **Lesson satu titik tiga** berikutnya, kita akan membaca **data epidemiologi GTM** secara jernih dan paham mengapa usia **6 sampai 23 bulan** begitu berharga. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### Scene `s01` — Pembuka: Tiga Refleks yang Lahir dari Rasa Sayang
- **Timing & Durasi + Act/Beat:** `0:00–0:20` (`20s` · frame `0–600`) · **Act 1: Empati & Peta 3 Jebakan** · Beat 1 (Validasi & Pengenalan 3 Jebakan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri-tengah) + Star Yellow `#FCBF10` (`opacity 0.12`, kanan-atas).
  3. Lapisan Kedalaman: Angka hantu raksasa `"03"` (`Fredoka 700 tabular-nums`, `380px`, putih `opacity 0.05`, pusat belakang).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): badge `MODUL 1 · LESSON 1.2` + `logo-mark.svg`. Tengah (`y: 250..670`): 3 kartu ikon datar melayang miring (`-2deg`, `0deg`, `+2deg`) berjajar horizontal (`lebar 480px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 770..900`): slab pill penenang Teal.
- **Visual Hero:** 3 kartu Navy-cerah (`#1A2744`, border `2px solid #45557A`, `rx: 26px`) masing-masing dengan chip ikon tint-100 `72×72px`:
  1. **`01 · Suap Paksa`** — chip `#FFE4E0` + ikon sendok datar bergetar mikro.
  2. **`02 · Distraksi`** — chip `#FFF2C7` + ikon TV & roda sepeda datar (`illo-video.svg` motif).
  3. **`03 · Susu Berlebih`** — chip `#E8EBF2` + ikon botol takar terisi penuh.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "membujuk sambil menekan"` (`0:04.2`) → Kartu `01` memantul masuk.
  - `Saat VO: "menyalakan video atau menggendong keliling"` (`0:06.8`) → Kartu `02` memantul masuk.
  - `Saat VO: "langsung membuatkan sebotol susu"` (`0:09.8`) → Kartu `03` memantul masuk.
  - `Saat VO: "peluk diri sendiri dulu. Semua lahir dari rasa sayang"` (`0:14.2`) → Ikon hati flat-vector `illo-heart.svg` berdenyut lembut + slab pill miring `-2.5deg` Teal `#12977A`: `"Lahir dari Rasa Sayang, Tapi Sering Jadi Jebakan"`.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:19.2–0:20.0`):** Kartu `01` meluncur ke kiri sambil membesar mengisi seluruh kanvas menjadi latar terang Off-white `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. 3 ketukan `sfx-wood-pop.wav`; `0:14.5` `sfx-breath-chime.wav`; `0:19.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Jebakan #1 (Bagian A): Suap Paksa & Fakta Jujur Lumeng 2018
- **Timing & Durasi + Act/Beat:** `0:20–0:44` (`24s` · frame `600–1320`) · **Act 2: Bedah Jebakan #1 — Suap Paksa** · Beat 1 (Audit Kohort Lumeng 2018).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Samping: Bidang lengkung tipis Coral tint `#FFE4E0` di kiri (`opacity 0.65`).
  3. Lapisan Kedalaman: Angka hantu `"#01"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kiri bawah).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..760`): label Jebakan #1 + mangkuk & pita dialog tanpa wajah. Kanan (`x: 840..1810`): panel instrumen dua meteran (`wlz-dual-gauge.svg`) untuk temuan jujur Lumeng et al. (2018).
- **Visual Hero:**
  - **Kiri:** Slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"JEBAKAN #1 · SUAP PAKSA"` + `illo-bowl.svg` dan gelembung teks datar `"5 suap lagi ya, biar BB naik!"` (tanpa wajah manusia).
  - **Kanan (`wlz-dual-gauge.svg`, dua kartu putih bertumpuk tanpa left-border stripe):**
    - **Meteran Atas (Slate `#5B6B8F`):** Dial setengah lingkaran terisi di sisi positif — `"Paksaan ↔ Picky Eating: HADIR BERSAMAAN"` + tag `Poppins 500 · 22px`: `"Asosiasi Konkuren di 21 bln (b = 0,230–0,326) & 33 bln (b = 0,218) · n = 222 teranalisis"`.
    - **Meteran Bawah (Coral `#E5483F`):** Jarum dial tetap datar di titik nol (`0`) — `"Efek Prospektif & Kenaikan BB (WLZ): TIDAK TERBUKTI NAIK"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "suap paksa atau pressuring feeding"` (`0:21.2`) → Slab pill `#1` menghantam ringan; balon dialog `"5 suap lagi ya!"` muncul di atas mangkuk.
  - `Saat VO: "studi kohort Lumeng pada 222 batita usia 21 sampai 33 bulan"` (`0:28.5`) → Badge data `tabular-nums` `"Lumeng et al. (2018) · n = 222 (244 terdaftar) · 21–33 bln"` menyala.
  - `Saat VO: "paksaan dan picky eating memang hadir bersamaan"` (`0:34.2`) → Jarum meteran atas bergerak halus ke sisi positif.
  - `Saat VO: "tidak ada efek jangka panjang yang terbukti menaikkan berat badan"` (`0:38.0`) → Jarum meteran bawah bergetar lalu mengunci datar di `0` dengan pill Coral `"WLZ Tidak Naik · Nol Efek Longitudinal"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Lumeng et al., 2018 (n = 244 terdaftar / 222 teranalisis, usia 21–33 bln, PMC5817026)"` — tampil `0:28.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `x: 0 → -14px`. **Transisi keluar (`0:43.2–0:44.0`):** Jarum dial meteran bawah berputar penuh `180deg` membawa seluruh kanvas **membalik (rotasi dial wipe)** menuju panggung data gelap `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:34.2` & `0:38.0` `sfx-gauge-tick.wav`; `0:43.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Jebakan #1 (Bagian B): Eksperimen, 14 Kohort & 26 RCT WHO
- **Timing & Durasi + Act/Beat:** `0:44–1:09` (`25s` · frame `1320–2070`) · **Act 2** · Beat 2 (Tiga Pilar Bukti Kuat Anti-Paksaan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Tekstur: Grid teknik Slate `#45557A` (`opacity 0.22`, kotak `48px`).
  3. Lapisan Kedalaman: Teks hantu `"BUKTI"` (`Fredoka 700`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** 3 kolom kartu instrumen vertikal sejajar (`lebar 530px`, `tinggi 700px`, gap `45px`, dalam safe area `x: 120..1800`, `y: 170..870`, tanpa left-border stripe) dengan elevasi tangga naik dari kiri ke kanan (eksperimen → 14 kohort → 26 RCT WHO).
- **Visual Hero:**
  - **Kolom 1 — Eksperimen (`Galloway et al., 2006 · n = 27 · 3–5 thn`):** `soup-experiment-bars.svg` — dua batang vertikal proporsional: Batang **"Tanpa Paksa"** (Teal `#12977A`, tinggi `240px`, label `Asupan Sup ↑ · Komentar Negatif ↓`) vs **"Dipaksa"** (Coral `#FF5757`, tinggi `135px`).
  - **Kolom 2 — Meta-Analisis Longitudinal (`Wang et al., 2022 · 14 Kohort · n = 15.348`):** Panah melingkar dua arah Star Yellow `#FCBF10` (`Bidireksional`) + indikator merah lembut `Enjoyment of Food ↓`.
  - **Kolom 3 — Pedoman Emas (`WHO 2023 · Elorriaga, 2021 · 26 RCT · n = 10.009`):** Lencana miring `-2.5deg` Teal `#12977A` `"REKOMENDASI KUAT (Rec. 7)"` + `"Responsive Feeding · Tanpa Paksaan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "eksperimen Galloway pada 27 anak ... makan sup lebih banyak"` (`0:46.2`) → Kolom 1 menyala; batang Teal naik tinggi di atas batang Coral.
  - `Saat VO: "14 kohort Wang atas 15.348 anak ... menurunkan kenikmatan makan"` (`0:54.5`) → Kolom 2 menyala; angka `15.348` count-up cepat + panah dua arah berputar.
  - `Saat VO: "WHO 2023 bersama 26 uji acak terkontrolnya ... responsive feeding"` (`1:02.0`) → Kolom 3 terangkat terang; lencana Teal `"Responsive Feeding"` mengunci.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Galloway et al., 2006 (n = 27); Wang et al., 2022 (14 kohort, n = 15.348); WHO 2023 & Elorriaga et al., 2021 (26 RCT, n = 10.009)"` — tampil `0:46.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +15px → -15px`. **Transisi keluar (`1:08.2–1:09.0`):** Panah melingkar dua arah di Kolom 2 berputar cepat dan membesar memenuhi layar menjadi **orbit diagram lingkaran setan 4 kuadran** di kanvas terang `s04`.
- **Cue Musik & SFX:** BGM `0.19`. 3 ketukan `sfx-wood-pop.wav` per kolom; `1:08.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Memutus Lingkaran Setan di Meja Makan
- **Timing & Durasi + Act/Beat:** `1:09–1:30` (`21s` · frame `2070–2700`) · **Act 2** · Beat 3 (Diagram Siklus Bidireksional & Titik Pemutus).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Halo Pusat: Lingkaran lembut Teal tint `#D5F1E8` (`radius 360px`, pusat layar).
  3. Tekstur: Dot-grid Slate `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):** Diagram kuadran simetris `pressure-cycle-4quad.svg` menempati `x: 180..1740`, `y: 140..900` dengan kapsul pemutus besar persis di titik pusat `(960, 520)`.
- **Visual Hero:** 4 kartu kuadran putih dengan chip nomor tint-100 (tanpa left-border stripe), terhubung panah searah jarum jam:
  - Kiri-Atas (`#FFF2C7`): **`1. Si Kecil Menolak / Baru 2–3 Suap`**
  - Kanan-Atas (`#FFE4E0`): **`2. Orang Tua Cemas & Menekan`**
  - Kanan-Bawah (`#FDECEC`): **`3. Meja Makan Tegang · Enjoyment ↓`**
  - Kiri-Bawah (`#E8EBF2`): **`4. Penolakan Makin Kuat (BB Tetap Tak Naik)`**
  - **Pusat Pemutus:** Kapsul pil besar Teal `#12977A` (`580×140px`, `rx: 70px`, shadow CTA lembut): **`PUTUS SIKLUS DI SINI`** / `Responsive Feeding · Tawarkan Tenang, Hormati Sinyal Selesai`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "anak menolak ... cemas lalu menekan ... meja makan jadi tegang ... penolakan makin kuat"` (`1:14.2–1:21.5`) → Keempat kuadran dan panah penghubung menyala berurutan searah jarum jam.
  - `Saat VO: "Cara memutusnya dimulai dari kita: tawarkan dengan tenang"` (`1:23.0`) → Panah merah terhenti & meredup; kapsul Teal pusat membesar mantap (`scale: 0.4 → 1.0`, `back.out(1.4)`).
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Adaptasi Wang et al., 2022; WHO Guideline 2023 (Rec. 7); IDAI, 2015"` — tampil `1:14.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:29.2–1:30.0`):** Kapsul Teal pusat meluncur cepat ke kanan berubah warna menjadi Kidomido Red `#E5483F` yang menyapu kanvas ke panggung Jebakan #2 `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:29.2`. `1:22.2` `sfx-cycle-lock.wav`; `1:29.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Jebakan #2: Makan Sambil Bermain, Keliling, atau Layar
- **Timing & Durasi + Act/Beat:** `1:30–1:54` (`24s` · frame `2700–3420`) · **Act 3: Bedah Jebakan #2 — Distraksi** · Beat 1 (Larangan IDAI + Perluasan Gawai + 3 Dampak).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Kidomido Red `#E5483F`.
  2. Tekstur: Garis diagonal lembut putih (`opacity 0.07`, spacing `56px`).
  3. Lapisan Kedalaman: Angka hantu `"#02"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.08`, kiri).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 96px`): slab pill Navy `"JEBAKAN #2 · MAKAN SAMBIL DISTRAKSI"`. Tengah (`y: 230..640`): 4 kartu putih sejajar (larangan tertulis IDAI 2015) + 1 kartu terpisah bertanda pill Slate di kanan (perluasan gawai RSA UGM 2025 & NASEM 2020). Bawah (`y: 720..880`): 3 tag Navy dampak fisiologis/perilaku.
- **Visual Hero (`distraction-4cards-idai.svg`):**
  - **Grup IDAI (2015) — 4 Kartu Putih (`270×320px`, `rx: 24px`, tanda palang diagonal Navy `#1A2744` yang tergambar animasi):** `Bermain` (`gamepad-2`), `Menonton TV` (`tv`), `Berjalan-jalan` (`footprints`), `Naik Sepeda` (`bike`).
  - **Kartu Ekstensi Terpisah (bingkai Star Yellow `#FCBF10`, pill Slate `"Diperluas: RSA UGM 2025 & NASEM 2020"`):** `Gawai & Smartphone` (`smartphone`) dengan palang diagonal Navy.
  - **Baris Bawah (3 Pill Navy `#0F1A30`, teks putih & kuning):** `1. Sinyal Lapar–Kenyang Putus` · `2. Keterampilan Kunyah Tertunda` · `3. Makan Jadi Syarat Hiburan`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bermain, menonton televisi, berjalan-jalan, atau naik sepeda"` (`1:36.0–1:40.5`) → 4 kartu IDAI muncul & terpalang satu per satu sinkron per kata.
  - `Saat VO: "RSA UGM serta NASEM tegas meluaskannya ke gawai dan smartphone"` (`1:41.5`) → Kartu ke-5 terpisah menyala kuning lalu terpalang mantap.
  - `Saat VO: "sinyal lapar-kenyang terputus ... mengunyah tertunda ... syarat hiburan"` (`1:47.5–1:54.0`) → 3 pill Navy bawah memantul urut dari kiri ke kanan.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#FFFFFF` (`opacity 0.90`), `left: 96px; bottom: 40px`: `"Sumber: IDAI, 2015 (bermain, TV, jalan-jalan, sepeda); RSA UGM, 2025 & RWJF-HER / NASEM, 2020 (gawai/smartphone)"` — tampil `1:35.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:53.2–1:54.0`):** Gelombang cairan putih-krem susu (path SVG bezier bergelombang) naik cepat dari tepi bawah menenggelamkan layar merah, lalu surut menyingkap panggung gelap `s06`.
- **Cue Musik & SFX:** BGM `0.19`. 5 bunyi `sfx-stamp-soft.wav` ringan; `1:53.2` `sfx-liquid-pour.wav`.

### Scene `s06` — Jebakan #3: Efek Domino Kompensasi Susu Berlebih
- **Timing & Durasi + Act/Beat:** `1:54–2:20` (`26s` · frame `3420–4200`) · **Act 4: Bedah Jebakan #3 — Kompensasi Susu Berlebih** · Beat 1 (Mekanisme *Early Satiety* & Risiko ADB).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow hangat Star Yellow `#FCBF10` (`opacity 0.14`, kiri di belakang gelas) + Coral `#FF5757` (`opacity 0.15`, kanan bawah).
  3. Lapisan Kedalaman: Angka hantu `"#03"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 130..790`): ilustrasi `stomach-milk-beaker.svg` (skema gelas ukur / lambung mungil). Kanan (`x: 880..1800`): slab pill `#3` + 3 kartu efek domino vertikal bertingkat.
- **Visual Hero:**
  - **Kiri (`stomach-milk-beaker.svg`):** Wadah ukur datar transparan dengan garis takar `mL` di sisi kiri. Cairan susu krem-putih `#FFF2C7` naik dari `20% → 80%` kapasitas, menekan ruang ikon makanan padat (`nasi/ikan/sayur` geometris) hingga tinggal celah kecil `20%` di puncak, muncul badge Star Yellow `"Early Satiety (Kenyang Semu)"`.
  - **Kanan (3 Kartu Domino Miring `-1.5deg`, permukaan Navy-terang `#1A2744`, tanpa left-border stripe):**
    1. Chip `#FFF2C7` — **`1. Lambung Cepat Penuh Cairan`** *(Kenyang semu / early satiety)*.
    2. Chip `#FFE4E0` — **`2. Sinyal Lapar Padat Tumpul`** *(Makin tolak nasi & lauk di jadwal berikutnya)*.
    3. Chip `#FDECEC` — **`3. Risiko Anemia Defisiensi Besi (ADB)`** *(Susu sapi rendah zat besi & menggeser lauk hewani)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "susu berlebih ... kenyang semu atau early satiety"` (`2:00.5`) → Level cairan susu naik ke `80%` sambil ruang makanan padat menyempit; Domino 1 masuk.
  - `Saat VO: "makin menolak makanan padat"` (`2:07.8`) → Domino 2 terpicu masuk.
  - `Saat VO: "rendah zat besi ... meningkatkan risiko Anemia Defisiensi Besi"` (`2:13.5`) → Domino 3 menyala Coral `#FF5757` dengan badge `"Risiko ADB"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Pérez-Escamilla et al., 2017 dalam NASEM, 2020 (NBK561318) & IDAI, 2015"` — tampil `2:01.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`2:19.2–2:20.0`):** Skala garis takaran mililiter di sisi gelas ukur berputar `90deg` dan memanjang horizontal membentuk **sumbu X grafik batang mililiter** di atas kanvas terang `s07`.
- **Cue Musik & SFX:** BGM `0.18`. `1:58.8` `sfx-liquid-pour.wav`; `2:01.5`, `2:06.0`, `2:12.0` `sfx-domino-tap.wav`; `2:19.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Batas Susu Harian: Pisahkan Usia < 12 Bulan vs ≥ 12 Bulan
- **Timing & Durasi + Act/Beat:** `2:20–2:52` (`32s` · frame `4200–5160`) · **Act 4** · Beat 2 (Matriks Eksak Lintas Pedoman — Klimaks Data Lesson).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Grid Skala: Garis vertikal skala halus Slate `#E8EBF2` setiap `200 mL` (`0`, `200`, `400`, `600`, `800 mL`).
  3. Pita Atas Kontras: Blok Alert Crimson `#B82B2B` (`y: 72..192`, `x: 96..1824`, `rx: 20px`) memisahkan tegas bayi `< 12 bulan`.
- **Komposisi Layar (`1920×1080`):** Pita atas (`y: 72..192`): aturan tegas `< 12 bulan`. Area utama (`y: 230..920`): kartu grafik putih bersih (`milk-limit-multibar.svg`) menampilkan 4 batang horizontal proporsional secara matematis untuk batita `≥ 12 bulan` (skala penuh `800 mL = 960px`, yaitu `1,2 px per mL`).
- **Visual Hero (`milk-limit-multibar.svg` — Proporsi Batang Eksak `1,2px/mL`):**
  - **Pita Atas Alert Crimson (`#B82B2B`, teks putih):** `USIA < 12 BULAN: Susu Sapi Murni TIDAK Dianjurkan sebagai Minuman Utama (Utamakan ASI / Formula Bayi sesuai indikasi)` — chip ikon Lucide `ban`.
  - **Grafik Batang Batita `≥ 12 Bulan` (Susu Polos Pasteurisasi, di luar makan padat):**
    1. **`IDAI (2015) · Acuan Indonesia`** → Batang Slate `#5B6B8F` (`600..720px` = rentang `500–600 mL`) — label `Fredoka 700 tabular-nums`: **`500–600 mL/hari`** *(2–3×/hari; sela air putih)*.
    2. **`RWJF-HER / AAP (2019)`** → Batang Star Yellow `#FCBF10` (`568..852px` = rentang `473–710 mL`) — label: **`473–710 mL/hari`** *(16–24 fl oz · sesuai padat)*.
    3. **`ESPGHAN (2014) · Anti-ADB`** → Batang Teal `#0E7C64` (`0..600px` = `< 500 mL`) — label: **`< 500 mL/hari`**.
    4. **`RWJF-HER (2017) · Konservatif`** → Batang Teal `#12977A` (`0..568px` = `~473 mL`) — label: **`Maks ~473 mL/hari`** *(16 fl oz)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Bayi di bawah 12 bulan tidak dianjurkan mendapat susu sapi murni"` (`2:26.5`) → Pita Alert Crimson atas menyala tegas & ikon `ban` terkunci.
  - `Saat VO: "IDAI menganjurkan 500 sampai 600 mililiter"` (`2:36.2`) → Batang IDAI memanjang mulus ke `500–600 mL`.
  - `Saat VO: "konsensus AAP 473 sampai 710 mililiter"` (`2:41.0`) → Batang AAP memanjang ke `473–710 mL`.
  - `Saat VO: "ESPGHAN di bawah 500 mililiter atau maksimal sekitar 473 mililiter"` (`2:46.5`) → Batang ESPGHAN (`< 500 mL`) dan RWJF-HER 2017 (`Maks ~473 mL`) menyala hijau Teal sebagai batas konservatif anti-GTM & anti-ADB.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: IDAI, 2015; NASEM, 2020 (ESPGHAN 2014, RWJF-HER 2017, RWJF-HER/AAP 2019)"` — tampil `2:26.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02` (stabil agar angka terbaca nyaman). **Transisi keluar (`2:51.2–2:52.0`):** Sebuah kartu Slate `"Klarifikasi WHO"` terangkat 3D dari tepi kanan (*3D card lift*) meluas memenuhi layar menuju `s08`.
- **Cue Musik & SFX:** BGM `0.17` (aransemen lebih bersih agar angka sangat jernih). 4 ketukan `sfx-wood-pop.wav` tiap batang; `2:51.2` `sfx-card-flip.wav`.

### Scene `s08` — Klarifikasi Jujur: WHO 2023 Tidak Menetapkan Angka mL Baku
- **Timing & Durasi + Act/Beat:** `2:52–3:12` (`20s` · frame `5160–5760`) · **Act 4** · Beat 3 (Pelurusan Miskonsepsi Media Sosial soal WHO).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"WHO"` (`Fredoka 700`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 96px`): pill Star Yellow `"PELURUSAN FAKTA · WHO 2023 vs WHO 2005"`. Tengah (`y: 230..870`): 2 kartu perbandingan putih besar berdampingan (`760×600px`, gap `80px`, tanpa left-border stripe).
- **Visual Hero (`who-2023-vs-2005-cards.svg`):**
  - **Kartu Kiri — WHO (2023) · Pedoman Terbaru (aksen chip `#FFF2C7`):**
    - Headline `Fredoka 700 · 46px` Navy: **`Tidak Tetapkan Batas mL/Hari Baku`**
    - Sub-badge Slate: `Tercatat sebagai Research Gap (hal. 49)`
    - Pill Kidomido Red `#FFE4E0` (teks `#B82B2B`): **`Larang Susu Berpemanis & Berperisa`**
  - **Kartu Kanan — WHO (2005) · Panduan Lama (*Superseded*, aksen chip `#E8EBF2`):**
    - Angka `Fredoka 700 tabular-nums · 52px` Navy: **`200–400 mL`** *(bila pangan hewani cukup)* / **`300–500 mL`** *(bila tidak)*
    - Pill tegas Slate `#5B6B8F` (teks putih): **`Khusus Kebutuhan Anak Non-ASI (6–24 Bln)`** — *"Bukan batas maksimal semua batita"*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "WHO 2023 tidak menetapkan batas mililiter susu baku ... kesenjangan riset"` (`2:57.2`) → Kartu kiri menyala dengan lencana `Research Gap (hal. 49)`.
  - `Saat VO: "melarang susu berpemanis atau berperisa"` (`3:03.2`) → Pill larangan susu berpemanis memantul di bagian bawah kartu kiri.
  - `Saat VO: "200 sampai 400 atau 300 sampai 500 mililiter ... WHO 2005 khusus anak non-ASI"` (`3:06.8`) → Kartu kanan terangkat; pill `"Khusus Anak Non-ASI (6–24 Bln)"` menyala tegas.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: WHO Guideline 2023 (hal. 49, NBK596427) & WHO 2005 dalam NASEM, 2020"` — tampil `2:57.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:11.2–3:12.0`):** Kedua kartu kiri dan kanan melipat bertemu ke pusat layar membentuk lembar **ceklis audit** yang terbuka menjadi kanvas terang `s09`.
- **Cue Musik & SFX:** BGM `0.17`. `2:54.5` & `3:04.0` `sfx-wood-pop.wav`; `3:11.2` `sfx-card-flip.wav`.

### Scene `s09` — Coba di Rumah: 4 Langkah Audit Ringan Hari Ini
- **Timing & Durasi + Act/Beat:** `3:12–3:33` (`21s` · frame `5760–6390`) · **Act 5: Aksi Praktis & Penutup** · Beat 1 (4 Langkah Audit Tanpa Menghakimi).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Bloom: Dual radial wash Teal tint `#D5F1E8` (`opacity 0.72`).
  3. Lapisan Kedalaman: Teks hantu `"AUDIT"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 96px`): slab pill miring `-2deg` Teal `"COBA DI RUMAH · 4 AUDIT RINGAN HARI INI"`. Tengah (`y: 230..880`): grid 2×2 kartu ceklis putih (`760×280px`, gap `40px`, tanpa left-border stripe).
- **Visual Hero:** 4 kartu ceklis putih dengan chip ikon Lucide `56×56px` + centang animasi Teal:
  1. Chip `#FFF2C7` (`calculator`) — **`1. Hitung Total Susu 24 Jam`** *(Pakai Kalkulator Susu interaktif di bawah)*
  2. Chip `#D5F1E8` (`droplets`) — **`2. Air Putih Saja di Sela Jadwal`** *(Jaga lambung tak kenyang semu)*
  3. Chip `#E8EBF2` (`message-circle`) — **`3. Ganti Kalimat Paksa → Netral`** *(Hentikan "habiskan ya, 5 suap lagi")*
  4. Chip `#FFE4E0` (`users`) — **`4. Sepakat Bebas Distraksi`** *(Komitmen bareng pasangan & pengasuh)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hitung total mililiter susu ... lewat kalkulator di bawah"` (`3:19.2`) → Kartu 1 masuk + centang animasi Teal.
  - `Saat VO: "hanya air putih di sela jadwal makan"` (`3:24.0`) → Kartu 2 masuk + centang animasi Teal.
  - `Saat VO: "ganti kalimat paksaan menjadi respons netral"` (`3:28.0`) → Kartu 3 masuk + centang animasi Teal.
  - `Saat VO: "komitmen bebas distraksi bersama pengasuh"` (`3:32.2`) → Kartu 4 masuk + centang animasi Teal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Prinsip Responsive Feeding WHO (2023) & IDAI (2015)"` — tampil `3:19.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +8px → -8px`. **Transisi keluar (`3:32.2–3:33.0`):** Pita centang Teal dari Kartu 4 melesat melebar menyapu layar ke panggung gelap penutup `s10`.
- **Cue Musik & SFX:** BGM `0.20` (ritme kembali hangat). 4 ketukan `sfx-check-bell.wav` naik lembut; `3:32.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Penutup & Jembatan ke Lesson 1.3
- **Timing & Durasi + Act/Beat:** `3:33–3:51` (`18s` · frame `6390–6930`) · **Act 5** · Beat 2 (Rangkuman 3 Kunci & Preview Lesson 1.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1.3 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 120px`): `logo-mark.svg`. Tengah-atas (`y: 250..410`): 3 slab pill miring berjajar merangkum pelajaran. Tengah-bawah (`y: 490..710`): kartu preview `Lesson 1.3`. Bawah (`y: 785..905`): CTA pill Teal.
- **Visual Hero:** 3 pill miring Teal/Yellow/Slate: `"Tanpa Paksa"` · `"Tanpa Distraksi"` · `"Susu Terukur"`. Kartu preview `#0F1A30` bertajuk `"Berikutnya · Lesson 1.3: Data Epidemiologi & Kenapa GTM Serius"` dengan chip ikon `bar-chart-3` dan lencana `6–23 Bulan`. Tombol pill Teal `#12977A`: `"Coba Kalkulator Susu & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tiga jebakan ini sudah jadi kemenangan besar"` (`3:38.8`) → 3 pill rangkuman memantul urut ke panggung.
  - `Saat VO: "Lesson satu titik tiga ... data epidemiologi GTM ... usia 6 sampai 23 bulan"` (`3:44.5`) → Kartu preview Lesson 1.3 menyala bersama tombol CTA Teal; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson 1.3).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `3:47.0` BGM swell ke `0.38`, resolve chord & fade out di `3:49.5–3:51.0`. `3:35.0` `sfx-wood-pop.wav`; `3:45.0` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Lumeng et al. (2018): `n = 244` terdaftar (`222` teranalisis), usia `21–33 bln` — asosiasi **konkuren** (21 bln `b = 0,230–0,326`; 33 bln `b = 0,218`), **tanpa efek prospektif longitudinal & tidak menaikkan WLZ** (`s02`) | 100% cocok (`01-02-tiga-jebakan-pengasuhan.mdx` & `M1-C03`) | **Lumeng et al. (2018)**, *Appetite* `PMC5817026` (`kohort`) |
| Galloway et al. (2006): `n = 27` anak `3–5 thn`, tanpa paksaan makan sup lebih banyak & komentar negatif lebih sedikit (`s03`) | 100% cocok (`M1-C03`) | **Galloway et al. (2006)**, *Appetite* `PMC2604806` (eksperimental *repeated-measures*) |
| Wang et al. (2022): `14` kohort prospektif (`n = 15.348`, usia awal 1–6 thn), hubungan **bidireksional**, tekanan turunkan *enjoyment of food* (`s03–s04`) | 100% cocok (`M1-C03`) | **Wang et al. (2022)**, *Nutrients* `PMC9103127` (`systematic_review`) |
| WHO (2023, Rec. 7) + Elorriaga et al. (2021): `26` RCT (`n = 10.009`), rekomendasi kuat *responsive feeding* (`s03`) | 100% cocok (`M1-C03`) | **WHO (2023)** (`pedoman`) & **Elorriaga et al. (2021)** (`systematic_review`) |
| IDAI (2015) melarang makan sambil bermain, menonton TV, berjalan-jalan, naik sepeda; perluasan gawai/*smartphone* dari RSA UGM (2025) & RWJF-HER/NASEM (2020) (`s05`) | 100% cocok (`M1-C04`) | **IDAI (2015)**, **RSA UGM (2025)**, **NASEM (2020)** `NBK561318` |
| Bayi `< 12 bln`: tidak dianjurkan susu sapi murni sebagai minuman utama (`s07`) | 100% cocok (`M1-C05`) | **RWJF-HER/AAP (2019)** & **ESPGHAN (2014)** dalam **NASEM (2020)** (`pedoman`) |
| Batita `≥ 12 bln`: IDAI `500–600 mL/hari` (2–3×/hari, sela air putih); RWJF-HER/AAP 2019 `473–710 mL` (16–24 fl oz); ESPGHAN `< 500 mL`; RWJF-HER 2017 maks `~473 mL` (16 fl oz) (`s07`) | 100% cocok (`M1-C05`) | **IDAI (2015)** & **NASEM (2020)** (`pedoman`) |
| **WHO (2023)** **TIDAK** menetapkan batas mL/hari baku (`research gap`, hal. 49), melarang susu berpemanis/berperisa; angka `200–400` / `300–500 mL` dari **WHO (2005)** khusus anak non-ASI 6–24 bln (`s08`) | 100% cocok (`M1-C05`) | **WHO (2023)** `NBK596427` hal. 49 & **WHO (2005)** dalam **NASEM (2020)** |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** mengklaim *"WHO 2023 menetapkan batas susu 200–500 mL/hari"* — wajib selalu jujur bahwa WHO 2023 mencatatnya sebagai *research gap* dan angka tersebut berasal dari WHO 2005 khusus anak non-ASI.
- **DILARANG** memelintir Lumeng et al. (2018) seolah membuktikan suap paksa *secara longitudinal menyebabkan* *picky eating* — wajib nyatakan jujur sebagai **asosiasi konkuren** (hadir bersamaan) dan tidak terbukti menaikkan WLZ.
- **DILARANG** mencampur batas susu bayi `< 12 bulan` dengan batita `≥ 12 bulan`.
- **DILARANG** menyebut merek susu formula/UHT/suplemen komersial apa pun.
- **DILARANG** menyebut angka sekunder `60,3%` / `41,9%` atau mendaur ulang `KidoMido Intro`.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau *left-border stripe* pada kartu.
- **DILARANG** memakai transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-2.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan glow Kidomido Red `#FF5757` tipis di kiri-bawah dan Teal `#12977A` di kanan-atas; angka hantu `"03"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Badge pill Coral tint `#FFE4E0` (`Poppins 600 · 28px`, `#B82B2B`): `"MODUL 1 · LESSON 1.2"`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih): `"3 Jebakan"` / slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"Pengasuhan"`
  - Sub-label (`Poppins 500 · 32px`, `#D5F1E8`): `"Suap Paksa · Distraksi · Susu Berlebih"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Susunan 3 kartu ikon flat-vector miring bertingkat (sendok, layar TV/gawai, botol takar `mL`) di atas pita Teal `"Cek Batas Susu & Bukti WHO"` — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`01-02-tiga-jebakan-pengasuhan.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:20" label="Jebakan #1: Fakta jujur studi Lumeng 2018" />` | Asosiasi konkuren & WLZ tidak naik | `## Jebakan #1: Suap Paksa (Pressuring Feeding)` |
| `<Timestamp t="0:44" label="Bukti eksperimen, 14 kohort & 26 RCT WHO" />` | Galloway, Wang & WHO 2023 | `### Apa Kata Bukti Ilmiah yang Sebenarnya?` |
| `<Timestamp t="1:09" label="Memutus lingkaran setan meja makan" />` | Diagram 4 kuadran & Responsive Feeding | Diagram `Lingkaran Setan Suap Paksa` |
| `<Timestamp t="1:30" label="Jebakan #2: Larangan distraksi IDAI & gawai" />` | 4 larangan IDAI + perluasan smartphone | `## Jebakan #2: Makan Sambil Bermain, Berkeliling, atau Menonton TV/Gawai` |
| `<Timestamp t="1:54" label="Jebakan #3: Early satiety & risiko ADB" />` | Efek domino kompensasi susu berlebih | `## Jebakan #3: Kompensasi Kalori dengan Susu Berlebih` |
| `<Timestamp t="2:20" label="Batas susu harian < 12 bln vs ≥ 12 bln" />` | Grafik perbandingan IDAI, AAP, ESPGHAN | `### Panduan Batas Susu Harian` |
| `<Timestamp t="2:52" label="Pelurusan WHO 2023 vs WHO 2005" />` | WHO 2023 = research gap, bukan batas mL | Tabel & klarifikasi WHO + `<Calculator mode="milk-limit" />` |
| `<Timestamp t="3:12" label="4 langkah audit ringan di rumah" />` | Ceklis kebiasaan harian | `## Coba di Rumah: Audit Ringan Tanpa Menghakimi` |
