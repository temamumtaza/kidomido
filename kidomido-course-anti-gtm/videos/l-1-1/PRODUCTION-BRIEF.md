# Production Brief · Lesson 1.1: Apa itu GTM? Normal vs Bermasalah (`l-1-1`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset atau komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-1` · Modul 1, Lesson `1.1`: **Apa itu GTM? Normal vs Bermasalah** |
| **Sumber MDX & Evidence** | [01-01-apa-itu-gtm.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-01-apa-itu-gtm.mdx) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C01`, `M1-C02`) |
| **Target Durasi** | **3:22** (`202 detik` · `6.060 frame` pada 30 fps) |
| **Jumlah Kata VO** | **438 kata** (`videos/l-1-1/vo-script.txt`) · Ritme **~130,1 WPM** (hangat, mengalir natural seperti presenter) |
| **Jumlah Scene** | **8 scene** (`s01`–`s08`) dalam 3 Act |
| **Rumah Utama Konsep (`l-1-1`)** | Analogi demam (GTM = gejala perilaku), 5 perilaku tertulis artikel resmi IDAI (2015) dipisahkan tegas dari observasi mengemut (*pocketing*), penyebab tersering pola makan belum pas usia (**satu-satunya video dengan sudut "bukan penyakit langka"**), spektrum 3 zona (fluktuasi harian vs *food neophobia* puncak 2–5 tahun vs GTM bermasalah), dan **respons 60 detik pertama** (**satu-satunya video dengan instruksi literal jeda napas tenang**). |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / CSS 3D**. |
| **Arc Emosi** | **Kontras Mendadak di Meja Makan** (`s01`) → **Kejelasan Definisi Ilmiah (Analogi Demam & 5 Perilaku IDAI)** (`s02`–`s04`) → **Lega Memahami *Food Neophobia* & Spektrum 3 Zona** (`s05`–`s06`) → **Berdaya pada Jeda 60 Detik Pertama & Arah ke Lesson 1.2** (`s07`–`s08`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & Zona Wajar** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Masalah & Penolakan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Zona *Food Neophobia* & Sorotan** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Klasifikasi Ilmiah & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Zona 3 GTM Bermasalah** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido (`s01`, `s08`).
   - `illo-bowl.svg`: Motif mangkuk & sendok (`s01`, `s02`, `s07`).
   - `illo-sprout.svg`: Motif sayuran baru untuk perisai *food neophobia* (`s05`).
   - `illo-journal.svg`: Aksen panduan pengamatan 3 hari pada end card (`s08`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `fever-thermometer.svg`: Termometer klinis datar dengan skala merah-kuning (`s02`).
   - `analysis-funnel-dual.svg`: Corong pemilah dua cabang (*Inappropriate Feeding Practice* vs *Kenyamanan Fisik*) (`s04`).
   - `brain-shield-timeline.svg`: Perisai pelindung geometris + garis waktu usia `18–24 bln → 2–5 thn → 2–6 thn` (`s05`).
   - `spectrum-ruler-3zone.svg`: Bilah spektrum 3 zona proporsional (Teal / Star Yellow / Alert Crimson) (`s06`).
   - `stopwatch-60s.svg`: Stopwatch datar `00:60` dengan busur progres & cincin napas tenang (`s07`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `thermometer`, `help-circle`, `clock`, `layers`, `alert-circle`, `shield-check`, `timer`, `info`, `book-open`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* | Dieja lembut, bukan *"getem"* |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai di VO agar tidak dibaca *"idai"* |
| **pocketing** | *"po-ke-ting"* | Diucapkan santai setelah *"mengemut atau"* |
| **food neophobia** | *"fud ne-o-fo-bi-a"* | Pelafalan ilmiah jernih & ramah |
| **familier** | *"fa-mi-li-er"* | Baku KBBI |
| **Lesson satu titik dua** | Dieja utuh Bahasa Indonesia | 100% TTS-safe |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting ilmiah yang hangat, santai, jernih, dan empatik, mengajak orang tua melihat GTM secara tenang dan masuk akal.
- **Sapaan Wajib:** **"Bunda dan Ayah"** / **"orang tua"** dan **"si kecil"**.
- **Tempo Target:** **~130 WPM**, mengalir santai dengan jeda mikro `0.3–0.5s` saat menyebut 5 perilaku IDAI (`s03`), berpindah 3 zona spektrum (`s06`), dan jeda napas tenang pada `s07`.
- **Dinamika Emosi:**
  - `s01`: Hidup, relatable, langsung masuk ke kontras minggu lalu lahap vs hari ini mingkem.
  - `s02`–`s04`: Jernih dan melegakan saat menjelaskan analogi demam, 5 perilaku IDAI + mengemut, dan penyebab tersering bukan penyakit langka.
  - `s05`–`s06`: Penuh rasa ingin tahu hangat pada *food neophobia* sebagai sistem keamanan otak, lalu terstruktur tegas pada 3 zona spektrum.
  - `s07`–`s08`: Tenang dan membumi saat memandu jeda napas 60 detik pertama, lalu mengajak santai menuju halaman bacaan dan Lesson 1.2.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)
- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-1-1/vo-script.txt` (pecah tepat **8 paragraf = `s01`–`s08`**, 100% plain text bebas markdown, angka mentah, dan emoji)
- **Output Wajib per Scene:** `public/videos/l-1-1/assets/audio/vo-s01.mp3`..`vo-s08.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s08.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 8 scene + ukur durasi aktual via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** → **(3) Bangun komposisi HTML/GSAP** sinkron tiap kata.
- **Catatan Intonasi & Pelafalan:** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, jernih, dan santai. Tempo nyaman sekitar 130 kata per menit. Eja GTM (ge-te-em) dan i-de-a-i secara lembut; lafalkan food neophobia (fud ne-o-fo-bi-a), pocketing (po-ke-ting), dan familier secara natural. Pelankan napas sedikit di scene tujuh saat memandu jeda enam puluh detik pertama."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Curious Calm Acoustic Explainer*, **96–100 BPM**, tangga nada mayor cerah lembut (C mayor).
- **Instrumen:** Pizzicato string/plucked acoustic guitar halus, felt piano hangat, marimba kayu lembut, dan *soft shaker* ringan mulai `s03`.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Act (`1:32`, `2:30`) & Outro (`3:18–3:22`):** Naik lembut ke **`-10 dB`** (`data-volume="0.34"` s.d. `"0.40"`).

### Palet SFX Mikro Halus
- `sfx-spoon-hover.wav`: Sentuhan sendok halus saat berhenti di udara (`s01`, `-20 dB`).
- `sfx-soft-whoosh.wav`: Transisi iris, split, dan ribbon (`-18 dB`).
- `sfx-wood-pop.wav`: Ketukan kayu hangat saat 5 stempel IDAI & 3 kartu zona muncul (`-18 dB`).
- `sfx-pencil-strike.wav`: Goresan coret lembut saat membatalkan label stigma & paksaan (`-16 dB`).
- `sfx-shield-chime.wav`: Harmoni marimba lembut saat perisai *food neophobia* aktif (`s05`, `-17 dB`).
- `sfx-tick-60s.wav`: 4 klik stopwatch mekanik halus (`s07`, `-22 dB`).
- `sfx-breath-chime.wav`: Denting kaca lembut mengiringi tarikan napas tenang (`s07`, `-18 dB`).

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**438 kata, 8 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/vo-script.txt).

### [s01 · 0:00–0:20] Pembuka: Minggu Lalu Lahap, Hari Ini Mingkem *(43 kata)*
`[hidup, akrab, empatik]`  
Minggu lalu **nasi dan lauk** si kecil habis lahap, hari ini baru lihat sendok langsung **mingkem** dan **memalingkan kepala**. `[jeda 0.3s]` Reaksi mendadak seperti ini sering bikin orang tua bingung. Sebelum buru-buru menempelkan label susah makan, mari kita samakan dulu **arti GTM** dan **batas wajarnya**. `[jeda 0.4s]`

### [s02 · 0:20–0:41] Analogi Demam: GTM Itu Gejala Perilaku *(45 kata)*
`[jernih, menenangkan]`  
Menurut **Ikatan Dokter Anak Indonesia**, GTM atau Gerakan Tutup Mulut adalah **gejala perilaku penolakan makan**, **bukan nama penyakit tunggal** dan **bukan vonis sifat anak yang nakal**. `[jeda 0.3s]` Bayangkan seperti **demam**. Saat anak demam, kita tidak berhenti pada label demamnya, tetapi langsung **mencari tahu pemicu** di baliknya. `[jeda 0.4s]`

### [s03 · 0:41–1:08] Lima Perilaku Tertulis IDAI 2015 + Observasi Mengemut *(60 kata)*
`[terstruktur, ritmis, beri jeda mikro antar-butir]`  
Dalam artikel resmi **i-de-a-i tahun dua ribu lima belas**, ada **lima perilaku GTM tertulis** pada batita: **menutup mulut rapat**, **memalingkan kepala**, **menyemburkan makanan**, **melepehkan makanan**, dan **menangis**. `[jeda 0.4s]` `[nada teliti memisahkan]` Di luar lima perilaku itu, kita juga sering melihat kebiasaan **mengemut atau pocketing**, yaitu menahan makanan lama di mulut tanpa dikunyah, biasanya karena **keterampilan otot mulut**, **tekstur kurang pas**, **bosan**, atau **sudah kenyang**. `[jeda 0.4s]`

### [s04 · 1:08–1:32] Penyebab Tersering IDAI: Bukan Penyakit Langka *(53 kata)*
`[melegakan, hangat]`  
Temuan penelitian **i-de-a-i** memberi kelegaan besar: penyebab GTM **tersering** pada batita umumnya **pola pemberian makan yang belum pas dengan usia**, **bukan penyakit langka**. Contohnya **jadwal yang acak**, **tekstur terlambat naik**, atau **suasana meja makan yang tegang**. `[jeda 0.4s]` `[seimbang]` Meski begitu, **kenyamanan fisik** tetap perlu kita perhatikan, seperti **tumbuh gigi**, **sariawan**, **sembelit**, atau **kurang zat besi**. `[jeda 0.4s]`

### [s05 · 1:32–2:01] Food Neophobia: Sistem Keamanan Bawaan Otak *(63 kata)*
`[penuh rasa ingin tahu, menghangatkan]`  
Di samping itu, tidak semua penolakan makan berarti masalah. Ada fase tumbuh kembang alami bernama **food neophobia**, yaitu sikap hati-hati terhadap makanan, warna, atau potongan yang terasa asing. `[jeda 0.3s]` Banyak riset melihatnya sebagai **sistem keamanan bawaan otak** agar anak tidak asal memasukkan sembarang benda ke mulut. Fase ini mulai menguat pada usia **delapan belas sampai dua puluh empat bulan** saat langkah kakinya makin lancar. `[jeda 0.4s]`

### [s06 · 2:01–2:30] Spektrum Tiga Zona Penolakan Makan *(64 kata)*
`[jelas, terstruktur, tegas lembut]`  
Pola penolakan makan terbagi dalam **tiga zona spektrum**. Pertama, **fluktuasi selera harian** saat anak sedang lelah, yang wajar satu sampai dua hari. `[jeda 0.3s]` Kedua, **food neophobia normal** dengan **puncak di usia dua sampai lima tahun**: yang ditolak cuma makanan baru, sementara **menu familier tetap mau**. `[jeda 0.3s]` Ketiga, **GTM bermasalah yang menetap**, ketika menu **baru dan lama sama-sama ditolak** sampai variasi gizi menyempit atau berat badan melambat. `[jeda 0.4s]`

### [s07 · 2:30–2:59] Respons Enam Puluh Detik Pertama: Jeda Napas Tenang *(63 kata)*
`[sigap namun lembut, melambat halus saat jeda napas]`  
Fase yang tadinya normal bisa berubah panjang kalau respons kita di **enam puluh detik pertama** keliru, misalnya **memaksa sendok masuk** atau langsung kapok dan **berhenti menyajikan sayur** itu selamanya. `[jeda 0.4s]` Saat kepala si kecil berpaling, lakukan **jeda enam puluh detik**: **tarik napas pelan**, **jaga ekspresi tetap netral**, biarkan makanan baru hadir di piring, lalu **tawarkan lagi di lain hari tanpa memaksa** sesuai pesan **i-de-a-i**. `[jeda 0.4s]`

### [s08 · 2:59–3:22] Arah Latihan di Halaman Bacaan & Jembatan ke Lesson 1.2 *(47 kata)*
`[hangat, memotivasi ke langkah berikutnya]`  
Untuk membantu memetakan pola di rumah, halaman bacaan di bawah sudah menyiapkan **panduan pengamatan tiga hari** dan **simulasi skenario brokoli** yang bisa langsung dicoba. `[jeda 0.3s]` Setelah memahami arti sinyal penolakan ini, di **Lesson satu titik dua** kita membedah **tiga refleks pengasuhan** yang diam-diam sering membuat GTM makin panjang. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s08`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Dark Navy `#1A2744` → `s04` Color-block Deep Slate `#45557A` → `s05` Off-white `#F6F7F4` → `s06` Deep Navy `#0F1A30` → `s07` Color-block Deep Teal `#0E7C64` → `s08` Navy `#1A2744`.

### Scene `s01` · Pembuka: Minggu Lalu Lahap, Hari Ini Mingkem
- **Timing & Durasi + Act/Beat:** `0:00–0:20` (`20s` · frame `0–600`) · **Act 1: Definisi GTM** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Dual Mesh Glow: Teal `#12977A` (`opacity 0.20`, kiri bawah) + Coral `#FF5757` (`opacity 0.16`, kanan atas).
  3. Lapisan Kedalaman: Teks hantu `"01.1 · GTM"` (`Fredoka 700 tabular-nums`, `260px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Kiri atas: micro-tag `MODUL 1 · 1.1`; kanan atas: `logo-mark.svg`. Pusat (`x: 960, y: 400`): `illo-bowl.svg` dengan sendok datar mengerem mendadak di udara. Bawah (`y: 660..895`): 2 slab pill judul.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "nasi dan lauk si kecil habis lahap"` (`0:01.0`) → Mangkuk `illo-bowl.svg` terbit penuh bersama chip `"Minggu lalu · Lahap"`.
  - `Saat VO: "hari ini baru lihat sendok langsung mingkem dan memalingkan kepala"` (`0:04.5`) → Sendok mengerem seketika di udara; chip berganti Coral `"Hari ini · Langsung mingkem"`.
  - `Saat VO: "samakan dulu arti GTM dan batas wajarnya"` (`0:15.2`) → Slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"Apa itu GTM?"` + pill miring `+2deg` Teal `#12977A` `"Normal vs bermasalah"`.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:19.2–0:20.0`):** Kepala sendok membesar melingkar (`scale: 1 → 22`, fill `#F6F7F4`) menjadi **iris wipe** terang membuka `s02`.
- **Cue Musik & SFX:** `0:00` BGM intro `0.34` → duck `0.18` di `0:00.6`. `0:04.8` `sfx-spoon-hover.wav`; `0:15.2` `sfx-wood-pop.wav`; `0:19.2` `sfx-soft-whoosh.wav`.

### Scene `s02` · Analogi Demam: GTM Itu Gejala Perilaku
- **Timing & Durasi + Act/Beat:** `0:20–0:41` (`21s` · frame `600–1.230`) · **Act 1** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Tekstur: Dot-grid halus Slate `#E8EBF2` (`spacing 36px`).
  3. Lapisan Kedalaman: Teks hantu `"GEJALA"` (`Fredoka 700`, `290px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak: slab pill miring Teal `"GTM adalah gejala perilaku, bukan penyakit"` + stempel Coral kecil `"Anak nakal"` yang dicoret. Tengah: persamaan visual `Termometer Demam ≈ Mangkuk + Tanda Tanya` dengan simbol `≈` besar di pusat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "gejala perilaku penolakan makan, bukan nama penyakit tunggal"` (`0:23.0`) → Slab pill Teal masuk di puncak.
  - `Saat VO: "bukan vonis sifat anak yang nakal"` (`0:27.0`) → Stempel Coral `"Vonis anak nakal"` muncul lalu dicoret garis Teal.
  - `Saat VO: "Bayangkan seperti demam"` (`0:30.2`) → Kartu `fever-thermometer.svg` kiri, simbol `≈` tengah, dan kartu `illo-bowl.svg` kanan pop-in berurutan.
  - `Saat VO: "langsung mencari tahu pemicu di baliknya"` (`0:36.2`) → Pita bawah Slate tint `"Berhenti di label → Cari tahu pemicunya"`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (Hanindita dkk., 2015), merujuk konsensus UKK NPM IDAI (2014)` (`Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`0:40.2–0:41.0`):** Simbol `≈` memanjang vertikal menjadi pembelah tirai membuka panggung Navy `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:27.2` `sfx-pencil-strike.wav`; `0:30.4` `sfx-wood-pop.wav`; `0:40.2` `sfx-soft-whoosh.wav`.

### Scene `s03` · Lima Perilaku Tertulis IDAI 2015 + Observasi Mengemut
- **Timing & Durasi + Act/Beat:** `0:41–1:08` (`27s` · frame `1.230–2.040`) · **Act 1** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Glow: Coral `#FF5757` (`opacity 0.16`, di belakang grup 5 perilaku) + Slate `#45557A` di panel bawah.
  3. Lapisan Kedalaman: Angka hantu `"05 + 1"` (`Fredoka 700 tabular-nums`, `300px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Zona atas (`y: 100..615`): label `"5 perilaku tertulis di artikel IDAI 2015"` + 5 stempel kartu putih dalam grid 3 atas + 2 bawah (badge nomor Coral `01`–`05`: `Menutup mulut rapat`, `Memalingkan kepala`, `Menyemburkan makanan`, `Melepehkan makanan`, `Menangis`). Garis putus-putus horizontal (`y: 660px`). Zona bawah (`y: 700..935`): panel terpisah Slate tint `#E8EBF2` khusus `"Di luar 5 butir teks IDAI · Mengemut (pocketing)"` + 4 chip penyebab (`Otot mulut`, `Tekstur`, `Bosan`, `Sudah kenyang`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "menutup mulut rapat, memalingkan kepala, menyemburkan makanan, melepehkan makanan, dan menangis"` (`0:45.0`–`0:52.5`) → Kelima stempel muncul sinkron tepat per frasa (`back.out(1.4)`).
  - `Saat VO: "Di luar lima perilaku itu, kita juga sering melihat kebiasaan mengemut atau pocketing"` (`0:54.5`) → Garis pemisah putus-putus tergambar kiri ke kanan, kartu bawah Slate tint terangkat menegaskan pemisahan sumber.
  - `Saat VO: "keterampilan otot mulut, tekstur kurang pas, bosan, atau sudah kenyang"` (`1:02.0`) → 4 mikro-chip penyebab menyala berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015) untuk 5 perilaku tertulis; mengemut (pocketing) dipisahkan sebagai observasi klinis harian` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `y: 0 → -12px`. **Transisi keluar (`1:07.2–1:08.0`):** Keenam kartu tersedot ke titik pusat bawah membentuk **corong analisis** `s04`.
- **Cue Musik & SFX:** BGM `0.18` (shaker masuk). 5 ketukan `sfx-wood-pop.wav`; `1:07.2` `sfx-soft-whoosh.wav`.

### Scene `s04` · Penyebab Tersering IDAI: Bukan Penyakit Langka
- **Timing & Durasi + Act/Beat:** `1:08–1:32` (`24s` · frame `2.040–2.760`) · **Act 1** · Beat 4.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Slate `#45557A`.
  2. Garis Cabang: Jalur putus-putus putih (`opacity 0.14`) memancar dari corong puncak ke dua kartu.
  3. Lapisan Kedalaman: Teks hantu `"AKAR"` (`Fredoka 700`, `320px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak: `analysis-funnel-dual.svg` (`1 gejala GTM → banyak pemicu`). Bawah: 2 kartu putih sejajar (56% kiri penyebab tersering, 40% kanan kenyamanan fisik).
- **Visual Hero:**
  - **Kartu Kiri:** Pill miring Star Yellow (teks Navy) `"Penyebab tersering · Bukan penyakit langka"` + judul `"Pola makan belum pas usia"` (*Inappropriate feeding practice · IDAI 2015*) + 3 chip Teal (`Jadwal acak`, `Tekstur telat naik`, `Suasana tegang`).
  - **Kartu Kanan:** Pill Coral tint `"Tetap perhatikan kondisi fisik"` + 4 chip Coral (`Tumbuh gigi`, `Sariawan`, `Sembelit`, `Kurang zat besi`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "pola pemberian makan yang belum pas dengan usia, bukan penyakit langka"` (`1:11.5`) → Aliran cahaya mengalir ke Kartu Kiri; pill Star Yellow terkunci.
  - `Saat VO: "jadwal yang acak, tekstur terlambat naik, atau suasana meja makan yang tegang"` (`1:17.2`) → 3 chip Teal menyala berurutan.
  - `Saat VO: "kenyamanan fisik tetap perlu kita perhatikan, seperti tumbuh gigi, sariawan, sembelit, atau kurang zat besi"` (`1:24.0`) → Aliran Coral menyalakan Kartu Kanan & 4 chip fisik.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Penelitian Multisenter IDAI (2015) & RSA UGM (dr. Fita Wirastuti, Sp.A, 2025)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:31.2–1:32.0`):** Siluet perisai daun Star Yellow di kanan atas melakukan **zoom-in cepat** membuka kanvas terang `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:31.2`. `1:17.2` & `1:24.2` `sfx-wood-pop.wav`; `1:31.2` `sfx-shield-chime.wav`.

### Scene `s05` · Food Neophobia: Sistem Keamanan Bawaan Otak
- **Timing & Durasi + Act/Beat:** `1:32–2:01` (`29s` · frame `2.760–3.630`) · **Act 2: Normal vs Bermasalah** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Halo Besar: Lingkaran radial lembut Star Yellow `#FFF2C7` (`radius 520px`, kiri tengah).
  3. Lapisan Kedalaman: Teks hantu `"NEOPHOBIA"` (`Fredoka 700`, `240px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..1020`): `brain-shield-timeline.svg` (perisai datar memayungi `illo-sprout.svg` di piring kecil) + slab pill Star Yellow `"Food neophobia"` + sub-label `"Sikap hati-hati alami pada makanan baru"`. Kanan (`x: 1080..1810`): 2 kartu bukti Slate tint (`142 artikel ilmiah · Del Campo 2024`, `19 studi global · Torres 2020`). Bawah (`y: 750..925`): garis waktu usia horizontal `18–24 bln (Mulai menguat) → 2–5 thn (Puncak) → 2–6 thn (Fase normal)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "fase tumbuh kembang alami bernama food neophobia"` (`1:36.5`) → Perisai + slab pill `"Food neophobia"` memantul masuk.
  - `Saat VO: "sistem keamanan bawaan otak agar anak tidak asal memasukkan sembarang benda ke mulut"` (`1:45.2`) → Aura perisai berdenyut lembut + Kartu `Del Campo et al., 2024` menyala.
  - `Saat VO: "usia delapan belas sampai dua puluh empat bulan saat langkah kakinya makin lancar"` (`1:53.2`) → Garis waktu bawah tergambar mengunci titik `18–24 bln` + Kartu `Torres et al., 2020`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Dovey et al. (2008); Lafraire et al. (2016); Torres et al. (2020, 19 studi); Del Campo et al. (2024, 142 artikel); RSA UGM (2025)` (`Poppins 400 · 22px`, `#45557A`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift `x: 0 → -12px`. **Transisi keluar (`2:00.2–2:01.0`):** Garis waktu bawah naik ke puncak layar lalu membelah menjadi **bilah spektrum 3 warna** di atas panggung Navy gelap `s06`.
- **Cue Musik & SFX:** BGM `0.19`. `1:36.8` `sfx-shield-chime.wav`; `1:45.5` & `1:53.5` `sfx-wood-pop.wav`; `2:00.2` `sfx-soft-whoosh.wav`.

### Scene `s06` · Spektrum Tiga Zona Penolakan Makan
- **Timing & Durasi + Act/Beat:** `2:01–2:30` (`29s` · frame `3.630–4.500`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Grid Teknis: Dot-grid Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Teks hantu `"3 ZONA"` (`Fredoka 700 tabular-nums`, `260px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 112..168`): `spectrum-ruler-3zone.svg` 3 segmen bercahaya (Teal | Star Yellow | Alert Crimson). Tengah (`y: 215..885`): 3 kartu vertikal sejajar (`540×640px`, `rx: 28px`, tanpa left-border stripe):
  - **Kartu 1 (Teal · `ZONA 1 · WAJAR`):** `"Fluktuasi selera harian"` (`1–2 hari saat lelah · Menu familier masuk · Anak aktif`).
  - **Kartu 2 (Star Yellow · `ZONA 2 · NORMAL`):** `"Food neophobia normal"` (`Puncak usia 2–5 tahun · Tolak menu baru (×) · Menu familier tetap mau (✓)`).
  - **Kartu 3 (Alert Crimson · `ZONA 3 · MENETAP`):** `"GTM bermasalah"` (`Menu baru (×) & lama (×) ditolak · Variasi gizi menyempit · Berat badan melambat`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "fluktuasi selera harian saat anak sedang lelah, yang wajar satu sampai dua hari"` (`2:04.8`) → Sorotan *scrubber* menyalakan Kartu 1 Teal.
  - `Saat VO: "food neophobia normal dengan puncak di usia dua sampai lima tahun: yang ditolak cuma makanan baru, sementara menu familier tetap mau"` (`2:11.0`) → Sorotan berpindah ke Kartu 2 Yellow; badge kontras `Menu baru (×) · Familier (✓)` menyala tajam.
  - `Saat VO: "GTM bermasalah yang menetap, ketika menu baru dan lama sama-sama ditolak sampai variasi gizi menyempit atau berat badan melambat"` (`2:20.2`) → Sorotan mengunci Kartu 3 Crimson.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Dovey et al. (2008); Lafraire et al. (2016); Torres et al. (2020); RSA UGM (2025)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan mengikuti 3 zona (`x: +14px → -14px`). **Transisi keluar (`2:29.2–2:30.0`):** Kamera menukik ke ikon stopwatch `00:60` di perbatasan Zona 2 & Zona 3 yang membesar menjadi panggung Deep Teal `s07`.
- **Cue Musik & SFX:** BGM `0.18`. 3 ketukan `sfx-wood-pop.wav`; `2:29.2` `sfx-soft-whoosh.wav`.

### Scene `s07` · Respons Enam Puluh Detik Pertama: Jeda Napas Tenang
- **Timing & Durasi + Act/Beat:** `2:30–2:59` (`29s` · frame `4.500–5.370`) · **Act 3: Respons Pertama & Langkah Lanjut** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Lingkaran gelombang napas konsentris halus `#12977A` (`opacity 0.32`) di pusat.
  3. Lapisan Kedalaman: Angka hantu `"60 DETIK"` (`Fredoka 700 tabular-nums`, `260px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Poros tengah (`x: 960, y: 465`): `stopwatch-60s.svg` (`270×270px`) berangka `00:60` dengan cincin napas meluas-menyusut halus. Kiri (`x: 100..765`): 2 respons keliru yang dicoret (`Memaksa sendok masuk`, `Berhenti menyajikan sayur selamanya`). Kanan (`x: 1155..1820`): kartu putih bersih dengan 4 langkah tenang (`1. Tarik napas pelan`, `2. Jaga ekspresi netral`, `3. Biarkan hadir di piring`, `4. Tawarkan lagi tanpa memaksa`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "respons kita di enam puluh detik pertama keliru"` (`2:33.5`) → Stopwatch `00:60` berdenyut di poros tengah.
  - `Saat VO: "memaksa sendok masuk atau langsung kapok dan berhenti menyajikan sayur itu selamanya"` (`2:36.8`) → Dua kartu Coral kiri muncul lalu dicoret diagonal tegas.
  - `Saat VO: "jeda enam puluh detik: tarik napas pelan, jaga ekspresi tetap netral, biarkan makanan baru hadir di piring, lalu tawarkan lagi di lain hari tanpa memaksa"` (`2:44.0`) → Cincin napas mengembang tenang; 4 langkah di kartu kanan tercentang satu per satu sinkron per frasa + kutipan mikro `IDAI (2015)`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015), "tawarkan kembali makanan tanpa memaksa", & RSA UGM (2025)` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 38px`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`2:58.2–2:59.0`):** Kartu kanan melakukan **3D flip horizontal** (`rotateY: 0 → 180deg`) membuka panggung Navy `s08`.
- **Cue Musik & SFX:** BGM `0.18`. `2:33.5` `sfx-tick-60s.wav`; `2:38.0` `sfx-pencil-strike.wav`; `2:45.2` `sfx-breath-chime.wav`; `2:58.2` `sfx-soft-whoosh.wav`.

### Scene `s08` · Arah Latihan di Halaman Bacaan & Jembatan ke Lesson 1.2
- **Timing & Durasi + Act/Beat:** `2:59–3:22` (`23s` · frame `5.370–6.060`) · **Act 3** · Beat 2 (Penutup & Preview 1.2).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Navy `#1A2744`.
  2. Dual Bloom: Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1.2 →"` (`Fredoka 700 tabular-nums`, `300px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg` versi terang. Tengah (`y: 255..740`): 2 kartu sejajar (`770×440px`, `rx: 26px`, tanpa left-border stripe):
  - **Kartu Kiri (Fill `#0E7C64` · `Coba di halaman bacaan`):** `illo-journal.svg` mini + 2 chip putih (`Panduan pengamatan 3 hari`, `Simulasi skenario brokoli`) + kuis 1.1. *(Nol pembacaan butir checklist satu per satu, nol blok daftar tanda ke dokter).*
  - **Kartu Kanan (Fill `#0F1A30`, border `#FCBF10` · `Berikutnya · Lesson 1.2`):** Judul `"Tiga jebakan pengasuhan"` + 3 chip ikon mikro (`Suap paksa`, `Distraksi`, `Susu berlebih`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "panduan pengamatan tiga hari dan simulasi skenario brokoli yang bisa langsung dicoba"` (`3:02.5`) → Kartu Kiri pop-in bersama 2 chip latihan halaman bacaan.
  - `Saat VO: "Lesson satu titik dua kita membedah tiga refleks pengasuhan yang diam-diam sering membuat GTM makin panjang"` (`3:11.5`) → Kartu Kanan Lesson 1.2 menyala Star Yellow; 3 chip refleks memantul masuk berurutan; hold bersih `2.5s`.
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `3:18.0` BGM swell ke `0.38`, resolve chord & *fade out* di `3:20.5–3:22.0`. `3:02.8` & `3:11.8` `sfx-wood-pop.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| GTM = gejala perilaku penolakan makan, bukan penyakit tunggal (`s02`) | 100% cocok (`01-01-apa-itu-gtm.mdx` & `M1-C01`) | **IDAI (2015)**, Hanindita dkk. (`edukasi_klinis`) |
| 5 perilaku tertulis artikel IDAI (2015): menutup mulut rapat, memalingkan kepala, menyemburkan, melepehkan, menangis; mengemut (*pocketing*) dipisahkan tegas sebagai observasi luar daftar tertulis (`s03`) | 100% cocok (`M1-C01`) | **IDAI (2015)** + observasi klinis oromotor |
| Penyebab tersering GTM batita = pola pemberian makan belum pas usia, **bukan penyakit langka**; kenyamanan fisik (tumbuh gigi, sariawan, sembelit, kurang zat besi) tetap dicek (`s04`) | 100% cocok (`M1-C01`) | Penelitian multisenter **IDAI (2015)** & **RSA UGM (2025)** |
| *Food neophobia* = sistem keamanan bawaan otak, mulai menguat usia `18–24 bulan`, normal `2–6 tahun` dengan puncak `2–5 tahun` (`s05`–`s06`) | 100% cocok (`M1-C02`) | **Dovey et al. (2008)**, **Lafraire et al. (2016)**, **Torres et al. (2020)**, **Del Campo et al. (2024)**, **RSA UGM (2025)** |
| Spektrum 3 zona (fluktuasi harian vs *food neophobia* vs GTM bermasalah menetap) & respons 60 detik pertama (`s06`–`s07`) | 100% cocok (`01-01-apa-itu-gtm.mdx`) | **IDAI (2015)** & **RSA UGM (2025)** |

### Daftar Larangan (Do Not Say / Do Not Show · Wajib Dipatuhi)
- **Dilarang** memasukkan *"mengemut"* ke dalam daftar 5 perilaku tertulis IDAI (2015).
- **Dilarang** membacakan item checklist pengamatan 3 hari satu per satu di VO, atau menempatkan blok daftar panjang Red Flags / aturan 2 minggu di akhir video (hak eksklusif `l-5-1`).
- **Dilarang** menampilkan catatan peringatan medis terkait batas layanan dokter di VO maupun layar video.
- **Dilarang** menampilkan maskot, wajah/karakter manusia, emoji, merek komersial, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-1.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan radial glow Star Yellow `#FCBF10` di sisi kanan dan grid tipis Slate `#45557A`; angka hantu `"1.1"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Micro-tag pill Slate tint `#E8EBF2` (`Poppins 600 · 28px`, Navy): `MODUL 1 · 1.1`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih, sentence case): `"Apa itu GTM?"` / slab pill miring `-2.5deg` Teal `#12977A` `"Normal vs bermasalah"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Beda food neophobia & GTM menurut IDAI"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1800`):** Visual hero datar `spectrum-ruler-3zone.svg` 3 zona warna (`Teal · Yellow · Crimson`) dengan `illo-bowl.svg` dan perisai `illo-sprout.svg` di atasnya, nol wajah/maskot, nol emoji.

### Peta Saran `<Timestamp />` untuk Integrasi MDX (`01-01-apa-itu-gtm.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:20" label="GTM seperti demam: gejala perilaku, bukan penyakit" />` | Analogi demam & definisi IDAI | `## Definisi GTM Menurut IDAI` |
| `<Timestamp t="0:41" label="5 perilaku tertulis IDAI 2015 vs mengemut" />` | Daftar 5 perilaku & observasi *pocketing* | Daftar bernomor 1–5 |
| `<Timestamp t="1:08" label="Penyebab tersering menurut penelitian IDAI" />` | Pola makan belum pas usia vs fisik | `### Satu Gejala, Banyak Kemungkinan Penyebab` |
| `<Timestamp t="1:32" label="Food neophobia: sistem keamanan bawaan otak" />` | Mekanisme evolusioner 18–24 bln | `## Mengenal Food Neophobia sebagai Fase Perkembangan` |
| `<Timestamp t="2:01" label="Peta spektrum 3 zona penolakan makan" />` | Fluktuasi, neophobia, GTM bermasalah | `## Membedakan Adaptasi Normal, Food Neophobia, dan GTM Bermasalah` |
| `<Timestamp t="2:30" label="Jeda 60 detik pertama saat anak menolak" />` | Respons napas tenang & tawarkan ulang | `## Latihan Respons 60 Detik Pertama` |
