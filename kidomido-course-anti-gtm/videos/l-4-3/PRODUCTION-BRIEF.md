# Production Brief — Lesson 4.3: Food Journaling & Skala BAB mBSFS-C (`l-4-3`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-3` · Modul 4 — Lesson `4.3`: **Food Journaling & Skala BAB mBSFS-C** |
| **Sumber MDX & Evidence** | [04-03-food-journaling-mbsfs.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-03-food-journaling-mbsfs.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C03`) · Acuan Visual: [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/STORYBOARD.md) |
| **Target Durasi** | **4:30** (`270 detik` · `8.100 frame` pada 30 fps) |
| **Jumlah Kata VO** | **579 kata** (`videos/l-4-3/vo-script.txt`) · Ritme **128,7 WPM** |
| **Jumlah Scene** | **10 scene** (`s01`–`s10`) dalam 5 Act |
| **Arc Emosi** | **Relasi Empatik Ingatan Kabur di Ruang Dokter** (`s01`) → **Kejernihan Anatomi Jurnal 3 Lapis & Jendela 48–72 Jam** (`s02–s04`) → **Presisi Ilmiah mBSFS-C 5 Tipe & Kalibrasi Usia ICC** (`s05–s07`) → **Berdaya Evaluasi 7 Hari & Tahu Kapan ke Sp.A** (`s08–s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Lapis 1 Asupan, Ideal Tipe 3 & Pengamat Dewasa** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Ingatan Kabur & Larangan Pantang Mandiri** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Jendela 48–72 Jam & Lapis 3 Perilaku** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Lapis 2 Fisik/BAB & Data Psikometrik** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Anak 3–5 Thn Tak Reliabel & Tanda Rujukan Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua visual tinja pada mBSFS-C digambar sebagai **ikon medis flat-vector geometris yang bersih, higienis, dan objektif** (tanpa kartun menjijikkan, tanpa wajah/mata). Semua kategori kartu memakai **ikon Lucide (stroke `2px`) di chip tint-100** atau **slab pill badge miring**. Zero merek komersial.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s10`).
   - `illo-journal.svg` — Buku catatan *Food Journal* harian (`s01`, `s08`).
   - `illo-potty.svg` — Simbol higienis pencatatan pola BAB (`s05`, `s07`).
   - `illo-bowl.svg` — Simbol porsi makan & durasi Lapis 1 (`s02`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-3`):**
   - `memory-fog-vs-journal.svg` — Awan ingatan samar (`"kayaknya nggak makan apa-apa"`) berubah jernih menjadi grid 7 kolom `Food Journal` (`s01`).
   - `journal-layer1-strip.svg` — Kartu tabel mikro Lapis 1 (jam, durasi `>30 mnt`, menu/tekstur, `%` habis, meteran susu/camilan pendeteksi *grazing*) (`s02`).
   - `apss-window-72h.svg` — Garis waktu 3 hari (`Hari 1 Paparan` → `48–72 Jam Reaksi Saluran Cerna` → `Uji Eliminasi–Provokasi Dokter`) + meteran tes penunjang `25%` + stempel larangan pantang mandiri (`s03`).
   - `kerzner-4styles-matrix.svg` — Diagram matriks Kerzner (2015): 3 perilaku anak (*limited appetite, selective intake, fear of feeding*) + 4 kartu gaya pengasuh (*responsive, controlling, indulgent, neglectful*) (`s04`).
   - `bsfs-7to5-filter.svg` — Animasi penyederhanaan Skala Bristol dewasa `7 tipe` → menghapus Tipe 3 & Tipe 5 dewasa → menyisakan **`5 Tipe mBSFS-C`** bersih (`s05`).
   - `icc-reliability-chart.svg` — Grafik batang horizontal proporsional persis berbasis **ICC** (`Chumpitazi 2010` Dewasa `0,87` & `0,85`; `Lane 2011` Anak 3–18 thn dibacakan `0,79` & tanpa dibacakan `0,62`; Anak 3–5 thn tanpa dibacakan `0,16` merah) dengan garis ambang putus-putus **`0,70`** (`s06`).
   - `mbsfs-5types-clean.svg` — 5 kartu medis flat-vector bersih Tipe `1–5` dalam 3 zona warna (`1–2` Coral/Yellow konstipasi, `3` Teal ideal, `4–5` Slate/Crimson lembek–cair) (`s07`).
   - `weekly-review-export.svg` — Panel evaluasi 7 hari (`1 menit/sesi` → `10 menit akhir pekan`) dengan tombol pill `Ekspor CSV` & `Cetak PDF` (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `clipboard-list`, `clock`, `milk`, `activity`, `shield-alert`, `users`, `sliders`, `bar-chart-2`, `check-circle-2`, `download`, `file-text`, `stethoscope`, `sparkles`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **Food Journal / Food Journaling** | *"fud jur-nal"* / *"fud jur-na-ling"* | Jelas dan natural |
| **grazing** | *"grei-zing"* | Sama konsisten dengan Lesson `4.1` |
| **Goday** | *"go-dai"* | Penulis konsensus PFD 2019 |
| **IDAI** | *"i-da-i"* | Ikatan Dokter Anak Indonesia |
| **Badriul Hegar** | *"ba-dri-ul he-gar"* | Profesor gastroenterologi anak IDAI |
| **Kerzner** | *"kerz-ner"* | Penulis kerangka klinis 2015 |
| **responsive, controlling, indulgent, neglectful** | *"res-pon-sif, kon-tro-ling, in-dal-jen, ne-glek-ful"* | Pelan dan terpisah jelas dengan koma |
| **Modified Bristol Stool Form Scale for Children** | *"mo-di-fait bris-tol stul form skel for cil-dren"* | Baca mengalir tenang, diikuti `"atau em-be-es-ef-es-se"` |
| **mBSFS-C** | *"em-be-es-ef-es-se"* | Ejaan huruf Indonesia yang seragam |
| **Lane** | *"lein"* | Penulis studi validasi 2011 |
| **ICC** | *"ai-si-si"* | *Intraclass Correlation Coefficient* (BUKAN kappa!) |
| **Chumpitazi** | *"cam-pi-ta-zi"* | Penulis studi reliabilitas pengamat dewasa 2010 |
| **BAB** | *"be-a-be"* | Ejaan baku Indonesia |
| **CSV / PDF** | *"se-es-ve"* / *"pe-de-ef"* | Ejaan baku Indonesia |
| **Food Chaining** | *"fud cei-ning"* | Jembatan ke Lesson `4.4` |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Pendamping analitis yang hangat, menenangkan, dan objektif — mengubah rasa cemas dan kebingungan orang tua menjadi kejelasan data yang rapi tanpa terdengar kaku atau klinis dingin.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **128,7 WPM** — jernih dan tertata; perlambat halus (~120 WPM) di `s03` (`48 sampai 72 jam`, `25 persen`, larangan pantang sendiri) dan `s06` (seluruh deretan angka **ICC**: `0,62`, `0,79`, `0,16`, `0,85 sampai 0,87`, batas usia `6 tahun ke atas`) agar penonton menangkap presisi angka dengan mudah.
- **Dinamika Emosi:**
  - `s01`: Hangat, sangat *relatable* (*"perasaan seperti tidak makan apa-apa"*).
  - `s02–s04`: Terstruktur rapi seperti membuka tiga laci data satu per satu, tegas lembut pada batas larangan pantang diet sendiri.
  - `s05–s07`: Presisi ilmiah namun mudah dicerna, melegakan saat menegaskan orang tua-lah yang mencatat mBSFS-C untuk batita `< 6 tahun`.
  - `s08–s10`: Ringan, praktis (*"cukup satu menit tiap selesai makan"*), optimis menuju Lesson `4.4`.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-4-3/vo-script.txt \
  --out videos/l-4-3/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang hangat, jernih, tenang, dan objektif untuk orang tua Indonesia. Tempo sekitar 129 kata per menit, sedikit lebih pelan dan sangat jelas saat membacakan angka 48 sampai 72 jam, 25 persen, 310 anak, serta skor ICC 0,62, 0,79, 0,16, dan 0,85 sampai 0,87. Eja akronim dengan konsisten: IDAI (i-da-i), BAB (be-a-be), mBSFS-C (em-be-es-ef-es-se), ICC (ai-si-si), CSV (se-es-ve), PDF (pe-de-ef), KIA (ka-i-a). Lafalkan Food Journal, grazing, responsive, controlling, indulgent, neglectful, Modified Bristol Stool Form Scale for Children, dan Food Chaining dengan natural."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Clean Detective Clarity* — **96–102 BPM**, *soft plucked marimba* + *warm Rhodes / felt piano* + bass bulat lembut + *light click groove* yang memberi rasa rapi, terorganisasi, dan tenang seperti menata buku catatan.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:24`, `1:48`, `3:25`) & Outro (`4:25–4:30`):** Naik halus ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s06` (grafik validasi ICC):** Tipiskan instrumen ritmis agar angka desimal ICC terdengar sejernih kristal.

### Palet SFX Mikro Halus
- `sfx-page-turn.wav` — Balik halaman buku catatan sangat halus saat membuka jurnal (`s01`, `s08`, `-19 dB`).
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk Lapis 1–3, 4 gaya Kerzner, & 5 tipe mBSFS-C (`-18 dB`).
- `sfx-timeline-ping.wav` — Ping sonar lembut untuk jejak `Hari 1 → 48–72 Jam` (`s03`, `-19 dB`).
- `sfx-stamp-soft.wav` — Klik datar saat larangan pantang mandiri & penghapusan Tipe 3/5 dewasa terkunci (`s03`, `s05`, `-18 dB`).
- `sfx-bar-slide.wav` — Geser batang halus untuk grafik ICC (`s06`, `-20 dB`).
- `sfx-check-bell.wav` — Denting hangat saat evaluasi 7 hari & tombol ekspor PDF menyala (`s08`, `-16 dB`).
- `sfx-soft-whoosh.wav` — Transisi morfik sangat halus (`-22 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-3/vo-script.txt).

### [s01 · 0:00–0:24] Pembuka — Ingatan Kabur vs Data Emas 7 Hari *(51 kata)*
`[hangat, relatable, senyum pengertian]`  
Tiga hari terakhir si kecil makannya apa saja, susunya berapa mililiter, dan buang air besarnya keras atau lembek? `[jeda 0.3s]` Di depan dokter, ingatan orang tua yang lelah sering langsung kabur, yang tersisa hanya perasaan seperti **tidak makan apa-apa**. Padahal catatan singkat **tujuh hari** lewat **Food Journal** dapat membuka **pola tersembunyi** di rumah. `[jeda 0.4s]`

### [s02 · 0:24–0:50] Lapis 1 — Asupan, Durasi & Deteksi Grazing/Susu *(56 kata)*
`[terstruktur, rapi, informatif]`  
Agar tidak sekadar jadi daftar menu, **Food Journal** mencatat **tiga lapis data** sekaligus. **Lapis Pertama** adalah **asupan**: catat jam makan, durasi dalam menit, jenis menu, tekstur, perkiraan habis, serta seluruh susu dan camilan di luar jadwal. `[jeda 0.3s]` Lapis ini segera mengungkap durasi berulang **lebih dari 30 menit** menurut konsensus **Goday 2019**, pola **grazing**, maupun **kelebihan susu** harian. `[jeda 0.4s]`

### [s03 · 0:50–1:24] Lapis 2 — Reaksi Fisik, BAB & Jendela Lambat 48–72 Jam *(74 kata)*
`[sedikit lebih pelan, presisi medis, lalu tegas lembut di batas larangan]`  
**Lapis Kedua** adalah **reaksi fisik dan pola buang air besar**. Menurut **Profesor Badriul Hegar** melalui **IDAI tahun 2013**, gejala saluran cerna Alergi Protein Susu Sapi umumnya baru terlihat **48 sampai 72 jam** setelah paparan, dengan tes penunjang hanya positif di sekitar **25 persen** kasus. `[jeda 0.3s]` Karena itu baku emasnya adalah **eliminasi dan provokasi bersama dokter**. Catatan 48 sampai 72 jam ini adalah **bekal konsultasi medis**, **bukan** dasar untuk melakukan **pantang diet ketat sendiri** tanpa dokter. `[jeda 0.4s]`

### [s04 · 1:24–1:48] Lapis 3 — Perilaku Anak & 4 Gaya Pengasuh (Kerzner 2015) *(51 kata)*
`[jernih, tidak menghakimi, objektif]`  
**Lapis Ketiga** adalah **perilaku anak, lingkungan, dan respons pengasuh**. Kerangka klinis **Kerzner** dan rekan tahun **2015** memetakan tiga pola perilaku makan anak bersama **empat gaya pengasuh**, yaitu **responsive, controlling, indulgent, dan neglectful**. `[jeda 0.3s]` Mencatat apakah si kecil tenang, mengemut, mengantuk, atau terganggu layar memberi gambaran utuh bagi Bunda dan Ayah maupun dokter. `[jeda 0.4s]`

### [s05 · 1:48–2:17] Mengenal mBSFS-C — 5 Tipe, Bukan 7! *(62 kata)*
`[menjelaskan konsep visual dengan bersih]`  
Untuk mencatat konsistensi tinja secara objektif tanpa istilah samar seperti agak keras, para peneliti mengembangkan **Modified Bristol Stool Form Scale for Children** atau **mBSFS-C**. `[jeda 0.3s]` Berbeda dari Skala Bristol dewasa yang punya **7 tipe**, **mBSFS-C** oleh **Lane** dan rekan tahun **2011** disederhanakan menjadi **5 tipe** saja dengan menghapus dua kategori dewasa yang membingungkan, sehingga tersisa **Tipe 1 sampai 5** yang lebih tegas dibedakan. `[jeda 0.4s]`

### [s06 · 2:17–3:03] Validasi ICC & Siapa Pencatat untuk Anak < 6 Tahun? *(99 kata)*
`[pelan ~120 WPM, sangat jelas pada setiap angka ICC dan batas usia]`  
Perhatikan catatan validasi usia yang sangat penting. Pada studi **Lane** terhadap **310 anak** usia **3 sampai 18 tahun** yang diukur dengan metrik **ICC**, reliabilitas anak mencapai **ICC 0,62** tanpa dibacakan dan **ICC 0,79** bila deskriptor dibacakan. `[jeda 0.3s]` Namun anak usia **3 sampai 5 tahun tidak reliabel** menilai sendiri, dengan **ICC hanya 0,16** tanpa dibacakan; batas bawah menilai sendiri baru tercapai di usia **6 tahun ke atas** bila dibacakan. `[jeda 0.3s]` `[penekanan melegakan]` Jadi untuk bayi dan batita **di bawah 6 tahun**, **orang tua atau pengasuh** yang mengamati langsung dan mencatat skornya. Evaluasi **Chumpitazi 2010** membuktikan pengamat dewasa sangat andal dengan **ICC 0,85 sampai 0,87**. `[jeda 0.4s]`

### [s07 · 3:03–3:25] Membaca 5 Tipe mBSFS-C Secara Praktis *(48 kata)*
`[ringkas, praktis, terbagi 3 zona jelas]`  
Membaca **5 tipe mBSFS-C** cukup sederhana. **Tipe 1** berbentuk butiran keras dan **Tipe 2** bergumpal keras menandakan kecenderungan **sembelit** yang memicu cepat kenyang. **Tipe 3** lembut mulus adalah **bentuk ideal**. Sementara **Tipe 4** sangat lembek dan **Tipe 5** cair penuh perlu dipantau untuk **diare** atau reaksi saluran cerna. `[jeda 0.4s]`

### [s08 · 3:25–3:48] Evaluasi Mandiri 7 Hari & Ekspor Digital *(49 kata)*
`[ringan, mendorong praktik tanpa beban]`  
Cukup sisihkan **satu menit** tiap selesai makan memakai **Food Journal digital** di bawah. Setelah **tujuh hari**, cek rata-rata susu harian, berapa kali makan melebihi **30 menit**, dominasi skor BAB, telusuri jendela **48 sampai 72 jam**, lalu tandai minimal **dua kemajuan kecil**. Hasilnya bisa langsung diekspor ke **CSV atau PDF**. `[jeda 0.4s]`

### [s09 · 3:48–4:12] Kapan Hasil Jurnal Harus Dibawa ke Dokter Spesialis Anak? *(51 kata)*
`[tegas hati-hati, jernih, terstruktur]`  
Segera bawa cetakan jurnal ke **Dokter Spesialis Anak** bila muncul tinja keras **Tipe 1 atau 2 berulang**, anak **menahan BAB**, tinja cair **Tipe 5 menetap**, **darah atau lendir**, gejala berulang dalam **48 sampai 72 jam**, durasi makan **lebih dari 30 menit menetap dua minggu**, atau **kurva berat badan Buku KIA mendatar**. `[jeda 0.4s]`

### [s10 · 4:12–4:30] Penutup & Jembatan ke Lesson 4.4 *(38 kata)*
`[hangat, optimis, memberdayakan]`  
Kini Bunda dan Ayah tidak lagi berjalan dalam gelap. Di **Lesson empat titik empat**, data jurnal ini langsung kita pakai untuk **Paparan Berulang** dan **Food Chaining**. Yuk latih skala **mBSFS-C**, coba jurnal digital, dan kerjakan kuis di bawah! `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### Scene `s01` — Pembuka: Ingatan Kabur vs Data Emas 7 Hari
- **Timing & Durasi + Act/Beat:** `0:00–0:24` (`24s` · frame `0–720`) · **Act 1: Dari Ingatan Kabur ke Data 3 Lapis** · Beat 1 (Pembuka Empatik).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kanan) + Kidomido Red `#FF5757` (`opacity 0.14`, kiri).
  3. Lapisan Kedalaman: Angka hantu `"04.3"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · LESSON 4.3` + `logo-mark.svg`. Kiri (`x: 120..880`): awan ingatan samar bertuliskan `"Kayaknya nggak makan apa-apa..."` dengan 3 tanda tanya (`Menu?`, `Susu mL?`, `BAB?`). Kanan (`x: 960..1800`): `illo-journal.svg` memancarkan grid 7 hari rapi.
- **Visual Hero (`memory-fog-vs-journal.svg`):** Tiga fragmen ingatan samar melayang tak teratur di kiri lalu tersedot rapi menjadi kolom tabel bercahaya di kanan di bawah slab pill miring `-2.5deg` Teal `"Food Journal 7 Hari · Buka Pola Tersembunyi"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "makannya apa saja, susunya berapa mililiter, dan buang air besarnya"` (`0:02.0`) → 3 chip tanya melayang di sisi kiri.
  - `Saat VO: "ingatan orang tua yang lelah sering langsung kabur"` (`0:09.5`) → Awan kabur menutupi 3 chip; teks `"Kayaknya tidak makan apa-apa"` muncul redup.
  - `Saat VO: "catatan singkat tujuh hari lewat Food Journal dapat membuka pola tersembunyi"` (`0:16.5`) → Buku `illo-journal.svg` terbuka menyala Teal; slab pill `"Data Emas 7 Hari"` mengunci.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:23.2–0:24.0`):** Halaman kanan `illo-journal.svg` berbalik penuh (*page-turn wipe*) menyingkap kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:16.5` `sfx-page-turn.wav`; `0:23.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Lapis 1: Asupan, Durasi & Deteksi Grazing/Susu
- **Timing & Durasi + Act/Beat:** `0:24–0:50` (`26s` · frame `720–1500`) · **Act 1** · Beat 2 (Anatomi Jurnal Lapis 1).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"LAPIS 1"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`, kanan bawah).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): 3 tab indikator progres (`LAPIS 1 · ASUPAN` aktif Teal | `LAPIS 2` redup | `LAPIS 3` redup). Tengah (`y: 210..560`): `journal-layer1-strip.svg` (contoh 1 baris kartu entri rapi tanpa left-border stripe). Bawah (`y: 610..870`): 3 kartu deteksi temuan berdampingan (`lebar 530px`, gap `45px`).
- **Visual Hero (`journal-layer1-strip.svg`):**
  - Baris entri putih: `Jam` · `Durasi (mnt)` · `Menu & Tekstur` · `% Habis` · `Susu (mL) & Camilan Luar Jadwal` + `illo-bowl.svg` mini.
  - **3 Kartu Deteksi Bawah:**
    1. Chip `#FDECEC` (`clock`) — **`Durasi > 30 Menit`** *(Tanda inefficient oral feeding · Goday, 2019)*.
    2. Chip `#FFF2C7` (`sparkles`) — **`Pola Grazing`** *(Ngemil kecil-kecilan pemicu kenyang semu)*.
    3. Chip `#E8EBF2` (`milk`) — **`Overfeeding Susu`** *(Menggeser ruang lapar makanan padat)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "jam makan, durasi dalam menit, jenis menu, tekstur, perkiraan habis, serta seluruh susu dan camilan"` (`0:30.0–0:39.0`) → Kolom baris jurnal menyala berurutan dari kiri ke kanan.
  - `Saat VO: "lebih dari 30 menit menurut konsensus Goday 2019"` (`0:41.5`) → Kartu deteksi `1` menyala Crimson.
  - `Saat VO: "pola grazing, maupun kelebihan susu harian"` (`0:46.2`) → Kartu deteksi `2` & `3` memantul masuk.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Goday et al., 2019 (JPGN, PMC6314510: durasi >30 mnt & definisi grazing)"` — tampil `0:41.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:49.2–0:50.0`):** Tab atas berpindah ke `LAPIS 2` sambil baris entri meluncur ke atas menjadi **garis waktu 72 jam** di panggung gelap Navy `s03`.
- **Cue Musik & SFX:** BGM `0.19`. `0:41.5`, `0:46.2`, `0:48.0` 3 ketukan `sfx-wood-pop.wav`; `0:49.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Lapis 2: Reaksi Fisik, BAB & Jendela Lambat 48–72 Jam
- **Timing & Durasi + Act/Beat:** `0:50–1:24` (`34s` · frame `1500–2520`) · **Act 2: Reaksi Cerna & Perilaku** · Beat 1 (Jendela APSS 48–72 Jam & Batas Larangan Pantang Mandiri).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Glow: Radial glow Star Yellow `#FCBF10` (`opacity 0.14`, tengah) + Alert Crimson `#D93B3B` (`opacity 0.14`, bawah).
  3. Lapisan Kedalaman: Angka hantu `"72 JAM"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"LAPIS 2 · REAKSI FISIK, BAB & JENDELA 48–72 JAM"`. Tengah (`y: 205..545`): `apss-window-72h.svg` (garis waktu 3 hari + kartu data `25%`). Bawah (`y: 600..875`): pita pagar tegas Coral/Crimson `"BUKAN DASAR PANTANG DIET KETAT SENDIRI"`.
- **Visual Hero (`apss-window-72h.svg`):**
  - Timeline 3 node bercahaya: **`Hari 1 · Paparan Menu/Susu`** → panah berdenyut Star Yellow **`48–72 Jam · Gejala Saluran Cerna APSS Muncul`** *(kembung, gumoh, perubahan BAB)* → **`Baku Emas: Eliminasi & Provokasi Bersama Dokter`**.
  - Badge data Slate di kanan atas timeline: **`Tes Penunjang Hanya Positif ~25% Kasus`** *(~16% bayi GER & ~10% kolik formula terkait APSS — Hegar / IDAI, 2013)*.
  - Pita Bawah (`#B82B2B` / `#FFE4E0`, chip `shield-alert`): **`Jurnal = Bekal Konsultasi Sp.A · JANGAN Pantang Diet Ketat Mandiri Tanpa Dokter`** *(pantang tak terarah berisiko mempersempit gizi anak)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Profesor Badriul Hegar melalui IDAI tahun 2013 ... 48 sampai 72 jam"` (`0:55.5`) → Node `48–72 JAM` berdenyut kuning; garis waktu mengalir dari Hari 1 ke Hari 3.
  - `Saat VO: "tes penunjang hanya positif di sekitar 25 persen kasus"` (`1:04.5`) → Badge `25%` muncul di kanan atas.
  - `Saat VO: "baku emasnya adalah eliminasi dan provokasi bersama dokter"` (`1:09.5`) → Node kanan menyala Teal.
  - `Saat VO: "bukan dasar untuk melakukan pantang diet ketat sendiri tanpa dokter"` (`1:16.5`) → Pita bawah menyala tegas dengan ikon `shield-alert`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Prof. Dr. dr. Badriul Hegar, Sp.A(K) — IDAI (Gejala Saluran Cerna APSS, 2013)"` — tampil `0:55.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:23.2–1:24.0`):** Gelombang timeline 72 jam menyapu ke kanan berubah menjadi **panggung Color-block Slate `s04`**.
- **Cue Musik & SFX:** BGM `0.18`. `0:59.5` `sfx-timeline-ping.wav`; `1:16.5` `sfx-stamp-soft.wav`; `1:23.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Lapis 3: Perilaku Anak & 4 Gaya Pengasuh (Kerzner 2015)
- **Timing & Durasi + Act/Beat:** `1:24–1:48` (`24s` · frame `2520–3240`) · **Act 2** · Beat 2 (Anatomi Lapis 3 & Kerangka Kerzner 2015).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"LAPIS 3"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 76px`): slab pill miring `-2deg` Teal `"LAPIS 3 · PERILAKU ANAK, LINGKUNGAN & RESPONS PENGASUH"`. Kiri (`x: 110..790`): 3 tag perilaku anak Kerzner + cek lingkungan (mengantuk/layar). Kanan (`x: 850..1810`): `kerzner-4styles-matrix.svg` (grid 2×2 empat gaya pengasuh, tanpa left-border stripe).
- **Visual Hero (`kerzner-4styles-matrix.svg`):**
  - **Kiri (Kartu Putih `3 Pola Perilaku Anak · Kerzner 2015`):** `Limited Appetite` · `Selective Intake` · `Fear of Feeding` + pill `Mood: Tenang / Emut / Mengantuk / Distraksi`.
  - **Kanan (Grid 2×2 `4 Gaya Pemberian Makan Pengasuh`):**
    1. **Responsive** (chip `#D5F1E8`, sorot Teal — *target ideal*)
    2. **Controlling** (chip `#FFE4E0` — *menekan / memaksa*)
    3. **Indulgent** (chip `#FFF2C7` — *menuruti semua maunya*)
    4. **Neglectful** (chip `#E8EBF2` — *kurang terstruktur / abai*)
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Kerzner dan rekan tahun 2015 memetakan tiga pola perilaku makan anak"` (`1:28.5`) → Kartu kiri 3 pola perilaku muncul.
  - `Saat VO: "responsive, controlling, indulgent, dan neglectful"` (`1:34.0–1:38.5`) → 4 kartu gaya pengasuh di kanan menyala sinkron satu per satu per istilah.
  - `Saat VO: "tenang, mengemut, mengantuk, atau terganggu layar ... gambaran utuh"` (`1:40.0`) → Pill lingkungan menyala menyatukan kedua sisi.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Kerzner et al., Pediatrics 2015; 135(2):344–353 (PMID 25560449)"` — tampil `1:28.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:47.2–1:48.0`):** Keempat kartu matriks bergeser menyatu menjadi **7 kartu skala Bristol** yang meluas ke kanvas terang `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell halus `0.28` di `1:47.2`. 4 ketukan `sfx-wood-pop.wav`; `1:47.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Mengenal mBSFS-C: 5 Tipe, Bukan 7!
- **Timing & Durasi + Act/Beat:** `1:48–2:17` (`29s` · frame `3240–4110`) · **Act 3: Skala BAB Anak mBSFS-C & Validasi ICC** · Beat 1 (Penyederhanaan 7 → 5 Tipe).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Wash: Radial lembut Teal tint `#D5F1E8` (`opacity 0.55`, pusat bawah).
  3. Lapisan Kedalaman: Teks hantu `"5 TIPE"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Navy `"SKALA BAB ANAK · mBSFS-C (5 TIPE, BUKAN 7)"` + `illo-potty.svg` mini di chip kiri. Tengah (`y: 230..790`): `bsfs-7to5-filter.svg` — animasi transformasi baris `7 kartu` Skala Bristol dewasa menjadi **`5 kartu` mBSFS-C** bersih.
- **Visual Hero (`bsfs-7to5-filter.svg`):**
  - Awal: 7 kotak bernomor `1, 2, 3, 4, 5, 6, 7` (Skala Bristol Dewasa).
  - Saat VO menyebut penghapusan: Kotak **`3` (dewasa)** dan **`5` (dewasa)** meluncur ke bawah dengan silang tipis Coral & memudar.
  - 5 kotak tersisa (`1, 2, 4, 6, 7` asli) merapat rapi dan bernomor ulang menjadi **`mBSFS-C Tipe 1, 2, 3, 4, 5`** berbingkai Teal/Navy.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tanpa istilah samar seperti agak keras"` (`1:51.0`) → Pill abu-abu `"agak keras?"` / `"kayak biasa?"` dicoret rapi.
  - `Saat VO: "Modified Bristol Stool Form Scale for Children atau mBSFS-C"` (`1:54.5`) → Judul lengkap & badge `mBSFS-C` menyala.
  - `Saat VO: "Skala Bristol dewasa yang punya 7 tipe ... disederhanakan menjadi 5 tipe"` (`2:02.0`) → 7 kotak tampil; Tipe 3 & 5 dewasa terlepas keluar; 5 tipe mBSFS-C merapat terkunci.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Lane et al., The Journal of Pediatrics 2011 (PMC3741451) & Chumpitazi et al., 2010 (PMC2937014)"` — tampil `2:02.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`2:16.2–2:17.0`):** 5 kotak mBSFS-C berputar `90deg` ke tepi kiri membentuk **5 batang grafik horizontal ICC** di panggung gelap Navy `s06`.
- **Cue Musik & SFX:** BGM `0.19`. `2:07.0` `sfx-stamp-soft.wav`; `2:11.0` `sfx-wood-pop.wav`; `2:16.2` `sfx-soft-whoosh.wav`.

### Scene `s06` — Validasi ICC & Siapa Pencatat untuk Anak < 6 Tahun?
- **Timing & Durasi + Act/Beat:** `2:17–3:03` (`46s` · frame `4110–5490`) · **Act 3** · Beat 2 (Klimaks Data Psikometrik ICC & Koreksi Usia `<6 Tahun`).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Grid Skala: Garis vertikal skala ICC (`0,0` s.d. `1,0`) Slate `#45557A` (`opacity 0.22`) + garis putus-putus vertikal Teal pada **`Ambang Layak ICC = 0,70`**.
  3. Lapisan Kedalaman: Teks hantu `"ICC"` (`Fredoka 700`, `360px`, putih `opacity 0.05`, kanan atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 70px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"VALIDASI PSIKOMETRIK mBSFS-C (METRIK ICC)"` + badge `Lane 2011 (n = 310) & Chumpitazi 2010`. Tengah (`y: 195..685`): `icc-reliability-chart.svg` (5 batang horizontal proporsional penuh, skala `1,00 = 1000px`). Bawah (`y: 725..880`): kartu kesimpulan tegas Teal `"ANAK < 6 TAHUN: ORANG TUA / PENGASUH YANG MENCATAT SKORNYA"`.
- **Visual Hero (`icc-reliability-chart.svg` — Proporsi Batang Eksak `1000px = 1,00`):**
  1. **`Dewasa / Dokter · Intrarater (Chumpitazi 2010)`** → Batang Teal `#12977A` (`870px`) — **`ICC 0,87`**
  2. **`Dewasa / Dokter · Interrater (Chumpitazi 2010)`** → Batang Teal `#0E7C64` (`850px`) — **`ICC 0,85`**
  3. **`Anak 3–18 Thn · Dibacakan (Lane 2011, n = 191)`** → Batang Slate `#5B6B8F` (`790px`) — **`ICC 0,79`** *(83,8% akurat · layak ≥6 thn)*
  4. **`Anak 3–18 Thn · Tanpa Dibaca (Lane 2011, n = 119)`** → Batang Star Yellow `#FCBF10` (`620px`) — **`ICC 0,62`** *(72,5% akurat · layak ≥8 thn)*
  5. **`Anak 3–5 Thn · Tanpa Dibaca (Lane 2011)`** → Batang Alert Crimson `#D93B3B` (`160px`) — **`ICC 0,16 · TIDAK RELIABEL`**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "310 anak usia 3 sampai 18 tahun ... ICC 0,62 tanpa dibacakan dan ICC 0,79 bila deskriptor dibacakan"` (`2:20.5–2:31.5`) → Batang `0,62` & `0,79` meluncur keluar bersama garis ambang `0,70`.
  - `Saat VO: "anak usia 3 sampai 5 tahun tidak reliabel ... ICC hanya 0,16 ... usia 6 tahun ke atas"` (`2:33.5–2:44.0`) → Batang Crimson `0,16` menyala peringatan + pill `"Batas Bawah Self-Report Anak: ≥ 6 Thn (Dibacakan)"`.
  - `Saat VO: "di bawah 6 tahun, orang tua atau pengasuh yang mengamati langsung ... Chumpitazi 2010 ... ICC 0,85 sampai 0,87"` (`2:46.5–3:01.0`) → Dua batang teratas Teal `0,85` & `0,87` melesat jauh melewati `0,70`; kartu kesimpulan bawah menyala terang.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Lane et al., 2011 (n = 310, 3–18 thn, single-measures ICC) & Chumpitazi et al., 2010 (14 dokter GI anak)"` — tampil `2:21.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift sangat stabil `scale: 1.00 → 1.015` (mudah membaca angka). **Transisi keluar (`3:02.2–3:03.0`):** Batang Teal teratas `0,87` meluas ke bawah berubah warna menjadi kanvas terang `s07` yang menyingkap 5 kartu panduan visual mBSFS-C.
- **Cue Musik & SFX:** BGM `0.17` (aransemen tipis & jernih). `2:27.0`, `2:36.0`, `2:55.0` `sfx-bar-slide.wav`; `2:48.0` `sfx-check-bell.wav`; `3:02.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Membaca 5 Tipe mBSFS-C Secara Praktis
- **Timing & Durasi + Act/Beat:** `3:03–3:25` (`22s` · frame `5490–6150`) · **Act 3** · Beat 3 (Panduan Visual 3 Zona mBSFS-C).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"1 – 5"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"PANDUAN CEPAT 5 TIPE mBSFS-C (DIAMATI ORANG TUA)"`. Tengah (`y: 230..780`): `mbsfs-5types-clean.svg` — 5 kartu vertikal sejajar (`lebar 316px`, `tinggi 520px`, gap `30px`, tanpa left-border stripe) dengan penanda 3 zona di atasnya.
- **Visual Hero (`mbsfs-5types-clean.svg` — Ikon Medis Flat-Vector Bersih & Higienis):**
  - **Zona Sembelit / Keras (badge `#FFE4E0`):**
    - **`Tipe 1`**: Butiran keras terpisah *(ikon 5 elips terpisah)* — *Keras / sembelit*.
    - **`Tipe 2`**: Bergumpal keras menyatu *(ikon gumpalan berlekuk)* — *Cenderung keras / cepat kenyang*.
  - **Zona Ideal (badge `#D5F1E8`, kartu terangkat tipis):**
    - **`Tipe 3`**: Lembut mulus menyatu *(ikon silinder halus mulus Teal)* — **`Bentuk Ideal`**.
  - **Zona Lembek–Cair (badge `#FFF2C7` / `#FDECEC`):**
    - **`Tipe 4`**: Sangat lembek tak berbentuk *(ikon 3 bentuk awan lembut)* — *Lembek / pantau*.
    - **`Tipe 5`**: Cair penuh tanpa padatan *(ikon riak air halus)* — *Cair / pantau diare & reaksi cerna*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Tipe 1 berbentuk butiran keras dan Tipe 2 bergumpal keras ... sembelit"` (`3:06.2`) → Kartu `1` & `2` menyala dengan tag `Waspada Sembelit / Cepat Kenyang`.
  - `Saat VO: "Tipe 3 lembut mulus adalah bentuk ideal"` (`3:14.0`) → Kartu `3` terangkat lembut dengan halo Teal `IDEAL`.
  - `Saat VO: "Tipe 4 sangat lembek dan Tipe 5 cair penuh ... diare atau reaksi saluran cerna"` (`3:18.0`) → Kartu `4` & `5` menyala dengan tag `Pantau Diare / Reaksi Cerna`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Adaptasi edukatif mBSFS-C (Lane et al., 2011; Chumpitazi et al., 2010)"` — tampil `3:06.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan mengikuti Tipe `1→5`. **Transisi keluar (`3:24.2–3:25.0`):** Kelima kartu merapat masuk ke halaman `illo-journal.svg` yang membuka warna Deep Teal `s08`.
- **Cue Musik & SFX:** BGM `0.19`, swell halus `0.28` di `3:24.2`. 5 ketukan lembut `sfx-wood-pop.wav`; `3:24.2` `sfx-page-turn.wav`.

### Scene `s08` — Evaluasi Mandiri 7 Hari & Ekspor Digital
- **Timing & Durasi + Act/Beat:** `3:25–3:48` (`23s` · frame `6150–6840`) · **Act 4: Aksi Praktis & Rujukan Sp.A** · Beat 1 (Ritme 1 Menit/Sesi & 5 Cek Evaluasi).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"7 HARI"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill Star Yellow (teks Navy) `"EVALUASI 7 HARI · CUKUP 1 MENIT TIAP SESI"`. Kiri (`x: 110..1180`): 5 baris ceklis evaluasi putih ramping (tanpa left-border stripe). Kanan (`x: 1240..1810`): `weekly-review-export.svg` — pratinjau widget `Food Journal Digital` + 2 tombol ekspor (`CSV` & `PDF`).
- **Visual Hero (`weekly-review-export.svg`):**
  - 5 Poin Evaluasi Akhir Pekan (ikon Lucide + centang animasi Teal):
    1. `Hitung rata-rata susu harian (mL)`
    2. `Tandai berapa kali sesi > 30 menit`
    3. `Lihat dominasi skor BAB mBSFS-C (1–5)`
    4. `Telusuri jendela 48–72 jam bila ada gejala`
    5. `Rayakan minimal 2 kemajuan kecil!` *(sorot kuning)*
  - Kartu Kanan Navy `#0F1A30`: `illo-journal.svg` + 2 chip tombol menyala (`download` **`Unduh CSV`** · `file-text` **`Cetak / Simpan PDF`**).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "satu menit tiap selesai makan ... Food Journal digital"` (`3:26.0`) → Badge `1 Menit/Sesi` + pratinjau kanan menyala.
  - `Saat VO: "rata-rata susu harian ... melebihi 30 menit ... skor BAB ... 48 sampai 72 jam ... dua kemajuan kecil"` (`3:31.5–3:43.0`) → 5 baris ceklis tercentang berurutan (`stagger 0.45s`).
  - `Saat VO: "diekspor ke CSV atau PDF"` (`3:44.5`) → Dua chip tombol `CSV` & `PDF` berdenyut kuning-teal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Alat interaktif FoodJournal & StoolScale tersedia langsung di halaman Lesson 4.3"` — tampil `3:27.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:47.2–3:48.0`):** Tombol `Cetak PDF` meluncur ke tengah dan membuka sebagai **lembar rujukan dokter** di kanvas terang `s09`.
- **Cue Musik & SFX:** BGM `0.19`. 5 denting ringan `sfx-check-bell.wav`; `3:47.2` `sfx-page-turn.wav`.

### Scene `s09` — Kapan Hasil Jurnal Harus Dibawa ke Dokter Spesialis Anak?
- **Timing & Durasi + Act/Beat:** `3:48–4:12` (`24s` · frame `6840–7560`) · **Act 4** · Beat 2 (4 Kriteria Bawa Jurnal ke Sp.A).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Header Blok Kontras: Pita Alert Crimson `#B82B2B` di puncak (`y: 68..184`, `x: 96..1824`, `rx: 22px`).
  3. Lapisan Kedalaman: Teks hantu `"Sp.A"` (`Fredoka 700`, `320px`, Navy `opacity 0.04`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 68..184`): pita Alert Crimson `"BAWA CETAKAN FOOD JOURNAL KE DOKTER SPESIALIS ANAK (Sp.A) BILA:"` + chip `stethoscope`. Tengah (`y: 225..875`): grid 2×2 kartu putih bersih (`780×290px`, gap `40px`, border halus `#E7E5DD`, tanpa left-border stripe).
- **Visual Hero:** 4 Kartu Sinyal Klinis (chip `#FDECEC` + nomor `01–04` `tabular-nums`):
  1. **`01 · Feses Keras Tipe 1–2 Berulang`** — *Jarak BAB jarang atau anak menahan BAB (stool withholding)*.
  2. **`02 · Tipe 5 Menetap / Darah-Lendir / 48–72 Jam`** — *BAB cair menetap, darah/lendir, atau gejala cerna-kulit berulang*.
  3. **`03 · Durasi > 30 Menit Menetap ≥ 2 Minggu`** — *Disertai asupan sangat minim (skrining PFD · Goday 2019)*.
  4. **`04 · Kurva BB Buku KIA Mendatar / Turun`** — *Meski feeding rules sudah konsisten diterapkan di rumah*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tinja keras Tipe 1 atau 2 berulang, anak menahan BAB"` (`3:52.0`) → Kartu `01` memantul menyala.
  - `Saat VO: "tinja cair Tipe 5 menetap, darah atau lendir, gejala berulang dalam 48 sampai 72 jam"` (`3:56.8`) → Kartu `02` memantul menyala.
  - `Saat VO: "durasi makan lebih dari 30 menit menetap dua minggu"` (`4:03.8`) → Kartu `03` memantul menyala.
  - `Saat VO: "kurva berat badan Buku KIA mendatar"` (`4:08.0`) → Kartu `04` memantul menyala.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Hegar / IDAI (2013) & Konsensus PFD Goday et al. (2019)"` — tampil `3:52.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`4:11.2–4:12.0`):** Keempat kartu melipat rapi ke pusat membentuk **amplop data** yang berputar 3D flip membuka panggung gelap penutup `s10`.
- **Cue Musik & SFX:** BGM `0.18`. 4 ketukan tegas-lembut `sfx-wood-pop.wav`; `4:11.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Penutup & Jembatan ke Lesson 4.4
- **Timing & Durasi + Act/Beat:** `4:12–4:30` (`18s` · frame `7560–8100`) · **Act 5: Penutup & Navigasi** · Beat 1 (Rangkuman & Preview Lesson 4.4).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"4.4 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg`. Tengah-atas (`y: 235..385`): headline `"Tak Lagi Berjalan dalam Gelap"` + 3 pill (`3 Lapis Data` · `mBSFS-C 5 Tipe` · `Orang Tua Pencatat`). Tengah-bawah (`y: 465..695`): kartu preview `Lesson 4.4`. Bawah (`y: 770..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #45557A`, `rx: 26px`) bertajuk `"Berikutnya · Lesson 4.4: Food Chaining & Paparan Berulang"` dengan tag `"Perluas Variasi Tanpa Tekanan"`. Tombol pill Teal `#12977A`: `"Latih Skala mBSFS-C & Food Journal di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tidak lagi berjalan dalam gelap"` (`4:12.5`) → Headline & 3 pill rangkuman menyala.
  - `Saat VO: "Lesson empat titik empat ... Paparan Berulang dan Food Chaining"` (`4:16.5`) → Kartu preview `Lesson 4.4` menyala.
  - `Saat VO: "latih skala mBSFS-C, coba jurnal digital, dan kerjakan kuis di bawah"` (`4:22.5`) → Tombol CTA Teal berdenyut halus; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson `4.4`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `4:25.0` BGM swell ke `0.36`, resolve chord & fade out di `4:28.5–4:30.0`. `4:13.0` `sfx-wood-pop.wav`; `4:22.5` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Food Journal 3 lapis (Asupan/durasi/susu, Reaksi fisik/BAB, Perilaku/pengasuh); deteksi `> 30 menit` (*inefficient oral feeding*) & *grazing* (`s02`, `s09`) | 100% cocok (`04-03` & `M4-C03`) | **Goday et al. (2019)**, `PMC6314510` (`pedoman`) |
| Gejala saluran cerna APSS umumnya terlihat **`48–72 jam`** pascapaparan; ~16% bayi GER & ~10% kolik formula terkait APSS; tes penunjang positif hanya pada **`~25%`** kasus; baku emas = **uji eliminasi & provokasi bersama dokter**; jurnal BUKAN dasar pantang diet ketat mandiri (`s03`) | 100% cocok (`04-03` & `M4-C03`) | **Hegar / IDAI (2013)** (`idai-2013-apss-gi`) (`edukasi_klinis`) |
| 3 pola perilaku makan (*limited appetite, selective intake, fear of feeding*) + **4 gaya pengasuh** (*responsive, controlling, indulgent, neglectful*) (`s04`) | 100% cocok (`04-03` & `M4-C03`) | **Kerzner et al. (2015)**, *Pediatrics* `PMID 25560449` (`edukasi_klinis`) |
| **mBSFS-C**: disederhanakan menjadi **5 tipe** (menghapus Tipe 3 & Tipe 5 BSFS 7-poin dewasa); studi validasi **`n = 310`** anak 3–18 thn memakai **ICC** (BUKAN Kappa!): **`ICC 0,62`** tanpa dibacakan (`n = 119`, 72,5% akurat) & **`ICC 0,79`** dibacakan (`n = 191`, 83,8% akurat) (`s05`, `s06`) | 100% cocok (`04-03` & `M4-C03`) | **Lane et al. (2011)**, *J Pediatr* `PMC3741451` (`observasional`) |
| **Koreksi usia kritis:** anak **3–5 tahun TIDAK reliabel** menilai sendiri (**`ICC 0,16`** tanpa dibacakan; batas bawah *self-report* anak **`≥ 6 tahun`** dibacakan / `≥ 8 tahun` mandiri) → untuk **`< 6 tahun`** (bayi & batita 6–36 bln), **orang tua/pengasuh yang mengamati & mencatat skornya** (`s06`) | 100% cocok (`04-03` & `M4-C03`) | **Lane et al. (2011)**, `PMC3741451` (`observasional`) |
| Reliabilitas pengamat dewasa/dokter pada mBSFS-C (14 dokter GI anak): **`ICC 0,85`** (*interrater*) & **`ICC 0,87`** (*intrarater*) (`s06`) | 100% cocok (`04-03` & `M4-C03`) | **Chumpitazi et al. (2010)**, *J Pediatr* `PMC2937014` (`observasional`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menyebut metrik validasi mBSFS-C Lane et al. (2011) sebagai **Cohen's kappa** — wajib selalu gunakan **ICC (*intraclass correlation coefficient*)**.
- **DILARANG** menyiratkan batita (`< 6 tahun`) dapat mengisi atau menunjuk skor mBSFS-C sendiri secara reliabel — wajib tegas menyebut **orang tua/pengasuh yang mengamati langsung dan mencatat skornya**.
- **DILARANG** mencampur Skala Bristol 7 tipe dewasa dengan mBSFS-C 5 tipe.
- **DILARANG** menganjurkan orang tua melakukan eliminasi/pantang diet ketat berkepanjangan secara mandiri hanya dari Food Journal tanpa pengawasan Sp.A.
- **DILARANG** mengklaim rincian protokol *3-day food diary* atau Tabel 3 dari PDF penuh Kerzner 2015 (berbayar, `[[PERLU VERIFIKASI]]` di `modul-04-evidence.md`).
- **DILARANG** memakai visual tinja kartun/emoji/menjijikkan atau menampilkan maskot, wajah manusia, *left-border stripe*, merek komersial, atau transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-3.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Star Yellow `#FCBF10` di kiri-bawah; teks hantu `"7D"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · LESSON 4.3"`
  - Judul besar 2 baris (`Fredoka 700 · 84px`, putih): `"Food Journal"` / slab pill miring `-2.5deg` Teal `#12977A` `"& Skala mBSFS-C"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"3 Lapis Data · 5 Tipe BAB · Jendela 48–72 Jam"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Susunan `illo-journal.svg` modern di samping 5 kartu minimalis medis `Tipe 1–5` dan badge `ICC 0,85–0,87 · Dicatat Orang Tua` — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-03-food-journaling-mbsfs.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:24" label="Lapis 1: asupan, durasi >30 mnt & deteksi grazing" />` | Jam, porsi, susu luar jadwal | `### Lapis 1: Asupan, Durasi, dan Pola Susu/Camilan` |
| `<Timestamp t="0:50" label="Lapis 2: jendela lambat APSS 48–72 jam (IDAI 2013)" />` | Bekal dokter, bukan pantang sendiri | `### Lapis 2: Reaksi Fisik & Pola BAB` |
| `<Timestamp t="1:24" label="Lapis 3: perilaku anak & 4 gaya pengasuh (Kerzner)" />` | Responsive, controlling, indulgent, neglectful | `### Lapis 3: Perilaku Anak, Lingkungan & Respons Pengasuh` |
| `<Timestamp t="1:48" label="Mengenal skala mBSFS-C: 5 tipe, bukan 7!" />` | Penyederhanaan BSFS dewasa | `## Memakai Skala BAB Anak mBSFS-C dengan Benar (5 Tipe, Bukan 7!)` |
| `<Timestamp t="2:17" label="Data ICC & kenapa <6 tahun dicatat orang tua" />` | Lane (2011) & Chumpitazi (2010) | `### Catatan Validasi Usia yang Sangat Penting untuk Orang Tua Batita!` |
| `<Timestamp t="3:03" label="Cara cepat membaca 5 tipe mBSFS-C" />` | Zona keras, ideal, lembek–cair | `<StoolScale selectable={true} />` |
| `<Timestamp t="3:25" label="Evaluasi 7 hari (1 menit/sesi) & ekspor CSV/PDF" />` | Cara pakai jurnal digital | `<FoodJournal />` & `## Coba di Rumah` |
| `<Timestamp t="3:48" label="4 tanda jurnal harus segera dibawa ke Sp.A" />` | Tanda klinis rujukan | `<Callout type="doctor" ...>` |
