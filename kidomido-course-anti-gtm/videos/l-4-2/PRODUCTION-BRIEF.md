# Production Brief · Lesson 4.2: Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak (`l-4-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-2` · Modul 4 · Lesson `4.2`: **Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak** |
| **Sumber MDX & Evidence** | [04-02-sdor-protokol-7-langkah.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-02-sdor-protokol-7-langkah.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C02`) · Acuan Visual: `public/videos/l-1-1/` |
| **Prinsip Narasi vs Visual** | **Angka Kunci Diucapkan Langsung × Visual Kinetik Memperkuat (*Spoken Core Numbers, Kinetic Visual Depth*):** VO langsung menyebutkan pembagian peran sDOR Ellyn Satter, data 26 uji klinis WHO Elorriaga (2021) `+14,42%`, 3 fase usia, kalibrasi nol *dessert* manis `< 2 tahun` (AAPD 2025 & WHO 2023), izin berhenti dini `5–7 menit` bila anak stres, serta *extinction burst* hari `1–3` (`0×` frasa "di layar"). Visual memperkuatnya dengan papan belah peran, grafik metrik `26 RCT`, linimasa usia, stopwatch kelonggaran stres, dan kurva adaptasi tanpa mengulang Langkah 1–4 dari Lesson `4.1` atau cek suhu/gusi dari Lesson `2.1`. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Target Durasi** | **3:32** (`212 detik` · `6.360 frame` pada 30 fps) |
| **Jumlah Kata VO** | **467 kata** ([vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt)) · Ritme efektif **132,2 WPM** (~136 WPM bicara aktif + jeda napas antar-scene & *hold* penutup) |
| **Jumlah Scene** | **9 scene** (`s01`–`s09`) dalam 4 Act |
| **Arc Emosi** | Akrab pada drama "pesawat mau mendarat" (`s01`) → Lega menarik batas tegas sDOR & melihat bukti `+14,42%` WHO (`s02`–`s03`) → Paham 3 fase usia & kalibrasi nol *dessert* manis `< 2 tahun` (`s04`–`s05`) → Terbantu izin berhenti dini `5–7 menit` & sikap netral tanpa menu cadangan (`s06`–`s07`) → Siap tenang melewati *extinction burst* hari `1–3` (`s08`) → Latih simulasi skenario & lanjut Lesson `4.3` (`s09`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence case* wajib untuk judul/kartu ≥ 4 kata; ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata seperti `MODUL 4 · 4.2`, `sDOR`, `26 RCT`, `WHO 2023`, `AAPD 2025`; `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan: Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Wilayah Orang Tua** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Wilayah Anak, Responsive Feeding & Ketenangan** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Adu Kuat Meja Makan & Nol Dessert Manis** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Masa Transisi, Izin 5–7 Mnt & Extinction Burst** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Penutup Netral & Jembatan Modul** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge miring (`-2deg` s.d. `-3deg`)**. Zero merek komersial.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido (`s01`, `s09`).
   - `illo-bowl.svg`: Mangkuk makan & sendok netral (`s01`, `s05`).
   - `illo-heart.svg`: Aksen ketenangan emosi pengasuh (`s07`, `s08`).
   - `illo-speech.svg`: Kalimat penutup netral & obrolan santai (`s07`, `s09`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-2`):**
   - `tug-of-war-spoon.svg`: Dua panah tarik-menarik merah di atas `illo-bowl.svg` (tanpa wajah manusia) yang terpotong bersih oleh garis batas Teal (`s01`).
   - `sdor-split-board.svg`: Papan dua wilayah berhadapan: Kiri Navy (`Apa · Kapan · Di mana`) vs Kanan Teal (`Apakah · Seberapa banyak`) dengan garis batas bercahaya (`s02`).
   - `rf-evidence-twinbars.svg`: Dua instrumen data meta-analisis WHO Elorriaga (2021): panah turun `Penolakan makan menurun` & batang naik **`+14,42%`** (`26 uji klinis · n = 10.009`) (`s03`).
   - `sdor-age-timeline.svg`: Linimasa 3 fase usia horizontal (`0–6 bln On-demand` → `6–12 bln Transisi` → `1 thn+ Peran penuh`) (`s04`).
   - `zero-dessert-calibration.svg`: Piring utama dengan kartu silang Coral ~~`Dessert manis bersama piring utama`~~ diganti pill Teal `Buah segar / lauk akrab` + lencana `AAPD 2025 · WHO 2023` (`s05`).
   - `decision-timer-5to7.svg`: Stopwatch melingkar `tabular-nums` menyoroti zona kelonggaran emosi Teal **`5–7 mnt`** (bila menangis / stres berat) di samping patokan umum `10–15 mnt`, plus stempel dicoret ~~`Tawar-menawar / menu cadangan`~~ (`s06`).
   - `calm-exit-shield.svg`: Diagram perisai emosi `Kursi makan tetap aman` + kartu kalimat tenang `illo-speech.svg` + stempel dicoret ~~`Susu / camilan darurat`~~ (`s07`).
   - `adaptation-curve-chill.svg`: Kurva bukit sementara `Hari 1–3 · Extinction burst` (terhubung tag mikro `Mirip sapih layar Modul 2`) lalu melandai stabil di zona Teal (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `scale`, `check-circle-2`, `trending-down`, `trending-up`, `clock`, `ban`, `timer`, `message-circle`, `shield-check`, `clipboard-list`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| **Division of Responsibility** | *"di-VI-syen of res-pon-si-BI-li-ti"* | Jernih dan mengalir (`s02`) |
| **sDOR** | *"es-dor"* | Akronim ringkas (`s02`) |
| **Ellyn Satter** | *"e-lin SE-ter"* | Pencetus konsep sDOR (`s02`) |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia (`s03`, `s05`) |
| **Elorriaga** | *"e-lo-ri-A-ga"* | Penulis tinjauan 26 uji klinis WHO (`s03`) |
| **on demand** | *"on di-MAND"* | Natural untuk bayi 0–6 bulan (`s04`) |
| **AAPD** | *"a-a-pe-de"* | Pedoman kedokteran gigi anak 2025 (`s05`) |
| **dessert** | *"di-ZERT"* | Diikuti langsung *"manis"* (`s05`) |
| **extinction burst** | *"eks-TING-syen berst"* | Jelas, lembut, tidak menakuti (`s08`) |
| **BAB** | *"be-a-be"* | Ejaan baku Indonesia (`s09`) |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang hangat, tenang, dan melegakan, berbicara akrab kepada **"Bunda dan Ayah"** dan **"orang tua"** mengenai **"si kecil"**.
- **Tempo Target:** Bicara aktif **~136 WPM** (efektif **132,2 WPM** termasuk jeda antar-scene), sedikit melambat (~126 WPM) saat menyebut `+14,42%` (`s03`), tiga fase usia (`s04`), izin berhenti lebih awal di menit kelima sampai ketujuh (`s06`), dan *extinction burst* (`s08`).
- **Dinamika Emosi:**
  - `s01`: Ringan, akrab di *"pesawatnya mau mendarat"*, lalu langsung terasa jernih dan melegakan.
  - `s02`–`s05`: Mengalir terstruktur, meyakinkan pada angka `26 uji klinis` dan `+14,42%`, tegas lembut pada kalibrasi nol *dessert* manis `< 2 tahun`.
  - `s06`–`s07`: Hangat dan sangat protektif pada kenyamanan emosi anak (izin berhenti dini `5–7 menit`).
  - `s08`–`s09`: Menguatkan (*"tanda aturan mulai bekerja, bukan gagal"*) dan mengajak latihan nyata di simulasi skenario.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-4-2/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text TTS-safe bebas markdown, angka mentah, dan simbol)
- **Output Wajib per Scene:** `public/videos/l-4-2/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang hangat, tenang, dan mengalir seperti presenter edukasi parenting yang dekat dengan keseharian keluarga. Tempo sekitar 132 sampai 136 kata per menit dengan jeda bernapas alami antar-paragraf. Buka dengan nada ringan akrab pada kalimat pesawatnya mau mendarat, lalu jaga kejernihan saat menyebut angka dua puluh enam uji klinis, empat belas koma empat dua persen, AAPD dua ribu dua puluh lima, WHO dua ribu dua puluh tiga, menit kelima sampai ketujuh, dan extinction burst. Lafalkan Division of Responsibility, sDOR (es-dor), Ellyn Satter (e-lin SE-ter), Elorriaga (e-lo-ri-A-ga), on demand, dessert (di-ZERT), dan BAB (be-a-be) secara lancar dan ramah telinga."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Peaceful Dinner-Table Acoustic* (**92–98 BPM**), *warm felt piano* + petikan gitar nilon akustik lembut + *soft brush snare* halus.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:45`, `1:54`, `2:43`) & Outro (`3:26–3:32`):** Naik lembut ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s07` & `s08` (perlindungan emosi & *extinction burst*):** Aransemen lebih lapang (piano + bass hangat saja) agar suasana tenang benar-benar terasa.

### Palet SFX Mikro Halus
- `sfx-line-draw.wav`: Goresan garis bersih lembut saat batas peran sDOR ditarik (`s01`–`s02`, `-20 dB`).
- `sfx-wood-pop.wav`: Ketukan marimba hangat untuk tiap kartu tahap usia dan langkah kritis (`-18 dB`).
- `sfx-metric-rise.wav`: Nada naik halus untuk `+14,42%` (`s03`, `-19 dB`).
- `sfx-stamp-soft.wav`: Ketukan lembut saat stempel *dessert* manis, tawar-menawar, & camilan darurat dicoret (`s05`, `s06`, `s07`, `-19 dB`).
- `sfx-timer-chime.wav`: Denting lembut pada jendela `5–7 menit` (`s06`, `-18 dB`).
- `sfx-breath-chime.wav`: Kord lonceng hangat menenangkan saat kurva *extinction burst* melandai (`s08`, `-18 dB`).
- `sfx-soft-whoosh.wav`: Transisi morfik halus (`-22 dB`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter (**467 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-2/vo-script.txt).

### [s01 · 0:00–0:21] Hook Meja Makan: Mengakhiri Tarik-Menarik Kekuasaan *(46 kata)*
[hangat, sedikit teatrikal lembut di kalimat pertama, lalu empatik] Ayo **satu suap lagi**, pesawatnya mau mendarat. Makin keras orang tua **membujuk atau bernegosiasi**, makin kencang pula si kecil **mengunci mulut**. [jeda 0.3s] Di sinilah kita membutuhkan **pembagian peran yang adil**, supaya meja makan berhenti menjadi arena tarik-menarik antara target piring bersih orang tua dan rasa nyaman anak.

### [s02 · 0:21–0:45] Konsep sDOR Ellyn Satter: 3 Tugas Orang Tua vs 2 Tugas Anak *(53 kata)*
[jernih, melegakan] **Pembagian Peran Makan**, atau **Division of Responsibility** dari **Ellyn Satter**, memisahkan tugas dengan jernih. [jeda 0.3s] Orang tua memegang penuh **tiga hal**: **apa** menu bergizinya termasuk satu dua lauk yang sudah akrab, **kapan** jam makannya, dan **di mana** tempat makannya. Anak memegang **dua hal**: **apakah** ia mau makan, dan **seberapa banyak** yang masuk.

### [s03 · 0:45–1:06] Bukti WHO 26 Uji Klinis (Elorriaga 2021): +14,42% *(46 kata)*
[mengalir, meyakinkan] Menghormati wilayah anak adalah inti **pemberian makan responsif**. Tinjauan besar **WHO** dari **dua puluh enam uji klinis** oleh **Elorriaga tahun dua ribu dua puluh satu** mencatat pola makan responsif **menurunkan penolakan** sekaligus meningkatkan **penerimaan makanan dan suapan mandiri** anak hingga **empat belas koma empat dua persen**.

### [s04 · 1:06–1:28] Penyesuaian Tiga Fase Usia sDOR *(50 kata)*
[terstruktur, sedikit melambat pada rentang usia] Pembagian peran ini berkembang bertahap mengikuti **tiga fase usia**. Usia **nol sampai enam bulan** masih mengikuti permintaan bayi atau **on demand**, orang tua hanya menentukan jenis susunya. Usia **enam sampai dua belas bulan** adalah **masa transisi** bersama mulai terstruktur, barulah pada usia **satu tahun ke atas** pembagian peran penuh berlaku.

### [s05 · 1:28–1:54] Kalibrasi Khusus Kidomido: Nol Dessert Manis di Bawah 2 Tahun *(57 kata)*
[jernih, tegas lembut] Ada satu **kalibrasi khusus di Kidomido**. Sebagian buku parenting Barat menaruh **hidangan penutup manis** bersama piring utama agar anak tidak terobsesi makanan manis. Untuk anak **di bawah dua tahun**, Kidomido mengikuti pedoman **dokter gigi anak Amerika tahun dua ribu dua puluh lima** dan **WHO tahun dua ribu dua puluh tiga**: **nol hidangan penutup manis** agar balita tidak menukar lauk utama demi rasa manis.

### [s06 · 1:54–2:24] Sikap Inti Saat Menolak: Netral & Izin Berhenti Lebih Awal Menit 5–7 *(67 kata)*
[tenang, mantap, melegakan] Saat si kecil tetap menolak meski persiapan dasar dari pelajaran sebelumnya sudah rapi, **tiga langkah terakhir** dalam **tujuh langkah meja makan** menjadi penentu. Pertama, **bersikap netral** tanpa tawar-menawar, tanpa ekspresi kecewa, apalagi memasak **menu cadangan** di luar jadwal. [jeda 0.3s] Kedua, di atas patokan umum **sepuluh sampai lima belas menit**, orang tua punya **izin berhenti lebih awal di menit kelima sampai ketujuh** apabila anak tampak menangis atau stres berat.

### [s07 · 2:24–2:43] Melindungi Emosi Anak & Tutup Sesi Tanpa Camilan Darurat *(43 kata)*
[hangat, protektif pada emosi anak] **Izin berhenti lebih awal** ini menjaga kenyamanan emosi anak supaya kursi makan tidak pernah terasa seperti hukuman. Ketiga, tutup sesi dengan **kalimat tenang**, turunkan si kecil tanpa marah, dan tahan diri tidak langsung menyusul dengan **susu atau camilan darurat** sampai jadwal makan berikutnya tiba.

### [s08 · 2:43–3:09] Mengenali Extinction Burst Hari ke-1 sampai ke-3 *(59 kata)*
[empatik, menguatkan] Ada satu fase yang sering membuat orang tua kaget pada **hari pertama sampai ketiga** setelah berhenti memaksa: **protes anak justru bisa melonjak lebih kencang** sementara waktu. Inilah **extinction burst**, mirip fase adaptasi saat menyapih layar di Modul dua. Lonjakan protes ini tanda si kecil sedang menguji apakah aturan baru sungguh konsisten, jadi itu **tanda aturan mulai bekerja, bukan gagal**.

### [s09 · 3:09–3:32] Penutup, Simulasi Skenario & Jembatan ke Lesson 4.3 *(46 kata)*
[hangat, bersahabat] Kunci melewati fase ini adalah **hadir tenang** dan **mengobrol santai** di luar hitungan suapan. Coba uji refleks respons Bunda dan Ayah lewat **simulasi skenario meja makan** di bawah bacaan ini, lalu di **Lesson empat titik tiga** kita belajar mencatat **pola makan dan skala buang air besar harian** anak.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy → `s02` Off-white → `s03` Dark Navy → `s04` Off-white → `s05` Deep Teal → `s06` Dark Navy → `s07` Deep Slate → `s08` Off-white → `s09` Dark Navy. *(0 permukaan sama berurutan, ≥ 2–3 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` · Hook Meja Makan: Mengakhiri Tarik-Menarik Kekuasaan
- **Timing & Act:** `0:00–0:21` (`21s` · frame `0–630`) · Act 1: Mengakhiri Adu Kuat & Batas Peran
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.16`, kanan).
  3. Kedalaman: Angka hantu `"04.2"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Atas (`y: 72px`): pill `MODUL 4 · 4.2` (`#12977A`, teks putih) + `logo-mark.svg` (kanan atas).
  - Tengah (`y: 235–685`): `tug-of-war-spoon.svg`: dua panah tarik-menarik Coral di atas `illo-bowl.svg` (tanpa wajah manusia) dengan balon dialog `"Satu suap lagi, pesawatnya mau mendarat"` yang memudar saat garis batas Teal membelah tengah.
  - Bawah (`y: 755–885`): slab pill miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Pembagian peran makan yang adil`**.
- **Visual Hero:** Garis vertikal bercahaya Teal melesat memutus panah tarik-menarik menjadi simbol neraca seimbang (`scale`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Ayo satu suap lagi, pesawatnya mau mendarat. Makin keras orang tua membujuk atau bernegosiasi, makin kencang pula si kecil mengunci mulut"* → Dua panah Coral bergetar saling tarik di atas mangkuk.
  - Saat VO: *"pembagian peran yang adil, supaya meja makan berhenti menjadi arena tarik-menarik"* → Garis Teal membelah tengah, stempel `"Target piring bersih"` dicoret rapi, slab judul mengunci.
- **Detail Visual Pelengkap:** 3 chip mini pratinjau di kaki bawah (`sDOR & 3 fase usia` · `Nol dessert < 2 thn` · `Izin 5–7 mnt & extinction burst`).
- **Sitasi Mikro di Layar:** Tidak ada (hook pembuka Lesson `4.2`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.03`. **Transisi keluar (`20.2s–21.0s`):** garis vertikal Teal membelah layar ke kiri dan kanan seperti pintu geser membuka kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** BGM `92–98 BPM`; `sfx-line-draw.wav`; `sfx-soft-whoosh.wav` ke `s02`.

---

### Scene `s02` · Konsep sDOR Ellyn Satter: 3 Tugas Orang Tua vs 2 Tugas Anak
- **Timing & Act:** `0:21–0:45` (`24s` · frame `630–1350`) · Act 1: Peta Pembagian Tanggung Jawab
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Split Wash: Navy tint `#E8EBF2` di separuh kiri + Teal tint `#D5F1E8` di separuh kanan (`opacity 0.55`).
  3. Kedalaman: Teks hantu `"sDOR"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Division of Responsibility (sDOR) dari Ellyn Satter`**.
  - Tengah (`y: 220–870`): `sdor-split-board.svg` (2 kartu besar simetris `780×610px`, gap `60px`, nol left-border stripe):
    - **Kartu Kiri (Navy `#1A2744`, badge `Wilayah orang tua · 3 hal`):**
      1. **`Apa (What)`**: *Menu bergizi + 1–2 lauk akrab*.
      2. **`Kapan (When)`**: *Jam makan dan selingan*.
      3. **`Di mana (Where)`**: *Tempat makan yang tenang*.
    - **Kartu Kanan (Putih beraksen Teal `#12977A`, badge `Wilayah anak · 2 hal`):**
      1. **`Apakah (Whether)`**: *Mau mencicipi atau belum hari ini*.
      2. **`Seberapa banyak (How much)`**: *Sesuai sinyal lapar dan kenyang*.
- **Visual Hero:** Papan dua sisi yang menyala bergantian mengikuti fokus VO lalu sejajar penuh di akhir scene.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Division of Responsibility dari Ellyn Satter"* → Judul & garis pembatas vertikal menyala.
  - Saat VO: *"apa menu bergizinya termasuk satu dua lauk yang sudah akrab, kapan jam makannya, dan di mana tempat makannya"* → 3 baris Kartu Kiri menyala berurutan.
  - Saat VO: *"apakah ia mau makan, dan seberapa banyak yang masuk"* → 2 baris Kartu Kanan menyala berurutan.
- **Detail Visual Pelengkap:** Kutipan mikro Ellyn Satter Institute (`"Adult's job: what, when, where · Child's job: whether & how much"`) tampil bersih di kaki kedua kartu.
- **Sitasi Mikro di Layar:** `Sumber: Ellyn Satter Institute (The Satter Division of Responsibility in Feeding, 2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`44.2s–45.0s`):** Kartu Kiri Navy meluas memenuhi panggung menjadi Dark Navy `s03`.
- **Cue Musik & SFX:** 3 ketukan + 2 ketukan `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s03`.

---

### Scene `s03` · Bukti WHO 26 Uji Klinis (Elorriaga 2021): +14,42%
- **Timing & Act:** `0:45–1:06` (`21s` · frame `1350–1980`) · Act 2: Bukti Ilmiah & Tahapan Usia
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Tekstur: Grid teknik halus Slate `#45557A` (`opacity 0.22`).
  3. Kedalaman: Angka hantu `"26 RCT"` (`Fredoka 700 tabular-nums`, `310px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`Tinjauan besar WHO dari 26 uji klinis (Elorriaga, 2021)`**.
  - Tengah (`y: 235–720`): `rf-evidence-twinbars.svg` (2 kartu putih besar berdampingan `775×465px`, `rx: 22px`, nol left-border stripe):
    - **Kartu Kiri (chip `#FFE4E0`, ikon `trending-down`):** **`Penolakan makan menurun`**, sub-metrik `MD −0,69 (IK 95% −1,28 s.d. −0,09) · 3 RCT (n = 458)`.
    - **Kartu Kanan (chip `#D5F1E8`, ikon `trending-up`):** angka raksasa `Fredoka 700 tabular-nums · 88px` Teal **`+14,42%`**, **`Penerimaan & suapan makan mandiri naik`**, sub-metrik `n = 10.009 anak (6–23 bln) · IK 95% 6,45%–22,39%`.
  - Bawah (`y: 765–885`): pita 3 simpul timbal balik (`Isyarat anak → Respons suportif → Self-regulation · Pérez-Escamilla 2021`).
- **Visual Hero:** Counter `+14,42%` yang menanjak halus bersama batang perbandingan di Kartu Kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Tinjauan besar WHO dari dua puluh enam uji klinis oleh Elorriaga tahun dua ribu dua puluh satu"* → Header & badge `26 RCT · n = 10.009` menyala.
  - Saat VO: *"menurunkan penolakan"* → Kartu Kiri animasi panah turun menyala.
  - Saat VO: *"meningkatkan penerimaan makanan dan suapan mandiri anak hingga empat belas koma empat dua persen"* → Kartu Kanan & angka **`+14,42%`** menyala penuh.
- **Detail Visual Pelengkap:** Pita bawah `Pérez-Escamilla et al. (2021)` menampilkan mekanisme belajar *self-regulation* anak.
- **Sitasi Mikro di Layar:** `Sumber: WHO Guideline (2023); Elorriaga et al. (2021, 26 RCT, n = 10.009); Pérez-Escamilla et al. (2021)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan mikro kiri ke kanan. **Transisi keluar (`1:05.2–1:06.0`):** tiga simpul di pita bawah memanjang horizontal berubah menjadi linimasa 3 fase usia di kanvas Off-white `s04`.
- **Cue Musik & SFX:** `sfx-wood-pop.wav`; `sfx-metric-rise.wav` pada `+14,42%`; `sfx-soft-whoosh.wav` ke `s04`.

---

### Scene `s04` · Penyesuaian Tiga Fase Usia sDOR
- **Timing & Act:** `1:06–1:28` (`22s` · frame `1980–2640`) · Act 2: Penyesuaian Bertahap Sesuai Usia
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Kedalaman: Teks hantu `"3 FASE"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 82px`): slab pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Penyesuaian pembagian peran di tiga fase usia`**.
  - Tengah (`y: 235–835`): `sdor-age-timeline.svg`: 3 kartu tahap usia sejajar terhubung panah horizontal (`520×555px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **`0–6 bulan`** (Border `#5B6B8F`, chip `#E8EBF2`): **`On demand`** → *Mengikuti permintaan bayi; orang tua hanya menentukan jenis susunya (What)*.
    2. **`6–12 bulan`** (Border `#FCBF10`, chip `#FFF2C7`): **`Masa transisi bersama`** → *Sebagian on demand, sebagian mulai jadwal MPASI terstruktur*.
    3. **`1 tahun ke atas`** (Border `#12977A`, chip `#D5F1E8`): **`Pembagian peran penuh`** → *Orang tua pegang Apa, Kapan, Di mana; anak pegang Apakah & Seberapa banyak*.
- **Visual Hero:** *Scrubber* garis usia yang bergerak menyalakan tiap fase berurutan dari kiri ke kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Usia nol sampai enam bulan masih mengikuti permintaan bayi atau on demand, orang tua hanya menentukan jenis susunya"* → Kartu `0–6 bulan` menyala.
  - Saat VO: *"Usia enam sampai dua belas bulan adalah masa transisi bersama mulai terstruktur"* → *Scrubber* bergeser ke Kartu `6–12 bulan`.
  - Saat VO: *"usia satu tahun ke atas pembagian peran penuh berlaku"* → Kartu `1 tahun ke atas` mengunci Teal terang.
- **Detail Visual Pelengkap:** Sub-tag mikro di bawah tiap kartu merinci tanggung jawab (`Hanya What` → `Transisi What/When/Where` → `Penuh 3 vs 2 peran`).
- **Sitasi Mikro di Layar:** `Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`1:27.2–1:28.0`):** Kartu 3 melebar menyapu layar menjadi Color-block Deep Teal `s05`.
- **Cue Musik & SFX:** 3× `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s05`.

---

### Scene `s05` · Kalibrasi Khusus Kidomido: Nol Dessert Manis di Bawah 2 Tahun
- **Timing & Act:** `1:28–1:54` (`26s` · frame `2640–3420`) · Act 2: Kalibrasi Khusus Kidomido `< 2 Tahun`
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Kedalaman: Angka hantu `"< 2 THN"` (`Fredoka 700 tabular-nums`, `250px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 80px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Kalibrasi Kidomido: nol dessert manis di bawah 2 tahun`**.
  - Tengah (`y: 230–865`): `zero-dessert-calibration.svg`: 2 kartu putih sejajar (`775×605px`, `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#FF5757`, ikon `ban`):** **`Sebagian buku Barat (anak lebih besar)`** → ilustrasi piring + dessert manis dicoret tegas Coral ~~`Hidangan penutup manis bersama piring utama`~~ → risiko: *Balita menukar lauk utama demi rasa manis*.
    - **Kartu Kanan (Border `#12977A`, `illo-bowl.svg`):** **`Kalibrasi Kidomido (< 2 tahun)`** → badge **`AAPD 2025`** + **`WHO 2023`** → pill Teal besar **`Nol gula tambahan · Nol dessert manis`** · pendamping aman: *Buah segar potong aman atau 1–2 lauk akrab*.
- **Visual Hero:** Animasi coretan tegas pada kartu dessert manis di kiri sambil 2 lencana `AAPD 2025` dan `WHO 2023` mengunci piring gizi di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Sebagian buku parenting Barat menaruh hidangan penutup manis bersama piring utama"* → Kartu Kiri muncul.
  - Saat VO: *"Untuk anak di bawah dua tahun, Kidomido mengikuti pedoman dokter gigi anak Amerika tahun dua ribu dua puluh lima dan WHO tahun dua ribu dua puluh tiga"* → Lencana `AAPD 2025` & `WHO 2023` memantul di Kartu Kanan.
  - Saat VO: *"nol hidangan penutup manis agar balita tidak menukar lauk utama demi rasa manis"* → Stempel dessert manis dicoret rapi; piring lauk utama + buah segar menyala Teal.
- **Detail Visual Pelengkap:** Sub-note mikro `Detail nutrisi ramah gigi & nol gula tambahan dibahas lanjut di Lesson 4.5`.
- **Sitasi Mikro di Layar:** `Sumber: AAPD Policy on Early Childhood Caries (2025); WHO Complementary Feeding Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`1:53.2–1:54.0`):** ikon `illo-bowl.svg` melayang ke tengah membuka panggung gelap Dark Navy `s06`.
- **Cue Musik & SFX:** `sfx-stamp-soft.wav` saat mencoret dessert manis; `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s06`.

---

### Scene `s06` · Sikap Inti Saat Menolak: Netral & Izin Berhenti Lebih Awal Menit 5–7
- **Timing & Act:** `1:54–2:24` (`30s` · frame `3420–4320`) · Act 3: Langkah Kritis 5–7 Saat Anak Menolak
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Star Yellow `#FCBF10` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.16`, kanan).
  3. Kedalaman: Angka hantu `"5–7 MNT"` (`Fredoka 700 tabular-nums`, `260px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Sikap inti saat anak menolak makan`**.
  - Kiri (`x: 120–810, y: 230–860`): `decision-timer-5to7.svg`: stopwatch melingkar menampilkan patokan umum `10–15 mnt` (Star Yellow lembut) dan **sorotan baru Teal bersinar `5–7 mnt`** bertuliskan **`Izin berhenti lebih awal bila stres berat`**.
  - Kanan (`x: 870–1800, y: 230–860`): 2 kartu vertikal (`#1A2744`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (Border `#FF5757`):** **`1. Bersikap netral tanpa tawar-menawar`** → 3 stempel Coral dicoret: ~~`Tawar-menawar`~~ · ~~`Raut kecewa`~~ · ~~`Masak menu cadangan`~~.
    2. **Kartu 2 (Border `#12977A`):** **`2. Izin stop dini di menit ke-5 sampai ke-7`** → *Apabila si kecil tampak menangis keras atau stres berat (di atas patokan umum 10–15 menit)*.
- **Visual Hero:** Stopwatch melingkar menyorot jendela waktu `5–7 menit` yang memberi kelegaan emosional bagi orang tua.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"tiga langkah terakhir dalam tujuh langkah meja makan menjadi penentu"* → Sub-tag `Protokol 7 langkah Kidomido · Fokus langkah 5–7` menyala di atas.
  - Saat VO: *"bersikap netral tanpa tawar-menawar, tanpa ekspresi kecewa, apalagi memasak menu cadangan di luar jadwal"* → Kartu 1 & 3 coretan Coral menyala berurutan.
  - Saat VO: *"di atas patokan umum sepuluh sampai lima belas menit, orang tua punya izin berhenti lebih awal di menit kelima sampai ketujuh apabila anak tampak menangis atau stres berat"* → Sektor Teal `5–7 mnt` di stopwatch & Kartu 2 menyala terang.
- **Detail Visual Pelengkap:** Penanda mikro `Selaras IDAI (2015, 2016) & Ellyn Satter Institute (2026)` tampil rapi di bawah stopwatch.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2015 & 2016) · Ellyn Satter Institute (2026)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`2:23.2–2:24.0`):** sektor Teal `5–7 mnt` meluas menjadi perisai ketenangan di atas Deep Slate `s07`.
- **Cue Musik & SFX:** `sfx-stamp-soft.wav`; `sfx-timer-chime.wav` pada `5–7 mnt`; `sfx-soft-whoosh.wav` ke `s07`.

---

### Scene `s07` · Melindungi Emosi Anak & Tutup Sesi Tanpa Camilan Darurat
- **Timing & Act:** `2:24–2:43` (`19s` · frame `4320–4890`) · Act 3: Menjaga Kenyamanan Emosi & Langkah Penutup
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Slate `#45557A`.
  2. Pattern: Garis geometris halus putih (`opacity 0.08`).
  3. Kedalaman: Teks hantu `"AMAN"` (`Fredoka 700`, `280px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 80px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`Melindungi kenyamanan emosi dan menutup sesi dengan tenang`**.
  - Tengah (`y: 230–865`): `calm-exit-shield.svg`: 2 kartu putih berdampingan (`775×600px`, `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (`illo-heart.svg` + `illo-speech.svg`):** **`Kursi makan bukan tempat hukuman`** → contoh skrip ringan: *"Oke, makan siangnya selesai ya. Kita makan lagi di jam selingan sore."*
    - **Kartu Kanan (Border `#FF5757`):** **`Tahan diri tanpa camilan darurat`** → stempel Coral dicoret ~~`Langsung beri susu / camilan darurat`~~ → pill Teal **`Tunggu jadwal makan berikutnya`** *(air putih bila haus)*.
- **Visual Hero:** Gelembung kalimat penutup tenang di kiri dan coretan rapi pada susu/camilan darurat di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"menjaga kenyamanan emosi anak supaya kursi makan tidak pernah terasa seperti hukuman"* → Kartu Kiri & ikon `illo-heart.svg` berdenyut lembut.
  - Saat VO: *"Ketiga, tutup sesi dengan kalimat tenang, turunkan si kecil tanpa marah"* → Gelembung contoh skrip netral muncul.
  - Saat VO: *"tahan diri tidak langsung menyusul dengan susu atau camilan darurat sampai jadwal makan berikutnya tiba"* → Stempel susu/camilan darurat dicoret, pill Teal `Jadwal berikutnya` menyala.
- **Detail Visual Pelengkap:** Chip kecil `Air putih tetap boleh diberikan bila si kecil haus`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2015) · Ellyn Satter Institute (2026)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:42.2–2:43.0`):** panah `Jadwal berikutnya` memanjang menjadi sumbu kurva *extinction burst* di kanvas Off-white `s08`.
- **Cue Musik & SFX:** Aransemen piano + bass hangat; `sfx-stamp-soft.wav`; `sfx-soft-whoosh.wav` ke `s08`.

---

### Scene `s08` · Mengenali Extinction Burst Hari ke-1 sampai ke-3
- **Timing & Act:** `2:43–3:09` (`26s` · frame `4890–5670`) · Act 4: Fase Adaptasi Hari 1–3
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Halo: Lingkaran lembut Teal tint `#D5F1E8` (`radius 360px`, kanan) + Star Yellow tint `#FFF2C7` (`opacity 0.55`, kiri).
  3. Kedalaman: Teks hantu `"HARI 1–3"` (`Fredoka 700 tabular-nums`, `260px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Extinction burst: lonjakan protes hari ke-1 sampai ke-3`**.
  - Kiri (`x: 110–1060, y: 235–870`): `adaptation-curve-chill.svg`: grafik kurva bezier dengan *scrubber* penanda hari:
    - Puncak sementara Star Yellow: **`Hari 1–3 · Protes melonjak sementara`** (*Extinction burst*).
    - Turunan mulus ke garis Teal: **`Hari 4+ · Aturan baru mulai bekerja & ritme tenang terbentuk`**.
  - Kanan (`x: 1110–1810, y: 235–870`): kartu penenang putih (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#12977A`, nol left-border stripe):
    - Tag pengait Modul 2: **`Mirip adaptasi sapih layar di Modul 2`**.
    - Pesan inti besar Teal: **`Tanda aturan mulai bekerja, bukan gagal`** + `illo-heart.svg`.
- **Visual Hero:** *Scrubber* meluncur menaiki puncak sementara `Hari 1–3` lalu turun stabil ke jalur datar Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"pada hari pertama sampai ketiga setelah berhenti memaksa: protes anak justru bisa melonjak lebih kencang sementara waktu"* → *Scrubber* mendaki bukit Star Yellow `Hari 1–3`.
  - Saat VO: *"Inilah extinction burst, mirip fase adaptasi saat menyapih layar di Modul dua"* → Label `Extinction burst` & tag Modul 2 menyala.
  - Saat VO: *"menguji apakah aturan baru sungguh konsisten, jadi itu tanda aturan mulai bekerja, bukan gagal"* → *Scrubber* melandai mulus ke garis Teal; kartu kanan menyala penuh.
- **Detail Visual Pelengkap:** Anotasi kecil di puncak bukit `Anak menguji konsistensi bebas paksaan & bebas bujukan (Ellyn Satter Institute, 2026)`.
- **Sitasi Mikro di Layar:** `Sumber: Ellyn Satter Institute (Feeding At Every Age, 2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`3:08.2–3:09.0`):** garis datar Teal di kanan membuka panggung penutup Dark Navy `s09`.
- **Cue Musik & SFX:** `sfx-breath-chime.wav` saat kurva melandai ke Teal; `sfx-soft-whoosh.wav` ke `s09`.

---

### Scene `s09` · Penutup, Simulasi Skenario & Jembatan ke Lesson 4.3
- **Timing & Act:** `3:09–3:32` (`23s` · frame `5670–6360`) · Act 4: Latihan Skenario & Jembatan Lesson 4.3
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Kedalaman: Teks hantu `"4.3 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 104px`): `logo-mark.svg` Kidomido.
  - Tengah-atas (`y: 225–430`): kartu prinsip tenang `#0F1A30` (`border 2px solid #12977A`, `rx: 22px`, `illo-speech.svg`): **`Hadir tenang dan mengobrol santai di luar hitungan suapan`** *(contoh: "Hari ini warna labunya cerah ya.")*.
  - Tengah-bawah (`y: 495–835`): 2 kartu langkah sejajar (`770×310px`, `rx: 24px`, nol left-border stripe):
    - Kiri (`#0E7C64`, teks putih, ikon `message-circle`): **`Uji refleks di simulasi skenario meja makan`** (`Tepat di bawah bacaan Lesson 4.2`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`, ikon `clipboard-list`): **`Lanjut ke Lesson 4.3 →`**: *Mencatat pola makan dan skala BAB harian anak (mBSFS-C)*.
- **Visual Hero:** Kartu skenario menyala hangat lalu fokus mengalir ke kartu pratinjau Lesson `4.3`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"hadir tenang dan mengobrol santai di luar hitungan suapan"* → Kartu prinsip atas & contoh kalimat hangat menyala.
  - Saat VO: *"simulasi skenario meja makan di bawah bacaan ini"* → Kartu Kiri menyala terang.
  - Saat VO: *"Lesson empat titik tiga kita belajar mencatat pola makan dan skala buang air besar harian anak"* → Kartu Kanan `Lesson 4.3` menyala dengan tag `Food Journaling · mBSFS-C`; hold bersih `2.5s`.
- **Detail Visual Pelengkap:** Tag mikro `Food Journaling 7 hari · Skala BAB mBSFS-C` melengkapi kartu kanan.
- **Sitasi Mikro di Layar:** Tidak ada (penutup & jembatan ke Lesson `4.3`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.02→1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `3:26.0` BGM swell ke `0.36`, resolve chord & fade out di `3:30.5–3:32.0`; `sfx-breath-chime.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Pembagian Peran Makan (**sDOR**): orang tua = *apa, kapan, di mana*; anak = *apakah, seberapa banyak* (`s02`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-sdor`) (`edukasi_klinis`) |
| Tinjauan besar **WHO 26 uji klinis** (**Elorriaga et al., 2021**): menurunkan penolakan (`MD −0,69`) dan meningkatkan penerimaan/suapan mandiri hingga **`+14,42%`** (`s03`) | 100% cocok (`04-02` & `M4-C02`) | **Elorriaga et al. (2021)** (SRMA WHO, `n = 10.009`) & **WHO Guideline (2023)** |
| Penyesuaian **3 fase usia sDOR**: `0–6 bln` (*on demand*, hanya *what*), `6–12 bln` (masa transisi bersama), `1 tahun ke atas` (pembagian peran penuh) (`s04`) | 100% cocok (`04-02` & `M4-C02`) | **Ellyn Satter Institute (2026)** (`satter-2026-feeding-ages`) (`edukasi_klinis`) |
| Kalibrasi Kidomido: **nol *dessert* manis di bawah 2 tahun** mengikuti **AAPD (2025)** & **WHO (2023)** (`s05`) | 100% cocok (`04-02` & `M4-C02`) | **AAPD ECC Policy (2025)** & **WHO Guideline (2023)** (`pedoman`) |
| Sikap netral tanpa tawar-menawar/menu cadangan, **izin berhenti dini di menit ke-5–7 bila menangis/stres berat** (di atas patokan `10–15 mnt`), tutup netral tanpa camilan darurat, dan ***extinction burst* hari 1–3** (`s06`–`s08`) | 100% cocok (`04-02` & `M4-C02`) | **IDAI (2015 & 2016)** & **Ellyn Satter Institute (2026)** (`edukasi_klinis`) |

### Daftar Larangan (Do Not Say / Do Not Show · Wajib Dipatuhi)
- **Dilarang** mengulang Langkah 1–4 dari Lesson `4.1` (jeda 2–3 jam air putih, bebas layar, porsi kecil) atau mengulang cek dilepeh suhu/gusi dari Lesson `2.1`.
- **Dilarang** menempel blok 3 tanda umum rujukan dokter + batas 2 minggu (milik eksklusif Lesson `5.1`).
- **Dilarang** menyebut "7 Langkah" sebagai pedoman resmi bernama "7 Langkah WHO"; selalu posisikan sebagai alur praktis Kidomido.
- **Dilarang** menganjurkan *dessert* manis bersama makan utama pada anak `< 2 tahun`, atau menerapkan jadwal kaku pada bayi `0–6 bulan`.
- **Dilarang** menyebut merek komersial atau menampilkan maskot, wajah manusia, emoji, generative raster image, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-2.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-tengah dan Star Yellow `#FCBF10` di kiri-bawah; angka hantu `"sDOR"` (`Fredoka 700`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · 4.2"`
  - Judul besar 2 baris (`Fredoka 700 · 80px`, putih, *sentence case*): `"Pembagian peran (sDOR)"` / slab pill miring `-2.5deg` Teal `#12977A` `"saat anak menolak makan"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"3 tugas orang tua vs 2 tugas anak · Izin 5–7 mnt · Extinction burst"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Diagram papan belah dua (`Orang tua: Apa · Kapan · Di mana` vs `Anak: Apakah · Seberapa banyak`) dengan lencana `+14,42%` (nol wajah/maskot, nol emoji).

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-02-sdor-protokol-7-langkah.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:21" label="Pembagian peran sDOR: 3 tugas orang tua vs 2 tugas anak" />` | Apa, Kapan, Di mana vs Apakah, Seberapa banyak | `## Pembagian Peran Makan (sDOR) & Responsive Feeding` |
| `<Timestamp t="0:45" label="Bukti 26 uji klinis WHO (Elorriaga 2021): +14,42%" />` | Penurunan penolakan & makan mandiri | Paragraf *Responsive Feeding* |
| `<Timestamp t="1:06" label="Penyesuaian tiga fase usia sDOR (0–6, 6–12, 1+ thn)" />` | On demand → transisi → penuh | `### Penyesuaian sDOR Sesuai Tahap Usia Anak` |
| `<Timestamp t="1:28" label="Kalibrasi Kidomido: nol dessert manis di bawah 2 tahun" />` | Selaras AAPD (2025) & WHO (2023) | `<Callout type="warning" title="Kalibrasi Penting Kidomido...">` |
| `<Timestamp t="1:54" label="Sikap netral & izin berhenti lebih awal di menit 5–7" />` | Fokus langkah kritis 5–7 & perlindungan emosi | `## Protokol 7 Langkah Meja Makan Kidomido` |
| `<Timestamp t="2:43" label="Mengenali extinction burst di hari ke-1 sampai ke-3" />` | Lonjakan protes sementara = tanda aturan bekerja | `## Menghadapi Extinction Burst di Hari-Hari Pertama` |
