# Production Brief — Lesson 1.4: Screen Time & Makan Pasif (`l-1-4`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-4` · Modul 1 — Lesson `1.4`: **Screen Time & Makan Pasif** |
| **Sumber MDX & Evidence** | [01-04-screen-time-makan-pasif.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-04-screen-time-makan-pasif.mdx) · [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-4/STORYBOARD.md) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C09`, `M1-C10`, `M1-C11`) |
| **Target Durasi** | **3:34** (`214 detik` · `6.420 frame` pada 30 fps) |
| **Jumlah Kata VO** | **461 kata** (`videos/l-1-4/vo-script.txt`) · Ritme **~129,3 WPM** |
| **Jumlah Scene** | **9 scene** (`s01`–`s09`) dalam 3 Act |
| **Arc Emosi** | **Empati Lelah Seharian Tanpa Menghakimi** (`s01`) → **Literasi Jujur Korelasi vs Sebab-Akibat** (`s02–s03`) → **Kesadaran Mekanisme Otak & Bukti 61.674 Anak** (`s04–s05`) → **Kejelasan Aturan WHO/AAP/IDAI & Sapih Layar 7 Hari** (`s06–s08`) → **Harapan Kebersamaan di Meja Makan** (`s09`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Meja Makan Bebas Layar** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Zona Bebas Layar & Rencana 7 Hari** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Korelasi, TV Menyala & Protes** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Cahaya Layar, Sinyal Petir & Kurva Adaptasi** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Sirkuit Otak & Literasi Metodologi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Siklus Berat & Rujukan > 2 Minggu** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s09`).
   - `illo-bowl.svg` — Mangkuk makan yang redup di samping siluet layar (`s01`, `s04`).
   - `illo-video.svg` — Motif layar/video pembuka (`s01`).
   - `illo-sprout.svg` — Ikon sayur/buah pada kartu 61.674 anak (`s05`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `phone-glow-vs-bowl.svg` — Siluet ponsel tegak memancarkan kerucut cahaya kuning di kanan vs mangkuk meredup di kiri (`s01`).
   - `scatter-plot-dewi2025.svg` — Instrumen *scatter plot* `r = 0,751` dengan garis regresi miring Coral & titik sebar (`s02`).
   - `bidirectional-4node-ring.svg` — Siklus orbit 4 node dua arah di sekeliling lencana Teal (`s03`).
   - `mindless-circuit-brain.svg` — Skema 3 kabel piring-ke-otak yang terputus oleh petir sinyal layar (`s04`).
   - `family-table-tv-power.svg` — Meja makan keluarga datar + ikon TV menyala bertanda silang Coral & tombol power (`s05`).
   - `wean-7day-ribbon.svg` — Pita lintasan 7 hari bertonggak 4 fase (`Hari 1–2`, `Hari 3`, `Hari 4–5`, `Hari 6–7`) (`s07`).
   - `transition-curve-3to5d.svg` — Kurva adaptasi perilaku 3–5 hari turun tipis lalu naik stabil minggu 1–2 (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `smartphone`, `smartphone-off`, `tv`, `power`, `zap`, `activity`, `shield`, `users`, `parking-square`, `message-circle`, `utensils`, `clock`, `stethoscope`, `layers`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **screen time** | *"skrin taim"* | Natural dan mengalir |
| **GTM** | *"ge-te-em"* | Dieja lembut |
| **nilai r sebesar 0,751** | *"nilai er sebesar nol koma tujuh lima satu"* | Jelas pada desimal |
| **Calcaterra** | *"kal-ka-te-ra"* | Penulis *narrative review* 2026 |
| **mindless eating** | *"maind-les i-ting"* | Langsung dipadankan *"atau makan pasif"* |
| **oromotor** | *"o-ro-mo-tor"* | Jelas per suku kata |
| **Avery** | *"ei-ve-ri"* | Penulis *systematic review* 2017 |
| **61.674 anak** | *"enam puluh satu ribu enam ratus tujuh puluh empat anak"* | Artikulasi tenang, tidak terburu |
| **WHO / AAP / IDAI** | *"we-ha-o"* / *"a-a-pe"* / *"i-da-i"* | Ejaan Indonesia baku |
| **Feeding Rules** | *"fi-ding ruls"* | Mengalir santai |
| **CEBQ / co-viewing / media-free meals / self-regulation** *(on-screen)* | Diucapkan dalam Bahasa Indonesia di VO (*"pendampingan orang tua"*, *"meja makan bebas layar"*, *"sinyal lapar dan kenyang internal"*) | Istilah asli tampil rapi di grafis layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Teman seperjalanan parenting yang sangat paham betapa lelahnya sore hari mengurus batita, lembut namun jernih saat membongkar mekanisme *mindless eating*.
- **Sapaan Wajib:** **"Bunda, Ayah"** / **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~128 WPM** — tempo sedikit lebih santai untuk memberi jeda pada angka besar (`61.674 anak`), batas usia WHO/AAP/IDAI (`s06`), dan 4 tonggak rencana sapih layar 7 hari (`s07`).
- **Dinamika Emosi:**
  - `s01`: Akrab, melepaskan rasa bersalah (*"lahir dari niat baik, bukan karena orang tua malas"*).
  - `s02–s03`: Kritis-jujur pada desain potong-lintang, lalu mengalir mengikuti siklus dua arah.
  - `s04–s05`: Menggugah kesadaran tanpa menyudutkan — beri sedikit jeda dramatis tipis sebelum *"duduk makan bersama keluarga pun tidak mampu meniadakan dampak buruk televisi yang tetap menyala"*.
  - `s06–s08`: Tegas-terstruktur pada pedoman, lalu hangat-menguatkan pada kunci emas 3–5 hari pertama.
  - `s09`: Penuh kehangatan kebersamaan keluarga.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-1-4/vo-script.txt \
  --out videos/l-1-4/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang sangat empatik, hangat, tidak menghakimi, dan jernih saat menjelaskan data sains kepada orang tua Indonesia. Tempo santai sekitar 128 kata per menit dengan jeda halus di akhir kalimat dan antar-paragraf. Eja akronim Indonesia secara natural: GTM (ge-te-em), WHO (we-ha-o), AAP (a-a-pe), IDAI (i-da-i). Bacakan 0,751 sebagai nol koma tujuh lima satu, dan 61.674 secara jelas tidak terburu. Lafalkan screen time, Calcaterra, mindless eating, Avery, dan Feeding Rules dengan natural."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Modern Warm Electronic-Acoustic Hybrid* — **94–98 BPM**, dimulai dengan tekstur *subtle muted synth pulse* tipis (melambangkan layar) di `s01–s05`, lalu **berubah menjadi akustik murni hangat** (felt piano + gitar akustik + kalimba lembut) tepat setelah tombol power TV dimatikan di akhir `s05` (`s06–s09`)!
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.17"` s.d. `"0.20"`).
  - **Momen "Power Off TV" (`1:48.5`):** Hentikan *synth pulse* seketika selama `0.4s` (*audio breath*) bersamaan klik tombol power, lalu alirkan felt piano akustik hangat di `s06`!
  - **Outro (`3:30–3:34`):** Swell lembut ke **`-10 dB`** (`data-volume="0.38"`), *fade out* alami.

### Palet SFX Mikro Halus
- `sfx-phone-chime-soft.wav` — Nada notifikasi halus teredam saat ponsel menyala (`s01`, `-22 dB`).
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk titik data, kartu pedoman, & tonggak 7 hari (`-18 dB`).
- `sfx-signal-cut.wav` — Suara klik lembut terputus (*damped circuit off*, bukan sengatan listrik keras!) saat 3 kabel otak terputus (`s04`, `-19 dB`).
- `sfx-tv-power-off.wav` — Klik tombol power & *crt-off* halus singkat yang memuaskan (`s05 → s06`, `-16 dB`).
- `sfx-check-bell.wav` — Denting lembut saat 4 tonggak 7 hari menyala (`s07`, `-17 dB`).
- `sfx-soft-whoosh.wav` — Sapuan transisi halus (`-18 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-4/vo-script.txt).

### [s01 · 0:00–0:19] Pembuka — Saat Ponsel Dimatikan, Mulut Langsung Terkunci *(40 kata)*
`[akrab, empatik, memahami rasa lelah sore hari]`  
Lagi capek seharian, begitu **video di ponsel** dinyalakan, suapan mendadak lancar. Rasanya lega sebentar, sampai beberapa minggu kemudian, saat **layar dimatikan** mulut si kecil **langsung terkunci**. `[jeda 0.4s]` `[lembut, menenangkan]` Tenang Bunda, Ayah. Menyalakan layar lahir dari **niat baik**, bukan karena orang tua malas. `[jeda 0.4s]`

### [s02 · 0:19–0:43] Studi Lokal Sumedang — Korelasi Kuat r = 0,751, Baca Secara Jujur *(52 kata)*
`[jernih, kritis-objektif]`  
Di Indonesia, studi **Dewi** dan rekan pada **83 batita** usia **1 sampai 3 tahun** di dua desa Sumedang menemukan **korelasi positif kuat** antara durasi **screen time** dan GTM, dengan nilai **r sebesar 0,751**. `[jeda 0.4s]` Namun ingat jujur metodenya: desain **potong-lintang** hanya menunjukkan **korelasi**, **bukan sebab-akibat** satu arah, dan seluruh responden sudah terpapar gawai. `[jeda 0.4s]`

### [s03 · 0:43–1:00] Siklus Dua Arah — Dari "Penyelamat" Menjadi Ketergantungan *(37 kata)*
`[mengalir ritmis mengikuti 4 tahap siklus]`  
Di rumah, hubungan layar dan GTM biasanya berjalan **dua arah**. Awalnya si kecil memang sudah susah makan, lalu layar dinyalakan sebagai **penyelamat**. `[jeda 0.3s]` Lama-kelamaan, makan menjadi **pasif**, **sinyal lapar tumpul**, dan begitu layar dimatikan, **protesnya justru makin keras**. `[jeda 0.4s]`

### [s04 · 1:00–1:25] Di Dalam Otak — Mekanisme Mindless Eating (Makan Pasif) *(55 kata)*
`[ingin tahu lalu jernih menjelaskan mekanisme]`  
Wajar jika muncul tanya: *"kan yang penting makanannya habis?"* Tinjauan **Calcaterra tahun 2026** menjelaskan mengapa ini merugikan jangka panjang. `[jeda 0.3s]` Saat layar menyala, perhatian otak tersedot ke animasi cepat sehingga memicu **mindless eating** atau **makan pasif**. Akibatnya **tiga proses belajar terputus** sekaligus: kepekaan **sensori** rasa dan tekstur, **ritme kunyah** oromotor, serta **sinyal lapar dan kenyang** internal. `[jeda 0.4s]`

### [s05 · 1:25–1:49] Bukti Besar 61.674 Anak — Makan Bareng Tidak Meniadakan TV Menyala *(51 kata)*
`[berbobot namun tenang, beri penekanan lembut di akhir]`  
Ini bukan sekadar teori dari satu studi kecil. Tinjauan sistematis **Avery** atas **13 studi** dengan **61.674 anak** membuktikan menonton televisi saat makan berkaitan erat dengan **turunnya konsumsi sayur dan buah** pada **7 dari 8 studi**. `[jeda 0.4s]` Bahkan mengejutkannya, duduk **makan bersama keluarga** pun **tidak mampu meniadakan** dampak buruk televisi yang tetap menyala. `[jeda 0.5s]`

### [s06 · 1:49–2:21] Pedoman Resmi — WHO, AAP & IDAI Sepakat Zona Bebas Layar *(69 kata)*
`[terstruktur, artikulasi super jelas pada setiap kelompok usia]`  
Tiga pedoman resmi dunia dan Indonesia punya garis yang sejalan. **WHO 2019** tidak merekomendasikan screen time pasif bagi anak **di bawah dua tahun**, dan membatasi maksimal **satu jam per hari** untuk usia **dua sampai empat tahun**, makin sedikit makin baik. `[jeda 0.3s]` **AAP** mengecualikan panggilan video di bawah delapan belas bulan, mewajibkan pendampingan orang tua, serta bersama **IDAI** menegaskan **meja makan wajib bebas layar** bagi seluruh keluarga, termasuk **ponsel orang tua**. `[jeda 0.4s]`

### [s07 · 2:21–2:45] Coba di Rumah — Rencana Sapih Layar 7 Hari Tanpa Drama *(52 kata)*
`[hangat, praktis, mudah dibayangkan]`  
Menyapih layar bukan lomba satu hari, Bunda dan Ayah. Mulai pelan lewat **rencana tujuh hari**: **sepakati** dulu bersama pasangan dan pengasuh, buat **tempat parkir ponsel** jauh dari meja makan, **beri tahu** si kecil saat sedang ceria, ganti layar dengan **interaksi hangat** seperti memegang sendok sendiri, lalu **duduk makan bersama** sebagai teladan nyata. `[jeda 0.4s]`

### [s08 · 2:45–3:13] Kunci Emas 3–5 Hari Pertama Transisi *(60 kata)*
`[menenangkan di awal, tegas-peduli di rujukan medis]`  
Ingat **kunci emasnya**: sangat wajar bila **tiga sampai lima hari pertama** si kecil protes atau makan lebih sedikit, karena otaknya sedang belajar mengenali rasa lapar lagi. `[jeda 0.3s]` Tetap tenang, akhiri sesi maksimal **tiga puluh menit**, dan **jangan langsung diganti susu atau camilan manis**. `[jeda 0.4s]` Bila lebih dari **dua minggu** tetap menolak semua menu atau ada gejala fisik, periksakan ke **Dokter Spesialis Anak**. `[jeda 0.4s]`

### [s09 · 3:13–3:34] Penutup & Jembatan ke Lesson 1.5 *(45 kata)*
`[hangat penuh harapan]`  
Menyingkirkan layar memang terasa menantang di minggu pertama, tetapi hadiahnya adalah si kecil yang kembali **menikmati makan bersama kita**. `[jeda 0.3s]` Di **Lesson satu titik lima** penutup Modul 1, kita bedah data **Feeding Rules di Indonesia** dan bukti **26 uji acak terkontrol WHO**. Sampai ketemu di bawah. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

### Scene `s01` — Pembuka: Saat Ponsel Dimatikan, Mulut Langsung Terkunci
- **Timing & Durasi + Act/Beat:** `0:00–0:19` (`19s` · frame `0–570`) · **Act 1: Realitas Layar & Data Korelasi Jujur** · Beat 1 (Hook Empatik).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Kerucut Cahaya Layar: Gradien kerucut Star Yellow `#FCBF10` (`opacity 0.18`) & Slate `#5B6B8F` (`opacity 0.22`) memancar dari kanan ke kiri.
  3. Lapisan Kedalaman: Teks hantu `"01.4"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): badge `MODUL 1 · LESSON 1.4` + `logo-mark.svg`. Tengah (`y: 230..650`): `phone-glow-vs-bowl.svg` (kanan: ponsel flat-vector menyala terang; kiri: `illo-bowl.svg` redup `opacity 0.45`). Bawah (`y: 700..920`): slab pill judul & sub-pill hangat.
- **Visual Hero:** Ponsel datar vertikal (`210×380px`, `rx: 32px`, layar bergelombang geometris animasi — tanpa wajah/kartun) di kanan. Saat kata *"layar dimatikan"*, layar ponsel padam menjadi Navy gelap dan gembok kecil Coral muncul di samping mangkuk.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "video di ponsel dinyalakan"` (`0:02.2`) → Layar ponsel menyala kuning; mangkuk kiri meredup.
  - `Saat VO: "layar dimatikan mulut si kecil langsung terkunci"` (`0:09.5`) → Layar ponsel padam; slab pill miring `-2.5deg` Kidomido Red `#FF5757`: `"Layar Mati = Mulut Terkunci?"` menghantam ringan.
  - `Saat VO: "lahir dari niat baik, bukan karena orang tua malas"` (`0:15.2`) → Judul `Fredoka 700 · 56px` putih `"Screen Time & Makan Pasif"` + pill Teal `#12977A` `"Pahami Mekanismenya, Lepas Bertahap"`.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:18.2–0:19.0`):** Bingkai persegi panjang ponsel meluas membesar (`scale: 1 → 8`, fill `#F6F7F4`) menjadi **kanvas sumbu scatter plot** di `s02`.
- **Cue Musik & SFX:** `0:00` BGM hybrid `0.30` → duck `0.18` di `0:00.6`. `0:02.2` `sfx-phone-chime-soft.wav`; `0:09.8` `sfx-wood-pop.wav`; `0:18.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Studi Lokal Sumedang: Korelasi Kuat `r = 0,751`, Baca Secara Jujur
- **Timing & Durasi + Act/Beat:** `0:19–0:43` (`24s` · frame `570–1290`) · **Act 1** · Beat 2 (Scatter Plot & Literasi Potong-Lintang `M1-C09`).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Grid Grafik: Kotak sumbu halus Slate `#E8EBF2` (`spacing 44px`).
  3. Lapisan Kedalaman: Angka hantu `"0,751"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kanan bawah).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1000`): kartu grafik putih `scatter-plot-dewi2025.svg`. Kanan (`x: 1060..1810`): 2 kartu stempel literasi sains bertumpuk tanpa left-border stripe.
- **Visual Hero:**
  - **Kiri (`scatter-plot-dewi2025.svg`):** Sumbu X `"Durasi Screen Time"` vs Sumbu Y `"Skor GTM (CEBQ 24 Item)"` dengan sebaran 28 titik datar Slate & Coral dan garis tren naik tajam Kidomido Red `#E5483F`. Di puncak grafik menyala angka `Fredoka 700 tabular-nums · 84px` Navy: **`r = 0,751`** + sub-pill Coral tint: `p = 0,000 · n = 83 batita 1–3 thn · 52/83 (62,7%) GTM`.
  - **Kanan (2 Stempel Literasi Metodologi):**
    1. Kartu Slate Tint `#E8EBF2` — **`DESAIN POTONG-LINTANG (Cross-Sectional)`** *(Diukur pada satu titik waktu · 2 desa Sumedang)*.
    2. Kartu Star Yellow Tint `#FFF2C7` — **`KORELASI ≠ SEBAB-AKIBAT SATU ARAH`** *(100% responden sudah terpapar gawai ≥ 7 hari · tanpa kelompok 0 layar)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "83 batita usia 1 sampai 3 tahun di dua desa Sumedang"` (`0:22.2`) → Titik-titik sebar memantul masuk di dalam grafik.
  - `Saat VO: "korelasi positif kuat ... nilai r sebesar 0,751"` (`0:28.0`) → Garis tren Coral tergambar naik mulus; angka **`r = 0,751`** count-up cepat.
  - `Saat VO: "desain potong-lintang hanya menunjukkan korelasi, bukan sebab-akibat"` (`0:34.5`) → Kedua kartu literasi sains di kanan menyala tegas satu per satu.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Dewi et al., 2025 (2 desa Sumedang, n = 83 batita 1–3 thn, CEBQ 24 item, Spearman r = 0,751; p = 0,000)"` — tampil `0:22.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:42.2–0:43.0`):** Garis tren miring Coral pada *scatter plot* melengkung cepat menjadi **cincin panah orbit penuh** di atas panggung gelap Navy `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:27.5`, `0:34.0`, `0:38.0` `sfx-wood-pop.wav`; `0:42.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Siklus Dua Arah: Dari "Penyelamat" Menjadi Ketergantungan
- **Timing & Durasi + Act/Beat:** `0:43–1:00` (`17s` · frame `1290–1800`) · **Act 1** · Beat 3 (Diagram Orbit Bidireksional).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Orbit Glow: Lingkaran tipis bercahaya Teal `#12977A` (`opacity 0.22`) di pusat layar.
  3. Lapisan Kedalaman: Teks hantu `"SIKLUS"` (`Fredoka 700`, `300px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Diagram `bidirectional-4node-ring.svg` simetris penuh (`x: 160..1760`, `y: 130..900`) mengelilingi lencana bulat tengah Teal `"Hubungan Dua Arah"`.
- **Visual Hero:** 4 kartu node putih/tint berujung bulat (`rx: 22px`, tanpa left-border stripe) dihubungkan panah lengkung:
  - Node 1 (Kiri-Atas · `#FFE4E0`): **`1. Awalnya Susah Makan → Layar Dinyalakan`**
  - Node 2 (Kanan-Atas · `#FFF2C7`): **`2. Muncul Mindless Eating (Makan Pasif)`**
  - Node 3 (Kanan-Bawah · `#E8EBF2`): **`3. Sinyal Lapar–Kenyang Tumpul`**
  - Node 4 (Kiri-Bawah · `#FDECEC`): **`4. Layar Mati = Protes & GTM Makin Berat`**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hubungan layar dan GTM biasanya berjalan dua arah"` (`0:44.8`) → Lencana pusat Teal `"Hubungan Dua Arah"` berdenyut.
  - `Saat VO: "susah makan, lalu layar dinyalakan sebagai penyelamat"` (`0:47.5`) → Node 1 menyala.
  - `Saat VO: "makan menjadi pasif ... sinyal lapar tumpul ... protesnya justru makin keras"` (`0:52.0–0:58.5`) → Node 2 → 3 → 4 menyala berurutan mengikuti panah searah jarum jam.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Sintesis Dewi et al., 2025 & Calcaterra et al., 2026 (PMC13406753)"` — tampil `0:48.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:59.2–1:00.0`):** Kamera melakukan **push-through zoom** menembus Node 2 (`Mindless Eating`) langsung masuk ke diagram sirkuit otak `s04`.
- **Cue Musik & SFX:** BGM `0.18`. 4 ketukan lembut `sfx-wood-pop.wav`; `0:59.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Di Dalam Otak: Mekanisme Mindless Eating (Makan Pasif)
- **Timing & Durasi + Act/Beat:** `1:00–1:25` (`25s` · frame `1800–2550`) · **Act 2: Mekanisme Mindless Eating & Bukti Global** · Beat 1 (Sirkuit Piring → Otak Calcaterra 2026).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Grid Sirkuit: Garis titik mikro putih (`opacity 0.10`, spacing `40px`).
  3. Lapisan Kedalaman: Teks hantu `"PASIF"` (`Fredoka 700`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 90px`): pill miring Star Yellow `"MINDLESS EATING (MAKAN PASIF)"`. Tengah (`y: 230..590`): diagram horizontal `mindless-circuit-brain.svg` (kiri: `illo-bowl.svg` piring makanan; tengah: 3 kabel paralel; atas-tengah: layar digital memancarkan gelombang petir Star Yellow `#FCBF10`; kanan: siluet otak geometris datar). Bawah (`y: 650..890`): 3 kartu putih rincian proses yang terputus.
- **Visual Hero:** 3 kabel warna Teal menghubungkan Piring ke Otak. Saat layar di atas aktif, 3 impuls kuning menyambar memutus ketiga kabel (celah putus dengan tanda `×` Coral). Di bawahnya 3 kartu putih (`530×180px`, tanpa left-border stripe):
  1. Chip `#FFF2C7` (`sparkles`) — **`1. Pengalaman Sensori Terabaikan`** *(Rasa, aroma, warna & tekstur)*
  2. Chip `#FFE4E0` (`activity`) — **`2. Ritme Kunyah & Oromotor Terbagi`** *(Terlalu cepat atau mengemut)*
  3. Chip `#E8EBF2` (`zap`) — **`3. Sinyal Lapar–Kenyang Tumpul`** *(Self-regulation terganggu)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Tinjauan Calcaterra tahun 2026"` (`1:04.0`) → Diagram piring–otak terbit bersih.
  - `Saat VO: "perhatian otak tersedot ke animasi cepat ... mindless eating"` (`1:08.5`) → Layar di puncak menyala kuning; gelombang petir menyambar memutus ketiga kabel.
  - `Saat VO: "kepekaan sensori ... ritme kunyah oromotor ... sinyal lapar dan kenyang internal"` (`1:15.0–1:23.0`) → Kartu 1, 2, dan 3 menyala berurutan di baris bawah.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Calcaterra et al., 2026 (Children / PMC13406753, Narrative Review usia 0–18 thn)"` — tampil `1:04.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:24.2–1:25.0`):** Ikon piring sayur di sisi kiri meluncur ke kanan sambil menyapu membuka kanvas terang kartu data `s05`.
- **Cue Musik & SFX:** BGM `0.18`. `1:10.0` `sfx-signal-cut.wav`; 3 ketukan `sfx-wood-pop.wav`; `1:24.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Bukti Besar 61.674 Anak: Makan Bareng Tidak Meniadakan TV Menyala
- **Timing & Durasi + Act/Beat:** `1:25–1:49` (`24s` · frame `2550–3270`) · **Act 2** · Beat 2 (Systematic Review Avery et al. 2017 — 13 Studi).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Angka hantu raksasa `"61.674"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`, melintang di latar).
- **Komposisi Layar (`1920×1080`):** Split 50% kiri (kartu data masif Navy `61.674`) vs 50% kanan (`family-table-tv-power.svg`: meja makan keluarga + TV menyala di sudut bertanda silang + tombol power merah/putih).
- **Visual Hero:**
  - **Kiri (Kartu Data Dark Navy `#1A2744`, `rx: 28px`, tanpa left-border stripe):**
    - Angka hero `Fredoka 700 tabular-nums · 104px` Star Yellow `#FCBF10`: **`61.674`** + label putih `ANAK (1–18 THN) · 13 STUDI`.
    - Bar rasio `7 dari 8` kotak sayur (`illo-sprout.svg` motif, 7 menyala Kidomido Red `#FF5757` + panah turun, 1 netral Slate): **`Konsumsi Sayur & Buah Turun di 7/8 Studi (p < 0,0001)`**.
  - **Kanan (`family-table-tv-power.svg`):** Kartu putih memperlihatkan meja makan datar dengan 3 piring keluarga (tanpa wajah manusia) + siluet TV menyala di pojok kanan atas yang dicoret silang Coral tegas, di bawahnya kutipan ringkas Navy: **`"Makan Bersama Keluarga TIDAK Meniadakan Dampak Buruk TV Menyala"`**. Di pojok layar TV berkedip tombol **Power** bulat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "13 studi dengan 61.674 anak"` (`1:28.5`) → Angka `61.674` count-up cepat (`0 → 61.674`, `power3.out`).
  - `Saat VO: "turunnya konsumsi sayur dan buah pada 7 dari 8 studi"` (`1:34.2`) → 7 dari 8 kotak rasio menyala Coral beruntun.
  - `Saat VO: "duduk makan bersama keluarga pun tidak mampu meniadakan dampak buruk televisi"` (`1:41.5`) → Kartu kanan menyala penuh; tanda silang Coral mengunci di atas TV menyala; tombol Power berdenyut di `1:47.5`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Avery, Anderson & McCullough, 2017 (Systematic Review 13 studi, n = 61.674, PMC6866147)"` — tampil `1:28.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:48.2–1:49.0`):** Ikon tombol **Power TV** diklik — seluruh layar menyusut vertikal menjadi **satu garis cahaya horizontal putih tipis** lalu padam (*classic TV power-off morph*) membuka panggung Dark Navy bersih `s06`!
- **Cue Musik & SFX:** BGM `0.18`. `1:48.2` `sfx-tv-power-off.wav` + **0.4s audio breath** mematikan *synth pulse* → felt piano akustik hangat masuk bersih di `s06`!

### Scene `s06` — Pedoman Resmi: WHO, AAP & IDAI Sepakat Zona Bebas Layar
- **Timing & Durasi + Act/Beat:** `1:49–2:21` (`32s` · frame `3270–4230`) · **Act 3: Pedoman Resmi & Rencana Sapih Layar 7 Hari** · Beat 1 (Matriks 3 Lembaga).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Grid Teknis: Garis halus Teal `#12977A` (`opacity 0.12`).
  3. Pita Bawah Penuh: Blok luminous Teal `#12977A` (`y: 830..950`, `x: 96..1824`, `rx: 20px`).
- **Komposisi Layar (`1920×1080`):** 3 kolom kartu sejajar (`lebar 540px`, `tinggi 620px`, gap `42px`, `y: 150..770`, tanpa left-border stripe) + pita konsensus Teal di bawah (`y: 830..940`).
- **Visual Hero (3 Kartu Lembaga Putih/Navy-Clean dengan Chip Tint-100):**
  - **Kolom 1 — `WHO (2019)` (Chip `#D5F1E8`):**
    - `< 1 thn & 1 thn`: *Sedentary screen time* **TIDAK direkomendasikan**.
    - `2–4 thn`: **Maks 1 jam/hari** — *makin sedikit makin baik (less is better)*.
  - **Kolom 2 — `AAP (2016 & 2024)` (Chip `#FFF2C7`):**
    - `< 18 bln`: Hindari layar (**kecuali *video-chatting***).
    - `18–24 bln`: Konten berkualitas + **tonton bersama (*co-viewing*)**.
    - `2–5 thn`: Maks **1 jam/hari** + *co-viewing* · **Media-Free Meals**.
  - **Kolom 3 — `IDAI (2015)` (Chip `#FFE4E0`):**
    - Batita (`1–3 thn`): **DILARANG** makan sambil menonton TV, bermain, berjalan-jalan, atau naik sepeda.
  - **Pita Bawah Teal (`#12977A`, chip ikon `smartphone-off`):** **`MEJA MAKAN WAJIB BEBAS LAYAR · SIMPAN JUGA PONSEL ORANG TUA`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "WHO 2019 tidak merekomendasikan ... di bawah dua tahun ... maksimal satu jam per hari"` (`1:53.0`) → Kolom 1 menyala terang; badge `< 2 thn: 0` & `2–4 thn: ≤ 1 jam/hari` muncul.
  - `Saat VO: "AAP mengecualikan panggilan video di bawah delapan belas bulan, mewajibkan pendampingan"` (`2:04.5`) → Kolom 2 menyala terang; badge `video-chatting` & `co-viewing` terangkat.
  - `Saat VO: "bersama IDAI menegaskan meja makan wajib bebas layar ... termasuk ponsel orang tua"` (`2:13.0`) → Kolom 3 menyala lalu pita penuh Teal di bawah memantul terang.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 36px`: `"Sumber: WHO (2019); AAP Policy Statement (2016) & HealthyChildren.org (2024); IDAI (2015)"` — tampil `1:53.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +14px → -14px`. **Transisi keluar (`2:20.2–2:21.0`):** Pita Teal bawah terangkat naik dan **melipat melebar** menjadi jalur lintasan 7 hari di atas kanvas terang `s07`.
- **Cue Musik & SFX:** BGM akustik hangat murni `0.18`. 3 ketukan `sfx-wood-pop.wav`; `2:20.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Coba di Rumah: Rencana Sapih Layar 7 Hari Tanpa Drama
- **Timing & Durasi + Act/Beat:** `2:21–2:45` (`24s` · frame `4230–4950`) · **Act 3** · Beat 2 (Peta Aksi Bertahap 7 Hari).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pita Lintasan: Jalur rel melengkung lembut Teal `#12977A` (`stroke-width: 12px`) melintasi tengah layar.
  3. Lapisan Kedalaman: Teks hantu `"7 HARI"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 92px`): slab pill miring `-2deg` Teal `"RENCANA SAPIH LAYAR 7 HARI TANPA DRAMA"`. Tengah (`y: 260..840`): 4 kartu tonggak putih (`390×460px`, gap `40px`, tanpa left-border stripe) duduk bergantian sedikit naik-turun di sepanjang lintasan Teal.
- **Visual Hero (`wean-7day-ribbon.svg`):**
  1. **`Hari 1–2` (Chip `#E8EBF2`, ikon `users`):** **Sepakat & Parkir Ponsel** *(Komitmen pengasuh & simpan ponsel jauh dari ruang makan)*
  2. **`Hari 3` (Chip `#FFF2C7`, ikon `message-circle`):** **Beri Tahu Saat Ceria** *(Komunikasi hangat sebelum jam makan)*
  3. **`Hari 4–5` (Chip `#FFE4E0`, ikon `utensils`):** **Ganti Interaksi & Validasi** *(Pegang sendok sendiri, sentuh lauk, peluk bila protes)*
  4. **`Hari 6–7` (Chip `#D5F1E8`, ikon `heart`):** **Makan Bareng & Rayakan** *(Orang tua jadi teladan nyata · rayakan kemajuan kecil)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "sepakati dulu bersama pasangan dan pengasuh, buat tempat parkir ponsel"` (`2:27.0`) → Tonggak 1 menyala + tercentang.
  - `Saat VO: "beri tahu si kecil saat sedang ceria"` (`2:32.5`) → Jalur Teal memanjang ke Tonggak 2 + tercentang.
  - `Saat VO: "ganti layar dengan interaksi hangat seperti memegang sendok sendiri"` (`2:36.0`) → Jalur memanjang ke Tonggak 3 + tercentang.
  - `Saat VO: "duduk makan bersama sebagai teladan nyata"` (`2:41.0`) → Jalur memanjang ke Tonggak 4 + tercentang.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Penerapan Media-Free Meals AAP (2024) & Responsive Feeding IDAI (2015)"` — tampil `2:27.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut mengikuti tonggak `x: +14px → -14px`. **Transisi keluar (`2:44.2–2:45.0`):** Kartu `Hari 4–5` membesar meluncur mengisi seluruh layar menjadi panggung Deep Teal `s08`.
- **Cue Musik & SFX:** BGM `0.19`. 4 denting halus `sfx-check-bell.wav`; `2:44.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Kunci Emas 3–5 Hari Pertama Transisi
- **Timing & Durasi + Act/Beat:** `2:45–3:13` (`28s` · frame `4950–5790`) · **Act 3** · Beat 3 (Kurva Adaptasi Wajar & Batas Evaluasi 2 Minggu).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Dot-grid halus `#D5F1E8` (`opacity 0.14`).
  3. Strip Bawah Klinis: Pita Alert Crimson `#B82B2B` (`y: 830..940`, `x: 96..1824`, `rx: 18px`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1040`, `y: 180..760`): kartu putih grafik kurva adaptasi `transition-curve-3to5d.svg`. Kanan (`x: 1100..1810`, `y: 180..760`): 2 kartu aturan emas putih bertumpuk (`710×260px`, gap `40px`, tanpa left-border stripe). Bawah: strip rujukan 2 minggu.
- **Visual Hero:**
  - **Kiri (`transition-curve-3to5d.svg`):** Grafik kurva halus Star Yellow `#FCBF10` (`stroke-width: 8px`) dengan sumbu X `Hari 1 → Hari 3–5 → Minggu 1–2`: garis turun landai di zona arsir lembut **`Hari 3–5: Fase Protes & Adaptasi Wajar`** (otak belajar mengenali lapar lagi), lalu melengkung naik stabil di **`Minggu 1–2: Mulai Nyaman Tanpa Layar`**.
  - **Kanan (2 Pill/Kartu Kunci Emas):**
    1. Chip `#D5F1E8` (`clock`) — **`Akhiri Sesi Maksimal 30 Menit`** *(Nada netral, tanpa memaksa atau memarahi)*
    2. Chip `#FFE4E0` (`ban`) — **`Jangan Langsung Ganti Susu / Camilan Manis`** *(Biar sinyal lapar alami kembali)*
  - **Strip Bawah Alert Crimson (`#B82B2B`, ikon `stethoscope`):** **`> 2 Minggu Tetap Tolak Semua Menu / Nyeri Telan / Muntah / BB Mendatar → Evaluasi Dokter Spesialis Anak (Sp.A)`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tiga sampai lima hari pertama si kecil protes atau makan lebih sedikit"` (`2:48.0`) → Kurva Star Yellow tergambar turun landai di zona `Hari 3–5`, lalu naik mantap ke `Minggu 1–2`.
  - `Saat VO: "akhiri sesi maksimal tiga puluh menit"` (`2:57.0`) → Kartu kanan 1 memantul masuk.
  - `Saat VO: "jangan langsung diganti susu atau camilan manis"` (`3:01.0`) → Kartu kanan 2 memantul masuk.
  - `Saat VO: "lebih dari dua minggu tetap menolak semua menu ... Dokter Spesialis Anak"` (`3:06.5`) → Strip Alert Crimson di bawah naik menyala tegas.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 36px`: `"Sumber: Prinsip Adaptasi Perilaku Makan & Rujukan Medis IDAI (2015)"` — tampil `2:48.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:12.2–3:13.0`):** Garis kurva kuning yang naik di sisi kanan memanjang menembus tepi frame, menarik tirai Navy penutup `s09`.
- **Cue Musik & SFX:** BGM `0.18`. `2:57.0` & `3:01.0` `sfx-wood-pop.wav`; `3:12.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Penutup & Jembatan ke Lesson 1.5
- **Timing & Durasi + Act/Beat:** `3:13–3:34` (`21s` · frame `5790–6420`) · **Act 3** · Beat 4 (Pesan Hangat & Preview Penutup Modul 1).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1.5 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas: `logo-mark.svg`. Tengah-atas: tipografi hero `"Simpan Layar, Hadirkan Kebersamaan."`. Tengah-bawah: kartu preview `Lesson 1.5` dengan ikon 3 pilar (`Jadwal · Lingkungan · Prosedur`) & lencana `26 RCT WHO`. Bawah: tombol pill Teal CTA.
- **Visual Hero:** Teks `Fredoka 700 · 78px` putih `"Simpan Layar,"` + slab pill miring `-2.5deg` Teal `"Hadirkan Kebersamaan."`. Kartu preview `#0F1A30`: `"Berikutnya · Lesson 1.5: Feeding Rules di Indonesia & Bukti 26 RCT WHO"`. Tombol pill Teal: `"Centang Rencana 7 Hari & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "kembali menikmati makan bersama kita"` (`3:18.0`) → Tipografi hero & pill Teal memantul masuk.
  - `Saat VO: "Lesson satu titik lima ... Feeding Rules di Indonesia dan bukti 26 uji acak terkontrol WHO"` (`3:23.5`) → Kartu preview Lesson 1.5 + tombol CTA Teal muncul; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson 1.5).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`.
- **Cue Musik & SFX:** `3:30.0` BGM swell ke `0.38`, resolve chord & fade out `3:32.5–3:34.0`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Dewi et al. (2025): `n = 83` batita `1–3 thn` di 2 desa Sumedang, terpapar gawai `≥ 7 hari`, CEBQ 24 item → Spearman `r = 0,751; p = 0,000` (`52/83` = `62,7%` GTM) — **potong-lintang = korelasi, bukan sebab-akibat satu arah** (`s02–s03`) | 100% cocok (`01-04-screen-time-makan-pasif.mdx` & `M1-C09`) | **Dewi et al. (2025)**, *Suara Forikes* `sf16425` (`observasional`, lokal — wajib sertakan batas potong-lintang & tanpa kelompok 0 layar) |
| Menonton layar memicu *mindless eating*: memutus sensori (rasa/aroma/tekstur), kecepatan kunyah/oromotor, & sinyal lapar–kenyang internal (*self-regulation*) (`s04`) | 100% cocok (`M1-C10`) | **Calcaterra et al. (2026)**, *Children (Basel)* `PMC13406753` (*narrative review*, 0–18 thn — 100% terverifikasi) |
| Avery et al. (2017): `13` studi (`n = 61.674` anak `1–18 thn`) → konsumsi sayur & buah turun pada `7/8` studi (`p < 0,0001`), dan **makan bersama keluarga tidak meniadakan dampak buruk TV menyala** (`s05`) | 100% cocok (`M1-C10`) | **Avery, Anderson & McCullough (2017)**, *Maternal & Child Nutrition* `PMC6866147` (`systematic_review`) |
| WHO (2019): `< 1 thn` & `1 thn` tidak direkomendasikan *sedentary screen time*; `2–4 thn` maks `1 jam/hari` (*less is better*) (`s06`) | 100% cocok (`M1-C11`) | **WHO (2019)** (`pedoman`) |
| AAP (2016 & HealthyChildren 2024): `< 18 bln` hindari kecuali *video-chatting*; `18–24 bln` kualitas tinggi + *co-viewing*; `2–5 thn` maks `1 jam/hari` + *co-viewing*; wajib **media-free meals** termasuk ponsel orang tua (`s06`) | 100% cocok (`M1-C11`) | **AAP (2016)** `PMID 27940793` & **AAP HealthyChildren (2024)** (`pedoman` / `edukasi_klinis`) |
| IDAI (2015): larangan tegas makan sambil menonton TV, bermain, berjalan-jalan, atau naik sepeda (`s06`) | 100% cocok (`M1-C11`) | **IDAI (2015)** (`edukasi_klinis`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menyatakan studi Dewi et al. (2025) (`r = 0,751`) membuktikan secara kausal 100% bahwa layar *menyebabkan* GTM — wajib jelaskan desain potong-lintang (*cross-sectional*), hubungan dua arah, dan ketiadaan kelompok pembanding 0 layar.
- **DILARANG** menyalahkan orang tua sebagai "malas" atau "gagal mengasuh" karena pernah memakai gawai saat makan.
- **DILARANG** melarang *video-chatting* interaktif pada bayi `< 18 bulan` jika merujuk AAP (AAP secara eksplisit mengecualikannya).
- **DILARANG** mengutip angka sekunder `60,3%` / `41,9%`, mengklaim WHO 2023 punya batas mL susu, atau mendaur ulang `KidoMido Intro`.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, merek aplikasi/gawai/susu komersial, atau *left-border stripe* pada kartu.
- **DILARANG** memakai transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-4.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan pancaran tipis Star Yellow `#FCBF10` dari kanan yang terpotong ikon tombol Power Teal; angka hantu `"7 HARI"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Badge pill Coral tint `#FFE4E0` (`Poppins 600 · 28px`, `#B82B2B`): `"MODUL 1 · LESSON 1.4"`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih): `"Screen Time"` / slab pill miring `-2.5deg` Teal `#12977A` `"& Makan Pasif"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Bukti 61.674 Anak · Sapih Layar 7 Hari"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1110..1810`):** Komposisi flat-vector `phone-glow-vs-bowl.svg` versi terang-kontras (ponsel berikon power-off + mangkuk `illo-bowl.svg` bercahaya Teal) — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`01-04-screen-time-makan-pasif.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:19" label="Korelasi r = 0,751: beda korelasi & sebab-akibat" />` | Audit jujur studi Dewi et al. (2025) | `## Apa Kata Penelitian Tentang Screen Time dan GTM?` |
| `<Timestamp t="0:43" label="Siklus dua arah layar dan GTM" />` | Diagram 4 node bidireksional | Diagram `Lingkaran Dua Arah antara Screen Time dan GTM` |
| `<Timestamp t="1:00" label="Mekanisme mindless eating di otak anak" />` | 3 proses terputus (Calcaterra 2026) | `## Mekanisme Mindless Eating` |
| `<Timestamp t="1:25" label="Bukti 61.674 anak: makan bareng tak hapus efek TV" />` | Systematic review Avery et al. (2017) | Paragraf & `<Quote>` Avery et al. (2017) |
| `<Timestamp t="1:49" label="Pedoman resmi WHO, AAP & IDAI" />` | Batas usia & zona bebas layar | `## Pedoman Resmi Batas Screen Time: WHO, AAP, dan IDAI` |
| `<Timestamp t="2:21" label="Rencana sapih layar 7 hari tanpa drama" />` | 4 tonggak praktis 7 hari | `## Coba di Rumah: Rencana Sapih Layar 7 Hari Tanpa Drama` |
| `<Timestamp t="2:45" label="Kunci emas 3–5 hari pertama transisi" />` | Adaptasi wajar & tanda evaluasi > 2 minggu | `<Callout type="tip">` & `<Callout type="info">` |
