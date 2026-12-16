# Production Brief — Lesson 0.0: Trailer & Cara Belajar (`l-0-0`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido — **DILARANG** mendaur ulang atau menayangkan aset/komposisi mentah `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-0-0` · Modul 0 — Lesson `0.0`: **Trailer & Cara Belajar** |
| **Sumber MDX & Evidence** | [00-00-trailer-cara-belajar.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-00/00-00-trailer-cara-belajar.mdx) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (untuk skala data jujur di `s03`) |
| **Target Durasi** | **3:03** (`183 detik` · `5.490 frame` pada 30 fps) |
| **Jumlah Kata VO** | **399 kata** (`videos/l-0-0/vo-script.txt`) · Ritme **~130,8 WPM** (hangat, mengalir natural seperti presenter) |
| **Jumlah Scene** | **9 scene** (`s01`–`s09`) dalam 3 Act |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO berperan sebagai pemandu cerita lisan yang hangat, luwes, dan tidak kaku membacakan laporan/jurnal; sementara layar visual menyajikan detail sumber & tahun lengkap, angka spesifik, catatan metodologis jujur, dan sub-diagram terstruktur secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) sehingga tetap **bold kinetik, lega, anti-slide PowerPoint, dan anti-website**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | **Sambutan Hangat Langsung & Validasi Empatik** (`s01–s02`) → **Normalisasi Jujur pada Data** (`s03`) → **Kejelasan Peta 5 Modul & Batas Medis Aman** (`s04–s06`) → **Ringan & Mudah Dimulai** (`s07–s08`) → **Harapan Tenang & Ajakan Aksi** (`s09`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & CTA Primer** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Masalah Terkontrol** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Energi, Halo & Sorotan Positif** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Data Ilmiah, Peta & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Khusus Red Flags & Rujukan Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark & tanda bintang Kidomido (dipakai pada `s01` dan `s09`, tanpa maskot).
   - `illo-bowl.svg` — Motif dasar flat-vector mangkuk hangat & sendok (`s01`, `s02`, `s03`).
   - `illo-journal.svg` — Motif dasar Food Journal 7 hari (`s05`, `s07`).
   - `illo-sprout.svg` — Motif pertumbuhan & nutrisi bertahap (`s05`).
   - `illo-star.svg` — Aksen bintang geometris datar untuk confetti & halo (`s09`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video, `stroke-linecap: round`, `stroke-linejoin: round`):**
   - `desk-clock-30m.svg` — Jam meja datar dengan dial arsir 30 menit (`s02`).
   - `five-bowls-ratio.svg` — Deretan 5 mangkuk proporsional rasio `1 : 5` + batang perbandingan lokal (`s03`).
   - `detective-lens-orbit.svg` — Kaca pembesar datar + 4 node orbit (medis, cerna, sensori, non-medis) (`s04`).
   - `mpasi-texture-ladder.svg` — Tangga infografik 3 tingkat (`6–8 bln`, `9–11 bln`, `12–23 bln`) (`s05`).
   - `flat-stethoscope-kia.svg` — Stetoskop flat-vector putih & mini grafik kurva KIA (`s06`).
   - `kia-booklet-check.svg` — Buku KIA datar + 3 kartu ceklis interaktif (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip bulat/squircle tint-100 `56×56px`):** `bar-chart-3`, `alert-triangle`, `search`, `utensils`, `book-open`, `play`, `check-square`, `clipboard-list`, `stethoscope`, `users`, `sparkles`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca — Putri) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* (dieja huruf per huruf, lembut) | Jangan dibaca *"getem"* |
| **Kidomido** | *"ki-do-mi-do"* (tekanan ringan di *"ki"* dan *"mi"*) | Hangat, ramah |
| **MPASI** | *"em-pe-a-si"* | Standar IDAI/parenting Indonesia |
| **WHO** | *"we-ha-o"* | Ejaan Indonesia baku |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai di VO agar tidak dibaca *"idai"* |
| **Buku KIA** | *"bu-ku ka-i-a"* | Kesehatan Ibu dan Anak |
| **picky eating** | *"pi-ki i-ting"* | Pelafalan Inggris ringan, natural |
| **Feeding Rules** | *"fi-ding ruls"* | Mengalir santai dalam kalimat |
| **Food Journal** | *"fud jur-nal"* | Jelas pada konsonan *"d"* lembut |
| **Red Flags** | *"red fleks"* | Sedikit tegas tapi tetap tenang |
| **Pre-test** | *"pri-tes"* | Nada ringan tanpa kesan ujian |
| **lesson** | *"le-sen"* | Natural Indonesia-Inggris |
| **Sp.A** *(di teks layar)* | Diucapkan utuh **"Dokter Spesialis Anak"** | Tidak disingkat di VO |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting dewasa usia 28–35 tahun yang hangat, luwes, terpercaya, dan membumi — berbicara natural seolah sedang memandu Bunda dan Ayah di depan layar visual interaktif (bukan membaca naskah laporan atau jurnal dengan kaku).
- **Sapaan Wajib:** **"Bunda dan Ayah"** / **"Halo Bunda, halo Ayah"** / **"Bunda, Ayah"** serta **"si kecil"**.
- **Tempo Target:** **~131 WPM** (santai, komunikatif, memberi jeda mikro agar penonton nyaman menikmati detail visual yang muncul bertahap di layar).
- **Dinamika Emosi:**
  - `s01`: Sambutan langsung yang ramah, cerah-kalem, tersenyum hangat tanpa bertele-tele.
  - `s02`: Empatik dan dekat di telinga (*intimate*), tegas lembut saat meluruskan bukan nakal dan bukan gagal masak.
  - `s03`: Menenangkan dan meyakinkan, bernada mengarahkan pandangan saat menyebut *"detailnya bisa Bunda dan Ayah lihat di layar"*.
  - `s04–s06`: Terstruktur, mengalir seperti memandu peta perjalanan interaktif; sedikit lebih mantap dan penuh tanggung jawab pada kalimat batas edukasi medis di `s06`.
  - `s07–s08`: Ringan, praktis, mendorong rasa *"oh, ternyata mudah diikuti"*.
  - `s09`: Hangat, optimistis, menutup dengan energi positif yang tulus.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-0-0/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-0-0/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, natural, luwes, dan terpercaya saat memandu orang tua di depan layar visual interaktif — hindari gaya membaca naskah laporan atau jurnal yang kaku. Tempo santai sekitar 131 kata per menit, intonasi hidup dan bersahabat, beri jeda napas halus di akhir setiap paragraf. Eja akronim secara natural Indonesia: GTM dibaca ge-te-em, MPASI dibaca em-pe-a-si, WHO dibaca we-ha-o, i-de-a-i mengalir lembut, KIA dibaca ka-i-a. Lafalkan istilah Inggris seperti picky eating, Feeding Rules, Food Journal, Red Flags, lesson, dan Pre-test dengan santai dan natural."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Warm Acoustic Minimalist / Gentle Parenting Explainer* — **92–96 BPM**, tangga nada mayor hangat (mis. F mayor atau G mayor).
- **Instrumen:** Felt piano lembut, acoustic plucked guitar / ukulele berjarak lapang, marimba/kalimba kayu halus sebagai aksen ritme, bass akustik bulat tipis, dan *light brush shaker* yang baru masuk halus di `s04` saat peta 5 modul dimulai. Hindari *brass* keras, EDM, atau ketukan sinematik dramatis.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking konstan **`-16` s.d. `-18 dB`** di bawah puncak VO (dalam HyperFrames: `data-volume="0.18"` s.d. `"0.22"`).
  - **Intro (`0:00–0:01`), jeda antar-Act (`0:53`, `2:05`), & Outro (`2:59–3:03`):** Swell lembut ke **`-9` s.d. `-11 dB`** (`data-volume="0.36"` s.d. `"0.42"`), lalu *fade out* halus di 1,5 detik terakhir.
  - **Khusus `s06` (Red Flags & Catatan Medis):** Turunkan ritme perkusi/kalimba sementara (tinggalkan pad felt piano hangat & bass tenang) agar pesan batas klinis terdengar serius namun tidak menakutkan.

### Palet SFX Mikro Halus (Non-Kartun, Organik)
- `sfx-breath-chime.wav` — Denting kaca/kalimba halus nada tunggal (pembuka & penutup).
- `sfx-ceramic-set.wav` — Sentuhan mangkuk keramik lembut saat mangkuk hadir (`-20 dB`).
- `sfx-soft-whoosh.wav` — Sapuan kertas/udara halus berfrekuensi rendah untuk transisi iris & whip-pan (`-18 dB`).
- `sfx-pencil-strike.wav` — Goresan pena lembut namun tegas saat mencoret stempel mitos (`-16 dB`).
- `sfx-wood-pop.wav` — Ketukan kayu *marimba pop* mikro saat pill/kartu/ceklis muncul (`-18 dB`).
- `sfx-lens-zoom.wav` — Sweep halus bernada naik saat zoom-dive menembus lensa (`-17 dB`).
- `sfx-card-flip.wav` — Balik kartu kertas halus untuk transisi 3D flip (`-18 dB`).
- `sfx-check-bell.wav` — Nada dua tangga naik lembut saat centang ceklis & finale (`-16 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-0-0/vo-script.txt). Kata **tebal** menandai pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:07] Pembuka Hangat — Sambutan Langsung & Mangkuk Hangat *(11 kata)*
`[hangat, ramah, langsung — beri ruang 0.8s musik pembuka]`  
Halo Bunda, halo Ayah. Selamat datang di **Kursus Anti-GTM** dari **Kidomido**. `[jeda 0.6s]`

### [s02 · 0:07–0:29] Validasi Meja Makan — Bukan Anak Nakal, Bukan Gagal Masak *(48 kata)*
`[empatik, lembut, mengalir seperti obrolan hangat]`  
Kalau akhir-akhir ini **mangkuk makan** si kecil sering kembali utuh, mulutnya terkatup rapat, atau jam makan berubah jadi momen penuh air mata, wajar banget kalau Bunda dan Ayah merasa lelah. `[jeda 0.4s]` `[penekanan lembut, meyakinkan]` Tapi pegang satu hal ya: ini **bukan** tanda si kecil **nakal**, dan **bukan** bukti orang tua **gagal masak**. `[jeda 0.5s]`

### [s03 · 0:29–0:54] Skala Nyata & Jujur — Kamu Tidak Sendirian *(55 kata)*
`[jernih, menenangkan, gaya presenter mengarahkan ke visual layar]`  
Masalah makan dialami banyak keluarga di berbagai negara. **Data global** menunjukkan sekitar **satu dari lima anak** hingga usia **tiga puluh bulan** mengalami **picky eating**, dan pada **studi lokal Indonesia** angkanya lebih tinggi lagi, detailnya bisa Bunda dan Ayah lihat di layar. `[jeda 0.4s]` Jadi, Bunda dan Ayah **tidak sendirian**. Yang kita butuhkan adalah **peta langkah yang jernih**. `[jeda 0.5s]`

### [s04 · 0:54–1:18] Peta Perjalanan (Bagian 1) — Modul 1 & Modul 2 *(53 kata)*
`[terstruktur, bersemangat lembut, artikulasi rapi]`  
Di kelas ini, kita melangkah berurutan lewat **lima modul**. Di **Modul 1**, kita bedah apa itu GTM, **tiga jebakan pengasuhan** yang paling sering terjadi, dan **data ilmiahnya** secara jujur. `[jeda 0.3s]` Lalu di **Modul 2**, kita telusuri **akar penyebabnya** dengan tenang, dari **sebelas pemicu harian** di rumah sampai **faktor medis** seperti anemia, alergi, atau sembelit. `[jeda 0.4s]`

### [s05 · 1:18–1:42] Peta Perjalanan (Bagian 2) — Modul 3 & Modul 4 *(55 kata)*
`[mengalir ritmis, penuh optimisme]`  
Lanjut ke **Modul 3**, kita tata ulang fondasi **MPASI** mengacu pedoman **WHO** dan **i-de-a-i**, mulai dari **tangga tekstur**, **kepadatan gizi**, sampai cara mengenalkan **alergen**. `[jeda 0.3s]` Setelah itu, di **Modul 4**, kita langsung praktik di meja makan: menerapkan **Feeding Rules**, membagi peran orang tua dan anak, mengisi **Food Journal tujuh hari**, plus mengenalkan makanan baru secara bertahap. `[jeda 0.4s]`

### [s06 · 1:42–2:06] Modul 5 & Batas Edukasi Medis — Kapan Harus ke Dokter *(54 kata)*
`[mantap, bertanggung jawab, tenang — jangan menakutkan]`  
Terakhir di **Modul 5**, kita belajar mengenali tanda bahaya atau **Red Flags**, supaya Bunda dan Ayah tahu kapan cukup ditata di rumah dan kapan harus segera ke **Dokter Spesialis Anak**. `[jeda 0.4s]` `[nada jujur & jelas]` Satu hal penting: kelas ini adalah ruang **edukasi ilmiah**, **bukan pengganti** pemeriksaan dokter, tapi justru jadi **bekal data objektif** saat Bunda dan Ayah berkonsultasi. `[jeda 0.5s]`

### [s07 · 2:06–2:27] Cara Belajar Ringan — Ritme 15 Menit per Lesson *(46 kata)*
`[ringan, praktis, memotivasi]`  
Supaya belajar tetap ringan di sela mengurus si kecil, cukup luangkan sekitar **lima belas menit sehari** untuk satu lesson. `[jeda 0.3s]` Mulai dari **tonton** ringkasan videonya, **baca** panduan sambil klik kartu interaktifnya, **catat** tantangan minggu ini, lalu **coba satu langkah kecil** di rumah dan tutup dengan **kuis singkat**. `[jeda 0.4s]`

### [s08 · 2:27–2:47] Persiapan 2 Menit — Buku KIA & Pre-Test Tanpa Tekanan *(45 kata)*
`[ramah, mengajak pelan]`  
Sebelum lanjut ke Modul 1, ada persiapan singkat **dua menit** aja. Siapkan **Buku KIA** si kecil tiga bulan terakhir, ajak **pasangan atau pengasuh** menyamakan satu langkah kecil, lalu coba isi **Pre-test lima soal** di bawah. `[jeda 0.3s]` Tenang ya, ini **bukan ujian**, cuma **peta awal** belajar kita. `[jeda 0.4s]`

### [s09 · 2:47–3:03] Penutup — Proses, Bukan Sulap *(32 kata)*
`[hangat penuh harapan, tersenyum di akhir kalimat]`  
Ingat ya Bunda, Ayah, memperbaiki pola makan si kecil itu **proses, bukan sulap** semalam. `[jeda 0.3s]` Satu kebiasaan kecil yang dilakukan dengan **hati tenang** jauh lebih bermakna. `[jeda 0.4s]` Yuk, mulai perjalanan kita bareng **Kidomido** sekarang. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Konvensi Koordinat:** Kanvas `1920×1080` (`30 fps`), safe area teks/kartu `x: 96..1824px`, `y: 72..1008px`, pusat `(960, 540)`. Seluruh elemen visual berada di dalam kontainer `#world` agar kamera dapat bernapas halus.

### Scene `s01` — Pembuka Hangat: Sambutan Langsung & Mangkuk Hangat
- **Timing & Durasi + Act/Beat:** `0:00–0:07` (`7s` · frame `0–210`) · **Act 1: Empati & Realitas Tanpa Menyalahkan** · Beat 1 (Sambutan Langsung & Identitas Kelas).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial gradient Teal `#12977A` (`opacity 0.22`, radius `640px` di pusat) + rim glow halus Star Yellow `#FCBF10` (`opacity 0.10`, kanan atas).
  3. Lapisan Kedalaman: Teks hantu raksasa `"ANTI-GTM"` (`Fredoka 700`, `270px`, putih `opacity 0.06`, `letter-spacing: 0.05em`, melayang di `y: 440px`).
- **Komposisi Layar (`1920×1080`):** Simetris terpusat dan lega. Atas (`y: 112px`): wordmark `logo-mark.svg` versi terang (`height: 52px`) + badge mikro orientasi. Pusat (`x: 960, y: 445`): objek hero mangkuk hangat di atas piring tipis. Bawah (`y: 690–885px`): slab pill miring judul + 3 mikro-chip prinsip kelas.
- **Visual Hero:** Ilustrasi flat-vector turunan `public/brand/illo-bowl.svg` (skala `310×310px`) tanpa wajah/maskot: mangkuk melengkung putih-cream `#FFFFFF` bergaris Navy `#1A2744` (`stroke 4px`), isi hangat beraksen Teal `#12977A` & Star Yellow `#FCBF10`, uap melengkung 3 garis tipis yang naik perlahan (*wave path animation*), berdiri di atas piring lingkaran pipih `#D5F1E8` (`rx=150, ry=28`) dengan sendok datar bersandar halus. 3 confetti geometris datar kecil (lingkaran `#FCBF10`, kapsul `#12977A`, bintang kecil `#FF5757`) melayang lembut.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Halo Bunda, halo Ayah"` (`0:00.8`) → Wordmark `logo-mark.svg` + mangkuk `illo-bowl` naik mantul lembut (`y: +36 → 0`, `back.out(1.4)`).
  - `Saat VO: "Kursus Anti-GTM"` (`0:03.0`) → Slab pill miring `-2.5deg` Teal `#12977A` (teks putih `Fredoka 700 · 64px`, padding `18px 44px`, radius `22px`) menghantam ringan ke `(960, 715)`.
  - `Saat VO: "dari Kidomido"` (`0:04.6`) → Label `Poppins 500 · 26px` warna `#D5F1E8`: `"Panduan Ilmiah & Tenang untuk Orang Tua"` + 3 mikro-chip prinsip muncul halus berurutan di bawah pill.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah wordmark atas tampil badge mikro tipis (`Modul 0 · Orientasi · 11 Video Inti + 10 Panduan Interaktif`), dan di bawah pill judul muncul 3 chip kapsul ringkas (*progressive reveal* `0.15s` stagger): `Berbasis WHO 2023 & IDAI 2015` · `Tanpa Paksaan` · `Bebas Menyalahkan` — memberi kredibilitas instan tanpa memenuhi VO maupun membuat layar sesak.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka orientasi tanpa klaim statistik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** `#world` melakukan zoom-in lembut `scale: 1.00 → 1.03`. **Transisi keluar (`0:06.3–0:07.0`):** Piring lingkaran di bawah mangkuk mendadak membesar cepat secara eksponensial (`scale: 1 → 16`, `expo.inOut`, warna berubah ke `#F6F7F4`) menjadi **iris wipe** terang yang membuka `s02`.
- **Cue Musik & SFX:** `0:00` BGM intro (`data-volume="0.38"`) lalu duck ke `0.18` di `0:00.7`. `0:00.9` `sfx-ceramic-set.wav`; `0:03.0` `sfx-wood-pop.wav`; `0:06.3` `sfx-soft-whoosh.wav`.

### Scene `s02` — Validasi Meja Makan: Bukan Anak Nakal, Bukan Gagal Masak
- **Timing & Durasi + Act/Beat:** `0:07–0:29` (`22s` · frame `210–870`) · **Act 1** · Beat 2 (Validasi Emosi & Patahkan Stigma).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Sapuan Diagonal: Bidang diagonal lembut sisi kanan Coral tint `#FFE4E0` (`opacity 0.65`, sudut `-12deg`).
  3. Tekstur: Dot-grid halus Slate `#5B6B8F` (`opacity 0.08`, spacing `36px`).
- **Komposisi Layar (`1920×1080`):** Split asimetris 45% kiri / 55% kanan. Kiri (`x: 120..820`): adegan objek meja makan (jam meja + mangkuk utuh). Kanan (`x: 900..1800`): 2 kartu stempel stigma yang dicoret lalu digantikan pill kebenaran Teal.
- **Visual Hero:**
  - Kiri: Kartu putih bulat (`rx: 28px`, tanpa left-border stripe, shadow navy tipis) memuat `desk-clock-30m.svg` (`220×220px`, sektor `0–30 menit` terarsir `#FFE4E0`, jarum Navy berputar halus dari `12` ke `6`) berdampingan dengan `illo-bowl.svg` utuh penuh (sendok tergeletak diam di sampingnya).
  - Kanan: Dua kartu/stempel miring (`-2deg` dan `+2deg`) berlatar `#FFE4E0` bertuliskan Navy/Coral `"Anak Nakal"` dan `"Gagal Masak"` lengkap dengan chip ikon Lucide `x-circle` tint-100 (`#FFE4E0`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "mangkuk makan si kecil sering kembali utuh"` (`0:08.5`) → Jarum jam berputar mulus mengisi busur 30 menit sementara mangkuk tetap penuh; badge kecil `Poppins 600 · 24px` Slate: `"30 menit berlalu"`.
  - `Saat VO: "wajar banget kalau Bunda dan Ayah merasa lelah"` (`0:15.8`) → Teks `Fredoka 600 · 42px` Navy di atas kanan: `"Wajar banget merasa lelah."`
  - `Saat VO: "bukan tanda si kecil nakal"` (`0:20.6`) → Stempel `"Anak Nakal"` (`Fredoka 700 · 48px`) muncul lalu seketika dicoret garis diagonal Teal `#12977A` (`stroke-dashoffset` cepat `0.35s`).
  - `Saat VO: "bukan bukti orang tua gagal masak"` (`0:23.5`) → Stempel `"Gagal Masak"` dicoret garis Teal kedua; kedua stempel meredup ke `opacity 0.28`.
  - `Saat VO: akhir kalimat` (`0:26.2`) → Slab pill miring `-2.5deg` Teal `#12977A` memantul di bawahnya: `"Selalu Ada Pemicu yang Bisa Ditelusuri"` (`Fredoka 700 · 38px`, putih).
- **Detail Visual di Luar VO (Balanced Presentation):** Saat busur jam selesai di `30 menit`, tampil mikro-tag tipis di bawah kartu kiri (`Batas durasi makan ideal: maks 30 mnt · IDAI 2015`); lalu ketika pill Teal muncul di kanan bawah, 4 mikro-pill pemicu tersorot bergantian (*spotlight* halus): `Jadwal` · `Tekstur` · `Suasana` · `Kondisi Fisik` + subteks singkat `"GTM = gejala perilaku, bukan sikap membangkang"` agar penonton mendapat peta awal tanpa membebani VO.
- **Sitasi Mikro di Layar:** Tidak ada (validasi empatik & prinsip dasar edukasi).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift horizontal halus `x: 0 → -14px`. **Transisi keluar (`0:28.3–0:29.0`):** Garis coretan Teal memanjang horizontal penuh melintasi `1920px`, menjadi sumbu pembelah layar yang membuka tirai gelap Navy `#1A2744` ke atas dan bawah menuju `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:08.5` lembut detak jam 3 klik halus (`-24 dB`); `0:21.0` & `0:23.9` `sfx-pencil-strike.wav`; `0:26.2` `sfx-wood-pop.wav`; `0:28.3` `sfx-soft-whoosh.wav`.

### Scene `s03` — Skala Nyata & Jujur: Kamu Tidak Sendirian
- **Timing & Durasi + Act/Beat:** `0:29–0:54` (`25s` · frame `870–1620`) · **Act 1** · Beat 3 (Normalisasi Berbasis Data Jujur).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Panggung data Navy `#1A2744`.
  2. Tekstur: Dot-grid Slate `#45557A` (`opacity 0.24`, spacing `40px`).
  3. Lapisan Kedalaman: Angka hantu raksasa `"1 : 5"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.06`, sisi kiri tengah).
- **Komposisi Layar (`1920×1080`):** Layout data 2 kolom (`50%` kiri global, `46%` kanan lokal) dengan judul panggung di atas (`y: 90px`), strip konteks gizi nasional tipis di atas sitasi, dan sitasi mikro di pojok kiri bawah (`y: 1018px`).
- **Visual Hero:**
  - **Kolom Kiri (Global · Cole et al., 2017):** Deretan 5 ikon mangkuk datar identik (`110×88px`, jarak `22px`) dalam satu baris horizontal. Empat mangkuk beroutline Slate `#5B6B8F` (`opacity 0.45`); mangkuk ke-1 menyala penuh Star Yellow `#FCBF10` dengan aura tipis. Di bawahnya angka besar `Fredoka 700 tabular-nums · 84px` Star Yellow: `~22%` + sub-label putih `(~1 dari 5 anak ≤ 30 bln)`.
  - **Kolom Kanan (Studi Lokal Indonesia · Dewi et al., 2025):** Kartu instrumen Navy-Slate (`#0F1A30`, border `1.5px solid #45557A`, `rx: 24px`, tanpa left-border stripe) dengan chip ikon Lucide `bar-chart-3` tint-100 `#FFE4E0` dan grafik batang horizontal proporsional: batang Global (`22%` = lebar `132px` dari `600px` skala 100%) vs batang Studi Lokal Sumedang (`62,7%` = lebar `376px`, warna Kidomido Red `#FF5757`) berlabel jujur `Poppins 500 · 24px`: `"52/83 batita 1–3 thn · Cakupan lokal, bukan survei nasional"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "satu dari lima anak hingga usia tiga puluh bulan"` (`0:33.5`) → Mangkuk 1 menyala Star Yellow; angka `~22%` count-up cepat `0 → 22%`.
  - `Saat VO: "studi lokal Indonesia angkanya lebih tinggi lagi, detailnya bisa Bunda dan Ayah lihat di layar"` (`0:39.2`) → Kartu kanan terangkat (*spotlight*), batang `62,7%` memanjang halus dengan label jujur `"cakupan lokal"`.
  - `Saat VO: "Bunda dan Ayah tidak sendirian ... peta langkah yang jernih"` (`0:46.8`) → Pill miring `-2deg` Teal `#12977A` muncul di pusat bawah (`y: 845px`): `"Kamu Tidak Sendirian · Butuh Peta Jernih"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Sementara VO mengalir ringan tanpa deretan angka studi, visual menampilkan detail metodologis penuh secara *progressive reveal*: (1) Kolom Kiri menyertakan tag **`Cole et al., 2017 · Meta-analisis 32 studi global (Nutrition Reviews)`**; (2) Kolom Kanan menyertakan tag jujur **`Dewi et al., 2025 · 2 desa Sumedang, n = 83 (batita 1–3 thn terpapar gawai ≥ 7 hari)`** + lencana kecil `"Bukan data survei nasional"`; (3) Di bawah kartu kanan muncul 1 baris konteks nasional resmi saat `0:44.0`: `"Konteks gizi balita Indonesia (SKI 2023): 21,5% stunting · 15,9% underweight · 8,5% wasting"` — kaya informasi namun tetap lapang dan tidak tumpang-tindih dengan pill CTA Teal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, warna `#E8EBF2` (`opacity 0.85`), posisi `left: 96px; bottom: 38px`: `"Sumber: Cole et al., 2017 (32 studi, ≤ 30 bln); Dewi et al., 2025 (lokal Sumedang, n = 83); SKI Kemenkes RI (2023)"` — muncul saat `0:33.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift mikro `scale: 1.00 → 1.025`. **Transisi keluar (`0:53.2–0:54.0`):** Kelima ikon mangkuk di kiri menyusut menjadi 5 titik lingkaran node berwarna yang terhubung garis rel horizontal (`01–02–03–04–05`), lalu melakukan **whip-pan cepat ke kanan** menuju panggung color-block Slate `s04`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di jeda `0:53.2` bersamaan masuknya *light brush shaker* lembut untuk Act 2. `0:33.5` `sfx-wood-pop.wav`; `0:39.5` `sfx-wood-pop.wav`; `0:53.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Peta Perjalanan (Bagian 1): Modul 1 & Modul 2
- **Timing & Durasi + Act/Beat:** `0:54–1:18` (`24s` · frame `1620–2340`) · **Act 2: Peta 5 Modul & Batas Edukasi** · Beat 1 (Fondasi Data & Investigasi Akar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Garis orbit geometris tipis melengkung putih (`opacity 0.10`, `stroke-dasharray: 8 10`).
  3. Lapisan Kedalaman: Angka hantu `"01–02"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`, tepi bawah kanan).
- **Komposisi Layar (`1920×1080`):** Rel progres 5 node di puncak (`y: 96px`, node `01` dan `02` menyala Teal/Yellow). Dua kartu putih besar (`740×590px`, `rx: 28px`, sudut perspektif 3D ringan `rotateY(±4deg)`, tanpa left-border stripe) berdampingan di kiri (`x: 130..870`) dan kanan (`x: 1050..1790`), dihubungkan panah lengkung Teal di pusat.
- **Visual Hero:**
  - **Kartu Kiri (`Modul 01`):** Slab pill miring `-2.5deg` Slate `#5B6B8F` `"Modul 01 · Fenomena & Data Ilmiah"`, ikon Lucide `bar-chart-3` dalam chip `#E8EBF2`, disertai 3 miniatur chip jebakan (sendok, layar, botol susu) dan grafik batang 3 lapis mini proporsional.
  - **Kartu Kanan (`Modul 02`):** Slab pill miring `-2.5deg` Teal `#12977A` `"Modul 02 · Akar Penyebab GTM"`, ilustrasi flat-vector `detective-lens-orbit.svg` (`200×200px`: kaca pembesar Navy-Teal di tengah dikelilingi 4 chip orbit: `11 Non-Medis`, `Sensori`, `Cerna`, `Medis`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lima modul"` (`0:56.8`) → Kelima node di rel puncak berdenyut urut `1–2–3–4–5`.
  - `Saat VO: "Modul 1 ... tiga jebakan pengasuhan ... data ilmiahnya"` (`0:58.6`) → Kartu Modul 01 naik masuk (`back.out(1.2)`), 3 chip jebakan muncul berurutan dengan jarak `0.25s`.
  - `Saat VO: "Modul 2 ... sebelas pemicu harian ... anemia, alergi, atau sembelit"` (`1:07.2`) → Garis orbit Teal tergambar ke kanan, Kartu Modul 02 aktif (*spotlight*), 4 node orbit berputar halus menampilkan pill `11 Pemicu Non-Medis` dulu, lalu label `Anemia · Alergi · Sembelit`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di dalam Kartu Modul 01 tampil sub-tag `Lesson 1.1–1.5 · 5 Video Inti` + label spesifik di bawah 3 ikon jebakan (`Suap Paksa`, `Distraksi`, `Susu Berlebih`) + mikro-label bukti (`IDAI 2015 · WHO 2023 · 26 RCT`). Di dalam Kartu Modul 02, *spotlight* menyorot rincian 4 klaster secara bergantian tanpa memadati kartu: `11 Pemicu Harian (Jadwal · Tekstur · Layar · Susu)` → `Sensori & Oromotor` → `Cerna (Sembelit · Refluks)` → `Medis (Anemia/ADB · Alergi · Tumbuh Gigi)`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, warna `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: Kerangka Kurikulum Berbasis Pedoman WHO (2023) & IDAI (2015)"` — muncul `0:58.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift ke kanan mengikuti narasi `x: +12px → -16px`. **Transisi keluar (`1:17.2–1:18.0`):** Kamera melakukan **zoom-dive** cepat (`scale: 1 → 9`, berpusat pada lensa kaca pembesar Modul 02) menembus kaca bening ke kanvas terang `s05`.
- **Cue Musik & SFX:** BGM `0.18`. `0:58.6` `sfx-wood-pop.wav`; `1:07.4` `sfx-wood-pop.wav`; `1:17.2` `sfx-lens-zoom.wav`.

### Scene `s05` — Peta Perjalanan (Bagian 2): Modul 3 & Modul 4
- **Timing & Durasi + Act/Beat:** `1:18–1:42` (`24s` · frame `2340–3060`) · **Act 2** · Beat 2 (Fondasi MPASI & Praktik Harian).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Dual Halo Glow: Lingkaran lembut Star Yellow `#FFF2C7` (`opacity 0.85`, kiri) dan Teal `#D5F1E8` (`opacity 0.85`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"03–04"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, pusat bawah).
- **Komposisi Layar (`1920×1080`):** Rel progres 5 node di atas (node `03` dan `04` menyala Coral/Teal). Kiri (`x: 130..890`): panggung Tangga MPASI Modul 03. Kanan (`x: 1030..1790`): kartu instrumen Praktik Harian Modul 04.
- **Visual Hero:**
  - **Kiri (`Modul 03`):** `mpasi-texture-ladder.svg` — 3 anak tangga menanjak proporsional (`tinggi 110px → 180px → 250px`) dalam kartu putih bersih: Anak tangga 1 `#FFF2C7` (`6–8 bln · Lumat`), Anak tangga 2 `#FFE4E0` (`9–11 bln · Cincang`), Anak tangga 3 `#D5F1E8` (`12–23 bln · Menu Keluarga`), disertai 2 chip kecil `Kepadatan Energi` & `Alergen` serta slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"Modul 03 · Fondasi MPASI"`.
  - **Kanan (`Modul 04`):** Kartu putih 3D miring ringan memuat `public/brand/illo-journal.svg` (`210×210px`) dengan 4 lencana kapsul yang menyala berurutan: `Feeding Rules` (Teal), `sDOR · Bagi Peran` (Slate), `Food Journal 7 Hari` (Yellow), dan `Food Chaining` (Teal), di atasnya slab pill miring Star Yellow `#FCBF10` (teks Navy) `"Modul 04 · Praktik Harian"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Modul 3 ... WHO dan i-de-a-i ... tangga tekstur, kepadatan gizi, sampai cara mengenalkan alergen"` (`1:19.5`) → Ketiga anak tangga MPASI tumbuh naik satu per satu (`scaleY: 0 → 1`, `power3.out`), diikuti 2 chip di puncak.
  - `Saat VO: "Modul 4 ... Feeding Rules, membagi peran orang tua dan anak, mengisi Food Journal tujuh hari"` (`1:29.5`) → `illo-journal.svg` masuk, keempat lencana kapsul memantul urut ke kolom kanan.
- **Detail Visual di Luar VO (Balanced Presentation):** Pada Tangga MPASI `Modul 03`, setiap anak tangga menampilkan rincian mikro (*progressive reveal*): `6–8 bln · Lumat/Saring` → `9–11 bln · Cincang Halus & Finger Food` → `12–23 bln · Menu Keluarga` + mikro-badge `Protein Hewani & Lemak Tambahan` dan `Alergen Dini`. Pada Kartu `Modul 04`, saat lencana `sDOR` tersorot (*spotlight*), muncul ringkasan mikro 2 baris (`Ortu: Apa, Kapan, Di Mana` · `Anak: Mau & Seberapa Banyak · Ellyn Satter`) serta label `Repeated Exposure & Food Chaining` di lencana ke-4 — membuat visual informatif tanpa membebani tempo bicara.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, warna `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: WHO Guideline (2023), IDAI (2015) & Ellyn Satter Institute (sDOR)"` — muncul `1:20.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `scale: 1.00 → 1.03`. **Transisi keluar (`1:41.2–1:42.0`):** Sudut kanan-atas kartu Modul 04 menyala titik peringatan Alert Crimson `#D93B3B`, lalu membelah kanvas dengan **diagonal slash Crimson** dari kanan-atas ke kiri-bawah menuju `s06`.
- **Cue Musik & SFX:** BGM `0.18`. `1:19.8` 3 ketukan naik `sfx-wood-pop.wav`; `1:29.8` `sfx-wood-pop.wav`; `1:41.2` `sfx-soft-whoosh.wav` (nada lebih dalam sedikit).

### Scene `s06` — Modul 5 & Batas Edukasi Medis: Kapan Harus ke Dokter
- **Timing & Durasi + Act/Beat:** `1:42–2:06` (`24s` · frame `3060–3780`) · **Act 2** · Beat 3 (Red Flags & Disclaimer Medis Tegas).
- **Stage & Layer Permukaan (3 lapis):**
  1. Split Diagonal Kontras Tinggi: Sisi kiri Off-white `#F6F7F4` (beraksen titik halus Teal `#D5F1E8`) | Sisi kanan blok Alert Crimson `#B82B2B` (bertekstur dot-grid putih `opacity 0.08`).
  2. Poros Pemisah Diagonal: Garis miring `-10deg` selebar `10px` warna Navy `#1A2744` di tengah layar (`x ≈ 960`).
  3. Pita Disclaimer Bawah: Blok penuh Dark Navy `#0F1A30` (`y: 896..1080px`, tinggi `184px`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 110..830`, `y: 150..820`): zona aman penataan di rumah. Poros tengah (`x: 960, y: 210`): lencana miring Navy `"Modul 05"`. Kanan (`x: 1090..1810`, `y: 150..820`): zona Red Flags & rujukan Sp.A. Bawah: pita disclaimer edukasi medis.
- **Visual Hero:**
  - Kiri (Teal): Chip ikon Lucide `home` / `check-circle` dalam `#D5F1E8` + mini kurva pertumbuhan naik hijau di atas kartu putih bertajuk `"Atur di Rumah · Pantau Kurva KIA"`.
  - Kanan (Alert Crimson): `flat-stethoscope-kia.svg` (stetoskop flat-vector putih tegas `210×210px`, tanpa wajah) di atas teks putih `Fredoka 700 · 56px`: `"RED FLAGS"` + pill putih berteks Crimson `"Segera Rujuk ke Dokter Spesialis Anak (Sp.A)"` + 4 indikator ringkas (`BB Turun / Mendatar`, `Tersedak / Sulit Telan`, `Muntah Menetap`, `Tampak Lemas / Pucat`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Modul 5 ... tanda bahaya atau Red Flags"` (`1:43.4`) → Badge miring Navy `"Modul 05"` terkunci di poros tengah; sisi kanan stetoskop menyala tegas.
  - `Saat VO: "kapan cukup ditata di rumah dan kapan harus segera ke Dokter Spesialis Anak"` (`1:47.5`) → Sisi kiri Teal menyala singkat (*spotlight*), lalu sorotan berpindah mantap ke sisi kanan Crimson.
  - `Saat VO: "ruang edukasi ilmiah, bukan pengganti pemeriksaan dokter, tapi justru jadi bekal data objektif"` (`1:54.5`) → Pita Dark Navy bawah naik mantap (`y: +184 → 0`) menampilkan teks `Poppins 600 · 30px` putih & aksen Star Yellow `#FCBF10`: `"CATATAN MEDIS: Materi Edukatif · Bukan Pengganti Pemeriksaan Dokter Spesialis Anak · Bekal Data Objektif Konsultasi"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Sisi Kiri menampilkan 3 penanda mikro zona aman (`Anak aktif & ceria`, `Kurva BB naik ikuti pita KIA`, `Penolakan masih terbatas`); Sisi Kanan menyorot 4 Red Flags konkret dari MDX secara *progressive reveal* (`BB Turun/Datar di Buku KIA`, `Batuk/Tersedak/Sulit Menelan`, `Muntah Menetap`, `Tampak Lemas atau Pucat`); dan Pita Disclaimer bawah memuat sub-label mikro `"Bawa catatan Food Journal + tren kurva KIA saat konsultasi Sp.A"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, warna `#D5F1E8`, di dalam pita bawah `left: 96px; bottom: 28px`: `"Standar Edukasi Klinis Kidomido — Evaluasi Langsung ke Sp.A bila Ada Red Flags"`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Kamera stabil dengan drift sangat minimal (`scale: 1.00 → 1.015`, menumbuhkan rasa mantap). **Transisi keluar (`2:05.2–2:06.0`):** Pita Dark Navy `#0F1A30` di bagian bawah naik penuh ke atas seperti **tirai Navy** menyapu layar menjadi panggung gelap `s07`.
- **Cue Musik & SFX:** BGM perkusi mereda lembut di `1:42`, menyisakan felt piano hangat (`0.16`). `1:43.5` muted low wood thud (`-19 dB`); `1:54.5` `sfx-wood-pop.wav`; `2:05.2` `sfx-soft-whoosh.wav` (tirai naik, perkusi ringan kembali masuk di `s07`).

### Scene `s07` — Cara Belajar Ringan: Ritme 15 Menit per Lesson
- **Timing & Durasi + Act/Beat:** `2:06–2:27` (`21s` · frame `3780–4410`) · **Act 3: Cara Belajar & Langkah Pertama** · Beat 1 (Ritme 4 Langkah).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Grid Teknis: Garis grid halus Teal `#12977A` (`opacity 0.12`, kotak `64×64px`).
  3. Lapisan Kedalaman: Angka hantu `"15 MIN"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`, atas tengah).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 118px`): timer kapsul Star Yellow `"15 Menit / Hari · 1 Lesson"`. Tengah (`y: 340..790px`): 4 kartu kapsul vertikal sejajar (`lebar 380px`, `tinggi 420px`, gap `40px`, total `1640px` di dalam safe area `x: 140..1780`) duduk di atas rel *scrubber* progres horizontal yang menyala dari kiri ke kanan.
- **Visual Hero:** Empat kartu permukaan Navy-terang (`#1A2744`, border `2px solid #45557A` yang berubah menyala `#12977A` / `#FCBF10` saat aktif, `rx: 24px`, tanpa left-border stripe):
  1. **`1. Video / Pembuka`** (`2–5 menit`) — chip ikon Lucide `play` dalam `#D5F1E8`.
  2. **`2. Baca & Klik`** (`5–12 menit`) — chip ikon Lucide `book-open` dalam `#E8EBF2`.
  3. **`3. Catat Pribadi`** (`tab Catatan`) — chip ikon Lucide `check-square` dalam `#D5F1E8`.
  4. **`4. Praktik & Kuis`** (`1 aksi + kuis`) — chip ikon Lucide `clipboard-list` dalam `#FFF2C7`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lima belas menit sehari"` (`2:09.8`) → Timer kapsul `tabular-nums` berhitung cepat `00 → 15 Menit / Hari` (`Fredoka 700 · 52px`, Star Yellow).
  - `Saat VO: "tonton ringkasan videonya"` (`2:13.8`) → Kartu 1 terangkat (`y: -14px`), border menyala Teal.
  - `Saat VO: "baca panduan sambil klik kartu interaktifnya"` (`2:16.5`) → Sorotan Star Yellow meluncur di rel *scrubber* ke Kartu 2.
  - `Saat VO: "catat tantangan minggu ini"` (`2:19.6`) → Sorotan meluncur ke Kartu 3, ikon catatan aktif.
  - `Saat VO: "coba satu langkah kecil di rumah dan tutup dengan kuis singkat"` (`2:22.2`) → Sorotan meluncur ke Kartu 4, ikon bintang menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Setiap kartu di atas rel *scrubber* menampilkan 1 baris keterangan spesifik platform (hanya menyala penuh saat kartu sedang di-*spotlight*, meredup saat pindah): Kartu 1 (`11 topik inti bervideo 2–5 mnt · 10 unit Panduan Interaktif`), Kartu 2 (`Klik sitasi terverifikasi, Glossary & FlipCard`), Kartu 3 (`Tersimpan otomatis di perangkat pada panel kanan`), Kartu 4 (`Centang 1 ceklis Coba di Rumah + kuis skenario`).
- **Sitasi Mikro di Layar:** Tidak ada (panduan tata cara memakai platform belajar).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro halus mengikuti sorotan `x: +16px → -16px`. **Transisi keluar (`2:26.2–2:27.0`):** Kartu ke-4 berputar **3D card flip** (`rotateY: 0 → 180deg`, `scale: 1 → 5.5`) membuka permukaan putih-Off-white `s08`.
- **Cue Musik & SFX:** BGM `0.20` (ritme ringan kembali ceria-kalem). 4 ketukan `sfx-wood-pop.wav` (pitch naik lembut di tiap kartu); `2:26.2` `sfx-card-flip.wav`.

### Scene `s08` — Persiapan 2 Menit: Buku KIA & Pre-Test Tanpa Tekanan
- **Timing & Durasi + Act/Beat:** `2:27–2:47` (`20s` · frame `4410–5010`) · **Act 3** · Beat 2 (Ceklis Persiapan 2 Menit).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Bloom: Radial bloom lembut Teal `#D5F1E8` (`opacity 0.70`, kanan atas & kiri bawah).
  3. Lapisan Kedalaman: Teks hantu `"SIAP?"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 130..640`): ilustrasi `kia-booklet-check.svg` (Buku KIA datar dengan kurva pertumbuhan mini) + badge `"Persiapan 2 Menit"`. Kanan (`x: 720..1790`): 3 kartu ceklis horizontal menumpuk rapi + pill miring penenang di bawah.
- **Visual Hero:** Tiga kartu putih (`lebar 1040px`, `tinggi 142px`, `rx: 22px`, shadow lembut, tanpa left-border stripe) dengan chip ikon Lucide `56×56px` di kiri dan kotak centang bulat Teal yang teranimasi centang (`stroke-dashoffset`):
  1. Chip `#D5F1E8` (`book-open`) — **"Siapkan Buku KIA / Catatan BB & TB 3 Bulan Terakhir"**
  2. Chip `#E8EBF2` (`users`) — **"Ajak Pasangan atau Pengasuh Menyamakan 1 Langkah Kecil"**
  3. Chip `#FFF2C7` (`clipboard-list`) — **"Kerjakan Pre-Test 5 Soal di Bawah"**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "persiapan singkat dua menit"` (`2:28.5`) → Badge `"Persiapan 2 Menit"` + `kia-booklet-check.svg` terbit di kiri.
  - `Saat VO: "Buku KIA si kecil tiga bulan terakhir"` (`2:30.8`) → Kartu 1 masuk + centang animasi Teal.
  - `Saat VO: "pasangan atau pengasuh menyamakan satu langkah kecil"` (`2:34.2`) → Kartu 2 masuk + centang animasi Teal.
  - `Saat VO: "Pre-test lima soal di bawah"` (`2:38.2`) → Kartu 3 masuk + centang animasi Teal.
  - `Saat VO: "bukan ujian, cuma peta awal belajar kita"` (`2:41.5`) → Slab pill miring `-2.5deg` Star Yellow `#FCBF10` (teks Navy `Fredoka 700 · 38px`) memantul di bawah: `"Tanpa Tekanan · Bukan Ujian · Hanya Peta Awal"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tiap judul kartu ceklis muncul 1 baris *hint* mikro ringkas (`Poppins 400 · 22px`, Slate `#45557A`) secara *progressive reveal*: Kartu 1 (*"Dipakai lagi saat membaca kurva pertumbuhan di Modul 5"*), Kartu 2 (*"Konsistensi pengasuh bikin si kecil merasa aman di meja makan"*), Kartu 3 (*"Plus coba tulis 1 tantangan makan di tab Catatan panel kanan"*).
- **Sitasi Mikro di Layar:** Tidak ada (ceklis persiapan orientasi Lesson 0.0).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift naik lembut `y: +10px → -8px`. **Transisi keluar (`2:46.2–2:47.0`):** Gelombang bidang penuh **Luminous Teal `#12977A`** menyapu diagonal dari kiri-bawah menutupi seluruh kanvas ke `s09`.
- **Cue Musik & SFX:** BGM `0.20`. `2:31.0`, `2:34.6`, `2:38.5` `sfx-check-bell.wav` (halus); `2:41.8` `sfx-wood-pop.wav`; `2:46.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Penutup: Proses, Bukan Sulap
- **Timing & Durasi + Act/Beat:** `2:47–3:03` (`16s` · frame `5010–5490`) · **Act 3** · Beat 3 (Finale & CTA Mulai Belajar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Luminous Teal `#12977A`.
  2. Vignette Radial: Gradient tepi Deep Teal `#0E7C64` (`opacity 0.65`) sehingga pusat layar berkilau terang.
  3. Elemen Perayaan Datar: 12 confetti geometris flat-vector (lingkaran `#FCBF10`, kapsul `#D5F1E8`, bintang kecil `illo-star.svg` `#FFFFFF`, tanpa maskot/emoji) mengapung lambat.
- **Komposisi Layar (`1920×1080`):** Simetris vertikal lega di tengah. Atas (`y: 155px`): `logo-mark.svg` versi putih/terang. Tengah (`y: 325..555px`): tipografi kinetik besar 2 baris + garis swoosh Star Yellow + kutipan mikro. Bawah (`y: 660..865px`): tombol CTA primer berbentuk pill Navy + badge estimasi Pre-test.
- **Visual Hero:** Tipografi hero kinetik `"Proses, bukan sulap."` (`Fredoka 700 · 108px`, putih bersih), di bawah kata `"proses"` terlukis garis swoosh melengkung Star Yellow `#FCBF10` (`stroke-width: 10px`, `stroke-linecap: round`). Di bawahnya tombol pill besar Navy `#1A2744` (`padding: 26px 56px`, `rx: 999px`, shadow dalam lembut) bertuliskan `"Kerjakan Pre-Test & Mulai Modul 1"` + ikon panah kanan Lucide `arrow-right` (`2px`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "proses, bukan sulap semalam"` (`2:50.2`) → Teks `"Proses, bukan sulap."` terungkap per kata (`y: +30 → 0`), garis swoosh Star Yellow tergambar cepat di bawahnya.
  - `Saat VO: "Satu kebiasaan kecil yang dilakukan dengan hati tenang"` (`2:53.8`) → Subjudul `Poppins 500 · 32px` `#D5F1E8`: `"Satu kebiasaan kecil dengan hati tenang jauh lebih bermakna."` muncul halus.
  - `Saat VO: "mulai perjalanan kita bareng Kidomido"` (`2:57.6`) → Tombol pill Navy memantul masuk + confetti berdenyut halus; hold visual bersih `2.5s` hingga akhir.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tombol CTA muncul badge kapsul tipis (`Estimasi Pre-Test 5 Soal: ± 2 menit · Gratis pratinjau Modul 0 & 1.1`) dan kutipan tipis `Poppins 400 · 22px` `#D5F1E8` (`"Anak belajar mencintai makanan di meja yang terasa aman — Tim Kurikulum Kidomido"`) yang muncul di fase akhir hold agar end card terasa bernapas dan utuh.
- **Sitasi Mikro di Layar:** Tidak ada (penutup motivasi & CTA).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00` (memberi kesan lega saat berhenti). Akhir video: tahan *end card* `2 detik` bersih untuk tombol putar ulang / lanjut baca MDX.
- **Cue Musik & SFX:** `2:59.5` BGM swell hangat ke `0.40`, lalu *natural acoustic chord resolve* & fade out lembut di `3:01.8–3:03.0`. `2:50.5` `sfx-breath-chime.wav`; `2:57.8` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| `~22%` (`~1 dari 5 anak`) *picky eating* global anak usia `≤ 30 bulan` (`s03`) | 100% cocok dengan `modul-01-evidence.md` (`M1-C06`) | **Cole et al. (2017)**, *Nutrition Reviews*, meta-analisis 32 studi internasional (`systematic_review`) |
| Studi lokal Indonesia (`62,7%`, `52/83` batita 1–3 thn terpapar gawai ≥7 hari di 2 desa Sumedang, `n = 83`) berlabel jelas **cakupan lokal, bukan survei nasional** (`s03`) | 100% cocok dengan `modul-01-evidence.md` (`M1-C06`) | **Dewi et al. (2025)**, *Jurnal Penelitian Kesehatan Suara Forikes* (`observasional`, potong-lintang lokal — tidak diklaim nasional) |
| Konteks gizi balita Indonesia di visual `s03`: `21,5%` stunting, `15,9%` underweight, `8,5%` wasting | 100% cocok dengan `modul-01-evidence.md` (`M1-C06`) | **SKI 2023 (Kemenkes RI)** — survei kesehatan nasional resmi |
| Peta 5 Modul: Modul 1 (fenomena, 3 jebakan, data), Modul 2 (medis & 11 pemicu non-medis), Modul 3 (MPASI WHO & IDAI), Modul 4 (Feeding Rules, sDOR, Food Journal 7 hari, Food Chaining), Modul 5 (Red Flags & rujukan Sp.A) (`s04–s06`) | 100% cocok dengan `00-00-trailer-cara-belajar.mdx` | Kurikulum Kidomido berbasis **WHO (2023)**, **IDAI (2015)**, & **Ellyn Satter Institute (sDOR)** |
| Materi bersifat edukasi ilmiah, bukan pengganti pemeriksaan/diagnosis/terapi langsung Dokter Spesialis Anak (`s06`) | 100% cocok dengan `<Callout type="disclaimer">` di `00-00-trailer-cara-belajar.mdx` | Standar Edukasi Klinis Kidomido (`STYLE-GUIDE.md`) |
| Ritme belajar 15 menit/hari (video ringkas 2–5 mnt di 11 topik inti / Panduan Interaktif di 10 unit, baca & klik 5–12 mnt, tab Catatan, centang 1 aksi kecil & kuis singkat) + persiapan Buku KIA 3 bln terakhir & Pre-test 5 soal (`s07–s08`) | 100% cocok dengan `00-00-trailer-cara-belajar.mdx` | Desain Instruksional Platform Kidomido |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menyebut angka prevalensi sekunder viral yang belum terverifikasi (`60,3%`, `41,9%`) sebagai data GTM nasional atau provinsi resmi.
- **DILARANG** mendaur ulang komposisi, teks, atau audio dari `Kidomido Intro` mentah-mentah.
- **DILARANG** mengklaim kursus ini "menyembuhkan GTM dalam X hari", "dijamin nafsu makan naik instan", atau menggantikan konsultasi Dokter Spesialis Anak.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, merek susu/suplemen komersial, atau garis tepi kiri tebal (*left-border stripe*) pada kartu.
- **DILARANG** menggunakan transisi *fade-slide* generik antar-scene.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-0-0.jpg` · `1920×1080`)
- **Tujuan:** Terbaca seketika pada kartu video mobile (`320×180px`) dan *hero player* desktop, memancarkan rasa tenang dan terpercaya.
- **Latar:** Dark Navy `#0F1A30` dengan radial mesh glow Teal `#12977A` di kanan dan Star Yellow `#FCBF10` tipis di sudut kiri atas; teks hantu `"0.0"` `opacity 0.06`.
- **Kiri (`x: 110..1080`):**
  - Badge pill kecil Teal tint `#D5F1E8` (teks `#0E7C64` `Poppins 600 · 28px`): `"MODUL 0 · MULAI DI SINI"`
  - Judul besar 2 baris (`Fredoka 700 · 96px`, putih): `"Peta 5 Modul"` / `"Anti-GTM"` (kata `"Anti-GTM"` di dalam slab pill miring `-2.5deg` Teal `#12977A`).
  - Sub-label singkat (`Poppins 500 · 34px`, `#D5F1E8`): `"Tenang · Berbasis Data · Tanpa Paksaan"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1140..1800`):** Visual hero `illo-bowl.svg` ukuran besar (`520×520px`) melayang di atas 5 titik node rel perjalanan warna-warni palet v1.1 (`Slate`, `Teal`, `Coral`, `Yellow`, `Crimson`) — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`00-00-trailer-cara-belajar.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:07" label="Bukan nakal, bukan gagal masak" />` | Validasi empatik meja makan | `<Callout type="story">` pembuka |
| `<Timestamp t="0:29" label="Skala nyata & jujur: kamu tidak sendirian" />` | Data global vs lokal Indonesia | Pengantar normalisasi data |
| `<Timestamp t="0:54" label="Peta perjalanan 5 modul" />` | Ringkasan alur Modul 1–5 | `## Peta Perjalanan Belajar di Kursus Ini` |
| `<Timestamp t="1:42" label="Modul 5 & batas edukasi medis" />` | Red Flags & disclaimer Sp.A | `<Callout type="disclaimer">` |
| `<Timestamp t="2:06" label="Ritme belajar 15 menit per lesson" />` | 4 langkah memakai platform | `## Cara Memakai Platform Ini Agar Hasilnya Maksimal` |
| `<Timestamp t="2:27" label="Ceklis persiapan & Pre-test" />` | Buku KIA & Pre-test 5 soal | `## Persiapan Sebelum Masuk ke Modul 1` |
