# Production Brief — Lesson 3.2: Tangga Tekstur, Frekuensi & Porsi per Usia

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `3.2` Kursus Anti-GTM KidoMido. Seluruh angka kalori (`200 / 300 / 550 kkal/hari`), klarifikasi porsi 9–11 bulan tabel primer IDAI (`125 mL`), rasio energi (`70:30 → 50:50 → 30:70`), jendela kritis *lumpy solids* ALSPAC (`6–9 bln` vs `≥ 10 bln`), dan batas susu batita lintas modul telah disinkronkan 100% dengan `content/modul-03/03-02-tangga-tekstur-porsi.mdx`, `research/modul-03-evidence.md` (`M3-C02`), dan `research/modul-02-evidence.md` (`M2-C12`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.2` · `videos/l-3-2/` (HTML: `/videos/l-3-2/index.html`, MP4: `/videos/l-3-2.mp4`, Poster: `/videos/l-3-2.jpg`, Captions: `/videos/l-3-2.vtt`) |
| **Judul & Subjudul** | **Tangga Tekstur, Frekuensi & Porsi per Usia** — *Panduan praktis 6–8 bulan, 9–11 bulan, dan 12–23 bulan* |
| **Sumber MDX & Evidence** | `content/modul-03/03-02-tangga-tekstur-porsi.mdx` · `research/modul-03-evidence.md` (`M3-C02`) & `research/modul-02-evidence.md` (`M2-C12`) · 6 sumber terverifikasi (`idai-2020-nutrisi-batita`, `idai-2018-mpasi-booklet`, `dewey-brown-2003-cf-energy`, `who-cf-health-topic`, `who-2023-cf`, `coulthard-2009-lumpy-solids-alspac`) + sinkronisasi batas susu Modul 1 (`idai-2015-gtm`, `espghan-2017-cf`) |
| **Target Durasi & Frame** | **4:47** (`287 detik`, `8.610 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **619 kata** (plain text di `videos/l-3-2/vo-script.txt`), ritme jernih-praktis **~129,4 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `3.3` |
| **Arc Emosi** | Empati hangat ("takut tersedak & bingung takaran") → Lega mendapat peta angka presisi 3 anak tangga (`200 / 300 / 550 kkal`) → Teliti di tiap jenjang usia (termasuk klarifikasi jujur `125 mL` IDAI & jendela ALSPAC `6–9 bln`) → Terbuka matanya melihat pergeseran rasio `70:30` agar tidak terbalik di usia 1 tahun → Percaya diri naik tekstur dengan Uji Cubit Dua Jari → Sigap konsultasi Sp.A & siap masuk Lesson `3.3` |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka energi (`200`, `300`, `550 kkal`), volume (`125 mL`, `150–250 mL`), rasio (`70:30`, `50:50`), & slab pill · **Poppins** (`400`–`600`) untuk rincian tekstur, catatan akurasi, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Gunakan mangkuk gelas ukur geometris, tangga progresif, sendok miring uji kekentalan, diagram potongan aman, gelombang akustik *gagging* vs *choking*, dan ikon kapsul jari geometris — semua dengan border keliling penuh (`rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark kanan-atas penutup (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk ukur `250 mL` bertanda garis skala `½ (125 mL)` & `¾–1 (150–250 mL)`.
  - `illo-abacus.svg` — aksen hitung kalkulator energi (`s08`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `nine-month-pause-bowl.svg` — mangkuk bubur saring terlalu halus berlabel `9 Bulan` + ikon tanda tanya Coral dan botol susu mendominasi di kanan.
  2. `three-step-texture-ladder.svg` — tangga visual 3 anak tangga menanjak (`6–8 bln · 200 kkal`, `9–11 bln · 300 kkal`, `12–23 bln · 550 kkal`) dengan badge harmonisasi `IDAI 2018 & 2020 · PAHO/WHO 2003 · Selaras WHO 2023`.
  3. `spoon-tilt-viscosity.svg` — dua sendok miring `45°` berdampingan: kiri Teal (`Bubur Kental · Menempel Stabil`) vs kanan Coral dicoret (`Bubur Encer · Menetes Cair`) + mangkuk ukur `2–3 sdm → 125 mL`.
  4. `stage2-125ml-clarify-alspac.svg` — mangkuk ukur `250 mL` terisi tepat garis **`125 mL (½ Mangkuk · Tabel Resmi IDAI)`** dengan badge klarifikasi `Bukan 125–200 mL di Tabel IDAI` + kartu jendela kritis ALSPAC (`6–9 bln` vs `≥ 10 bln`, `n = 7.821`).
  5. `family-table-safe-cuts.svg` — piring makanan keluarga `150–250 mL` + 3 ikon potongan aman geometris (buah bulat dibelah empat memanjang, kubus sayur empuk, ikon kacang utuh dicoret `< 5 thn`).
  6. `energy-ratio-flip-bars.svg` — 3 batang horizontal bertumpuk animatif (`70% ASI : 30% MPASI` → `50% : 50%` → **`30% ASI/Susu : 70% MPASI`**) dengan penanda batas susu batita `500–600 mL (IDAI 2015) / < 500 mL (ESPGHAN)`.
  7. `gums-and-gagging-panel.svg` — kiri: skema abstrak busur gusi melumat kubus lunak (tanpa wajah); kanan: perbandingan gelombang akustik `Gagging` (gelombang suara aktif Teal) vs `Choking` (garis datar senyap Crimson).
  8. `pinch-test-calculator.svg` — animasi 2 kapsul jari menjepit kubus kukus hingga lumat (`Uji Cubit Dua Jari`) + miniatur antarmuka `<Calculator mode="mpasi-energy" />`.
  9. `next-lesson-density-bridge.svg` — mangkuk ukur `125 mL` bercahaya yang membuka komposisi 3 segmen warna menuju `Lesson 3.3 · Kepadatan Energi`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `TrendingUp`, `Utensils`, `Clock`, `Scale`, `Info`, `Scissors`, `Volume2`, `VolumeX`, `Calculator`, `AlertTriangle`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *PAHO / WHO* | **PA-ho** / **we-ha-o** | Jelas saat merujuk kerangka teknis 2003 |
| *Dewey & Brown* | **DU-i dan BRAUN** | Alami, tidak kaku |
| *finger food* | **FING-ger fud** | Akrab dan natural |
| *lumpy solids* | **LAM-pi SO-lids** | Diikuti terjemahan "makanan bergumpal lunak" |
| *ALSPAC* | **AL-spak** | Konsisten dengan Lesson 2.8 |
| *Coulthard* | **KUL-tard** | Konsisten dengan Lesson 2.8 |
| *ESPGHAN* | **ES-pe-gan** | Konsisten lintas modul |
| *overfeeding* | **o-fer-FI-ding** | Ringan saat membahas susu batita |
| *gagging* | **GE-ging** | Kontras jelas dengan *choking* |
| *choking* | **CO-king** | Tegas saat menyebut kondisi darurat |
| *minced / chopped* | **mins** / **copt** | Di layar ditulis mendampingi "cincang halus / cincang kasar" |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Hangat, terstruktur, praktis seperti konsultan gizi anak yang menemani **"Bunda dan Ayah"** di dapur. Artikulasi angka (`dua ratus`, `tiga ratus`, `lima ratus lima puluh`, `seratus dua puluh lima mililiter`, `tujuh puluh persen`) wajib sangat bersih, tidak terburu-buru, dengan jeda kecil sebelum klarifikasi porsi `125 mL` (`s04`) dan peringatan rasio `70:30` (`s06`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-3-2/vo-script.txt --out videos/l-3-2/assets/vo.wav --instructions "Speak in warm, clear, practical, reassuring Indonesian like an approachable pediatrician guiding parents (Bunda dan Ayah) step by step through complementary feeding texture stages and portions. Keep a steady, articulate pace around 130 words per minute so every number (200, 300, 550 kilokalori, 125 mililiter, 70 persen) lands cleanly. Pronounce English and medical terms accurately: PAHO (PA-ho), Dewey (DU-i), finger food (FING-ger fud), lumpy solids (LAM-pi SO-lids), ALSPAC (AL-spak), Coulthard (KUL-tard), ESPGHAN (ES-pe-gan), overfeeding (o-fer-FI-ding), gagging (GE-ging), choking (CO-king). Emphasize gently when clarifying the 125 mL official IDAI 9-11 month portion and the 70:30 ratio flip at 12 months, and shift to a calm protective tone during choking safety and pediatrician warning signs."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `92 BPM`, kunci **D Mayor** (*upbeat-calm instructional*), instrumen *soft marimba*, *felt piano*, *light acoustic guitar*, dan *warm pluck bass* halus yang memberi sensasi naik tangga bertahap.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat berpindah anak tangga usia (`s03→s04→s05`) dan `+4 dB` di penutup (`s10`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + pluck ringan (membuka peta besar 3 anak tangga).
    - `s03`–`s05`: marimba ritmis lembut masuk — tiap naik tangga usia sedikit lebih cerah secara harmonis.
    - `s06`–`s08`: ritme data yang jernih dan praktis saat rasio 70:30 & uji cubit dua jari.
    - `s09` (Alert Crimson): perkusi berhenti; *calm low strings pad* protektif.
    - `s10`: kembali hangat menyambut jembatan ke Lesson `3.3`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_step_ascend.wav` — 3 nada marimba menanjak untuk 3 anak tangga usia (`s02`).
  - `sfx_spoon_drop.wav` — tetes halus vs klik padat saat uji kemiringan sendok (`s03`).
  - `sfx_info_chime.wav` — denting jernih saat kotak klarifikasi `125 mL` & badge ALSPAC muncul (`s04`).
  - `sfx_bar_slide.wav` — geseran lembut saat batang rasio `70:30 → 50:50 → 30:70` berbalik (`s06`).
  - `sfx_squish_soft.wav` — bunyi tekan lembut saat animasi uji cubit dua jari (`s08`).
  - `sfx_caution_pulse.wav` — denyut lembut pada *choking* (`s07`) dan blok Sp.A (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (619 kata) dengan plain text di `videos/l-3-2/vo-script.txt`.

### [s01 · 0:00–0:24] Hook — Gigi Baru Dua, Takut Naik Tekstur? *(52 kata)*
[hangat, menirukan curhatan orang tua] Anakku **sembilan bulan** masih bubur saring halus karena giginya baru dua, takut tersedak. Tapi kok sekarang malah melepeh dan cuma mau susu ya? [empatik, meyakinkan] Curhatan ini akrab sekali, Bunda dan Ayah. Di **Lesson tiga titik dua**, kita kuasai **tangga tekstur, frekuensi, kalori, dan porsi** secara presisi agar si kecil naik kelas tanpa drama.

### [s02 · 0:24–0:53] Peta Besar 3 Anak Tangga Usia & Harmonisasi WHO 2023 *(63 kata)*
[terstruktur, jernih] **IDAI** bersama kerangka teknis **PAHO WHO** dari **Dewey dan Brown** membagi MPASI ke **tiga tangga**: **enam sampai delapan bulan** target **dua ratus kilokalori per hari**, **sembilan sampai sebelas bulan** **tiga ratus kilokalori**, dan **dua belas sampai dua puluh tiga bulan** **lima ratus lima puluh kilokalori**. [penekanan menenangkan] Ini **selaras penuh** dengan **WHO dua ribu dua puluh tiga** yang tidak menerbitkan tabel kilokalori atau mililiter baru.

### [s03 · 0:53–1:29] Tahap 1 (6–8 Bulan) — Bubur Kental, Bukan Encer Menetes *(79 kata)*
[rapi, praktis] **Tangga pertama**, **enam sampai delapan bulan**: **bubur kental lumat atau tim saring** yang tidak encer menetes saat sendok dimiringkan. Frekuensinya **dua sampai tiga kali makan utama plus satu sampai dua selingan** menurut **Booklet IDAI dan PAHO WHO**. Volume mulai **dua sampai tiga sendok makan**, naik bertahap ke **seratus dua puluh lima mililiter** atau setengah mangkuk dua ratus lima puluh mililiter, rasio **tujuh puluh persen ASI berbanding tiga puluh persen MPASI**. Jelang akhir delapan bulan, kenalkan **finger food** sangat lembut.

### [s04 · 1:29–2:31] Tahap 2 (9–11 Bulan) — Cincang, Klarifikasi `125 mL` IDAI & Jendela ALSPAC *(134 kata)*
[terstruktur, penuh ketelitian] **Tangga kedua**, **sembilan sampai sebelas bulan**: tekstur **cincang halus, cincang kasar, dan finger food lunak**, **tiga sampai empat kali utama plus satu sampai dua selingan**, target **tiga ratus kilokalori** dan rasio **lima puluh banding lima puluh**. [jeda 0.3s] [penekanan klarifikasi jernih] Klarifikasi penting: tabel resmi **IDAI dua ribu delapan belas dan dua ribu dua puluh** menulis porsi sembilan sampai sebelas bulan **seratus dua puluh lima mililiter** atau setengah mangkuk, **bukan seratus dua puluh lima sampai dua ratus mililiter**. Kalori naik berkat frekuensi dan kepadatan tekstur, lalu bertahap ke tiga per empat mangkuk jelang setahun. [hangat, ilmiah] Ingat pula kohort **ALSPAC** oleh **Coulthard** pada **tujuh ribu delapan ratus dua puluh satu anak**: kenalkan **lumpy solids** di **enam sampai sembilan bulan sebelum sepuluh bulan** untuk menurunkan risiko pemilih serta kurang buah dan sayur di usia tujuh tahun, meski bila telat tetap bisa dilatih.

### [s05 · 2:31–3:01] Tahap 3 (12–23 Bulan) — Meja Makan Keluarga & Keamanan Potongan *(65 kata)*
[cerah, protektif di akhir] **Tangga ketiga**, **dua belas sampai dua puluh tiga bulan**: **makanan keluarga** empuk dipotong seperlunya, **tiga sampai empat kali utama plus satu sampai dua selingan**, volume **seratus lima puluh sampai dua ratus lima puluh mililiter** untuk target **lima ratus lima puluh kilokalori**. [tegas-tenang] Jaga keamanan potongan: **belah empat memanjang** anggur, tomat ceri, bakso, atau sosis, masak sayur keras empuk, dan **nol kacang utuh di bawah lima tahun**.

### [s06 · 3:01–3:36] Pergeseran Rasio Energi 70:30 — Jangan Sampai Terbalik! *(75 kata)*
[analitis, menekankan poin kunci] Kunci cegah GTM usia satu tahun adalah **pergeseran rasio energi IDAI**: dari **tujuh puluh persen ASI berbanding tiga puluh persen MPASI**, ke **lima puluh banding lima puluh**, hingga **tujuh puluh persen makanan padat berbanding tiga puluh persen susu**. **IDAI mengingatkan tegas, jangan sampai terbalik.** [jeda 0.3s] Selaras Modul satu, jaga susu batita di **lima ratus sampai enam ratus mililiter** menurut IDAI, atau **kurang dari lima ratus mililiter** menurut **ESPGHAN** untuk cegah **overfeeding** susu dan anemia defisiensi besi.

### [s07 · 3:36–3:56] Gusi Lebih Kuat dari yang Dikira & Bedakan *Gagging* vs *Choking* *(43 kata)*
[menenangkan, kontras jernih] Jangan tunggu gigi geraham, karena **gusi bayi kuat melumat makanan lunak matang**. Di awal naik tekstur, refleks hoek atau **gagging** wajar muncul dua sampai tiga hari saat anak tetap bersuara atau batuk. [lebih fokus] Sebaliknya, tersedak atau **choking** bersifat **senyap atau napas tercekik dan darurat**.

### [s08 · 3:56–4:11] Coba di Rumah — Uji Cubit Dua Jari & Kalkulator Energi *(32 kata)*
[praktis, ringan] Coba di rumah: lakukan **uji cubit dua jari** untuk potongan sembilan sampai sebelas bulan; bila **langsung lumat** dijepit ibu jari dan telunjuk, gusi siap melumatnya. Pakai juga **kalkulator energi** di halaman kursus.

### [s09 · 4:11–4:29] Kapan Harus ke Sp.A Saat Kesulitan Naik Tekstur? *(38 kata)*
[serius, tenang, protektif] **Segera ke dokter spesialis anak** bila tiap makan padat lembut muncul **batuk hebat, suara basah, atau tersedak berulang**; **muntah terus atau tolak total tekstur** lewat **sepuluh sampai dua belas bulan**; atau berat badan melambat karena hanya mau cairan.

### [s10 · 4:29–4:47] Ringkasan & Jembatan ke Lesson 3.3 *(38 kata)*
[hangat, menyemangati] Kini angka **dua ratus, tiga ratus, dan lima ratus lima puluh kilokalori** plus rasio **tujuh puluh persen padat** sudah di tangan Bunda dan Ayah. Kerjakan kuis di bawah, lalu lanjut ke **Lesson tiga titik tiga** tentang **kepadatan energi**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Deep Teal → `s05` Off-white → `s06` Dark Navy → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook: Gigi Baru Dua, Takut Naik Tekstur?
- **Timing & Act:** `0:00–0:24` (`24s`) · Act 1: Dilema Umum di Dapur MPASI
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow **Coral** `#FF5757` (`opacity 0.15`) kiri + **Teal** `#12977A` (`opacity 0.17`) kanan + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.2 · PORSI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 110`): pill `MODUL 3 · LESSON 3.2` (`#12977A` teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tangga Tekstur, Frekuensi & Porsi`**.
  - Tengah (`y: 350–780`): `nine-month-pause-bowl.svg` — mangkuk bubur saring halus bertag `Usia 9 Bln · Gigi Baru 2` + 2 chip masalah Coral (`Melepeh`, `Cuma Mau Susu`) yang meluncur teratur ke 3 titik tangga naik di kanan.
- **Visual Hero:** `nine-month-pause-bowl.svg` yang memperlihatkan kontras "bubur terus-terusan di 9 bulan" menuju peta presisi 3 anak tangga.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sembilan bulan masih bubur saring halus karena giginya baru dua"* → Mangkuk kiri + tag `9 Bulan` pop-in.
  - Saat VO: *"malah melepeh dan cuma mau susu"* → Chip Coral `Melepeh` & ikon botol susu menyala.
  - Saat VO: *"tangga tekstur, frekuensi, kalori, dan porsi"* → 4 chip Teal (`Tekstur`, `Frekuensi`, `Kalori`, `Porsi`) berjejer rapi.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka Lesson 3.2)*
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`23.2s–24.0s`):** 3 titik tangga di kanan membesar membentuk struktur tangga 3 tingkat di atas kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + pluck ringan `92 BPM`; `sfx_wood_tick` pada chip; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Peta Besar 3 Anak Tangga Usia & Harmonisasi WHO 2023
- **Timing & Act:** `0:24–0:53` (`29s`) · Act 1: Peta Energi & Harmonisasi Pedoman
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + halo lembut **Teal Tint** `#D5F1E8` di puncak tangga kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `200·300·550` (`Fredoka 700 tabular-nums`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`3 ANAK TANGGA EMAS MPASI (IDAI 2018 & 2020 · PAHO/WHO 2003)`**.
  - Tengah (`y: 230–780`): `three-step-texture-ladder.svg` — 3 kartu tangga bertingkat dari kiri bawah ke kanan atas (`#FFFFFF`, `rx: 20px`, border keliling `2px`, nol left-border stripe):
    1. **Tangga 1 · `6–8 Bulan`** (border Coral `#E5483F`): **`200 kkal/hari`** · *Bubur kental / lumat* · `2–3× utama + 1–2× selingan`.
    2. **Tangga 2 · `9–11 Bulan`** (border Star Yellow `#FCBF10`): **`300 kkal/hari`** · *Cincang & finger food* · `3–4× utama + 1–2× selingan`.
    3. **Tangga 3 · `12–23 Bulan`** (border Teal `#12977A`): **`550 kkal/hari`** · *Makanan keluarga* · `3–4× utama + 1–2× selingan`.
  - **Strip Harmonisasi di Bawah (`y: 820`, fill `#D5F1E8`, border keliling `#12977A`, `rx: 16px`):** chip `Info` Teal + **`Selaras Penuh WHO (2023):`** *WHO 2023 memperbarui kebijakan global tanpa tabel kkal/mL baru — panduan IDAI & Dewey-Brown (2003) tetap harmonis (nol kontradiksi)*.
- **Visual Hero:** `three-step-texture-ladder.svg` dengan counter `tabular-nums` (`200` → `300` → `550 kkal/hari`) menyala menanjak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam sampai delapan bulan target dua ratus... sembilan sampai sebelas bulan tiga ratus... dua belas sampai dua puluh tiga bulan lima ratus lima puluh"* → Tangga 1, 2, dan 3 meluncur naik berurutan.
  - Saat VO: *"selaras penuh dengan WHO dua ribu dua puluh tiga yang tidak menerbitkan tabel kilokalori atau mililiter baru"* → Strip harmonisasi Teal bawah menyala dengan ikon centang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2018 & 2020); PAHO/WHO (2003) / Dewey & Brown (2003); WHO Guideline (2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut naik mengikuti tangga. **Transisi keluar (`52.2s–53.0s`):** kamera zoom-in tepat ke kartu Tangga 1 (`6–8 Bulan`), membaliknya ke panggung gelap Navy `s03`.
- **Cue Musik & SFX:** 3× `sfx_step_ascend` naik; `sfx_info_chime` pada strip WHO 2023; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Tahap 1 (6–8 Bulan): Bubur Kental, Bukan Encer Menetes
- **Timing & Act:** `0:53–1:29` (`36s`) · Act 2: Bedah Rinci 3 Anak Tangga (Tahap 1)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Glow hangat **Teal** `#12977A` (`opacity 0.16`) di kiri + grid ukur halus `#5B6B8F` (`opacity 0.18`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–8 BLN` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`TAHAP 1 · USIA 6–8 BULAN (200 KKAL/HARI)`**.
  - **Sisi Kiri (`760px`) — `spoon-tilt-viscosity.svg`:** Dua sendok miring `45°`:
    - Atas (Teal `#12977A` centang): **`Bubur Kental / Lumat`** — *Stabil di sendok, padat kalori*.
    - Bawah (Coral `#FF5757` dicoret): ~~`Bubur Encer Menetes`~~ — *Penuh air, kalori minim*.
  - **Sisi Kanan (`820px`) — 4 Kartu Instrumen Presisi (`#0F1A30`, border keliling `1.8px` `#12977A`, `rx: 20px`, nol left-border stripe):**
    1. **Frekuensi:** **`2–3× makan utama + 1–2× selingan`** *(IDAI 2018 & PAHO/WHO 2003)*.
    2. **Volume:** **`2–3 sdm → bertahap 125 mL`** *(½ mangkuk 250 mL)*.
    3. **Rasio Energi:** **`70% ASI/Susu : 30% MPASI`** (`200 kkal/hari`).
    4. **Persiapan Akhir 8 Bln:** *Kurangi saring halus + kenalkan finger food super lembut*.
- **Visual Hero:** `spoon-tilt-viscosity.svg` dengan animasi sendok miring dan tetesan air yang dicoret tegas.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bubur kental lumat atau tim saring yang tidak encer menetes saat sendok dimiringkan"* → Kedua sendok beranimasi miring `45°`, versi encer dicoret.
  - Saat VO: *"dua sampai tiga kali makan utama plus satu sampai dua selingan"* → Kartu 1 pop-in.
  - Saat VO: *"dua sampai tiga sendok makan, naik bertahap ke seratus dua puluh lima mililiter"* → Kartu 2 + skala mangkuk naik ke `125 mL`.
  - Saat VO: *"tujuh puluh persen ASI berbanding tiga puluh persen MPASI... finger food sangat lembut"* → Kartu 3 & Kartu 4 pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018 — frekuensi selingan & tekstur); IDAI (2020); PAHO/WHO (2003)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`1:28.2–1:29.0`):** garis skala `125 mL` di mangkuk membesar vertikal dan menyapu layar menjadi Color-block Deep Teal `s04`.
- **Cue Musik & SFX:** Marimba ritmis masuk; `sfx_spoon_drop`; 4× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Tahap 2 (9–11 Bulan): Cincang, Klarifikasi `125 mL` IDAI & Jendela ALSPAC
- **Timing & Act:** `1:29–2:31` (`62s`) · Act 2: Bedah Rinci Tahap 2 + Kalibrasi Angka & ALSPAC
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola garis tangga halus `#12977A` (`opacity 0.35`) + dua panel putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `125 mL` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`TAHAP 2 · USIA 9–11 BULAN (300 KKAL/HARI · 50:50)`**.
  - `stage2-125ml-clarify-alspac.svg` — 2 panel sejajar (`780×680px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#FCBF10`) — `Tekstur, Frekuensi & Klarifikasi Volume IDAI`:**
      - Tekstur: **`Cincang Halus (Minced) · Cincang Kasar (Chopped) · Finger Food Lunak`**.
      - Frekuensi & Rasio: **`3–4× utama + 1–2× selingan`** · **`50% ASI : 50% MPASI`** (`300 kkal/hari`).
      - **Kotak Klarifikasi Resmi (`#FFF2C7` border `#FCBF10`, `rx: 16px`):** Mangkuk ukur berhenti tepat di **`125 mL (½ Mangkuk 250 mL)`** — *"Tabel resmi IDAI 2018 & 2020 = 125 mL (bukan 125–200 mL). Energi naik ke 300 kkal berkat frekuensi 3–4× & tekstur padat; bertahap ke ¾ mangkuk jelang 12 bln"*.
    - **Panel Kanan (Border `#1A2744`) — `Jendela Kritis Lumpy Solids (ALSPAC · n = 7.821)`:**
      - Rel usia `6–9 Bulan` (Teal bersinar) vs `≥ 10 Bulan` (Coral).
      - Ringkasan data **Coulthard et al. (2009)** usia 7 tahun: pengenalan `≥ 10 bln` berisiko lebih tinggi `< 1` porsi buah (`aOR 1,33`), sayur (`aOR 1,21`), & lebih pemilih (`aOR 1,16`).
      - Strip penenang Teal `#D5F1E8`: **`Asosiasi Risiko ≠ Vonis — Bila Telat Tetap Bisa Dilatih Bertahap`**.
- **Visual Hero:** `stage2-125ml-clarify-alspac.svg` dengan jarum ukur mangkuk mengunci tepat di `125 mL` dan sorotan jendela `6–9 bln`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cincang halus, cincang kasar, dan finger food lunak... tiga ratus kilokalori dan rasio lima puluh banding lima puluh"* → Baris tekstur & frekuensi kiri menyala.
  - Saat VO: *"tabel resmi IDAI dua ribu delapan belas dan dua ribu dua puluh menulis porsi... seratus dua puluh lima mililiter... bukan seratus dua puluh lima sampai dua ratus mililiter"* → Kotak klarifikasi `125 mL` memantul tegas.
  - Saat VO: *"ALSPAC oleh Coulthard pada tujuh ribu delapan ratus dua puluh satu anak: kenalkan lumpy solids di enam sampai sembilan bulan sebelum sepuluh bulan... tetap bisa dilatih"* → Panel kanan ALSPAC & strip penenang menyala berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2018 & 2020 — Tabel 1 = 125 mL); Coulthard et al., Matern Child Nutr 2009 (ALSPAC, n = 7.821)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kiri (klarifikasi `125 mL`) ke kanan (ALSPAC). **Transisi keluar (`2:30.2–2:31.0`):** garis panah kanan `menjelang 12 bulan` menyapu layar membuka kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** `sfx_info_chime` saat kotak `125 mL` dan panel ALSPAC muncul; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Tahap 3 (12–23 Bulan): Meja Makan Keluarga & Keamanan Potongan
- **Timing & Act:** `2:31–3:01` (`30s`) · Act 2: Bedah Rinci Tahap 3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid lembut **Slate Tint** `#E8EBF2` + pita peringatan bawah **Coral Tint** `#FFE4E0`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `12–23 BLN` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`TAHAP 3 · USIA 12–23 BULAN (550 KKAL/HARI)`**.
  - **Baris Atas (`y: 230–560`) — 3 Kartu Target Harian (`#FFFFFF`, `rx: 20px`, border keliling `2px` `#12977A`, nol left-border stripe):**
    1. **Tekstur:** **`Makanan Keluarga`** — *Dimasak empuk & dipotong seperlunya (tidak perlu bubur terpisah)*.
    2. **Frekuensi:** **`3–4× Utama + 1–2× Selingan`** *(IDAI 2018 & PAHO/WHO 2003)*.
    3. **Volume & Energi:** **`150–250 mL`** *(¾–1 mangkuk 250 mL)* · **`550 kkal/hari`**.
  - **Baris Bawah (`y: 595–895`) — `family-table-safe-cuts.svg` (`#FFFFFF`, border keliling `2px` `#D93B3B`, `rx: 22px`):**
    - Label `Keamanan Bentuk Potongan Anti-Tersedak`:
      - Ikon `Scissors` + diagram buah bulat (anggur/tomat ceri/bakso/sosis) **dibelah empat memanjang**.
      - Ikon kubus sayur keras (wortel) dimasak **empuk**.
      - Stempel Crimson: **`NOL KACANG UTUH < 5 TAHUN`**.
- **Visual Hero:** `family-table-safe-cuts.svg` — animasi garis potong vertikal membelah empat bentuk bulat licin.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"makanan keluarga empuk... tiga sampai empat kali utama... seratus lima puluh sampai dua ratus lima puluh mililiter... lima ratus lima puluh kilokalori"* → 3 kartu atas pop-in berurutan.
  - Saat VO: *"belah empat memanjang anggur, tomat ceri, bakso, atau sosis, masak sayur keras empuk, dan nol kacang utuh di bawah lima tahun"* → 3 ikon keamanan bawah menyala dengan stempel Crimson.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2018 Leaflet ¾–1 mangkuk; 2020 = 150–250 mL); NIAID (2017 — nol kacang utuh < 5 thn)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah. **Transisi keluar (`3:00.2–3:01.0`):** angka `550 kkal/hari` memanjang horizontal membentuk 3 batang rasio energi bertumpuk di atas panggung gelap Navy `s06`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_stamp_clear` pada `NOL KACANG UTUH < 5 THN`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Pergeseran Rasio Energi 70:30 — Jangan Sampai Terbalik!
- **Timing & Act:** `3:01–3:36` (`35s`) · Act 3: Kunci Anti-GTM Usia 1 Tahun
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Glow kontras **Slate** `#5B6B8F` (`opacity 0.16`) di kiri + **Teal** `#12977A` (`opacity 0.22`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `70 : 30` (`Fredoka 700 tabular-nums`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`PERGESERAN RASIO ENERGI HARIAN (IDAI 2020)`**.
  - Tengah (`y: 230–650`): `energy-ratio-flip-bars.svg` — 3 batang horizontal besar (`rx: 14px`, angka `tabular-nums`):
    1. **`6–8 Bln`:** `70% ASI/Susu` (Slate `#5B6B8F`) | `30% MPASI` (Teal `#12977A`) · `200 kkal`.
    2. **`9–11 Bln`:** `50% ASI/Susu` | `50% MPASI` · `300 kkal`.
    3. **`12–23 Bln`:** `30% ASI/Susu` | **`70% MPASI / MAKANAN KELUARGA`** (Teal bersinar) · `550 kkal`.
  - **Kartu Kutipan & Batas Susu di Bawah (`y: 685–925`, 2 kotak sejajar `#1A2744`, border keliling `2px`, nol left-border stripe):**
    - Kiri (border Star Yellow `#FCBF10`): *"Pada usia 12–23 bulan komposisinya 70% MPASI dan 30% ASI/susu, **jangan sampai terbalik**"* — `IDAI, 2020`.
    - Kanan (border Coral `#FF5757`): **`Batas Susu Batita ≥ 12 Bln (Sinkron Modul 1):`** `500–600 mL/hari (IDAI 2015)` atau batas konservatif **`< 500 mL/hari (ESPGHAN)`** → cegah *overfeeding* susu & ADB.
- **Visual Hero:** `energy-ratio-flip-bars.svg` — transisi halus batang Teal meluas dari 30% ke 50% hingga mendominasi 70% penuh.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"tujuh puluh persen ASI... lima puluh banding lima puluh, hingga tujuh puluh persen makanan padat berbanding tiga puluh persen susu"* → Ketiga batang meluncur terisi berurutan.
  - Saat VO: *"IDAI mengingatkan tegas, jangan sampai terbalik"* → Kotak kutipan kiri berkilau kuning.
  - Saat VO: *"lima ratus sampai enam ratus mililiter menurut IDAI, atau kurang dari lima ratus mililiter menurut ESPGHAN"* → Kotak batas susu kanan menyala tegas.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020 — rasio 70:30); batas susu batita konsisten Modul 1: IDAI (2015) & ESPGHAN (2014/2017)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke batang `70% MPASI`. **Transisi keluar (`3:35.2–3:36.0`):** batang `70% MPASI` membelah di tengah dan menyibak Color-block Slate `s07`.
- **Cue Musik & SFX:** 3× `sfx_bar_slide`; `sfx_info_chime` pada kutipan IDAI; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Gusi Lebih Kuat dari yang Dikira & Bedakan *Gagging* vs *Choking*
- **Timing & Act:** `3:36–3:56` (`20s`) · Act 3: Percaya Diri & Aman Saat Naik Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal halus `#5B6B8F` (`opacity 0.25`) + 2 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AMAN` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`NAIK TEKSTUR AMAN TANPA TUNGGU GERAHAM`**.
  - `gums-and-gagging-panel.svg` — 2 kartu berdampingan (`770×610px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#12977A`) — `Gusi Kuat Melumat + Gagging (Wajar)`:**
      - Skema geometris dua lengkung gusi menekan kubus lunak hingga lumat (`Nol perlu tunggu geraham!`).
      - Chip `Volume2` Teal + gelombang suara aktif: **`Gagging (Hoek / Batuk Terdengar)`** — *Adaptasi wajar 2–3 hari saat lidah mendorong makanan ke depan*.
    - **Kartu Kanan (Border `#D93B3B`) — `Choking (Tersedak · DARURAT)`:**
      - Chip `VolumeX` Crimson + garis gelombang datar: **`Senyap / Napas Tercekik · Tanpa Batuk Efektif`**.
      - Banner Crimson solid `#B82B2B` teks putih: **`KONDISI DARURAT · PERTOLONGAN PERTAMA SEGERA!`**.
- **Visual Hero:** `gums-and-gagging-panel.svg` dengan kontras gelombang akustik hidup vs datar.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"gusi bayi kuat melumat makanan lunak matang"* → Animasi lengkung gusi melumat kubus lunak di kiri.
  - Saat VO: *"refleks hoek atau gagging wajar muncul dua sampai tiga hari saat anak tetap bersuara atau batuk"* → Gelombang akustik Teal berdenyut aktif.
  - Saat VO: *"choking bersifat senyap atau napas tercekik dan darurat"* → Kartu kanan + banner Crimson memantul tegas.
- **Sitasi Mikro (`source_on_screen`):** `Edukasi keselamatan transisi tekstur selaras IDAI (2018 & 2020)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`3:55.2–3:56.0`):** ikon kubus lunak di kartu kiri melayang membesar menjadi sasaran uji cubit dua jari di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** `sfx_caution_pulse` singkat pada kata *choking*; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Coba di Rumah: Uji Cubit Dua Jari & Kalkulator Energi
- **Timing & Act:** `3:56–4:11` (`15s`) · Act 3: Aksi Praktis di Dapur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo hangat **Star Yellow Tint** `#FFF2C7` (`opacity 0.55`) di kiri + **Teal Tint** `#D5F1E8` (`opacity 0.5`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PRAKTIK` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`COBA DI RUMAH MINGGU INI`**.
  - `pinch-test-calculator.svg` — 2 kartu interaktif sejajar (`770×540px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#FCBF10`) — `01 · Uji Cubit Dua Jari (9–11 Bln)`:** Animasi 2 kapsul jari geometris menekan kubus lauk/sayur kukus hingga pipih lembut → badge Teal **`Langsung Lumat = Aman untuk Gusi!`**.
    - **Kartu Kanan (Border `#12977A`) — `02 · Kalkulator Energi Interaktif`:** Miniatur UI `<Calculator mode="mpasi-energy" />` menampilkan tombol usia (`6–8` · `9–11` · `12–23`) + `illo-abacus.svg` → badge Navy **`Cek Target kkal, Frekuensi & mL Hari Ini`**.
- **Visual Hero:** Animasi kubus memipih lembut sinkron dengan tombol kalkulator usia berganti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"uji cubit dua jari... langsung lumat dijepit ibu jari dan telunjuk"* → Animasi cubitan lembut pada kubus kiri memipih.
  - Saat VO: *"kalkulator energi di halaman kursus"* → Miniatur kalkulator kanan menyala.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia Kalkulator MPASI Interaktif di halaman Lesson 3.2 (berdasar tabel IDAI 2018 & 2020)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`4:10.2–4:11.0`):** bingkai kalkulator membesar dan terbelah menjadi 3 kartu peringatan putih di atas panggung Alert Crimson `s09`.
- **Cue Musik & SFX:** `sfx_squish_soft` pada animasi cubitan; `sfx_wood_tick` pada kalkulator; perkusi berhenti masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Sp.A Saat Kesulitan Naik Tekstur? (Blok Alert Crimson)
- **Timing & Act:** `4:11–4:29` (`18s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `Sp.A` (`Fredoka 700`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`KAPAN HARUS KE Sp.A SAAT KESULITAN NAIK TEKSTUR?`**.
  - 3 kartu vertikal sejajar (`510×490px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    1. **Kartu 1 (`AlertTriangle`):** **`Batuk Hebat / Suara Basah / Tersedak Berulang`** — *"Setiap kali mencoba makanan padat lembut; napas tampak terengah"*.
    2. **Kartu 2 (`Clock`):** **`Muntah Terus / Tolak Total Tekstur > 10–12 Bln`** — *"Butuh evaluasi keterampilan oromotor dan menelan"*.
    3. **Kartu 3 (`Scale`):** **`Berat Badan Melambat / Turun`** — *"Karena anak hanya mau cairan atau bubur sangat encer"*.
- **Visual Hero:** 3 kartu klinis bersih dengan ikon Lucide 2px Crimson.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"batuk hebat, suara basah, atau tersedak berulang"* → Kartu 1 pop-in.
  - Saat VO: *"muntah terus atau tolak total tekstur lewat sepuluh sampai dua belas bulan"* → Kartu 2 pop-in, **`> 10–12 bln`** bold.
  - Saat VO: *"berat badan melambat karena hanya mau cairan"* → Kartu 3 pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis oromotor & menelan — konsultasi Dokter Spesialis Anak (Sp.A)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`4:28.2–4:29.0`):** 3 kartu melakukan **3D flip** (`rotateY 0→180deg`) membuka mangkuk ukur `125 mL` di atas panggung Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; 3 ketukan lembut; *warm D-Major swell* menyambut `s10`.

---

### Scene `s10` — Ringkasan & Jembatan ke Lesson 3.3
- **Timing & Act:** `4:29–4:47` (`18s`) · Act 4: Penutup & Jembatan Lesson 3.3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 15%, **Coral** `#FF5757` 10%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.3` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas (`y: 175`): 3 badge angka presisi sejajar (`200 kkal` → `300 kkal` → `550 kkal`) + pill Star Yellow **`70% Padat : 30% Susu (12–23 Bln)`**.
  - Tengah-bawah (`y: 540`): `next-lesson-density-bridge.svg` — dua kartu langkah berikutnya (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Kerjakan Kuis Lesson 3.2`** (`4 pertanyaan cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Lanjut Lesson 3.3 →`** — *Kepadatan Energi & Komposisi Menu (Isi Mangkuk 125 mL)*.
- **Visual Hero:** Mangkuk `125 mL` di kartu kanan terpecah manis menjadi 3 cincin warna makronutrien (Karbo, Lemak, Protein).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"dua ratus, tiga ratus, dan lima ratus lima puluh kilokalori plus rasio tujuh puluh persen padat"* → 3 badge angka + pill `70:30` menyala.
  - Saat VO: *"Kerjakan kuis di bawah, lalu lanjut ke Lesson tiga titik tiga tentang kepadatan energi"* → Kartu kiri lalu kartu kanan `Lesson 3.3` menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 3.3)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:47`.
- **Cue Musik & SFX:** *Warm D-Major resolve* berakhir bersih di `4:47`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Target energi MPASI harian: **`200 kkal/hari` (6–8 bln)**, **`300 kkal/hari` (9–11 bln)**, **`550 kkal/hari` (12–23 bln)** | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy` (`edukasi_klinis`) | Harmonisasi PAHO/WHO 2003 & WHO 2023 (nol kontradiksi) |
| Rasio energi harian: **`70% ASI : 30% MPASI` (6–8 bln)** → **`50:50` (9–11 bln)** → **`70% MPASI : 30% ASI/susu` (12–23 bln)** | Ya | `idai-2020-nutrisi-batita` (`edukasi_klinis`) | Kutipan resmi IDAI 2020: *"jangan sampai terbalik"* |
| **Porsi 9–11 bulan tabel resmi IDAI = `~125 mL` (½ mangkuk 250 mL)** — bukan `125–200 mL` | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita` (`edukasi_klinis`) | **WAJIB:** Jangan mengatribusikan `125–200 mL` ke tabel resmi IDAI; jelaskan energi naik ke 300 kkal karena frekuensi (`3–4×`) & kepadatan tekstur |
| Frekuensi makan: **`2–3×` utama (6–8 bln)**, **`3–4×` utama (9–11 & 12–23 bln)** + **`1–2×` selingan** | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita` (`edukasi_klinis`), PAHO/WHO (2003) | `1–2× selingan` wajib dikutip bersama Booklet IDAI 2018 & PAHO/WHO 2003 (tidak tercetak di Tabel 1 IDAI 2020) |
| Volume 6–8 bln **`2–3 sdm → 125 mL`**; volume 12–23 bln **`150–250 mL` (¾–1 mangkuk 250 mL)** | Ya | `idai-2018-mpasi-booklet` (Leaflet: ¾–1 mangkuk), `idai-2020-nutrisi-batita` (`150–250 mL`) | Eksak sesuai kedua sumber primer |
| Jendela kritis *lumpy solids* **ALSPAC (`n = 7.821`)**: **`6–9 bulan`** (sebelum 10 bln) vs **`≥ 10 bulan`** → buah `aOR 1,33`, sayur `aOR 1,21`, pemilih `aOR 1,16` di usia 7 tahun | Ya | `coulthard-2009-lumpy-solids-alspac` (`PMC6860515`, `kohort` prospektif) | Tegaskan asosiasi risiko jangka panjang, bukan vonis permanen; tetap mulai MPASI di 6 bulan |
| Batas susu batita ≥ 12 bln: **`500–600 mL/hari` (IDAI 2015)** atau batas konservatif **`< 500 mL/hari` (ESPGHAN)** | Ya | Konsistensi Modul 1 (`M1-C05`: `idai-2015-gtm`, `espghan-2017-cf`) | **WAJIB:** Abaikan contoh pelengkap `2–3 gelas × 250 mL` (= 750 mL) di paragraf IDAI 2020 |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menyebut rentang `125–200 mL` sebagai angka tabel resmi IDAI untuk usia 9–11 bulan tanpa klarifikasi — angka terverifikasi Tabel IDAI (2018 & 2020) adalah **`125 mL` (½ mangkuk 250 mL)**.
2. **DILARANG** mengutip *"2–3 gelas susu (500–750 mL)"* dari paragraf contoh IDAI (2020) — pertahankan batas susu batita konsisten Modul 1 (**`500–600 mL/hari` IDAI 2015** atau **`< 500 mL/hari` ESPGHAN**).
3. **DILARANG** menyarankan menunggu gigi geraham tumbuh baru naik tekstur, atau menakut-nakuti orang tua bahwa telat naik tekstur adalah vonis permanen.
4. **DILARANG** menampilkan anggur/tomat ceri/bakso utuh atau kacang utuh sebagai contoh *finger food* aman bagi batita (`< 5 tahun` nol kacang utuh!).
5. **DILARANG** menyebut merek komersial (merek mangkuk, *food maker*, biskuit bayi, keju, atau susu).
6. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan dan Star Yellow `#FCBF10` di tengah-bawah, plus angka hantu `70:30` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · LESSON 3.2` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris):
    - Baris 1: **`TANGGA TEKSTUR`** (`#FCBF10`)
    - Baris 2: **`& TAKARAN PORSI`** (`#FFFFFF`)
    - Baris 3: **`6–23 BULAN`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `200 → 300 → 550 kkal · Porsi 125 mL · Rasio 70:30`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero `three-step-texture-ladder.svg` (3 anak tangga bercahaya + mangkuk ukur `125 mL` dan pita `70% MPASI`).
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-02-tangga-tekstur-porsi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Peta Lengkap 3 Tahap Usia: 6–8, 9–11, dan 12–23 Bulan` | `<Timestamp t="0:24" label="Peta 3 Anak Tangga 200/300/550 kkal & Harmonisasi WHO 2023" />` | Sebelum `<TextureLadder />` dan tabel rangkuman |
| `<Callout type="info" title="Catatan Akurasi Angka: Porsi 9–11 Bulan...">` | `<Timestamp t="1:29" label="Klarifikasi Porsi 125 mL IDAI (9–11 Bln) & Jendela ALSPAC" />` | Penjelasan presisi `125 mL` IDAI & jendela `6–9 bln` Coulthard (2009) |
| `## Kalkulator Praktis Target Energi & Porsi Usia si Kecil` | `<Timestamp t="3:56" label="Uji Cubit Dua Jari & Cara Pakai Kalkulator Energi" />` | Sebelum `<Calculator mode="mpasi-energy" />` |
| `## Pergeseran Rasio Energi 6–23 Bulan: Jangan Sampai Terbalik di Usia 1 Tahun!` | `<Timestamp t="3:01" label="Rasio 70:30 → 50:50 → 30:70 & Batas Susu Batita" />` | Sebelum diagram pergeseran rasio energi & batas susu |
| `## Panduan Praktis Naik Tekstur Tanpa Drama di Dapur` | `<Timestamp t="0:53" label="Panduan Rinci Tekstur 6–8, 9–11 & 12–23 Bln + Gagging vs Choking" />` | Sebelum `<Tabs>` tahapan tekstur |
| `<Callout type="doctor" title="Kapan Harus ke Dokter Saat Kesulitan Naik Tekstur?">` | `<Timestamp t="4:11" label="3 Tanda Evaluasi Sp.A Saat Kesulitan Naik Tekstur" />` | Blok Alert Crimson keselamatan oromotor |
