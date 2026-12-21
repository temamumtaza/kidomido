# Production Brief · Lesson 5.1: Red Flags Pertumbuhan & Klinis (`l-5-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video pembuka Modul 5, Lesson `5.1` Kursus Anti-GTM Kidomido. Lesson `5.1` adalah **rumah utama satu-satunya** dalam kursus untuk pembahasan utuh kurva pertumbuhan (**Permenkes RI No. 2 Tahun 2020** & **WHO Growth Velocity 2009 P5**), kalibrasi ruang persentil (**NICE NG75 2017**), dua kelompok *Red Flags* klinis (**Kerzner et al., 2015** & data **Jung et al., 2016** `65,5%`), batas **2 minggu**, dan triase tegas **IGD vs Dokter Spesialis Anak (Sp.A)**, disinkronkan 100% dengan [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) dan [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `5.1` · `videos/l-5-1/` (HTML: `/videos/l-5-1/index.html`, MP4: `/videos/l-5-1.mp4`, Poster: `/videos/l-5-1.jpg`, Captions: `/videos/l-5-1.vtt`) |
| **Judul & Subjudul** | **Red Flags Pertumbuhan & Klinis** (*Cara membaca kurva WHO/KMS dan mengenali tanda bahaya klinis*) |
| **Sumber MDX & Evidence** | [05-01-red-flags-pertumbuhan-klinis.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx) · [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C01`, `M5-C02`) · 10 sumber primer & pendukung terverifikasi (`kemenkes-2020-pmk2-antropometri`, `who-2009-growth-velocity`, `who-2009-weight-velocity-tables`, `nice-2017-ng75-faltering-growth`, `fkuns-kolegium-modul-gagal-tumbuh`, `kerzner-2015-feeding-difficulties`, `pergeline-2025-pfd-review`, `lee-2024-smj-feeding-problems`, `jung-2016-multidisciplinary-feeding`, `yang-2017-feeding-difficulties`) |
| **Prinsip Narasi vs Visual** | **Angka Kunci Diucapkan Langsung × Visual Kinetik Memperkuat (*Spoken Core Numbers, Kinetic Visual Depth*):** VO langsung mengucapkan seluruh angka inti secara jernih (`Permenkes Nomor 2 Tahun 2020`, `WHO 2009 P5`: `~2 kg` 0–3 bln → `~200 g` 9–12 bln → `~100 g` 12–15 bln; `NICE NG75 2017`: `1 / 2 / 3 ruang persentil` sesuai BBL `< P9 / P9–P91 / > P91` + `< P2`; `Kerzner 2015`: `7 tanda organik` + `5 tanda perilaku`; `Jung 2016`: `65,5%`; batas `2 minggu` & triase `IGD vs Sp.A`) dengan `0×` frasa "di layar". Panggung visual menampilkan kurva Buku KIA, grafik gramasi P5 penuh 5 rentang, tangga persentil, matriks 2 grup Kerzner, donat `65,5%`, dan papan triase dua jalur secara bold kinetik, lega, anti-slide PPT, dan anti-website. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Target Durasi & Frame** | **4:07** (`247 detik`, `7.410 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **545 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt)), ritme efektif tenang-protektif **~132,4 WPM** (~136 WPM bicara aktif + jeda napas antar-scene & *hold* penutup) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `5.2` |
| **Arc Emosi** | Mematahkan salah paham "tunggu garis merah Buku KIA" (`s01`) → Jernih membaca 3 pola kurva Permenkes No. 2/2020 (`s02`) → Lega memahami pelambatan biologis `2 kg → 200 g → 100 g` WHO 2009 P5 (`s03`) → Paham kalibrasi berat lahir NICE NG75 `1 / 2 / 3 ruang` (`s04`) → Terarah pada peta 2 kelompok Kerzner & `65,5%` tumpang tindih Jung (`s05`) → Cermat membedah 7 tanda organik & 5 tanda perilaku (`s06`–`s07`) → Objektif memakai *Red Flag Checker* (`s08`) → Mantap menerapkan triase tegas IGD vs Sp.A & batas 2 minggu (`s09`) → Siap masuk *Dental Home* (`s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600`–`700`, *sentence case* wajib untuk judul/kartu ≥ 4 kata; ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata seperti `MODUL 5 · 5.1`, `WHO 2009`, `NICE NG75`, `RED FLAGS`, `65,5%`, `IGD`, `TRIASE`; `font-variant-numeric: tabular-nums`) · **Poppins** (`400`–`600`) untuk daftar klinis, label grafik, & sitasi mikro (`24–28px`) |

### Palet Dominan: Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Pola Tumbuh Baik & Lanjut di Rumah** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Kelompok Perilaku & Sorotan Utama** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Garis Mendatar & Data Angka** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Kerangka Kerzner & Behavioral** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Red Flag Kritis, IGD & Rujuk Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Instrumen** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, dan tanpa garis tepi kiri (*left-border stripe*).** Seluruh visual grafik Buku KIA, batang P5 WHO 2009, tangga persentil NICE NG75, tanda klinis organik & perilaku, hingga triase IGD/Sp.A wajib menggunakan **objek flat-vector geometris murni, instrumen grafik presisi, dan ikon Lucide 2px dalam chip tint-100** dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: identitas Kidomido pojok kanan-atas (`s01`, `s10`) & thumbnail poster.
  - `illo-journal.svg`: simbol catatan objektif saat lanjut di rumah (`s08`).
  - `illo-heart.svg`: simbol ketenangan melindungi pertumbuhan anak (`s08`).
  - `illo-sprout.svg`: motif pertumbuhan sehat pada penutup (`s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `kia-redline-myth-split.svg`: grafik Buku KIA sederhana yang awalnya menyorot garis merah bawah `−2 SD` dicoret halus, lalu titik alarm dini Star Yellow menyala lebih awal di pita atas (`s01`).
  2. `kms-three-trend-curves.svg`: tiga panel grafik BB/U Buku KIA berdampingan: Panel 1 mendatar terus (`Status "T"`), Panel 2 melandai menjauhi lengkung normal, Panel 3 menurun memotong garis bawah, di atas garis referensi `−2 SD` (`s02`).
  3. `weight-increment-p5-bars.svg`: grafik batang bertangga *weight increment* 3-bulanan (`PMK 2/2020 = P5 WHO 2009`) menyorot penurunan biologis alami **`~2 kg` (0–3 bln) → `~200 g` (9–12 bln) → `~100 g` (12–15 bln)** beserta pita angka presisi Laki-Laki/Perempuan (`0–3 bln: 2.083/1.784 g`, `3–6 bln: 940/913 g`, `6–9 bln: 436/400 g`, `12–15 bln: 88/102 g`, `21–24 bln: 10/8 g`) (`s03`).
  4. `nice-ng75-centile-ladder.svg`: tangga persentil vertikal (`P2`, `P9`, `P25`, `P50`, `P75`, `P91`, `P98`) dengan 3 kartu jalur turun terkalibrasi (`BBL < P9 → ≥ 1 ruang`, `P9–P91 → ≥ 2 ruang`, `> P91 → ≥ 3 ruang`) plus pita horizontal Alert Crimson paling bawah **`Berat saat ini < P2`** (`s04`).
  5. `kerzner-two-groups-map.svg`: peta dua kelompok *Red Flags* Kerzner (2015) di kiri (`7 Organik Medis` + `5 Perilaku`) berdampingan dengan donat data **`65,5%` (55/84 anak · Jung et al., 2016)** di kanan (`s05`).
  6. `organic-redflags-7grid.svg`: matriks 7 kartu instrumen medis geometris (tanpa wajah manusia) + strip bawah 4 indikator sistemik tambahan (`Eksim berat`, `BAB berdarah`, `Demam berulang`, `Lemas dan pucat`) (`s06`).
  7. `behavioral-redflags-5cards.svg`: 5 kartu instrumen perilaku (`Fobia / penghindaran tekstur menyeluruh`, `> 30 menit penuh paksaan & konflik`, `Berhenti makan pasca-trauma`, `Mual sebelum menyentuh mulut`, `Gagal tumbuh di titik temu`) (`s07`).
  8. `redflag-checker-ui-mock.svg`: antarmuka minimalis komponen `RedFlagChecker` dua-tab (`Organik/Medis` & `Perilaku`) bercabang ke `0 tanda → Lanjut di rumah` (Teal) vs `≥ 1 tanda → Tangkap sinyal lebih awal` (Star Yellow) (`s08`).
  9. `urgency-two-tier-triage.svg`: papan triase klinis dua jalur tegas di panggung Alert Crimson: Jalur 1 **`Segera ke IGD`** (5 tanda darurat akut) vs Jalur 2 **`Jadwalkan ke Sp.A`** (kurva mendatar/turun, tanda organik/perilaku, atau **GTM tak membaik setelah 2 minggu konsisten**) (`s09`).
  10. `dental-bridge-preview.svg`: siluet lengkung gigi geometris bersih dalam cincin Teal + kartu pratinjau `Lesson 5.2 · Kesehatan gigi dan Dental Home` (`s10`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100 `52×52px`): `TrendingDown`, `Activity`, `Ruler`, `AlertTriangle`, `ShieldAlert`, `Stethoscope`, `HeartPulse`, `ClipboardCheck`, `Ambulance`, `CalendarClock`, `CheckCircle2`, `ArrowRight`, `Scale`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| *Buku KIA* | **bu-ku ka-i-a** | Lancar natural Indonesia (`s01`, `s02`) |
| *Permenkes* | **per-MEN-kes** | Peraturan Menteri Kesehatan (`s02`) |
| *weight faltering* | **WEIT FOL-te-ring** | Jelas & lembut (`s02`) |
| *WHO* | **we-ha-o** | Ejaan baku Indonesia (`s03`) |
| *NICE NG tujuh puluh lima* | **nais en-je tu-juh pu-luh li-ma** | Pedoman persentil Inggris 2017 (`s04`) |
| *Kerzner* | **KERZ-ner** | Nama penulis kerangka 2 kelompok Red Flags 2015 (`s05`) |
| *Jung* | **YUNG** | Penulis studi klinik makan 2016 (`s05`) |
| *Red Flag Checker* | **red fleg CE-ker** | Komponen interaktif di halaman bacaan (`s08`) |
| *IGD* | **i-ge-de** | Instalasi Gawat Darurat (`s09`) |
| *GTM* | **ge-te-em** | Dieja lembut (`s09`) |
| *Dental Home* | **DEN-tal HOUM** | Jembatan menuju Lesson `5.2` (`s10`) |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Dokter anak / edukator parenting yang sangat tenang, terukur, dan jernih, berbicara hangat kepada **"Bunda dan Ayah"** mengenai **"si kecil"**.
- **Tempo Target:** Bicara aktif **~136 WPM** (efektif **~132,4 WPM** termasuk jeda antar-scene), sedikit melambat (~125 WPM) saat melafalkan tangga penurunan gramasi WHO 2009 (`s03`), tiga cabang ruang persentil NICE NG75 (`s04`), dan daftar triase IGD vs Sp.A (`s09`).
- **Dinamika Emosi:**
  - `s01`–`s02`: Jernih membuka wawasan, meluruskan salah paham garis merah tanpa menakut-nakuti.
  - `s03`–`s04`: Melegakan saat memaparkan pelambatan biologis `2 kg → 200 g → 100 g`, lalu presisi dan tertata pada tiga batas persentil NICE NG75.
  - `s05`–`s07`: Terstruktur, tenang, tegas-protektif pada 7 tanda organik + 5 tanda perilaku dan data `65,5%` tumpang tindih.
  - `s08`: Ringan dan menguatkan (*"menangkap sinyal lebih awal untuk melindungi pertumbuhan anak"*).
  - `s09`: Serius, sangat jernih, tegas pada jalur IGD vs Sp.A dan batas 2 minggu, tetapi tetap anti-panik.
  - `s10`: Hangat dan mengarahkan mulus ke Lesson `5.2`.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-5-1/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text TTS-safe bebas markdown, angka mentah, dan simbol)
- **Output Wajib per Scene:** `public/videos/l-5-1/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang tenang, hangat, terukur, dan anti-panik seperti dokter anak yang menjelaskan kurva pertumbuhan dan triase klinis kepada Bunda dan Ayah. Tempo sekitar 132 sampai 136 kata per menit dengan jeda bernapas alami; perlambat halus pada angka WHO dua ribu sembilan (dua kilogram, dua ratus gram, seratus gram), ambang satu, dua, dan tiga ruang persentil NICE NG tujuh puluh lima, angka enam puluh lima koma lima persen, serta daftar kondisi IGD dan dokter spesialis anak. Lafalkan Buku KIA (bu-ku ka-i-a), weight faltering (WEIT FOL-te-ring), Kerzner (KERZ-ner), Jung (YUNG), Red Flag Checker (red fleg CE-ker), IGD (i-ge-de), GTM (ge-te-em), dan Dental Home (DEN-tal HOUM) dengan jernih."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Calm Clinical Clarity* (**86 BPM**), kunci **D Mayor** (bergeser halus ke **B Minor** lembut di `s05`–`s07` dan *low cello/strings pad* stabil di `s09`), instrumen *warm felt piano*, *muted cello pulse*, *subtle mallet tick*, dan *airy pad*.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`).
  - **Swell antar-Act (`0:44`, `1:50`, `3:02`) & Penutup (`4:01–4:07`):** Naik lembut `+3 dB`.
  - **Khusus `s09` (Alert Crimson · IGD vs Sp.A):** Perkusi berhenti total; sisakan *steady low strings pad* dan piano pelan agar rasa protektif terjaga tanpa nuansa horor atau sirene.

### Palet SFX Mikro Halus (`≤ -18 dB` relatif VO)
- `sfx_curve_draw.wav`: Sapuan pensil grafik lembut saat kurva Buku KIA & tangga persentil tergambar (`s01`, `s02`, `s04`, `-20 dB`).
- `sfx_bar_step.wav`: Ketukan kayu hangat saat batang `~2 kg → ~200 g → ~100 g` muncul (`s03`, `-18 dB`).
- `sfx_split_panel.wav`: Geseran panel presisi saat peta 2 kelompok Kerzner & donat `65,5%` terbuka (`s05`, `-19 dB`).
- `sfx_card_pop_soft.wav`: Ketukan marimba halus untuk 7 tanda organik & 5 tanda perilaku (`s06`, `s07`, `-20 dB`).
- `sfx_check_chime.wav`: Denting bersih saat *Red Flag Checker* menyala (`s08`, `-17 dB`).
- `sfx_triage_pulse.wav`: Denyut nada rendah tenang (non-sirene) di awal blok Alert Crimson (`s09`, `-18 dB`).
- `sfx_soft_whoosh.wav`: Sapuan morfik lembut antar-scene (`-20 dB`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah ini (setelah menghilangkan tag `[...]` dan penanda `**`) identik 100% karakter-demi-karakter (**545 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-1/vo-script.txt).

### [s01 · 0:00–0:21] Hook Buku KIA: Alarm Tumbuh Berbunyi Jauh Sebelum Garis Merah *(47 kata)*
[jernih, mematahkan kesalahpahaman dengan tenang] Banyak orang tua mengira grafik pertumbuhan di **Buku KIA** baru perlu diwaspadai kalau titiknya sudah jatuh menyentuh **garis merah**. Padahal, **alarm pertumbuhan** yang paling berharga justru berbunyi **jauh lebih awal** dari itu. Di pembuka **Modul lima** ini, kita belajar membaca **arah kurva dan tanda klinis** secara terukur.

### [s02 · 0:21–0:44] Tiga Pola Bahaya Kurva Buku KIA (Permenkes No. 2 Tahun 2020) *(51 kata)*
[terstruktur, hangat, jernih] Mengacu pada **Permenkes Nomor Dua Tahun Dua Ribu Dua Puluh**, pelambatan berat badan atau **weight faltering** sudah menjadi **sinyal dini** bahkan saat status gizi anak masih tampak normal. Pada **Buku KIA**, waspadai **tiga pola bahaya kurva**: garis pertumbuhan **terus mendatar**, **melandai menjauhi lengkung kurva normal**, atau **menurun memotong garis di bawahnya**.

### [s03 · 0:44–1:15] Laju Kenaikan Alami Balita (WHO 2009 Persentil 5) *(69 kata)*
[melegakan, perlambat halus pada angka] Di sisi lain, **pelambatan kenaikan berat badan balita** itu **wajar secara biologis**. Menurut standar kecepatan tumbuh **WHO tahun dua ribu sembilan** pada **persentil lima**, batas minimum kenaikan berat badan menyusut dari sekitar **dua kilogram** pada **tiga bulan pertama**, turun ke sekitar **dua ratus gram** per tiga bulan di usia **sembilan sampai dua belas bulan**, hingga sekitar **seratus gram** per tiga bulan di usia **dua belas sampai lima belas bulan**.

### [s04 · 1:15–1:50] Ambang Ruang Persentil NICE NG75 (2017) Berdasarkan Berat Lahir *(79 kata)*
[analitis jernih, teratur pada setiap cabang] Jadi membandingkan timbangan batita dengan bayi baru lahir hanya melahirkan **cemas palsu**. Bila memantau grafik persentil, **pedoman klinis Inggris NICE tahun dua ribu tujuh belas** menyesuaikan batas turun dengan **berat lahir**. Waspadai penurunan **satu ruang persentil** bila berat lahir **di bawah persentil sembilan**. Waspadai pula penurunan **dua ruang persentil** bila berat lahir di **persentil sembilan sampai sembilan puluh satu**. Jika berat lahir **di atas persentil sembilan puluh satu**, batasnya **tiga ruang persentil**, atau segera evaluasi bila berat saat ini **di bawah persentil dua**.

### [s05 · 1:50–2:14] Dua Kelompok Red Flags Kerzner (2015) & Tumpang Tindih 65,5% Jung (2016) *(53 kata)*
[tenang, terstruktur] Selain kurva pertumbuhan, kerangka klinis **Kerzner tahun dua ribu lima belas** mengelompokkan tanda bahaya makan ke dalam **dua kategori**: **tujuh tanda organik medis** dan **lima tanda perilaku**. Keduanya perlu diamati bersama karena studi **Jung tahun dua ribu enam belas** menemukan **enam puluh lima koma lima persen** anak bermasalah makan memiliki **tumpang tindih keduanya**.

### [s06 · 2:14–2:40] Kelompok A: 7 Tanda Organik Medis Kerzner + Sinyal Sistemik *(57 kata)*
[tertata, protektif namun tidak tergesa] Di kelompok **tujuh tanda organik**, perhatikan **kesulitan menelan**, **tersedak atau batuk berulang saat menelan**, **nyeri saat makan** seperti menangis sambil melengkungkan punggung, **muntah berulang atau diare kronis**, **napas berbunyi atau sesak**, **keterlambatan tumbuh kembang**, hingga **gagal tumbuh**. Waspadai pula sinyal sistemik seperti **eksim berat**, **buang air besar berdarah**, **demam berulang**, atau anak tampak **sangat lemas dan pucat**.

### [s07 · 2:40–3:02] Kelompok B: 5 Tanda Perilaku Kerzner *(49 kata)*
[empatik namun tegas] Di kelompok **lima tanda perilaku**, amati **fobia makan ekstrem** atau **penghindaran tekstur menyeluruh**, sesi makan selalu **lewat tiga puluh menit penuh paksaan dan konflik**, **berhenti makan mendadak setelah trauma** seperti tersedak hebat atau rawat inap, **langsung mual sebelum makanan menyentuh mulut**, serta **gagal tumbuh** di titik temu kedua kelompok.

### [s08 · 3:02–3:21] Skrining Objektif di Halaman Ini: Red Flag Checker *(42 kata)*
[hangat, melegakan] Ubah rasa ragu menjadi pengamatan yang jernih lewat **Red Flag Checker** di halaman ini. Bila **nol tanda tercentang**, lanjutkan pola makan di rumah dengan tenang. Bila **minimal satu tanda tercentang**, artinya Bunda dan Ayah **menangkap sinyal lebih awal** untuk melindungi pertumbuhan anak.

### [s09 · 3:21–3:48] Triase Tegas Dua Jalur: IGD vs Dokter Spesialis Anak & Batas 2 Minggu *(60 kata)*
[serius, jernih, tegas-protektif, sedikit melambat pada butir IGD] Terapkan **pembagian triase dua jalur** ini secara tegas. **Segera ke IGD** bila si kecil mengalami **sesak napas**, **tampak membiru**, **tersedak akut**, **muntah menyemprot disertai tanda dehidrasi** seperti jarang pipis, atau tampak **lemas ekstrem**. [jeda 0.4s] **Jadwalkan pemeriksaan ke dokter spesialis anak** bila **kurva mendatar atau turun**, muncul **tanda organik maupun perilaku**, atau **GTM tak membaik setelah dua minggu** penerapan konsisten di rumah.

### [s10 · 3:48–4:07] Penutup & Jembatan ke Lesson 5.2 (Dental Home) *(38 kata)*
[hangat, mantap] Dengan **patokan kurva, tanda klinis, dan jalur triase** yang jelas, langkah di rumah tidak lagi digerakkan rasa takut. Berikutnya di **Lesson lima titik dua**, kita menengok pemicu fisik yang sering luput di mulut: **kesehatan gigi dan Dental Home**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy → `s02` Off-white → `s03` Deep Teal → `s04` Off-white → `s05` Dark Navy → `s06` Off-white → `s07` Deep Slate → `s08` Off-white → `s09` Alert Crimson Deep → `s10` Dark Navy.
> *(0 permukaan sama berurutan, ≥ 2 lapis tiap scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` · Hook Buku KIA: Alarm Tumbuh Berbunyi Jauh Sebelum Garis Merah
- **Timing & Act:** `0:00–0:21` (`21s` · frame `0–630`) · Act 1: Membaca Alarm Dini Pertumbuhan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.20`) kiri-bawah + **Star Yellow** `#FCBF10` (`opacity 0.14`) kanan-atas + grid grafik halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `05.1 · KIA` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas (`x: 1740, y: 80`): `logo-mark.svg` (`56×56px`).
  - Atas (`y: 110`): pill `MODUL 5 · 5.1` (`#12977A`, teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Red Flags pertumbuhan dan tanda bahaya klinis`**.
  - Tengah (`y: 330–840`): `kia-redline-myth-split.svg`: kurva Buku KIA gelap-bersih menampilkan garis merah bawah `−2 SD` yang awalnya berkedip lalu dicoret halus `"Jangan tunggu garis merah"`, sementara pita Star Yellow di atasnya menyala kuat bertuliskan **`Alarm pertumbuhan berbunyi jauh lebih awal`**.
- **Visual Hero:** `kia-redline-myth-split.svg` yang menggeser perhatian dari dasar garis merah ke titik belok dini di pita atas.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"grafik pertumbuhan di Buku KIA baru perlu diwaspadai kalau titiknya sudah jatuh menyentuh garis merah"* → Garis merah `−2 SD` menyala di dasar grafik lalu dicoret halus.
  - Saat VO: *"alarm pertumbuhan yang paling berharga justru berbunyi jauh lebih awal dari itu"* → Titik alarm Star Yellow menyala terang jauh di atas garis merah.
  - Saat VO: *"Di pembuka Modul lima ini, kita belajar membaca arah kurva dan tanda klinis secara terukur"* → Pill `MODUL 5 · 5.1` & slab judul mengunci bersama 2 chip (`Arah kurva KIA`, `Tanda klinis`).
- **Detail Visual Pelengkap:** 3 chip peta mikro di kaki bawah (`PMK No. 2/2020 & WHO 2009` · `NICE NG75` · `2 Grup Kerzner & Triase`).
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (hook pembuka Modul 5).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.03`. **Transisi keluar (`20.2s–21.0s`):** kurva KIA di tengah membelah menjadi 3 panel grafik berdampingan di kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + muted cello `86 BPM`; `sfx_curve_draw`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` · Tiga Pola Bahaya Kurva Buku KIA (Permenkes No. 2 Tahun 2020)
- **Timing & Act:** `0:21–0:44` (`23s` · frame `630–1320`) · Act 1: Tiga Pola Kurva Buku KIA
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Grid milimeter KMS halus `#E8EBF2` (`opacity 0.65`) + pita referensi bawah `#FDECEC` (`−2 SD`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PMK 2/2020` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 94`): slab pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Tiga pola bahaya kurva Buku KIA (Permenkes No. 2/2020)`**.
  - Tengah (`y: 245–865`): `kms-three-trend-curves.svg` (3 kartu vertikal sejajar `520×580px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (Border `#FCBF10`, chip `#FFF2C7`):** **`01 · Garis terus mendatar`** *(Status "T" / tidak naik berturut-turut, bahkan di atas −2 SD)*.
    2. **Kartu 2 (Border `#E5483F`, chip `#FFE4E0`):** **`02 · Melandai menjauhi lengkung normal`** *(kecepatan tumbuh mulai seret)*.
    3. **Kartu 3 (Border `#D93B3B`, chip `#FDECEC`):** **`03 · Menurun memotong garis di bawahnya`** *(potong garis Z-score / turun tajam)*.
- **Visual Hero:** 3 animasi *stroke-dashoffset* menggambar titik bulanan yang membentuk garis datar, melandai, dan menurun di atas referensi `−2 SD`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Permenkes Nomor Dua Tahun Dua Ribu Dua Puluh, pelambatan berat badan atau weight faltering sudah menjadi sinyal dini"* → Header & badge `Weight faltering = sinyal dini` menyala.
  - Saat VO: *"garis pertumbuhan terus mendatar"* → Kurva Kartu 1 tergambar datar di atas pita hijau.
  - Saat VO: *"melandai menjauhi lengkung kurva normal"* → Kurva Kartu 2 melandai menjauh dari garis referensi putus-putus.
  - Saat VO: *"menurun memotong garis di bawahnya"* → Kurva Kartu 3 patah turun memotong garis Z-score.
- **Detail Visual Pelengkap:** Garis putus-putus `BB/U < −2 SD (garis merah)` di dasar setiap panel menegaskan sinyal dini terjadi sebelum gizi kurang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Permenkes RI No. 2 Tahun 2020 (hal. 66) · Standar Antropometri Anak` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`43.2s–44.0s`):** titik-titik bulanan Kartu 2 meluas menjadi batang bertangga di panggung Deep Teal `s03`.
- **Cue Musik & SFX:** 3× `sfx_curve_draw`; *music swell* `+2 dB` masuk `s03`.

---

### Scene `s03` · Laju Kenaikan Alami Balita (WHO 2009 Persentil 5)
- **Timing & Act:** `0:44–1:15` (`31s` · frame `1320–2250`) · Act 2: Kecepatan Tumbuh Biologis & Persentil
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola titik halus `#12977A` + halo gelap `#0F1A30` (`opacity 0.28`) di sudut kiri-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `WHO 2009` (`Fredoka 700 tabular-nums`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 88`): pill `#D5F1E8` teks `#0E7C64`: `WHO 2009 · P5` + slab miring `-2deg` `#FFFFFF` teks `#1A2744`: **`Laju kenaikan berat badan melambat alami sesuai usia`**.
  - Tengah (`y: 255–885`): `weight-increment-p5-bars.svg` (kartu instrumen putih besar `1660×605px`, `rx: 24px`, border keliling `2px` `#D5F1E8`):
    - **3 Batang Hero Bertangga (Fredoka 700 `tabular-nums`):**
      1. **`0–3 bulan`**: **`~2 kg`** *(P5 presisi: `2.083 g L / 1.784 g P`)*.
      2. **`9–12 bulan`**: **`~200 g`** *per 3 bulan (melandai alami di akhir tahun pertama)*.
      3. **`12–15 bulan`**: **`~100 g`** *per 3 bulan (P5 presisi: `88 g L / 102 g P`)*.
    - **Pita Referensi Presisi Tabel PMK 2/2020 = P5 WHO (2009) (`y: 745`, tint `#F6F7F4`):** `0–3 bln: 2.083/1.784 g` · `3–6 bln: 940/913 g` · `6–9 bln: 436/400 g` · `12–15 bln: 88/102 g` · `21–24 bln: 10/8 g` *(L / P)*.
- **Visual Hero:** Batang bertangga menurun tajam dari `~2 kg` ke `~200 g` lalu `~100 g` yang melegakan ekspektasi orang tua batita.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"WHO tahun dua ribu sembilan pada persentil lima"* → Pill `WHO 2009 · P5` & catatan kesetaraan `PMK 2/2020 = P5 WHO 2009` menyala.
  - Saat VO: *"sekitar dua kilogram pada tiga bulan pertama"* → Batang 1 (`~2 kg · 2.083/1.784 g`) melesat tinggi.
  - Saat VO: *"sekitar dua ratus gram per tiga bulan di usia sembilan sampai dua belas bulan"* → Batang 2 (`~200 g / 3 bln`) menyala.
  - Saat VO: *"sekitar seratus gram per tiga bulan di usia dua belas sampai lima belas bulan"* → Batang 3 (`~100 g · 88/102 g`) & pita 5 rentang presisi menyala rapi.
- **Detail Visual Pelengkap:** Pita tabel bawah menampilkan lengkap seluruh 5 interval Laki-Laki dan Perempuan dari Tabel 17 Permenkes RI No. 2/2020 & WHO (2009).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: WHO Child Growth Velocity Standards (12 Nov 2009, P5) = Permenkes RI No. 2/2020 (Tabel 17–19)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus naik. **Transisi keluar (`1:14.2–1:15.0`):** sumbu vertikal kiri berputar menjadi tangga persentil di kanvas Off-white `s04`.
- **Cue Musik & SFX:** 3× `sfx_bar_step`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` · Ambang Ruang Persentil NICE NG75 (2017) Berdasarkan Berat Lahir
- **Timing & Act:** `1:15–1:50` (`35s` · frame `2250–3300`) · Act 2: Kalibrasi Berat Lahir (NICE NG75)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pita horizontal persentil halus `#E8EBF2` (`opacity 0.55`: `P2 · P9 · P25 · P50 · P75 · P91 · P98`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NICE NG75` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Atas (`y: 90`): pill `#E8EBF2` teks `#45557A`: `NICE NG75` + slab miring `-2deg` Navy `#1A2744` teks `#FFFFFF`: **`Batas penurunan ruang persentil sesuai berat lahir (2017)`**.
  - Tengah (`y: 245–745`): `nice-ng75-centile-ladder.svg` (3 kartu vertikal sejajar `520×475px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu 1 (Border `#FF5757`, chip `#FFE4E0`):** Berat lahir **`< P9`** → panah turun 1 tangga → **`≥ 1 ruang persentil`** (`#E5483F`).
    2. **Kartu 2 (Border `#FCBF10`, chip `#FFF2C7`):** Berat lahir **`P9 sampai P91`** → panah turun 2 tangga → **`≥ 2 ruang persentil`** (`#C99300`).
    3. **Kartu 3 (Border `#5B6B8F`, chip `#E8EBF2`):** Berat lahir **`> P91`** → panah turun 3 tangga → **`≥ 3 ruang persentil`** (`#45557A`).
  - Bawah (`y: 785–910`): Banner lebar horizontal penuh (`#FDECEC`, border keliling `2px` `#D93B3B`, `rx: 20px`) + chip `AlertTriangle`: **`Batas mutlak: berat saat ini di bawah persentil 2 (< P2), berapa pun berat lahirnya`**.
- **Visual Hero:** 3 tangga ruang persentil teranimasi sinkron tiap ucapan cabang + lantai mutlak `< P2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"membandingkan timbangan batita dengan bayi baru lahir hanya melahirkan cemas palsu"* → Pill penenang singkat meredup masuk ke header `NICE NG75 (2017)`.
  - Saat VO: *"penurunan satu ruang persentil bila berat lahir di bawah persentil sembilan"* → Kartu 1 (`< P9 → ≥ 1 ruang`) menyala.
  - Saat VO: *"dua ruang persentil bila berat lahir di persentil sembilan sampai sembilan puluh satu"* → Kartu 2 (`P9–P91 → ≥ 2 ruang`) menyala.
  - Saat VO: *"berat lahir di atas persentil sembilan puluh satu, batasnya tiga ruang persentil"* → Kartu 3 (`> P91 → ≥ 3 ruang`) menyala.
  - Saat VO: *"berat saat ini di bawah persentil dua"* → Banner Alert Crimson `< P2` di bawah mengunci terang.
- **Detail Visual Pelengkap:** Definisi mikro `Ruang persentil (centile space) = jarak antar-garis kurva utama` tampil bersih di pojok atas tangga.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: NICE Guideline NG75 (2017, Recommendations 1.2) · Faltering growth` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Zoom halus `scale 1.00→1.02`. **Transisi keluar (`1:49.2–1:50.0`):** banner `< P2` membelah vertikal seperti tirai membuka Dark Navy `s05`.
- **Cue Musik & SFX:** 3× `sfx_curve_draw`; *music swell* + shift harmoni masuk Act 3 (`s05`).

---

### Scene `s05` · Dua Kelompok Red Flags Kerzner (2015) & Tumpang Tindih 65,5% Jung (2016)
- **Timing & Act:** `1:50–2:14` (`24s` · frame `3300–4020`) · Act 3: Dua Kelompok Red Flags Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#0F1A30`.
  - Lapis 2: Glow **Kidomido Red** `#FF5757` (`opacity 0.14`) kiri + **Star Yellow** `#FCBF10` (`opacity 0.14`) kanan + grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `65,5%` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` `#FCBF10` teks `#1A2744`: **`Dua kelompok tanda bahaya klinis (Kerzner, 2015)`**.
  - Kiri (`x: 120–1060, y: 240–890`): `kerzner-two-groups-map.svg` (2 blok arsitektur bertumpuk `#1A2744`, `rx: 22px`, border keliling `2px` `#12977A`):
    - Blok Atas (`#FDECEC` teks `#B82B2B`): **`Kelompok A · 7 tanda organik medis`** *(+ 4 sinyal sistemik)*.
    - Blok Bawah (`#FFE4E0` teks `#E5483F`): **`Kelompok B · 5 tanda perilaku`** *(fobia tekstur, konflik, trauma, mual, FTT)*.
    - Pita Titik Temu (`#FCBF10` teks `#1A2744`): `Titik temu: Gagal tumbuh (Weight faltering / FTT)`.
  - Kanan (`x: 1110–1800, y: 240–890`): Kartu data `#1A2744` (`rx: 24px`, border keliling `2px` `#FCBF10`) dengan diagram donat animasi **`65,5%`** (`55 dari 84 anak · Jung et al., 2016`) bertuliskan **`Memiliki tumpang tindih organik dan perilaku`**.
- **Visual Hero:** Peta 2 kelompok Kerzner di kiri yang mengisi diagram donat `65,5%` di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kerangka klinis Kerzner tahun dua ribu lima belas mengelompokkan tanda bahaya makan ke dalam dua kategori: tujuh tanda organik medis dan lima tanda perilaku"* → Blok A (`7 organik`) dan Blok B (`5 perilaku`) terbuka tegas.
  - Saat VO: *"studi Jung tahun dua ribu enam belas menemukan enam puluh lima koma lima persen anak bermasalah makan memiliki tumpang tindih keduanya"* → Cincin donat kanan menyapu dari `0%` ke **`65,5%`** bersama label `55/84 anak · Jung (2016)`.
- **Detail Visual Pelengkap:** Label sumber mikro `Pediatrics 2015 (PMID 25560449) · Ann Rehabil Med 2016 (PMC5012981)` tersemat bersih di kartu.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics (2015); Jung et al., Ann Rehabil Med (2016, n = 84)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus kanan lalu kiri. **Transisi keluar (`2:13.2–2:14.0`):** Blok A (`7 tanda organik medis`) membesar memenuhi layar menjadi Off-white `s06`.
- **Cue Musik & SFX:** `sfx_split_panel`; nada halus naik pada donat `65,5%`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` · Kelompok A: 7 Tanda Organik Medis Kerzner + Sinyal Sistemik
- **Timing & Act:** `2:14–2:40` (`26s` · frame `4020–4800`) · Act 3: Bedah Kelompok A (Organik Medis)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid halus `#FDECEC` (`opacity 0.7`) + halo sudut kanan-atas `#FFE4E0` (`opacity 0.45`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ORGANIK` (`Fredoka 700`, `240px`, `#D93B3B`, `opacity 0.06`).
  - Header (`y: 88`): slab pill miring `-2deg` Alert Crimson `#D93B3B` teks `#FFFFFF`: **`Kelompok A · Tujuh tanda organik medis (Kerzner, 2015)`**.
  - Tengah (`y: 215–770`): `organic-redflags-7grid.svg` (7 kartu modular putih `rx: 20px`, border keliling `1.8px` `#D93B3B`, nol left-border stripe, tersusun 4 atas + 3 bawah terpusat):
    1. **`01 · Kesulitan menelan`** *(Disfagia)*.
    2. **`02 · Tersedak atau batuk berulang`** *(Tanda aspirasi)*.
    3. **`03 · Nyeri saat makan`** *(Menangis / melengkungkan punggung)*.
    4. **`04 · Muntah berulang atau diare kronis`**.
    5. **`05 · Napas berbunyi atau sesak`** *(Stridor / kardiorespirasi kronis)*.
    6. **`06 · Keterlambatan tumbuh kembang`**.
    7. **`07 · Gagal tumbuh`** *(Weight faltering / FTT)*.
  - Bawah (`y: 805–920`): Kartu pendamping putih (border keliling `1.8px` `#5B6B8F`, `rx: 18px`): **`+ Sinyal sistemik (Lee 2024; Yang 2017)`** → `Eksim berat · BAB berdarah · Demam berulang · Sangat lemas dan pucat`.
- **Visual Hero:** 7 kartu organik menyala berurutan sinkron per gejala dengan *progressive spotlight*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kesulitan menelan, tersedak atau batuk berulang saat menelan, nyeri saat makan seperti menangis sambil melengkungkan punggung"* → Kartu `01`, `02`, `03` pop-in berurutan.
  - Saat VO: *"muntah berulang atau diare kronis, napas berbunyi atau sesak, keterlambatan tumbuh kembang, hingga gagal tumbuh"* → Kartu `04`, `05`, `06`, `07` menyala presisi sesuai urutan ucapan.
  - Saat VO: *"eksim berat, buang air besar berdarah, demam berulang, atau anak tampak sangat lemas dan pucat"* → Strip sistemik bawah meluncur halus & 4 chip menyala.
- **Detail Visual Pelengkap:** Istilah klinis pendamping (`Disfagia`, `Aspirasi`, `Odynophagia`, `Stridor`) hadir mikro di tiap kartu untuk catatan konsultasi.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al. (2015); Yang (2017, PMC5752637); Lee et al. (2024, PMC11698276)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift lambat `scale 1.00→1.02`. **Transisi keluar (`2:39.2–2:40.0`):** Kartu `07 · Gagal tumbuh` bergerak menjadi jembatan membalik latar ke Deep Slate `s07`.
- **Cue Musik & SFX:** 7× `sfx_card_pop_soft`; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` · Kelompok B: 5 Tanda Perilaku Kerzner
- **Timing & Act:** `2:40–3:02` (`22s` · frame `4800–5460`) · Act 3: Bedah Kelompok B (Perilaku & Interaksi)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Slate** `#45557A`.
  - Lapis 2: Radial glow **Kidomido Red** `#FF5757` (`opacity 0.16`) kanan-bawah + grid tipis `#5B6B8F`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PERILAKU` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 88`): slab pill miring `-2deg` Kidomido Red `#FF5757` teks `#FFFFFF`: **`Kelompok B · Lima tanda perilaku makan (Kerzner, 2015)`**.
  - Tengah (`y: 225–910`): `behavioral-redflags-5cards.svg` (5 kartu horizontal lebar bersih `#FFFFFF`, `rx: 20px`, border keliling `1.8px` `#FFE4E0`, nol left-border stripe):
    1. **`01 · Fobia makan ekstrem atau penghindaran tekstur menyeluruh`** *(Food fixation)*.
    2. **`02 · Sesi makan selalu lewat 30 menit penuh paksaan dan konflik`** *(Noxious / forceful feeding)*.
    3. **`03 · Berhenti makan mendadak setelah trauma`** *(Tersedak hebat atau rawat inap · Abrupt cessation)*.
    4. **`04 · Langsung mual sebelum makanan menyentuh mulut`** *(Anticipatory gagging)*.
    5. **`05 · Gagal tumbuh di titik temu kedua kelompok`** *(Weight faltering / FTT · chip Navy `#1A2744` teks `#FCBF10`)*.
- **Visual Hero:** 5 kartu perilaku bertumpuk lega dengan *spotlight* lembut dan sorotan Star Yellow pada kartu `05` sebagai titik temu kedua kelompok.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"fobia makan ekstrem atau penghindaran tekstur menyeluruh"* → Kartu `01` menyala.
  - Saat VO: *"sesi makan selalu lewat tiga puluh menit penuh paksaan dan konflik"* → Kartu `02` menyala.
  - Saat VO: *"berhenti makan mendadak setelah trauma seperti tersedak hebat atau rawat inap"* → Kartu `03` menyala.
  - Saat VO: *"langsung mual sebelum makanan menyentuh mulut"* → Kartu `04` menyala.
  - Saat VO: *"gagal tumbuh di titik temu kedua kelompok"* → Kartu `05` menyala dengan pita titik temu Navy–Star Yellow.
- **Detail Visual Pelengkap:** Padanan istilah internasional (`Food fixation`, `Noxious feeding`, `Abrupt cessation`, `Anticipatory gagging`, `FTT`) hadir rapi di sisi kanan tiap baris.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics (2015); Jung et al. (2016); Lee et al. (2024)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah. **Transisi keluar (`3:01.2–3:02.0`):** kelima kartu merapat menjadi antarmuka `Red Flag Checker` di kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** 5× `sfx_card_pop_soft`; *music swell* `+2 dB` masuk Act 4 (`s08`).

---

### Scene `s08` · Skrining Objektif di Halaman Ini: Red Flag Checker
- **Timing & Act:** `3:02–3:21` (`19s` · frame `5460–6030`) · Act 4: Skrining Mandiri & Dua Jalur Triase
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.55`) kiri + **Star Yellow Tint** `#FFF2C7` (`opacity 0.45`) kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CHECKER` (`Fredoka 700`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header (`y: 92`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`Red Flag Checker · Pengamatan jernih di halaman ini`**.
  - Tengah-atas (`y: 230–410`): `redflag-checker-ui-mock.svg` (antarmuka 2 tab `Tab A · 7 Organik + 4 Sistemik` & `Tab B · 5 Perilaku`, kartu putih `1120×170px`, `rx: 22px`, border keliling `1.8px` `#5B6B8F`).
  - Tengah-bawah (`y: 465–910`): 2 kartu jalur hasil berdampingan (`790×420px`, `rx: 24px`, nol left-border stripe):
    - **Kiri (Border `2px` `#12977A`, chip `CheckCircle2`):** **`0 tanda tercentang`** → *"Lanjutkan pola makan di rumah dengan tenang"* + `illo-journal.svg` (`Feeding Rules · sDOR · Food Journal`).
    - **Kanan (Border `2px` `#FCBF10`, chip `Scale`):** **`≥ 1 tanda tercentang`** → *"Berhasil menangkap sinyal lebih awal untuk melindungi pertumbuhan anak"* + `illo-heart.svg` → panah **`Lanjut ke triase dua jalur`**.
- **Visual Hero:** Dua kartu cabang tenang yang menggeser rasa ragu menjadi pengamatan jernih.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"pengamatan yang jernih lewat Red Flag Checker di halaman ini"* → Antarmuka 2-tab di atas menyala.
  - Saat VO: *"nol tanda tercentang, lanjutkan pola makan di rumah dengan tenang"* → Kartu Kiri Teal menyala.
  - Saat VO: *"minimal satu tanda tercentang, artinya Bunda dan Ayah menangkap sinyal lebih awal untuk melindungi pertumbuhan anak"* → Kartu Kanan Star Yellow menyala hangat.
- **Detail Visual Pelengkap:** Tag mikro `Tersedia interaktif tepat di bawah bacaan Lesson 5.1`.
- **Sitasi Mikro (`source_on_screen`):** `Komponen Red Flag Checker disusun mengikuti 2 kelompok Kerzner et al. (2015)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mendekat ke kartu kanan. **Transisi keluar (`3:20.2–3:21.0`):** panah `Triase dua jalur` membelah diagonal membuka panggung Alert Crimson Deep `s09`.
- **Cue Musik & SFX:** `sfx_check_chime`; perkusi musik berhenti lembut masuk `s09`.

---

### Scene `s09` · Triase Tegas Dua Jalur: IGD vs Dokter Spesialis Anak & Batas 2 Minggu
- **Timing & Act:** `3:21–3:48` (`27s` · frame `6030–6840`) · Act 4: Rumah Utama Triase IGD vs Sp.A & Batas 2 Minggu
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris tipis `#D93B3B` (`opacity 0.35`) + 2 papan triase putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TRIASE` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 85`): pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `ShieldAlert`: **`Pembagian triase dua jalur: IGD vs dokter spesialis anak`**.
  - Tengah (`y: 215–915`): `urgency-two-tier-triage.svg` (2 papan putih simetris `800×680px`, `#FFFFFF`, `rx: 24px`, border keliling `2.2px` `#FDECEC`, nol left-border stripe):
    - **Papan Kiri · Jalur Darurat (badge `#D93B3B` teks `#FFFFFF` + ikon `Ambulance`):** **`Segera ke IGD`**
      1. **Sesak napas** atau kesulitan bernapas.
      2. **Tampak membiru** (*sianosis*).
      3. **Tersedak akut**.
      4. **Muntah menyemprot** + tanda dehidrasi (*jarang pipis, lemas, tanpa air mata*).
      5. **Lemas ekstrem** / tidak responsif.
    - **Papan Kanan · Jalur Terjadwal (badge `#1A2744` teks `#FCBF10` + ikon `Stethoscope`):** **`Jadwalkan ke Dokter Spesialis Anak (Sp.A)`**
      1. **Kurva mendatar atau turun** (*PMK 2/2020 · WHO 2009 P5 · NICE NG75*).
      2. **Muncul tanda organik maupun perilaku** *(Kerzner, 2015)*.
      3. **GTM tak membaik setelah 2 minggu** penerapan konsisten di rumah *(batas evaluasi PFD Goday, 2019)*.
- **Visual Hero:** Dua papan triase berkontras tajam dengan sorotan bergantian antara 5 kondisi IGD dan 3 kriteria Sp.A termasuk batas **2 minggu**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Segera ke IGD bila si kecil mengalami sesak napas, tampak membiru, tersedak akut, muntah menyemprot disertai tanda dehidrasi seperti jarang pipis, atau tampak lemas ekstrem"* → Papan Kiri menyala penuh & 5 butir muncul berurutan sinkron.
  - Saat VO: *"Jadwalkan pemeriksaan ke dokter spesialis anak bila kurva mendatar atau turun, muncul tanda organik maupun perilaku, atau GTM tak membaik setelah dua minggu penerapan konsisten di rumah"* → *Spotlight* beralih ke Papan Kanan & 3 butir terkunci dengan badge Star Yellow **`2 MINGGU`**.
- **Detail Visual Pelengkap:** Penanda mikro di bawah Papan Kiri `Termasuk BAB berdarah banyak atau demam tinggi dengan anak tidak responsif`.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan klinis: Permenkes RI No. 2/2020; NICE NG75 (2017); Kerzner et al. (2015); Goday et al. (2019)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera sangat stabil (`scale 1.00→1.015`). **Transisi keluar (`3:47.2–3:48.0`):** kedua papan triase berputar 3D flip membuka panggung penutup Dark Navy `s10`.
- **Cue Musik & SFX:** *Steady low strings pad*; `sfx_triage_pulse` halus di awal (non-sirene); *warm D-Major swell* masuk `s10`.

---

### Scene `s10` · Penutup & Jembatan ke Lesson 5.2 (Dental Home)
- **Timing & Act:** `3:48–4:07` (`19s` · frame `6840–7410`) · Act 4: Penutup & Jembatan Lesson 5.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#1A2744`.
  - Lapis 2: Dual warm glow lembut **Teal** `#12977A` (`opacity 0.22`) + **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `05.2` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 165–450`): `illo-sprout.svg` + 3 chip patokan terkunci sejajar: **`Kurva KIA & NICE NG75`** · **`2 grup Kerzner`** · **`Triase IGD vs Sp.A`**.
  - Tengah-bawah (`y: 515–855`): `dental-bridge-preview.svg`: kartu pratinjau lebar `#0F1A30` (`border 2px solid #FCBF10`, `rx: 26px`) bertajuk **`Berikutnya · Lesson 5.2: Kesehatan gigi dan Dental Home`** *(pemicu fisik yang sering luput di rongga mulut · Sp.KGA)*.
- **Visual Hero:** Lengkung gigi geometris bersih dalam cincin Teal bersinar hangat pada kartu pratinjau Lesson `5.2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"patokan kurva, tanda klinis, dan jalur triase yang jelas, langkah di rumah tidak lagi digerakkan rasa takut"* → 3 chip patokan atas menyala berurutan.
  - Saat VO: *"Lesson lima titik dua, kita menengok pemicu fisik yang sering luput di mulut: kesehatan gigi dan Dental Home"* → Kartu `Lesson 5.2` bersinar terang bersama ikon lengkung gigi.
- **Detail Visual Pelengkap:** Chip mikro di kaki kartu `Dental Home ≤ 12 bulan · AAPD (2025/2026) · Evaluasi Sp.KGA` + `Isi Red Flag Checker & kuis 5 soal di bawah`.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup & jembatan ke Lesson `5.2`).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:07`.
- **Cue Musik & SFX:** *Warm D-Major chord resolve* meluruh bersih di `4:07`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| **3 pola bahaya kurva Buku KIA** (terus mendatar, melandai menjauhi lengkung normal, atau menurun memotong garis bawah) & *weight faltering* muncul sebelum garis merah (`−2 SD`) | Ya | `kemenkes-2020-pmk2-antropometri` hal. 66 (`pedoman`), `fkuns-kolegium-modul-gagal-tumbuh` | Diucapkan langsung di VO & divisualkan pada 3 grafik kurva |
| **Laju kenaikan alami P5 WHO (2009) = PMK No. 2/2020**: `~2 kg` (0–3 bln) → `~200 g/3 bln` (9–12 bln) → `~100 g/3 bln` (12–15 bln) | Ya | `who-2009-growth-velocity` (`12 Nov 2009`), `who-2009-weight-velocity-tables`, `kemenkes-2020-pmk2-antropometri` Tabel 17 | VO menyebut angka pembulatan ramah telinga; pita bawah grafik menampilkan presisi gramasi L/P (`2.083/1.784 g`, `940/913 g`, `436/400 g`, `88/102 g`, `10/8 g`) |
| **NICE NG75 (2017)**: turun `≥ 1 ruang` (`BBL < P9`), `≥ 2 ruang` (`P9–P91`), `≥ 3 ruang` (`> P91`), atau `BB saat ini < P2` | Ya | `nice-2017-ng75-faltering-growth` Rec 1.2 (`pedoman`) | Keempat ambang diucapkan langsung di VO & tampil di tangga persentil |
| **Kerzner et al. (2015)**: **7 tanda organik medis** (+ 4 sistemik) & **5 tanda perilaku**; **Jung et al. (2016)**: **`65,5%`** (`55/84 anak`) tumpang tindih keduanya | Ya | `kerzner-2015-feeding-difficulties`, `jung-2016-multidisciplinary-feeding`, `yang-2017-feeding-difficulties`, `lee-2024-smj-feeding-problems` | Seluruh kelompok & angka `65,5%` diucapkan langsung di VO |
| **Rumah utama batas 2 minggu & Triase 2 jalur (IGD vs Sp.A)** | Ya | `kemenkes-2020-pmk2-antropometri`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus` | Tegas, tenang, anti-panik |

### Daftar Larangan (Do Not Say / Do Not Show · Kepatuhan Wajib 100%)
1. **Dilarang** memasukkan blok teks legal atau catatan edukasi di VO maupun layar video (catatan medis cukup tampil tekstual di halaman bacaan MDX).
2. **Dilarang** menulis atau mengucapkan *"WHO Growth Velocity 2006"*; tahun terbit resmi WHO adalah **2009** (`12 November 2009`).
3. **Dilarang** melabeli datar *"8 Red Flags menurut Kerzner (2015)"*; selalu gunakan **2 kelompok Kerzner (2015)** (7 organik medis + 5 perilaku).
4. **Dilarang** menyederhanakan penurunan persentil menjadi "selalu 2 garis" tanpa kalibrasi berat lahir **NICE NG75 (2017)** (`≥ 1 ruang` bila `BBL < P9`).
5. **Dilarang** memakai nada menakut-nakuti, efek sirene/horor, merek komersial, maskot, wajah manusia, emoji, generative raster image, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-5-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Alert Crimson lembut `#D93B3B` (`opacity 0.18`) di kanan-atas, plus teks hantu `P5` (`Fredoka 700`, `360px`, `opacity 0.06`).
- **Zona Kiri (`x: 110–1010`):**
  - Pill atas: `MODUL 5 · 5.1` (Teal `#12977A`, teks putih).
  - Judul utama (`Fredoka 700`, `92px`, 3 baris, *sentence case*):
    - Baris 1: **`Red Flags`** (`#FCBF10`)
    - Baris 2: **`pertumbuhan`** (`#FFFFFF`)
    - Baris 3: **`dan klinis anak`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FDECEC` fill, `#B82B2B` teks): `Kurva KIA · WHO 2009 · NICE NG75 · IGD vs Sp.A`.
- **Zona Kanan (`x: 1050–1810`):** Kartu grafik 3-pola kurva Buku KIA (`Mendatar`, `Melandai`, `Turun Z-score`) berdampingan dengan lencana triase `IGD vs Sp.A`.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp>` untuk `content/modul-05/05-01-red-flags-pertumbuhan-klinis.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Tanda Bahaya Pertumbuhan (Weight Faltering)` | `<Timestamp t="0:21" label="Tiga Pola Bahaya Kurva Buku KIA (Permenkes No. 2/2020)" />` | Sebelum penjelasan Kacamata A |
| `### Kacamata A: Buku KIA / KMS Indonesia` (Tabel P5) | `<Timestamp t="0:44" label="Laju Kenaikan Alami Balita (WHO 2009 P5: 2 kg → 200 g → 100 g)" />` | Sebelum tabel 5 rentang Laki-Laki & Perempuan |
| `### Kacamata B: Kurva Persentil Internasional (NICE NG75, 2017)` | `<Timestamp t="1:15" label="Ambang 1, 2, dan 3 Ruang Persentil NICE NG75 (2017)" />` | Sebelum rincian `≥ 1 / ≥ 2 / ≥ 3 ruang` & `< P2` |
| `## 2. Tanda Bahaya Klinis Menurut Kerzner (2015)` | `<Timestamp t="1:50" label="2 Kelompok Kerzner (2015) & 65,5% Tumpang Tindih Jung (2016)" />` | Sebelum penjelasan Kelompok A & B |
| `### Kelompok A: 7 Tanda Bahaya Organik / Medis` | `<Timestamp t="2:14" label="7 Tanda Organik Medis Kerzner dan Sinyal Sistemik" />` | Sebelum daftar 7 tanda organik |
| `### Kelompok B: 5 Tanda Bahaya Perilaku & Interaksi` | `<Timestamp t="2:40" label="5 Tanda Perilaku Kerzner dan Titik Temu Gagal Tumbuh" />` | Sebelum daftar 5 tanda perilaku |
| `## 3. Skrining Mandiri dengan Red Flag Checker` | `<Timestamp t="3:02" label="Skrining Objektif Menggunakan Red Flag Checker" />` | Sebelum komponen `<RedFlagChecker />` |
| `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:21" label="Triase Tegas IGD vs Dokter Spesialis Anak & Batas 2 Minggu" />` | Tepat di atas callout urgensi medis |
