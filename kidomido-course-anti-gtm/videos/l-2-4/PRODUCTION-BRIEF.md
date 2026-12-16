# Production Brief — Lesson 2.4: Oromotor, Keterlambatan Tekstur & Kesehatan Gigi-Mulut

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video fondasi non-medis keempat Modul 2 — Lesson `2.4` Kursus Anti-GTM KidoMido. Seluruh klaim, batas bukti kohort/observasional, dan guardrail gigi–rahang telah disinkronkan 100% dengan `content/modul-02/02-04-oromotor-tekstur-gigi.mdx` dan `research/modul-02-evidence.md` (`M2-C12`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.4` · `videos/l-2-4/` (HTML: `/videos/l-2-4/index.html`, MP4: `/videos/l-2-4.mp4`, Poster: `/videos/l-2-4.jpg`, Captions: `/videos/l-2-4.vtt`) |
| **Judul & Subjudul** | **Oromotor, Keterlambatan Tekstur & Kesehatan Gigi-Mulut** — *Jendela kritis ≤9 bulan, pertumbuhan rahang, dan nyeri gigi tersembunyi* |
| **Posisi Kurikulum Modul 2** | **Fondasi Non-Medis 4 dari 5** (`2.1` Rasa & Sensori → `2.2` Suasana & Pengasuh → `2.3` Sinyal Lapar–Kenyang & Overfeeding Susu → **`2.4` Oromotor, Tekstur & Gigi** → `2.5` Peta Perilaku Makan & PFD → `2.6`–`2.7` Akar Medis) |
| **Sumber MDX & Evidence** | `content/modul-02/02-04-oromotor-tekstur-gigi.mdx` · `research/modul-02-evidence.md` (`M2-C12`) · 6 sumber terverifikasi (`coulthard-2009-lumpy-solids-alspac`, `ugolini-2025-diet-consistency-crossbite`, `boo-gordillo-2024-nutrition-jaws-pilot`, `almotairy-2021-food-hardness-chewing`, `aapd-2025-ecc-policy`, `idai-2020-nutrisi-bayi-batita`) |
| **Target Durasi & Frame** | **4:59** (`299 detik`, `8.970 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **646 kata** (plain text di `videos/l-2-4/vo-script.txt`), ritme tenang **~129,6 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan menuju Lesson 2.5 |
| **Arc Emosi** | Menyambung mulus dari Lesson 2.3 ("lapar & batas susu tertata, tapi kenapa tetap melepeh?") + empati hangat ("menunda naik tekstur lahir dari rasa sayang") → Paham jendela kritis `6–9 bulan` tanpa panik bila telat (ALSPAC `n = 7.821`) → Apresiasi fisiologi kunyah yang jujur (otot *masseter* & bukti observasional awal tanpa *fear-mongering* soal *crowding*/*overjet*) → Sigap menjaga gigi susu & membedakan *gagging* vs *choking* → Kesiapsiagaan klinis (Alert Crimson) → Rasa mantap menguasai 4 fondasi non-medis & antusias menyatukan peta perilaku makan di Lesson 2.5 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka kohort (`7.821`, `aOR 1,33`, `p = 0,04`), rentang usia, & slab pill · **Poppins** (`400`–`600`) untuk label timeline, kartu bukti, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Khusus pada visual rahang/otot *masseter* (`s04`), gigitan (`s05`), gigi (`s06`), dan *gagging* vs *choking* (`s07`), gunakan **diagram skematis geometris / kurva abstrak & gelombang akustik** — DILARANG menggambar wajah bayi/anak atau ilustrasi anatomis yang menyeramkan!

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas penutup (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk bubur halus vs potongan lunak (`s01`).
  - `illo-puzzle.svg` — simbol potongan teka-teki ke-4 fondasi non-medis menuju peta perilaku (`s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `texture-pause-bowl.svg` — strip jembatan singkat `2.3 Sinyal Lapar & Susu ✓` di atas dua mangkuk geometris (kiri: bubur halus rata; kanan: potongan lunak bergumpal dengan simbol jeda `||` Coral `"Tunggu Gigi Dulu · Takut Tersedak"`).
  2. `lumpy-window-timeline.svg` — rel timeline 4 tahap usia (`6–8 bln` · **`8–9 bln Jendela Kunci`** bersinar Star Yellow · `9–11 bln` · `≥12 bln 70:30`) + ikon lengkung gusi empuk melumat kubus lunak.
  3. `alspac-aor-bars.svg` — grafik perbandingan `6–9 bln` (baseline 1,00) vs `≥10 bln` untuk 3 risiko di usia 7 tahun (`<1 porsi buah: aOR 1,33` · `<1 porsi sayur: aOR 1,21` · `Lebih pemilih: aOR 1,16`) + badge `n = 7.821`.
  4. `masseter-emg-wave.svg` — skema biomekanik geometris rahang abstrak (dua busur lengkung minimalis + vektor gaya vertikal/lateral, tanpa kepala/wajah) berdampingan dengan osiloskop gelombang EMG `3–5,9 thn` → `3–14 thn` → `15–17,9 thn (Matang Penuh)`.
  5. `dental-evidence-cards.svg` — 2 diagram dental skematis: (kiri) lengkung atas–bawah berpotongan asimetris (*posterior crossbite*) + ikon plak & karies (`p = 0,04`) dengan stempel Slate `"Crowding NS (p = 0,333)"`; (kanan) lengkung gigi sulung berjarak celah fisiologis positif (*diastema*).
  6. `ecc-whitespot-shield.svg` — siluet satu gigi susu putih besar dengan pita garis gusi & bercak putih kapur (*white spot*) yang memancarkan gelombang ngilu Coral, lalu dilindungi 3 perisai AAPD (`2×/hari 1.000 ppm`, `Dental Home ≤12 bln`, `Stop Botol Malam & Gula <2 thn`).
  7. `gagging-vs-choking-waves.svg` — perbandingan akustik-mekanis bersih: kiri Teal (gelombang suara `"Hoek / Batuk"` jelas + panah dorong ke depan) vs kanan Crimson (gelombang suara datar/senyap + ikon jalan napas tersumbat `Darurat!`).
  8. `two-finger-squish-check.svg` — ikon dua kapsul jari geometris menekan kubus tahu/pisang lunak hingga pipih (`Uji Lunak 2 Jari`) berdampingan dengan kaca pembesar berkilau (`Lift the Lip`).
  9. `nonmedis-4-to-2-5-bridge.svg` — rel progresi 4 fondasi non-medis tuntas (`2.1 Sensori`, `2.2 Suasana`, `2.3 Lapar & Susu`, `2.4 Oromotor & Gigi` — semuanya Teal ✓) yang menyatu ke simpul peta perilaku Star Yellow **`Lesson 2.5: Picky Eater vs Problem Feeder & PFD`**.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `Clock`, `BarChart2`, `Activity`, `ShieldCheck`, `CalendarCheck`, `Ban`, `Volume2`, `VolumeX`, `Search`, `CheckCircle2`, `Stethoscope`, `AlertTriangle`, `Compass`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *oromotor* | **o-ro-MO-tor** | Jernih dan natural |
| *lumpy solids* | **LAM-pi SO-lids** | Diikuti terjemahan "makanan bergumpal lunak" |
| *finger food* | **FING-ger fud** | Ringan |
| *ALSPAC* | **AL-spak** (atau **el-es-pak**) | Konsisten satu gaya ("AL-spak") |
| *Coulthard* | **KUL-tard** | Natural |
| *Almotairy* | **al-mo-TAI-ri** | Rapi |
| *masseter* | **ma-SE-ter** | Jelas pada suku kata kedua |
| *Ugolini* | **u-go-LI-ni** | Pelafalan Italia lembut |
| *posterior crossbite* | **pos-TE-ri-or KROS-bait** | Didahului padanan "gigitan silang belakang" |
| *crowding* | **KRAU-ding** | Didahului padanan "gigi berjejal" |
| *Boo Gordillo* | **bo-o gor-DI-yo** | Lembut pada *ll* Spanyol |
| *diastema fisiologis* | **di-a-STE-ma fi-si-o-LO-gis** | Di VO diucapkan ramah "celah fisiologis gigi sulung" |
| *ECC / AAPD* | **e-se-se** / **a-a-pe-de** | Konsisten dengan Lesson 2.1 |
| *ppm* | **pe-pe-em** | Seribu pe-pe-em fluoride |
| *gagging* | **GE-ging** | Jelas berbeda dari *choking* |
| *choking* | **CO-king** | Tegas saat kondisi darurat |
| *lift the lip* | **lift de lip** | Akrab, praktis |
| *picky eater / problem feeder / PFD* | **PI-ki I-ter** / **PRO-blem FI-der** / **pe-ef-de** | Ringan dan mengundang rasa ingin tahu di finale menuju Lesson 2.5 |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Hangat, menenangkan, objektif-ilmiah, dan menyambung alami sebagai kelanjutan langsung dari Lesson 2.3. Sangat penting menjaga nada **tidak menyalahkan** orang tua yang telat naik tekstur ("ini asosiasi risiko, bukan vonis permanen"), nada **tenang-tegas** saat membedakan *gagging* vs *choking* serta blok dokter, dan nada **mantap-mengajak** saat menjembatani ke peta perilaku makan di Lesson 2.5. Sapaan konsisten **"Bunda dan Ayah"** dan **"si kecil"**.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-2-4/vo-script.txt --out videos/l-2-4/assets/vo.wav --instructions "Speak in warm, calm, reassuring Indonesian like an empathetic pediatrician guiding parents (Bunda dan Ayah) through the fourth non-medical foundation of Module 2. Maintain a clear conversational rhythm around 130 words per minute with smooth pauses between sections. Pronounce scientific and English terms naturally and accurately: lumpy solids (LAM-pi SO-lids), finger food, ALSPAC (AL-spak), Coulthard (KUL-tard), Almotairy (al-mo-TAI-ri), masseter (ma-SE-ter), Ugolini (u-go-LI-ni), posterior crossbite (pos-TE-ri-or KROS-bait), crowding (KRAU-ding), Boo Gordillo (bo-o gor-DI-yo), AAPD, ECC, ppm (pe-pe-em), gagging (GE-ging), choking (CO-king), lift the lip, picky eater (PI-ki I-ter), problem feeder (PRO-blem FI-der), PFD (pe-ef-de). Keep a gentle, non-alarmist tone when explaining ALSPAC risk ratios and honest study limits, become focused and protective during choking and doctor warnings, and finish with encouraging clarity bridging smoothly into Lesson 2.5."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `88 BPM`, kunci **C Mayor** (*bright-warm editorial*), instrumen *felt piano*, *soft wooden marimba*, *acoustic guitar arpeggio*, dan *warm strings pad* ringan pada penutup jembatan (`s10`).
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO; *swell* `+3,5 dB` di jeda transisi dan `+4 dB` di penutup jembatan ke Lesson 2.5 (`s10`).
  - **Modulasi Babak:**
    - `s01`–`s02`: marimba ringan + felt piano (menyambung rasa ingin tahu dari 2.3).
    - `s03`–`s05`: arpeggio gitar akustik masuk (penyajian data kohort & mekanisme biologis yang teratur).
    - `s06`–`s08`: ritme segar dan praktis (perlindungan gigi & kebiasaan mingguan).
    - `s09` (Alert Crimson): perkusi berhenti; *calm low strings pad* protektif.
    - `s10`: *warm C-Major chord resolve* yang jernih dan membangkitkan semangat melangkah ke Lesson 2.5.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_timeline_step.wav` — 4 klik lembut pada tangga usia (`s02`).
  - `sfx_bar_rise.wav` — 3 nada terukur saat 3 bar `aOR` ALSPAC naik (`s03`).
  - `sfx_emg_hum.wav` — denyut sintetis sangat lembut seperti osiloskop saat kurva otot *masseter* bergerak (`s04`).
  - `sfx_shield_chime.wav` — denting bersih saat 3 perisai AAPD menyala (`s06`).
  - `sfx_caution_pulse.wav` — denyut lembut pada *choking* (`s07`) dan blok dokter (`s09`).
  - `sfx_chime_clear.wav` — denting hangat menandai 4 fondasi non-medis terhubung ke Lesson 2.5 (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (646 kata) dengan plain text di `videos/l-2-4/vo-script.txt`. Tanda `[...]` adalah arahan delivery talent/TTS dan tanda **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:28] Hook dari Lesson 2.3, Mitos "Tunggu Gigi Dulu?" & Disclaimer Medis *(60 kata)*
[hangat, menyambung alami] Sinyal lapar dan batas susu sudah tertata di **Lesson dua titik tiga**, lalu mengapa si kecil tetap **melepeh** nasi agak kasar? [jeda 0.3s] [menirukan kalimat akrab orang tua] Tunggu giginya tumbuh dulu, takut tersedak. [empatik] Kalimat penuh sayang itu sering membuat anak lewat **sepuluh bulan** kaget dan **menutup mulut**. [jernih] Ingat, materi ini **edukasi orang tua**, bukan pengganti evaluasi dokter spesialis anak, tim rehabilitasi medik, maupun dokter gigi anak.

### [s02 · 0:28–0:57] Jendela Kritis *Lumpy Solids* (6–9 Bulan) — Timeline IDAI *(62 kata)*
[rapi, terstruktur] Sesuai IDAI, MPASI dimulai usia **enam bulan** dengan bubur kental lumat bertahap makin kasar. Di rentang **enam sampai sembilan bulan**, sebelum sepuluh bulan, terbuka **jendela kritis** mengenalkan makanan bergumpal lunak atau **lumpy solids**. [penekanan meyakinkan] Jangan menunggu geraham, karena **gusi bayi kuat melumat** potongan empuk. Usia **sembilan sampai sebelas bulan** naik ke cincang dan **finger food lunak**, lalu makanan keluarga di **dua belas bulan**.

### [s03 · 0:57–1:37] Data Kohort Besar ALSPAC (`n = 7.821`) di Usia 7 Tahun *(86 kata)*
[analitis namun tetap hangat] Mengapa **enam sampai sembilan bulan** begitu penting? Kohort besar **ALSPAC** oleh **Coulthard** mengikuti **tujuh ribu delapan ratus dua puluh satu** anak hingga usia **tujuh tahun**. Dibanding **enam sampai sembilan bulan**, anak yang baru mengenal lumpy solids di usia **sepuluh bulan ke atas** berpeluang lebih tinggi makan kurang dari satu porsi **buah** dengan **rasio peluang satu koma tiga tiga**, **sayur satu koma dua satu**, serta **lebih pemilih satu koma satu enam**. [jeda 0.4s] [sangat menenangkan] Namun tenang, Bunda dan Ayah. Ini **asosiasi risiko, bukan vonis permanen**; mengunyah tetap bisa dilatih bertahap.

### [s04 · 1:37–2:12] Kinematika Rahang & Adaptasi Otot *Masseter* (Almotairy 2021) *(77 kata)*
[informatif, mengalir] Secara biologis, mengunyah memang bertahap panjang. Studi kinematika rahang dan **otot masseter** oleh **Almotairy** pada **enam puluh subjek** usia **tiga sampai tujuh belas tahun** plus dewasa menemukan anak gigi sulung punya gerak rahang menyamping lebih pendek dan butuh lebih banyak siklus kunyah. Sepanjang usia **tiga sampai empat belas tahun**, adaptasi otot masseter terhadap kekerasan makanan **belum setara dewasa**, dan baru matang penuh di usia **lima belas sampai tujuh belas tahun**. Jadi tekstur wajib naik **bertahap sesuai usia**.

### [s05 · 2:12–2:59] Diet Lunak, *Posterior Crossbite*, Plak & Ruang Gigi (Membaca Bukti Jujur) *(103 kata)*
[jujur, proporsional] Bagaimana dampaknya bagi rahang dan gigi? Mari baca **dua studi observasional awal** secara jujur. Studi potong-lintang **Ugolini** pada **seratus enam anak** usia empat sampai dua belas tahun mengaitkan diet lunak dengan gigitan silang belakang atau **posterior crossbite**, efisiensi kunyah menurun, **indeks plak** dengan **nilai p nol koma nol empat**, serta **karies** dengan **nilai p nol koma nol empat**. [penekanan korektif jernih] Penting diluruskan: **gigi berjejal atau crowding tidak berbeda signifikan**. [jeda 0.3s] Sementara studi pilot kecil **Boo Gordillo** pada **dua puluh lima anak** usia tiga sampai lima tahun melihat makanan padat terkait **celah fisiologis gigi sulung** lebih lebar untuk cadangan ruang gigi tetap, meski butuh riset lebih besar.

### [s06 · 2:59–3:38] Nyeri Gigi Tersembunyi (ECC) & 3 Perlindungan AAPD (2025) *(85 kata)*
[terhubung erat ke keseharian] Plak dan karies dini erat kaitannya dengan **GTM mendadak** karena gigi ngilu mengunyah. Menurut **AAPD**, karies dini atau **ECC** sering berawal sebagai **bercak putih kapur** di garis gusi gigi depan atas. Jalankan **tiga perlindungan kunci** sejak gigi pertama tumbuh: sikat **dua kali sehari** memakai pasta **seribu ppm fluoride**, takaran **sebutir beras** di bawah tiga tahun dan **kacang polong** untuk tiga sampai enam tahun; kunjungi dokter gigi maksimal **dua belas bulan**; serta hindari **botol malam** lewat dua belas bulan dan **gula tambahan** di bawah dua tahun.

### [s07 · 3:38–3:59] Tenang Membedakan *Gagging* vs *Choking* *(45 kata)*
[jernih, kontras jelas] Saat naik tekstur, bedakan refleks **gagging** dengan tersedak atau **choking**. Pada **gagging**, terdengar suara **hoek atau batuk ringan** saat lidah mendorong makanan ke depan sebagai pengaman alami. [sedikit lebih serius] Sebaliknya, **choking** bersifat **senyap atau napas tercekik** tanpa batuk efektif, dan ini **darurat** yang butuh pertolongan pertama segera.

### [s08 · 3:59–4:13] Dua Kebiasaan Ringan Minggu Ini di Rumah *(30 kata)*
[praktis, ringan] Minggu ini, coba **dua kebiasaan ringan**: **uji lunak dua jari** untuk potongan bayi delapan sampai sebelas bulan, serta cek **lift the lip** seminggu sekali di cahaya terang saat menyikat gigi.

### [s09 · 4:13–4:43] Kapan Harus ke Dokter? (Blok Alert Crimson) *(64 kata)*
[serius, tenang, protektif] **Segera konsultasi** dokter anak, terapis makan, atau dokter gigi anak bila usia lewat **sepuluh sampai dua belas bulan** anak selalu muntah, batuk, atau tersedak tiap bertemu gumpalan; lidah sulit menggeser makanan, makanan keluar sudut bibir, atau mengemut berat **lebih dari tiga puluh menit**; tampak **bercak putih kapur**, lubang gigi, nyeri kunyah, atau **gigitan silang**; atau lewat **dua belas bulan** belum pernah ke dokter gigi.

### [s10 · 4:43–4:59] Penutup 4 Fondasi Non-Medis & Jembatan ke Lesson 2.5 *(34 kata)*
[hangat, mantap, mengundang rasa ingin tahu] **Empat fondasi non-medis** kini sudah di tangan Bunda dan Ayah. Kerjakan **kuis di bawah**, lalu lanjutkan ke **Lesson dua titik lima** untuk memetakan perilaku makan si kecil: **picky eater** wajar, **problem feeder**, atau **PFD**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Deep Teal → `s05` Off-white → `s06` Dark Navy → `s07` Off-white → `s08` Color-block Slate → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 wajah/karakter, 0 fade-slide generik).*

---

### Scene `s01` — Hook dari Lesson 2.3, Mitos "Tunggu Gigi Dulu?" & Disclaimer Medis
- **Timing & Act:** `0:00–0:28` (`28s`) · Act 1: Menyambung dari 2.3 & Mitos Kehati-hatian Naik Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual mesh glow **Teal** `#12977A` (`opacity 0.16`) di kiri + **Coral** `#FF5757` (`opacity 0.14`) di kanan + grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `02.4 · TEKSTUR` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Atas: badge `MODUL 2 · LESSON 2.4` + chip jembatan kecil Teal `#0E7C64` (`Dari 2.3: Sinyal Lapar & Susu ✓`) + slab judul miring `-2deg` Star Yellow `#FCBF10`: **`Oromotor, Keterlambatan Tekstur & Gigi`**.
  - Tengah (`y: 350–740`): `texture-pause-bowl.svg` — mangkuk bubur halus di kiri vs mangkuk potongan lunak di kanan yang ditahan ikon jeda `||` Coral bertuliskan `"Tunggu gigi dulu? Takut tersedak..."`, lalu penanda usia **`> 10 bln`** menyala dengan 3 chip perilaku (`Kaget`, `Melepeh`, `Tutup Mulut`).
  - Bawah (`y: 855`): strip disclaimer `#1A2744` (border keliling `1.5px` `#5B6B8F`, `rx: 18px`, nol left-border stripe) + chip Lucide `Stethoscope`: `"Materi edukasi orang tua — bukan pengganti evaluasi Sp.A, Sp.KFR, maupun Sp.KGA"`.
- **Visual Hero:** `texture-pause-bowl.svg` (chip jembatan `2.3 ✓` memicu transisi ke dua mangkuk, simbol `||` berdenyut halus lalu membuka ke kanan).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Sinyal lapar dan batas susu sudah tertata di Lesson dua titik tiga, lalu mengapa si kecil tetap melepeh nasi agak kasar?"* → Chip `Dari 2.3: Sinyal Lapar & Susu ✓` & slab judul memantul masuk (`scale 0.92→1.00`, `back.out(1.4)`).
  - Saat VO: *"Tunggu giginya tumbuh dulu, takut tersedak"* → Mangkuk kiri + ikon jeda `||` muncul.
  - Saat VO: *"anak lewat sepuluh bulan kaget dan menutup mulut"* → Badge **`> 10 bln`** & 3 chip perilaku (`Kaget`, `Melepeh`, `Tutup Mulut`) pop-in berurutan.
  - Saat VO: *"edukasi orang tua, bukan pengganti evaluasi..."* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka & disclaimer Lesson 2.4)*
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`27.2s–28.0s`):** mangkuk di tengah memanjang horizontal menjadi rel garis waktu 4 tahap usia di atas kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Marimba + felt piano `88 BPM`; `sfx_wood_tick` pada 3 chip; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Jendela Kritis *Lumpy Solids* (6–9 Bulan) — Timeline IDAI
- **Timing & Act:** `0:28–0:57` (`29s`) · Act 1: Peta Usia & Kekuatan Gusi Bayi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pita sorotan vertikal lembut **Star Yellow Tint** `#FFF2C7` (`opacity 0.65`) membungkus jendela `6–9 bulan` + dot-grid ringan `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–9 BLN` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`JENDELA KRITIS LUMPY SOLIDS (6–9 BULAN · SEBELUM 10 BLN)`**.
  - `lumpy-window-timeline.svg` (`1620×520px`, 4 kartu tahap usia `rx: 20px`, border keliling `1.8px`, nol left-border stripe):
    - **`6–8 Bulan`** (Slate `#E8EBF2`): *Mulai MPASI 6 bln (IDAI) · Bubur kental lumat bertahap kasar*.
    - **`8–9 Bulan · KUNCI!`** (Star Yellow `#FFF2C7` border `#FCBF10`): *Kenalkan gumpalan lunak (lumpy solids) sebelum 10 bln* + badge **`Gusi Bayi Kuat Melumat!`**.
    - **`9–11 Bulan`** (Teal `#D5F1E8`): *Cincang halus–kasar & finger food lunak*.
    - **`≥ 12 Bulan`** (Navy `#1A2744` teks putih): *Makanan keluarga aman · 70% padat : 30% susu (IDAI)*.
- **Visual Hero:** `lumpy-window-timeline.svg` — 4 node progresif dengan sorotan bercahaya khusus pada rentang `6–9 bln` + ilustrasi geometris lengkung gusi empuk melumat kubus lunak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"MPASI dimulai usia enam bulan dengan bubur kental lumat"* → Kartu `6–8 Bulan` menyala.
  - Saat VO: *"enam sampai sembilan bulan, sebelum sepuluh bulan... lumpy solids"* → Pita kuning jendela kritis menyala + Kartu `8–9 Bulan` membesar `1.04×`.
  - Saat VO: *"gusi bayi kuat melumat potongan empuk"* → Badge Star Yellow & ikon gusi-kubus memantul.
  - Saat VO: *"sembilan sampai sebelas bulan... finger food lunak, lalu makanan keluarga di dua belas bulan"* → Kartu `9–11 bln` dan `≥ 12 bln` pop-in berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020 — mulai MPASI 6 bln & progresi tekstur); Coulthard et al., Matern Child Nutr 2009 (ALSPAC)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kiri (`6 bln`) ke kanan (`12 bln`). **Transisi keluar (`56.2s–57.0s`):** garis batas vertikal antara bulan ke-9 dan ke-10 membesar menyibak panggung data gelap Navy `s03`.
- **Cue Musik & SFX:** 4× `sfx_timeline_step`; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Data Kohort Besar ALSPAC (`n = 7.821`) di Usia 7 Tahun
- **Timing & Act:** `0:57–1:37` (`40s`) · Act 2: Bukti Longitudinal 7 Tahun
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Analytical dot-grid `#5B6B8F` (`opacity 0.2`) + garis acuan baseline vertikal `aOR = 1,00 (Kelompok 6–9 bln)` berwarna Teal `#12977A`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `7.821` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`KOHORT PROSPEKTIF ALSPAC (n = 7.821 · HINGGA USIA 7 TAHUN)`**.
  - Sub-banner perbandingan: `Kelompok ≥ 10 Bulan (18,1%)` vs `Acuan 6–9 Bulan (69,8%)` *(disesuaikan faktor perancu & kesulitan makan usia 6 bln)*.
  - `alspac-aor-bars.svg` — 3 bar risiko horizontal kontras tinggi (`rx: 14px`, angka `tabular-nums` tegas):
    1. **`< 1 Porsi Buah / Hari`** → **`aOR 1,33`** (`IK 95%: 1,14–1,55` · Star Yellow `#FCBF10`).
    2. **`< 1 Porsi Sayur / Hari`** → **`aOR 1,21`** (`IK 95%: 1,05–1,41` · Coral `#FF5757` + sublabel `rendah di 10 kategori buah & sayur`).
    3. **`Lebih Pemilih (Choosy)`** → **`aOR 1,16`** (`IK 95%: 1,05–1,28` · Slate terang `#E8EBF2` + sublabel `kesulitan makan aOR 1,09–1,16`).
  - **Banner Penenang Wajib di Bawah (`y: 830`, fill `#0E7C64`, `rx: 18px`, border keliling `#D5F1E8`):** **`Asosiasi Risiko ≠ Vonis Permanen — Telat Naik Tekstur Tetap Bisa Dilatih Bertahap!`**.
- **Visual Hero:** `alspac-aor-bars.svg` dengan counter `aOR` beranimasi halus dari `1,00` ke nilai eksak masing-masing.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ALSPAC oleh Coulthard mengikuti tujuh ribu delapan ratus dua puluh satu anak hingga usia tujuh tahun"* → Counter `n = 7.821` & badge `Usia 7 Tahun` menyala.
  - Saat VO: *"buah dengan rasio peluang satu koma tiga tiga"* → Bar 1 melesat, **`aOR 1,33`** pop-in.
  - Saat VO: *"sayur satu koma dua satu"* → Bar 2 melesat, **`aOR 1,21`** pop-in.
  - Saat VO: *"lebih pemilih satu koma satu enam"* → Bar 3 melesat, **`aOR 1,16`** pop-in.
  - Saat VO: *"asosiasi risiko, bukan vonis permanen; mengunyah tetap bisa dilatih bertahap"* → Banner penenang Teal di bawah menyala penuh.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Coulthard, Harris & Emmett, Matern Child Nutr 2009; 5(1):75–85 (ALSPAC, PMC6860515; n = 7.821)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out melihat keseluruhan data & banner penenang. **Transisi keluar (`1:36.2–1:37.0`):** banner penenang Teal `#0E7C64` membesar mengisi seluruh kanvas menjadi Color-block Deep Teal `s04` sekaligus menggambar kurva gelombang EMG putih.
- **Cue Musik & SFX:** Arpeggio gitar akustik masuk; 3× `sfx_bar_rise` pada 3 bar `aOR`; `sfx_chime_clear` pada banner penenang.

---

### Scene `s04` — Kinematika Rahang & Adaptasi Otot *Masseter* (Almotairy 2021)
- **Timing & Act:** `1:37–2:12` (`35s`) · Act 2: Fisiologi Panjang Belajar Mengunyah
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Grid osiloskop lembut `#12977A` (`opacity 0.4`) + dua gelombang sinus EMG dekoratif halus di belakang panel.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `MASSETER` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`KINEMATIKA RAHANG & EMG OTOT MASSETER (ALMOTAIRY 2021)`**.
  - **Sisi Kiri (`680px`) — `masseter-emg-wave.svg`:** Skema abstrak 2 busur lengkung rahang geometris (tanpa wajah!) dengan panah gerak menyamping (lateral) & kurva aktivitas EMG real-time + chip **`n = 60` (`50 anak 3–17 thn + 10 dewasa`)**.
  - **Sisi Kanan (`880px`) — 3 Tangga Kematangan Neuromuskular (`#FFFFFF`, `rx: 20px`, nol left-border stripe):**
    1. **`3,0–5,9 Tahun (Gigi Sulung)`** — *Gerak rahang lateral lebih pendek (`p < 0,05`) & butuh lebih banyak siklus kunyah pada makanan keras (`p < 0,01`)*.
    2. **`3–14 Tahun`** — *Adaptasi kekuatan EMG otot masseter terhadap kekerasan makanan belum setara dewasa*.
    3. **`15–17,9 Tahun (Permanen Lanjut)`** — *Baru matang penuh setara dewasa* → pill Navy **`Progresi Tekstur Wajib Bertahap Sesuai Usia`**.
- **Visual Hero:** `masseter-emg-wave.svg` — osiloskop EMG yang memperlihatkan puncak adaptasi berubah bertahap menuju kematangan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam puluh subjek usia tiga sampai tujuh belas tahun plus dewasa"* → Chip `n = 60` & skema busur rahang menyala.
  - Saat VO: *"anak gigi sulung punya gerak rahang menyamping lebih pendek dan butuh lebih banyak siklus kunyah"* → Tangga 1 pop-in, panah lateral bergerak pendek-berulang.
  - Saat VO: *"tiga sampai empat belas tahun, adaptasi otot masseter... belum setara dewasa"* → Tangga 2 pop-in.
  - Saat VO: *"matang penuh di usia lima belas sampai tujuh belas tahun. Jadi tekstur wajib naik bertahap"* → Tangga 3 + pill Navy `Bertahap Sesuai Usia` menyala Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Almotairy, Kumar & Grigoriadis, Clin Oral Investig 2021 (PMC7878268; n = 60, usia 3–17 thn + dewasa)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang dari kiri (diagram) ke kanan (tangga usia). **Transisi keluar (`2:11.2–2:12.0`):** busur lengkung rahang di kiri terbelah horizontal menjadi dua kartu bukti observasional di atas kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** `sfx_emg_hum` sangat halus saat gelombang EMG tergambar; `sfx_wood_tick` pada 3 tangga usia; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Diet Lunak, *Posterior Crossbite*, Plak & Ruang Gigi (Membaca Bukti Jujur)
- **Timing & Act:** `2:12–2:59` (`47s`) · Act 2: Bukti Observasional Awal yang Proporsional
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + banner konteks di atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `OBSERVASI` (`Fredoka 700`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Slate `#45557A` teks putih: **`BUKTI OBSERVASIONAL AWAL · ASOSIASI (BUKAN KAUSAL MUTLAK)`**.
  - `dental-evidence-cards.svg` — 2 kartu sejajar elegan (`780×610px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#5B6B8F`) — `Ugolini et al. (2025 · Potong-Lintang, n = 106, 4–12 thn)`:**
      - Skema gigitan silang belakang (*posterior crossbite*) + 3 chip asosiasi diet lunak:
        - **`Posterior Crossbite`** & efisiensi kunyah turun (`22/53 vs 8/53; p = 0,023`)
        - **`Indeks Plak ↑` (`p = 0,04`)**
        - **`Karies Gigi ↑` (`p = 0,04`)**
      - **Stempel Transparansi Wajib (`#E8EBF2` fill, teks `#1A2744`):** **`Koreksi Ilmiah: Gigi berjejal (crowding) TIDAK signifikan (p = 0,333)`**.
    - **Kartu Kanan (Border `#12977A`) — `Boo Gordillo et al. (2024 · Studi Pilot Kecil, n = 25, 3–5 thn)`:**
      - Skema lengkung gigi sulung berjarak celah fisiologis (`diastema`) + chip Teal:
        - **`Makanan Padat ↔ Celah Fisiologis Gigi Sulung Lebih Lebar`** *(maksila `p = 0,031`; mandibula `p = 0,010` — cadangan ruang positif gigi tetap)*.
      - **Stempel Transparansi Wajib (`#FFF2C7` fill, teks `#8A5F00`):** **`Sampel pilot kecil (n = 25) — butuh riset lebih besar`** *(NOL klaim overjet!)*.
- **Visual Hero:** `dental-evidence-cards.svg` yang menampilkan skema lengkung gigi minimalis geometris plus stempel transparansi ilmiah di dasar kedua kartu.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Ugolini pada seratus enam anak... posterior crossbite, efisiensi kunyah menurun, indeks plak... p nol koma nol empat, serta karies... p nol koma nol empat"* → Kartu kiri & 3 chip asosiasi menyala berurutan.
  - Saat VO: *"Penting diluruskan: gigi berjejal atau crowding tidak berbeda signifikan"* → Stempel transparansi Slate **`Crowding: p = 0,333 (NS)`** memantul tegas.
  - Saat VO: *"studi pilot kecil Boo Gordillo pada dua puluh lima anak... celah fisiologis gigi sulung lebih lebar... butuh riset lebih besar"* → Kartu kanan + skema celah fisiologis + stempel pilot `n = 25` menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Ugolini et al., Nutrients 2025 (PMC11945532; n = 106, crowding NS); Boo Gordillo et al., Children 2024 (PMC10887185; pilot n = 25)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kartu Ugolini ke kartu Boo Gordillo, lalu tarik fokus kembali ke chip `Plak & Karies (p = 0,04)`. **Transisi keluar (`2:58.2–2:59.0`):** ikon karies & plak membesar menjadi siluet satu gigi susu putih raksasa di atas panggung gelap Navy `s06`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada chip data & stempel koreksi; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Nyeri Gigi Tersembunyi (ECC) & 3 Perlindungan AAPD (2025)
- **Timing & Act:** `2:59–3:38` (`39s`) · Act 3: Melindungi Gigi Susu agar Makan Tetap Nyaman
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Radial glow lembut **Star Yellow** `#FCBF10` (`opacity 0.14`) di kiri + **Teal** `#12977A` (`opacity 0.18`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ECC · AAPD` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`NYERI GIGI TERSEMBUNYI (ECC) → GTM MENDADAK`**.
  - **Sisi Kiri (`640px`) — `ecc-whitespot-shield.svg`:** Gigi susu besar flat-vector dengan sorotan kaca pembesar di garis gusi: **`Bercak Putih Kapur (White Spot)`** + gelombang ngilu Coral saat bertemu makanan padat.
  - **Sisi Kanan (`920px`) — 3 Perisai Kunci AAPD (Revisi 2025) (`#1A2744`, border keliling `1.8px` `#12977A`, `rx: 20px`, nol left-border stripe):**
    1. **Perisai 1 (`ShieldCheck` Teal):** **`Sikat 2×/Hari · Pasta 1.000 ppm Fluoride`** — *Sebutir beras (`<3 thn`) · Kacang polong (`3–6 thn`)* sejak gigi pertama.
    2. **Perisai 2 (`CalendarCheck` Star Yellow):** **`Dental Home ≤ 12 Bulan`** — *Maksimal 6 bulan sejak gigi pertama erupsi*.
    3. **Perisai 3 (`Ban` Coral):** **`Stop Botol Susu Malam (>12 bln) & Gula Tambahan (<2 thn)`**.
- **Visual Hero:** Saat 3 perisai menyala, gelombang ngilu Coral di gigi susu meredup dan digantikan perisai kilau enamel Teal bersih.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"GTM mendadak karena gigi ngilu mengunyah... bercak putih kapur di garis gusi"* → Sorotan `White Spot` & gelombang ngilu menyala di gigi kiri.
  - Saat VO: *"sikat dua kali sehari memakai pasta seribu ppm fluoride, takaran sebutir beras... kacang polong"* → Perisai 1 pop-in dengan ikon perbandingan ukuran pasta.
  - Saat VO: *"kunjungi dokter gigi maksimal dua belas bulan"* → Perisai 2 pop-in.
  - Saat VO: *"hindari botol malam lewat dua belas bulan dan gula tambahan di bawah dua tahun"* → Perisai 3 pop-in + perisai kilau menutup gigi kiri.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: American Academy of Pediatric Dentistry (AAPD) Policy on ECC, Revisi 2025 (Ref Manual 2026–2027)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan ke kanan. **Transisi keluar (`3:37.2–3:38.0`):** kilau perisai vertikal menyapu layar dari tengah ke kiri-kanan membelah kanvas terang Off-white `s07` menjadi dua kolom perbandingan.
- **Cue Musik & SFX:** 3× `sfx_shield_chime` sinkron 3 perisai AAPD; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Tenang Membedakan *Gagging* (Wajar) vs *Choking* (Darurat)
- **Timing & Act:** `3:38–3:59` (`21s`) · Act 3: Keamanan Saat Naik Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split latar halus — kiri tint **Teal** `#D5F1E8` (`opacity 0.45`) vs kanan tint **Crimson** `#FDECEC` (`opacity 0.55`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AMAN vs DARURAT` (`Fredoka 700`, `165px`, `#1A2744`, `opacity 0.06`).
  - `gagging-vs-choking-waves.svg` — 2 kartu vertikal besar sejajar (`770×660px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#12977A`) — `GAGGING (HOEK · WAJAR)`:**
      - Chip Lucide `Volume2` Teal + animasi gelombang akustik aktif bertuliskan **`Suara "Hoek" / Batuk Ringan Jelas`**.
      - Diagram panah lidah mendorong potongan ke arah depan → label Teal **`Mekanisme Pengaman Alami · Mereda Seiring Latihan`**.
    - **Kartu Kanan (Border `#D93B3B`) — `CHOKING (TERSEDAK · DARURAT!)`:**
      - Chip Lucide `VolumeX` Crimson + garis gelombang akustik datar/terputus bertuliskan **`Senyap / Napas Tercekik · Tanpa Batuk Efektif`**.
      - Banner Crimson solid `#B82B2B` teks putih: **`KONDISI DARURAT · PERTOLONGAN PERTAMA SEGERA!`**.
- **Visual Hero:** `gagging-vs-choking-waves.svg` — perbedaan visual gelombang suara berbunyi vs senyap yang mudah diingat dalam situasi nyata tanpa perlu menggambar wajah anak tersedak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Pada gagging, terdengar suara hoek atau batuk ringan saat lidah mendorong makanan ke depan"* → Gelombang akustik kiri berdenyut aktif + panah ke depan bergerak halus.
  - Saat VO: *"Sebaliknya, choking bersifat senyap atau napas tercekik tanpa batuk efektif, dan ini darurat"* → Garis akustik kanan mendatar dengan ikon silang Crimson + banner darurat memantul tegas.
- **Sitasi Mikro (`source_on_screen`):** `Edukasi keselamatan naik tekstur MPASI (Lesson 2.4; detail pertolongan pertama & tangga tekstur lanjut di Modul 3–4)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Fokus bergeser dari kiri ke kanan. **Transisi keluar (`3:58.2–3:59.0`):** bingkai kartu kiri menyapu lembut ke kanan mengubah latar menjadi Color-block Slate `s08`.
- **Cue Musik & SFX:** `sfx_caution_pulse` singkat saat kata *"choking bersifat senyap"* muncul; kembali ringan ke `s08`.

---

### Scene `s08` — Dua Kebiasaan Ringan Minggu Ini di Rumah
- **Timing & Act:** `3:59–4:13` (`14s`) · Act 3: Aksi Praktis Rumahan
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal halus `#5B6B8F` (`opacity 0.25`) + cahaya radial `#FFFFFF` (`opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2 CEK` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`AUDIT MINGGU INI DI RUMAH (2 KEBIASAAN RINGAN)`**.
  - `two-finger-squish-check.svg` — 2 kartu putih berdampingan (`770×490px`, `rx: 24px`, nol left-border stripe):
    - **Kartu 1 (`01 · Uji Lunak Dua Jari`):** Animasi dua kapsul jari menekan kubus makanan lembut (`8–11 bln`) hingga pipih → badge Teal **`Mudah Hancur = Gusi Siap Melumat`**.
    - **Kartu 2 (`02 · Cek "Lift the Lip" Mingguan`):** Animasi kaca pembesar berkilau di atas garis gusi cahaya terang → badge Star Yellow **`Intip Bercak Putih Kapur / Gusi Bengkak saat Sikat Gigi`**.
- **Visual Hero:** Animasi mekanis sederhana dua jari memenyet kubus & kaca pembesar memeriksa garis gusi (tanpa wajah manusia).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"uji lunak dua jari untuk potongan bayi delapan sampai sebelas bulan"* → Kartu 1 memantul, animasi kubus memipih lembut.
  - Saat VO: *"cek lift the lip seminggu sekali di cahaya terang saat menyikat gigi"* → Kartu 2 memantul, kaca pembesar melintas berkilau.
- **Sitasi Mikro (`source_on_screen`):** `Praktik rumahan selaras panduan IDAI (2020) & AAPD (2025)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`4:12.2–4:13.0`):** lensa kaca pembesar `Lift the Lip` membesar dan menyapu layar menjadi panggung Alert Crimson `s09`.
- **Cue Musik & SFX:** 2× `sfx_wood_tick`; `sfx_caution_pulse` lembut masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Dokter? (Blok Alert Crimson)
- **Timing & Act:** `4:13–4:43` (`30s`) · Act 4: Keselamatan Klinis Oromotor & Gigi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + 4 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `EVALUASI` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`KAPAN HARUS KE Sp.A / TIM TERAPI MAKAN / Sp.KGA?`**.
  - Grid `2 × 2` kartu alarm bersih (`780×265px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, **tanpa left-border stripe** — chip ikon bundar `#FDECEC` stroke `#D93B3B` di kiri-atas tiap kartu):
    - **Kartu 1 (`AlertTriangle`):** `Usia > 10–12 Bulan Selalu Muntah / Batuk / Tersedak` — *"Tiap bertemu sedikit gumpalan & gagal naik dari bubur halus"*.
    - **Kartu 2 (`Clock`):** `Tanda Kesulitan Oromotor / Mengemut > 30 Menit` — *"Lidah sulit menggeser makanan ke samping atau makanan keluar sudut bibir"*.
    - **Kartu 3 (`Search`):** `White Spot / Lubang Gigi / Nyeri Kunyah / Gigitan Silang` — *"Segera evaluasi ke Dokter Gigi Anak (Sp.KGA)"*.
    - **Kartu 4 (`CalendarCheck`):** `Usia > 12 Bulan Belum Pernah Dental Home` — *"Jadwalkan kunjungan pertama sesuai rekomendasi AAPD (2025)"*.
- **Visual Hero:** 4 kartu alarm simetris berikon Lucide 2px yang sangat jernih dan berwibawa.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"lewat sepuluh sampai dua belas bulan anak selalu muntah, batuk, atau tersedak"* → Kartu 1 pop-in.
  - Saat VO: *"lidah sulit menggeser makanan, makanan keluar sudut bibir, atau mengemut berat lebih dari tiga puluh menit"* → Kartu 2 pop-in, **`> 30 mnt`** bold.
  - Saat VO: *"bercak putih kapur, lubang gigi, nyeri kunyah, atau gigitan silang"* → Kartu 3 pop-in.
  - Saat VO: *"lewat dua belas bulan belum pernah ke dokter gigi"* → Kartu 4 pop-in, **`> 12 bln`** bold.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: AAPD (2025); Goday et al. (2019); konsultasi Sp.A / Sp.KFR / Sp.KGA` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`4:42.2–4:43.0`):** keempat kartu alarm menyatu di tengah lalu melakukan **3D flip** (`rotateY 0→180deg`) berubah menjadi 4 keping fondasi non-medis tercentang Teal (`2.1`–`2.4 ✓`) di atas panggung penutup Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; 4 ketukan lembut; *C-Major warm chord* menyambut `s10`.

---

### Scene `s10` — Penutup 4 Fondasi Non-Medis & Jembatan ke Lesson 2.5
- **Timing & Act:** `4:43–4:59` (`16s`) · Act 4: Merangkai 4 Fondasi & Menuju Peta Perilaku Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual glow lembut (**Teal** `#12977A` 22% di kiri untuk 4 fondasi tuntas + **Star Yellow** `#FCBF10` 16% di kanan untuk peta perilaku Lesson 2.5).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.5` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas (`y: 185`): `nonmedis-4-to-2-5-bridge.svg` — pill status **`4 DARI 5 FONDASI NON-MEDIS TUNTAS ✓`** bersama 4 chip Teal tercentang (`2.1 Sensori`, `2.2 Suasana`, `2.3 Lapar & Susu`, `2.4 Oromotor & Gigi`) dan garis penghubung bercahaya menuju simpul Star Yellow + ikon `Compass` **`2.5 Peta Perilaku Makan`**.
  - Tengah-bawah (`y: 525`): Dua kartu langkah berikutnya sejajar (`rx: 22px`, border keliling `2px`, nol left-border stripe):
    - Kiri (`#0E7C64`): **`Selesaikan Kuis Lesson 2.4`** (`kunci pemahaman jendela tekstur & gigi`).
    - Kanan (`#0F1A30`, border `#FCBF10`): **`Lanjut ke Lesson 2.5 →`** — *Peta Perilaku Makan: Picky Eater vs Problem Feeder & Klasifikasi PFD*.
- **Visual Hero:** `nonmedis-4-to-2-5-bridge.svg` + `illo-puzzle.svg` berputar halus saat keempat fondasi terkunci rapi dan 3 chip preview (`Picky Eater`, `Problem Feeder`, `PFD`) menyala di kartu kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Empat fondasi non-medis kini sudah di tangan Bunda dan Ayah"* → 4 chip `2.1`–`2.4 ✓` menyala berurutan (`stagger 0.14s`) + badge `4/5 Non-Medis Tuntas`.
  - Saat VO: *"Kerjakan kuis di bawah"* → Kartu kiri `Kuis Lesson 2.4` menyala.
  - Saat VO: *"lanjutkan ke Lesson dua titik lima untuk memetakan perilaku makan si kecil: picky eater wajar, problem feeder, atau PFD"* → Kartu kanan berbingkai Star Yellow menyala terang dengan 3 label spektrum muncul bergelombang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan 4 fondasi non-medis & jembatan ke Lesson 2.5)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:59`.
- **Cue Musik & SFX:** `sfx_chime_clear` di `4:44`; *warm C-Major chord resolve* berakhir bersih di `4:59`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| MPASI dimulai usia **6 bulan**; cincang & *finger food* lunak **9–11 bln**; makanan keluarga **≥ 12 bln** (70% padat : 30% susu) | Ya | `idai-2020-nutrisi-bayi-batita` (`edukasi_klinis`) | Tetap patuhi awal MPASI 6 bulan (jangan anjurkan `< 6 bln` meski ada subkelompok `< 6 bln` di kohort ALSPAC 1991/92) |
| Kohort ALSPAC (**`n = 7.821`** hingga usia 7 thn): pengenalan *lumpy solids* **`≥ 10 bulan`** vs **`6–9 bulan`** → `< 1` porsi buah **`aOR 1,33`**, `< 1` porsi sayur **`aOR 1,21`**, lebih pemilih **`aOR 1,16`** (kesulitan makan `aOR 1,09–1,16`) | Ya | `coulthard-2009-lumpy-solids-alspac` (`PMC6860515`, `kohort` prospektif) | Tegaskan **asosiasi risiko jangka panjang, BUKAN vonis permanen** bila terlanjur telat |
| Kinematika rahang & EMG otot *masseter* (**`n = 60`**: 50 anak **3–17 thn** + 10 dewasa): fase gigi sulung (`3–5,9 thn`) gerak lateral lebih pendek (`p < 0,05`), adaptasi otot belum setara dewasa sepanjang `3–14 thn`, baru matang penuh `15–17,9 thn` | Ya | `almotairy-2021-food-hardness-chewing` (`PMC7878268`, `observasional` / kinematika) | Gunakan sebagai dasar biologis progresi tekstur bertahap (bukan uji intervensi bayi `<3 thn`) |
| Diet lunak berkaitan potong-lintang dengan ***posterior crossbite***, efisiensi kunyah menurun (`22/53 vs 8/53; p = 0,023`), **plak (`p = 0,04`)**, & **karies (`p = 0,04`)** — **`crowding` (gigi berjejal) TIDAK signifikan (`p = 0,333`)** | Ya | `ugolini-2025-diet-consistency-crossbite` (`PMC11945532`, `observasional` potong-lintang `n = 106`, 4–12 thn) | **WAJIB:** Sebut bukti observasional awal (asosiasi, bukan kausal) dan luruskan bahwa ***crowding* tidak signifikan**; hindari angka *gothic palate*/*hard foods* yang inkonsisten di jurnal asal |
| Studi pilot kecil (**`n = 25`**, 3–5 thn): makanan padat berkorelasi dengan **diastema fisiologis (celah alami gigi sulung)** lebih lebar (`p = 0,031` maksila; `p = 0,010` mandibula) — butuh riset lebih besar | Ya | `boo-gordillo-2024-nutrition-jaws-pilot` (`PMC10887185`, `observasional` pilot) | **WAJIB:** Jangan kutip klaim ***overjet*** dari studi ini (ada kontradiksi tanda antara Tabel 7 & Kesimpulan penulis) |
| Karies dini (ECC, `< 72 bln`) sering diawali *white spot*; sikat **2×/hari** pasta **1.000 ppm fluoride** (sebutir beras `< 3 thn`, kacang polong `3–6 thn`), ***dental home* ≤ 12 bln**, hindari botol malam `> 12 bln` & gula `< 2 thn` | Ya | `aapd-2025-ecc-policy` (`pedoman`, revisi 2025) | Selaras 100% dengan protokol gigi di Lesson 2.1 |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** mengklaim **gigi berjejal (*crowding*)** signifikan akibat diet lunak dari Ugolini et al. (2025; `PMC11945532`) — di jurnal aslinya `p = 0,333` (TIDAK signifikan); justru luruskan dengan jujur!
2. **DILARANG** mengklaim ***overjet*** signifikan dari studi pilot Boo Gordillo et al. (2024; `PMC10887185`) — terdapat kontradiksi tanda di makalah asli dan sampelnya sangat kecil (`n = 25`).
3. **DILARANG** mengutip angka *p*-value *gothic palate* atau *hard foods* dari Ugolini et al. (2025) yang saling bertentangan antara teks vs tabel di jurnal aslinya.
4. **DILARANG** menganjurkan MPASI sebelum usia 6 bulan (tetap mulai MPASI **6 bulan** sesuai IDAI/WHO, manfaatkan jendela **6–9 bulan** sebelum 10 bulan).
5. **DILARANG** membuat orang tua panik atau merasa gagal bila anak sudah melewati 10 bulan dan masih bubur halus — selalu tekankan asosiasi risiko ≠ vonis permanen.
6. **DILARANG** menyebut Lesson 2.4 sebagai penutup Modul 2 atau melompat langsung ke Modul 3 di finale — Lesson 2.4 adalah fondasi non-medis ke-4 yang menjembatani ke **Lesson 2.5**.
7. **DILARANG** menyebut merek komersial (merek sikat gigi, pasta gigi, *food processor*, biskuit bayi, atau susu).
8. **DILARANG** menampilkan maskot, wajah/karakter manusia (termasuk ilustrasi bayi tersedak), emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-2-4.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Star Yellow `#FCBF10` di tengah-kanan dan Teal `#12977A` di bawah, plus angka hantu `6–9` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 2 · LESSON 2.4` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `96px`, 3 baris):
    - Baris 1: **`JENDELA KRITIS`** (`#FCBF10`)
    - Baris 2: **`NAIK TEKSTUR`** (`#FFFFFF`)
    - Baris 3: **`& NYERI GIGI`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `6–9 Bulan · Otot Masseter · Cegah Karies ECC`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero gabungan `lumpy-window-timeline.svg` (blok bersinar `6–9 BLN` dengan ikon kubus lunak + lengkung gusi) berpasangan dengan perisai gigi putih `1.000 ppm · ≤12 bln`.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-02/02-04-oromotor-tekstur-gigi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Jendela Kritis Lumpy Solids (6–9 Bulan): Apa Kata Kohort Besar ALSPAC?` | `<Timestamp t="0:28" label="Timeline 6–9 Bulan & Data Kohort ALSPAC (n = 7.821)" />` | Jendela *lumpy solids* & 3 bar risiko `aOR` usia 7 tahun tanpa panik |
| `### 1. Kematangan Otot Masseter dan Gerak Rahang Berlangsung Bertahap` | `<Timestamp t="1:37" label="EMG Otot Masseter 3–17 Tahun (Almotairy 2021)" />` | Mengapa progresi tekstur wajib bertahap secara biologis |
| `### 2. Diet Lunak, Posterior Crossbite, Plak, Karies & Ruang Gigi Sulung` | `<Timestamp t="2:12" label="Audit Jujur Bukti Gigi & Rahang (Ugolini & Boo Gordillo)" />` | Asosiasi *posterior crossbite*/plak/karies + luruskan *crowding* NS |
| `## Nyeri Gigi Tersembunyi: Saat Karies Dini Menyamar Jadi GTM` | `<Timestamp t="2:59" label="White Spot ECC & 3 Perlindungan AAPD 2025" />` | Sikat 2×/hari 1.000 ppm, *dental home* ≤12 bln, stop botol malam |
| `## Panduan Cepat: Belum Terbiasa Tekstur vs Tanda Kesulitan Oromotor` | `<Timestamp t="3:38" label="Bedakan Gagging (Hoek) vs Choking (Darurat)" />` | Sebelum komponen `<Accordion>` panduan cepat oromotor |
| `## Coba di Rumah: Audit Tekstur & Kesehatan Gigi Minggu Ini` | `<Timestamp t="3:59" label="Uji Lunak 2 Jari & Cek Lift the Lip" />` | 2 kebiasaan mingguan praktis sebelum `<Checklist id="l2-4-audit-tekstur-gigi" />` |
| `Kapan Harus ke Dokter?` | `<Timestamp t="4:13" label="4 Tanda Evaluasi Sp.A / Terapis / Sp.KGA" />` | Blok Alert Crimson keselamatan klinis oromotor & gigi |
| `## Jembatan Menuju Lesson 2.5` | `<Timestamp t="4:43" label="Ringkasan 4 Fondasi Non-Medis → Lesson 2.5" />` | Jembatan menuju peta perilaku *Picky Eater* vs *Problem Feeder* & PFD |
