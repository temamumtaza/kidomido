# Production Brief — Lesson 5.1: Red Flags Pertumbuhan & Klinis (`l-5-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video pembuka Modul 5 — Lesson `5.1` Kursus Anti-GTM KidoMido. Seluruh angka ambang pertumbuhan (**Permenkes RI No. 2 Tahun 2020** Tabel 17–19 = **P5 WHO Growth Velocity 2009 — BUKAN 2006**; **NICE Guideline NG75 2017**), pemisahan dua kelompok *Red Flags* **Kerzner et al. (2015)** dibanding ringkasan 8 poin **Pergeline et al. (2025, `PMC11941252`)**, data klinis **Jung et al. (2016)**, serta pembagian dua tingkat urgensi (IGD vs Sp.A) telah disinkronkan 100% dengan [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) dan [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `5.1` · `videos/l-5-1/` (HTML: `/videos/l-5-1/index.html`, MP4: `/videos/l-5-1.mp4`, Poster: `/videos/l-5-1.jpg`, Captions: `/videos/l-5-1.vtt`) |
| **Judul & Subjudul** | **Red Flags Pertumbuhan & Klinis** — *Cara membaca kurva WHO/KMS dan mengenali tanda bahaya klinis* |
| **Sumber MDX & Evidence** | [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) · [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`) · 10 sumber primer & pendukung terverifikasi (`kemenkes-2020-pmk2-antropometri`, `who-2009-growth-velocity`, `who-2009-weight-velocity-tables`, `nice-2017-ng75-faltering-growth`, `fkuns-kolegium-modul-gagal-tumbuh`, `kerzner-2015-feeding-difficulties`, `pergeline-2025-pfd-review`, `lee-2024-smj-feeding-problems`, `jung-2016-multidisciplinary-feeding`, `yang-2017-feeding-difficulties`) |
| **Target Durasi & Frame** | **4:40** (`280 detik`, `8.400 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **607 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt)), ritme tenang-protektif **~130,1 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `5.2` |
| **Arc Emosi** | Meredakan kecemasan dua kutub ("panik 2 hari vs menunda 2 bulan") → Jernih & terukur membaca kurva Buku KIA & *weight increment* P5 WHO (2009) → Presisi memahami kalibrasi berat lahir NICE NG75 → Kritis-ilmiah meluruskan ringkasan 8 poin Pergeline (2025) vs 2 kelompok Kerzner (2015) → Tegas-protektif namun anti-panik saat membedah 7 tanda Organik + 5 tanda Perilaku → Tenang & mantap lewat *Red Flag Checker* & kompas 2 tingkat urgensi (IGD vs Sp.A) → Siap lanjut ke *Dental Home* (`5.2`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka gram (`2.083 g`, `436 g`, `88 g`), ruang persentil (`≥1`, `≥2`, `≥3`), `65,5%`, & slab pill miring `-2deg/-3deg` · **Poppins** (`400`–`600`) untuk daftar klinis, label grafik, & sitasi mikro (`24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Pola Tumbuh Baik, Kompas & Aman Rumah** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Kelompok Perilaku & Sorotan Koreksi** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Alarm Dini Garis Mendatar & Data Angka** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Kerangka Ilmiah, Kerzner & Behavioral** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Red Flag Kritis, IGD & Rujuk Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Instrumen** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh visual timbangan, kurva Buku KIA, tanda klinis organik & perilaku, hingga triase IGD/Sp.A wajib menggunakan **objek flat-vector geometris murni, instrumen grafik presisi, dan ikon Lucide 2px dalam chip tint-100** dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — identitas KidoMido pojok kanan-atas (`s01`, `s10`) & thumbnail poster.
  - `illo-journal.svg` — simbol *Food Journal* & catatan objektif saat optimasi di rumah (`s08`).
  - `illo-heart.svg` — simbol ketenangan tanpa menyalahkan diri (`s08`).
  - `illo-sprout.svg` — motif pertumbuhan sehat pada kompas pembuka & penutup (`s01`, `s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `compass-balance-scale.svg` — neraca dua kutub yang awalnya miring tak seimbang (kiri: jam 2 hari berdenyut Coral `"Panik Dini"`; kanan: kalender 2 bulan datar Slate `"Tunda Cek"`) lalu terkunci tegak menjadi **kompas presisi Teal** di tengah (`s01`).
  2. `kms-three-trend-curves.svg` — tiga panel grafik BB/U Buku KIA berdampingan: Panel 1 pita Teal mengikuti Z-score (`Tumbuh Baik`), Panel 2 garis Star Yellow mendatar (`Alarm Dini · Weight Faltering sebelum −2 SD`), Panel 3 garis Alert Crimson turun memotong Z-score (`Red Flag`) dengan garis putus-putus `−2 SD (Garis Merah)` di bagian bawah untuk membuktikan alarm dini muncul jauh di atas garis merah (`s02`).
  3. `weight-increment-p5-bars.svg` — tabel-grafik *weight increment* 3-bulanan usia `0–24 bulan` (`Tabel 17–19 PMK 2/2020 = P5 WHO 2009`) menampilkan batang turun bertangga proporsional untuk Laki-Laki & Perempuan (`0–3 bln: 2.083 g / 1.784 g`, `6–9 bln: 436 g / 400 g`, `12–15 bln: 88 g / 102 g`) lengkap dengan stempel koreksi tajam `"WHO 2009 ✓"` vs `"2006"` dicoret rapi (`s03`).
  4. `nice-ng75-centile-ladder.svg` — tangga persentil vertikal (`P2`, `P9`, `P25`, `P50`, `P75`, `P91`, `P98`) dengan 3 jalur panah turun terkalibrasi berdasarkan berat lahir (`BBL < P9 → ≥ 1 ruang`, `P9–P91 → ≥ 2 ruang`, `> P91 → ≥ 3 ruang`) plus pita horizontal Alert Crimson paling bawah **`BB Saat Ini < P2 (Semua BBL)`** (`s04`).
  5. `pergeline-vs-kerzner-split.svg` — perbandingan visual di panggung gelap: di kiri kartu ringkas `"Tabel 1 Pergeline (2025) · 8 Poin Datar"` dengan 3 celah kosong bergaris putus-putus Coral (`Muntah & Diare`, `Kardiorespirasi Kronis`, `Berhenti Makan Pasca-Pemicu`); di kanan arsitektur dua kolom utuh `"Kerzner et al. (2015)"` (`Kelompok A: 7 Organik/Medis` + `Kelompok B: 5 Perilaku`) (`s05`).
  6. `organic-redflags-7grid.svg` — matriks 7 kartu instrumen medis geometris (tanpa wajah manusia: saluran tenggorokan skematis untuk disfagia, tetes-paru untuk aspirasi, kilat nyeri pada mangkuk untuk nyeri makan, panah siklik untuk muntah/diare, anak tangga tonggak untuk keterlambatan, gelombang napas untuk *stridor*/kardiorespirasi, kurva turun untuk gagal tumbuh) + strip bawah indikator sistemik tambahan (`s06`).
  7. `behavioral-redflags-5cards.svg` — 5 kartu instrumen perilaku (kotak filter tunggal untuk *food fixation*, simbol paksaan dicoret untuk *noxious feeding*, garis waktu patah tajam untuk *abrupt cessation*, gelombang refleks sebelum sendok menyentuh mangkuk untuk *anticipatory gagging*, jembatan persimpangan *FTT*) + donat data **`65,5% (55/84 anak)` — Jung et al. (2016)** (`s07`).
  8. `redflag-checker-ui-mock.svg` — antarmuka minimalis komponen `RedFlagChecker` dalam bentuk kartu datar dua-tab (`Organik/Medis` & `Perilaku`) bercabang ke dua kartu hasil: **`0 Tercentang → Optimasi Tenang di Rumah`** (Teal) vs **`≥ 1 Tercentang → Tangkap Sinyal Dini & Rujuk`** (Star Yellow/Crimson) (`s08`).
  9. `urgency-two-tier-triage.svg` — papan triase klinis dua tingkat di panggung Alert Crimson: Tingkat 1 (Darurat Tinggi — ikon sirene/palang darurat **`SEGERA KE IGD`** dengan 5 indikator akut) vs Tingkat 2 (Evaluasi Terjadwal — ikon stetoskop **`JADWALKAN KE Sp.A`** dengan 3 indikator kunci) (`s09`).
  10. `dental-bridge-preview.svg` — siluet lengkung gigi geometris bersih dalam cincin Teal + kartu pratinjau `Lesson 5.2 · Evaluasi Gigi & Dental Home` (`s10`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100 `52×52px`): `Compass`, `TrendingDown`, `Activity`, `Ruler`, `AlertTriangle`, `ShieldAlert`, `Stethoscope`, `HeartPulse`, `ClipboardCheck`, `Ambulance`, `CalendarClock`, `CheckCircle2`, `ArrowRight`, `Sparkles`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| *weight faltering* | **WEIT FOL-te-ring** | Jelas saat memperkenalkan konsep alarm dini |
| *weight increment* | **WEIT IN-kre-men** | Mengalir setelah "tabel" |
| *Z-score* | **ZED-skor** (atau **ZET-skor**) | Baku Indonesia di Buku KIA / KMS |
| *Permenkes RI* | **per-MEN-kes er-i** | Peraturan Menteri Kesehatan RI |
| *WHO Growth Velocity* | **we-ha-o GROUT ve-LO-si-ti** | Jernih pada tahun **2009** (bukan 2006) |
| *NICE NG75* | **NAIS en-ge tujuh puluh lima** | Pedoman Inggris 2017 |
| *Pergeline* | **per-zhe-LIN** (atau **per-ge-LIN**) | Penulis tinjauan *Children* 2025 |
| *Kerzner* | **KERZ-ner** | Penulis kerangka *Pediatrics* 2015 |
| *disfagia* | **dis-FA-gi-a** | Diikuti padanan "atau sulit menelan" |
| *aspirasi* | **as-pi-RA-si** | Diikuti contoh batuk/tersedak saat makan |
| *stridor* | **STRI-dor** | Bunyi napas bernada tinggi menetap |
| *kardiorespirasi* | **kar-di-o-res-pi-RA-si** | Jelas tanpa tergesa |
| *anticipatory gagging* *(on-screen)* | Di VO dilafalkan natural Indonesia **"refleks muntah antisipatif"** | Istilah Inggris tampil di kartu layar |
| *feeding rules / sDOR* | **FI-ding ruls** / **es-de-o-er** | Konsisten dengan Modul 4 |
| *Red Flag Checker* | **red fleg CE-ker** | Nama komponen interaktif kursus |
| *IGD* | **i-ge-de** | Instalasi Gawat Darurat |
| *Dental Home* | **DEN-tal HOUM** | Jembatan menuju Lesson `5.2` |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Dokter spesialis anak yang tenang, hangat, dan sangat dapat dipercaya — bertindak sebagai **kompas yang menenangkan**, bukan pembawa berita yang memicu panik.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~130 WPM** — perlambat tipis (~122 WPM) pada deret angka gram `s03`, ambang ruang persentil `s04`, dan daftar kondisi IGD di `s09` agar orang tua bisa menyerap tanpa tergesa.
- **Dinamika Emosi:**
  - `s01`: Empatik & menenangkan (*"bukan untuk menakut-nakuti, melainkan memberi kompas tenang"*).
  - `s02–s04`: Analitis jernih, presisi tinggi pada *"tahun dua ribu sembilan, bukan dua ribu enam"* dan *"turun satu ruang persentil saja"*.
  - `s05–s07`: Tegas-ilmiah namun tetap melindungi perasaan orang tua; intonasi mantap saat meluruskan 8 poin Pergeline vs 2 kelompok Kerzner.
  - `s08`: Melegakan dan memberdayakan (*"keberhasilan Bunda dan Ayah menangkap sinyal dini"*).
  - `s09`: Serius, sangat jernih, tegas-protektif namun tidak terdengar panik.
  - `s10`: Hangat dan mengarahkan mulus ke Lesson `5.2`.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Perintah CLI OpenRouter TTS (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-5-1/vo-script.txt \
  --out videos/l-5-1/assets/vo.wav \
  --voice Zephyr \
  --instructions "Speak in calm, reassuring, trustworthy Indonesian like a compassionate senior pediatrician guiding parents (Bunda dan Ayah) through child growth curves and clinical red flags without inducing panic. Maintain a steady, unhurried pace around 130 words per minute, slowing slightly for weight increment gram numbers, centile space thresholds, and emergency IGD criteria. Pronounce medical and English terms cleanly: weight faltering (WEIT FOL-te-ring), weight increment (WEIT IN-kre-men), Z-score (ZET-skor), Permenkes RI (per-MEN-kes er-i), WHO Growth Velocity (we-ha-o GROUT ve-LO-si-ti), NICE NG tujuh puluh lima (NAIS en-ge tujuh puluh lima), Pergeline (per-zhe-LIN), Kerzner (KERZ-ner), red flags (red flegs), disfagia (dis-FA-gi-a), aspirasi (as-pi-RA-si), stridor (STRI-dor), kardiorespirasi (kar-di-o-res-pi-RA-si), Jung (Yung), Red Flag Checker (red fleg CE-ker), feeding rules (FI-ding ruls), sDOR (es-de-o-er), Food Journal (fud JUR-nal), IGD (i-ge-de), Dental Home (DEN-tal HOUM). Sound warmly grounded, analytical on numbers, and firmly protective yet calm on the emergency triage scene."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Calm Clinical Clarity* — **86 BPM**, kunci **D Mayor** (bergeser halus ke **B Minor** lembut di `s05`–`s06` dan *low cello/strings pad* stabil di `s09`), instrumen *warm felt piano*, *muted cello pulse*, *subtle mallet tick*, dan *airy pad*.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-17 dB`** di bawah VO (rentang **`-16` s.d. `-18 dB`**).
  - **Swell antar-Act (`0:53`, `2:01`, `3:25`) & Penutup (`4:34–4:40`):** Naik lembut `+3 dB` untuk menandai jeda napas dan transisi topik.
  - **Khusus `s09` (Alert Crimson — IGD vs Sp.A):** Perkusi berhenti total; sisakan *steady low strings pad* dan ketukan piano pelan agar rasa aman-protektif terjaga tanpa musik horor/panik.

### Palet SFX Mikro Halus (`≤ -18 dB` relatif VO)
- `sfx_compass_lock.wav` — Bunyi jarum kompas terkunci halus (`s01`, `-19 dB`).
- `sfx_curve_draw.wav` — Sapuan pensil grafik lembut saat garis Z-score & persentil tergambar (`s02`, `s04`, `-20 dB`).
- `sfx_bar_step.wav` — 3 ketukan kayu hangat berurutan saat batang gram `2.083 / 436 / 88` muncul (`s03`, `-18 dB`).
- `sfx_stamp_correct.wav` — Cap datar halus saat `"2006"` dicoret dan `"2009 ✓"` menyala (`s03`, `-18 dB`).
- `sfx_split_panel.wav` — Geseran panel presisi saat 8 poin Pergeline terbuka menjadi 2 kelompok Kerzner (`s05`, `-19 dB`).
- `sfx_card_pop_soft.wav` — Ketukan marimba sangat halus untuk 7 item Organik & 5 item Perilaku (`s06`, `s07`, `-20 dB`).
- `sfx_check_chime.wav` — Denting bersih saat `0 Tercentang` / kartu *Red Flag Checker* menyala (`s08`, `-17 dB`).
- `sfx_triage_pulse.wav` — Denyut nada rendah tenang (non-sirene!) di awal blok Alert Crimson (`s09`, `-18 dB`).
- `sfx_soft_whoosh.wav` — Sapuan morfik lembut antar-scene (`-20 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah ini (setelah menghilangkan tag `[...]` dan penanda `**`) identik 100% karakter-demi-karakter (**607 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt).

### [s01 · 0:00–0:26] Hook Pembuka Modul 5 — Dua Kutub Cemas & Disclaimer Medis *(57 kata)*
[hangat, tenang, merangkul] Selamat datang di **Modul lima**, Bunda dan Ayah. Selesai menimbang si kecil, banyak orang tua terjebak **dua kutub melelahkan**: **panik** saat anak makan sedikit dua hari, atau justru **menunda** meski berat badan dua bulan mendatar. [menenangkan, mantap] Modul ini bukan untuk menakut-nakuti, melainkan memberi **kompas tenang**. [jeda 0.4s] [jernih] Materi ini adalah **edukasi berbasis bukti**, bukan pengganti pemeriksaan langsung **Dokter Spesialis Anak**.

### [s02 · 0:26–0:54] Weight Faltering = Alarm Dini Sebelum Garis Merah (−2 SD) & 3 Pola Buku KIA *(61 kata)*
[jernih, membuka wawasan] Jangan tunggu berat badan si kecil jatuh ke **garis merah** atau gizi kurang di bawah **minus dua standar deviasi**. **Weight faltering** adalah **alarm dini** yang bisa terjadi bahkan saat status gizi masih tampak normal. [jeda 0.3s] Menurut **Permenkes RI Nomor dua Tahun dua ribu dua puluh**, waspadai **tiga pola grafik Buku KIA**: garis **memotong garis Z-score ke bawah**, **menurun tajam**, atau **terus mendatar**.

### [s03 · 0:54–1:32] Kacamata A — Tabel Weight Increment PMK 2/2020 = P5 WHO Growth Velocity 2009 *(82 kata)*
[presisi, tempo agak diperlambat di angka] Khusus usia **nol sampai dua puluh empat bulan**, tabel **weight increment** Permenkes Nomor dua Tahun dua ribu dua puluh identik hingga satuan gram dengan **Persentil ke lima WHO Growth Velocity tahun dua ribu sembilan**, **bukan dua ribu enam**. [jeda 0.4s] Contoh batas minimum tiga bulan pada laki-laki: **dua ribu delapan puluh tiga gram** di nol sampai tiga bulan, **empat ratus tiga puluh enam gram** di enam sampai sembilan bulan, lalu melandai alami menjadi **delapan puluh delapan gram** di dua belas sampai lima belas bulan.

### [s04 · 1:32–2:02] Kacamata B — Kalibrasi Ruang Persentil NICE NG75 (2017) *(64 kata)*
[analitis jernih, terstruktur] Bila memantau **kurva persentil internasional**, pedoman **NICE NG tujuh puluh lima tahun dua ribu tujuh belas** menyesuaikan ambang penurunan dengan **berat lahir**. [jeda 0.3s] Turun minimal **satu ruang persentil** jika berat lahir di bawah persentil sembilan, **dua ruang** jika antara sembilan sampai sembilan puluh satu, **tiga ruang** jika di atas sembilan puluh satu, atau berat badan saat ini **di bawah persentil dua** berapa pun berat lahirnya.

### [s05 · 2:02–2:30] Pelurusan Ilmiah — 2 Kelompok Kerzner (2015) vs Ringkasan 8 Poin Pergeline (2025) *(61 kata)*
[tegas-ilmiah, jernih] Selain kurva tumbuh, kita perlu mengenali **tanda bahaya klinis**. Jangan berhenti pada ringkasan **delapan red flags** milik **Pergeline tahun dua ribu dua puluh lima**, karena tabel itu melewatkan **tiga tanda penting**: **muntah dan diare**, **gejala kardiorespirasi kronis**, serta **berhenti makan mendadak pasca pemicu**. [jeda 0.3s] Kerangka asli **Kerzner tahun dua ribu lima belas** membaginya lebih tajam menjadi **dua kelompok**: **Organik Medis** dan **Perilaku**.

### [s06 · 2:30–2:58] Kelompok A — 7 Tanda Bahaya Organik/Medis Kerzner (2015) + Sistemik *(61 kata)*
[rapi, protektif, jelas per butir] Kelompok pertama, **tujuh red flags Organik Medis** menurut Kerzner: **disfagia** atau sulit menelan, tanda **aspirasi** seperti batuk tersedak berulang saat makan, **nyeri jelas** saat makan, **muntah berulang dan diare kronis**, **keterlambatan perkembangan**, **gejala kardiorespirasi kronis** seperti **stridor** atau sesak, serta **gagal tumbuh**. [jeda 0.3s] Waspadai pula tanda sistemik tambahan: **eksim berat**, **buang air besar berdarah**, **demam berulang**, atau anak sangat **lemas dan pucat**.

### [s07 · 2:58–3:26] Kelompok B — 5 Tanda Bahaya Perilaku Kerzner (2015) & Data Jung (2016) *(61 kata)*
[empatik namun tegas] Kelompok kedua, **lima red flags Perilaku**: **fiksasi makanan ekstrem**, praktik makan **memaksa atau berbahaya**, **berhenti makan mendadak pasca trauma** seperti tersedak hebat atau rawat inap, **refleks muntah antisipatif** sebelum makanan menyentuh mulut, dan **gagal tumbuh** di persimpangan keduanya. [jeda 0.3s] Studi **Jung tahun dua ribu enam belas** mencatat **enam puluh lima koma lima persen** anak dengan kondisi medis juga mengalami gangguan perilaku makan.

### [s08 · 3:26–3:49] Skrining Tenang di Rumah — Red Flag Checker *(50 kata)*
[hangat, melegakan] Sekarang, ubah cemas menjadi **pengamatan objektif** lewat **Red Flag Checker** di halaman ini. Bila **nol tanda tercentang**, tarik napas lega: si kecil aman dioptimalkan di rumah dengan **feeding rules**, **sDOR**, dan **Food Journal**. [jeda 0.3s] Bila minimal **satu tanda tercentang**, jangan berkecil hati; itu justru **keberhasilan** Bunda dan Ayah menangkap sinyal dini.

### [s09 · 3:49–4:19] Kompas 2 Tingkat Urgensi — Kapan ke IGD vs Jadwalkan ke Sp.A *(65 kata)*
[tenang, serius, tegas-protektif] Gunakan **dua tingkat urgensi** ini agar langkah selalu tepat. **Segera ke IGD** bila si kecil **sesak napas**, **tersedak akut atau membiru**, **muntah menyemprot berulang dengan tanda dehidrasi**, **buang air besar berdarah banyak**, atau **demam tinggi disertai sangat lemas**. [jeda 0.4s] **Jadwalkan segera ke Dokter Spesialis Anak** bila ada minimal satu red flag pertumbuhan, organik, atau perilaku, atau penolakan makan belum membaik setelah **dua minggu** feeding rules konsisten.

### [s10 · 4:19–4:40] Ringkasan & Jembatan ke Lesson 5.2 (Dental Home) *(45 kata)*
[hangat, mantap, menyemangati] Kini Bunda dan Ayah memegang **kompas pertumbuhan** dan **dua kelompok red flags** yang utuh. Kerjakan **Red Flag Checker** dan kuis di bawah, lalu di **Lesson lima titik dua** kita akan memeriksa area yang paling sering luput saat anak menolak mengunyah: **kesehatan gigi** dan **Dental Home**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Color-block Deep Teal → `s04` Off-white → `s05` Dark Navy → `s06` Off-white → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson Deep → `s10` Dark Navy.
> *(0 permukaan sama berurutan, ≥ 2 lapis tiap scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook Pembuka Modul 5: Dua Kutub Cemas & Disclaimer Medis
- **Timing & Act:** `0:00–0:26` (`26s`) · Act 1: Membuka Modul 5 dengan Kompas Tenang
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.20`) di tengah-bawah + **Star Yellow** `#FCBF10` (`opacity 0.10`) di kanan-atas + grid koordinat halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `05.1 · KOMPAS` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas (`x: 1740, y: 80`): `logo-mark.svg` (`56×56px`).
  - Atas (`y: 115`): pill `MODUL 5 · LESSON 5.1` (`#12977A`, teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Red Flags Pertumbuhan & Klinis`**.
  - Tengah (`y: 345–755`): `compass-balance-scale.svg` — palang timbangan geometris yang awalnya miring ke kiri (chip Coral tint `#FFE4E0` + ikon `AlertTriangle`: `"Panik: 2 Hari Makan Sedikit"`) lalu miring ke kanan (chip Slate tint `#E8EBF2` + ikon `CalendarClock`: `"Tunda: 2 Bulan BB Datar"`), kemudian terkunci rata dengan **kompas presisi Teal `#12977A`** berputar mantap di poros tengah bertuliskan **`Kompas Objektif & Tenang`**.
  - Bawah (`y: 865`): kartu disclaimer utuh `#1A2744` (`rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe) + chip Lucide `Stethoscope` `#D5F1E8`: `"Panduan edukasi berbasis bukti — bukan pengganti pemeriksaan langsung Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `compass-balance-scale.svg` yang meredam ayunan dua kutub menjadi kompas tenang bercahaya Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selamat datang di Modul lima, Bunda dan Ayah"* → Pill `MODUL 5` & slab miring `Red Flags Pertumbuhan & Klinis` masuk lentur.
  - Saat VO: *"panik saat anak makan sedikit dua hari"* → Palang kiri menukik, chip Coral `"2 Hari"` berdenyut.
  - Saat VO: *"menunda meski berat badan dua bulan mendatar"* → Palang kanan menukik, chip Slate `"2 Bulan Datar"` muncul.
  - Saat VO: *"memberi kompas tenang"* → Palang terkunci horizontal 0°, lingkaran kompas Teal mengembang mantap di tengah.
  - Saat VO: *"edukasi berbasis bukti, bukan pengganti pemeriksaan langsung Dokter Spesialis Anak"* → Kartu disclaimer bawah menyala rapi.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka & disclaimer medis Lesson 5.1)*
- **Gerak Kamera & Transisi Morfik:** `#world` drift `scale 1.00→1.03`. **Transisi keluar (`25.2s–26.0s`):** jarum kompas memanjang menjadi sumbu X–Y kurva grafik yang menyapu panggung berubah ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + muted cello `86 BPM`; `sfx_compass_lock` saat kompas terkunci; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Weight Faltering = Alarm Dini Sebelum Garis Merah (−2 SD) & 3 Pola Buku KIA
- **Timing & Act:** `0:26–0:54` (`28s`) · Act 1: Membaca Kurva Buku KIA / KMS
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Grid milimeter grafik KMS sangat halus `#E8EBF2` (`opacity 0.65`) + pita bawah lembut `#FDECEC` yang melambangkan batas `−2 SD`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `−2 SD` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 100`): slab pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`WEIGHT FALTERING = ALARM DINI`** + sub-pill `#FFE4E0` teks `#B82B2B`: `"Bisa Terjadi Sebelum Jatuh ke Garis Merah (< −2 SD)"`.
  - Tengah (`y: 255–865`): `kms-three-trend-curves.svg` — 3 kartu vertikal sejajar (`520×570px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (border `#12977A`, chip `#D5F1E8`):** `POLA 1 · TUMBUH BAIK` — kurva naik mulus mengikuti pita hijau Z-score.
    2. **Kartu 2 (border `#FCBF10`, chip `#FFF2C7`):** `POLA 2 · TERUS MENDATAR (T)` — garis berhenti datar *jauh di atas garis putus-putus −2 SD*, lencana Star Yellow `"Alarm Dini!"`.
    3. **Kartu 3 (border `#D93B3B`, chip `#FDECEC`):** `POLA 3 · POTONG Z-SCORE / TURUN TAJAM` — garis patah ke bawah melintasi garis Z-score, lencana Alert Crimson `"Red Flag!"`.
- **Visual Hero:** 3 grafik animasi *stroke-dashoffset* yang menggambar titik demi titik bulanan di atas referensi garis putus-putus `−2 SD`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"garis merah atau gizi kurang di bawah minus dua standar deviasi"* → Garis putus-putus merah `−2 SD` di dasar ketiga kartu menyala sesaat lalu meredup terkendali.
  - Saat VO: *"Weight faltering adalah alarm dini... masih tampak normal"* → Slab judul dan sorotan halo Star Yellow di atas pita hijau Kartu 2 menyala.
  - Saat VO: *"memotong garis Z-score ke bawah, menurun tajam, atau terus mendatar"* → Kurva Kartu 3 dan Kartu 2 tergambar berurutan dengan titik-titik bulanan berdenyut.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Permenkes RI No. 2 Tahun 2020 (hal. 66) · Interpretasi Grafik BB/U KMS/Buku KIA` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan `translateX 0→-18px`. **Transisi keluar (`53.2s–54.0s`):** titik-titik bulanan pada Kartu 2 meluas secara horizontal menjadi 3 batang vertikal pada panggung **Deep Teal** `s03`.
- **Cue Musik & SFX:** `sfx_curve_draw` tiap garis grafik tergambar; *music swell* `+2 dB` masuk `s03`.

---

### Scene `s03` — Kacamata A: Tabel Weight Increment PMK 2/2020 = P5 WHO Growth Velocity 2009
- **Timing & Act:** `0:54–1:32` (`38s`) · Act 2: Presisi Standar Pertumbuhan (Kacamata A & B)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Deep Teal** `#0E7C64`.
  - Lapis 2: Pola titik halus `#12977A` + halo gelap `#0F1A30` (`opacity 0.28`) di sudut kiri-atas untuk kedalaman.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `P5 · 2009` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 95`): badge pill `#D5F1E8` teks `#0E7C64`: `KACAMATA A · KHUSUS USIA 0–24 BULAN` + slab miring `-2deg` `#FFFFFF` teks `#1A2744`: **`Weight Increment PMK 2/2020 = P5 WHO (2009)`**.
  - Pojok kanan-atas kartu koreksi miring `+2.5deg` (`#FFE4E0`, border `#E5483F`): **`WHO 2006`** dicoret diagonal tebal → bersebelahan chip Star Yellow `#FCBF10` teks `#1A2744`: **`Resmi: WHO 2009 ✓`**.
  - Tengah (`y: 285–865`): `weight-increment-p5-bars.svg` — kartu instrumen putih besar (`1660×550px`, `rx: 24px`, border keliling `2px` `#D5F1E8`) berisi **3 kolom interval 3 bulan** dengan tinggi batang proporsional + label `Fredoka 700 tabular-nums`:
    - **Kolom 1 (`0–3 Bulan`):** Laki-laki **`2.083 g`** (batang Navy `#1A2744`) | Perempuan **`1.784 g`** (batang Teal `#12977A`).
    - **Kolom 2 (`6–9 Bulan`):** Laki-laki **`436 g`** | Perempuan **`400 g`** *(catatan kecil: awal MPASI)*.
    - **Kolom 3 (`12–15 Bulan`):** Laki-laki **`88 g`** | Perempuan **`102 g`** *(catatan kecil: melandai alami — cek arah tren!)*.
    - Strip bawah kartu (tint `#FFF2C7`, teks `#1A2744`): *"Di bawah P5? Wajib tindak lanjut Proses Asuhan Gizi, skrining penyakit penyerta, atau rujukan (PMK 2/2020 hal. 75)"*.
- **Visual Hero:** Batang gram *weight increment* yang melandai alami dari `2.083 g` ke `88 g` + stempel koreksi tajam `2009 vs 2006`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"nol sampai dua puluh empat bulan, tabel weight increment Permenkes Nomor dua"* → Header pill & bingkai kartu putih masuk.
  - Saat VO: *"Persentil ke lima WHO Growth Velocity tahun dua ribu sembilan, bukan dua ribu enam"* → Stempel `"WHO 2006"` dicoret rapi dan chip **`WHO 2009 ✓`** memantul terang.
  - Saat VO: *"dua ribu delapan puluh tiga gram... empat ratus tiga puluh enam gram... delapan puluh delapan gram"* → Batang kolom 1, 2, lalu 3 naik berurutan dengan counter `tabular-nums` (angka perempuan tampil berdampingan di tiap kolom).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Permenkes RI No. 2/2020 (Pasal 6 ayat 4, Tabel 17–19, hal. 75) · WHO Growth Velocity Standards (12 Nov 2009; n = 882 MGRS)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus naik `translateY 8→-6px`. **Transisi keluar (`1:31.2–1:32.0`):** sumbu vertikal batang di sisi kiri berputar 90° berubah menjadi **tangga persentil** membuka panggung Off-white `s04`.
- **Cue Musik & SFX:** `sfx_stamp_correct` di `"bukan dua ribu enam"`; 3× `sfx_bar_step` saat 3 batang gram muncul; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Kacamata B: Kalibrasi Ruang Persentil NICE NG75 (2017)
- **Timing & Act:** `1:32–2:02` (`30s`) · Act 2: Presisi Standar Pertumbuhan (Kacamata B)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pita horizontal persentil sangat lembut `#E8EBF2` (`opacity 0.55`) berjarak presisi seperti kurva UK-WHO.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NG75` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Atas (`y: 95`): pill `#E8EBF2` teks `#45557A`: `KACAMATA B · KURVA PERSENTIL INTERNASIONAL` + slab miring `-2deg` Navy `#1A2744` teks `#FFFFFF`: **`Ambang Ruang Persentil (NICE NG75, 2017)`**.
  - Tengah (`y: 250–745`): `nice-ng75-centile-ladder.svg` — 3 kartu vertikal terkalibrasi berat lahir sejajar (`520×475px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (border `#FF5757`, chip `#FFE4E0`):** Berat Lahir **`< P9`** (bayi lahir kecil) → panah turun **1 anak tangga** → angka raksasa **`≥ 1 Ruang`** (`Fredoka 700`, `#E5483F`) — *"Jangan tunggu turun 2 garis!"*.
    2. **Kartu 2 (border `#FCBF10`, chip `#FFF2C7`):** Berat Lahir **`P9 – P91`** → panah turun **2 anak tangga** → angka raksasa **`≥ 2 Ruang`** (`Fredoka 700`, `#C99300`).
    3. **Kartu 3 (border `#5B6B8F`, chip `#E8EBF2`):** Berat Lahir **`> P91`** → panah turun **3 anak tangga** → angka raksasa **`≥ 3 Ruang`** (`Fredoka 700`, `#45557A`).
  - Bawah (`y: 785–910`): Banner lebar horizontal penuh (`1660×115px`, `#FDECEC`, border keliling `2px` `#D93B3B`, `rx: 20px`) + chip `AlertTriangle`: **`ATAU: Berat Badan Saat Ini < Persentil ke-2 (< P2) — Berapa Pun Berat Lahirnya!`**.
- **Visual Hero:** 3 tangga ruang persentil teranimasi + pita `< P2` sebagai lantai keamanan mutlak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"NICE NG tujuh puluh lima... menyesuaikan ambang penurunan dengan berat lahir"* → Header dan kerangka 3 kartu muncul.
  - Saat VO: *"satu ruang persentil jika berat lahir di bawah persentil sembilan"* → Kartu 1 menyala, panah turun 1 tingkat, `≥ 1 Ruang` pop-in.
  - Saat VO: *"dua ruang jika antara sembilan sampai sembilan puluh satu"* → Kartu 2 menyala, panah turun 2 tingkat, `≥ 2 Ruang` pop-in.
  - Saat VO: *"tiga ruang jika di atas sembilan puluh satu"* → Kartu 3 menyala, panah turun 3 tingkat, `≥ 3 Ruang` pop-in.
  - Saat VO: *"di bawah persentil dua berapa pun berat lahirnya"* → Banner Alert Crimson `< P2` di bawah meluncur naik dan mengunci terang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: NICE Guideline NG75 (2017, Recommendations 1.2) — Faltering growth: recognition and management` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Zoom halus `scale 1.00→1.025`. **Transisi keluar (`2:01.2–2:02.0`):** banner `< P2` membelah panggung secara vertikal ke atas-bawah seperti tirai membuka panggung **Dark Navy** `s05`.
- **Cue Musik & SFX:** `sfx_curve_draw` pada 3 anak tangga; *music swell* + shift harmoni lembut masuk Act 3 (`s05`).

---

### Scene `s05` — Pelurusan Ilmiah: 2 Kelompok Kerzner (2015) vs Ringkasan 8 Poin Pergeline (2025)
- **Timing & Act:** `2:02–2:30` (`28s`) · Act 3: Dua Kelompok Red Flags Klinis (Kerzner vs Pergeline)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Glow halus **Kidomido Red** `#FF5757` (`opacity 0.14`) di kiri + **Teal** `#12977A` (`opacity 0.16`) di kanan + blueprint grid `#1A2744`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2 GRUP` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 95`): slab pill miring `-2deg` `#FF5757` teks `#FFFFFF`: **`JANGAN BERHENTI DI "8 RED FLAGS" DATAR!`**
  - Kiri (`x: 130–860, y: 255–885`): Kartu perbandingan `#1A2744` (`rx: 22px`, border keliling `1.8px` `#5B6B8F`) — **`Ringkasan Tabel 1 Pergeline (2025)`**: daftar 8 item padat redup, dengan **3 slot kosong bergaris putus-putus Coral `#FF5757`** yang berdenyut tegas:
    - `✗ Terlewat #1:` **Muntah berulang & diare**
    - `✗ Terlewat #2:` **Gejala kardiorespirasi kronis**
    - `✗ Terlewat #3:` **Berhenti makan mendadak pasca-pemicu**
  - Tengah (`x: 895–1025`): panah morfik Star Yellow **`→`** berlabel `"Lengkapi!"`.
  - Kanan (`x: 1055–1790, y: 255–885`): Kartu arsitektur utuh `#1A2744` (`rx: 22px`, border keliling `2px` `#12977A`) — **`Kerangka Asli Kerzner et al. (2015)`** terbagi tegas menjadi dua blok:
    - Blok Atas (`#FDECEC` teks `#B82B2B`): **`KELOMPOK A · 7 ORGANIK / MEDIS`**
    - Blok Bawah (`#FFE4E0` teks `#E5483F`): **`KELOMPOK B · 5 PERILAKU & INTERAKSI`**
    - Pita Penghubung Bawah (`#FCBF10` teks `#1A2744`): `Diverifikasi konsisten: Jung 2016 · Yang 2017 · Lee 2024`
- **Visual Hero:** `pergeline-vs-kerzner-split.svg` — 3 potongan yang hilang di sisi kiri menyala terang dan "terbang masuk" melengkapi kerangka 2 kelompok Kerzner di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ringkasan delapan red flags milik Pergeline tahun dua ribu dua puluh lima"* → Kartu kiri muncul.
  - Saat VO: *"muntah dan diare, gejala kardiorespirasi kronis, serta berhenti makan mendadak pasca pemicu"* → Ketiga slot putus-putus Coral pop-in satu per satu dengan penekanan kinetik.
  - Saat VO: *"Kerangka asli Kerzner tahun dua ribu lima belas membaginya lebih tajam menjadi dua kelompok: Organik Medis dan Perilaku"* → Panel kanan menyala penuh dengan dua blok Organik Medis & Perilaku.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics 2015 (PMID 25560449) · Pergeline et al., Children 2025 (PMC11941252, Table 1) · Lee 2024 · Yang 2017` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus menuju kanan `translateX 0→-20px`. **Transisi keluar (`2:29.2–2:30.0`):** blok atas **`KELOMPOK A · 7 ORGANIK / MEDIS`** membesar memenuhi seluruh layar menjadi kanvas terang Off-white `s06`.
- **Cue Musik & SFX:** `sfx_split_panel` saat kedua panel terbuka; 3 ketukan lembut untuk 3 tanda yang terlewat; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Kelompok A: 7 Tanda Bahaya Organik/Medis Kerzner (2015) + Sistemik
- **Timing & Act:** `2:30–2:58` (`28s`) · Act 3: Bedah Kelompok A (Organik/Medis)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pola dot-grid halus `#FDECEC` (`opacity 0.7`) + halo sudut kanan-atas `#FFE4E0` (`opacity 0.45`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ORGANIK` (`Fredoka 700`, `240px`, `#D93B3B`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` Alert Crimson `#D93B3B` teks `#FFFFFF`: **`KELOMPOK A · 7 RED FLAGS ORGANIK / MEDIS (KERZNER, 2015)`**.
  - Tengah (`y: 215–770`): `organic-redflags-7grid.svg` — 7 kartu modular putih (`rx: 20px`, border keliling `1.8px` `#D93B3B`, nol left-border stripe) tersusun rapi **4 kartu baris atas + 3 kartu baris bawah terpusat**, masing-masing dilengkapi nomor `tabular-nums` dan ikon Lucide 2px dalam chip `#FDECEC`:
    1. **`01 · Disfagia`** — Sulit menelan / makanan sering tersangkut.
    2. **`02 · Tanda Aspirasi`** — Batuk/tersedak berulang, infeksi paru berulang.
    3. **`03 · Nyeri Saat Makan`** — Menangis kesakitan / melengkungkan punggung.
    4. **`04 · Muntah & Diare *`** *(chip penanda `#FCBF10`)* — Muntah berulang/proyektil & diare kronis.
    5. **`05 · Keterlambatan Perkembangan`** — Tonus otot, motorik, bicara, atau global.
    6. **`06 · Kardiorespirasi Kronis *`** *(chip penanda `#FCBF10`)* — *Stridor* menetap, mengi, sesak saat makan.
    7. **`07 · Gagal Tumbuh (FTT)`** — *Weight faltering* / potong garis kurva.
  - Bawah (`y: 805–920`): Kartu pendamping utuh `#FFFFFF` (border keliling `1.8px` `#5B6B8F`, `rx: 18px`) berlabel pill `#E8EBF2`: **`+ Indikator Sistemik Tambahan (Lee 2024; Yang 2017)`** → `Eksim/atopi berat · BAB berdarah · Demam berulang · Anak sangat lemas & pucat`.
- **Visual Hero:** 7 kartu klinis geometris berurutan dengan 2 bintang penanda Star Yellow (`04` & `06`) yang mengingatkan butir terlewat di ringkasan 8 poin.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"disfagia... aspirasi... nyeri jelas... muntah berulang dan diare kronis... keterlambatan perkembangan... gejala kardiorespirasi kronis... gagal tumbuh"* → Kartu `01` s.d. `07` pop-in satu per satu tepat sinkron dengan lafal setiap butir.
  - Saat VO: *"eksim berat, buang air besar berdarah, demam berulang, atau anak sangat lemas dan pucat"* → Kartu strip sistemik bawah meluncur halus dan 4 chip-nya menyala berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., 2015; Yang, 2017 (PMC5752637); Lee et al., 2024 (PMC11698276) · (*) tak tertulis di Table 1 Pergeline 2025` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift lambat `scale 1.00→1.02`. **Transisi keluar (`2:57.2–2:58.0`):** Kartu `07 · Gagal Tumbuh (FTT)` bergerak turun menjadi jembatan penghubung dan membalik latar menjadi **Color-block Slate** `s07`.
- **Cue Musik & SFX:** 7× `sfx_card_pop_soft` ringan sinkron tiap kartu; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Kelompok B: 5 Tanda Bahaya Perilaku Kerzner (2015) & Data Jung (2016)
- **Timing & Act:** `2:58–3:26` (`28s`) · Act 3: Bedah Kelompok B (Perilaku & Interaksi)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Slate** `#45557A`.
  - Lapis 2: Radial glow hangat **Kidomido Red** `#FF5757` (`opacity 0.16`) di kanan-bawah + grid tipis `#5B6B8F`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `65,5%` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` Kidomido Red `#FF5757` teks `#FFFFFF`: **`KELOMPOK B · 5 RED FLAGS PERILAKU & INTERAKSI (KERZNER, 2015)`**.
  - Kiri–Tengah (`x: 120–1220, y: 225–910`): `behavioral-redflags-5cards.svg` — 5 kartu horizontal ringkas bertumpuk rapi (`1080×118px`, `#FFFFFF`, `rx: 18px`, border keliling `1.8px` `#FFE4E0`, nol left-border stripe):
    1. **`01 · Fiksasi Makanan Ekstrem`** (*Food fixation*) — Kaku pada segelintir jenis/tekstur, membuang kelompok gizi.
    2. **`02 · Praktik Makan Memaksa / Berbahaya`** (*Noxious / forceful feeding*) — Suap paksa, menahan kepala/tangan, mengancam.
    3. **`03 · Berhenti Makan Mendadak Pasca-Pemicu *`** *(chip `#FCBF10`)* — Setelah tersedak hebat, muntah berat, rawat inap.
    4. **`04 · Refleks Muntah Antisipatif`** (*Anticipatory gagging*) — Mual/muntah sebelum makanan menyentuh mulut.
    5. **`05 · Gagal Tumbuh (FTT)`** *(chip `#1A2744` teks `#FCBF10`)* — Titik temu Organik & Perilaku.
  - Kanan (`x: 1265–1800, y: 225–910`): Kartu instrumen data `#0F1A30` (`535×685px`, `rx: 24px`, border keliling `2px` `#FCBF10`):
    - Diagram donat presisi animasi: **`65,5%`** (`Fredoka 700 tabular-nums`, `104px`, `#FCBF10`).
    - Sub-angka: **`55 dari 84 anak`** dengan kondisi medis di klinik makan multidisiplin **sekaligus mengalami ≥ 1 gangguan perilaku makan**.
    - Pill bawah Teal `#12977A`: `Organik & Perilaku Saling Memicu`.
- **Visual Hero:** 5 kartu perilaku + donat data `65,5%` Jung et al. (2016) yang mengisi lengkungnya halus seiring VO.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"fiksasi makanan ekstrem... memaksa atau berbahaya... berhenti makan mendadak pasca trauma... refleks muntah antisipatif... gagal tumbuh di persimpangan keduanya"* → Kartu `01`–`05` muncul berurutan dengan sorotan khusus pada `03` (bintang penanda terlewat di ringkasan 8 poin) dan `05` (titik temu).
  - Saat VO: *"Studi Jung tahun dua ribu enam belas mencatat enam puluh lima koma lima persen..."* → Cincin donat di panel kanan menyapu dari `0%` ke `65,5%` dengan counter `tabular-nums`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., 2015; Jung et al., Ann Rehabil Med 2016 (PMC5012981; n = 84); Lee et al., 2024` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan menuju donat data. **Transisi keluar (`3:25.2–3:26.0`):** donat `65,5%` melurus menjadi garis bingkai papan interaktif **`Red Flag Checker`** membuka panggung Off-white `s08`.
- **Cue Musik & SFX:** 5× `sfx_card_pop_soft`; nada halus naik saat donat `65,5%` mengisi; *music swell* `+2 dB` masuk Act 4 (`s08`).

---

### Scene `s08` — Skrining Tenang di Rumah: Red Flag Checker
- **Timing & Act:** `3:26–3:49` (`23s`) · Act 4: Skrining Objektif & Kompas Urgensi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.55`) di kiri + **Star Yellow Tint** `#FFF2C7` (`opacity 0.45`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SKRINING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 95`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`RED FLAG CHECKER · AMATI TENANG, BUKAN MENEBAK`**.
  - Tengah-atas (`y: 235–420`): `redflag-checker-ui-mock.svg` — representasi antarmuka 2 tab (`Tab A · Organik/Medis` & `Tab B · Perilaku`) di dalam kartu putih rapi (`1120×175px`, `rx: 22px`, border keliling `1.8px` `#5B6B8F`).
  - Tengah-bawah (`y: 470–915`): Dua kartu jalur hasil berdampingan (`790×420px`, `rx: 24px`, nol left-border stripe):
    - **Kiri (border `2px` `#12977A`, fill `#FFFFFF`, chip `#D5F1E8` `CheckCircle2`):** **`0 TANDA TERCENTANG`** → *"Tarik napas lega! Aman optimasi di rumah:"* 3 chip mini `Feeding Rules` · `sDOR` · `Food Journal 7–14 Hari` + aksen `illo-journal.svg` kecil.
    - **Kanan (border `2px` `#FCBF10`, fill `#FFFFFF`, chip `#FFF2C7` `Compass`):** **`≥ 1 TANDA TERCENTANG`** → *"Bukan kegagalan — melainkan keberhasilan menangkap sinyal dini!"* + aksen `illo-heart.svg` kecil → panah `"Lanjut ke Kompas Urgensi"`.
- **Visual Hero:** Dua kartu cabang tenang yang menggeser rasa bersalah menjadi kejelasan langkah.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ubah cemas menjadi pengamatan objektif lewat Red Flag Checker"* → Antarmuka 2-tab di atas muncul bersih.
  - Saat VO: *"nol tanda tercentang, tarik napas lega... feeding rules, sDOR, dan Food Journal"* → Kartu kiri Teal menyala dengan 3 chip metode rumah.
  - Saat VO: *"minimal satu tanda tercentang, jangan berkecil hati... keberhasilan Bunda dan Ayah menangkap sinyal dini"* → Kartu kanan Star Yellow menyala hangat bersama `illo-heart.svg`.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia sebagai komponen interaktif Red Flag Checker (2 kelompok Kerzner 2015) tepat di bawah video ini` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang mendekat ke kartu kanan. **Transisi keluar (`3:48.2–3:49.0`):** panah `"Kompas Urgensi"` di kartu kanan membelah layar secara diagonal membuka panggung **Alert Crimson Deep** `s09`.
- **Cue Musik & SFX:** `sfx_check_chime` pada Kartu Kiri; perkusi musik berhenti lembut masuk `s09`.

---

### Scene `s09` — Kompas 2 Tingkat Urgensi: Kapan ke IGD vs Jadwalkan ke Sp.A (Blok Alert Crimson)
- **Timing & Act:** `3:49–4:19` (`30s`) · Act 4: Keselamatan Klinis & Triase 2 Tingkat
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris tipis `#D93B3B` (`opacity 0.35`) + dua papan triase putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TRIASE` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 85`): pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `ShieldAlert`: **`KAPAN HARUS KE DOKTER? · DUA TINGKAT URGENSI`**.
  - Tengah (`y: 215–915`): `urgency-two-tier-triage.svg` — 2 papan triase simetris (`800×680px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2.2px` `#FDECEC`, nol left-border stripe):
    - **Papan Kiri — TINGKAT 1 (badge `#D93B3B` teks `#FFFFFF` + ikon `Ambulance`):** **`SEGERA KE IGD / LAYANAN DARURAT`**
      - 5 butir dengan titik crimson rapi:
        1. **Sesak napas** atau kesulitan bernapas
        2. **Tersedak akut** atau tampak membiru
        3. **Muntah menyemprot berulang** + tanda dehidrasi (lemas, jarang pipis, tanpa air mata)
        4. **BAB berdarah** dalam jumlah banyak
        5. **Demam tinggi** disertai anak sangat lemas / tidak responsif
    - **Papan Kanan — TINGKAT 2 (badge `#1A2744` teks `#FCBF10` + ikon `Stethoscope`):** **`JADWALKAN SEGERA KE Sp.A`**
      - 3 butir jelas dengan chip nomor:
        1. **≥ 1 Red Flag Pertumbuhan** (KMS datar berulang, *weight increment* `< P5`, potong Z-score / ruang persentil)
        2. **≥ 1 Red Flag Organik atau Perilaku** (Kerzner, 2015)
        3. **Penolakan makan belum membaik setelah 2 minggu** penerapan *feeding rules* konsisten di rumah
- **Visual Hero:** Dua papan putih sangat kontras dan bersih sehingga orang tua dapat memindai pembeda IGD vs Sp.A dalam 3 detik.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Segera ke IGD bila si kecil sesak napas, tersedak akut atau membiru, muntah menyemprot berulang dengan tanda dehidrasi, buang air besar berdarah banyak, atau demam tinggi disertai sangat lemas"* → Papan Kiri menyala penuh dan 5 butir muncul berurutan sinkron.
  - Saat VO: *"Jadwalkan segera ke Dokter Spesialis Anak bila ada minimal satu red flag pertumbuhan, organik, atau perilaku, atau penolakan makan belum membaik setelah dua minggu..."* → Papan Kanan menyala dan 3 butir terkunci rapi.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan klinis: Permenkes RI No. 2/2020; NICE NG75 (2017); Kerzner et al. (2015); Goday et al. (2019)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera sangat stabil (`scale 1.00→1.015`). **Transisi keluar (`4:18.2–4:19.0`):** kedua papan triase berputar **3D flip** (`rotateY 0→180deg`) membuka panggung penutup **Dark Navy** `s10`.
- **Cue Musik & SFX:** *Steady low strings pad*; `sfx_triage_pulse` halus di awal; *warm D-Major swell* masuk `s10`.

---

### Scene `s10` — Ringkasan & Jembatan ke Lesson 5.2 (Dental Home)
- **Timing & Act:** `4:19–4:40` (`21s`) · Act 4: Penutup & Jembatan Lesson 5.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual warm glow lembut **Teal** `#12977A` (`opacity 0.22`) + **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `05.2` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 160–460`): Kompas Teal + 2 chip ringkas terkunci: **`Kompas Kurva (PMK 2/2020 & NICE NG75)`** + **`2 Kelompok Red Flags (Kerzner 2015)`**.
  - Tengah-bawah (`y: 525–860`): Dua kartu langkah berikut berdampingan (`760×295px`, `rx: 24px`, nol left-border stripe):
    - Kiri (`#0E7C64`, teks putih, ikon `ClipboardCheck`): **`Isi Red Flag Checker & Kuis Lesson 5.1`** (`5 soal cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`, `dental-bridge-preview.svg`): **`Lanjut Lesson 5.2 →`** — *Evaluasi Gigi & Rongga Mulut (Dental Home ≤ 12 Bulan)*.
- **Visual Hero:** Kompas berputar halus menjadi cincin lengkung gigi geometris di kartu pratinjau Lesson `5.2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kompas pertumbuhan dan dua kelompok red flags yang utuh"* → Kedua chip ringkas terkunci menyala.
  - Saat VO: *"Kerjakan Red Flag Checker dan kuis di bawah"* → Kartu Kiri menyala.
  - Saat VO: *"Lesson lima titik dua... kesehatan gigi dan Dental Home"* → Kartu Kanan `Lesson 5.2` bersinar hangat bersama ikon lengkung gigi geometris.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 5.2)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:40`.
- **Cue Musik & SFX:** `sfx_compass_lock` penutup; *warm D-Major chord resolve* meluruh bersih di `4:40`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| ***Weight faltering*** adalah alarm dini (bukan diagnosis tunggal) yang bisa muncul **sebelum `BB/U < −2 SD` (garis merah)** | Ya | `kemenkes-2020-pmk2-antropometri` (`pedoman`), `fkuns-kolegium-modul-gagal-tumbuh` (`edukasi_klinis`) | Meluruskan mitos aman menunggu sampai jatuh ke pita merah KMS |
| **3 pola bahaya arah grafik BB/U Buku KIA/KMS:** memotong garis Z-score ke bawah, naik/turun tajam, atau terus mendatar (status "T") | Ya | `kemenkes-2020-pmk2-antropometri` hal. 66 (`pedoman`) | Khusus format Z-score KMS/Buku KIA Indonesia |
| **Tabel *weight increment* Permenkes RI No. 2/2020 (Pasal 6 ayat 4, Tabel 17–19)** berlaku **khusus usia 0–24 bulan** & identik hingga satuan gram dengan **P5 WHO Growth Velocity (terbit resmi 12 Nov 2009 — BUKAN 2006!)** | Ya | `kemenkes-2020-pmk2-antropometri` (`pedoman`), `who-2009-growth-velocity` (`pedoman`, `n = 882` MGRS), `who-2009-weight-velocity-tables` (`pedoman`) | **WAJIB** tidak memakai *Sari Pediatri 2123* atau Modul FK UNS sebagai sumber primer P5 dan tidak menulis "WHO 2006" |
| Contoh P5 3-bulanan (Tabel 17): `0–3 bln` = **2.083 g (L) / 1.784 g (P)**; `6–9 bln` = **436 g (L) / 400 g (P)**; `12–15 bln` = **88 g (L) / 102 g (P)** | Ya | `kemenkes-2020-pmk2-antropometri` Tabel 17 (`pedoman`), `who-2009-weight-velocity-tables` (`pedoman`) | Di VO disampaikan contoh laki-laki agar ringkas; di layar tampil lengkap laki-laki & perempuan |
| **NICE Guideline NG75 (2017):** turun **≥ 1 ruang persentil** (BBL `< P9`), **≥ 2 ruang** (BBL `P9–P91`), **≥ 3 ruang** (BBL `> P91`), atau **BB saat ini `< P2`** | Ya | `nice-2017-ng75-faltering-growth` Rec 1.2 (`pedoman`) | Menunjukkan mengapa bayi lahir kecil (`< P9`) tidak boleh menunggu turun 2 garis |
| **Kerzner et al. (2015)** membagi Red Flags menjadi **2 kelompok**: **Organik/Medis (7 tanda inti)** + **Perilaku (5 tanda, termasuk FTT)**; ringkasan 8 poin **Pergeline et al. (2025, `PMC11941252` Table 1)** melewatkan 3 tanda krusial Kerzner (*muntah & diare*, *gejala kardiorespirasi kronis*, *berhenti makan mendadak pasca-pemicu*) | Ya | `kerzner-2015-feeding-difficulties` (`edukasi_klinis`), `pergeline-2025-pfd-review` (`edukasi_klinis`), `lee-2024-smj-feeding-problems` (`edukasi_klinis`), `yang-2017-feeding-difficulties` (`edukasi_klinis`), `jung-2016-multidisciplinary-feeding` (`observasional`) | Rekonsiliasi eksplisit Prioritas 4.3 — **dilarang** melabeli "8 Red Flags menurut Kerzner 2015" |
| Studi **Jung et al. (2016, `PMC5012981`)**: **65,5% (55 dari 84 anak)** dengan kondisi medis di klinik makan multidisiplin sekaligus mengalami ≥ 1 gangguan perilaku makan | Ya | `jung-2016-multidisciplinary-feeding` (`observasional`, `n = 84`) | Menegaskan organik dan perilaku sering berkelindan |
| Pembagian **2 Tingkat Urgensi** (IGD segera vs Jadwalkan ke Sp.A, termasuk batas tak membaik setelah **2 minggu** *feeding rules* konsisten) | Ya | `kemenkes-2020-pmk2-antropometri`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus` (`pedoman`/`edukasi_klinis`) | Anti-panik namun tegas-protektif |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menulis atau mengucapkan *"WHO Growth Velocity 2006"* — tahun terbit resmi WHO adalah **2009** (`12 November 2009`).
2. **DILARANG** menjadikan *Sari Pediatri 2123* atau *Modul Gagal Tumbuh FK UNS* sebagai pedoman primer *weight increment* `< P5`.
3. **DILARANG** melabeli secara datar *"8 Red Flags menurut Kerzner (2015)"* — selalu pisahkan **2 kelompok Kerzner (2015)** dan jelaskan 3 butir yang terlewat di ringkasan 8 poin **Pergeline (2025)**.
4. **DILARANG** menyederhanakan kriteria penurunan persentil menjadi "selalu 2 garis untuk semua bayi" tanpa nuansa berat lahir **NICE NG75 (2017)** (`≥ 1` ruang bila BBL `< P9`).
5. **DILARANG** menggunakan nada menakut-nakuti atau efek sirene/horor pada adegan Red Flags & IGD.
6. **DILARANG** menyebut merek komersial (timbangan, aplikasi, susu tinggi kalori, suplemen, atau klinik).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-5-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Alert Crimson lembut `#D93B3B` (`opacity 0.18`) di kanan-atas, plus teks hantu `P5` (`Fredoka 700`, `360px`, `opacity 0.06`).
- **Zona Kiri (`x: 110–1010`):**
  - Pill atas: `MODUL 5 · LESSON 5.1` (Teal `#12977A`, teks putih).
  - Judul utama (`Fredoka 700`, `92px`, 3 baris):
    - Baris 1: **`RED FLAGS`** (`#FCBF10`)
    - Baris 2: **`PERTUMBUHAN`** (`#FFFFFF`)
    - Baris 3: **`& KLINIS ANAK`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FDECEC` fill, `#B82B2B` teks): `Kurva KMS / P5 WHO 2009 · 2 Grup Kerzner · IGD vs Sp.A`.
- **Zona Kanan (`x: 1050–1810`):** Kartu grafik 3-kurva mini (`Tumbuh Baik` Teal vs `Mendatar` Star Yellow vs `Turun Z-Score` Crimson) dipadukan ikon kompas Teal besar yang jernih.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp>` untuk `content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Tanda Bahaya Pertumbuhan (Weight Faltering)` | `<Timestamp t="0:26" label="Alarm Dini Weight Faltering & 3 Pola Grafik Buku KIA" />` | Sebelum penjelasan Kacamata A (Permenkes No. 2/2020) |
| `### Kacamata A: Buku KIA / KMS Indonesia` (Tabel P5) | `<Timestamp t="0:54" label="Tabel Weight Increment PMK 2/2020 = P5 WHO (2009)" />` | Sebelum tabel contoh 0–3, 6–9, 12–15 bulan |
| `### Kacamata B: Kurva Persentil Internasional (NICE NG75)` | `<Timestamp t="1:32" label="Kalibrasi Ruang Persentil NICE NG75 Berdasarkan Berat Lahir" />` | Sebelum rincian `≥ 1 / ≥ 2 / ≥ 3 ruang` & `< P2` |
| `## 2. Tanda Bahaya Klinis Kesulitan Makan: 2 Kelompok Kerzner (2015)` | `<Timestamp t="2:02" label="Kenapa Jangan Berhenti di 8 Poin Pergeline (2025)?" />` | Sebelum pelurusan 3 tanda krusial Kerzner yang terlewat |
| `### Kelompok A: 7 Tanda Bahaya Organik / Medis` | `<Timestamp t="2:30" label="7 Red Flags Organik/Medis + Tanda Sistemik Tambahan" />` | Sebelum daftar bernomor Kelompok A |
| `### Kelompok B: 5 Tanda Bahaya Perilaku & Interaksi` | `<Timestamp t="2:58" label="5 Red Flags Perilaku & Fakta 65,5% Jung (2016)" />` | Sebelum daftar bernomor Kelompok B & diagram 2 kelompok |
| `## 3. Skrining Tenang di Rumah: Red Flag Checker` | `<Timestamp t="3:26" label="Cara Memakai Red Flag Checker dengan Tenang" />` | Sebelum komponen `<RedFlagChecker />` |
| `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:49" label="Kompas 2 Tingkat Urgensi: Segera ke IGD vs Jadwalkan Sp.A" />` | Tepat di atas callout urgensi medis |
