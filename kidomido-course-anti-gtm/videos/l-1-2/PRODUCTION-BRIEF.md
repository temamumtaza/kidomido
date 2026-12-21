# Production Brief · Lesson 1.2: Tiga Jebakan Pengasuhan (`l-1-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset atau komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-2` · Modul 1, Lesson `1.2`: **Tiga Jebakan Pengasuhan** |
| **Sumber MDX & Evidence** | [01-02-tiga-jebakan-pengasuhan.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-02-tiga-jebakan-pengasuhan.mdx) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C03`, `M1-C04`, `M1-C05`) |
| **Target Durasi** | **3:02** (`182 detik` · `5.460 frame` pada 30 fps) |
| **Jumlah Kata VO** | **392 kata** (`videos/l-1-2/vo-script.txt`) · Ritme **~129,2 WPM** (hangat, luwes, empatik tanpa menyalahkan) |
| **Jumlah Scene** | **8 scene** (`s01`–`s08`) dalam 4 Act |
| **Fokus Ketat & Batas Materi (`l-1-2`)** | **Psikologi & mekanisme 3 jebakan pengasuhan saja:** (1) Suap paksa & tekanan halus → siklus defensif dua arah → *responsive feeding*; (2) Makan sambil distraksi (layar, mainan, keliling komplek, sepeda) → makan pasif (*mindless eating*); (3) Refleks menebus nasi yang ditolak dengan susu → kenyang semu cairan (*early satiety*). **Mekanisme zat besi / ADB, aturan usia `< 12 bln` vs `≥ 12 bln`, angka batas susu mL, dan aturan jadwal makan + air putih sela disimpan penuh untuk Rumah Utamanya di Lesson `2.3` dan `4.1`.** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / CSS 3D**. |
| **Arc Emosi** | **Montase Refleks Kasih Sayang & Empati** (`s01`) → **Bedah Jebakan #1 Suap Paksa & Siklus Dua Arah** (`s02`–`s03`) → **Bedah Jebakan #2 Distraksi & Makan Pasif** (`s04`–`s05`) → **Bedah Jebakan #3 Menebus Nasi dengan Susu** (`s06`) → **Validasi & Pergeseran Perspektif yang Melegakan** (`s07`–`s08`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Responsive Feeding & Solusi Tenang** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan 3 Jebakan & Distraksi** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Kenyang Semu & Sorotan Positif** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Data Ilmiah, IDAI & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido (`s01`, `s08`).
   - `illo-bowl.svg`: Mangkuk makan & perbandingan kondisi dipaksa vs tanpa paksa (`s02`).
   - `illo-video.svg`: Motif layar video pada jebakan distraksi (`s04`, `s05`).
   - `illo-heart.svg`: Aksen rasa sayang & empati tanpa menyalahkan (`s01`, `s07`).
   - `illo-journal.svg`: Aksen lembar pengamatan kebiasaan pada halaman bacaan (`s07`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `three-reflex-bubbles.svg`: 3 gelembung kalimat cepat meja makan yang berubah menjadi 3 kartu jebakan (`s01`).
   - `pressure-vs-calm-scale.svg`: Visual dua sisi: ditekan (berat badan datar) vs tanpa paksa (makan lebih nyaman & lebih banyak) (`s02`).
   - `pressure-cycle-4quad.svg`: Diagram siklus defensif dua arah 4 kuadran + kapsul pemutus Teal `Responsive feeding` (`s03`).
   - `distraction-cards-idai.svg`: 4 kartu larangan tertulis IDAI (2015) (`Bermain`, `Menonton TV`, `Jalan keliling`, `Naik sepeda`) + kartu perluasan gawai berbingkai Star Yellow (`s04`).
   - `mindless-disconnect.svg`: Jalur sinyal putus antara indra rasa/aroma/tekstur/kenyang menuju mangkuk ketika layar menyala (`s05`).
   - `stomach-early-satiety.svg`: Skema lambung batita mungil cepat terisi cairan susu hingga memicu kenyang semu (*early satiety*) dan pola tukar nasi → botol susu (`s06`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `utensils`, `tv`, `smartphone`, `bike`, `footprints`, `gamepad-2`, `milk`, `eye-off`, `clipboard-list`, `bar-chart-3`, `check-circle-2`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai agar tidak dibaca *"idai"* |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **GTM** | *"ge-te-em"* | Dieja lembut per huruf |
| **responsive feeding** | *"res-pon-sif fi-ding"* | Lembut dan jelas |
| **mindless eating** | *"maind-les i-ting"* | Setelah *"mode makan pasif atau"* |
| **early satiety** | *"er-li sa-tai-e-ti"* | Setelah *"terasa penuh atau"* |
| **Angka** | Seluruh angka dieja kata (*satu*, *tiga*, *lima*, *dua ribu lima belas*, *satu titik tiga*, *dua*) | 100% TTS-safe |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang hangat, jujur, santai, dan tidak menghakimi, merangkul rasa sayang orang tua di awal lalu mengurai psikologi tiga jebakan secara jernih.
- **Sapaan Wajib:** **"Bunda dan Ayah"** / **"orang tua"** dan **"si kecil"**.
- **Tempo Target:** **~129 WPM**, mengalir cepat dan hidup pada montase pembuka 3 kalimat (`s01`), lalu stabil dan melegakan di `s02`–`s08`.
- **Dinamika Emosi:**
  - `s01`: Ritmis tajam di 3 kalimat refleks, lalu langsung melembut penuh empati (*"Tidak ada satu pun orang tua yang berniat buruk"*).
  - `s02`–`s03`: Melegakan saat meluruskan bahwa menekan makan tidak menaikkan berat badan, mantap hangat saat memperkenalkan *responsive feeding*.
  - `s04`–`s05`: Lugas dan jelas saat menjelaskan distraksi dan mode makan pasif (*mindless eating*).
  - `s06`: Jernih menggambarkan efek kenyang semu di lambung mungil batita.
  - `s07`–`s08`: Ringan, bebas rasa bersalah, menutup dengan pergeseran perspektif yang melegakan.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)
- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-1-2/vo-script.txt` (pecah tepat **8 paragraf = `s01`–`s08`**, 100% plain text bebas markdown, angka mentah, dan emoji)
- **Output Wajib per Scene:** `public/videos/l-1-2/assets/audio/vo-s01.mp3`..`vo-s08.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s08.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 8 scene + ukur durasi aktual via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** → **(3) Bangun komposisi HTML/GSAP** sinkron tiap kata.
- **Catatan Intonasi & Pelafalan:** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, natural, empatik, dan tidak menghakimi. Hidupkan tiga kalimat pembuka sebagai kutipan refleks harian orang tua, lalu turunkan nada menjadi merangkul. Tempo sekitar 129 kata per menit. Eja WHO (we-ha-o), GTM (ge-te-em), dan i-de-a-i secara mengalir. Lafalkan responsive feeding, mindless eating, dan early satiety dengan jelas dan natural."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Empathetic Warm Acoustic Groove*, **94–98 BPM**, felt piano hangat + *muted acoustic guitar* + bass akustik lembut + perkusi *rim-click* tipis.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Jebakan (`0:23`, `1:11`, `1:56`) & Outro (`2:58–3:02`):** Naik halus ke **`-10 dB`** (`data-volume="0.34"` s.d. `"0.38"`).

### Palet SFX Mikro Halus
- `sfx-wood-pop.wav`: 3 ketukan cepat sinkron montase 3 kalimat refleks (`s01`, `-18 dB`).
- `sfx-cycle-lock.wav`: Klik halus memutus siklus panah saat kapsul Teal masuk (`s03`, `-17 dB`).
- `sfx-stamp-soft.wav`: Cap datar halus saat kartu larangan distraksi terkunci (`s04`, `-18 dB`).
- `sfx-signal-cut.wav`: Klik teredam lembut saat jalur sinyal rasa & kenyang terputus (`s05`, `-19 dB`).
- `sfx-liquid-pour.wav`: Suara tuang cairan lembut 1,2 detik saat cairan susu mengisi lambung (`s06`, `-22 dB`).
- `sfx-soft-whoosh.wav`: Sapuan udara halus antar-scene (`-18 dB`).
- `sfx-check-bell.wav`: Denting hangat lembut di penutup (`s08`, `-16 dB`).

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**392 kata, 8 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/vo-script.txt).

### [s01 · 0:00–0:23] Montase Tiga Kalimat Refleks Kasih Sayang *(50 kata)*
`[ritmis cepat di 3 kalimat, lalu melembut penuh empati]`  
**Satu suap lagi ya**. **Sini nonton sebentar biar mangap**. **Ya sudah, minum susu saja** daripada perutnya kosong. `[jeda 0.4s]` Tidak ada satu pun orang tua yang **berniat buruk** saat mengucapkan tiga kalimat itu. Semuanya lahir dari **rasa sayang dan cemas**, tetapi diam-diam **tiga refleks** ini justru **melatih si kecil semakin menolak makan**. `[jeda 0.4s]`

### [s02 · 0:23–0:47] Jebakan Satu: Suap Paksa & Tekanan Halus *(53 kata)*
`[jernih, melegakan]`  
Jebakan pertama adalah **suap paksa**, termasuk **tekanan halus** seperti negosiasi **lima suap lagi** atau raut wajah kecewa saat piring bersisa. Banyak keluarga bertahan dengan cara ini karena berharap berat badan cepat naik. `[jeda 0.3s]` Padahal riset menunjukkan **menekan makan tidak menaikkan berat badan anak**; saat tidak ditekan, anak justru makan **lebih nyaman** dan **lebih banyak**. `[jeda 0.4s]`

### [s03 · 0:47–1:11] Siklus Defensif Dua Arah vs Responsive Feeding *(52 kata)*
`[ritmis mengikuti 4 tahap siklus, lalu tenang-mantap]`  
Tekanan di meja makan menciptakan **siklus defensif dua arah**. **Anak menolak**, **orang tua makin cemas lalu mendesak**, suasana berubah **tegang**, dan **rasa senang anak terhadap makanan ikut jatuh**. `[jeda 0.3s]` Kebalikannya adalah **responsive feeding** anjuran **WHO** dan **i-de-a-i**: kita menawarkan makanan dengan hangat, membaca sinyal kenyang si kecil, lalu **berhenti tenang saat ia selesai**. `[jeda 0.4s]`

### [s04 · 1:11–1:35] Jebakan Dua: Makan Sambil Distraksi *(52 kata)*
`[lugas, artikulasi rapi]`  
Jebakan kedua adalah **makan sambil distraksi**. Mulai dari **layar ponsel dan televisi**, tumpukan **mainan**, hingga disuapi sambil **jalan keliling komplek** atau **naik sepeda**. `[jeda 0.3s]` Sejak tahun **dua ribu lima belas**, **i-de-a-i** sudah mengingatkan agar makan tidak digabungkan dengan aktivitas hiburan lain, dan panduan terbaru meluaskan larangan itu ke **gawai yang menyala di meja**. `[jeda 0.4s]`

### [s05 · 1:35–1:56] Mode Makan Pasif (Mindless Eating) *(46 kata)*
`[tenang, menjelaskan mekanisme psikologis]`  
Saat fokus anak tersedot pada tayangan atau pemandangan luar, ia masuk ke mode **makan pasif atau mindless eating**. `[jeda 0.3s]` Mulutnya memang bisa terbuka otomatis hari ini, tetapi perhatiannya **terputus dari rasa, aroma, tekstur, dan sinyal kenyang** di perutnya sendiri. Lama-kelamaan, makan terasa berat jika tidak ditemani hiburan. `[jeda 0.4s]`

### [s06 · 1:56–2:21] Jebakan Tiga: Refleks Menebus Nasi dengan Susu *(54 kata)*
`[jernih menggambarkan mekanisme lambung mungil]`  
Jebakan ketiga sering paling sulit disadari: refleks langsung **menebus nasi dan lauk yang ditolak dengan sebotol susu**. `[jeda 0.3s]` Di **lambung batita yang masih mungil**, cairan susu cepat membuat perut terasa penuh atau **early satiety**. Akibatnya, sebelum jam makan berikutnya tiba **perut belum sempat lapar**, dan anak cepat belajar menolak nasi karena tahu susu akan menyusul. `[jeda 0.4s]`

### [s07 · 2:21–2:40] Validasi & Latihan di Halaman Bacaan *(42 kata)*
`[hangat, meringankan beban]`  
Jika salah satu atau ketiga refleks tadi sempat menjadi rutinitas di rumah, **tidak perlu menyalahkan diri sendiri**. `[jeda 0.3s]` Bunda dan Ayah dapat menguji pilihan respons lewat **simulasi suapan ketiga** dan **lembar pengamatan kebiasaan** di halaman bacaan tanpa harus mengubah semuanya mendadak hari ini. `[jeda 0.4s]`

### [s08 · 2:40–3:02] Penutup: Separuh Jalan Keluar Menuju Data & Modul Dua *(43 kata)*
`[melegakan, optimistis]`  
Menyadari **tiga jebakan pengasuhan** ini sebenarnya sudah membuka **separuh jalan keluar**, karena tombol perubahannya ada di cara kita merespons setiap hari. `[jeda 0.3s]` Di **Lesson satu titik tiga** kita membaca **data ilmiah GTM** secara jernih, sebelum membedah satu per satu **pemicu harian di Modul dua**. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s08`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Dark Navy `#1A2744` → `s04` Color-block Kidomido Red `#E5483F` → `s05` Color-block Deep Slate `#45557A` → `s06` Deep Navy `#0F1A30` → `s07` Off-white `#F6F7F4` → `s08` Color-block Deep Teal `#0E7C64`.

### Scene `s01` · Montase Tiga Kalimat Refleks Kasih Sayang
- **Timing & Durasi + Act/Beat:** `0:00–0:23` (`23s` · frame `0–690`) · **Act 1: Empati & 3 Refleks** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Mesh Glow: Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Star Yellow `#FCBF10` (`opacity 0.12`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"03"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas: micro-tag `MODUL 1 · 1.2` + `logo-mark.svg`. Tengah: `three-reflex-bubbles.svg`, 3 gelembung kalimat yang bertransformasi cepat menjadi 3 kartu jebakan (`01 Suap paksa`, `02 Distraksi`, `03 Tebus susu`). Bawah: slab pill empatik Teal + `illo-heart.svg`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Satu suap lagi ya"` (`0:00.8`) → Gelembung 1 + chip sendok pop-in tajam.
  - `Saat VO: "Sini nonton sebentar biar mangap"` (`0:03.2`) → Gelembung 2 + chip layar pop-in tajam.
  - `Saat VO: "Ya sudah, minum susu saja daripada perutnya kosong"` (`0:06.2`) → Gelembung 3 + chip botol polos pop-in tajam.
  - `Saat VO: "lahir dari rasa sayang dan cemas, tetapi diam-diam tiga refleks ini justru melatih si kecil semakin menolak makan"` (`0:14.2`) → `illo-heart.svg` menyala lembut; pill Teal `"Lahir dari rasa sayang, tapi jadi 3 jebakan"`.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:22.2–0:23.0`):** Kartu 1 meluncur membesar mengisi kanvas menjadi latar terang Off-white `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. 3× `sfx-wood-pop.wav`; `0:22.2` `sfx-soft-whoosh.wav`.

### Scene `s02` · Jebakan Satu: Suap Paksa & Tekanan Halus
- **Timing & Durasi + Act/Beat:** `0:23–0:47` (`24s` · frame `690–1.410`) · **Act 2: Jebakan #1 (Suap Paksa)** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Dual Wash: Coral tint `#FFE4E0` di kiri (`opacity 0.65`) & Teal tint `#D5F1E8` di kanan (`opacity 0.50`).
  3. Lapisan Kedalaman: Angka hantu `"#01"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak: slab pill miring `-2.5deg` Kidomido Red `"Jebakan 1 · Suap paksa & tekanan halus"`. Tengah: `pressure-vs-calm-scale.svg` (2 kartu perbandingan besar berdampingan, tanpa left-border stripe):
  - **Kiri (Coral tint):** `illo-bowl.svg` + gelembung `"5 suap lagi"` & chip `"Raut kecewa"` → indikator datar Coral `"Berat badan tidak terbukti naik"` (`Lumeng et al., 2018 · n = 222, asosiasi konkuren`).
  - **Kanan (Teal tint):** `illo-bowl.svg` hangat → indikator naik Teal `"Makan lebih nyaman & lebih banyak"` (`Galloway et al., 2006 · n = 27`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "suap paksa, termasuk tekanan halus seperti negosiasi lima suap lagi atau raut wajah kecewa"` (`0:24.8`) → Kartu kiri + 2 gelembung tekanan halus muncul.
  - `Saat VO: "menekan makan tidak menaikkan berat badan anak"` (`0:35.2`) → Indikator datar Coral terkunci bersama catatan mikro `Lumeng et al., 2018`.
  - `Saat VO: "saat tidak ditekan, anak justru makan lebih nyaman dan lebih banyak"` (`0:40.2`) → Kartu kanan terangkat terang bersama grafik naik Teal & `Galloway et al., 2006`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Lumeng et al. (2018, Appetite, n = 222) & Galloway et al. (2006, Appetite, n = 27)` (`Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `x: 0 → -14px`. **Transisi keluar (`0:46.2–0:47.0`):** Panah melingkar di pusat membesar menjadi orbit 4 kuadran `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:35.5` & `0:40.5` `sfx-wood-pop.wav`; `0:46.2` `sfx-soft-whoosh.wav`.

### Scene `s03` · Siklus Defensif Dua Arah vs Responsive Feeding
- **Timing & Durasi + Act/Beat:** `0:47–1:11` (`24s` · frame `1.410–2.130`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Halo Pusat: Teal `#12977A` (`opacity 0.20`).
  3. Tekstur: Dot-grid Slate `#45557A` (`opacity 0.22`).
- **Komposisi Layar (`1920×1080`):** `pressure-cycle-4quad.svg`: 4 kuadran simetris terhubung panah searah jarum jam (`1. Anak menolak` → `2. Orang tua cemas & mendesak` → `3. Suasana tegang & rasa senang turun` → `4. Penolakan makin kuat`), dengan kapsul pemutus besar Teal tepat di pusat: `"Putus siklus: Responsive feeding"` (`Tawarkan hangat · Baca sinyal kenyang · Berhenti tenang`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Anak menolak, orang tua makin cemas lalu mendesak, suasana berubah tegang, dan rasa senang anak terhadap makanan ikut jatuh"` (`0:50.2`–`0:58.5`) → Keempat kuadran dan panah Coral menyala searah jarum jam + tag bukti `Wang et al., 2022 · 14 kohort`.
  - `Saat VO: "responsive feeding anjuran WHO dan i-de-a-i"` (`1:00.5`) → Panah merah meredup; kapsul Teal pusat mengembang mantap (`back.out(1.4)`) + tag `WHO 2023 (26 RCT) & IDAI 2015`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Wang et al. (2022, 14 kohort, n = 15.348); WHO (2023) & Elorriaga et al. (2021, 26 RCT); IDAI (2015)` (`Poppins 400 · 22px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:10.2–1:11.0`):** Kapsul pusat meluncur ke kanan berubah menjadi bidang Kidomido Red `#E5483F` membuka `s04`.
- **Cue Musik & SFX:** BGM `0.18`. `1:00.8` `sfx-cycle-lock.wav`; `1:10.2` `sfx-soft-whoosh.wav`.

### Scene `s04` · Jebakan Dua: Makan Sambil Distraksi
- **Timing & Durasi + Act/Beat:** `1:11–1:35` (`24s` · frame `2.130–2.850`) · **Act 3: Jebakan #2 (Distraksi)** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Kidomido Red `#E5483F`.
  2. Tekstur: Garis diagonal putih (`opacity 0.07`, spacing `56px`).
  3. Lapisan Kedalaman: Angka hantu `"#02"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.08`).
- **Komposisi Layar (`1920×1080`):** Puncak: slab pill Navy `"Jebakan 2 · Makan sambil distraksi"`. Tengah: `distraction-cards-idai.svg`, 4 kartu putih berpalang diagonal Navy (`Layar TV`, `Mainan`, `Jalan keliling`, `Naik sepeda`, berlabel `IDAI 2015`) + 1 kartu perluasan berbingkai Star Yellow (`Layar ponsel & gawai`, berlabel `Perluasan RSA UGM 2025 & NASEM 2020`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "layar ponsel dan televisi, tumpukan mainan, hingga disuapi sambil jalan keliling komplek atau naik sepeda"` (`1:14.2`–`1:22.0`) → Kelima kartu distraksi pop-in dan terpalang diagonal sinkron per item.
  - `Saat VO: "Sejak tahun dua ribu lima belas, i-de-a-i sudah mengingatkan"` (`1:23.0`) → Pita putih bawah menegaskan kutipan prinsip IDAI (2015) + perluasan gawai.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015); perluasan layar gawai oleh RSA UGM (2025) & NASEM (2020)` (`Poppins 400 · 24px`, `#FFFFFF`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:34.2–1:35.0`):** Layar ponsel di kartu ke-5 melakukan **zoom-frame expand** masuk ke panggung Deep Slate `s05`.
- **Cue Musik & SFX:** BGM `0.19`. 5× `sfx-stamp-soft.wav`; `1:34.2` `sfx-soft-whoosh.wav`.

### Scene `s05` · Mode Makan Pasif (*Mindless Eating*)
- **Timing & Durasi + Act/Beat:** `1:35–1:56` (`21s` · frame `2.850–3.480`) · **Act 3** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Slate `#45557A`.
  2. Garis Sirkuit Halus: 4 jalur garis putus-putus horizontal yang terputus di tengah (`opacity 0.25`).
  3. Lapisan Kedalaman: Teks hantu `"PASIF"` (`Fredoka 700`, `290px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak: slab pill miring Star Yellow (teks Navy) `"Makan pasif (mindless eating)"`. Tengah: `mindless-disconnect.svg`, sisi kiri `illo-video.svg` memancarkan cahaya menyedot fokus; di kanan 4 node indra (`Rasa`, `Aroma`, `Tekstur`, `Sinyal kenyang`) terputus garisnya oleh ikon `eye-off` Coral. Bawah: pita Navy `"Makan lama-lama bergantung pada hiburan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "mode makan pasif atau mindless eating"` (`1:39.2`) → Pill kuning terkunci; cahaya layar menarik garis fokus ke kiri.
  - `Saat VO: "terputus dari rasa, aroma, tekstur, dan sinyal kenyang"` (`1:45.2`) → 4 jalur indra terputus satu per satu (`stagger 0.25s`).
  - `Saat VO: "makan terasa berat jika tidak ditemani hiburan"` (`1:51.5`) → Pita Navy bawah meluncur masuk mantap.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015); RSA UGM (2025); NASEM (2020)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `x: +12px → -12px`. **Transisi keluar (`1:55.2–1:56.0`):** Gelombang cairan krem-putih naik dari bawah menyapu layar menjadi panggung Deep Navy `s06`.
- **Cue Musik & SFX:** BGM `0.18`. `1:45.5` `sfx-signal-cut.wav`; `1:55.2` `sfx-liquid-pour.wav`.

### Scene `s06` · Jebakan Tiga: Refleks Menebus Nasi dengan Susu
- **Timing & Durasi + Act/Beat:** `1:56–2:21` (`25s` · frame `3.480–4.230`) · **Act 3: Jebakan #3 (Tebus Susu)** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Glow: Star Yellow `#FCBF10` (`opacity 0.14`, kiri di belakang wadah lambung) + Coral `#FF5757` (`opacity 0.15`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"#03"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 130..790`): `stomach-early-satiety.svg` (wadah lambung mungil terisi cairan krem-putih hingga 80%, menekan ruang makanan padat di puncak + badge Star Yellow `"Early satiety · Kenyang semu"`). Kanan (`x: 880..1800`): slab pill Coral `"Jebakan 3 · Tebus nasi dengan susu"` + 2 kartu domino mekanisme psikologis (`1. Lambung cepat penuh cairan sebelum jam makan`, `2. Anak belajar tolak nasi → susu menyusul`). *(Nol pembahasan zat besi/ADB dan nol batas mL usia; disimpan eksklusif untuk Lesson 2.3.)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "menebus nasi dan lauk yang ditolak dengan sebotol susu"` (`1:59.5`) → Pill #3 masuk; botol polos menuang cairan ke wadah lambung.
  - `Saat VO: "lambung batita yang masih mungil, cairan susu cepat membuat perut terasa penuh atau early satiety"` (`2:04.5`) → Level cairan naik ke `80%`, badge `"Early satiety"` & Domino 1 menyala.
  - `Saat VO: "perut belum sempat lapar, dan anak cepat belajar menolak nasi karena tahu susu akan menyusul"` (`2:12.5`) → Domino 2 menyala Coral; badge kecil di pojok kanan bawah `"Batas susu harian dibahas tuntas di Lesson 2.3"`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla et al. (2017) dalam NASEM (2020) & IDAI (2015)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`2:20.2–2:21.0`):** Wadah melingkar mengembang cerah (`radial bloom` `#F6F7F4`) membuka kanvas tenang `s07`.
- **Cue Musik & SFX:** BGM `0.18`. `2:04.0` `sfx-liquid-pour.wav`; `2:06.5` & `2:13.0` `sfx-wood-pop.wav`; `2:20.2` `sfx-soft-whoosh.wav`.

### Scene `s07` · Validasi & Latihan di Halaman Bacaan
- **Timing & Durasi + Act/Beat:** `2:21–2:40` (`19s` · frame `4.230–4.800`) · **Act 4: Validasi & Langkah Lanjut** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Bloom: Radial bloom lembut Teal `#D5F1E8` (`opacity 0.60`, tengah).
  3. Lapisan Kedalaman: Teks hantu `"BERTAHAP"` (`Fredoka 700`, `250px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 120px`): `illo-heart.svg` + headline `Fredoka 700 · 56px` Navy `"Tidak perlu menyalahkan diri sendiri"`. Bawah (`y: 340..840`): 2 kartu latihan sejajar (`760×410px`, `rx: 26px`, border keliling `2px`, tanpa left-border stripe):
  - **Kartu Kiri (Teal tint `#D5F1E8`):** `"Simulasi suapan ketiga"` *(uji pilihan respons tanpa tekanan)*.
  - **Kartu Kanan (Slate tint `#E8EBF2`):** `illo-journal.svg` mini + `"Lembar pengamatan kebiasaan"` *(amati dulu pelan tanpa ubah mendadak)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tidak perlu menyalahkan diri sendiri"` (`2:24.5`) → `illo-heart.svg` berdenyut lembut + headline muncul hangat.
  - `Saat VO: "simulasi suapan ketiga dan lembar pengamatan kebiasaan di halaman bacaan"` (`2:30.2`) → Kedua kartu latihan pop-in bergantian (`stagger 0.35s`).
- **Gerak Kamera & Transisi Morfik:** Drift halus `y: +8px → -8px`. **Transisi keluar (`2:39.2–2:40.0`):** Pita Deep Teal `#0E7C64` menyapu diagonal dari kanan membuka `s08`.
- **Cue Musik & SFX:** BGM `0.20`. `2:30.5` & `2:33.5` `sfx-wood-pop.wav`; `2:39.2` `sfx-soft-whoosh.wav`.

### Scene `s08` · Penutup: Separuh Jalan Keluar Menuju Data & Modul Dua
- **Timing & Durasi + Act/Beat:** `2:40–3:02` (`22s` · frame `4.800–5.460`) · **Act 4** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.45`, tengah) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan atas).
  3. Lapisan Kedalaman: Teks hantu `"1.3 →"` (`Fredoka 700 tabular-nums`, `300px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg` versi terang. Tengah atas (`y: 235..430`): headline hero putih `Fredoka 700 · 72px`: `"Menyadari 3 jebakan ="` / slab pill Star Yellow (teks Navy) `"Separuh jalan keluar."` Tengah bawah (`y: 515..830`): 2 kartu jembatan sejajar (`Lesson 1.3 · Data ilmiah GTM` & `Modul 2 · Pemicu harian di rumah`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "separuh jalan keluar, karena tombol perubahannya ada di cara kita merespons setiap hari"` (`2:43.5`) → Headline & pill kuning memantul masuk.
  - `Saat VO: "Lesson satu titik tiga kita membaca data ilmiah GTM secara jernih, sebelum membedah satu per satu pemicu harian di Modul dua"` (`2:50.5`) → Dua kartu jembatan pop-in berurutan; hold bersih `2.5s`.
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `2:58.0` BGM swell ke `0.38`, resolve chord & *fade out* di `3:00.5–3:02.0`. `2:43.8` & `2:51.0` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Menekan makan tidak terbukti menaikkan berat badan; saat tidak ditekan anak makan lebih nyaman & lebih banyak (`s02`) | 100% cocok (`01-02-tiga-jebakan-pengasuhan.mdx` & `M1-C03`) | **Lumeng et al. (2018)** (`n = 222`, asosiasi konkuren) & **Galloway et al. (2006)** (`n = 27`, eksperimen) |
| Siklus defensif dua arah menurunkan rasa senang makan; WHO & IDAI menganjurkan *responsive feeding* (`s03`) | 100% cocok (`M1-C03`) | **Wang et al. (2022)** (14 kohort, `n = 15.348`), **WHO (2023 Rec. 7)**, **Elorriaga et al. (2021)** (26 RCT), **IDAI (2015)** |
| IDAI (2015) melarang makan sambil bermain, TV, berjalan-jalan, naik sepeda; panduan terbaru meluaskan ke gawai; memicu *mindless eating* (`s04`–`s05`) | 100% cocok (`M1-C04`) | **IDAI (2015)**, **RSA UGM (2025)**, **NASEM (2020)** |
| Menebus nasi dengan susu memicu kenyang semu cairan (*early satiety*) di lambung mungil batita sebelum jam makan berikutnya (`s06`) | 100% cocok (`M1-C05`) | **Pérez-Escamilla et al. (2017)** dalam **NASEM (2020)** & **IDAI (2015)** |

### Daftar Larangan (Do Not Say / Do Not Show · Wajib Dipatuhi)
- **Dilarang** membahas mekanisme penyerapan zat besi / ADB atau aturan susu usia `< 12 bulan` vs `≥ 12 bulan` dan angka mL di `l-1-2` (hak eksklusif `l-2-3`).
- **Dilarang** menyebut pola `"tiga makan utama dua camilan dan air putih sela"` di `l-1-2` (milik `l-2-3` & `l-4-1`).
- **Dilarang** membacakan checklist audit 4 item satu per satu di VO.
- **Dilarang** menampilkan maskot, wajah/karakter manusia, emoji, merek komersial, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-2.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan glow Kidomido Red `#FF5757` tipis di kiri bawah dan Teal `#12977A` di kanan atas; angka hantu `"03"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Micro-tag pill Coral tint `#FFE4E0` (`Poppins 600 · 28px`, `#B82B2B`): `MODUL 1 · 1.2`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih, sentence case): `"3 jebakan"` / slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"pengasuhan"`
  - Sub-label (`Poppins 500 · 32px`, `#D5F1E8`): `"Suap paksa · Distraksi · Tebus susu"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Susunan 3 kartu ikon flat-vector miring bertingkat (sendok, layar gawai, botol polos) di atas pita Teal `"Putus siklus dengan tenang"`, nol wajah/maskot, nol emoji.

### Peta Saran `<Timestamp />` untuk Integrasi MDX (`01-02-tiga-jebakan-pengasuhan.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:00" label="3 kalimat refleks kasih sayang di meja makan" />` | Validasi empatik pembuka | `<Callout type="story">` pembuka |
| `<Timestamp t="0:23" label="Jebakan 1: Suap paksa & tekanan halus" />` | Bukti tekanan makan tidak naikkan BB | `## 1. Suap Paksa (Pressuring Feeding)` |
| `<Timestamp t="0:47" label="Siklus defensif dua arah vs responsive feeding" />` | Diagram 4 kuadran & pemutus siklus | `<Diagram>` siklus suap paksa |
| `<Timestamp t="1:11" label="Jebakan 2: Makan sambil distraksi & makan pasif" />` | Larangan IDAI 2015 & *mindless eating* | `## 2. Makan Sambil Bermain, Berkeliling, atau Menonton TV/Gawai` |
| `<Timestamp t="1:56" label="Jebakan 3: Refleks menebus nasi dengan susu" />` | Kenyang semu cairan (*early satiety*) | `## 3. Pemberian Susu Berlebih` |
