# Production Brief — Lesson 2.5: Peta Perilaku Makan — Picky Eater vs Problem Feeder & Klasifikasi PFD

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video fondasi non-medis kelima sekaligus jembatan menuju akar medis Modul 2 — Lesson `2.5` Kursus Anti-GTM KidoMido. Seluruh klaim, terminologi klinis, dan batas bukti telah disinkronkan 100% dengan `content/modul-02/02-05-klasifikasi-perilaku-pfd.mdx` dan `research/modul-02-evidence.md` (`M2-C11`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.5` · `videos/l-2-5/` (HTML: `/videos/l-2-5/index.html`, MP4: `/videos/l-2-5.mp4`, Poster: `/videos/l-2-5.jpg`, Captions: `/videos/l-2-5.vtt`) |
| **Judul & Subjudul** | **Peta Perilaku Makan: Picky Eater vs Problem Feeder & Klasifikasi PFD** — *Kerangka Chatoor, Kerzner, Goday (PFD), kuesioner reflektif SOS, & jembatan ke akar medis* |
| **Posisi Kurikulum Modul 2** | **Fondasi Non-Medis 5 dari 5 (71%) → Jembatan ke 2 Lesson Akar Medis (29%)**: `2.1–2.4` Non-Medis → **`2.5` Peta Perilaku & PFD** → **`2.6` ADB & Saluran Cerna** + **`2.7` ISK/Fimosis & Laringomalasia** |
| **Sumber MDX & Evidence** | `content/modul-02/02-05-klasifikasi-perilaku-pfd.mdx` · `research/modul-02-evidence.md` (`M2-C11`) · 5 sumber terverifikasi (`chatoor-2001-ptfd-observation`, `pergeline-2025-pfd-review`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus`, `sos-picky-vs-problem-feeder`) |
| **Target Durasi & Frame** | **5:07** (`307 detik`, `9.210 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **666 kata** (plain text di `videos/l-2-5/vo-script.txt`), ritme tenang **~130,2 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **11 Scene** (`s01`–`s11`), 4 Act terstruktur + jembatan natural menuju 2 lesson akar medis (`2.6` & `2.7`) |
| **Arc Emosi** | Menyambung mantap dari 4 lesson non-medis (`2.1`–`2.4`) + kelegaan ("istilah medis terdengar seram, tapi Bunda dan Ayah tidak sendirian") → Kejernihan intelektual (evolusi Chatoor → Kerzner → 4 roda gigi Goday PFD) → Pembedaan praktis yang jujur (*Picky Eater* vs *Problem Feeder* SOS sebagai kerangka reflektif non-diagnostik) → Empati tanpa rasa bersalah (bukan salah pola asuh semata) → Kepastian rujukan multidisiplin (Alert Crimson) → Rasa tuntas 5 fondasi non-medis & siap menyaring akar medis secara tenang di Lesson 2.6–2.7 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka klinis (`≥2 mgg`, `≥3 bln`, `≥30` vs `<20`), judul era, & slab pill · **Poppins** (`400`–`600`) untuk label matriks, perbandingan 7 dimensi, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Gunakan kartu penuh sudut membulat (`rx: 20–24px`), border keliling tipis (`1.5–2px`), chip tint-100, serta instrumen geometris (timeline, heksagon, matriks 3×4, 4 roda gigi saling mengunci, meteran durasi, roda tim multidisiplin, dan peta jembatan 5 Non-Medis → 2 Akar Medis).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas penutup (`s11`) & thumbnail poster.
  - `illo-puzzle.svg` — referensi modul keterkaitan lintas-domain (`s02`/`s05`).
  - `illo-journal.svg` — referensi buku catatan untuk Kuesioner Refleksi (`s09`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `prevalence-pills-cloud.svg` — strip rekap `2.1–2.4 ✓` + 4 kapsul istilah klinis (*Picky Eater*, *Selective Intake*, *PTFD*, *PFD*) + 3 bar prevalensi konsultasi Pergeline 2025 (`25–45%` umum · `40–70%` kronis · `hingga 80%` neuroperkembangan).
  2. `evolution-3-eras-track.svg` — rel evolusi 3 stasiun (`Era 1: Chatoor 2001 / DC:0–3` → `Era 2: Kerzner 2015` → `Era 3: Goday PFD 2019`) yang mentransformasi kotak dikotomi terpisah `"Organik | Psikologis"` menjadi cincin terpadu.
  3. `chatoor-6-hex-ptfd.svg` — klaster 6 heksagon Chatoor (3 tipe utama menyala: *Infantile Anorexia*, *Sensory Food Aversion*, *PTFD*) + grafik perbandingan 3 lengan studi `N = 90` (`PTFD` lonjakan resistensi menelan paling tinggi).
  4. `kerzner-3x4-matrix.svg` — matriks bersih `3 Perilaku` (*Limited Appetite*, *Selective Intake*, *Fear of Feeding*) × `4 Gaya Pengasuh` (*Responsive*, *Controlling*, *Indulgent*, *Neglectful*) dengan sorotan khusus pada jalur *Indulgent* & *Controlling* + lencana `8 Red Flags`.
  5. `pfd-4-gears-icf.svg` — 4 roda gigi vektor saling mengunci (**1. Domain Medis `2.6–2.7`** Crimson, **2. Nutrisi** Star Yellow, **3. Keterampilan Makan** Teal, **4. Psikososial** Slate) mengelilingi poros tengah Navy **`PFD · WHO ICF`**.
  6. `pfd-threshold-gauges.svg` — tiga instrumen data `tabular-nums`: garis ambang waktu **`≥ 2 Minggu`** (terbelah `Akut < 3 bln` vs `Kronis ≥ 3 bln`), cincin persentase **`25–50%` Malnutrisi**, dan stopwatch **`> 30 Menit`**.
  7. `sos-7-dimensions-split.svg` — dua halaman komparasi dua kolom (`Picky Eaters` Teal vs `Problem Feeders` Coral/Crimson) untuk 3 dimensi pertama (`s07`) dan 4 dimensi berikutnya (`s08`) lengkap dengan stempel `"Edukasi Reflektif Non-Diagnostik"`.
  8. `reflection-3-bands-ui.svg` — miniatur antarmuka 3 pita skor refleksi `<SelfAssessment id="self-assess-2-5" />` (Teal Wajar / Kuning Waspada / Crimson Prioritas Evaluasi Klinis).
  9. `multidisciplinary-hub.svg` — roda kolaborasi 5 disiplin klinis (`Sp.A`, `Ahli Gizi`, `Sp.KFR / Terapis Makan`, `Sp.KGA`, `Psikolog Anak`) mengelilingi ikon perisai anak.
  10. `nonmedis-to-medis-bridge.svg` — peta jembatan kurikulum Modul 2: 5 chip Teal tuntas (`2.1–2.5 · 5 Fondasi Non-Medis`) terhubung melalui roda gigi 1 `Domain Medis` menuju 2 kartu pratinjau skrining tenang (`Lesson 2.6: ADB & Saluran Cerna` dan `Lesson 2.7: ISK/Fimosis & Laringomalasia`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `GitCommitHorizontal`, `Layers`, `Grid3x3`, `Cog`, `Clock`, `Scale`, `ClipboardList`, `Info`, `Users`, `Stethoscope`, `AlertTriangle`, `CheckCircle2`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *Picky Eater* | **PI-ki I-ter** | Natural, akrab |
| *Problem Feeder* | **PRO-blem FI-der** | Netral, jangan bernada stigma |
| *Selective Intake* | **se-LEK-tif IN-teik** | Pisahkan jelas dari istilah SOS |
| *Pediatric Feeding Disorder (PFD)* | **pe-di-A-trik FI-ding dis-OR-der · pe-ef-de** | Ucap penuh pertama kali, lalu *pe-ef-de* |
| *Chatoor* | **sya-TUR** (Irene Chatoor: **ai-RIN sya-TUR**) | Lembut dan natural |
| *Kerzner* | **KERZ-ner** | Jelas |
| *Goday* | **GO-dei** | Jelas |
| *Pergeline* | **PER-zhe-lin** | Lembut |
| *Infantile Anorexia* | **in-FAN-tail a-no-REK-si-a** | Bedakan secara konteks dari anoreksia remaja |
| *Sensory Food Aversion* | **SEN-so-ri fud a-VER-syen** | Tenang dan terartikulasi |
| *Post-Traumatic Feeding Disorder (PTFD)* | **post trau-MA-tik FI-ding dis-OR-der · pe-te-ef-de** | Tenang, empatik |
| *Limited Appetite / Fear of Feeding* | **LI-mi-ted A-pe-tait** / **fir of FI-ding** | Rapi |
| *Responsive / Controlling / Indulgent / Neglectful* | **ri-SPON-sif** / **kon-TRO-ling** / **in-DAL-jen** / **ne-GLEKT-ful** | Penekanan lembut di *indulgent* |
| *WHO ICF* | **we-ha-o i-se-ef** | Konsisten |
| *SOS Approach* | **es-o-es a-PROUC** | Kay Toomey: **kei TU-mi** |
| *food jag* | **fud jeg** | Jelas |
| *GTM* | **ge-te-em** | Akrab, tenang |
| *disfagia* | **dis-FA-gi-a** | Di VO dipakai istilah ramah "sulit menelan" (on-screen tampil `Disfagia`) |
| *fimosis* | **fi-MO-sis** | Tenang, netral di finale menuju Lesson 2.7 |
| *laringomalasia* | **la-ri-ngo-ma-LA-si-a** | Jelas tiap suku kata, tidak menakutkan |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Tenang, terstruktur, kredibel, dan sangat empatik — seperti dokter konsultan tumbuh kembang yang merapikan istilah-istilah klinis menjadi peta yang jernih dan memeluk ("ini bukan salah pola asuh semata"), lalu secara halus dan anti-panik membuka pintu menuju 2 lesson akar medis (`2.6` & `2.7`). Sapaan konsisten **"Bunda dan Ayah"** dan **"si kecil"**.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`); artikulasi konsonan bersih agar istilah Inggris/klinis tidak saling bertumpuk.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-2-5/vo-script.txt --out videos/l-2-5/assets/vo.wav --instructions "Speak in calm, reassuring, authoritative yet warm Indonesian like a pediatric specialist explaining clinical frameworks to parents (Bunda dan Ayah) without triggering panic or guilt. Keep a measured rhythm around 130 words per minute with clear pauses between eras and comparisons. Pronounce medical and English names clearly: Chatoor (sya-TUR), Kerzner (KERZ-ner), Goday (GO-dei), Pergeline (PER-zhe-lin), infantile anorexia (in-FAN-tail a-no-REK-si-a), sensory food aversion, post-traumatic feeding disorder (PTFD), limited appetite, selective intake, fear of feeding, responsive, controlling, indulgent (in-DAL-jen), neglectful, Pediatric Feeding Disorder (PFD), WHO ICF, SOS Approach (es-o-es a-PROUC), picky eaters, problem feeders, food jag, fimosis (fi-MO-sis), laringomalasia (la-ri-ngo-ma-LA-si-a). Deliver the non-self-diagnosis disclaimer and SOS non-diagnostic note with gentle clarity, keep the multidisciplinary doctor section protective and supportive, and close with a warm, calm bridge from the 5 completed non-medical foundations into the 2 upcoming medical lessons (2.6 and 2.7)."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `86 BPM`, kunci **D Mayor** (*reflective-structured editorial*), instrumen *soft felt piano*, *warm wooden marimba*, *subtle cello pizzicato*, dan *airy synth pad* hangat.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO selama bicara; *swell* `+3,5 dB` di pergantian era (`s02`→`s03`, `s04`→`s05`, `s06`→`s07`) dan `+4 dB` saat membuka jembatan menuju 2 lesson akar medis (`s11`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano lembut (menyambung 4 lesson non-medis & mengurai kebingungan istilah).
    - `s03`–`s06`: masuk pizzicato halus + marimba presisi (menapaki 3 era evolusi ilmiah secara runtut).
    - `s07`–`s09`: melodi lebih ringan-komparatif (membantu memindai 7 dimensi SOS dengan tenang).
    - `s10` (Alert Crimson): pizzicato keluar; *warm cello sustain* yang menenangkan dan protektif.
    - `s11`: *resolve* D Mayor hangat dan tenang — merayakan tuntasnya 5 fondasi non-medis sambil membuka rasa ingin tahu yang tenang terhadap akar medis di Lesson 2.6 dan 2.7.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_timeline_step.wav` — klik elegan saat berpindah antar era (`s02`–`s05`).
  - `sfx_gear_click.wav` — bunyi mekanik kayu/halus sangat tipis saat 4 roda gigi PFD mengunci (`s05`) dan saat roda gigi 1 membuka jembatan ke akar medis (`s11`).
  - `sfx_wood_tick.wav` — ketukan mikro saat tiap baris komparasi SOS muncul (`s07`–`s08`).
  - `sfx_caution_pulse.wav` — denyut rendah protektif saat blok dokter (`s10`).
  - `sfx_chime_clear.wav` — denting penutup hangat menandai 5 fondasi non-medis tuntas (`s11`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (666 kata) dengan plain text di `videos/l-2-5/vo-script.txt`. Tanda `[...]` adalah arahan delivery talent/TTS dan tanda **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:31] Hook dari Lesson 2.1–2.4, Istilah Medis, Prevalensi & Disclaimer *(68 kata)*
[hangat, menyambung alami] Setelah mengaudit **sensori**, **suasana**, **lapar**, dan **oromotor** di empat lesson pertama, pernahkah Bunda dan Ayah bingung mendengar istilah **picky eater**, **selective intake**, sampai **PFD**? [jeda 0.3s] [menenangkan] Tenang, kita tidak sendirian. Tinjauan **Pergeline** mencatat **dua puluh lima sampai empat puluh lima persen** anak pernah berkonsultasi dokter soal makan, bahkan lebih tinggi pada penyakit kronis dan gangguan perkembangan saraf. [jernih, tegas lembut] Ingat, materi ini **literasi kesehatan** untuk berdiskusi dengan dokter, **bukan alat mendiagnosis sendiri**.

### [s02 · 0:31–0:46] Peta Evolusi 3 Era — Bukan 3 Penyakit Berbeda *(32 kata)*
[terstruktur, jernih] Kerangka **Chatoor**, **Kerzner**, dan **Goday** bukanlah tiga penyakit berbeda. Menurut tinjauan Pergeline, ketiganya adalah **evolusi** cara kedokteran memandang kesulitan makan anak, beranjak dari dikotomi lama **organik versus psikologis** menuju **pendekatan transdisipliner utuh**.

### [s03 · 0:46–1:20] Era 1 — Chatoor (6 Tipe & Studi PTFD `N = 90`) *(74 kata)*
[tenang, informatif] Era pertama dipelopori **Irene Chatoor** dengan **enam tipe** gangguan makan dini. Tiga tipe tersering adalah **infantile anorexia** saat anak minim sinyal lapar dan lebih asyik bermain; **sensory food aversion** akibat tekstur, bau, rasa, atau suhu; dan **post-traumatic feeding disorder** atau **PTFD** pascatrauma mulut atau tenggorokan seperti tersedak, selang makan, refluks nyeri, atau suap paksa ekstrem. [penekanan data] Studi terkontrol Chatoor pada **sembilan puluh anak** menemukan kelompok PTFD menampilkan resistensi interaksi tertinggi, khususnya **resistensi menelan paling kuat**.

### [s04 · 1:20–1:47] Era 2 — Kerzner (2015): 3 Perilaku × 4 Gaya Pengasuh *(59 kata)*
[rapi, antusias lembut] Era kedua adalah panduan **Kerzner** di Pediatrics. Kerzner memetakan **tiga perilaku makan utama**: **limited appetite**, termasuk tipe small eater sehat; **selective intake**; dan **fear of feeding**. Ketiganya berinteraksi dengan **empat gaya pengasuh**: **responsive** yang hangat terstruktur, **controlling** yang memaksa, **indulgent** yang selalu menuruti atau membuatkan menu terpisah, dan **neglectful** yang mengabaikan. [penekanan "aha!"] Gaya **indulgent** ternyata sama-sama memperkuat selektivitas seperti **controlling**.

### [s05 · 1:47–2:12] Era 3 — Konsensus Modern PFD (Goday 2019): 4 Roda Gigi Domain *(55 kata)*
[mantap, menyatukan] Era ketiga adalah konsensus modern **Pediatric Feeding Disorder** atau **PFD** dari **Goday** berbasis WHO ICF. PFD memandang kesulitan makan sebagai **empat roda gigi saling terhubung**: domain **medis**, **nutrisi**, **keterampilan makan**, dan **psikososial**. Gangguan di satu roda menarik roda lain bila dibiarkan. Definisi ini juga tegas membedakan PFD dari gangguan citra tubuh remaja maupun variasi budaya.

### [s06 · 2:12–2:41] Ambang Waktu & Beban Klinis PFD (Goday 2019) *(62 kata)*
[artikulasi presisi] Dokter menegakkan PFD bila gangguan asupan oral tidak sesuai usia terjadi **setiap hari minimal dua minggu** terkait minimal satu dari empat domain tadi. Di bawah **tiga bulan** disebut **akut**, **tiga bulan atau lebih** disebut **kronis**. Konsensus Goday mencatat **malnutrisi** mengenai **dua puluh lima sampai lima puluh persen** anak PFD, dan makan rutin **lebih dari tiga puluh menit** menandai asupan oral tidak efisien.

### [s07 · 2:41–3:22] Pengantar SOS Approach (Non-Diagnostik!) & 3 Beda Awal *(89 kata)*
[jelas, kalibrasi jujur] Di luar klasifikasi medis, ada panduan **SOS Approach** dari dokter Kay Toomey. **Dua hal wajib dijaga**: SOS adalah **kerangka edukasi reflektif non-diagnostik**, bukan diagnosis medis resmi; dan SOS membandingkan **picky eaters** dengan **problem feeders**, sedangkan selective intake istilah Kerzner. [jeda 0.4s] [komparatif rapi] Tiga beda awalnya: picky eaters umumnya menerima **tiga puluh jenis makanan atau lebih**, problem feeders **kurang dari dua puluh jenis**. Pascabosan atau **food jag**, picky eaters kembali setelah jeda **dua minggu**, daftar problem feeders terus menyusut. Bertemu makanan baru, picky eaters masih menoleransi di piring, problem feeders **menangis atau panik**.

### [s08 · 3:22–3:50] 4 Beda Lanjutan SOS Approach *(61 kata)*
[tempo ajeg, mudah dipindai] Empat beda berikutnya: picky eaters makan minimal satu jenis di mayoritas kategori gizi dan tekstur, problem feeders **menolak seluruh satu kategori**. Picky eaters tetap semeja dengan keluarga, problem feeders sering **terpisah menu, waktu, atau ruang**. Picky eaters butuh **dua puluh sampai dua puluh lima** langkah belajar, problem feeders **lebih dari dua puluh lima** langkah, dengan keluhan persisten **di atas dua tahun**.

### [s09 · 3:50–4:03] Cara Pakai Kuesioner Refleksi Tanpa Rasa Bersalah *(28 kata)*
[hangat, memeluk] Di bacaan di bawah, Bunda dan Ayah bisa mengisi **kuesioner refleksi tujuh indikator SOS** itu dengan tenang, bukan menyalahkan diri, karena kondisi berat **bukan salah pola asuh semata**.

### [s10 · 4:03–4:36] Kapan Harus ke Dokter & Tim Multidisiplin (Alert Crimson) *(72 kata)*
[serius, protektif, mendukung] **Segera konsultasi dokter spesialis anak**, yang dapat menggandeng **ahli gizi, terapis makan, dokter gigi anak, atau psikolog**, bila gangguan asupan terjadi **setiap hari minimal dua minggu** apalagi **tiga bulan**; muncul satu dari **delapan tanda bahaya Kerzner** seperti sulit menelan, tersedak berulang, nyeri makan, telat tumbuh kembang, gagal tumbuh, fiksasi ekstrem, praktik membahayakan, atau muntah antisipatif; makan rutin **lebih dari tiga puluh menit**; atau ragam **kurang dari dua puluh jenis** dengan distres hebat.

### [s11 · 4:36–5:07] Tuntas 5 Fondasi Non-Medis & Jembatan ke 2 Lesson Akar Medis (`2.6` & `2.7`) *(66 kata)*
[hangat, bangga, lalu tenang-penasaran] **Selamat, lima fondasi non-medis** yang menjadi mayoritas pemicu harian kini **tuntas**! [jeda 0.35s] Namun ingat **roda gigi pertama PFD**: **domain medis**. Bila meja makan sudah tertata namun GTM menetap, saatnya menyaring kemungkinan **akar medis secara tenang**. Kerjakan **refleksi dan kuis di bawah**, lalu lanjut ke **Lesson dua titik enam** tentang **anemia defisiensi besi dan saluran cerna**, serta **Lesson dua titik tujuh** tentang **infeksi saluran kemih, fimosis, dan laringomalasia**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Off-white → `s05` Color-block Deep Teal → `s06` Dark Navy → `s07` Off-white → `s08` Color-block Slate → `s09` Off-white → `s10` Alert Crimson → `s11` Dark Navy. *(0 permukaan berurutan sama, ≥2 lapis per scene, 0 left-border stripe, 0 wajah/karakter, 0 fade-slide generik).*

---

### Scene `s01` — Hook dari Lesson 2.1–2.4, Istilah Medis, Prevalensi & Disclaimer
- **Timing & Act:** `0:00–0:31` (`31s`) · Act 1: Menyambung 4 Fondasi & Menenangkan Kebingungan Istilah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Radial mesh **Teal** `#12977A` (`opacity 0.16`) di kanan + **Star Yellow** `#FCBF10` (`opacity 0.10`) di kiri + garis orbit halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `02.5 · PFD` (`Fredoka 700`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 95`): badge `MODUL 2 · LESSON 2.5` + strip mini 4 chip Teal tercentang (`2.1 Sensori`, `2.2 Suasana`, `2.3 Lapar`, `2.4 Oromotor ✓`) + 4 pill istilah miring lembut (`Picky Eater`, `Selective Intake`, `PTFD`, `PFD`) merapat rapi di bawah judul **`Peta Perilaku Makan & Klasifikasi PFD`**.
  - Tengah (`y: 445–765`): `prevalence-pills-cloud.svg` — 3 bar prevalensi konsultasi anak Pergeline 2025: **`25–45%`** (Anak umum · Teal), **`40–70%`** (Penyakit kronis · Star Yellow), **`Hingga 80%`** (Gangguan perkembangan saraf · Coral).
  - Bawah (`y: 850`): strip disclaimer tegas `#1A2744` (border keliling `1.5px` `#5B6B8F`, `rx: 18px`, nol left-border stripe) + chip Lucide `Stethoscope`: **`Literasi kesehatan untuk diskusi dengan dokter — BUKAN alat self-diagnosis`**.
- **Visual Hero:** 4 chip rekap `2.1–2.4 ✓` menyala singkat lalu 4 pill istilah yang awalnya sedikit tersebar miring langsung tersusun sejajar tenang saat bar `25–45%` memanjang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"mengaudit sensori, suasana, lapar, dan oromotor di empat lesson pertama"* → 4 chip mini `2.1`–`2.4 ✓` menyala cepat (`stagger 0.12s`).
  - Saat VO: *"picky eater, selective intake, sampai PFD"* → 4 pill istilah muncul berurutan (`stagger 0.22s`).
  - Saat VO: *"dua puluh lima sampai empat puluh lima persen anak pernah berkonsultasi... penyakit kronis dan gangguan perkembangan saraf"* → 3 bar prevalensi memanjang halus (`25–45%`, `40–70%`, `80%`).
  - Saat VO: *"literasi kesehatan... bukan alat mendiagnosis sendiri"* → Strip disclaimer bawah menyala dengan badge **`≠ Self-Diagnosis`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pergeline et al., Children (Basel) 2025 (PMC11941252; narrative review 36 artikel utama 1980–2025)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mikro `scale 1.00→1.03`. **Transisi keluar (`30.2s–31.0s`):** 4 pill istilah di atas menyatu menjadi satu garis rel horizontal yang membuka kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano `86 BPM` lembut; `sfx_wood_tick` pada 3 bar prevalensi; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Peta Evolusi 3 Era (Bukan 3 Penyakit Berbeda)
- **Timing & Act:** `0:31–0:46` (`15s`) · Act 1: Kerangka Besar Sejarah Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid halus **Slate Tint** `#E8EBF2` + rel garis horizontal Navy `#1A2744` (`stroke 4px`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `EVOLUSI` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.06`).
  - Atas: slab pill miring `-2deg` Teal `#12977A` teks putih: **`BUKAN 3 PENYAKIT BERBEDA · GARIS EVOLUSI MEDIS`**.
  - Tengah (`y: 350–740`): `evolution-3-eras-track.svg` — 3 kartu stasiun terhubung panah progresif (`480×310px`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    - **1. Era Chatoor** (`2001 / DC:0–3`, aksen Slate) — *6 Tipe & Studi PTFD*
    - **2. Era Kerzner** (`2015 · Pediatrics`, aksen Star Yellow) — *3 Perilaku × 4 Gaya*
    - **3. Konsensus Goday** (`2019 · PFD`, aksen Teal) — *4 Domain Transdisipliner*
  - Bawah: pill transisi kecil `"Dikotomi Lama (Organik vs Psikologis)"` dicoret lembut → panah ke `"Visi Transdisipliner Utuh"`.
- **Visual Hero:** `evolution-3-eras-track.svg` dengan titik node menyala berurutan dari kiri ke kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Chatoor, Kerzner, dan Goday bukanlah tiga penyakit berbeda"* → 3 stasiun menyala berurutan (`stagger 0.25s`).
  - Saat VO: *"dikotomi lama organik versus psikologis menuju pendekatan transdisipliner utuh"* → Pill bawah menampilkan pergeseran dari terpisah menjadi menyatu.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pergeline et al., Children 2025 (PMC11941252)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ke kartu kiri (`Era Chatoor`). **Transisi keluar (`45.2s–46.0s`):** kartu `1. Era Chatoor` membesar (*zoom-dive*) dan membelah jadi 6 ubin heksagonal di atas panggung gelap Navy `s03`.
- **Cue Musik & SFX:** `sfx_timeline_step` pada 3 era; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Era 1: Chatoor (6 Tipe & Studi PTFD `N = 90`)
- **Timing & Act:** `0:46–1:20` (`34s`) · Act 2: Evolusi Kerangka Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Glow halus **Coral** `#FF5757` (`opacity 0.14`) di kanan + pola sarang lebah geometris sangat tipis `#5B6B8F` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CHATOOR` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`ERA 1 · IRENE CHATOOR (6 TIPE & STUDI PTFD 2001)`**.
  - **Sisi Kiri (`840px`) — `chatoor-6-hex-ptfd.svg` (6 Heksagon):** 3 heksagon belakang warna Slate lembut (*state regulation*, *caregiver reciprocity*, *concurrent medical*) + **3 heksagon depan menyala terang**:
    1. **`Infantile Anorexia`** (Teal) — *Minim sinyal lapar, lebih asyik bermain*.
    2. **`Sensory Food Aversion`** (Star Yellow) — *Tolak konsisten karena tekstur/bau/rasa/suhu*.
    3. **`PTFD (Post-Traumatic)`** (Coral `#FF5757`) — *Pascatrauma mulut/tenggorokan: tersedak, selang, refluks nyeri, suap paksa*.
  - **Sisi Kanan (`740px`) — Panel Data Studi `Chatoor et al. (2001)` (`#0F1A30`, border keliling `1.8px` `#FF5757`, `rx: 22px`):**
    - Metadata: **`N = 90` anak (`6–32 bln`)** · 30 PTFD / 30 IA / 30 Kontrol · Video makan 20 mnt.
    - 3 batang perbandingan vertikal: `Kontrol` (rendah) · `Infantile Anorexia` (sedang) · **`PTFD`** (tertinggi, Coral menyala) dengan callout **`Resistensi Menelan Paling Kuat`**.
- **Visual Hero:** `chatoor-6-hex-ptfd.svg` — heksagon `PTFD` terhubung garis sorot langsung ke batang tertinggi di grafik kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"infantile anorexia"* → Heksagon 1 menyala.
  - Saat VO: *"sensory food aversion"* → Heksagon 2 menyala.
  - Saat VO: *"post-traumatic feeding disorder atau PTFD pascatrauma..."* → Heksagon 3 menyala Coral + 4 chip pemicu trauma muncul singkat.
  - Saat VO: *"sembilan puluh anak... resistensi interaksi tertinggi, khususnya resistensi menelan paling kuat"* → Panel kanan tergambar, batang `PTFD` melesat paling tinggi dengan badge **`Most Resistance to Swallowing`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Chatoor et al., JAACAP 2001 (PMID 11349705; N = 90, 6–32 bln); Pergeline et al., 2025` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan perlahan dari heksagon kiri ke panel studi kanan. **Transisi keluar (`1:19.2–1:20.0`):** tiga heksagon utama merata menjadi 3 kolom kepala tabel matriks di atas kanvas terang Off-white `s04`.
- **Cue Musik & SFX:** Pizzicato halus masuk; `sfx_wood_tick` pada 3 tipe utama; `sfx_timeline_step` ke `s04`.

---

### Scene `s04` — Era 2: Kerzner (2015) — 3 Perilaku × 4 Gaya Pengasuh
- **Timing & Act:** `1:20–1:47` (`27s`) · Act 2: Interaksi Anak & Gaya Pengasuh
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Grid matriks presisi `#E8EBF2` + highlight lembut `#FFF2C7` di area interaksi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `3 × 4` (`Fredoka 700 tabular-nums`, `290px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`ERA 2 · KERZNER ET AL. (2015) — 3 PERILAKU × 4 GAYA`**.
  - `kerzner-3x4-matrix.svg` memenuhi tengah layar (`1580×610px`, border keliling rapi, nol left-border stripe):
    - **3 Kolom Atas (Perilaku Anak):** `1. Limited Appetite` *(+ small eater sehat)* · `2. Selective Intake` · `3. Fear of Feeding`.
    - **4 Baris Kiri (Gaya Pengasuh):**
      - **`Responsive`** (chip Teal `#12977A` — *Hangat & terstruktur ✓*)
      - **`Controlling`** (chip Coral `#FF5757` — *Memaksa / mengancam*)
      - **`Indulgent`** (chip Star Yellow `#FCBF10` — *Selalu buatkan menu terpisah/turuti · lihat 2.2*)
      - **`Neglectful`** (chip Slate `#5B6B8F` — *Mengabaikan isyarat makan*)
    - **Sorotan Kinetik Tengah:** tanda `≈` menyala menghubungkan baris **`Indulgent`** dan **`Controlling`** → label tegas: **`Sama-Sama Memperkuat Selektivitas!`**.
    - Pojok kanan-bawah grid: badge Slate-Crimson **`+ 8 Red Flags Organik & Perilaku`**.
- **Visual Hero:** `kerzner-3x4-matrix.svg` yang memperlihatkan bahwa meja makan adalah interaksi dua arah, bukan anak sendirian.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"limited appetite... selective intake; dan fear of feeding"* → 3 kolom atas menyala berurutan.
  - Saat VO: *"responsive... controlling... indulgent... neglectful"* → 4 baris kiri pop-in berurutan dengan warna kode masing-masing.
  - Saat VO: *"Gaya indulgent ternyata sama-sama memperkuat selektivitas seperti controlling"* → Sorotan Star Yellow + Coral mengaitkan baris `Indulgent` & `Controlling` dengan tanda `≈`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics 2015; 135(2):344–353 (PMID 25560449)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus mengikuti 4 baris gaya. **Transisi keluar (`1:46.2–1:47.0`):** empat chip baris gaya berputar mengelilingi titik tengah dan bermorfosis menjadi **4 roda gigi saling mengunci** di atas Color-block Deep Teal `s05`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada 4 gaya pengasuh; `sfx_gear_click` saat 4 roda gigi terkunci masuk `s05`.

---

### Scene `s05` — Era 3: Konsensus Modern PFD (Goday 2019) — 4 Roda Gigi Domain
- **Timing & Act:** `1:47–2:12` (`25s`) · Act 2: Standar Emas Transdisipliner
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Cincin blueprint geometris putih (`opacity 0.12`) berputar sangat lambat di belakang mekanisme roda gigi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 DOMAIN` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`ERA 3 · KONSENSUS PFD GODAY (2019 · WHO ICF)`**.
  - `pfd-4-gears-icf.svg` di pusat layar (`1560×600px`):
    - Poros pusat lingkaran Navy `#1A2744` (`r = 115px`, stroke putih `5px`): **`PFD`** (`Pediatric Feeding Disorder`).
    - 4 kartu roda gigi terhubung di 4 penjuru (`530×220px`, `rx: 22px`, fill `#FFFFFF`, border keliling `2px`, nol left-border stripe):
      - Kiri-atas: **`1. Domain Medis (→ 2.6–2.7)`** (chip `#FDECEC` — *napas, GERD, alergi, sembelit, nyeri, infeksi*).
      - Kanan-atas: **`2. Domain Nutrisi`** (chip `#FFF2C7` — *malnutrisi, defisiensi besi, energi tak seimbang*).
      - Kiri-bawah: **`3. Keterampilan Makan`** (chip `#D5F1E8` — *kunyah/telan, gagal naik tekstur*).
      - Kanan-bawah: **`4. Domain Psikososial`** (chip `#E8EBF2` — *trauma, konflik, grazing, stres*).
  - Bawah (`y: 895`): strip jernih Navy `#1A2744` teks `#D5F1E8`: `"≠ Gangguan citra tubuh remaja · ≠ Variasi budaya sehat"`.
- **Visual Hero:** 4 roda gigi kecil di dekat poros benar-benar berputar sinkron (gigi 1 memutar poros, poros memutar gigi 2–4) menunjukkan efek domino klinis — sekaligus menanam petunjuk visual `(→ 2.6–2.7)` untuk jembatan finale `s11`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Pediatric Feeding Disorder atau PFD dari Goday berbasis WHO ICF"* → Poros tengah `PFD` menyala.
  - Saat VO: *"domain medis, nutrisi, keterampilan makan, dan psikososial"* → 4 kartu & roda gigi muncul berurutan (`stagger 0.25s`) lalu mulai berputar serentak.
  - Saat VO: *"Gangguan di satu roda menarik roda lain"* → Roda 1 (`Domain Medis`) berkedip Coral lalu mengirimkan pulsa cahaya ke roda 2, 3, dan 4.
  - Saat VO: *"membedakan PFD dari gangguan citra tubuh remaja maupun variasi budaya"* → Strip pengecualian bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019; 68(1):124–129 (PMC6314510 · Konsensus WHO ICF)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle push-in ke poros `PFD`. **Transisi keluar (`2:11.2–2:12.0`):** poros lingkaran `PFD` Navy `#0F1A30` membesar memenuhi layar dan terpecah menjadi 3 meteran presisi pada panggung gelap `s06`.
- **Cue Musik & SFX:** `sfx_gear_click` saat 4 roda berputar sinkron; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Ambang Waktu & Beban Klinis PFD (Goday 2019)
- **Timing & Act:** `2:12–2:41` (`29s`) · Act 2: Kriteria Durasi & Risiko
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Grid presisi `#1A2744` + radial halo Star Yellow `#FCBF10` (`opacity 0.10`) dan Crimson `#D93B3B` (`opacity 0.12`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `≥ 2 MGG` (`Fredoka 700 tabular-nums`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`AMBANG KLINIS PFD (GODAY ET AL., 2019)`**.
  - `pfd-threshold-gauges.svg` — 3 kartu instrumen vertikal sejajar (`500×560px`, gap `36px`, fill `#1A2744`, border keliling `2px`, `rx: 24px`, nol left-border stripe):
    1. **Kartu 1 — Durasi Harian (Border `#FCBF10`):** Angka raksasa **`≥ 2 Minggu`** (*setiap hari · min. 1 dari 4 domain*) + bar split di bawahnya: **`Akut < 3 Bulan`** (Star Yellow) vs **`Kronis ≥ 3 Bulan`** (Coral).
    2. **Kartu 2 — Risiko Malnutrisi (Border `#D93B3B`):** Cincin donat animasi **`25–50%`** (*anak dengan PFD mengalami malnutrisi*).
    3. **Kartu 3 — Efisiensi Makan (Border `#12977A`):** Dial stopwatch animasi **`> 30 Menit`** (*rutin setiap makan = sinyal inefficient oral feeding*).
- **Visual Hero:** Ketiga instrumen beranimasi `tabular-nums` (garis durasi terbelah, cincin donat `25–50%` mengisi busur, jarum stopwatch melewati menit ke-30).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"setiap hari minimal dua minggu"* → Kartu 1 menyala, angka **`≥ 2 Minggu`** memantul.
  - Saat VO: *"Di bawah tiga bulan disebut akut, tiga bulan atau lebih disebut kronis"* → Bar split bawah menyala kuning (`Akut < 3 bln`) lalu merah-coral (`Kronis ≥ 3 bln`).
  - Saat VO: *"malnutrisi mengenai dua puluh lima sampai lima puluh persen anak PFD"* → Cincin Kartu 2 mengisi hingga `50%` dengan rentang sorot `25–50%`.
  - Saat VO: *"makan rutin lebih dari tiga puluh menit menandai asupan oral tidak efisien"* → Stopwatch Kartu 3 berputar melewati angka `30`, chip `Inefficient Oral Feeding` menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus kiri ke kanan. **Transisi keluar (`2:40.2–2:41.0`):** garis pemisah antara `Akut` dan `Kronis` memanjang vertikal penuh membelah layar menjadi dua kolom komparasi terang Off-white `s07`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada 3 meteran; `sfx_soft_whoosh` membuka `s07`.

---

### Scene `s07` — Pengantar SOS Approach (Non-Diagnostik!) & 3 Beda Awal
- **Timing & Act:** `2:41–3:22` (`41s`) · Act 3: Membedakan *Picky Eater* vs *Problem Feeder*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split latar halus — kiri tint **Teal** `#D5F1E8` (`opacity 0.35`) vs kanan tint **Coral** `#FFE4E0` (`opacity 0.35`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `30 vs 20` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.06`).
  - **Banner Kalibrasi Wajib di Puncak (`y: 95–210`, `1620px`, fill `#1A2744`, `rx: 18px`):**
    - Kiri: chip Star Yellow **`KERANGKA EDUKASI REFLEKTIF NON-DIAGNOSTIK`** *(SOS Approach · Dr. Kay Toomey — BUKAN diagnosis medis resmi)*.
    - Kanan: chip Slate **`Catatan Istilah: "Selective Intake" = Kerzner (2015)`**.
  - **Header 2 Kolom (`y: 235`):** Kiri pill Teal **`PICKY EATERS`** vs Kanan pill Kidomido Red **`PROBLEM FEEDERS`**.
  - **3 Baris Komparasi Awal (`sos-7-dimensions-split.svg`, setiap baris 2 kartu putih sejajar berborder keliling, nol left-border stripe):**
    - **#1 Jumlah Makanan:** **`≥ 30 Jenis`** (Teal) vs **`< 20 Jenis`** (Crimson).
    - **#2 Pola *Food Jag* (Bosan):** **Kembali setelah jeda `~2 Minggu`** vs **Jarang kembali → daftar terus menyusut**.
    - **#3 Makanan Baru di Piring:** **Masih menoleransi di piring** vs **Menangis, panik, atau *"fall apart"*** *(kewalahan)*.
- **Visual Hero:** Perbandingan grafis piring dengan `30+` ikon bahan kecil tersusun di kiri vs `< 20` menyusut di kanan, selalu berada di bawah naungan banner kalibrasi non-diagnostik.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"SOS adalah kerangka edukasi reflektif non-diagnostik, bukan diagnosis medis resmi"* → Banner kalibrasi Navy berkedip sorotan Star Yellow.
  - Saat VO: *"picky eaters dengan problem feeders, sedangkan selective intake istilah Kerzner"* → Dua header kolom & chip catatan istilah menyala.
  - Saat VO: *"tiga puluh jenis makanan atau lebih, problem feeders kurang dari dua puluh jenis"* → Baris `#1` pop-in, angka **`≥ 30`** vs **`< 20`** membesar.
  - Saat VO: *"food jag... jeda dua minggu... terus menyusut"* → Baris `#2` pop-in.
  - Saat VO: *"menoleransi di piring, problem feeders menangis atau panik"* → Baris `#3` pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: SOS Approach to Feeding (Dr. Kay Toomey, 2026) — edukasi reflektif non-diagnostik; istilah selective intake: Kerzner (2015)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah. **Transisi keluar (`3:21.2–3:22.0`):** ketiga baris komparasi bergulir mulus ke atas (*card stack scroll-morph*) membuka 4 baris lanjutan di atas Color-block Slate `s08`.
- **Cue Musik & SFX:** Musik menjadi lebih ritmis-teratur; 3× `sfx_wood_tick` pada baris `#1–#3`; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — 4 Beda Lanjutan SOS Approach (Dimensi #4–#7)
- **Timing & Act:** `3:22–3:50` (`28s`) · Act 3: Melengkapi 7 Dimensi Pembanding
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Garis tengah pemisah vertikal halus `#E8EBF2` (`opacity 0.25`) + label kolom tetap di atas (`Picky Eaters` Teal vs `Problem Feeders` Coral).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 · 5 · 6 · 7` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - **4 Baris Komparasi Lanjutan (`#FFFFFF` kartu bersih `rx: 18px`, tinggi `135px`, border keliling `1.5px`, nol left-border stripe):**
    - **#4 Kategori Gizi & Tekstur:** Makan `≥ 1 jenis` dari mayoritas kategori vs **Menolak seluruh 1 kategori tekstur / gizi**.
    - **#5 Suasana Makan Keluarga:** Tetap **semeja** bersama keluarga vs Sering **terpisah menu, waktu, atau ruang**.
    - **#6 Langkah Belajar (*Steps to Eating*):** **`20–25 langkah`** paparan bertahap vs **`> 25 langkah`** paparan terstruktur.
    - **#7 Durasi Keluhan Kontrol Rutin:** Sesekali (**`< 2 tahun`**) vs Berulang persisten (**`> 2 tahun`**).
- **Visual Hero:** 4 baris kartu putih kontras tinggi di atas Slate sehingga angka `≥1`, `20–25`, `>25`, `<2 thn`, `>2 thn` terbaca seketika.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"minimal satu jenis di mayoritas kategori... menolak seluruh satu kategori"* → Baris `#4` pop-in.
  - Saat VO: *"semeja dengan keluarga... terpisah menu, waktu, atau ruang"* → Baris `#5` pop-in.
  - Saat VO: *"dua puluh sampai dua puluh lima langkah... lebih dari dua puluh lima langkah"* → Baris `#6` pop-in.
  - Saat VO: *"keluhan persisten di atas dua tahun"* → Baris `#7` pop-in dengan sorot **`> 2 thn`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: SOS Approach to Feeding — 7 indikator reflektif non-diagnostik (Dr. Kay Toomey, 2026)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus mengikuti baris `#4`→`#7`. **Transisi keluar (`3:49.2–3:50.0`):** keempat baris melipat kompak menjadi 3 pita zona refleksi berwarna di atas kanvas terang Off-white `s09`.
- **Cue Musik & SFX:** 4× `sfx_wood_tick` sinkron baris `#4–#7`; `sfx_soft_whoosh` ke `s09`.

---

### Scene `s09` — Cara Pakai Kuesioner Refleksi Terpandu (Tanpa Rasa Bersalah)
- **Timing & Act:** `3:50–4:03` (`13s`) · Act 3: Menggunakan Kompas Refleksi di Halaman Bacaan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.45`) di tengah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `REFLEKSI` (`Fredoka 700`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`KUESIONER REFLEKSI 7 INDIKATOR (DI HALAMAN BACAAN)`**.
  - `reflection-3-bands-ui.svg` — 3 kartu zona sejajar (`490×380px`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    - **Zona Teal (`#D5F1E8`):** `Picky Eater Wajar` → *Tata 5 fondasi non-medis, sDOR & cek kurva KIA*.
    - **Zona Star Yellow (`#FFF2C7`):** `Waspada Menyempit` → *Saring akar medis (2.6–2.7) & catat Food Journal 7 hari*.
    - **Zona Crimson Tint (`#FDECEC`):** `Prioritas Evaluasi Klinis` → *Jadwalkan skrining PFD & akar medis ke Sp.A*.
  - Banner empatik bawah (`#1A2744`, teks `#FFFFFF`): **`Bukan salah pola asuh semata — ini kompas tenang, bukan vonis`**.
- **Visual Hero:** `reflection-3-bands-ui.svg` yang merepresentasikan langsung komponen `<SelfAssessment id="self-assess-2-5" />` di halaman bacaan MDX.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kuesioner refleksi tujuh indikator SOS itu dengan tenang"* → 3 kartu zona menyala berurutan.
  - Saat VO: *"bukan menyalahkan diri, karena kondisi berat bukan salah pola asuh semata"* → Banner empatik Navy di bawah membesar lembut dengan chip perisai Teal.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi reflektif non-diagnostik dari 7 indikator SOS Approach; diagnosis resmi tetap wewenang Sp.A` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ke kartu kanan (Zona Crimson). **Transisi keluar (`4:02.2–4:03.0`):** kartu `Prioritas Evaluasi Klinis` meluas secara radial menyapu layar menjadi panggung Alert Crimson `s10`.
- **Cue Musik & SFX:** Felt piano hangat; `sfx_caution_pulse` lembut masuk `s10`.

---

### Scene `s10` — Kapan Harus ke Dokter & Tim Multidisiplin (Alert Crimson)
- **Timing & Act:** `4:03–4:36` (`33s`) · Act 4: Keselamatan Klinis & Kolaborasi Tim Ahli
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + dua area bersih kontras tinggi di dalam safe area.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TIM AHLI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`KAPAN HARUS KE Sp.A & TIM MULTIDISIPLIN?`**.
  - **Sisi Kiri (`980px`) — 4 Kartu Alarm Putih (`rx: 20px`, border keliling `2px` `#FDECEC`, tanpa left-border stripe):**
    1. **`≥ 2 Minggu Setiap Hari`** *(apalagi `≥ 3 Bulan` / kronis — ambang PFD Goday 2019)*.
    2. **`8 Red Flags Kerzner (2015)`** — chip mini rapi: `Disfagia (sulit menelan)`, `Tersedak/aspirasi`, `Nyeri makan`, `Telat tumbuh kembang`, `Gagal tumbuh`, `Fiksasi ekstrem`, `Praktik berbahaya`, `Muntah antisipatif`.
    3. **`Durasi Makan > 30 Menit Rutin`** *(asupan tetap minim)*.
    4. **`< 20 Jenis Makanan + Distres Emosional Hebat`**.
  - **Sisi Kanan (`580px`) — `multidisciplinary-hub.svg` (`#FFFFFF` panel bulat-persegi `rx: 24px`):**
    - Poros: **`Sp.A`** (Koordinator) terhubung ke 4 node warna lembut: **`Ahli Gizi`**, **`Sp.KFR & Terapis Makan`**, **`Sp.KGA (Gigi Anak)`**, **`Psikolog Anak`**.
- **Visual Hero:** `multidisciplinary-hub.svg` yang memperlihatkan bahwa orang tua tidak berjuang sendirian — ada jejaring profesional yang siap merangkul.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"dokter spesialis anak, yang dapat menggandeng ahli gizi, terapis makan, dokter gigi anak, atau psikolog"* → `multidisciplinary-hub.svg` menyala dari poros Sp.A ke 4 node pendamping.
  - Saat VO: *"setiap hari minimal dua minggu apalagi tiga bulan"* → Kartu 1 pop-in.
  - Saat VO: *"delapan tanda bahaya Kerzner seperti sulit menelan, tersedak berulang..."* → Kartu 2 pop-in, 8 chip mini menyala bergelombang cepat (`stagger 0.14s`).
  - Saat VO: *"lebih dari tiga puluh menit; atau ragam kurang dari dua puluh jenis dengan distres hebat"* → Kartu 3 & 4 pop-in berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan klinis: Goday et al. (2019 · PMC6314510); Kerzner et al. (2015 · PMID 25560449)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera tenang (`scale 1.00→1.015`). **Transisi keluar (`4:35.2–4:36.0`):** roda kolaborasi tim di kanan berputar **3D flip** (`rotateY 0→180deg`) berubah menjadi roda gigi 1 `Domain Medis` di tengah peta jembatan Dark Navy `s11`.
- **Cue Musik & SFX:** *Warm cello sustain* protektif; 4 ketukan teredam sinkron kartu alarm; resolusi hangat menuju `s11`.

---

### Scene `s11` — Tuntas 5 Fondasi Non-Medis & Jembatan ke 2 Lesson Akar Medis (`2.6` & `2.7`)
- **Timing & Act:** `4:36–5:07` (`31s`) · Act 4: Penutup Non-Medis & Jembatan Natural Menuju Akar Medis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual glow seimbang — **Teal** `#12977A` (`opacity 0.22`) di sisi kiri (5 fondasi non-medis tuntas) + **Coral** `#FF5757` (`opacity 0.14`) & **Star Yellow** `#FCBF10` (`opacity 0.12`) di sisi kanan (2 lesson akar medis).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2.6 · 2.7` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - **Bagian Atas (`y: 120–455`) — `nonmedis-to-medis-bridge.svg`:**
    - Panel kiri (fill `#0E7C64`, `rx: 22px`): badge **`5/5 FONDASI NON-MEDIS TUNTAS ✓`** (`2.1 Sensori` · `2.2 Suasana` · `2.3 Lapar` · `2.4 Oromotor` · `2.5 Peta Perilaku` — *Mayoritas Pemicu Harian · 71% Modul 2*).
    - Penghubung tengah: ikon roda gigi berputar lembut **`Roda Gigi 1: Domain Medis`** + panah halus ke kanan.
    - Panel kanan (fill `#0F1A30`, border keliling `2px` `#FF5757`, `rx: 22px`): badge **`2 LESSON AKAR MEDIS (29%)`** — *Skrining Tenang Bila GTM Menetap*.
  - **Bagian Bawah (`y: 515–875`) — 3 Kartu Aksi & Pratinjau Sejajar (`rx: 22px`, nol left-border stripe):**
    - Kiri (`#0E7C64`, `510px`): **`Refleksi & Kuis Lesson 2.5`** — *Kompas awal non-diagnostik di bacaan bawah*.
    - Tengah (`#0F1A30`, border `#FF5757`, `525px`): **`Lesson 2.6 →`** — *ADB & Saluran Cerna* (`Anemia Defisiensi Besi, APSS, Konstipasi, GERD`).
    - Kanan (`#0F1A30`, border `#FCBF10`, `525px`): **`Lesson 2.7 →`** — *Akar Medis Samar* (`Infeksi Saluran Kemih, Fimosis & Laringomalasia`).
- **Visual Hero:** `nonmedis-to-medis-bridge.svg` memvisualisasikan secara jernih dan menenangkan alur penelusuran Modul 2 dari 5 fondasi non-medis (`2.1–2.5`) melalui roda gigi `Domain Medis` menuju 2 lesson penyaringan akar medis (`2.6–2.7`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selamat, lima fondasi non-medis yang menjadi mayoritas pemicu harian kini tuntas!"* → 5 chip Teal `2.1–2.5 ✓` menyala berurutan (`stagger 0.12s`) + lencana `5/5 Tuntas ✓`.
  - Saat VO: *"ingat roda gigi pertama PFD: domain medis"* → Roda gigi tengah menyala & berputar membuka jalur panah ke kanan.
  - Saat VO: *"menyaring kemungkinan akar medis secara tenang"* → Panel kanan `2 Lesson Akar Medis · Skrining Tenang` menyala.
  - Saat VO: *"refleksi dan kuis di bawah"* → Kartu kiri `Refleksi & Kuis 2.5` memantul.
  - Saat VO: *"Lesson dua titik enam tentang anemia defisiensi besi dan saluran cerna"* → Kartu tengah `Lesson 2.6` menyala terang.
  - Saat VO: *"Lesson dua titik tujuh tentang infeksi saluran kemih, fimosis, dan laringomalasia"* → Kartu kanan `Lesson 2.7` menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan 5 fondasi non-medis & jembatan ke Lesson 2.6–2.7)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih + *ambient glow breathing* hingga `5:07`.
- **Cue Musik & SFX:** `sfx_chime_clear` di `4:37`; `sfx_gear_click` halus di `4:44`; *resolve* D Mayor selesai rapi di `5:07`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| **25–45%** anak pernah konsultasi pediatrik masalah makan (**40–70%** penyakit kronis; hingga **80%** gangguan perkembangan saraf) | Ya | `pergeline-2025-pfd-review` (`PMC11941252`, `edukasi_klinis` — *narrative review* 36 artikel utama) | Membantu menormalkan pencarian bantuan klinis tanpa stigma |
| Chatoor → Kerzner (2015) → Goday PFD (2019) adalah **evolusi pemahaman medis**, bukan 3 penyakit terpisah | Ya | `pergeline-2025-pfd-review` (`PMC11941252`, `edukasi_klinis`) | Tekankan pergeseran dari dikotomi kaku "organik vs psikologis" ke transdisipliner |
| Chatoor (`2001 / DC:0–3`): 6 tipe gangguan makan dini (3 utama: *Infantile Anorexia*, *Sensory Food Aversion*, *PTFD*); studi observasional **`N = 90` (`6–32 bln`)** → PTFD **resistensi menelan paling tinggi** | Ya | `chatoor-2001-ptfd-observation` (`PMID 11349705`, `observasional` kasus-kontrol) | Sebut 30 PTFD / 30 IA / 30 kontrol pada visual agar transparan |
| Kerzner (2015): **3 perilaku** (*limited appetite*, *selective intake*, *fear of feeding*) × **4 gaya pengasuh** (*responsive*, *controlling*, *indulgent*, *neglectful*) + **8 *red flags*** | Ya | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Sorot gaya *indulgent* yang sama-sama memperkuat selektivitas (selaras Lesson 2.2) |
| Goday (2019): PFD = gangguan asupan oral tidak sesuai usia **setiap hari `≥ 2 minggu`** (**akut `< 3 bln`**, **kronis `≥ 3 bln`**) terkait min. 1 dari **4 domain** (medis, nutrisi, keterampilan makan, psikososial); malnutrisi **25–50%**; makan **`> 30 menit`** | Ya | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman` — konsensus WHO ICF) | Bedakan tegas dari gangguan citra tubuh remaja & variasi budaya sehat |
| SOS Approach: ***Picky Eaters*** (`≥ 30` jenis, kembali pasca-*food jag* `~2 mgg`, toleransi di piring, `≥ 1` mayoritas kategori, semeja, `20–25` langkah, `< 2 thn`) vs ***Problem Feeders*** (`< 20` jenis, menyusut, panik/"*fall apart*", tolak 1 kategori penuh, terpisah, `> 25` langkah, `> 2 thn`) | Ya | `sos-picky-vs-problem-feeder` (`edukasi_klinis`, Dr. Kay Toomey, 2026) | **WAJIB TEGASKAN:** SOS = **kerangka edukasi reflektif non-diagnostik** (BUKAN diagnosis medis resmi), dan istilah *Selective Intake* milik Kerzner (2015) |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menyajikan *Problem Feeder* atau kuesioner SOS Approach sebagai **diagnosis medis resmi** — wajib tegaskan secara eksplisit di VO dan banner layar sebagai **kerangka edukasi reflektif non-diagnostik**; diagnosis PFD hanya oleh Sp.A & tim profesional.
2. **DILARANG** mencampur istilah seolah SOS Approach menggunakan istilah *"Selective Eater"* — pisahkan tegas: SOS membandingkan *Picky Eaters* vs *Problem Feeders*, sedangkan *Selective Intake* adalah terminologi Kerzner (2015).
3. **DILARANG** menyebut Chatoor, Kerzner, dan Goday sebagai "tiga penyakit yang berbeda-beda" — jelaskan sebagai garis evolusi kerangka klinis.
4. **DILARANG** mengklaim proporsi kurikulum `71% / 29%` (`5 vs 2 lesson`) seolah-olah angka epidemiologi klinis universal — di VO gunakan kalimat akurat `"mayoritas pemicu harian"` (sesuai MDX), sementara rasio `5/7 (71%)` vs `2/7 (29%)` hanya dipakai sebagai peta struktur pelajaran Modul 2.
5. **DILARANG** mendorong *self-diagnosis* atau menyalahkan orang tua atas PFD/*Problem Feeder* — tegaskan literasi komunikasi dengan dokter dan kolaborasi tim multidisiplin.
6. **DILARANG** menyebut merek komersial (susu medis khusus, suplemen, terapi komersial, atau klinik tertentu).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia (termasuk anak menangis), emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-2-5.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Coral `#FF5757` di kanan-atas, plus angka hantu `PFD` (`opacity 0.07`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 2 · LESSON 2.5` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `96px`, 3 baris):
    - Baris 1: **`PICKY EATER`** (`#D5F1E8`)
    - Baris 2: **`VS PROBLEM`** (`#FCBF10`)
    - Baris 3: **`FEEDER & PFD`** (`#FFFFFF`)
  - Sub-pill bawah miring `-2deg` (`#FFE4E0` fill, `#B82B2B` teks): `4 Domain PFD · 7 Indikator Reflektif SOS`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero gabungan `pfd-4-gears-icf.svg` (4 roda gigi warna v1.1 mengelilingi poros `PFD`) disertai dua chip kontras di bawahnya: `≥30 Jenis` (Teal) vs `<20 Jenis` (Coral).
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-02/02-05-klasifikasi-perilaku-pfd.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Evolusi Pemahaman Medis: Chatoor → Kerzner → Goday (PFD)` | `<Timestamp t="0:31" label="Peta Evolusi 3 Era Klasifikasi Klinis" />` | Pengantar garis evolusi sebelum komponen `<Tabs>` |
| Tab `1. Era Chatoor` / paragraf PTFD | `<Timestamp t="0:46" label="6 Tipe Chatoor & Studi PTFD (N = 90)" />` | Penjelasan *Infantile Anorexia*, *Sensory Food Aversion*, & resistensi menelan PTFD |
| Tab `2. Era Kerzner` / paragraf gaya pengasuh | `<Timestamp t="1:20" label="Matriks Kerzner: 3 Perilaku × 4 Gaya Pengasuh" />` | Interaksi gaya *indulgent* & *controlling* |
| `## Memahami 4 Domain Terpadu Pediatric Feeding Disorder (PFD)` | `<Timestamp t="1:47" label="4 Roda Gigi Domain & Ambang ≥2 Minggu PFD" />` | Konsensus Goday (2019), akut `<3 bln` vs kronis `≥3 bln`, malnutrisi `25–50%` |
| `## Picky Eater vs Problem Feeder (Kerangka Edukasi SOS Approach)` | `<Timestamp t="2:41" label="7 Indikator SOS (Reflektif Non-Diagnostik)" />` | Kalibrasi non-diagnostik & perbandingan `≥30` vs `<20` jenis makanan |
| `## Refleksi Terpandu: Picky Eater atau Perlu Evaluasi Problem Feeder?` | `<Timestamp t="3:50" label="Cara Pakai Kuesioner Refleksi dengan Tenang" />` | Sebelum komponen `<SelfAssessment id="self-assess-2-5" />` |
| `Kapan Harus ke Dokter?` | `<Timestamp t="4:03" label="8 Red Flags Kerzner & Tim Multidisiplin" />` | Blok Alert Crimson & jejaring kolaborasi klinis |
| `## Jembatan Menuju Lesson 2.6 & 2.7: Kapan Kita Perlu Menengok Akar Medis?` | `<Timestamp t="4:36" label="5 Fondasi Non-Medis Tuntas → Akar Medis 2.6 & 2.7" />` | Jembatan natural dari 5 lesson non-medis ke ADB/saluran cerna (`2.6`) & ISK/laringomalasia (`2.7`) |
