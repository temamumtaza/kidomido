# Production Brief — Lesson 4.5: Latihan Oromotor & Kebersihan Gigi-Mulut (`l-4-5`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset/komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-5` · Modul 4 — Lesson `4.5`: **Latihan Oromotor & Kebersihan Gigi-Mulut** |
| **Sumber MDX & Evidence** | [04-05-latihan-oromotor-gigi.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-05-latihan-oromotor-gigi.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C05`) · Acuan Visual: [STORYBOARD.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-1/STORYBOARD.md) |
| **Target Durasi** | **4:16** (`256 detik` · `7.680 frame` pada 30 fps) |
| **Jumlah Kata VO** | **555 kata** (`videos/l-4-5/vo-script.txt`) · Ritme **130,1 WPM** |
| **Jumlah Scene** | **10 scene** (`s01`–`s10`) dalam 5 Act |
| **Arc Emosi** | **Rasa Ingin Tahu Penjaga Rongga Mulut** (`s01`) → **Kejelasan Tangga Tekstur IDAI & Kejujuran Bukti Oromotor Klinis** (`s02–s04`) → **Presisi Protokol Gigi AAPD 2025 & Keamanan Teething** (`s05–s08`) → **Siap Kenali Tanda Dokter & Tutup Modul 4 Penuh Percaya Diri** (`s09–s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Potongan Aman, Takaran Smear & Perisai Fluoride** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Potongan Tersedak & Karies Pemicu Nyeri** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Tangga 9–12 Bln, Malam >12 Bln & Dental Home** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Data Scoping Review Wilson & Takaran 3–6 Thn** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Bahaya Tersedak, Benzokain <2 Thn & Tanda Sp.KGA** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua visual sikat gigi, takaran pasta gigi, dan potongan *finger food* digambar sebagai **objek flat-vector SVG polos tanpa merek komersial**. Semua kategori kartu memakai **ikon Lucide (stroke `2px`) di chip tint-100** atau **slab pill badge miring**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido (`s01`, `s10`).
   - `illo-bowl.svg` — Simbol tahapan tekstur MPASI (`s01`, `s02`).
   - `illo-moon.svg` — Rutinitas malam bebas botol/menyusu semalaman (`s07`).
   - `illo-star.svg` — Perisai kebersihan gigi & pencapaian tuntas Modul 4 (`s06`, `s10`).
   - `illo-heart.svg` — Nada suportif bagi ibu menyusui >12 bulan (`s07`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-5`):**
   - `two-oral-guardians.svg` — Dua kartu perisai geometris: Kiri `Oromotor (Mengunyah)` + Kanan `Kesehatan Gigi (Cegah ECC)` (`s01`).
   - `idai-texture-3steps.svg` — Tangga 3 tahap tekstur UKK NPM IDAI (2018): `6–9 bln Puree/Mashed` → `9–12 bln Minced/Chopped/Finger Food` → `12–23 bln Makanan Keluarga & Gelas Terbuka` (`s02`).
   - `wilson-2021-breakdown.svg` — 4 meteran cincin/batang data *scoping review* Wilson (2021): `21 studi` · `52% (11/21) Cerebral Palsy` · `57% (12/21) Tanpa Pembanding` · `100% Multimodal` · `1 Studi Kasus Tipikal` (`s03`).
   - `fingerfood-safe-vs-choke.svg` — Papan perbandingan visual potongan *finger food* geometris: Kiri Alert Crimson (bulat utuh, koin, keras) vs Kanan Teal (belah 4 memanjang, stik kukus empuk, suwir halus) + strip `"Tes Pencet Dua Jari"` (`s04`).
   - `ecc-pain-gtm-chain.svg` — Skema ikon gigi datar tanpa wajah: bercak asam → lubang karies ECC (`<72 bln`) → 3 kartu konsekuensi (`Nyeri Kronis`, `Infeksi`, `Defisiensi Nutrisi / ADB & Vit D`) → `Tolak Makan` (`s05`).
   - `fluoride-dose-scale.svg` — Ilustrasi sikat gigi polos tanpa merek berdampingan: Kiri (`< 3 Tahun`: titik elips **Sebutir Beras / Smear · ~0,1 mg F**) vs Kanan (`3–6 Tahun`: lingkaran **Kacang Polong / Pea-Sized · ~0,25 mg F**) dengan badge **`1.000 ppm Fluoride · 2× Sehari`** (`s06`).
   - `aapd-4habits-night.svg` — 4 blok kebiasaan AAPD 2025: urutan `Makan/Menyusu → Sikat Gigi → Tidur` (`>12 bln` + badge suportif ASI), `Nol Gula <2 Thn`, `Nol Jus <1 Thn / Maks ~120 mL (1–3 Thn)`, `Dental Home ≤12 Bln` (`s07`).
   - `teething-safe-vs-ban.svg` — Perbandingan aman *teething*: *Teether* dingin bersih (Teal ✓) vs 3 larangan AAPD Perinatal 2025 berpalang Crimson (`Gel Benzokain <2 Thn`, `Gel Lidokain`, `Kalung Amber`) (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `utensils`, `layers`, `bar-chart-3`, `shield-check`, `shield-alert`, `ban`, `sparkles`, `moon`, `droplets`, `calendar-check`, `stethoscope`, `check-circle-2`, `award`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **oromotor** | *"o-ro-mo-tor"* | Jelas dan natural |
| **Early Childhood Caries** | *"er-li caild-hud ke-ris"* | Setelah *"karies gigi dini atau"* |
| **ECC** | *"i-si-si"* | Akronim medis standar |
| **UKK / IDAI** | *"u-ka-ka"* / *"i-da-i"* | Akronim resmi Indonesia |
| **puree** | *"pyu-re"* | Konsisten dengan Lesson `4.4` |
| **finger food** | *"fing-ger fud"* | Lancar natural |
| **scoping review** | *"sko-ping ri-vyu"* | Konsisten dengan Lesson `4.1` |
| **cerebral palsy** | *"se-re-bral pal-si"* | Jelas dan lembut |
| **multimodal** | *"mul-ti-mo-dal"* | Ejaan Indonesia alami |
| **American Academy of Pediatric Dentistry** | *"a-me-ri-kan a-ke-de-mi of pe-di-a-trik den-tis-tri"* | Diikuti langsung `"atau a-a-pe-de"` |
| **AAPD** | *"a-a-pe-de"* | Ejaan huruf Indonesia konsisten |
| **fluoride** | *"flu-o-raid"* | Konsisten di seluruh scene gigi |
| **ppm** | *"pe-pe-em"* | Setelah *"seribu"* (`seribu pe-pe-em`) |
| **smear** | *"smir"* | Setelah *"selapis tipis seukuran butir beras atau"* |
| **pea-sized** | *"pi-saizd"* | Setelah *"seukuran kacang polong atau"* |
| **teether** | *"ti-ter"* | Natural ramah telinga |
| **benzokain / lidokain** | *"ben-zo-kain"* / *"li-do-kain"* | Ejaan farmasi Indonesia |
| **Red Flags** | *"red fleks"* | Jembatan ke Modul 5 |
| **WHO / KIA** | *"we-ha-o"* / *"ka-i-a"* | Akronim baku Indonesia |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Pendamping klinis yang jernih, praktis, menenangkan, dan suportif — terutama saat membahas aturan menyusu malam `> 12 bulan` agar ibu menyusui merasa didukung, bukan dihakimi, dan tegas penuh perhatian saat menyebut larangan tersedak & gel benzokain.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **130,1 WPM** — segar dan tertata; perlambat tipis (~122 WPM) saat menyebut statistik Wilson (`52 persen`, `57 persen`, `100 persen`) di `s03` dan dosis eksak fluoride AAPD (`seribu ppm`, `0,1 miligram`, `0,25 miligram`, `120 mililiter`) di `s06–s07`.
- **Dinamika Emosi:**
  - `s01`: Penasaran hangat, mengajak melihat dua penjaga penting rongga mulut.
  - `s02–s04`: Praktis, jujur pada bukti terapi klinis, lalu tegas-aman pada potongan anti-tersedak.
  - `s05–s08`: Presisi medis namun ramah, empatik soal ASI lanjutan, tegas pada keamanan *teething*.
  - `s09–s10`: Tegas penuh perhatian pada tanda ke Sp.KGA/Sp.A, lalu hangat merayakan tuntasnya Modul 4 menuju Modul 5.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-4-5/vo-script.txt \
  --out videos/l-4-5/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang hangat, praktis, tenang, suportif bagi ibu menyusui, dan presisi saat menyampaikan angka medis serta keamanan tersedak untuk orang tua Indonesia. Tempo sekitar 130 kata per menit, sedikit lebih pelan dan jernih saat menyebut 52 persen, 57 persen, 100 persen, seribu ppm, 0,1 miligram, 0,25 miligram, dan 120 mililiter. Eja akronim secara konsisten: IDAI (i-da-i), UKK (u-ka-ka), AAPD (a-a-pe-de), ECC (i-si-si), ASI (a-si), WHO (we-ha-o), KIA (ka-i-a), ppm (pe-pe-em). Lafalkan oromotor, Early Childhood Caries, puree, finger food, scoping review, cerebral palsy, fluoride, smear, pea-sized, teether, dan Red Flags secara natural."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Bright Reassuring Finale* — **98–104 BPM**, *warm felt piano* + *light acoustic marimba* + *soft strings* tipis yang masuk di penutup `s10` memberi rasa pencapaian hangat menyelesaikan Modul 4.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.20"`).
  - **Swell antar-Act (`0:18`, `1:51`, `3:18`) & Outro (`4:10–4:16`):** Naik hangat ke **`-9` s.d. `-10 dB`** (`data-volume="0.34"` s.d. `"0.40"` untuk selebrasi lembut penutup Modul 4).
  - **Khusus `s04` (anti-tersedak) & `s08` (keamanan benzokain):** Kurangi elemen manis agar pesan keselamatan terdengar tegas dan sangat jelas.

### Palet SFX Mikro Halus
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk tangga tekstur IDAI, potongan aman, dan 4 kebiasaan AAPD (`-18 dB`).
- `sfx-stamp-soft.wav` — Klik datar saat larangan bentuk tersedak & benzokain/kalung amber terpalang (`s04`, `s08`, `-18 dB`).
- `sfx-sparkle-clean.wav` — Denting bersih kristal sangat halus saat takaran pasta gigi `smear` & `pea-sized` menyala (`s06`, `-17 dB`).
- `sfx-metric-tick.wav` — Klik halus saat 4 metrik Wilson 2021 terisi (`s03`, `-19 dB`).
- `sfx-check-bell.wav` — Denting hangat untuk pencapaian tuntas Modul 4 (`s10`, `-16 dB`).
- `sfx-soft-whoosh.wav` — Transisi morfik sangat halus (`-22 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-5/vo-script.txt).

### [s01 · 0:00–0:18] Pembuka — Dua Penjaga Rongga Mulut yang Sering Terlewat *(39 kata)*
`[hangat, ingin tahu, tenang]`  
Jadwal sudah rapi dan meja tenang, tapi mengapa si kecil masih **mengemut lama** atau **meringis saat mengunyah**? `[jeda 0.3s]` Dua penjaga rongga mulut sering luput dari perhatian harian: **latihan mengunyah atau oromotor**, dan **pencegahan karies gigi dini** atau **Early Childhood Caries**. `[jeda 0.4s]`

### [s02 · 0:18–0:51] Oromotor Anak Sehat — Tekstur IDAI Adalah "Gym" Terbaik *(71 kata)*
`[praktis, terstruktur, mengalir]`  
Apakah bayi sehat perlu senam mulut khusus tiap hari? Untuk anak sehat, **makanan dan kenaikan tekstur tepat waktu** adalah **latihan oromotor terbaik**. `[jeda 0.3s]` Menurut **Leaflet Resmi UKK Nutrisi IDAI tahun 2018**: usia **6 sampai 9 bulan** memakai **puree dan lumat** untuk melatih gerak lidah menyamping; **9 sampai 12 bulan** naik ke **cincang dan finger food** untuk melatih bibir serta menggigit; lalu **12 sampai 23 bulan** beradaptasi ke **makanan keluarga** dan **gelas terbuka**. `[jeda 0.4s]`

### [s03 · 0:51–1:19] Kejujuran Bukti Terapi Sensorimotor Oral (Wilson 2021) *(60 kata)*
`[sedikit lebih pelan ~124 WPM, jujur ilmiah]`  
Bagaimana dengan terapi sensorimotor oral khusus? Scoping review **Wilson tahun 2021** menelaah **21 studi**, tetapi **52 persen** khusus anak **cerebral palsy**, **57 persen tanpa pembanding**, **100 persen multimodal**, dan hanya **satu studi kasus** anak tipikal. `[jeda 0.3s]` Kesimpulannya jujur: **bukti awal** pada **populasi klinis spesifik** dan **belum ada pedoman konsensus**. Bila ada gangguan mengunyah klinis, serahkan penyusunan terapinya pada **dokter dan terapis**. `[jeda 0.4s]`

### [s04 · 1:19–1:51] Potongan Aman Finger Food Anti-Tersedak *(70 kata)*
`[tegas aman, artikulasi super jelas]`  
Saat memberi **finger food** di rumah, pegang **tiga syarat wajib**: **duduk tegak**, **pengawasan penuh orang dewasa**, dan lulus **Tes Pencet Dua Jari** hingga mudah hancur ditekan jari kita. `[jeda 0.3s]` **Hindari** makanan bulat utuh licin seperti anggur, tomat ceri, dan bakso, irisan koin wortel atau sosis, apel mentah keras, kacang utuh, serta permen keras. Pilih **potongan aman**: **belah empat memanjang** untuk anggur dan tomat ceri, **stik kukus empuk**, atau **daging suwir halus**. `[jeda 0.4s]`

### [s05 · 1:51–2:10] Mengapa Karies Gigi Dini (ECC) Memicu GTM? *(41 kata)*
`[serius lembut, membuka kesadaran]`  
Penjaga kedua adalah **gigi susu**. Jangan diremehkan karena nanti tanggal sendiri. `[jeda 0.3s]` Pedoman terbaru **American Academy of Pediatric Dentistry** atau **AAPD tahun 2025** menegaskan **karies gigi dini** atau **ECC** dapat memicu **nyeri kronis, infeksi**, hingga **defisiensi nutrisi** yang membuat anak menolak makan. `[jeda 0.4s]`

### [s06 · 2:10–2:44] Protokol AAPD 2025 — Sikat 2× & Takaran 1.000 ppm Fluoride *(74 kata)*
`[sedikit lebih pelan, super presisi pada angka takaran]`  
Protokol **AAPD 2025** sangat jelas. Mulai sikat gigi **dua kali sehari** sejak **gigi pertama tumbuh** memakai pasta gigi berfluoride **seribu ppm**, jangan tunggu anak pintar berkumur. `[jeda 0.3s]` Usia **di bawah 3 tahun** cukup selapis tipis seukuran **butir beras** atau **smear**, sekitar **0,1 miligram** fluoride. Usia **3 sampai 6 tahun** seukuran **kacang polong** atau **pea-sized**, sekitar **0,25 miligram** fluoride. Orang tua yang menakar dan mendampingi, lalu **berkumur minimal** atau cukup meludah agar fluoride tetap melindungi gigi. `[jeda 0.4s]`

### [s07 · 2:44–3:18] 4 Kebiasaan AAPD 2025 — Malam Hari, Gula, Jus & Dental Home *(74 kata)*
`[hangat, suportif untuk ibu menyusui, rapi per poin]`  
**AAPD 2025** juga meluruskan **empat kebiasaan penting**. **Pertama**, hindari **botol susu dan menyusu sepanjang malam** setelah **12 bulan**; `[lembut, empatik]` kita tetap mendukung **ASI lanjutan**, kuncinya urutan makan atau menyusu terakhir, **sikat gigi bersih, lalu tidur**. `[kembali terstruktur]` **Kedua**, **nol gula tambahan** di bawah **2 tahun**. **Ketiga**, **nol jus** di bawah **1 tahun**, dan maksimal sekitar **120 mililiter** jus murni per hari untuk usia **1 sampai 3 tahun**. **Keempat**, kunjungi **dokter gigi pertama paling lambat usia 12 bulan**. `[jeda 0.4s]`

### [s08 · 3:18–3:38] Keamanan Saat Tumbuh Gigi (AAPD Perinatal 2025) *(43 kata)*
`[tegas demi keselamatan, jelas]`  
Saat tumbuh gigi dan gusi bengkak, berikan **teether dingin bersih** yang tidak beku keras. `[jeda 0.3s]` Pedoman **AAPD Perinatal 2025** mengontraindikasikan **gel benzokain di bawah 2 tahun** karena risiko gangguan darah serius, serta tidak menganjurkan **gel lidokain** maupun **kalung amber** karena risiko tersedak dan tercekik. `[jeda 0.4s]`

### [s09 · 3:38–3:57] Kapan Harus ke Dokter Gigi Anak atau Dokter Spesialis Anak? *(42 kata)*
`[tegas hati-hati, terukur]`  
Segera periksa ke **Dokter Gigi Anak** atau **Dokter Spesialis Anak** bila tampak **bercak putih seperti kapur** di garis gusi, garis cokelat, lubang, anak **meringis saat mengunyah**, sering **batuk atau tersedak**, selalu **muntah naik tekstur**, atau **belum mampu mengunyah lunak melewati 12 bulan**. `[jeda 0.4s]`

### [s10 · 3:57–4:16] Penutup Modul 4 & Jembatan ke Modul 5 *(41 kata)*
`[hangat, bangga, menyemangati menuju Modul 5]`  
Selamat, Bunda dan Ayah telah menuntaskan seluruh perkakas praktis **Modul 4**! Di **Modul 5** berikutnya, kita akan membaca **kurva pertumbuhan WHO dan Buku KIA**, daftar **Red Flags lengkap**, serta **kolaborasi multidisiplin**. Yuk cek panduan per usia dan kerjakan kuis di bawah! `[musik swell & fade out 1.8s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### Scene `s01` — Pembuka: Dua Penjaga Rongga Mulut yang Sering Terlewat
- **Timing & Durasi + Act/Beat:** `0:00–0:18` (`18s` · frame `0–540`) · **Act 1: Penjaga Rongga Mulut** · Beat 1 (Pembuka Penutup Modul 4).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Angka hantu `"04.5"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · LESSON 4.5 (PENUTUP MODUL)` + `logo-mark.svg`. Tengah (`y: 235..740`): `two-oral-guardians.svg` — 2 kartu perisai besar berdampingan (`760×470px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 795..890`): pertanyaan pembuka ringan.
- **Visual Hero (`two-oral-guardians.svg`):**
  - **Kartu Kiri (`#1A2744`, border Teal, `illo-bowl.svg`):** **`PENJAGA #1 · OROMOTOR`** — *Latihan keterampilan mengunyah aman*.
  - **Kartu Kanan (`#1A2744`, border Star Yellow, ikon perisai gigi geometris bersih):** **`PENJAGA #2 · CEGAH ECC`** — *Kebersihan gigi-mulut bebas nyeri*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "mengemut lama atau meringis saat mengunyah"` (`0:04.5`) → 2 tag kecil Coral `"Mengemut Lama?"` · `"Meringis?"` muncul redup di bawah lalu mereda.
  - `Saat VO: "latihan mengunyah atau oromotor"` (`0:10.5`) → Kartu Kiri `OROMOTOR` menyala terang.
  - `Saat VO: "pencegahan karies gigi dini atau Early Childhood Caries"` (`0:13.8`) → Kartu Kanan `CEGAH ECC` menyala terang.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka Lesson `4.5`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:17.2–0:18.0`):** Kartu Kiri `OROMOTOR` meluncur membesar ke pusat membuka kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:10.5` & `0:13.8` `sfx-wood-pop.wav`; `0:17.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Oromotor Anak Sehat: Tekstur IDAI Adalah "Gym" Terbaik
- **Timing & Durasi + Act/Beat:** `0:18–0:51` (`33s` · frame `540–1530`) · **Act 2: Stimulasi Oromotor & Keamanan Finger Food** · Beat 1 (Tangga Fisiologis UKK NPM IDAI 2018).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2`.
  3. Lapisan Kedalaman: Teks hantu `"IDAI"` (`Fredoka 700`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Teal `"ANAK SEHAT: TEKSTUR TEPAT WAKTU = 'GYM' OROMOTOR TERBAIK"`. Tengah (`y: 215..855`): `idai-texture-3steps.svg` — 3 tangga kartu putih bertingkat naik kiri → kanan (`lebar 520px`, elevasi naik `90px` tiap tahap, tanpa left-border stripe).
- **Visual Hero (`idai-texture-3steps.svg`):**
  1. **Tangga 1 · `6–9 Bulan` (chip `#E8EBF2`):** **`Puree (Saring) & Mashed (Lumat)`** — *Latih gerak lidah menyamping (lateral) & menelan tekstur kental*.
  2. **Tangga 2 · `9–12 Bulan` (chip `#FFF2C7`):** **`Minced, Chopped & Finger Foods`** — *Latih merapatkan bibir di sendok & menggigit tekstur lebih padat*.
  3. **Tangga 3 · `12–23 Bulan` (chip `#D5F1E8`):** **`Makanan Keluarga & Gelas Terbuka`** — *Gerak kunyah rotasi efisien & transisi lepas botol*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "makanan dan kenaikan tekstur tepat waktu adalah latihan oromotor terbaik"` (`0:21.5`) → Pill atas menyala Teal.
  - `Saat VO: "6 sampai 9 bulan memakai puree dan lumat ... gerak lidah menyamping"` (`0:30.0`) → Tangga 1 memantul naik.
  - `Saat VO: "9 sampai 12 bulan naik ke cincang dan finger food ... bibir serta menggigit"` (`0:38.0`) → Tangga 2 memantul naik.
  - `Saat VO: "12 sampai 23 bulan beradaptasi ke makanan keluarga dan gelas terbuka"` (`0:45.0`) → Tangga 3 memantul naik tertinggi.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Leaflet Resmi UKK Nutrisi dan Penyakit Metabolik IDAI (10 Oktober 2018)"` — tampil `0:29.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro naik mengikuti 3 tangga. **Transisi keluar (`0:50.2–0:51.0`):** Tangga 3 meluas vertikal ke atas menyingkap panggung data gelap `s03`.
- **Cue Musik & SFX:** BGM `0.19`. `0:30.0`, `0:38.0`, `0:45.0` 3 ketukan naik `sfx-wood-pop.wav`; `0:50.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Kejujuran Bukti Terapi Sensorimotor Oral (Wilson 2021)
- **Timing & Durasi + Act/Beat:** `0:51–1:19` (`28s` · frame `1530–2370`) · **Act 2** · Beat 2 (Memisahkan Anak Sehat vs Populasi Klinis).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Grid Teknis: Garis halus Slate `#45557A` (`opacity 0.22`).
  3. Lapisan Kedalaman: Angka hantu `"21"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 74px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"TERAPI SENSORIMOTOR ORAL · KEJUJURAN BUKTI WILSON (2021)"`. Tengah (`y: 205..620`): `wilson-2021-breakdown.svg` — 4 kartu metrik ringkas sejajar (`lebar 400px`, gap `36px`, tanpa left-border stripe). Bawah (`y: 670..875`): pita kesimpulan Teal-Slate.
- **Visual Hero (`wilson-2021-breakdown.svg` — Data Eksak `PMC8585681`):**
  1. **`52%` (`11/21 studi`)** — *Khusus anak Cerebral Palsy* (aksen Slate).
  2. **`57%` (`12/21 studi`)** — *Tanpa kelompok pembanding* (aksen Yellow).
  3. **`100%`** — *Intervensi multimodal (`2–6` metode)* (aksen Teal).
  4. **`1 Studi Kasus` (`n = 1`)** — *Hanya 1 studi pada anak tipikal* (aksen Coral).
  - **Pita Bawah `#0F1A30`:** **`Bukti Awal (Preliminary Evidence) pada Populasi Klinis · Belum Ada Pedoman Konsensus`** → *"Gangguan mengunyah klinis → Evaluasi Sp.A / Sp.KFR & Terapis"*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Wilson tahun 2021 menelaah 21 studi"` (`0:54.0`) → Badge `Scoping Review · 21 Studi` menyala.
  - `Saat VO: "52 persen khusus anak cerebral palsy ... 57 persen tanpa pembanding ... 100 persen multimodal ... satu studi kasus anak tipikal"` (`0:57.0–1:06.5`) → 4 metrik angka `tabular-nums` terisi berurutan cepat.
  - `Saat VO: "bukti awal pada populasi klinis spesifik dan belum ada pedoman konsensus ... dokter dan terapis"` (`1:08.5`) → Pita kesimpulan bawah menyala tegas.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Wilson, Simione & Polley, Int J Lang Commun Disord 2021; 56(6):1316–1333 (PMC8585681)"` — tampil `0:54.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`1:18.2–1:19.0`):** Kartu metrik melipat menyatu lalu membelah tengah menjadi **papan split Hindari vs Aman *Finger Food*** di kanvas terang `s04`.
- **Cue Musik & SFX:** BGM `0.17`. 4 klik `sfx-metric-tick.wav`; `1:18.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Potongan Aman Finger Food Anti-Tersedak
- **Timing & Durasi + Act/Beat:** `1:19–1:51` (`32s` · frame `2370–3330`) · **Act 2** · Beat 3 (Keamanan Anti-Tersedak & Tes Pencet Dua Jari).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Split Wash: Lapisan lembut Alert Crimson tint `#FDECEC` di separuh kiri & Teal tint `#D5F1E8` di separuh kanan (`opacity 0.50`).
  3. Lapisan Kedalaman: Teks hantu `"AMAN"` (`Fredoka 700`, `320px`, Navy `opacity 0.04`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 68px`): strip Navy `"3 SYARAT WAJIB: DUDUK TEGAK · PENGAWASAN PENUH · LULUS TES PENCET DUA JARI"`. Tengah (`y: 195..865`): `fingerfood-safe-vs-choke.svg` — 2 papan kontras sejajar (`780×640px`, gap `60px`, tanpa left-border stripe).
- **Visual Hero (`fingerfood-safe-vs-choke.svg` — Geometris Datar Jelas):**
  - **Papan Kiri — HINDARI (Risiko Tersedak, badge `#D93B3B`):**
    1. Ikon bola padat merah — **`Bulat Utuh & Licin`** *(anggur, tomat ceri, bakso)*
    2. Ikon koin merah — **`Irisan Koin & Mentah Keras`** *(wortel/sosis irisan koin, apel mentah)*
    3. Ikon oval keras — **`Kacang Utuh, Popcorn & Permen Keras`**
  - **Papan Kanan — AMAN (Sesuai Usia, badge `#12977A`):**
    1. Ikon 4 potongan baji memanjang — **`Belah Empat Memanjang`** *(anggur & tomat ceri)*
    2. Ikon batang persegi bulat — **`Stik Kukus Empuk Seukuran Jari`** *(wortel/labu/brokoli kukus, telur, tahu)*
    3. Ikon serat halus — **`Daging Suwir Halus / Irisan Tipis Lembut`**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "duduk tegak, pengawasan penuh orang dewasa, dan lulus Tes Pencet Dua Jari"` (`1:21.5`) → 3 syarat di strip Navy atas menyala berurutan (`stagger 0.4s`).
  - `Saat VO: "Hindari makanan bulat utuh licin ... irisan koin ... apel mentah keras, kacang utuh, serta permen keras"` (`1:30.0–1:41.0`) → 3 item Papan Kiri terpalang & menyala Crimson.
  - `Saat VO: "belah empat memanjang ... stik kukus empuk, atau daging suwir halus"` (`1:42.5–1:50.0`) → 3 item Papan Kanan tercentang menyala Teal.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: Tahapan finger food mulai 9–12 bln (IDAI, 2018) & prinsip keamanan anti-tersedak"` — tampil `1:22.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`1:50.2–1:51.0`):** Garis pemisah vertikal tengah menyapu ke kanan berubah menjadi **panggung Slate `s05`** untuk Penjaga #2 (Gigi Susu & ECC).
- **Cue Musik & SFX:** BGM `0.17` (tegas & fokus keselamatan). `1:31.0`, `1:35.5`, `1:39.0` `sfx-stamp-soft.wav`; `1:43.0`, `1:46.5`, `1:49.0` `sfx-wood-pop.wav`; `1:50.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Mengapa Karies Gigi Dini (ECC) Memicu GTM?
- **Timing & Durasi + Act/Beat:** `1:51–2:10` (`19s` · frame `3330–3900`) · **Act 3: Pencegahan Early Childhood Caries (AAPD 2025)** · Beat 1 (Dampak ECC Terhadap Nafsu Makan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"ECC"` (`Fredoka 700`, `360px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Kidomido Red `"PENJAGA #2 · CEGAH KARIES GIGI DINI (ECC · AAPD 2025)"`. Kiri (`x: 110..760`): ikon gigi sulung geometris bersih + mitos dicoret `"Nanti juga tanggal sendiri"`. Kanan (`x: 820..1810`): `ecc-pain-gtm-chain.svg` (3 kartu dampak klinis berpanah ke `"Anak Menolak Makan"`).
- **Visual Hero (`ecc-pain-gtm-chain.svg`):**
  - Definisi ringkas AAPD (2025): **`ECC (< 72 Bulan)`** = ≥1 permukaan gigi sulung berlubang, hilang karena karies, atau ditambal.
  - 3 Kartu Dampak Putih (chip `#FFE4E0`, tanpa left-border stripe): **`1. Nyeri Kronis & Ngilu`** (terutama makanan dingin/padat) · **`2. Infeksi Rongga Mulut`** · **`3. Defisiensi Nutrisi`** *(kaitan anemia besi & vitamin D)* → menyatu ke pill Crimson **`Memicu GTM / Tolak Makan`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Jangan diremehkan karena nanti tanggal sendiri"` (`1:53.0`) → Pill mitos `"Nanti tanggal sendiri"` dicoret rapi.
  - `Saat VO: "AAPD tahun 2025 ... nyeri kronis, infeksi, hingga defisiensi nutrisi yang membuat anak menolak makan"` (`1:58.0–2:09.0`) → 3 kartu dampak menyala urut lalu mengunci pada panah `"Menolak Makan"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: AAPD Policy on Early Childhood Caries (Revisi Terbaru 2025; Ref Manual 2026:101–105)"` — tampil `1:58.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`2:09.2–2:10.0`):** Ikon gigi bersih memancarkan kilau putih-Teal meluas memenuhi layar membuka kanvas terang takaran pasta gigi `s06`.
- **Cue Musik & SFX:** BGM `0.18`, swell halus `0.28` di `2:09.2`. `1:54.5` `sfx-stamp-soft.wav`; `2:03.0` `sfx-wood-pop.wav`; `2:09.2` `sfx-sparkle-clean.wav`.

### Scene `s06` — Protokol AAPD 2025: Sikat 2× & Takaran 1.000 ppm Fluoride
- **Timing & Durasi + Act/Beat:** `2:10–2:44` (`34s` · frame `3900–4920`) · **Act 3** · Beat 2 (Klimaks Dosis Pasta Gigi 1.000 ppm — Zero Merek!).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Glow: Dual wash lembut Teal tint `#D5F1E8` (kiri) & Slate tint `#E8EBF2` (kanan).
  3. Lapisan Kedalaman: Angka hantu `"1000"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 70px`): slab pill miring `-2deg` Teal `"SIKAT 2× SEHARI SEJAK GIGI PERTAMA · PASTA GIGI 1.000 ppm FLUORIDE"`. Tengah (`y: 205..670`): `fluoride-dose-scale.svg` — 2 kartu visual perbandingan sikat gigi polos tanpa merek (`780×440px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 715..875`): strip instruksi Navy `"Ditakar & Didampingi Orang Tua · Berkumur Minimal / Tanpa Berkumur"`.
- **Visual Hero (`fluoride-dose-scale.svg` — Proporsi Visual Akurat & Zero Merek):**
  - **Kartu Kiri — `USIA < 3 TAHUN` (badge `#D5F1E8`):** Kepala sikat gigi polos dengan **elips tipis mungil Teal**:
    - **`Sebutir Beras (Smear)`** · `tabular-nums`: **`~0,1 mg fluoride`**
    - Sub-label: *Mulai segera sejak erupsi gigi pertama — jangan tunggu pintar berkumur*.
  - **Kartu Kanan — `USIA 3–6 TAHUN` (badge `#E8EBF2`):** Kepala sikat gigi polos dengan **bulatan kecil Teal**:
    - **`Seukuran Kacang Polong (Pea-Sized)`** · `tabular-nums`: **`~0,25 mg fluoride`**
    - Sub-label: *Tetap ditakar & didampingi orang tua*.
  - **Strip Bawah Navy `#1A2744` (`illo-star.svg` mini):** **`Berkumur Minimal atau Cukup Meludah`** *(biarkan lapisan tipis fluoride melindungi email gigi)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "dua kali sehari sejak gigi pertama tumbuh ... berfluoride seribu ppm"` (`2:13.0`) → Slab pill atas menyala dengan lencana `2×/Hari · 1.000 ppm F`.
  - `Saat VO: "di bawah 3 tahun ... butir beras atau smear, sekitar 0,1 miligram"` (`2:22.0`) → Kartu Kiri menyala; titik elips beras berdenyut lembut.
  - `Saat VO: "3 sampai 6 tahun seukuran kacang polong atau pea-sized, sekitar 0,25 miligram"` (`2:29.5`) → Kartu Kanan menyala; titik kacang polong berdenyut lembut.
  - `Saat VO: "Orang tua yang menakar ... berkumur minimal atau cukup meludah"` (`2:36.5`) → Strip bawah Navy terangkat terang.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: AAPD Policy on ECC (Revisi 2025) & AAPD Fluoride Therapy (2023; 1.000–1.500 ppm F)"` — tampil `2:13.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`2:43.2–2:44.0`):** Kepala sikat gigi menyapu horizontal ke kanan membawa panggung malam Dark Navy `s07`.
- **Cue Musik & SFX:** BGM `0.18`. `2:23.0` & `2:30.5` `sfx-sparkle-clean.wav`; `2:37.0` `sfx-wood-pop.wav`; `2:43.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — 4 Kebiasaan AAPD 2025: Malam Hari, Gula, Jus & Dental Home
- **Timing & Durasi + Act/Beat:** `2:44–3:18` (`34s` · frame `4920–5940`) · **Act 3** · Beat 3 (4 Pilar Kebiasaan Pencegahan ECC).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Star Yellow `#FCBF10` (`opacity 0.14`, kiri atas di sekitar bulan) + Teal `#12977A` (`opacity 0.14`, kanan bawah).
  3. Lapisan Kedalaman: Angka hantu `"04"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 70px`): slab pill miring `-2deg` Star Yellow (teks Navy) `"4 KEBIASAAN PENCEGAHAN ECC · AAPD 2025"`. Tengah (`y: 195..875`): `aapd-4habits-night.svg` — grid 2×2 kartu Navy-terang (`#1A2744`, border Slate, `780×310px`, gap `40px`, tanpa left-border stripe).
- **Visual Hero (`aapd-4habits-night.svg`):**
  1. **Kartu 1 — Malam Hari `> 12 Bulan` (`illo-moon.svg` + `illo-heart.svg`):** **`Hindari Botol / Menyusu Sepanjang Malam`** — Alur Teal: `Makan/Menyusu Terakhir → Sikat Gigi → Tidur` + pill suportif lembut `"Tetap Dukung Manfaat ASI Lanjutan"`.
  2. **Kartu 2 — Gula (`< 2 Tahun`, chip `#FFE4E0`, ikon `ban`):** **`Nol Gula Tambahan (< 2 Tahun)`** — *Selaras konsensus AAP / AHA / AND / AAPD & WHO 2023*.
  3. **Kartu 3 — Jus & Air Putih (chip `#FFF2C7`, ikon `droplets`):** **`Nol Jus < 1 Thn · Maks ~120 mL (1–3 Thn)`** — *Jus 100% tanpa gula; air putih `120–240 mL` untuk 6–12 bln*.
  4. **Kartu 4 — Dental Home (chip `#D5F1E8`, ikon `calendar-check`):** **`Kunjungan Dokter Gigi ≤ 12 Bulan`** — *Dalam 6 bulan sejak gigi pertama tumbuh, paling lambat usia 1 tahun*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hindari botol susu dan menyusu sepanjang malam setelah 12 bulan ... tetap mendukung ASI lanjutan"` (`2:47.5`) → Kartu 1 menyala; urutan 3 langkah & pill suportif ASI muncul lembut.
  - `Saat VO: "nol gula tambahan di bawah 2 tahun"` (`3:01.0`) → Kartu 2 menyala Coral-Yellow.
  - `Saat VO: "nol jus di bawah 1 tahun, dan maksimal sekitar 120 mililiter"` (`3:04.8`) → Kartu 3 menyala dengan angka `0 mL (<1 Thn)` & `Maks ~120 mL (1–3 Thn)`.
  - `Saat VO: "kunjungi dokter gigi pertama paling lambat usia 12 bulan"` (`3:12.5`) → Kartu 4 menyala Teal dengan badge `Dental Home ≤ 12 Bln`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: AAPD Policy on ECC (2025) & AAPD Perinatal and Infant Oral Health Care (2025)"` — tampil `2:48.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:17.2–3:18.0`):** Kartu 4 meluas penuh berubah warna menjadi **panggung Deep Teal `s08`** untuk panduan aman *teething*.
- **Cue Musik & SFX:** BGM `0.18`, swell halus `0.28` di `3:17.2`. 4 ketukan `sfx-wood-pop.wav`; `3:17.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Keamanan Saat Tumbuh Gigi (AAPD Perinatal 2025)
- **Timing & Durasi + Act/Beat:** `3:18–3:38` (`20s` · frame `5940–6540`) · **Act 4: Keamanan Teething & Tanda ke Dokter** · Beat 1 (Aman vs Larangan Teething).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"AMAN"` (`Fredoka 700`, `320px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 76px`): slab pill Star Yellow (teks Navy) `"KEAMANAN SAAT TUMBUH GIGI (TEETHING) · AAPD PERINATAL 2025"`. Tengah (`y: 225..845`): `teething-safe-vs-ban.svg` — Kartu Aman di kiri (`lebar 640px`) vs 3 Kartu Larangan di kanan (`lebar 960px`, bertumpuk vertikal, tanpa left-border stripe).
- **Visual Hero (`teething-safe-vs-ban.svg`):**
  - **Kiri (Kartu Putih, chip `#D5F1E8`, ikon `shield-check`):** **`AMAN: Teether Dingin Bersih`** — *Dinginkan di kulkas, BUKAN beku keras di freezer*.
  - **Kanan (3 Kartu Putih Berpalang Alert Crimson `#B82B2B`, chip `ban`):**
    1. **`KONTRAINDIKASI: Gel Benzokain (< 2 Tahun)`** — *Risiko gangguan darah serius (methemoglobinemia)*.
    2. **`TIDAK DIANJURKAN: Gel Lidokain Topikal`**
    3. **`TIDAK DIANJURKAN: Kalung Teething Amber`** — *Risiko tersedak & tercekik*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "teether dingin bersih yang tidak beku keras"` (`3:20.0`) → Kartu Kiri menyala Teal dengan centang animasi.
  - `Saat VO: "mengontraindikasikan gel benzokain di bawah 2 tahun ... gangguan darah serius"` (`3:24.8`) → Kartu Larangan 1 terpalang tegas Crimson.
  - `Saat VO: "gel lidokain maupun kalung amber karena risiko tersedak dan tercekik"` (`3:32.0`) → Kartu Larangan 2 & 3 terpalang tegas.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Sumber: AAPD Perinatal and Infant Oral Health Care (Revisi 2025; Ref Manual 2026:361–365)"` — tampil `3:25.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:37.2–3:38.0`):** Tiga kartu larangan melipat ke atas membuka kanvas terang panel rujukan dokter `s09`.
- **Cue Musik & SFX:** BGM `0.17` (tegas & fokus). `3:20.5` `sfx-wood-pop.wav`; `3:25.5`, `3:32.0`, `3:34.5` `sfx-stamp-soft.wav`; `3:37.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Kapan Harus ke Dokter Gigi Anak atau Dokter Spesialis Anak?
- **Timing & Durasi + Act/Beat:** `3:38–3:57` (`19s` · frame `6540–7110`) · **Act 4** · Beat 2 (Tanda Karies & Oromotor Klinis).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pita Header Kontras: Blok Alert Crimson `#B82B2B` (`y: 72..188`, `x: 96..1824`, `rx: 22px`).
  3. Lapisan Kedalaman: Teks hantu `"CEK"` (`Fredoka 700`, `320px`, Navy `opacity 0.04`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72..188`): pita Alert Crimson `"SEGERA KE DOKTER GIGI ANAK (Sp.KGA) ATAU DOKTER SPESIALIS ANAK (Sp.A) BILA:"` + chip `stethoscope`. Tengah (`y: 235..850`): 2 kartu kelompok besar putih berdampingan (`780×570px`, gap `60px`, tanpa left-border stripe).
- **Visual Hero:**
  - **Kartu Kiri — Tanda Gigi & Nyeri (chip `#FDECEC`, arah ke `Sp.KGA`):**
    - Bercak putih seperti kapur (*white spot*) di garis gusi
    - Garis cokelat/hitam, lubang gigi, gusi bengkak, bau mulut menetap
    - Meringis saat menggigit makanan dingin/padat atau kunyah 1 sisi
  - **Kartu Kanan — Tanda Oromotor & Menelan (chip `#FFE4E0`, arah ke `Sp.A / Sp.KFR`):**
    - Sering batuk atau tersedak saat makan/minum
    - Selalu muntah setiap kali tekstur dinaikkan
    - Belum mampu mengunyah makanan lunak melewati usia 12 bulan
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bercak putih seperti kapur di garis gusi, garis cokelat, lubang, anak meringis saat mengunyah"` (`3:41.5`) → Kartu Kiri & 3 butir tandanya menyala urut.
  - `Saat VO: "sering batuk atau tersedak, selalu muntah naik tekstur, atau belum mampu mengunyah lunak melewati 12 bulan"` (`3:49.5`) → Kartu Kanan & 3 butir tandanya menyala urut.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: AAPD ECC Policy (2025) & indikasi evaluasi oromotor klinis"` — tampil `3:42.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`3:56.2–3:57.0`):** Kedua kartu berputar **3D flip** membuka selebrasi penutup Modul 4 di panggung gelap Navy `s10`.
- **Cue Musik & SFX:** BGM `0.18`. `3:42.0` & `3:50.0` `sfx-wood-pop.wav`; `3:56.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Penutup Modul 4 & Jembatan ke Modul 5
- **Timing & Durasi + Act/Beat:** `3:57–4:16` (`19s` · frame `7110–7680`) · **Act 5: Tuntas Modul 4 & Navigasi Modul 5** · Beat 1 (Rangkuman 5 Perkakas & Preview Modul 5).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.26`, kiri) + Star Yellow `#FCBF10` (`opacity 0.18`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"M5 →"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 96px`): `logo-mark.svg` + badge Star Yellow `"MODUL 4 TUNTAS!"`. Tengah-atas (`y: 210..370`): 5 pill perkakas Modul 4 sejajar (`4.1 Feeding Rules` · `4.2 sDOR + 7 Langkah` · `4.3 Food Journal` · `4.4 Repeated Exposure` · `4.5 Oromotor & Gigi`) dengan `illo-star.svg` mini. Tengah-bawah (`y: 440..685`): kartu preview `Modul 5`. Bawah (`y: 765..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #12977A`, `rx: 26px`) bertajuk `"Berikutnya · Modul 5: Kurva Pertumbuhan, Red Flags & Kolaborasi Multidisiplin"` dengan chip `award` dan 3 tag mikro (`Kurva WHO / KIA` · `Red Flags Lengkap` · `Dental Home & Tim Medis`). Tombol pill Teal `#12977A`: `"Buka Panduan per Usia & Kuis Lesson 4.5 →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Selamat, Bunda dan Ayah telah menuntaskan seluruh perkakas praktis Modul 4"` (`3:57.5`) → Badge `"MODUL 4 TUNTAS!"` & 5 pill perkakas memantul berurutan cepat (`stagger 0.15s`).
  - `Saat VO: "Modul 5 berikutnya ... kurva pertumbuhan WHO dan Buku KIA, daftar Red Flags lengkap, serta kolaborasi multidisiplin"` (`4:03.5`) → Kartu preview Modul 5 menyala terang.
  - `Saat VO: "cek panduan per usia dan kerjakan kuis di bawah"` (`4:11.0`) → Tombol CTA Teal berdenyut halus; hold bersih `2.5s`.
- **Sitasi Mikro di Layar:** Tidak ada (penutup Modul 4 & jembatan ke Modul 5).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `4:10.5` BGM swell hangat ke `0.38` (strings halus masuk), resolve chord & fade out di `4:14.2–4:16.0`. `3:58.0` `sfx-check-bell.wav`; `4:11.0` `sfx-sparkle-clean.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Tahapan stimulasi oromotor anak sehat: `6–9 bln` (*puree/mashed*, gerak lidah lateral), `9–12 bln` (*minced/chopped/finger foods*, merapatkan bibir & menggigit), `12–23 bln` (makanan keluarga) (`s02`) | 100% cocok (`04-05` & `M4-C05`) | **Leaflet Resmi UKK NPM IDAI (2018)** (`idai-2018-leaflet-mpasi`) (`pedoman`) |
| *Scoping review* terapi sensorimotor oral: **`21` studi** — **`52%` (`11/21`) khusus *cerebral palsy***, **`57%` (`12/21`) tanpa pembanding**, **`100%` multimodal (`2–6` metode)**, hanya **`1` studi kasus (`n = 1`)** pada anak berkembang tipikal → **bukti awal (*preliminary evidence*) pada populasi klinis spesifik**, belum ada pedoman konsensus (`s03`) | 100% cocok (`04-05` & `M4-C05`) | **Wilson, Simione & Polley (2021)**, *Int J Lang Commun Disord* `PMC8585681` (`systematic_review`) |
| Keamanan anti-tersedak *finger food*: duduk tegak, pengawasan penuh, lulus Tes Pencet Dua Jari, hindari bulat utuh licin (anggur/tomat ceri/bakso), irisan koin, mentah keras, kacang utuh, popcorn, permen keras (`s04`) | 100% cocok (`04-05`) | **IDAI (2018)** & praktik keselamatan makan pediatrik (`pedoman`) |
| **ECC** (`< 72 bulan`) berdampak nyeri kronis, infeksi, dan defisiensi nutrisi (kaitan anemia besi & vit D); sikat gigi **`2×` sehari sejak erupsi gigi pertama** memakai pasta gigi **`1.000 ppm` fluoride**: **`< 3 tahun` = sebutir beras (*smear*, `~0,1 mg F`)**, **`3–6 tahun` = kacang polong (*pea-sized*, `~0,25 mg F`)**, ditakar orang tua, **berkumur minimal / tidak berkumur** (`s05`, `s06`) | 100% cocok (`04-05` & `M4-C05`) | **AAPD ECC Policy (Revisi 2025)** (`p_eccconsequences26.pdf`) & **AAPD Fluoride Therapy (2023)** (`pedoman`) |
| Hindari botol & menyusu *on-demand*/nokturnal **`> 12 bulan`** (tetap mengakui manfaat ASI lanjutan), **nol gula tambahan `< 2 tahun`**, **nol jus `< 1 tahun`** & maks **`~120 mL` (`4 oz`)** jus 100%/hari usia `1–3 tahun`, air putih `120–240 mL`/hari usia `6–12 bln`, kunjungan ***Dental Home* `≤ 12 bulan`** (`s07`) | 100% cocok (`04-05` & `M4-C05`) | **AAPD ECC Policy (Revisi 2025)** & **AAPD Perinatal OHC (2025)** (`pedoman`) |
| Keamanan *teething*: *teether* dingin bersih (bukan beku keras); **kontraindikasi gel benzokain `< 2 tahun`** (risiko *methemoglobinemia*), tidak dianjurkan gel lidokain & **kalung *teething* amber** (risiko tersedak/tercekik) (`s08`) | 100% cocok (`04-05` & `M4-C05`) | **AAPD Perinatal and Infant Oral Health Care (Revisi 2025)** (`pedoman`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** mengutip Wilson et al. (2021) seolah-olah mewajibkan terapi senam/pijat oromotor klinis bagi semua bayi sehat — wajib selalu pisahkan tegas anak sehat (**IDAI 2018**) vs populasi klinis (**Wilson 2021** = bukti awal multimodal).
- **DILARANG** menyuruh menunda pasta gigi berfluoride sampai usia 2–3 tahun atau sampai anak pintar berkumur — wajib sesuai **AAPD (2023 & 2025)**: **`1.000 ppm` fluoride sejak gigi pertama tumbuh** dengan takaran *smear* (`< 3 thn`) vs *pea-sized* (`3–6 thn`).
- **DILARANG** menyuruh menyapih ASI mendadak pada usia 12 bulan — jaga nada suportif: fokus pada urutan *makan/menyusu terakhir → sikat gigi bersih → tidur* dan menghindari susu menggenang sepanjang malam.
- **DILARANG** menyebut atau menampilkan merek komersial pasta gigi, sikat gigi, *teether*, atau gelas minum apa pun.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, *left-border stripe*, atau transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-5.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Star Yellow `#FCBF10` di kiri-bawah; angka hantu `"1000"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Star Yellow `#FFF2C7` (`Poppins 600 · 28px`, `#8A5F00`): `"MODUL 4 · LESSON 4.5 (PENUTUP)"`
  - Judul besar 2 baris (`Fredoka 700 · 84px`, putih): `"Oromotor &"` / slab pill miring `-2.5deg` Teal `#12977A` `"Cegah Karies Gigi"`
  - Sub-label (`Poppins 500 · 32px`, `#D5F1E8`): `"Finger Food Aman · 1.000 ppm Fluoride · AAPD 2025"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Ilustrasi flat-vector sikat gigi polos dengan 2 skala titik takaran (`Butir Beras <3 Thn` vs `Kacang Polong 3–6 Thn`) di samping lencana `"Tes Pencet 2 Jari"` — **nol wajah/maskot, nol emoji, nol merek**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-05-latihan-oromotor-gigi.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:18" label="Oromotor anak sehat: 3 tangga tekstur IDAI 2018" />` | 6–9, 9–12, 12–23 bulan | `### 1. Untuk Bayi & Batita Sehat: Makanan & Tekstur Adalah "Gym" Oromotor Terbaik` |
| `<Timestamp t="0:51" label="Kejujuran bukti terapi sensorimotor (Wilson 2021)" />` | 21 studi, 52% CP, bukti awal klinis | `### 2. Untuk Gangguan Mengunyah Klinis: Kejujuran Bukti Terapi Sensorimotor Oral` |
| `<Timestamp t="1:19" label="Potongan finger food aman vs risiko tersedak" />` | Tes Pencet Dua Jari & belah 4 memanjang | Diagram `Panduan Potongan Aman Finger Food Anti-Tersedak` |
| `<Timestamp t="1:51" label="Kenapa karies gigi dini (ECC) memicu GTM?" />` | Nyeri kronis, infeksi, defisiensi nutrisi | `## Pencegahan Early Childhood Caries (ECC): Pedoman Terbaru AAPD (2025)` |
| `<Timestamp t="2:10" label="Takaran pasta gigi 1.000 ppm: beras vs kacang polong" />` | Sikat 2× sejak gigi pertama, berkumur minimal | `### 1. Sikat Gigi 2× Sehari Sejak Gigi Pertama dengan Pasta Gigi 1.000 ppm Fluoride` |
| `<Timestamp t="2:44" label="4 kebiasaan AAPD 2025: malam >12 bln, gula, jus, Dental Home" />` | Suportif ASI, nol gula <2 thn, ≤12 bln | `### 2. Kebiasaan Minum Malam Hari (>12 Bulan) & Aturan Gula Tambahan` |
| `<Timestamp t="3:18" label="Keamanan teething: hindari benzokain & kalung amber" />` | AAPD Perinatal 2025 | `<Callout type="warning" title="Keamanan Saat Tumbuh Gigi ...">` |
| `<Timestamp t="3:38" label="Tanda harus ke Sp.KGA atau Sp.A & jembatan Modul 5" />` | White spot, meringis, tersedak | `<Callout type="doctor" ...>` & `## Ringkasan & Cek Pemahaman` |
