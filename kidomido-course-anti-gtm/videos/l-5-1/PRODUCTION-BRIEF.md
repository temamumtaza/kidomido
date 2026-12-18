# Production Brief: Lesson 5.1 · Red Flags Pertumbuhan & Klinis (`l-5-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video pembuka Modul 5, Lesson `5.1` Kursus Anti-GTM Kidomido. Seluruh angka ambang pertumbuhan (**Permenkes RI No. 2 Tahun 2020** = **P5 WHO Growth Velocity 2009**; **NICE Guideline NG75 2017**), dua kelompok *Red Flags* **Kerzner et al. (2015)**, data klinis **Jung et al. (2016)**, serta pembagian dua tingkat urgensi (IGD vs Sp.A) telah disinkronkan 100% dengan [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) dan [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `5.1` · `videos/l-5-1/` (HTML: `/videos/l-5-1/index.html`, MP4: `/videos/l-5-1.mp4`, Poster: `/videos/l-5-1.jpg`, Captions: `/videos/l-5-1.vtt`) |
| **Judul & Subjudul** | **Red Flags Pertumbuhan & Klinis** (*Cara membaca kurva WHO/KMS dan mengenali tanda bahaya klinis*) |
| **Sumber MDX & Evidence** | [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) · [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`) · 10 sumber primer & pendukung terverifikasi (`kemenkes-2020-pmk2-antropometri`, `who-2009-growth-velocity`, `who-2009-weight-velocity-tables`, `nice-2017-ng75-faltering-growth`, `fkuns-kolegium-modul-gagal-tumbuh`, `kerzner-2015-feeding-difficulties`, `pergeline-2025-pfd-review`, `lee-2024-smj-feeding-problems`, `jung-2016-multidisciplinary-feeding`, `yang-2017-feeding-difficulties`) |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO mengalir tenang dan hangat layaknya dokter/edukator parenting berbicara langsung di depan papan grafis interaktif (bebas dikte pasal Permenkes, deret gramasi kaku, cabang persentil gaya undang-undang, maupun daftar istilah medis beruntun), sementara layar menyajikan sumber & tahun lengkap, tabel *weight increment* P5 WHO (2009) 5 rentang, tangga persentil lengkap NICE NG75 (2017), dua kelompok penuh Kerzner (2015) + `65,5%` Jung (2016), dan triase IGD vs Sp.A secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) sehingga tetap **bold kinetik, lega, anti-slide PowerPoint, dan anti-website** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Target Durasi & Frame** | **4:07** (`247 detik`, `7.410 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **556 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt)), ritme efektif tenang-protektif **~135,1 WPM** (bicara aktif ~`138 WPM` + jeda napas antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `5.2` |
| **Arc Emosi** | Meredakan kebingungan dua kutub ("panik 2 hari vs menunda 2 bulan") → Jernih membaca tanda awal sebelum garis merah & 3 pola garis Buku KIA → Lega melihat pola kenaikan berat badan memang melandai alami sesuai usia (P5 WHO 2009) → Paham penyesuaian berat lahir di kurva persentil (NICE NG75) → Terarah mengenali peta 2 kelompok *Red Flags* Kerzner (2015) → Tegas-protektif namun anti-panik saat membedah 7 tanda Organik + 5 tanda Perilaku → Tenang & mantap lewat *Red Flag Checker* & dua tingkat urgensi (IGD vs Sp.A) → Siap lanjut ke *Dental Home* (`5.2`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka gram (`2.083 g`, `940 g`, `436 g`, `88 g`, `10 g`), ruang persentil (`≥1`, `≥2`, `≥3`, `< P2`), `65,5%`, & slab pill miring `-2deg/-3deg` · **Poppins** (`400`–`600`) untuk daftar klinis, label grafik, & sitasi mikro (`24–28px`) |

### Palet Dominan: Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Pola Tumbuh Baik, Panduan & Lanjut di Rumah** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Kelompok Perilaku & Sorotan Utama** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Tanda Awal Garis Mendatar & Data Angka** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Kerangka Ilmiah, Kerzner & Behavioral** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Red Flag Kritis, IGD & Rujuk Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Instrumen** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh visual timbangan, kurva Buku KIA, tanda klinis organik & perilaku, hingga triase IGD/Sp.A wajib menggunakan **objek flat-vector geometris murni, instrumen grafik presisi, dan ikon Lucide 2px dalam chip tint-100** dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: identitas Kidomido pojok kanan-atas (`s01`, `s10`) & thumbnail poster.
  - `illo-journal.svg`: simbol *Food Journal* & catatan objektif saat lanjut di rumah (`s08`).
  - `illo-heart.svg`: simbol ketenangan tanpa menyalahkan diri (`s08`).
  - `illo-sprout.svg`: motif pertumbuhan sehat pada pembuka & penutup (`s01`, `s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `compass-balance-scale.svg`: neraca dua kutub yang awalnya miring tak seimbang (kiri: jam 2 hari berdenyut Coral `"Panik dini"`; kanan: kalender 2 bulan datar Slate `"Tunda cek"`) lalu terkunci tegak menjadi **penunjuk arah Teal** di tengah (`s01`).
  2. `kms-three-trend-curves.svg`: tiga panel grafik BB/U Buku KIA berdampingan: Panel 1 pita Teal mengikuti Z-score (`Tumbuh baik`), Panel 2 garis Star Yellow mendatar (`Tanda awal · Weight faltering sebelum −2 SD`), Panel 3 garis Alert Crimson turun memotong Z-score (`Red Flag`) dengan garis putus-putus `−2 SD (garis merah)` di bagian bawah untuk menunjukkan tanda awal muncul jauh di atas garis merah (`s02`).
  3. `weight-increment-p5-bars.svg`: grafik batang bertangga + tabel ringkas interaktif *weight increment* 3-bulanan usia `0–24 bulan` (`Tabel 17–19 PMK 2/2020 = P5 WHO 2009`) menampilkan 5 rentang penuh Laki-Laki & Perempuan (`0–3 bln: 2.083 g / 1.784 g`, `3–6 bln: 940 g / 913 g`, `6–9 bln: 436 g / 400 g`, `12–15 bln: 88 g / 102 g`, `21–24 bln: 10 g / 8 g`) dengan 3 kolom sorotan utama + strip 2 rentang pelengkap dan lencana tenang `"Melambat alami sesuai usia · P5 WHO (2009)"` (`s03`).
  4. `nice-ng75-centile-ladder.svg`: tangga persentil vertikal (`P2`, `P9`, `P25`, `P50`, `P75`, `P91`, `P98`) dengan 3 jalur panah turun terkalibrasi berdasarkan berat lahir (`BBL < P9 → ≥ 1 ruang`, `P9–P91 → ≥ 2 ruang`, `> P91 → ≥ 3 ruang`) plus pita horizontal Alert Crimson paling bawah **`BB saat ini < P2 (semua BBL)`** (`s04`).
  5. `kerzner-two-groups-map.svg`: peta pembuka dua kelompok *Red Flags* Kerzner et al. (2015) di panggung gelap: kartu jembatan kiri `"Amati saat makan & luar jam makan"` mengalir ke dua blok arsitektur utuh di kanan (`Kelompok A: 7 organik/medis` + `Kelompok B: 5 perilaku & interaksi`) yang dipertemukan oleh pita bawah **`Gagal tumbuh (Weight Faltering / FTT)`** (`s05`).
  6. `organic-redflags-7grid.svg`: matriks 7 kartu instrumen medis geometris (tanpa wajah manusia: saluran tenggorokan skematis untuk disfagia, tetes-paru untuk aspirasi, kilat nyeri pada mangkuk untuk nyeri makan, panah siklik untuk muntah/diare, anak tangga tonggak untuk keterlambatan, gelombang napas untuk *stridor*/kardiorespirasi, kurva turun untuk gagal tumbuh) + strip bawah indikator sistemik tambahan (`s06`).
  7. `behavioral-redflags-5cards.svg`: 5 kartu instrumen perilaku (kotak filter tunggal untuk *food fixation*, simbol paksaan dicoret untuk *noxious feeding*, garis waktu patah tajam untuk *abrupt cessation*, gelombang refleks sebelum sendok menyentuh mangkuk untuk *anticipatory gagging*, jembatan persimpangan *FTT*) + donat data **`65,5% (55/84 anak)` · Jung et al. (2016)** (`s07`).
  8. `redflag-checker-ui-mock.svg`: antarmuka minimalis komponen `RedFlagChecker` dalam bentuk kartu datar dua-tab (`Organik/Medis` & `Perilaku`) bercabang ke dua kartu hasil: **`0 tanda tercentang → Lanjut pola makan di rumah`** (Teal) vs **`≥ 1 tanda tercentang → Tangkap sinyal lebih awal & rujuk`** (Star Yellow/Crimson) (`s08`).
  9. `urgency-two-tier-triage.svg`: papan triase klinis dua tingkat di panggung Alert Crimson: Tingkat 1 (Darurat Tinggi, ikon palang darurat **`Segera ke IGD`** dengan 5 indikator akut) vs Tingkat 2 (Evaluasi Terjadwal, ikon stetoskop **`Jadwalkan ke Sp.A`** dengan 3 indikator kunci) (`s09`).
  10. `dental-bridge-preview.svg`: siluet lengkung gigi geometris bersih dalam cincin Teal + kartu pratinjau `Lesson 5.2 · Evaluasi gigi & Dental Home` (`s10`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100 `52×52px`): `Compass`, `TrendingDown`, `Activity`, `Ruler`, `AlertTriangle`, `ShieldAlert`, `Stethoscope`, `HeartPulse`, `ClipboardCheck`, `Ambulance`, `CalendarClock`, `CheckCircle2`, `ArrowRight`, `Sparkles`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| *weight faltering* | **WEIT FOL-te-ring** | Jelas & lembut saat memperkenalkan tanda awal (`s02`) |
| *Buku KIA* | **bu-ku ka-i-a** | Lancar natural Indonesia (`s02`) |
| *Kemenkes* | **ke-MEN-kes** | Kementerian Kesehatan RI (`s03`) |
| *red flag / red flags* | **red fleg / red flegs** | Natural & tenang, tidak dramatis (`s09`, `s10`) |
| *Red Flag Checker* | **red fleg CE-ker** | Nama komponen interaktif kursus (`s08`, `s10`) |
| *feeding rules / sDOR* | **FI-ding ruls** / **es-dor** | Konsisten dengan Modul 4 (`s08`, `s09`) |
| *Food Journal* | **fud JUR-nal** | Konsisten dengan Lesson `4.3` (`s08`) |
| *IGD* | **i-ge-de** | Instalasi Gawat Darurat (`s09`) |
| *Dental Home* | **DEN-tal HOUM** | Jembatan menuju Lesson `5.2` (`s10`) |
| *Permenkes RI No. 2/2020, Z-score, P5 WHO Growth Velocity (2009), NICE NG75 (2017), Kerzner (2015), Disfagia, Aspirasi, Stridor, Anticipatory Gagging, Jung et al. (2016) 65,5%* *(on-screen)* | Tidak dideklamasikan kaku di VO; tampil lengkap dan presisi di grafik/diagram layar | Menjaga VO terasa natural, hangat, dan ramah telinga orang tua |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Dokter anak / edukator parenting yang sangat tenang, hangat, dan komunikatif, berbicara seperti presenter andal yang memandu Bunda dan Ayah memahami papan grafis interaktif di ruang konsultasi yang nyaman (bukan membacakan pasal peraturan, tabel angka gramasi, atau daftar istilah jurnal).
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** Bicara aktif **~138 WPM** (efektif **~135,1 WPM** termasuk jeda antar-scene), santai dan terukur; sedikit melambat (~126 WPM) saat menjelaskan pola melandai alami (`s03`), merangkum dua kelompok tanda bahaya (`s06`–`s07`), dan membacakan 5 kondisi darurat IGD di `s09` agar mudah diserap tanpa panik.
- **Dinamika Emosi:**
  - `s01`: Empatik & merangkul (*"kita belajar membaca tandanya dengan tenang tanpa menakut-nakuti"*).
  - `s02–s04`: Mengalir jernih layaknya presenter menunjuk layar (*"Detail batas minimum per rentang usianya bisa Bunda dan Ayah lihat langsung di grafik layar dan tabel bacaan"*, *"Rincian potong ruang persentilnya bisa dilihat di tangga grafik ini"*).
  - `s05–s07`: Tenang, terstruktur, protektif namun tetap bersahabat saat memaparkan tanda fisik dan perilaku; antusias-informatif ringan pada temuan *>60%* overlap.
  - `s08`: Melegakan dan memberdayakan (*"itu justru membantu kita menangkap sinyal lebih awal"*).
  - `s09`: Serius, sangat jernih, tegas-protektif namun tetap menenangkan (anti-panik).
  - `s10`: Hangat dan mengarahkan mulus ke Lesson `5.2`.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-5-1/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-5-1/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT):** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang sangat natural, hangat, tenang, dan terpercaya seperti dokter anak atau edukator parenting yang sedang mempresentasikan papan grafik interaktif langsung di depan Bunda dan Ayah, bukan gaya membaca buku teks, pasal peraturan, atau berita darurat. Jaga tempo santai sekitar 132 sampai 138 kata per menit dengan jeda napas alami; perlambat halus pada penjelasan dua tingkat urgensi IGD dan Dokter Spesialis Anak agar sangat jernih namun tetap menenangkan (anti-panik). Lafalkan istilah berikut dengan mulus dan ramah telinga: weight faltering (WEIT FOL-te-ring), Buku KIA (bu-ku ka-i-a), Kemenkes (ke-MEN-kes), Red Flag Checker (red fleg CE-ker), red flag / red flags (red fleg / red flegs), feeding rules (FI-ding ruls), sDOR (es-dor), Food Journal (fud JUR-nal), IGD (i-ge-de), dan Dental Home (DEN-tal HOUM)."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Calm Clinical Clarity* (**86 BPM**), kunci **D Mayor** (bergeser halus ke **B Minor** lembut di `s05`–`s06` dan *low cello/strings pad* stabil di `s09`), instrumen *warm felt piano*, *muted cello pulse*, *subtle mallet tick*, dan *airy pad*.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-17 dB`** di bawah VO (rentang **`-16` s.d. `-18 dB`**).
  - **Swell antar-Act (`0:49`, `1:37`, `2:52`) & Penutup (`4:01–4:07`):** Naik lembut `+3 dB` untuk menandai jeda napas dan transisi topik.
  - **Khusus `s09` (Alert Crimson · IGD vs Sp.A):** Perkusi berhenti total; sisakan *steady low strings pad* dan ketukan piano pelan agar rasa aman-protektif terjaga tanpa musik horor/panik.

### Palet SFX Mikro Halus (`≤ -18 dB` relatif VO)
- `sfx_compass_lock.wav`: Bunyi jarum penunjuk terkunci halus (`s01`, `s10`, `-19 dB`).
- `sfx_curve_draw.wav`: Sapuan pensil grafik lembut saat garis Z-score & persentil tergambar (`s02`, `s04`, `-20 dB`).
- `sfx_bar_step.wav`: Ketukan kayu hangat berurutan saat batang gram `2.083 / 940 / 436 / 88 / 10` tersapu *scrubber* (`s03`, `-18 dB`).
- `sfx_split_panel.wav`: Geseran panel presisi saat peta dua kelompok Kerzner terbuka (`s05`, `-19 dB`).
- `sfx_card_pop_soft.wav`: Ketukan marimba sangat halus untuk 7 item Organik & 5 item Perilaku (`s06`, `s07`, `-20 dB`).
- `sfx_check_chime.wav`: Denting bersih saat `0 tanda tercentang` / kartu *Red Flag Checker* menyala (`s08`, `-17 dB`).
- `sfx_triage_pulse.wav`: Denyut nada rendah tenang (non-sirene) di awal blok Alert Crimson (`s09`, `-18 dB`).
- `sfx_soft_whoosh.wav`: Sapuan morfik lembut antar-scene (`-20 dB`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah ini (setelah menghilangkan tag `[...]` dan penanda `**`) identik 100% karakter-demi-karakter (**556 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt).

### [s01 · 0:00–0:27] Hook Pembuka Modul 5: Dua Kutub Cemas & Disclaimer Medis *(62 kata)*
[hangat, tenang, merangkul] Selamat datang di **Modul lima**, Bunda dan Ayah. Selesai menimbang si kecil, banyak orang tua bingung memilih: **langsung panik** saat anak makan sedikit dua hari, atau justru **menunda pemeriksaan** meski berat badannya dua bulan mendatar. [menenangkan, mantap] Di modul ini, kita belajar **membaca tandanya dengan tenang** tanpa menakut-nakuti. [jeda 0.4s] [jernih] Ingat ya, materi ini **panduan edukasi untuk orang tua**, bukan pengganti pemeriksaan langsung **Dokter Spesialis Anak**.

### [s02 · 0:27–0:49] Weight Faltering = Tanda Awal Sebelum Garis Merah (−2 SD) & 3 Pola Buku KIA *(49 kata)*
[jernih, mengalir hangat, membuka wawasan] Jangan tunggu berat badan si kecil jatuh sampai **garis merah** dulu, ya. **Pelambatan berat badan**, atau **weight faltering**, bisa jadi **tanda awal** bahkan saat status gizinya masih tampak normal. [jeda 0.3s] Di **Buku KIA**, ada **tiga pola garis kurva** yang perlu kita waspadai: **memotong ke bawah**, **turun tajam**, atau **terus mendatar**.

### [s03 · 0:49–1:14] Kacamata A: Pola Melandai Alami Weight Increment (PMK 2/2020 = P5 WHO 2009) *(58 kata)*
[hangat, melegakan, gaya presenter menunjuk grafik layar] Standar kenaikan berat badan **Kemenkes** untuk usia **nol sampai dua tahun** memakai patokan yang **sama persis** dengan **standar pertumbuhan dunia**. Polanya memang **melandai alami**: naik sangat cepat di **tiga bulan pertama**, lalu jauh lebih pelan setelah lewat **usia satu tahun**. [jeda 0.3s] Detail batas minimum per rentang usianya bisa Bunda dan Ayah lihat langsung di **grafik layar** dan tabel bacaan.

### [s04 · 1:14–1:37] Kacamata B: Kalibrasi Berat Lahir pada Kurva Persentil (NICE NG75, 2017) *(52 kata)*
[analitis jernih, santai, terstruktur] Begitu juga bila Bunda dan Ayah memantau **grafik persentil internasional**: ambang penurunan berat badan disesuaikan dengan **berat lahir** si kecil. [jeda 0.3s] **Semakin kecil berat lahirnya, semakin ketat batas penurunannya**. Ada pula **batas pengaman mutlak** bila berat badan saat ini berada di **garis terbawah**. Rincian potong ruang persentilnya bisa dilihat di tangga grafik ini.

### [s05 · 1:37–1:57] Pengantar Tanda Bahaya Klinis: Dua Kelompok Kerzner (2015) *(43 kata)*
[tenang, terstruktur, jernih] Selain memantau kurva tumbuh, kita juga perlu mengamati apa yang terjadi saat **si kecil makan** dan kondisi tubuhnya di luar jam makan. [jeda 0.3s] Para dokter anak membagi **tanda bahaya** menjadi **dua kelompok besar**: **Organik Medis** dan **Perilaku**, supaya tidak ada tanda penting yang terlewat.

### [s06 · 1:57–2:24] Kelompok A: 7 Tanda Bahaya Organik/Medis Kerzner (2015) + Sistemik *(60 kata)*
[mengalir tertata, protektif namun tidak tergesa] Di kelompok **Organik Medis**, perhatikan **tujuh sinyal fisik utama** pada layar: mulai dari **sulit menelan**, **batuk atau tersedak berulang** saat makan, hingga **tampak kesakitan** saat menelan. [jeda 0.3s] Amati juga **muntah berulang atau diare lama**, **napas berbunyi atau sesak**, **keterlambatan tumbuh kembang**, sampai **gagal tumbuh**. [jeda 0.3s] Waspadai pula **eksim berat**, **buang air besar berdarah**, **demam berulang**, atau anak tampak **sangat lemas dan pucat**.

### [s07 · 2:24–2:52] Kelompok B: 5 Tanda Bahaya Perilaku Kerzner (2015) & Data Jung (2016) *(61 kata)*
[empatik namun tegas] Di kelompok **Perilaku**, ada **lima tanda** yang tak kalah penting: **memilih makanan secara sangat kaku**, sesi makan **penuh paksaan**, **berhenti makan mendadak setelah trauma** seperti tersedak hebat atau rawat inap, **langsung mual sebelum makanan menyentuh mulut**, hingga **gagal tumbuh** di persimpangan keduanya. [jeda 0.3s] Riset klinik makan mencatat **lebih dari enam puluh persen** anak dengan kendala medis juga ikut mengalami hambatan perilaku makan.

### [s08 · 2:52–3:15] Skrining Tenang di Rumah: Red Flag Checker *(58 kata)*
[hangat, melegakan] Sekarang, ubah rasa cemas menjadi **pengamatan objektif** lewat **Red Flag Checker** di halaman ini. Bila tidak ada satu pun tanda yang tercentang, Bunda dan Ayah bisa lebih tenang melanjutkan pola makan di rumah dengan **feeding rules**, **sDOR**, dan **Food Journal**. [jeda 0.3s] Bila ada minimal **satu tanda yang tercentang**, jangan berkecil hati; itu justru **membantu kita menangkap sinyal lebih awal**.

### [s09 · 3:15–3:45] Dua Tingkat Urgensi: Kapan ke IGD vs Jadwalkan ke Sp.A *(67 kata)*
[tenang, serius, tegas-protektif, sedikit melambat pada butir IGD] Gunakan **dua tingkat urgensi** ini agar langkah selalu tepat dan tenang. **Segera ke IGD** bila si kecil **sesak napas**, **tersedak akut atau membiru**, **muntah menyemprot berulang dengan tanda dehidrasi**, **buang air besar berdarah banyak**, atau **demam tinggi disertai sangat lemas**. [jeda 0.4s] **Jadwalkan segera ke Dokter Spesialis Anak** bila ada minimal satu red flag pertumbuhan, organik, atau perilaku, atau penolakan makan belum membaik setelah **dua minggu** feeding rules konsisten.

### [s10 · 3:45–4:07] Ringkasan & Jembatan ke Lesson 5.2 (Dental Home) *(46 kata)*
[hangat, mantap, menyemangati] Kini Bunda dan Ayah sudah punya **pegangan lengkap** soal **kurva pertumbuhan** dan **dua kelompok red flags**. Kerjakan **Red Flag Checker** dan kuis di bawah, lalu di **Lesson lima titik dua** kita akan menengok area yang sering luput saat anak menolak mengunyah: **kesehatan gigi** dan **Dental Home**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Color-block Deep Teal → `s04` Off-white → `s05` Dark Navy → `s06` Off-white → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson Deep → `s10` Dark Navy.
> *(0 permukaan sama berurutan, ≥ 2 lapis tiap scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01`: Hook Pembuka Modul 5 · Dua Kutub Cemas & Disclaimer Medis
- **Timing & Act:** `0:00–0:27` (`27s` · frame `0–810`) · Act 1: Membuka Modul 5 dengan Panduan Tenang
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.20`) di tengah-bawah + **Star Yellow** `#FCBF10` (`opacity 0.10`) di kanan-atas + grid koordinat halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `05.1 · PANDUAN` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas (`x: 1740, y: 80`): `logo-mark.svg` (`56×56px`).
  - Atas (`y: 115`): pill `MODUL 5 · 5.1` (`#12977A`, teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Red Flags Pertumbuhan & Klinis`**.
  - Tengah (`y: 345–755`): `compass-balance-scale.svg` (palang timbangan geometris yang awalnya miring ke kiri dengan chip Coral tint `#FFE4E0` + ikon `AlertTriangle`: `"Panik: 2 hari makan sedikit"`, lalu miring ke kanan dengan chip Slate tint `#E8EBF2` + ikon `CalendarClock`: `"Tunda: 2 bulan BB datar"`, kemudian terkunci rata dengan **penunjuk arah Teal `#12977A`** berputar mantap di poros tengah bertuliskan **`Panduan objektif & tenang`**).
  - Bawah (`y: 865`): kartu disclaimer utuh `#1A2744` (`rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe) + chip Lucide `Stethoscope` `#D5F1E8`: `"Panduan edukasi untuk orang tua, bukan pengganti pemeriksaan langsung Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `compass-balance-scale.svg` yang meredam ayunan dua kutub menjadi penunjuk arah tenang bercahaya Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selamat datang di Modul lima, Bunda dan Ayah"* (`0:00.4`) → Pill `MODUL 5 · 5.1` & slab miring `Red Flags Pertumbuhan & Klinis` masuk lentur.
  - Saat VO: *"langsung panik saat anak makan sedikit dua hari"* (`0:06.5`) → Palang kiri menukik, chip Coral `"2 hari"` berdenyut.
  - Saat VO: *"menunda pemeriksaan meski berat badannya dua bulan mendatar"* (`0:10.5`) → Palang kanan menukik, chip Slate `"2 bulan datar"` muncul.
  - Saat VO: *"membaca tandanya dengan tenang tanpa menakut-nakuti"* (`0:16.5`) → Palang terkunci horizontal 0°, lingkaran penunjuk Teal mengembang mantap di tengah.
  - Saat VO: *"panduan edukasi untuk orang tua, bukan pengganti pemeriksaan langsung Dokter Spesialis Anak"* (`0:20.0`) → Kartu disclaimer bawah menyala rapi.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Saat penunjuk terkunci di `0:16.5`, 3 tanda arah mikro pada cincin menyala bergantian (*progressive reveal*): **`Kurva pertumbuhan`** · **`2 grup Kerzner`** · **`Triase IGD vs Sp.A`**, ditambah catatan kecil pada kartu disclaimer (`"Jika akut/sesak/lemas → segera ke faskes terdekat"`). Memberi peta kognitif menyeluruh tanpa menambah beban suara.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (pembuka & disclaimer medis Lesson 5.1).
- **Gerak Kamera & Transisi Morfik:** `#world` drift `scale 1.00→1.03`. **Transisi keluar (`26.2s–27.0s`):** jarum penunjuk memanjang menjadi sumbu X–Y kurva grafik yang menyapu panggung berubah ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + muted cello `86 BPM`; `sfx_compass_lock` saat penunjuk terkunci (`0:16.5`); `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02`: Weight Faltering = Tanda Awal Sebelum Garis Merah (−2 SD) & 3 Pola Buku KIA
- **Timing & Act:** `0:27–0:49` (`22s` · frame `810–1470`) · Act 1: Membaca Kurva Buku KIA / KMS
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Grid milimeter grafik KMS sangat halus `#E8EBF2` (`opacity 0.65`) + pita bawah lembut `#FDECEC` yang melambangkan batas `−2 SD`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `−2 SD` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 96`): slab pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Weight faltering = tanda awal`** + sub-pill `#FFE4E0` teks `#B82B2B`: `"Bisa muncul sebelum jatuh ke garis merah (BB/U < −2 SD · gizi kurang)"`.
  - Tengah (`y: 250–865`): `kms-three-trend-curves.svg` (3 kartu vertikal sejajar `520×575px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (border `#12977A`, chip `#D5F1E8`):** `Pola 1 · Tumbuh baik` (kurva naik mulus mengikuti pita hijau Z-score `≥ P5 WHO`).
    2. **Kartu 2 (border `#FCBF10`, chip `#FFF2C7`):** `Pola 2 · Terus mendatar (Status "T")` (garis berhenti datar *jauh di atas garis putus-putus −2 SD*, lencana Star Yellow `"Tanda awal · Evaluasi gizi"`).
    3. **Kartu 3 (border `#D93B3B`, chip `#FDECEC`):** `Pola 3 · Potong Z-score / turun tajam` (garis patah ke bawah melintasi garis Z-score, lencana Alert Crimson `"Red Flag · Segera ke Sp.A"`).
- **Visual Hero:** 3 grafik animasi *stroke-dashoffset* yang menggambar titik demi titik bulanan di atas referensi garis putus-putus `−2 SD`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"jatuh sampai garis merah dulu, ya"* (`0:28.5`) → Garis putus-putus merah `BB/U < −2 SD (garis merah)` di dasar ketiga kartu menyala sesaat lalu meredup terkendali.
  - Saat VO: *"Pelambatan berat badan, atau weight faltering, bisa jadi tanda awal ... masih tampak normal"* (`0:32.0`) → Slab judul dan sorotan halo Star Yellow di atas pita hijau Kartu 2 menyala, menegaskan posisi tanda awal jauh di atas `−2 SD`.
  - Saat VO: *"tiga pola garis kurva yang perlu kita waspadai: memotong ke bawah, turun tajam, atau terus mendatar"* (`0:40.0`) → Kurva Kartu 3 (memotong Z-score / turun tajam) dan Kartu 2 (terus mendatar / status `"T"`) tergambar berurutan dengan titik-titik bulanan berdenyut.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Nomor peraturan & spesifikasi klinis yang sengaja tidak dideklamasikan di VO (**`Permenkes RI No. 2 Tahun 2020 (hal. 66)`**, ambang teknis **`BB/U < −2 SD (gizi kurang)`**, istilah **`Z-score WHO`**, label Posyandu **`Status "T" (tidak naik)`**, serta sub-badge aksi tiap kartu `Pantau rutin` / `Evaluasi gizi & Sp.A` / `Segera rujuk Sp.A`) tampil bersih lewat *spotlight* bertahap per panel grafik sehingga penuh wawasan namun tetap lega dan mudah dipindai dalam 2 detik.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Permenkes RI No. 2 Tahun 2020 (hal. 66) · Interpretasi Grafik BB/U KMS/Buku KIA · Kolegium IKA` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan `translateX 0→-18px`. **Transisi keluar (`48.2s–49.0s`):** titik-titik bulanan pada Kartu 2 meluas secara horizontal menjadi batang-batang bertangga pada panggung **Deep Teal** `s03`.
- **Cue Musik & SFX:** `sfx_curve_draw` tiap garis grafik tergambar; *music swell* `+2 dB` masuk `s03`.

---

### Scene `s03`: Kacamata A · Pola Melandai Alami Weight Increment (PMK 2/2020 = P5 WHO 2009)
- **Timing & Act:** `0:49–1:14` (`25s` · frame `1470–2220`) · Act 2: Presisi Standar Pertumbuhan (Kacamata A & B)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Deep Teal** `#0E7C64`.
  - Lapis 2: Pola titik halus `#12977A` + halo gelap `#0F1A30` (`opacity 0.28`) di sudut kiri-atas untuk kedalaman.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `P5 · 2009` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 90`): badge pill `#D5F1E8` teks `#0E7C64`: `Kacamata A · Usia 0–24 bulan (PMK No. 2/2020 = P5 WHO 2009)` + slab miring `-2deg` `#FFFFFF` teks `#1A2744`: **`Ambang minimum weight increment 3-bulanan`**.
  - Pojok kanan-atas chip Star Yellow `#FCBF10` teks `#1A2744`: **`Melambat alami sesuai usia`**.
  - Tengah (`y: 265–885`): `weight-increment-p5-bars.svg` (kartu instrumen putih besar `1660×600px`, `rx: 24px`, border keliling `2px` `#D5F1E8`) menampilkan **grafik batang bertangga 3 tonggak utama + pita data pelengkap 2 rentang (lengkap 5 interval MDX)** dengan angka `Fredoka 700 tabular-nums`:
    - **Kolom 1 (`0–3 bulan` · Laju paling cepat):** Laki-laki **`2.083 g`** (batang Navy `#1A2744`) | Perempuan **`1.784 g`** (batang Teal `#12977A`).
    - **Kolom 2 (`6–9 bulan` · Awal MPASI):** Laki-laki **`436 g`** | Perempuan **`400 g`** *(rawan melandai bila energi/zat besi kurang)*.
    - **Kolom 3 (`12–15 bulan` · Masuk batita):** Laki-laki **`88 g`** | Perempuan **`102 g`** *(melandai alami, cek arah tren kurva)*.
    - **Pita Tabel Mikro Lengkap 5 Rentang (`y: 725`, tint `#F6F7F4`):** menampilkan seluruh pasangan interval agar 100% utuh: `0–3 bln: 2.083 / 1.784 g` · `3–6 bln: 940 / 913 g` · `6–9 bln: 436 / 400 g` · `12–15 bln: 88 / 102 g` · `21–24 bln: 10 / 8 g` *(L / P · Persentil ke-5)*.
    - **Strip Aksi Bawah (`y: 805`, tint `#FFF2C7`, teks `#1A2744`):** *"Di bawah P5? Wajib tindak lanjut Proses Asuhan Gizi, skrining penyakit penyerta, atau rujukan (Permenkes RI No. 2/2020)"*.
- **Visual Hero:** Batang bertangga turun dramatis namun menenangkan (`2.083 g → 436 g → 88 g`) yang disapu *scrubber* usia agar orang tua melihat sendiri secara visual betapa alaminya pelambatan laju tumbuh setelah usia 1 tahun.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Standar kenaikan berat badan Kemenkes untuk usia nol sampai dua tahun memakai patokan yang sama persis dengan standar pertumbuhan dunia"* (`0:50.5`) → Header pill `PMK RI No. 2/2020 (Tabel 17–19) = P5 WHO Growth Velocity (2009)` & lencana `"Identik hingga satuan gram"` menyala.
  - Saat VO: *"naik sangat cepat di tiga bulan pertama"* (`0:57.5`) → *Scrubber* menyalakan Kolom 1 (`0–3 bln: 2.083 g L / 1.784 g P`) melesat tinggi, diikuti bayangan tangga `3–6 bln (940 / 913 g)` & `6–9 bln (436 / 400 g)`.
  - Saat VO: *"jauh lebih pelan setelah lewat usia satu tahun"* (`1:01.0`) → *Scrubber* meluncur landai ke Kolom 3 (`12–15 bln: 88 g L / 102 g P`) dan `21–24 bln (10 / 8 g)` sambil chip Star Yellow `Melambat alami sesuai usia` berdenyut.
  - Saat VO: *"Detail batas minimum per rentang usianya bisa Bunda dan Ayah lihat langsung di grafik layar dan tabel bacaan"* (`1:05.5`) → Pita tabel mikro 5 rentang penuh & strip tindak lanjut `< P5` ter-reveal jernih selama 6 detik baca nyaman.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - **Upgrade terbesar *Voice Guides, Visual Details*:** VO 100% bebas dari pembacaan deretan angka gram kaku, sementara layar secara presisi & seimbang menampilkan **seluruh 5 rentang gramasi P5 Laki-Laki & Perempuan (`2.083/1.784`, `940/913`, `436/400`, `88/102`, `10/8 g`)**, sumber peraturan lengkap (**`Permenkes RI No. 2/2020 Pasal 6 ayat 4, Tabel 17–19`**), kesetaraan presisi dengan **`P5 WHO Child Growth Velocity Standards (terbit resmi 12 Nov 2009; studi MGRS n = 882)`**, serta aturan tindak lanjut gizi bila `< P5`. Hirarki 3 batang hero + 1 pita angka 5 rentang menjaga layar tetap **bold kinetik, lega, dan anti-spreadsheet**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Permenkes RI No. 2/2020 (Pasal 6 ayat 4, Tabel 17–19) = P5 WHO Child Growth Velocity Standards (terbit 12 Nov 2009; n = 882 MGRS)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus naik `translateY 8→-6px`. **Transisi keluar (`1:13.2–1:14.0`):** sumbu vertikal batang di sisi kiri berputar 90° berubah menjadi **tangga persentil** membuka panggung Off-white `s04`.
- **Cue Musik & SFX:** 3× `sfx_bar_step` saat 3 batang tonggak utama muncul; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04`: Kacamata B · Kalibrasi Berat Lahir pada Kurva Persentil (NICE NG75, 2017)
- **Timing & Act:** `1:14–1:37` (`23s` · frame `2220–2910`) · Act 2: Presisi Standar Pertumbuhan (Kacamata B)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pita horizontal persentil sangat lembut `#E8EBF2` (`opacity 0.55`) berjarak presisi seperti kurva UK-WHO (`P2 · P9 · P25 · P50 · P75 · P91 · P98`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NG75` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.06`).
  - Atas (`y: 95`): pill `#E8EBF2` teks `#45557A`: `Kacamata B · Kurva persentil internasional (UK-WHO)` + slab miring `-2deg` Navy `#1A2744` teks `#FFFFFF`: **`Ambang ruang persentil (NICE NG75, 2017)`**.
  - Tengah (`y: 250–745`): `nice-ng75-centile-ladder.svg` (3 kartu vertikal terkalibrasi berat lahir sejajar `520×475px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (border `#FF5757`, chip `#FFE4E0`):** Berat lahir **`< P9`** (bayi lahir kecil) → panah turun **1 anak tangga** → angka raksasa **`≥ 1 ruang`** (`Fredoka 700`, `#E5483F`), *"Jangan tunggu turun 2 garis"*.
    2. **Kartu 2 (border `#FCBF10`, chip `#FFF2C7`):** Berat lahir **`P9 – P91`** (mayoritas bayi) → panah turun **2 anak tangga** → angka raksasa **`≥ 2 ruang`** (`Fredoka 700`, `#C99300`).
    3. **Kartu 3 (border `#5B6B8F`, chip `#E8EBF2`):** Berat lahir **`> P91`** (bayi lahir besar) → panah turun **3 anak tangga** → angka raksasa **`≥ 3 ruang`** (`Fredoka 700`, `#45557A`).
  - Bawah (`y: 785–910`): Banner lebar horizontal penuh (`1660×115px`, `#FDECEC`, border keliling `2px` `#D93B3B`, `rx: 20px`) + chip `AlertTriangle`: **`Batas mutlak: berat badan saat ini < persentil ke-2 (< P2), berapa pun berat lahirnya`**.
- **Visual Hero:** 3 tangga ruang persentil teranimasi + pita `< P2` sebagai lantai keamanan mutlak.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"grafik persentil internasional: ambang penurunan berat badan disesuaikan dengan berat lahir"* (`1:15.0`) → Header `NICE NG75 (2017)` & kerangka 3 kartu berat lahir (`< P9`, `P9–P91`, `> P91`) muncul rapi.
  - Saat VO: *"Semakin kecil berat lahirnya, semakin ketat batas penurunannya"* (`1:22.0`) → *Spotlight* menyalakan Kartu 1 (`< P9 → turun ≥ 1 ruang`, lencana `"Jangan tunggu 2 garis"`), lalu bergulir menyapu Kartu 2 (`P9–P91 → ≥ 2 ruang`) dan Kartu 3 (`> P91 → ≥ 3 ruang`).
  - Saat VO: *"Ada pula batas pengaman mutlak bila berat badan saat ini berada di garis terbawah"* (`1:26.5`) → Banner Alert Crimson **`BB saat ini < P2 (semua berat lahir)`** di bawah meluncur naik dan mengunci terang.
  - Saat VO: *"Rincian potong ruang persentilnya bisa dilihat di tangga grafik ini"* (`1:31.5`) → Seluruh 3 kartu + lantai `< P2` tampil setara dan tajam untuk pemindaian visual bersih 4 detik.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - VO menghindari pembacaan 4 cabang aturan bak pasal undang-undang, sementara **tangga persentil interaktif di layar** memetakan lengkap seluruh kalibrasi **`NICE Guideline NG75 (2017 · Recommendations 1.2)`**: definisi mikro *centile space* (`jarak antar-garis kurva utama`), ketiga ambang berat lahir (`< P9 → ≥ 1`, `P9–P91 → ≥ 2`, `> P91 → ≥ 3 ruang`), serta lantai mutlak **`BB saat ini < P2`**. Animasi sapuan berurutan (`Kartu 1 → Kartu 2 → Kartu 3 → Lantai < P2`) menjaga komposisi lega dan langsung paham sekali lihat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: NICE Guideline NG75 (2017, Recommendations 1.2) · Faltering growth: recognition and management` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Zoom halus `scale 1.00→1.025`. **Transisi keluar (`1:36.2–1:37.0`):** banner `< P2` membelah panggung secara vertikal ke atas-bawah seperti tirai membuka panggung **Dark Navy** `s05`.
- **Cue Musik & SFX:** `sfx_curve_draw` pada 3 anak tangga; *music swell* + shift harmoni lembut masuk Act 3 (`s05`).

---

### Scene `s05`: Pengantar Tanda Bahaya Klinis · Dua Kelompok Kerzner (2015)
- **Timing & Act:** `1:37–1:57` (`20s` · frame `2910–3510`) · Act 3: Dua Kelompok Red Flags Klinis (Kerzner, 2015)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Glow halus **Kidomido Red** `#FF5757` (`opacity 0.14`) di kiri + **Teal** `#12977A` (`opacity 0.16`) di kanan + blueprint grid `#1A2744`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2 GRUP` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 95`): slab pill miring `-2deg` `#FCBF10` teks `#1A2744`: **`Dua kelompok tanda bahaya klinis (Kerzner et al., 2015)`**.
  - Kiri (`x: 130–780, y: 255–885`): Kartu pengantar `#1A2744` (`rx: 22px`, border keliling `1.8px` `#5B6B8F`), **`Di luar angka timbangan`**: ikon `Stethoscope` + `HeartPulse` menggambarkan pengamatan **saat si kecil makan** (menelan, napas, nyeri, trauma) dan **kondisi tubuh di luar jam makan**.
  - Tengah (`x: 815–935`): panah morfik Teal **`→`** berlabel `"Peta utuh"`.
  - Kanan (`x: 970–1790, y: 255–885`): `kerzner-two-groups-map.svg` (kartu arsitektur utuh `#1A2744`, `rx: 22px`, border keliling `2px` `#12977A`, terbagi tegas menjadi dua blok):
    - Blok Atas (`#FDECEC` teks `#B82B2B`): **`Kelompok A · 7 organik / medis`** *(+ 4 indikator sistemik tambahan)*
    - Blok Bawah (`#FFE4E0` teks `#E5483F`): **`Kelompok B · 5 perilaku & interaksi`** *(fiksasi, paksaan, pasca-trauma, muntah antisipatif, FTT)*
    - Pita Penghubung Bawah (`#FCBF10` teks `#1A2744`): `Titik temu keduanya: Gagal tumbuh (Weight Faltering / FTT)`
- **Visual Hero:** `kerzner-two-groups-map.svg`, peta navigasi bersih yang membuka dua kelompok Red Flags tanpa menakut-nakuti orang tua.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"apa yang terjadi saat si kecil makan dan kondisi tubuhnya di luar jam makan"* (`1:39.5`) → Kartu kiri muncul bersama dua chip ikon pengamatan.
  - Saat VO: *"Para dokter anak membagi tanda bahaya menjadi dua kelompok besar: Organik Medis dan Perilaku"* (`1:46.0`) → Header `Dua kelompok tanda bahaya klinis (Kerzner et al., 2015)` menyala dan panel kanan terbelah tegas menjadi Blok A (`7 organik/medis`) & Blok B (`5 perilaku`) beserta pita titik temu `Gagal tumbuh (FTT)`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Identitas lengkap kerangka **`Kerzner et al. (Pediatrics 2015 · PMID 25560449)`**, rincian jumlah per kelompok (`7 organik/medis + 4 sistemik` vs `5 perilaku & interaksi`), kutipan tenang mikro (`"Sebagian besar ringan, sebagian kecil butuh evaluasi medis dini"`), serta jembatan **`Gagal tumbuh (FTT)`** sebagai irisan kedua kelompok tampil utuh pada arsitektur kanan sementara VO cukup memandu konsep dua kelompoknya dengan ringan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics 2015 (PMID 25560449) · Yang, 2017 · Lee et al., 2024` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus menuju kanan `translateX 0→-20px`. **Transisi keluar (`1:56.2–1:57.0`):** blok atas **`Kelompok A · 7 organik / medis`** membesar memenuhi seluruh layar menjadi kanvas terang Off-white `s06`.
- **Cue Musik & SFX:** `sfx_split_panel` saat kedua blok terbuka; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06`: Kelompok A · 7 Tanda Bahaya Organik/Medis Kerzner (2015) + Sistemik
- **Timing & Act:** `1:57–2:24` (`27s` · frame `3510–4320`) · Act 3: Bedah Kelompok A (Organik/Medis)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pola dot-grid halus `#FDECEC` (`opacity 0.7`) + halo sudut kanan-atas `#FFE4E0` (`opacity 0.45`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ORGANIK` (`Fredoka 700`, `240px`, `#D93B3B`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` Alert Crimson `#D93B3B` teks `#FFFFFF`: **`Kelompok A · 7 Red Flags organik / medis (Kerzner, 2015)`**.
  - Tengah (`y: 215–770`): `organic-redflags-7grid.svg` (7 kartu modular putih `rx: 20px`, border keliling `1.8px` `#D93B3B`, nol left-border stripe, tersusun rapi **4 kartu baris atas + 3 kartu baris bawah terpusat**, masing-masing dilengkapi nomor `tabular-nums`, istilah medis + bahasa sehari-hari, dan ikon Lucide 2px dalam chip `#FDECEC`):
    1. **`01 · Disfagia (sulit menelan)`**: Makanan sering tersangkut / susah koordinasi menelan.
    2. **`02 · Tanda aspirasi`**: Batuk/tersedak berulang saat makan, suara basah, pneumonia berulang.
    3. **`03 · Nyeri saat makan (odynophagia)`**: Menangis kesakitan / melengkungkan punggung saat makan.
    4. **`04 · Muntah & diare kronis`**: Muntah berulang/proyektil & diare berkepanjangan.
    5. **`05 · Keterlambatan perkembangan`**: Tonus otot, motorik kasar/halus, bicara, atau global.
    6. **`06 · Kardiorespirasi kronis`**: *Stridor* menetap, mengi kronis, napas cepat/sesak saat makan.
    7. **`07 · Gagal tumbuh (FTT)`**: *Weight faltering* / potong garis kurva pertumbuhan.
  - Bawah (`y: 805–920`): Kartu pendamping utuh `#FFFFFF` (border keliling `1.8px` `#5B6B8F`, `rx: 18px`) berlabel pill `#E8EBF2`: **`+ 4 indikator sistemik tambahan (Lee 2024; Yang 2017)`** → `Eksim / atopi berat · BAB berdarah · Demam berulang · Sangat lemas & pucat`.
- **Visual Hero:** 7 kartu klinis geometris berurutan dengan *progressive spotlight* yang menyala seiring pengelompokan kalimat VO, bukan tembok teks statis.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sulit menelan, batuk atau tersedak berulang saat makan, hingga tampak kesakitan saat menelan"* (`2:00.5`) → Kartu `01` (`Disfagia`), `02` (`Aspirasi`), dan `03` (`Nyeri / Odynophagia`) pop-in dan tersorot berurutan.
  - Saat VO: *"muntah berulang atau diare lama, napas berbunyi atau sesak, keterlambatan tumbuh kembang, sampai gagal tumbuh"* (`2:08.0`) → Kartu `04`, `06` (*Stridor/Kardiorespirasi*), `05` (*Perkembangan*), lalu `07` (`Gagal tumbuh / FTT`) menyala presisi mengikuti alur ucap (urutan posisi grid tetap `01–07` rapi sesuai Kerzner, sorotan *spotlight* mengikuti poin yang disebut).
  - Saat VO: *"eksim berat, buang air besar berdarah, demam berulang, atau anak tampak sangat lemas dan pucat"* (`2:16.5`) → Kartu strip sistemik bawah meluncur halus dan 4 chip-nya menyala berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - VO berbicara dalam bahasa sehari-hari yang ramah orang tua (*"sulit menelan"*, *"napas berbunyi atau sesak"*), sementara kartu layar melengkapinya dengan **istilah klinis resmi** (`Disfagia`, `Silent Aspiration / Pneumonia Berulang`, `Odynophagia`, `Muntah Proyektil`, `Stridor / Mengi Kronis`, `FTT`) + **4 tanda sistemik tambahan** beserta rujukan penuh **`Kerzner et al. (2015) · Yang (2017) · Lee et al. (2024)`** yang berguna bila orang tua ingin mencatat untuk dokter.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., 2015; Yang, 2017 (PMC5752637); Lee et al., 2024 (PMC11698276)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift lambat `scale 1.00→1.02`. **Transisi keluar (`2:23.2–2:24.0`):** Kartu `07 · Gagal tumbuh (FTT)` bergerak turun menjadi jembatan penghubung dan membalik latar menjadi **Color-block Slate** `s07`.
- **Cue Musik & SFX:** 7× `sfx_card_pop_soft` ringan sinkron tiap kartu; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07`: Kelompok B · 5 Tanda Bahaya Perilaku Kerzner (2015) & Data Jung (2016)
- **Timing & Act:** `2:24–2:52` (`28s` · frame `4320–5160`) · Act 3: Bedah Kelompok B (Perilaku & Interaksi)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Slate** `#45557A`.
  - Lapis 2: Radial glow hangat **Kidomido Red** `#FF5757` (`opacity 0.16`) di kanan-bawah + grid tipis `#5B6B8F`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `65,5%` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` Kidomido Red `#FF5757` teks `#FFFFFF`: **`Kelompok B · 5 Red Flags perilaku & interaksi (Kerzner, 2015)`**.
  - Kiri–Tengah (`x: 120–1220, y: 225–910`): `behavioral-redflags-5cards.svg` (5 kartu horizontal ringkas bertumpuk rapi `1080×118px`, `#FFFFFF`, `rx: 18px`, border keliling `1.8px` `#FFE4E0`, nol left-border stripe):
    1. **`01 · Fiksasi makanan ekstrem`** (*Food fixation*): Kaku pada segelintir jenis/merek/warna/tekstur, membuang kelompok gizi.
    2. **`02 · Praktik makan memaksa / berbahaya`** (*Noxious / forceful feeding*): Suap paksa, menahan kepala/tangan, mengancam.
    3. **`03 · Berhenti makan mendadak pasca-pemicu`** (*Abrupt cessation*): Setelah tersedak hebat, muntah berat, atau rawat inap.
    4. **`04 · Refleks muntah antisipatif`** (*Anticipatory gagging*): Mual/muntah bahkan sebelum makanan menyentuh mulut.
    5. **`05 · Gagal tumbuh (FTT)`** *(chip `#1A2744` teks `#FCBF10`)*: Titik temu Organik & Perilaku.
  - Kanan (`x: 1265–1800, y: 225–910`): Kartu instrumen data `#0F1A30` (`535×685px`, `rx: 24px`, border keliling `2px` `#FCBF10`):
    - Label atas pill Slate: `Jung et al., Ann Rehabil Med (2016)`.
    - Diagram donat presisi animasi: **`65,5%`** (`Fredoka 700 tabular-nums`, `104px`, `#FCBF10`).
    - Sub-angka: **`55 dari 84 anak`** dengan kondisi medis di klinik makan multidisiplin **sekaligus mengalami ≥ 1 gangguan perilaku makan**.
    - Pill bawah Teal `#12977A`: `Organik & perilaku saling memicu`.
- **Visual Hero:** 5 kartu perilaku yang tersorot bertahap + donat data `65,5%` Jung et al. (2016) yang mengisi lengkungnya halus seiring VO.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"memilih makanan secara sangat kaku... penuh paksaan... berhenti makan mendadak setelah trauma... langsung mual sebelum makanan menyentuh mulut... gagal tumbuh di persimpangan keduanya"* (`2:26.5`) → Kartu `01`–`05` muncul berurutan dengan *spotlight* lembut dan aksen kuning khusus pada `05` sebagai titik temu kedua kelompok.
  - Saat VO: *"Riset klinik makan mencatat lebih dari enam puluh persen anak dengan kendala medis juga ikut mengalami hambatan perilaku makan"* (`2:42.5`) → Panel kanan menjadi pusat perhatian; cincin donat menyapu dari `0%` ke **`65,5%`** dengan sub-teks **`55/84 anak · Jung et al. (2016)`** dan pill `Organik & perilaku saling memicu`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - VO mengucapkan esensi yang mudah diingat telinga (*"lebih dari enam puluh persen"*), sementara panel kanan menampilkan **angka presisi `65,5% (55/84 anak)`**, sitasi penuh **`Jung et al., Ann Rehabil Med (2016 · PMC5012981)`**, serta padanan istilah klinis Inggris pada 5 kartu perilaku (`Food Fixation`, `Noxious/Forceful Feeding`, `Abrupt Cessation`, `Anticipatory Gagging`, `FTT`). Pemisahan zona kiri (5 kartu) vs kanan (donat data) membuat layar sangat seimbang dan anti-padat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., 2015; Jung et al., Ann Rehabil Med 2016 (PMC5012981; n = 84); Lee et al., 2024` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan menuju donat data. **Transisi keluar (`2:51.2–2:52.0`):** donat `65,5%` melurus menjadi garis bingkai papan interaktif **`Red Flag Checker`** membuka panggung Off-white `s08`.
- **Cue Musik & SFX:** 5× `sfx_card_pop_soft`; nada halus naik saat donat `65,5%` mengisi; *music swell* `+2 dB` masuk Act 4 (`s08`).

---

### Scene `s08`: Skrining Tenang di Rumah · Red Flag Checker
- **Timing & Act:** `2:52–3:15` (`23s` · frame `5160–5850`) · Act 4: Skrining Objektif & Dua Tingkat Urgensi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.55`) di kiri + **Star Yellow Tint** `#FFF2C7` (`opacity 0.45`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SKRINING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 95`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`Red Flag Checker · Amati tenang, bukan menebak`**.
  - Tengah-atas (`y: 235–420`): `redflag-checker-ui-mock.svg` (representasi antarmuka 2 tab `Tab A · Organik/Medis` & `Tab B · Perilaku` di dalam kartu putih rapi `1120×175px`, `rx: 22px`, border keliling `1.8px` `#5B6B8F`).
  - Tengah-bawah (`y: 470–915`): Dua kartu jalur hasil berdampingan (`790×420px`, `rx: 24px`, nol left-border stripe):
    - **Kiri (border `2px` `#12977A`, fill `#FFFFFF`, chip `#D5F1E8` `CheckCircle2`):** **`0 tanda tercentang`** → *"Lanjutkan pola makan di rumah dengan tenang:"* 3 chip mini `Feeding Rules` · `sDOR` · `Food Journal 7–14 hari` + aksen `illo-journal.svg` kecil + catatan mikro `"Tetap timbang rutin bulanan"`.
    - **Kanan (border `2px` `#FCBF10`, fill `#FFFFFF`, chip `#FFF2C7` `Compass`):** **`≥ 1 tanda tercentang`** → *"Membantu menangkap sinyal lebih awal"* + aksen `illo-heart.svg` kecil → panah `"Lanjut ke dua tingkat urgensi"`.
- **Visual Hero:** Dua kartu cabang tenang yang menggeser rasa bersalah menjadi kejelasan langkah.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ubah rasa cemas menjadi pengamatan objektif lewat Red Flag Checker"* (`2:53.5`) → Antarmuka 2-tab di atas muncul bersih dengan *highlight* animasi dua tab Kerzner.
  - Saat VO: *"tidak ada satu pun tanda yang tercentang ... melanjutkan pola makan di rumah dengan feeding rules, sDOR, dan Food Journal"* (`2:58.5`) → Kartu kiri Teal menyala dengan 3 chip metode rumah & `7–14 hari`.
  - Saat VO: *"ada minimal satu tanda yang tercentang, jangan berkecil hati ... membantu kita menangkap sinyal lebih awal"* (`3:06.5`) → Kartu kanan Star Yellow menyala hangat bersama `illo-heart.svg`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - *Progressive reveal* detail operasional praktis yang melengkapi VO: durasi **`Food Journal 7–14 hari`**, pengingat **`Tetap timbang rutin bulanan`**, serta struktur dua tab (`Tab A · 7 organik + 4 sistemik` & `Tab B · 5 perilaku`) pada mockup minimalis komponen *Red Flag Checker* di halaman kursus.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia sebagai komponen interaktif Red Flag Checker (2 kelompok Kerzner 2015) tepat di bawah video ini` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang mendekat ke kartu kanan. **Transisi keluar (`3:14.2–3:15.0`):** panah `"Lanjut ke dua tingkat urgensi"` di kartu kanan membelah layar secara diagonal membuka panggung **Alert Crimson Deep** `s09`.
- **Cue Musik & SFX:** `sfx_check_chime` pada Kartu Kiri (`2:59.0`); perkusi musik berhenti lembut masuk `s09`.

---

### Scene `s09`: Dua Tingkat Urgensi · Kapan ke IGD vs Jadwalkan ke Sp.A (Blok Alert Crimson)
- **Timing & Act:** `3:15–3:45` (`30s` · frame `5850–6750`) · Act 4: Keselamatan Klinis & Triase 2 Tingkat
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris tipis `#D93B3B` (`opacity 0.35`) + dua papan triase putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TRIASE` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 85`): pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `ShieldAlert`: **`Kapan harus ke dokter? · Dua tingkat urgensi`**.
  - Tengah (`y: 215–915`): `urgency-two-tier-triage.svg` (2 papan triase simetris `800×680px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2.2px` `#FDECEC`, nol left-border stripe):
    - **Papan Kiri · Tingkat 1 (badge `#D93B3B` teks `#FFFFFF` + ikon `Ambulance`):** **`Segera ke IGD / layanan darurat`**
      - 5 butir dengan titik crimson rapi:
        1. **Sesak napas** atau kesulitan bernapas
        2. **Tersedak akut** atau tampak membiru (*sianosis*)
        3. **Muntah menyemprot berulang** + tanda dehidrasi (*lemas, jarang pipis, tanpa air mata*)
        4. **BAB berdarah** dalam jumlah banyak
        5. **Demam tinggi** disertai anak sangat lemas / tidak responsif
    - **Papan Kanan · Tingkat 2 (badge `#1A2744` teks `#FCBF10` + ikon `Stethoscope`):** **`Jadwalkan segera ke Sp.A`**
      - 3 butir jelas dengan chip nomor:
        1. **≥ 1 Red Flag pertumbuhan** (*KMS datar berulang, weight increment `< P5`, potong Z-score / ruang persentil*)
        2. **≥ 1 Red Flag organik atau perilaku** *(Kerzner, 2015)*
        3. **Penolakan makan belum membaik setelah 2 minggu** penerapan *feeding rules* konsisten di rumah
- **Visual Hero:** Dua papan putih sangat kontras dan bersih sehingga orang tua dapat memindai pembeda IGD vs Sp.A dalam 3 detik tanpa kesan menakut-nakuti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Segera ke IGD bila si kecil sesak napas, tersedak akut atau membiru, muntah menyemprot berulang dengan tanda dehidrasi, buang air besar berdarah banyak, atau demam tinggi disertai sangat lemas"* (`3:18.5`) → Papan Kiri menyala penuh dan 5 butir muncul berurutan sinkron (Papan Kanan di `opacity 0.55`).
  - Saat VO: *"Jadwalkan segera ke Dokter Spesialis Anak bila ada minimal satu red flag pertumbuhan, organik, atau perilaku, atau penolakan makan belum membaik setelah dua minggu..."* (`3:31.5`) → *Spotlight* beralih penuh ke Papan Kanan dan 3 butir terkunci rapi, lalu keduanya sejajar tajam di `3:42.0`.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Detail penanda klinis konkret di dalam tanda kurung (contoh tanda dehidrasi `lemas, jarang pipis, menangis tanpa air mata`, `tidak responsif`, serta perincian ulang 3 kriteria pertumbuhan `KMS datar berulang · < P5 · potong Z-score/persentil`) ter-reveal halus secara mikro di bawah tiap butir utama sehingga orang tua langsung tahu patokan nyatanya tanpa memperpanjang naskah VO.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan klinis: Permenkes RI No. 2/2020; NICE NG75 (2017); Kerzner et al. (2015); Goday et al. (2019)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera sangat stabil (`scale 1.00→1.015`). **Transisi keluar (`3:44.2–3:45.0`):** kedua papan triase berputar **3D flip** (`rotateY 0→180deg`) membuka panggung penutup **Dark Navy** `s10`.
- **Cue Musik & SFX:** *Steady low strings pad*; `sfx_triage_pulse` halus di awal (`3:15.5`, non-sirene); *warm D-Major swell* masuk `s10`.

---

### Scene `s10`: Ringkasan & Jembatan ke Lesson 5.2 (Dental Home)
- **Timing & Act:** `3:45–4:07` (`22s` · frame `6750–7410`) · Act 4: Penutup & Jembatan Lesson 5.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual warm glow lembut **Teal** `#12977A` (`opacity 0.22`) + **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `05.2` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 160–460`): Ikon penunjuk Teal + 2 chip ringkas terkunci: **`Kurva pertumbuhan (PMK 2/2020 & NICE NG75)`** + **`2 kelompok Red Flags (Kerzner 2015)`**.
  - Tengah-bawah (`y: 525–860`): Dua kartu langkah berikut berdampingan (`760×295px`, `rx: 24px`, nol left-border stripe):
    - Kiri (`#0E7C64`, teks putih, ikon `ClipboardCheck`): **`Isi Red Flag Checker & kuis Lesson 5.1`** (`5 soal cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`, `dental-bridge-preview.svg`): **`Lanjut Lesson 5.2 →`** (*Evaluasi gigi & rongga mulut · Dental Home ≤ 12 bulan · Sp.KGA*).
- **Visual Hero:** Cincin penunjuk berputar halus menjadi cincin lengkung gigi geometris di kartu pratinjau Lesson `5.2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"pegangan lengkap soal kurva pertumbuhan dan dua kelompok red flags"* (`3:46.5`) → Kedua chip ringkas terkunci menyala.
  - Saat VO: *"Kerjakan Red Flag Checker dan kuis di bawah"* (`3:51.5`) → Kartu Kiri menyala.
  - Saat VO: *"Lesson lima titik dua... kesehatan gigi dan Dental Home"* (`3:56.0`) → Kartu Kanan `Lesson 5.2` bersinar hangat bersama ikon lengkung gigi geometris.
- **Detail Visual di Luar VO (Balanced Presentation):**
  - Tag mikro pada kedua chip rangkuman mengunci nama pedoman kunci (`PMK 2/2020 · P5 WHO 2009 · NICE NG75` & `Kerzner 2015 · IGD vs Sp.A`), sementara kartu pratinjau kanan memunculkan penanda dini **`Dental Home ≤ 12 bulan · Dokter Gigi Anak (Sp.KGA)`** dan **`5 soal cek pemahaman`** pada kartu kiri sebagai pengantar mulus tanpa memperpanjang penutup VO.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (ringkasan & jembatan ke Lesson 5.2).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:07`.
- **Cue Musik & SFX:** `sfx_compass_lock` penutup (`3:46.5`); *warm D-Major chord resolve* meluruh bersih di `4:07`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| ***Weight faltering*** adalah tanda awal (bukan diagnosis tunggal) yang bisa muncul **sebelum `BB/U < −2 SD` (garis merah)** | Ya | `kemenkes-2020-pmk2-antropometri` (`pedoman`), `fkuns-kolegium-modul-gagal-tumbuh` (`edukasi_klinis`) | VO menyampaikan esensi hangat; layar menampilkan tegas `BB/U < −2 SD` & `Permenkes RI No. 2/2020` |
| **3 pola bahaya arah grafik BB/U Buku KIA/KMS:** memotong garis Z-score ke bawah, naik/turun tajam, atau terus mendatar (status `"T"`) | Ya | `kemenkes-2020-pmk2-antropometri` hal. 66 (`pedoman`) | Khusus format Z-score KMS/Buku KIA Indonesia |
| **Tabel *weight increment* Permenkes RI No. 2/2020 (Pasal 6 ayat 4, Tabel 17–19)** berlaku **khusus usia 0–24 bulan** & identik hingga satuan gram dengan **P5 WHO Growth Velocity (terbit resmi 12 Nov 2009)** | Ya | `kemenkes-2020-pmk2-antropometri` (`pedoman`), `who-2009-growth-velocity` (`pedoman`, `n = 882` MGRS), `who-2009-weight-velocity-tables` (`pedoman`) | **WAJIB** mencantumkan tahun **2009** secara akurat di visual & sitasi (catatan perbandingan kutipan sekunder disimpan di Accordion MDX) |
| Contoh P5 3-bulanan (Tabel 17): `0–3 bln` = **2.083 g (L) / 1.784 g (P)**; `3–6 bln` = **940 g (L) / 913 g (P)**; `6–9 bln` = **436 g (L) / 400 g (P)**; `12–15 bln` = **88 g (L) / 102 g (P)**; `21–24 bln` = **10 g (L) / 8 g (P)** | Ya | `kemenkes-2020-pmk2-antropometri` Tabel 17 (`pedoman`), `who-2009-weight-velocity-tables` (`pedoman`) | VO menjelaskan pola melandai alami secara mudah dicerna telinga; grafik batang + pita tabel layar & tabel MDX menyajikan lengkap seluruh 5 rentang Laki-Laki & Perempuan |
| **NICE Guideline NG75 (2017):** turun **≥ 1 ruang persentil** (BBL `< P9`), **≥ 2 ruang** (BBL `P9–P91`), **≥ 3 ruang** (BBL `> P91`), atau **BB saat ini `< P2`** | Ya | `nice-2017-ng75-faltering-growth` Rec 1.2 (`pedoman`) | VO menyampaikan prinsip penyesuaian berat lahir + batas pengaman mutlak secara natural; tangga persentil layar menampilkan keempat ambang secara lengkap |
| **Kerzner et al. (2015)** membagi Red Flags menjadi **2 kelompok**: **Organik/Medis (7 tanda inti + 4 sistemik tambahan)** + **Perilaku (5 tanda, termasuk FTT)** | Ya | `kerzner-2015-feeding-difficulties` (`edukasi_klinis`), `lee-2024-smj-feeding-problems` (`edukasi_klinis`), `yang-2017-feeding-difficulties` (`edukasi_klinis`), `jung-2016-multidisciplinary-feeding` (`observasional`), `pergeline-2025-pfd-review` (`edukasi_klinis`) | VO mengelompokkan poin secara natural & ramah telinga; layar menampilkan penuh 2 kelompok Kerzner beserta istilah medis lengkap; catatan pembandingan Pergeline (2025) tetap di Accordion MDX |
| Studi **Jung et al. (2016, `PMC5012981`)**: **65,5% (55 dari 84 anak)** dengan kondisi medis di klinik makan multidisiplin sekaligus mengalami ≥ 1 gangguan perilaku makan | Ya | `jung-2016-multidisciplinary-feeding` (`observasional`, `n = 84`) | VO menyebut natural *"lebih dari enam puluh persen"*; donat data layar menyajikan presisi `65,5% (55/84 anak)` & sitasi lengkap |
| Pembagian **2 tingkat urgensi** (IGD segera vs Jadwalkan ke Sp.A, termasuk batas tak membaik setelah **2 minggu** *feeding rules* konsisten) | Ya | `kemenkes-2020-pmk2-antropometri`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus` (`pedoman`/`edukasi_klinis`) | Anti-panik namun tegas-protektif |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menulis atau mengucapkan *"WHO Growth Velocity 2006"*; tahun terbit resmi WHO adalah **2009** (`12 November 2009`).
2. **DILARANG** menjadikan *Sari Pediatri 2123* atau *Modul Gagal Tumbuh FK UNS* sebagai pedoman primer *weight increment* `< P5`.
3. **DILARANG** melabeli secara datar *"8 Red Flags menurut Kerzner (2015)"*; selalu sajikan penuh **2 kelompok Kerzner (2015)** (Organik/Medis + Perilaku) secara ramah orang tua tanpa memindahkan perdebatan koreksi literatur ke layar utama video.
4. **DILARANG** menyederhanakan kriteria penurunan persentil menjadi "selalu 2 garis untuk semua bayi" tanpa nuansa berat lahir **NICE NG75 (2017)** (`≥ 1` ruang bila BBL `< P9`).
5. **DILARANG** menggunakan nada menakut-nakuti atau efek sirene/horor pada adegan Red Flags & IGD.
6. **DILARANG** menyebut merek komersial (timbangan, aplikasi, susu tinggi kalori, suplemen, atau klinik).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-5-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Alert Crimson lembut `#D93B3B` (`opacity 0.18`) di kanan-atas, plus teks hantu `P5` (`Fredoka 700`, `360px`, `opacity 0.06`).
- **Zona Kiri (`x: 110–1010`):**
  - Pill atas: `MODUL 5 · 5.1` (Teal `#12977A`, teks putih).
  - Judul utama (`Fredoka 700`, `92px`, 3 baris, sentence case):
    - Baris 1: **`Red Flags`** (`#FCBF10`)
    - Baris 2: **`pertumbuhan`** (`#FFFFFF`)
    - Baris 3: **`& klinis anak`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FDECEC` fill, `#B82B2B` teks): `Kurva KMS / P5 WHO 2009 · 2 grup Kerzner · IGD vs Sp.A`.
- **Zona Kanan (`x: 1050–1810`):** Kartu grafik 3-kurva mini (`Tumbuh baik` Teal vs `Mendatar` Star Yellow vs `Turun Z-score` Crimson) dipadukan ikon penunjuk Teal besar yang jernih.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp>` untuk `content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Tanda Bahaya Pertumbuhan (Weight Faltering)` | `<Timestamp t="0:27" label="Tanda Awal Weight Faltering & 3 Pola Grafik Buku KIA" />` | Sebelum penjelasan Kacamata A (Permenkes No. 2/2020) |
| `### Kacamata A: Buku KIA / KMS Indonesia` (Tabel P5) | `<Timestamp t="0:49" label="Pola Melandai Alami & Tabel Weight Increment P5 WHO (2009)" />` | Sebelum tabel lengkap 5 rentang Laki-Laki & Perempuan |
| `### Kacamata B: Kurva Persentil Internasional (NICE NG75)` | `<Timestamp t="1:14" label="Kalibrasi Ruang Persentil NICE NG75 Berdasarkan Berat Lahir" />` | Sebelum rincian `≥ 1 / ≥ 2 / ≥ 3 ruang` & `< P2` |
| `## 2. Tanda Bahaya Klinis Kesulitan Makan: 2 Kelompok Kerzner (2015)` | `<Timestamp t="1:37" label="Pengantar 2 Kelompok Red Flags Klinis (Kerzner, 2015)" />` | Sebelum penjelasan Kelompok A & Kelompok B |
| `### Kelompok A: 7 Tanda Bahaya Organik / Medis` | `<Timestamp t="1:57" label="7 Red Flags Organik/Medis + Tanda Sistemik Tambahan" />` | Sebelum daftar bernomor Kelompok A |
| `### Kelompok B: 5 Tanda Bahaya Perilaku & Interaksi` | `<Timestamp t="2:24" label="5 Red Flags Perilaku & Fakta 65,5% Jung (2016)" />` | Sebelum daftar bernomor Kelompok B & diagram 2 kelompok |
| `## 3. Skrining Tenang di Rumah: Red Flag Checker` | `<Timestamp t="2:52" label="Cara Memakai Red Flag Checker dengan Tenang" />` | Sebelum komponen `<RedFlagChecker />` |
| `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:15" label="Dua Tingkat Urgensi: Segera ke IGD vs Jadwalkan Sp.A" />` | Tepat di atas callout urgensi medis |
