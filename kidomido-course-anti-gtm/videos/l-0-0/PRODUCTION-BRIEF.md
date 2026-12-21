# Production Brief · Lesson 0.0: Trailer & Cara Belajar (`l-0-0`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset atau komposisi mentah `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-0-0` · Modul 0, Lesson `0.0`: **Trailer & Cara Belajar** |
| **Sumber MDX** | [00-00-trailer-cara-belajar.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-00/00-00-trailer-cara-belajar.mdx) · `app/alat/AdaptiveToolsHub.tsx` · `WorksheetDownloadsCard.tsx` |
| **Target Durasi** | **2:51** (`171 detik` · `5.130 frame` pada 30 fps) |
| **Jumlah Kata VO** | **370 kata** (`videos/l-0-0/vo-script.txt`) · Ritme **~129,8 WPM** (hangat, mengalir natural seperti presenter) |
| **Jumlah Scene** | **8 scene** (`s01`–`s08`) dalam 3 Act |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO menyampaikan peta 5 modul, format jujur 21 unit (11 video inti + 10 panduan interaktif), ritme 15 menit sehari, 6 alat praktik harian + 4 lembar PDF cetak, dan persiapan 2 menit secara langsung tanpa melempar penonton membaca sendiri; sementara layar menghidupkan struktur kursus lewat grafis kinetik progresif yang **bold, lega, anti-slide PowerPoint, dan anti-website**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / CSS 3D**. |
| **Arc Emosi** | **Sambutan Hangat & Validasi Meja Makan** (`s01`) → **Kejelasan Peta 5 Modul** (`s02`–`s04`) → **Kejujuran Format 21 Unit, Ritme 15 Menit & Kotak Alat** (`s05`–`s06`) → **Persiapan 2 Menit & Langkah Pertama Tenang** (`s07`–`s08`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen `24–28px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & CTA Primer** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Tantangan Terkontrol** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Energi, Halo & Sorotan Positif** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Peta Modul & Struktur Unit** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Khusus Modul 5 Tanda Bahaya** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu, dan nol pita peringatan medis di layar.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark & tanda bintang Kidomido (`s01`, `s08`).
   - `illo-bowl.svg`: Motif dasar flat-vector mangkuk hangat & sendok (`s01`).
   - `illo-journal.svg`: Motif Food Journal 7 hari (`s03`, `s06`).
   - `illo-sprout.svg`: Motif pertumbuhan bertahap (`s03`).
   - `illo-star.svg`: Aksen bintang geometris datar untuk confetti & halo (`s08`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video, `stroke-linecap: round`, `stroke-linejoin: round`):**
   - `stigma-cancel-cards.svg`: Dua stempel miring `"Anak nakal"` & `"Gagal masak"` yang dicoret coretan diagonal Teal di samping mangkuk utuh (`s01`).
   - `five-module-rail.svg`: Rel progres 5 simpul proporsional (`01`–`05`) terhubung kurva halus dengan kaca pembesar orbit (`s02`), tangga tekstur 3 tingkat (`s03`), dan jalur kolaborasi stetoskop + kurva KIA (`s04`).
   - `unit-split-21.svg`: Komposisi dua kolom proporsional `21 Unit = 11 Video Inti + 10 Panduan Interaktif` dengan blok pemutar mini dan kartu bacaan lipat (`s05`).
   - `toolbox-6-and-4pdf.svg`: Dial waktu `15 menit / hari` di atas rak 6 chip alat praktik harian + 4 lembar PDF cetak A4 berikon unduh (`s06`).
   - `kia-prep-2min.svg`: Buku KIA datar + 3 kartu persiapan 2 menit (`Buku KIA`, `Pasangan / pengasuh`, `Pre-test 5 soal`) (`s07`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip bulat/squircle tint-100 `56×56px`):** `play`, `book-open`, `search`, `utensils`, `stethoscope`, `clock`, `calculator`, `calendar-clock`, `file-down`, `clipboard-list`, `users`, `check-circle-2`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* (dieja huruf per huruf, lembut) | Jangan dibaca *"getem"* |
| **Kidomido** | *"ki-do-mi-do"* (tekanan ringan di *"ki"* dan *"mi"*) | Hangat, ramah |
| **MPASI** | *"em-pe-a-si"* | Standar parenting Indonesia |
| **WHO** | *"we-ha-o"* | Ejaan Indonesia baku |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai di VO agar tidak dibaca *"idai"* |
| **PDF** | *"pe-de-ef"* | Ejaan Indonesia natural |
| **Buku KIA** | *"bu-ku ka-i-a"* | Kesehatan Ibu dan Anak |
| **Pre-test** | *"pri-tes"* | Nada ringan tanpa kesan ujian |
| **Angka** | Seluruh angka dieja penuh (*lima*, *dua puluh satu*, *sebelas*, *sepuluh*, *lima belas*, *enam*, *empat*, *dua*, *tiga*) | 100% TTS-safe |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting dewasa usia 28–35 tahun yang hangat, luwes, terpercaya, dan membumi, berbicara santai langsung kepada Bunda dan Ayah tanpa nada menggurui.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~130 WPM** (hangat, komunikatif, jeda napas mikro `0.3–0.5s` antarbagian).
- **Dinamika Emosi:**
  - `s01`: Sambutan tulus dan merangkul rasa lelah meja makan, mantap lembut saat mematahkan stigma anak nakal dan gagal memasak.
  - `s02`–`s04`: Terstruktur, mengalir rapi menyusuri lima modul hingga langkah kolaborasi bersama dokter spesialis anak.
  - `s05`–`s06`: Jujur, transparan, dan melegakan saat merinci 21 unit, ritme 15 menit, 6 alat praktik, dan 4 lembar PDF cetak.
  - `s07`–`s08`: Ringan dan mengundang tanpa tekanan menuju Pre-test dan Modul satu.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)
- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-0-0/vo-script.txt` (pecah tepat **8 paragraf = `s01`–`s08`**, 100% plain text bebas markdown, angka mentah, dan emoji)
- **Output Wajib per Scene:** `public/videos/l-0-0/assets/audio/vo-s01.mp3`..`vo-s08.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s08.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 8 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan:** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, luwes, dan bersahabat. Tempo nyaman sekitar 130 kata per menit dengan jeda halus di akhir kalimat. Eja akronim secara natural Indonesia: GTM (ge-te-em), MPASI (em-pe-a-si), WHO (we-ha-o), i-de-a-i mengalir lembut, PDF (pe-de-ef), KIA (ka-i-a), dan Pre-test (pri-tes)."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Warm Acoustic Minimalist / Gentle Parenting Explainer*, **92–96 BPM**, tangga nada mayor hangat (G mayor).
- **Instrumen:** Felt piano lembut, acoustic plucked guitar berjarak lapang, marimba kayu halus, bass akustik bulat tipis, dan *light brush shaker* mulai masuk di `s02`.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking konstan **`-16` s.d. `-18 dB`** di bawah puncak VO (`data-volume="0.18"` s.d. `"0.22"`).
  - **Intro (`0:00–0:01`), jeda antar-Act (`1:28`, `2:13`), & Outro (`2:47–2:51`):** Swell lembut ke **`-10 dB`** (`data-volume="0.34"` s.d. `"0.40"`), lalu *fade out* halus 1,5 detik terakhir.

### Palet SFX Mikro Halus (Non-Kartun, Organik)
- `sfx-ceramic-set.wav`: Sentuhan mangkuk keramik lembut saat `illo-bowl.svg` hadir (`s01`, `-20 dB`).
- `sfx-pencil-strike.wav`: Goresan pena lembut saat mencoret stempel stigma (`s01`, `-16 dB`).
- `sfx-wood-pop.wav`: Ketukan kayu marimba mikro saat simpul modul, kartu unit, dan 6 alat muncul (`-18 dB`).
- `sfx-soft-whoosh.wav`: Sapuan udara halus untuk transisi iris, whip-pan, dan wipe (`-18 dB`).
- `sfx-card-flip.wav`: Balik kartu kertas halus untuk transisi 3D flip (`-18 dB`).
- `sfx-check-bell.wav`: Denting dua tangga lembut saat 3 ceklis persiapan tercentang & penutup (`-16 dB`).

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**370 kata, 8 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-0-0/vo-script.txt).

### [s01 · 0:00–0:24] Sambutan Hangat & Realitas Meja Makan *(53 kata)*
`[hangat, ramah, empatik]`  
Selamat datang di **Kursus Anti-GTM Kidomido**. Kalau akhir-akhir ini **mangkuk makan** si kecil sering kembali utuh, mulutnya terkatup rapat, atau jam makan berubah jadi momen penuh air mata, wajar sekali bila Bunda dan Ayah merasa lelah. `[jeda 0.4s]` `[mantap lembut]` Pegang satu hal dulu: kondisi ini **bukan tanda si kecil nakal** maupun bukti orang tua **gagal memasak**. `[jeda 0.4s]`

### [s02 · 0:24–0:47] Peta Lima Modul: Modul Satu & Modul Dua *(51 kata)*
`[terstruktur, mengalir tenang]`  
Di kelas ini, kita melangkah pelan lewat **lima modul** yang saling menyambung. **Modul satu** membantu Bunda dan Ayah memahami pola penolakan makan yang masih wajar, **tiga jebakan pengasuhan** harian, serta membaca **data GTM** dengan jernih. `[jeda 0.3s]` Lanjut ke **Modul dua**, kita menelusuri **akar penyebabnya**, mulai dari kebiasaan di rumah hingga kondisi kesehatan. `[jeda 0.4s]`

### [s03 · 0:47–1:10] Peta Lima Modul: Modul Tiga & Modul Empat *(51 kata)*
`[cerah, ritmis]`  
Masuk ke **Modul tiga**, kita menata ulang fondasi **MPASI** mengacu pedoman **WHO** dan **i-de-a-i**, dari **kenaikan tekstur**, **kepadatan gizi**, sampai cara mengenalkan **alergen**. `[jeda 0.3s]` Setelah itu, **Modul empat** membawa kita langsung ke **praktik meja makan**: merapikan jadwal, membagi peran orang tua dan anak, mengisi **jurnal makan**, serta mengenalkan menu baru secara bertahap. `[jeda 0.4s]`

### [s04 · 1:10–1:28] Peta Lima Modul: Modul Lima & Kolaborasi Dokter *(39 kata)*
`[mantap, menenangkan]`  
Terakhir di **Modul lima**, kita belajar mengenali **tanda bahaya** pertumbuhan dan klinis, sekaligus menyiapkan **catatan rapi** untuk langkah **kolaborasi bersama dokter spesialis anak**. `[jeda 0.3s]` Dengan alur ini, Bunda dan Ayah tahu persis bagian mana yang bisa ditata sendiri di rumah. `[jeda 0.4s]`

### [s05 · 1:28–1:49] Format Jujur Dua Puluh Satu Unit Belajar *(45 kata)*
`[jernih, transparan, akrab]`  
Seluruh materi kelas tersusun dalam **dua puluh satu unit belajar** dengan **dua format** yang saling melengkapi. **Sebelas topik inti** hadir bersama **video ringkas** untuk membedah konsep kunci, sedangkan **sepuluh unit pendalaman** disusun sebagai **panduan interaktif** agar nyaman dibaca pelan dan dibuka kembali kapan pun dibutuhkan. `[jeda 0.4s]`

### [s06 · 1:49–2:13] Ritme Lima Belas Menit, Enam Alat Praktik & Empat PDF Cetak *(53 kata)*
`[ringan, praktis, memotivasi]`  
Supaya tetap ringan di sela mengurus si kecil, cukup luangkan sekitar **lima belas menit sehari** untuk satu unit. `[jeda 0.3s]` Di dalam kelas juga tersedia **enam alat praktik harian**, mulai dari jurnal makan sampai kalkulator batas susu dan penyusun jadwal, ditambah **empat lembar PDF cetak** yang bisa ditempel di kulkas atau dibawa saat kontrol rutin. `[jeda 0.4s]`

### [s07 · 2:13–2:34] Persiapan Singkat Dua Menit Sebelum Modul Satu *(45 kata)*
`[ramah, mengajak pelan]`  
Sebelum masuk ke **Modul satu**, ada persiapan singkat **dua menit** saja. Siapkan **Buku KIA** atau catatan berat dan tinggi badan si kecil **tiga bulan terakhir**, ajak **pasangan atau pengasuh** menyamakan satu langkah kecil, lalu coba isi **Pre-test lima soal** di bawah. Tenang, ini **bukan ujian**. `[jeda 0.4s]`

### [s08 · 2:34–2:51] Penutup: Kebiasaan Kecil dengan Hati Tenang *(33 kata)*
`[hangat, optimistis, tersenyum di akhir kalimat]`  
Pelan saja, Bunda dan Ayah. Mengubah pola makan si kecil itu kerja **kebiasaan kecil** yang diulang dengan **hati tenang**, **bukan sulap semalam**. `[jeda 0.3s]` Mari mulai langkah pertama hari ini bersama **Kidomido** menuju **Modul satu**. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s08`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan, ≥ 3 Lapis per Scene, 0 *Left-Border Stripe*, 0 *Fade-Slide* Generik):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Off-white `#F6F7F4` (split kanan Alert Crimson `#B82B2B`) → `s05` Deep Navy `#0F1A30` → `s06` Color-block Warm Yellow `#FFF2C7` → `s07` Off-white `#F6F7F4` → `s08` Luminous Teal `#12977A`.

### Scene `s01` · Sambutan Hangat & Realitas Meja Makan
- **Timing & Durasi + Act/Beat:** `0:00–0:24` (`24s` · frame `0–720`) · **Act 1: Sambutan & Empati Meja Makan** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Teal `#12977A` (`opacity 0.22`, kiri) + Star Yellow `#FCBF10` (`opacity 0.12`, kanan atas).
  3. Lapisan Kedalaman: Teks hantu `"ANTI-GTM"` (`Fredoka 700`, `250px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 96px`): micro-tag `MODUL 0 · 0.0` + `logo-mark.svg` versi terang. Split asimetris tengah (`y: 230..860`): kiri mangkuk `illo-bowl.svg` hangat dengan uap bergerak; kanan slab pill miring judul + 2 stempel stigma `stigma-cancel-cards.svg` yang dicoret garis diagonal Teal.
- **Visual Hero:** `illo-bowl.svg` (skala `320×320px`) berdiri di atas piring `#D5F1E8` dengan sendok diam; di sisi kanan muncul 2 stempel Coral tint `"Anak nakal"` & `"Gagal memasak"` yang dicoret tegas lalu digantikan pill Teal `"Selalu ada pemicu yang bisa ditelusuri"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Kursus Anti-GTM Kidomido"` (`0:01.2`) → Wordmark `logo-mark.svg` + slab pill miring `-2.5deg` Teal `#12977A` (`Fredoka 700 · 60px`, sentence case): `"Kursus Anti-GTM Kidomido"`.
  - `Saat VO: "mangkuk makan si kecil sering kembali utuh"` (`0:05.2`) → Mangkuk `illo-bowl.svg` terbit di kiri dengan aura hangat.
  - `Saat VO: "wajar sekali bila Bunda dan Ayah merasa lelah"` (`0:12.5`) → Teks `Fredoka 600 · 42px` putih: `"Wajar sekali merasa lelah."`
  - `Saat VO: "bukan tanda si kecil nakal maupun bukti orang tua gagal memasak"` (`0:17.2`) → Dua stempel `"Anak nakal"` dan `"Gagal memasak"` dicoret cepat oleh garis Teal (`stroke-dashoffset` `0.3s`), lalu muncul pill Teal `"Selalu ada penyebab yang bisa ditelusuri"`.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:23.2–0:24.0`):** Piring lingkaran mangkuk membesar cepat (`scale: 1 → 18`, fill `#F6F7F4`) menjadi **iris wipe** terang membuka `s02`.
- **Cue Musik & SFX:** `0:00` BGM intro `0.36` → duck `0.18` di `0:00.8`. `0:05.2` `sfx-ceramic-set.wav`; `0:17.8` & `0:20.0` `sfx-pencil-strike.wav`; `0:23.2` `sfx-soft-whoosh.wav`.

### Scene `s02` · Peta Lima Modul: Modul Satu & Modul Dua
- **Timing & Durasi + Act/Beat:** `0:24–0:47` (`23s` · frame `720–1.410`) · **Act 2: Peta 5 Modul** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Tekstur: Dot-grid Slate `#E8EBF2` (`spacing 36px`).
  3. Lapisan Kedalaman: Angka hantu `"01–02"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 96px`): `five-module-rail.svg` (5 simpul `01–02–03–04–05`, simpul `01` dan `02` aktif menyala). Tengah (`y: 230..860`): 2 kartu putih besar (`750×560px`, `rx: 28px`, tanpa left-border stripe) dihubungkan panah lengkung Teal.
- **Visual Hero:**
  - **Kartu Kiri (`Modul 1`):** Slab pill miring Slate `"Modul 1 · Pahami pola & data"` + 3 chip mikro (`Fase wajar`, `3 jebakan pengasuhan`, `Data GTM jujur`).
  - **Kartu Kanan (`Modul 2`):** Slab pill miring Teal `"Modul 2 · Telusuri akar penyebab"` + kaca pembesar vektor dengan 2 jalur orbit (`Kebiasaan harian di rumah`, `Kondisi kesehatan`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lima modul yang saling menyambung"` (`0:26.5`) → Kelima simpul rel puncak berdenyut urut `01–05`.
  - `Saat VO: "Modul satu membantu Bunda dan Ayah memahami pola penolakan makan yang masih wajar"` (`0:29.5`) → Kartu Modul 1 pop-in (`back.out(1.3)`), diikuti chip `"tiga jebakan pengasuhan"` dan `"data GTM"`.
  - `Saat VO: "Lanjut ke Modul dua, kita menelusuri akar penyebabnya"` (`0:39.2`) → Panah lengkung tergambar ke kanan, Kartu Modul 2 menyala penuh dengan orbit kebiasaan rumah & kondisi kesehatan.
- **Gerak Kamera & Transisi Morfik:** Pan mikro ke kanan `x: +14px → -14px`. **Transisi keluar (`0:46.2–0:47.0`):** Lensa kaca pembesar di Modul 2 melakukan **zoom-dive** cepat (`scale: 1 → 10`) menembus ke panggung Slate `s03`.
- **Cue Musik & SFX:** BGM `0.18` (*light brush shaker* masuk halus). `0:29.8` & `0:39.5` `sfx-wood-pop.wav`; `0:46.2` `sfx-soft-whoosh.wav`.

### Scene `s03` · Peta Lima Modul: Modul Tiga & Modul Empat
- **Timing & Durasi + Act/Beat:** `0:47–1:10` (`23s` · frame `1.410–2.100`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Slate `#45557A`.
  2. Pattern: Garis orbit tipis putih (`opacity 0.10`, `stroke-dasharray: 8 10`).
  3. Lapisan Kedalaman: Angka hantu `"03–04"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Rel 5 simpul di puncak (`03` dan `04` menyala Coral/Yellow). Tengah: 2 kartu putih besar (`750×560px`, `rx: 28px`, tanpa left-border stripe).
- **Visual Hero:**
  - **Kartu Kiri (`Modul 3`):** Slab pill Kidomido Red `"Modul 3 · Fondasi MPASI WHO & IDAI"` + tangga tekstur 3 tingkat menanjak (`Lumat`, `Cincang`, `Menu keluarga`) + 2 chip (`Kepadatan gizi`, `Pengenalan alergen`) + `illo-sprout.svg`.
  - **Kartu Kanan (`Modul 4`):** Slab pill Star Yellow (teks Navy) `"Modul 4 · Praktik langsung meja makan"` + `illo-journal.svg` + 4 lencana kapsul (`Jadwal makan`, `Bagi peran`, `Jurnal makan`, `Menu bertahap`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Modul tiga, kita menata ulang fondasi MPASI mengacu pedoman WHO dan i-de-a-i"` (`0:48.5`) → Kartu Modul 3 naik; 3 anak tangga tekstur tumbuh satu per satu saat menyebut `"kenaikan tekstur, kepadatan gizi, sampai cara mengenalkan alergen"`.
  - `Saat VO: "Modul empat membawa kita langsung ke praktik meja makan"` (`0:59.5`) → Kartu Modul 4 menyala; 4 kapsul praktik pop-in sinkron `"merapikan jadwal"`, `"membagi peran"`, `"mengisi jurnal makan"`, `"menu baru secara bertahap"`.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:09.2–1:10.0`):** Garis diagonal Alert Crimson menyapu dari kanan atas membuka split panggung `s04`.
- **Cue Musik & SFX:** BGM `0.18`. `0:49.0` & `1:00.0` `sfx-wood-pop.wav`; `1:09.2` `sfx-soft-whoosh.wav`.

### Scene `s04` · Peta Lima Modul: Modul Lima & Kolaborasi Dokter
- **Timing & Durasi + Act/Beat:** `1:10–1:28` (`18s` · frame `2.100–2.640`) · **Act 2** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar Split Diagonal: Sisi kiri Off-white `#F6F7F4` (zona tata di rumah) | Sisi kanan Alert Crimson Deep `#B82B2B` (zona tanda bahaya & kolaborasi dokter).
  2. Poros Pemisah Diagonal `-10deg` selebar `10px` warna Navy `#1A2744`.
  3. Lapisan Kedalaman: Teks hantu `"05"` (`Fredoka 700 tabular-nums`, `340px`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak poros: lencana miring Navy `MODUL 5`. Kiri (`x: 110..840`): kartu putih zona penataan mandiri di rumah (chip Teal `check-circle-2` + kurva KIA naik). Kanan (`x: 1080..1810`): stetoskop flat-vector putih + judul sentence case `"Tanda bahaya & kolaborasi dokter"` + 2 chip putih (`Pertumbuhan & klinis`, `Catatan rapi untuk Sp.A`). **Nol pita peringatan medis di bawah layar.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Modul lima, kita belajar mengenali tanda bahaya pertumbuhan dan klinis"` (`1:11.2`) → Lencana `MODUL 5` terkunci; sisi kanan stetoskop dan label `"Tanda bahaya pertumbuhan & klinis"` menyala tegas.
  - `Saat VO: "menyiapkan catatan rapi untuk langkah kolaborasi bersama dokter spesialis anak"` (`1:16.5`) → Kartu catatan rapi + ikon stetoskop berpasangan menyala hangat.
  - `Saat VO: "tahu persis bagian mana yang bisa ditata sendiri di rumah"` (`1:22.2`) → Sisi kiri Teal menyala cerah menonjolkan kejelasan batas mandiri di rumah.
- **Gerak Kamera & Transisi Morfik:** Drift minimal tenang `scale: 1.00 → 1.015`. **Transisi keluar (`1:27.2–1:28.0`):** Poros Navy tengah melebar penuh ke kiri-kanan menjadi panggung Deep Navy `s05`.
- **Cue Musik & SFX:** BGM `0.17` (shaker mereda sejenak di `s04` lalu kembali di `s05`). `1:11.5` & `1:22.5` `sfx-wood-pop.wav`; `1:27.2` `sfx-soft-whoosh.wav`.

### Scene `s05` · Format Jujur Dua Puluh Satu Unit Belajar
- **Timing & Durasi + Act/Beat:** `1:28–1:49` (`21s` · frame `2.640–3.270`) · **Act 3: Cara Belajar, Alat & Langkah Pertama** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Grid Teknis: Garis grid halus Teal `#12977A` (`opacity 0.12`, kotak `64×64px`).
  3. Lapisan Kedalaman: Angka hantu `"21 UNIT"` (`Fredoka 700 tabular-nums`, `280px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 100px`): slab pill miring Star Yellow (teks Navy) `"21 unit belajar dalam 2 format"`. Tengah (`y: 250..870`): `unit-split-21.svg`, dua kolom proporsional besar berdampingan (`760×560px`, `rx: 26px`, tanpa left-border stripe):
  - **Kiri (Border Teal `#12977A`, chip `play` `#D5F1E8`):** Angka besar `Fredoka 700 tabular-nums · 120px` Star Yellow: **`11`** + label `"Video ringkas untuk konsep kunci"` (2–5 menit per topik inti).
  - **Kanan (Border Slate `#5B6B8F`, chip `book-open` `#E8EBF2`):** Angka besar `Fredoka 700 tabular-nums · 120px` Teal terang: **`10`** + label `"Panduan interaktif untuk pendalaman"` (nyaman dibaca pelan & dibuka kembali).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "dua puluh satu unit belajar dengan dua format"` (`1:30.2`) → Header pill + angka `21` berdenyut lalu terbelah ke kiri dan kanan.
  - `Saat VO: "Sebelas topik inti hadir bersama video ringkas untuk membedah konsep kunci"` (`1:34.2`) → Kolom kiri menyala terang; counter count-up cepat `0 → 11`.
  - `Saat VO: "sepuluh unit pendalaman disusun sebagai panduan interaktif"` (`1:40.2`) → Kolom kanan menyala terang; counter count-up cepat `0 → 10` dengan animasi kartu bacaan terbuka.
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`1:48.2–1:49.0`):** Lencana kuning puncak membesar menjadi **radial bloom Warm Yellow `#FFF2C7`** membuka `s06`.
- **Cue Musik & SFX:** BGM `0.19`. `1:34.5` & `1:40.5` `sfx-wood-pop.wav`; `1:48.2` `sfx-soft-whoosh.wav`.

### Scene `s06` · Ritme Lima Belas Menit, Enam Alat Praktik & Empat PDF Cetak
- **Timing & Durasi + Act/Beat:** `1:49–2:13` (`24s` · frame `3.270–3.990`) · **Act 3** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Warm Yellow `#FFF2C7`.
  2. Pola Geometris: Dot-grid Star Yellow `#FCBF10` (`opacity 0.25`, spacing `40px`).
  3. Lapisan Kedalaman: Teks hantu `"15 MIN"` (`Fredoka 700 tabular-nums`, `280px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 92px`): kapsul timer Navy `"15 menit sehari · 1 unit santai"`. Tengah-bawah (`y: 230..910`): `toolbox-6-and-4pdf.svg` terbagi 2 panel putih bersih (`rx: 24px`, border keliling `2px`, tanpa left-border stripe):
  - **Panel Kiri (`920×630px` · `6 alat praktik harian`):** Grid 2×3 chip rapi: `Food Journal`, `Kalkulator batas susu`, `Kalkulator energi MPASI`, `Penyusun jadwal makan`, `Red Flag Checker`, `Food Chaining Builder`.
  - **Panel Kanan (`660×630px` · `4 lembar PDF cetak A4`):** 4 kartu mini bertumpuk dengan chip unduh Teal: `Food Journal 7 hari`, `Checklist Red Flags`, `Jadwal makan per usia`, `Rencana aksi 14 hari` + tag `"Tempel di kulkas atau bawa kontrol"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lima belas menit sehari untuk satu unit"` (`1:53.0`) → Kapsul timer puncak count-up `00 → 15 menit`.
  - `Saat VO: "enam alat praktik harian, mulai dari jurnal makan sampai kalkulator batas susu dan penyusun jadwal"` (`1:57.5`) → Panel kiri aktif; ke-6 chip alat pop-in cepat (`stagger 0.12s`).
  - `Saat VO: "empat lembar PDF cetak yang bisa ditempel di kulkas atau dibawa saat kontrol rutin"` (`2:05.5`) → Panel kanan aktif; 4 lembar PDF A4 meluncur masuk rapi.
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan `x: +14px → -14px`. **Transisi keluar (`2:12.2–2:13.0`):** Panel kanan melakukan **3D card flip** (`rotateY: 0 → 180deg`) membuka kanvas terang Off-white `s07`.
- **Cue Musik & SFX:** BGM `0.20`. `1:57.8` & `2:05.8` `sfx-wood-pop.wav`; `2:12.2` `sfx-card-flip.wav`.

### Scene `s07` · Persiapan Singkat Dua Menit Sebelum Modul Satu
- **Timing & Durasi + Act/Beat:** `2:13–2:34` (`21s` · frame `3.990–4.620`) · **Act 3** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Bloom: Radial bloom lembut Teal `#D5F1E8` (`opacity 0.65`, kanan atas & kiri bawah).
  3. Lapisan Kedalaman: Teks hantu `"2 MENIT"` (`Fredoka 700 tabular-nums`, `280px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 120..620`): `kia-prep-2min.svg` (Buku KIA datar dengan mini kurva pertumbuhan + micro-tag `PERSIAPAN 2 MENIT`). Kanan (`x: 700..1800`): 3 kartu ceklis putih (`1060×146px`, `rx: 22px`, tanpa left-border stripe) + slab pill penenang Star Yellow di bawah.
- **Visual Hero:**
  1. Chip `#D5F1E8` (`book-open`): **`Siapkan Buku KIA 3 bulan terakhir`** *(catatan berat & tinggi badan)*.
  2. Chip `#E8EBF2` (`users`): **`Ajak pasangan atau pengasuh menyamakan 1 langkah kecil`**.
  3. Chip `#FFF2C7` (`clipboard-list`): **`Coba isi Pre-test 5 soal di bawah`**.
  - Pill miring Star Yellow (teks Navy): **`Tenang, ini bukan ujian`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "persiapan singkat dua menit saja"` (`2:15.2`) → Buku KIA & micro-tag `PERSIAPAN 2 MENIT` terbit di kiri.
  - `Saat VO: "Buku KIA atau catatan berat dan tinggi badan si kecil tiga bulan terakhir"` (`2:17.8`) → Kartu 1 masuk + centang animasi Teal.
  - `Saat VO: "pasangan atau pengasuh menyamakan satu langkah kecil"` (`2:22.8`) → Kartu 2 masuk + centang animasi Teal.
  - `Saat VO: "Pre-test lima soal di bawah. Tenang, ini bukan ujian"` (`2:27.5`) → Kartu 3 masuk + centang Teal, disusul pill Star Yellow `"Tenang, ini bukan ujian"`.
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus `y: +10px → -8px`. **Transisi keluar (`2:33.2–2:34.0`):** Gelombang bidang **Luminous Teal `#12977A`** menyapu diagonal dari kiri bawah menutupi kanvas ke `s08`.
- **Cue Musik & SFX:** BGM `0.20`. `2:18.0`, `2:23.0`, `2:27.8` `sfx-check-bell.wav`; `2:33.2` `sfx-soft-whoosh.wav`.

### Scene `s08` · Penutup: Kebiasaan Kecil dengan Hati Tenang
- **Timing & Durasi + Act/Beat:** `2:34–2:51` (`17s` · frame `4.620–5.130`) · **Act 3** · Beat 4 (Finale & CTA).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Luminous Teal `#12977A`.
  2. Vignette Radial: Gradient tepi Deep Teal `#0E7C64` (`opacity 0.65`) sehingga pusat layar berkilau terang.
  3. Elemen Perayaan Datar: 12 confetti geometris flat-vector (lingkaran `#FCBF10`, kapsul `#D5F1E8`, bintang kecil `illo-star.svg` `#FFFFFF`, tanpa maskot/emoji) mengapung lambat.
- **Komposisi Layar (`1920×1080`):** Simetris vertikal lega di tengah. Atas (`y: 150px`): `logo-mark.svg` versi terang. Tengah (`y: 320..565px`): tipografi hero besar 2 baris + garis swoosh Star Yellow. Bawah (`y: 660..865px`): tombol pill Navy CTA.
- **Visual Hero:** Tipografi hero kinetik `Fredoka 700 · 96px` putih (sentence case): `"Kebiasaan kecil,"` / `"bukan sulap semalam."` dengan garis swoosh melengkung Star Yellow `#FCBF10` di bawah kata `"Kebiasaan kecil"`. Di bawahnya tombol pill besar Navy `#1A2744` bertuliskan `"Kerjakan Pre-test & mulai Modul 1"` + ikon `arrow-right`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "kerja kebiasaan kecil yang diulang dengan hati tenang, bukan sulap semalam"` (`2:36.8`) → Tipografi hero muncul per kata + garis swoosh Star Yellow tergambar cepat.
  - `Saat VO: "Mari mulai langkah pertama hari ini bersama Kidomido menuju Modul satu"` (`2:43.2`) → Tombol pill Navy memantul masuk + confetti berdenyut halus; hold bersih `2.5s`.
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `2:46.8` BGM swell hangat ke `0.38`, resolve chord & *fade out* lembut di `2:49.5–2:51.0`. `2:43.5` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Platform | Sumber Primer |
| :--- | :--- | :--- |
| Alur 5 Modul: Modul 1 (pola wajar, 3 jebakan, data), Modul 2 (akar kebiasaan rumah hingga kondisi kesehatan), Modul 3 (MPASI WHO & IDAI, tekstur, gizi, alergen), Modul 4 (praktik meja makan: jadwal, peran, jurnal, menu bertahap), Modul 5 (tanda bahaya pertumbuhan/klinis & kolaborasi Sp.A) (`s02`–`s04`) | 100% cocok (`00-00-trailer-cara-belajar.mdx`) | Kurikulum Anti-GTM Kidomido mengacu **WHO (2023)** & **IDAI (2015)** |
| Format jujur **21 unit belajar**: **11 topik inti bervideo ringkas** + **10 unit pendalaman Panduan Interaktif** (`s05`) | 100% cocok (`00-00-trailer-cara-belajar.mdx`) | Struktur kurikulum aktual Kidomido |
| Ritme **15 menit sehari** + **6 alat praktik harian** (Food Journal, Kalkulator batas susu, Kalkulator energi MPASI, Penyusun jadwal makan, Red Flag Checker, Food Chaining Builder) + **4 lembar PDF cetak** (`s06`) | 100% cocok (`AdaptiveToolsHub.tsx` & `WorksheetDownloadsCard.tsx`) | Inventaris fitur aktual platform Kidomido |
| Persiapan 2 menit: Buku KIA 3 bulan terakhir, samakan 1 langkah bersama pasangan/pengasuh, Pre-test 5 soal bukan ujian (`s07`) | 100% cocok (`00-00-trailer-cara-belajar.mdx`) | Ceklis orientasi Lesson `0.0` |

### Daftar Larangan (Do Not Say / Do Not Show · Wajib Dipatuhi)
- **Dilarang** menampilkan angka prevalensi global/lokal (`1 dari 5 anak`, `22%`, `62,7%`) di `l-0-0` karena rumah utama data prevalensi berada di Lesson `1.3`.
- **Dilarang** memasukkan kalimat peringatan medis terkait batas layanan dokter di VO maupun di teks layar video (cukup hadir di halaman bacaan MDX).
- **Dilarang** mengesankan seluruh 21 unit memiliki video; wajib jujur `11 video inti + 10 panduan interaktif`.
- **Dilarang** menampilkan maskot, wajah/karakter manusia, emoji, merek komersial, atau garis tepi kiri tebal (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Poster / Thumbnail (`public/videos/l-0-0.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan radial mesh glow Teal `#12977A` di kanan dan Star Yellow `#FCBF10` tipis di kiri atas; angka hantu `"0.0"` `opacity 0.06`.
- **Kiri (`x: 110..1080`):**
  - Micro-tag pill Teal tint `#D5F1E8` (teks `#0E7C64` `Poppins 600 · 28px`): `MODUL 0 · 0.0`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih, sentence case): `"Peta 5 modul"` / slab pill miring `-2.5deg` Teal `#12977A` `"Kursus Anti-GTM"`
  - Sub-label (`Poppins 500 · 32px`, `#D5F1E8`): `"11 video inti · 10 panduan · 6 alat praktik"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1140..1800`):** Visual hero `illo-bowl.svg` (`500×500px`) melayang di atas 5 simpul modul warna palet v1.1 (`Slate`, `Teal`, `Coral`, `Yellow`, `Crimson`), nol wajah/maskot, nol emoji.

### Peta Saran `<Timestamp />` untuk Integrasi MDX (`00-00-trailer-cara-belajar.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:00" label="Bukan anak nakal, bukan gagal memasak" />` | Validasi empatik meja makan | `<Callout type="story">` pembuka |
| `<Timestamp t="0:24" label="Peta 5 modul dari pola makan hingga kolaborasi dokter" />` | Alur Modul 1–5 | `## Alur 5 Modul di Kursus Ini` |
| `<Timestamp t="1:28" label="Format 21 unit: 11 video inti & 10 panduan interaktif" />` | Penjelasan jujur 2 format belajar | Paragraf pembuka `## Alur 5 Modul` |
| `<Timestamp t="1:49" label="Ritme 15 menit, 6 alat praktik & 4 lembar PDF cetak" />` | Cara mengikuti pelajaran & kotak alat | `## Cara Mengikuti Setiap Pelajaran` |
| `<Timestamp t="2:13" label="Persiapan 2 menit: Buku KIA & Pre-test 5 soal" />` | Ceklis persiapan sebelum Modul 1 | `## Persiapan Sebelum Masuk ke Modul 1` |
