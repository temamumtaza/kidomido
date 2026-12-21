# Production Brief · Lesson 3.1: Empat Pilar MPASI WHO & IDAI (`l-3-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video pembuka Modul 3, Lesson `3.1` Kursus Anti-GTM Kidomido. Seluruh angka celah energi, Empat Pilar MPASI WHO & IDAI (2018), pembaruan praktis WHO (2023), standar keamanan dapur, serta tiga tanda kesiapan fisik telah disinkronkan 100% dengan [03-01-empat-pilar-mpasi.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-03/03-01-empat-pilar-mpasi.mdx) dan [modul-03-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-03-evidence.md) (`M3-C01`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.1` · `videos/l-3-1/` (HTML: `/videos/l-3-1/index.html`, MP4: `/videos/l-3-1.mp4`, Poster: `/videos/l-3-1.jpg`, Captions: `/videos/l-3-1.vtt`) |
| **Judul & Subjudul** | **Empat Pilar MPASI WHO & IDAI**: *Timely, Adequate, Safe, Properly Fed & tanda kesiapan oromotor 6 bulan* |
| **Sumber MDX & Evidence** | `content/modul-03/03-01-empat-pilar-mpasi.mdx` · `research/modul-03-evidence.md` (`M3-C01`) · 5 sumber terverifikasi (`who-cf-health-topic`, `idai-2018-mpasi-booklet`, `who-2023-cf`, `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy`) |
| **Target Durasi & Frame** | **3:24** (`204 detik`, `6.120 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **454 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-1/vo-script.txt)), ritme presenter natural **~133,5 WPM** efektif (~138 WPM bicara aktif + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Angka Kunci Diucapkan Langsung × Visual Kinetik Memperkuat (*Spoken Core Numbers, Kinetic Visual Depth*):** VO langsung menyampaikan angka inti (`180 hari`, `30%`, `50%`, `70%`, `< 5°C`, `2 jam`, `nol madu < 1 tahun`, `7 bulan`) tanpa menyuruh penonton membaca sendiri di layar (`0×` frasa "di layar"). Panggung visual memperkuatnya lewat grafik bertumpuk kinetik, peta tautan 4 pilar + WHO (2023), instrumen suhu dapur, serta sitasi primer secara bertahap (*progressive reveal* / *spotlight*) agar tetap **bold kinetik, lega, anti-slide PPT, dan anti-website**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **9 Scene** (`s01`–`s09`), 4 Act terstruktur + jembatan ke Lesson `3.2` |
| **Arc Emosi** | Rasa ingin tahu ilmiah ("mengapa lewat 180 hari ASI tak bisa berjalan sendiri?") → Jernih melihat lonjakan celah energi `30% → 50% → 70%` & zat besi/seng → Tertata lewat Empat Pilar WHO & IDAI + WHO (2023) → Terampil di dapur (menu lengkap hewani sejak hari pertama, suhu `< 5°C`, batas `2 jam`, nol madu) → Peka membaca isyarat lapar–kenyang & 3 tanda kesiapan fisik → Lega membedakan fase tumbuh `< 6 bulan` vs siap MPASI → Siap masuk Lesson `3.2` |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, *sentence case* wajib untuk judul/kartu ≥ 4 kata; ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata seperti `MODUL 3 · 3.1`, `180 HARI`, `4 PILAR`; `font-variant-numeric: tabular-nums`) · **Poppins** (`400`–`600`) untuk rincian pilar & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, dan tanpa garis tepi kiri (*left-border stripe*).** Seluruh visual kalender `180 hari`, grafik celah energi, instrumen dapur, dan sumbu postur kesiapan wajib memakai **objek flat-vector geometris atau Three.js prosedural seek-safe** dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: identitas Kidomido di pembuka (`s01`), penutup (`s09`), & thumbnail poster.
  - `illo-bowl.svg`: mangkuk MPASI lengkap hari pertama (`s04`) & penutup (`s09`).
  - `illo-sprout.svg`: simbol fondasi tumbuh sehat di gerbang Modul 3 (`s01`, `s09`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `day-180-threshold.svg`: garis linimasa biologis `Hari 1 → Hari 180` (batang Slate penuh `100% ASI`) yang terbelah di penanda bersinar Star Yellow `180 HARI` membuka gerbang `MPASI + ASI`.
  2. `energy-iron-gap-bars.svg`: diagram 4 kolom bertumpuk usia `0–6 bln (100% ASI)` → `6–8 bln (30% MPASI · 200 kkal)` → `9–11 bln (50% · 300 kkal)` → `12–23 bln (70% · 550 kkal)` dengan pita atas Coral `Simpanan zat besi & seng menipis` + 3 chip *problem nutrients* (`Zat besi`, `Seng`, `Vitamin B6`).
  3. `pedoman-bridge-map.svg`: arsitektur dua kolom terhubung garis animasi Teal: kiri 4 Pilar vertikal (`Timely`, `Adequate`, `Safe`, `Properly Fed`, WHO & IDAI 2018) ↔ kanan 3 penguatan dapur WHO (2023) (`Lauk hewani harian`, `Nol pemanis berlebih`, `ASI tetap berlanjut`).
  4. `timely-adequate-split.svg`: kalender `180 HARI` + catatan prematur/BBLR di kiri; mangkuk komposisi lengkap hari pertama (`Karbohidrat`, `Hewani: daging/ikan/telur`, `Lemak`, `Sayur & buah`) di kanan dengan stempel Coral dicoret ~~`Menu tunggal buah`~~ + tag `Nol jus < 1 tahun`.
  5. `safe-kitchen-five-grid.svg`: instrumen keamanan dapur geometris (tetes sabun, 2 talenan terpisah mentah vs matang, panci termometer matang, lemari es `< 5°C`, jam batas `2 jam suhu ruang` dicoret, sendok-mangkuk) + stempel Alert Crimson tegas **`Nol madu < 1 tahun (botulisme)`**.
  6. `responsive-cues-wave.svg`: visual gelombang isyarat lapar–kenyang bersih (tanpa wajah manusia) dengan 2 kartu simbol sinyal kenyang (`Menutup mulut`, `Memalingkan kepala`) yang disambut bingkai Teal `"Hargai sinyal kenyang"`.
  7. `readiness-posture-cards.svg`: 3 kartu kesiapan fisik geometris (sumbu kepala-leher tegak `90°`, tumpuan duduk dibantu ringan, panah lidah tidak mendorong keluar + ketertarikan menuju mangkuk) + pita lembut catatan `Belum stabil mendekati 7 bulan → bicarakan ke dokter anak`.
  8. `under-six-myth-filter.svg`: papan perbandingan bersih `< 6 bulan`: kiri 3 kartu fase tumbuh normal (`Gelisah`, `Sering bangun malam`, `Tangan masuk mulut`) berlabel Teal `"Fase tumbuh & eksplorasi normal"` vs stempel Coral dicoret ~~`Alasan MPASI dini`~~.
  9. `four-pillars-temple.svg`: 4 pilar warna berbeda (`Timely`, `Adequate`, `Safe`, `Properly Fed`) menyangga atap Navy lalu meluncur membuka gerbang `Lesson 3.2`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `Clock`, `Utensils`, `ShieldCheck`, `HeartHandshake`, `Thermometer`, `Droplets`, `Ban`, `CheckCircle2`, `AlertTriangle`, `Stethoscope`, `Calendar`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| *i-de-a-i* | **i-de-a-i** | Di `vo-script.txt` ditulis `i-de-a-i` agar TTS melafalkan tiap huruf secara jernih |
| *WHO* | **we-ha-o** | Natural Indonesia, konsisten di seluruh modul |
| *MPASI* | **em-pe-a-si** | Konsisten di seluruh seri |
| *ASI* | **a-si** | Natural dan hangat |
| *GTM* | **ge-te-em** | Dieja lembut, bukan *"getem"* |
| *botulisme* | **bo-tu-LIS-me** | Jelas saat larangan madu di bawah satu tahun |
| *adekuat* | **a-de-KU-at** | Jernih sebagai padanan Indonesia *Adequate* |
| *Celsius* | **SEL-si-us** | Jernih saat menyebut lima derajat Celsius |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang hangat, jernih, dan penuh rasa ingin tahu ilmiah, berbicara akrab bersama **"Bunda dan Ayah"** dan **"si kecil"**. Nada penasaran hangat saat melontarkan pertanyaan hari ke-180 (`s01`), jernih dan mengalir saat mengucapkan persentase celah energi (`s02`), terstruktur saat menguraikan Empat Pilar (`s03`–`s06`), protektif dan tegas pada suhu `< 5°C`, batas `2 jam`, dan nol madu (`s05`), lalu lembut meluruskan salah paham di bawah 6 bulan (`s08`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`** (seragam di seluruh video inti Kidomido)
- **Input Naskah:** `videos/l-3-1/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text TTS-safe bebas markdown, angka mentah, dan simbol)
- **Output Wajib per Scene:** `public/videos/l-3-1/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, curious, trustworthy Indonesian like a friendly parenting educator presenting to Indonesian parents (Bunda dan Ayah). Keep a relaxed, articulate pace around 133 to 138 words per minute with crisp natural breathing pauses between paragraphs. Pronounce acronyms and terms smoothly: ASI (a-si), MPASI (em-pe-a-si), GTM (ge-te-em), WHO (we-ha-o), i-de-a-i, Celsius (SEL-si-us), botulisme (bo-tu-LIS-me). Open with genuine scientific curiosity on the 180-day question, sound clear when stating 30, 50, and 70 percent energy gaps, stay firmly protective on under-5-degree storage, 2-hour room limit, and zero honey under one year, and keep a calm reassuring tone when clarifying normal under-6-month behavior."*

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **G Mayor** (*fresh-warm editorial*), instrumen *felt piano*, *gentle acoustic guitar pluck*, *soft marimba pulse*, dan *subtle warm strings* saat merangkum 4 pilar.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat pergantian Act (`0:50`, `2:25`) dan `+4 dB` di penutup (`3:18–3:24`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + pluck gitar ringan (membangun rasa ingin tahu ilmiah).
    - `s03`–`s06`: marimba halus masuk membangun ritme Empat Pilar yang terstruktur.
    - `s07`–`s08`: aransemen jernih dan tenang saat tanda kesiapan fisik & pelurusan mitos `< 6 bulan`.
    - `s09`: kembali hangat dengan akor G Mayor menuju Lesson `3.2`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_soft_whoosh.wav`: transisi morfik lembut antar-scene.
  - `sfx_bar_rise.wav`: 4 nada naik halus saat batang celah energi 0–23 bulan muncul (`s02`).
  - `sfx_pillar_lock.wav`: klik kayu lembut saat tiap pilar terkunci (`s03`–`s06`).
  - `sfx_stamp_clear.wav`: stempel halus saat mencoret mitos menu tunggal (`s04`), larangan madu (`s05`), dan mitos `< 6 bulan` (`s08`).
  - `sfx_caution_pulse.wav`: denyut lembut pada catatan kepala belum stabil di 7 bulan (`s07`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini (tanpa `[...]` dan `**`) identik 100% (**454 kata**) karakter-demi-karakter dengan plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-3-1/vo-script.txt).

### [s01 · 0:00–0:20] Hook Ilmiah: Mengapa Hari ke-180 Mengubah Segalanya? *(45 kata)*
[hangat, memancing rasa ingin tahu ilmiah] Selama **enam bulan pertama**, ASI saja sudah cukup sempurna menopang tumbuh kembang bayi. Lalu kenapa tepat lewat **hari keseratus delapan puluh**, ASI tiba-tiba tidak lagi bisa berjalan sendirian? [jernih, menyambut] Di awal **Modul tiga** ini, kita membedah alasan biologisnya sekaligus **empat fondasi MPASI** dari **WHO dan i-de-a-i**.

### [s02 · 0:20–0:50] Celah Energi 30% → 50% → 70% & Problem Nutrients *(67 kata)*
[presenter natural, jelas pada angka] Lewat usia **enam bulan**, kebutuhan energi bayi terus melaju sementara pasokan ASI tidak cukup lagi berjalan sendiri. **Celah energi** yang harus ditutup makanan padat melonjak dari sekitar **tiga puluh persen** di **enam sampai delapan bulan**, **lima puluh persen** di **sembilan sampai sebelas bulan**, hingga **tujuh puluh persen** di **dua belas sampai dua puluh tiga bulan**. [penekanan lembut] Di saat bersamaan, simpanan **zat besi dan seng** bawaan lahir mulai menipis.

### [s03 · 0:50–1:09] Kerangka Empat Pilar WHO & IDAI + Penguatan WHO 2023 *(43 kata)*
[jernih, hangat, terstruktur] Menjawab celah gizi itu, **WHO dan i-de-a-i** merangkum fondasi MPASI dalam **Empat Pilar**: **Tepat Waktu**, **Adekuat**, **Aman**, dan **Diberikan dengan Cara yang Benar**. Pedoman **WHO dua ribu dua puluh tiga** memperkuatnya lewat **lauk hewani harian**, **nol pemanis berlebih**, dan menyusui yang tetap berlanjut.

### [s04 · 1:09–1:39] Pilar 1 (Tepat Waktu) & Pilar 2 (Adekuat): Lengkap Hewani Sejak Hari Pertama *(67 kata)*
[terstruktur, meyakinkan] **Pilar pertama, Tepat Waktu**, berarti makan padat dimulai tepat di usia **enam bulan** sambil ASI berlanjut; khusus bayi **prematur atau berat lahir rendah**, waktu mulai dan suplementasi besinya dibahas bersama dokter anak. [jeda 0.3s] **Pilar kedua, Adekuat**: **i-de-a-i** menegaskan **protein hewani dan nabati hadir sejak hari pertama**, bukan menu tunggal buah. Padukan karbohidrat, **daging, ikan, atau telur**, lemak, serta sayur dan buah, **tanpa jus di bawah satu tahun**.

### [s05 · 1:39–2:09] Pilar 3 (Aman): Standar Suhu Dapur & Nol Madu `< 1 Tahun` *(68 kata)*
[rapi, protektif, jelas pada angka dapur] **Pilar ketiga, Aman**, mencegah infeksi cerna dan diare yang sering memicu GTM. Biasakan **cuci tangan pakai sabun**, **pisahkan talenan mentah dan matang**, serta masak lauk matang merata. Simpan makanan dingin di kulkas bersuhu **di bawah lima derajat Celsius**, jangan diamkan makanan matang **lebih dari dua jam** di suhu ruang, sajikan dengan **sendok dan mangkuk**, [penekanan tegas] serta pegang aturan tegas: **nol madu di bawah usia satu tahun** karena risiko **botulisme**.

### [s06 · 2:09–2:25] Pilar 4 (Diberikan dengan Cara yang Benar): Peka Isyarat Lapar–Kenyang *(36 kata)*
[hangat, menenangkan] **Pilar keempat, Diberikan dengan Cara yang Benar**, berarti membaca **isyarat lapar dan kenyang** anak secara responsif. Ketika si kecil sudah menutup mulut atau memalingkan kepala, **hargai sinyal kenyangnya** agar pengalaman makan tetap terasa aman dan menyenangkan.

### [s07 · 2:25–2:47] Tiga Tanda Kesiapan Fisik IDAI & Catatan Stabilitas Kepala *(49 kata)*
[cermat, edukatif] Selain usia **enam bulan**, cek **tiga tanda kesiapan fisik i-de-a-i**: **kepala tegak stabil**, **bisa duduk dengan sedikit bantuan**, serta **refleks menjulur lidah berkurang** diikuti ketertarikan meraih makanan saat sendok mendekat. [tenang, protektif] Bila mendekati usia **tujuh bulan** si kecil belum mampu menopang kepala stabil, bicarakan bersama dokter anak sebelum memulai MPASI.

### [s08 · 2:47–3:05] Meluruskan Salah Paham Bayi Gelisah di Bawah 6 Bulan *(41 kata)*
[empatik, meluruskan dengan jernih] Luruskan juga satu anggapan yang kerap menjebak: bayi **di bawah enam bulan** yang **gelisah**, **sering bangun malam**, atau **memasukkan tangan ke mulut** sedang menjalani **fase tumbuh normal**. Tanda itu **bukan alasan memulai MPASI dini** sebelum kontrol kepala dan usianya benar-benar siap.

### [s09 · 3:05–3:24] Penutup & Jembatan ke Lesson 3.2 *(38 kata)*
[hangat, ringan, praktis] **Empat pilar dan tanda kesiapan** ini siap menjadi pegangan hari pertama di dapur. Coba cek pemahaman Bunda dan Ayah lewat **kuis singkat di bawah**, lalu lanjut ke **Lesson tiga titik dua** untuk menakar **tekstur, frekuensi, dan ukuran mangkuk**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy → `s02` Off-white → `s03` Dark Navy → `s04` Deep Teal → `s05` Off-white → `s06` Deep Navy → `s07` Deep Slate → `s08` Off-white → `s09` Dark Navy. *(0 permukaan sama berurutan, ≥ 2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` · Hook Ilmiah: Mengapa Hari ke-180 Mengubah Segalanya?
- **Timing & Act:** `0:00–0:20` (`20s` · frame `0–600`) · Act 1: Titik Balik Hari ke-180
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.18`) kiri-bawah + **Star Yellow** `#FCBF10` (`opacity 0.14`) kanan-atas + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `180 HARI` (`Fredoka 700 tabular-nums`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas (`x: 1740, y: 80`): `logo-mark.svg` (`56×56px`).
  - Atas (`y: 110`): badge pill `MODUL 3 · 3.1` (`#12977A`, teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744` (*sentence case*): **`Empat pilar MPASI WHO dan IDAI`**.
  - Tengah (`y: 350–810`): `day-180-threshold.svg` menampilkan garis linimasa horizontal `0–6 bulan (100% ASI)` yang menyala utuh lalu berhenti pada gerbang bercahaya `HARI 180` dengan tanda tanya kinetik dan 4 lencana pilar mikro meluncur membuka ke kanan.
- **Visual Hero:** `day-180-threshold.svg` dengan animasi titik waktu melaju hingga `Hari 180` lalu membelah jalur menjadi `ASI + MPASI`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selama enam bulan pertama, ASI saja sudah cukup sempurna"* → Garis `0–6 bulan` terisi utuh Slate `#5B6B8F` dengan tag `100% ASI`.
  - Saat VO: *"tepat lewat hari keseratus delapan puluh, ASI tiba-tiba tidak lagi bisa berjalan sendirian?"* → Gerbang Star Yellow `180 HARI` menyala kuat dengan tanda tanya kinetik.
  - Saat VO: *"Di awal Modul tiga ini... empat fondasi MPASI dari WHO dan i-de-a-i"* → Badge `MODUL 3 · 3.1` & slab `Empat pilar MPASI WHO dan IDAI` mengunci rapi bersama `illo-sprout.svg`.
- **Detail Visual Pelengkap:** Sub-badge halus `WHO Guideline (2023) · UKK NPM IDAI (2018)` muncul di bawah slab judul tanpa memperpanjang VO.
- **Sitasi Mikro (`source_on_screen`):** `Acuan: WHO Guideline (2023); Booklet & Leaflet UKK NPM IDAI (2018)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.03`. **Transisi keluar (`19.2s–20.0s`):** garis linimasa `Hari 180` memanjang menjadi sumbu X 4 kolom usia yang menyapu panggung ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + pluck gitar `90 BPM`; `sfx_wood_tick` pada gerbang `180 HARI`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` · Celah Energi 30% → 50% → 70% & Problem Nutrients
- **Timing & Act:** `0:20–0:50` (`30s` · frame `600–1500`) · Act 1: Fisiologi Celah Energi & Zat Gizi Kritis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + pita peringatan atas **Coral Tint** `#FFE4E0` untuk zona `> 6 bulan`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `30·50·70` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Celah energi dan simpanan zat besi lewat 6 bulan`**.
  - Tengah (`y: 250–805`): `energy-iron-gap-bars.svg` (`1560×525px`): 4 batang vertikal bertumpuk (`rx: 14px`, angka `tabular-nums`):
    1. **`0–6 bln`**: `100% ASI` (Slate `#5B6B8F`).
    2. **`6–8 bln`**: `70% ASI` + **`30% MPASI`** (`200 kkal/hari`, Teal `#12977A`).
    3. **`9–11 bln`**: `50% ASI` + **`50% MPASI`** (`300 kkal/hari`, Teal `#12977A`).
    4. **`12–23 bln`**: `30% ASI/susu` + **`70% MPASI`** (`550 kkal/hari`, Teal `#12977A`).
  - Pita atas batang 2–4 (`#FFE4E0`, border keliling `#FF5757`, `rx: 14px`): **`Simpanan zat besi dan seng bawaan lahir menipis`** + 3 chip *problem nutrients* (`Zat besi` · `Seng` · `Vitamin B6`).
- **Visual Hero:** `energy-iron-gap-bars.svg` dengan porsi Teal membesar `30% → 50% → 70%` sinkron langsung dengan ucapan VO.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Lewat usia enam bulan, kebutuhan energi bayi terus melaju"* → Batang `0–6 bln` (`100% ASI`) terisi lalu garis batas `6 bulan` melesat naik.
  - Saat VO: *"sekitar tiga puluh persen di enam sampai delapan bulan, lima puluh persen di sembilan sampai sebelas bulan, hingga tujuh puluh persen di dua belas sampai dua puluh tiga bulan"* → Tiga batang Teal melesat berurutan menampilkan counter `30%`, `50%`, dan `70%` beserta sub-angka `200`, `300`, `550 kkal/hari`.
  - Saat VO: *"simpanan zat besi dan seng bawaan lahir mulai menipis"* → Pita Coral atas menyala dan 3 chip *problem nutrients* (`Zat besi`, `Seng`, `Vitamin B6`) memantul masuk.
- **Detail Visual Pelengkap:** Sub-label mikro di bawah tiap kolom mencantumkan estimasi energi (`200 / 300 / 550 kkal/hari`) dan catatan sumber *problem nutrients* `Dewey & Brown (2003)`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Dewey & Brown, Food Nutr Bull (2003); UKK NPM IDAI (2018); IDAI (2020); WHO (2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`49.2s–50.0s`):** keempat batang vertikal memanjang lalu berputar menjadi 4 kolom arsitektur pilar di atas panggung gelap Navy `s03`.
- **Cue Musik & SFX:** 4× `sfx_bar_rise` sinkron 4 kolom usia; `sfx_wood_tick` pada chip mikronutrien; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` · Kerangka Empat Pilar WHO & IDAI + Penguatan WHO 2023
- **Timing & Act:** `0:50–1:09` (`19s` · frame `1500–2070`) · Act 2: Empat Pilar & Pembaruan WHO (2023)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#1A2744`.
  - Lapis 2: Radial glow **Teal** `#12977A` (`opacity 0.16`) kiri + **Star Yellow** `#FCBF10` (`opacity 0.12`) kanan + garis tautan putus-putus.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 PILAR` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`Empat pilar MPASI dan penguatan WHO (2023)`**.
  - `pedoman-bridge-map.svg`: 2 panel sejajar (`740×640px`, fill `#0F1A30`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#12977A`) · `Empat pilar MPASI (WHO & IDAI 2018)`:**
      1. `1 · Tepat waktu` (*Timely*), chip `#D5F1E8`.
      2. `2 · Adekuat` (*Adequate*), chip `#FFF2C7`.
      3. `3 · Aman` (*Safe*), chip `#E8EBF2`.
      4. `4 · Cara yang benar` (*Properly Fed*), chip `#FFE4E0`.
    - **Panel Kanan (Border `#FCBF10`) · `Penguatan pedoman WHO (2023)`:**
      - `Lauk hewani harian` (*daging, ikan, telur*).
      - `Nol pemanis, gula, dan garam berlebih`.
      - `Menyusui tetap berlanjut hingga ≥ 2 tahun`.
- **Visual Hero:** `pedoman-bridge-map.svg` dengan garis cahaya Teal menautkan 4 pilar ke 3 penguatan WHO (2023).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Empat Pilar: Tepat Waktu, Adekuat, Aman, dan Diberikan dengan Cara yang Benar"* → 4 kartu pilar kiri menyala berurutan memunculkan pasangan istilah Indonesia–Inggris.
  - Saat VO: *"Pedoman WHO dua ribu dua puluh tiga memperkuatnya lewat lauk hewani harian, nol pemanis berlebih, dan menyusui yang tetap berlanjut"* → Panel kanan & 3 kartu aksi WHO (2023) meluncur menyala berurutan.
- **Detail Visual Pelengkap:** Istilah internasional (`Timely · Adequate · Safe · Properly Fed`) tampil sebagai sub-label rapi di tiap kartu kiri bersama kutipan mikro WHO (2023) `"6 months (180 days) while continuing to breastfeed"`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: WHO Complementary Feeding; Booklet UKK NPM IDAI (2018); WHO Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out. **Transisi keluar (`1:08.2–1:09.0`):** kartu Pilar 1 dan Pilar 2 meluas memenuhi layar menjadi Color-block Deep Teal `s04`.
- **Cue Musik & SFX:** Marimba pulse masuk; 4× `sfx_pillar_lock` di kiri + 3× `sfx_wood_tick` di kanan; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` · Pilar 1 (Tepat Waktu) & Pilar 2 (Adekuat): Lengkap Hewani Sejak Hari Pertama
- **Timing & Act:** `1:09–1:39` (`30s` · frame `2070–2970`) · Act 2: Membedah Empat Pilar (Bagian 1)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Teal** `#0E7C64`.
  - Lapis 2: Garis geometris lembut `#12977A` (`opacity 0.35`) + halo terang di belakang 2 kartu putih.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PILAR 1–2` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - `timely-adequate-split.svg`: 2 kartu putih berdampingan (`780×720px`, `#FFFFFF`, `rx: 24px`, border keliling `2px` `#D5F1E8`, nol left-border stripe):
    - **Kartu Kiri · `Pilar 1 · Tepat waktu (Timely)`:**
      - Kalender geometris **`6 bulan / 180 hari`** + chip `ASI berlanjut`.
      - Kotak catatan `#FFF2C7` border `#FCBF10`: **`Bayi prematur atau berat lahir rendah`** → *Waktu mulai & suplementasi besi dibahas bersama dokter anak*.
    - **Kartu Kanan · `Pilar 2 · Adekuat (Adequate)`:**
      - `illo-bowl.svg` dikelilingi 4 chip lengkap hari pertama: **`Karbohidrat`** · **`Hewani (daging, ikan, telur)`** · **`Lemak`** · **`Sayur dan buah`**.
      - Stempel Coral `#FFE4E0` dicoret rapi: ~~`Menu tunggal buah`~~.
      - Strip bawah Slate `#E8EBF2`: **`Tanpa jus buah di bawah usia 1 tahun`** (`IDAI 2018; WHO 2023`).
- **Visual Hero:** `timely-adequate-split.svg` dengan coretan tegas pada mitos menu tunggal saat 4 chip menu lengkap mengunci ke dalam mangkuk.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Pilar pertama, Tepat Waktu, berarti makan padat dimulai tepat di usia enam bulan sambil ASI berlanjut"* → Kalender `6 bulan / 180 hari` memantul menyala.
  - Saat VO: *"khusus bayi prematur atau berat lahir rendah, waktu mulai dan suplementasi besinya dibahas bersama dokter anak"* → Kotak kuning catatan klinis WHO (2023) muncul.
  - Saat VO: *"Pilar kedua, Adekuat: i-de-a-i menegaskan protein hewani dan nabati hadir sejak hari pertama, bukan menu tunggal buah"* → Stempel mitos dicoret rapi, protein hewani & nabati mengunci ke mangkuk.
  - Saat VO: *"karbohidrat, daging, ikan, atau telur, lemak, serta sayur dan buah, tanpa jus di bawah satu tahun"* → Empat chip & strip `Tanpa jus < 1 tahun` menyala berurutan.
- **Detail Visual Pelengkap:** Catatan mikro di kartu kanan menampilkan rujukan halaman primer `Booklet UKK NPM IDAI (2018, hal. 16) · WHO (2023 Rec 4)`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 16); WHO Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`1:38.2–1:39.0`):** bingkai mangkuk kanan membesar menjadi perisai higienis menyapu kanvas ke Off-white `s05`.
- **Cue Musik & SFX:** `sfx_pillar_lock` pada tiap kartu; `sfx_stamp_clear` saat mencoret mitos menu tunggal; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` · Pilar 3 (Aman): Standar Suhu Dapur & Nol Madu `< 1 Tahun`
- **Timing & Act:** `1:39–2:09` (`30s` · frame `2970–3870`) · Act 2: Membedah Empat Pilar (Bagian 2)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid higienis **Slate Tint** `#E8EBF2` + pita peringatan bawah **Alert Crimson Tint** `#FDECEC`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SAFE · <5°C` (`Fredoka 700 tabular-nums`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Slate `#45557A` teks putih: **`Pilar 3 · Aman dan standar keamanan dapur`**.
  - `safe-kitchen-five-grid.svg`: 5 kartu instrumen dapur tersusun 3 atas + 2 bawah (`#FFFFFF`, `rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe):
    1. **`01 · Cuci tangan pakai sabun`** (`Droplets`): Tangan pengasuh & si kecil sebelum makan.
    2. **`02 · Pisahkan talenan mentah dan matang`** (`ShieldCheck`): Cegah kontaminasi silang daging/ikan mentah.
    3. **`03 · Masak lauk matang merata`** (`Thermometer`): Daging, ikan, & telur tanpa setengah matang.
    4. **`04 · Kulkas < 5°C dan batas 2 jam`** (`Clock`): Simpan dingin `< 5°C`; lewat `2 jam` di suhu ruang jangan dipakai lagi.
    5. **`05 · Sendok dan mangkuk bersih`** (`Utensils`): Bukan botol dot.
  - **Banner Larangan Mutlak Bawah (`y: 805`, fill `#B82B2B`, `rx: 20px`, border keliling `#FDECEC`):** chip `Ban` putih + `Fredoka 700`: **`Aturan tegas: nol madu di bawah usia 1 tahun`** · sublabel `#FFF2C7`: *Risiko botulisme pada bayi (Booklet UKK NPM IDAI 2018, hal. 12–13)*.
- **Visual Hero:** `safe-kitchen-five-grid.svg` dengan termometer `< 5°C`, 2 talenan berpisah, dan stempel Crimson `Nol madu < 1 tahun`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cuci tangan pakai sabun, pisahkan talenan mentah dan matang, serta masak lauk matang merata"* → Kartu `01`, `02`, `03` menyala berurutan cepat.
  - Saat VO: *"Simpan makanan dingin di kulkas bersuhu di bawah lima derajat Celsius, jangan diamkan makanan matang lebih dari dua jam di suhu ruang"* → Kartu `04` membesar *spotlight* menyorot angka **`< 5°C`** dan jam **`> 2 jam`** dicoret.
  - Saat VO: *"sajikan dengan sendok dan mangkuk"* → Kartu `05` menyala.
  - Saat VO: *"nol madu di bawah usia satu tahun karena risiko botulisme"* → Banner Crimson bawah menghantam masuk tegas.
- **Detail Visual Pelengkap:** Penanda visual `Diare berulang → nafsu makan anjlok` muncul singkat di awal kartu sebelum fokus masuk ke 5 instrumen dapur.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 12–13); WHO Complementary Feeding` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah menuju banner madu. **Transisi keluar (`2:08.2–2:09.0`):** ikon sendok dan mangkuk dari Kartu 05 melayang ke tengah membuka iris melingkar Deep Navy `s06`.
- **Cue Musik & SFX:** 5× `sfx_wood_tick` pada 5 kartu dapur; `sfx_stamp_clear` tegas pada banner `Nol madu < 1 tahun`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` · Pilar 4 (Diberikan dengan Cara yang Benar): Peka Isyarat Lapar–Kenyang
- **Timing & Act:** `2:09–2:25` (`16s` · frame `3870–4350`) · Act 2: Pilar Keempat Secara Ringkas & Fokus
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow lembut **Coral** `#FF5757` (`opacity 0.14`) kiri + **Teal** `#12977A` (`opacity 0.18`) kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RESPONSIF` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`Pilar 4 · Diberikan dengan cara yang benar`**.
  - **Sisi Kiri (`760px`) · `responsive-cues-wave.svg`:** Diagram gelombang sinyal lapar–kenyang bersih (tanpa wajah manusia) dengan 2 kartu simbol sinyal kenyang: **`Menutup mulut`** & **`Memalingkan kepala`** → panah Teal **`Hargai sinyal kenyangnya`**.
  - **Sisi Kanan (`820px`) · Kartu Kutipan Resmi IDAI (2018) (`#1A2744`, border keliling `2px` `#12977A`, `rx: 24px`, nol left-border stripe):**
    - Kutipan verbatim (`Fredoka 600`, `36px`, `#FFFFFF`): *"MPASI diberikan secara konsisten sesuai dengan sinyal lapar atau kenyang dari anak."*
    - Sub-badge Teal `#D5F1E8`: `Booklet UKK NPM IDAI (2018, hal. 2) · WHO Guideline (2023)`.
- **Visual Hero:** `responsive-cues-wave.svg` yang memperlihatkan ritme membaca isyarat lapar dan kenyang tanpa memaksa.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Pilar keempat, Diberikan dengan Cara yang Benar, berarti membaca isyarat lapar dan kenyang anak secara responsif"* → Header, gelombang sinyal, & kartu kutipan IDAI menyala.
  - Saat VO: *"menutup mulut atau memalingkan kepala, hargai sinyal kenyangnya agar pengalaman makan tetap terasa aman dan menyenangkan"* → Dua chip sinyal kenyang & pita Teal `"Hargai sinyal kenyang"` memantul hangat.
- **Detail Visual Pelengkap:** Chip pratinjau tipis di sudut bawah kartu kanan `Langkah detail meja makan dibahas tuntas di Modul 4` menjaga pemisahan rumah materi tanpa mengulang kuliah bebas layar/suap paksa.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 2); WHO Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:24.2–2:25.0`):** garis gelombang horizontal memutar vertikal menjadi sumbu postur duduk `90°` di atas Deep Slate `s07`.
- **Cue Musik & SFX:** `sfx_pillar_lock` hangat; felt piano menonjol lembut; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` · Tiga Tanda Kesiapan Fisik IDAI & Catatan Stabilitas Kepala
- **Timing & Act:** `2:25–2:47` (`22s` · frame `4350–5010`) · Act 3: Evaluasi Kesiapan Fisik 6 Bulan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Slate** `#45557A`.
  - Lapis 2: Garis grid geometris halus `#5B6B8F` (`opacity 0.25`) + pita catatan lembut bawah Star Yellow `#FFF2C7`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SIAP 6 BLN` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tiga tanda kesiapan fisik memulai MPASI`**.
  - `readiness-posture-cards.svg`: 3 kartu vertikal sejajar (`510×430px`, `#FFFFFF`, `rx: 22px`, border keliling `2px` `#D5F1E8`, nol left-border stripe):
    1. **`01 · Kepala dan leher tegak stabil`**: Sumbu tegak `90°` (*Duduk dengan leher tegak & mengangkat kepala mandiri · IDAI 2018*).
    2. **`02 · Mulai bisa duduk dengan sedikit bantuan`**: Siluet sandaran duduk stabil (tanpa wajah manusia).
    3. **`03 · Refleks menjulur lidah berkurang & tertarik makanan`**: Panah ketertarikan menuju mangkuk + membuka mulut saat sendok mendekat.
  - **Pita Catatan Klinis Spesifik Bawah (`y: 780`, fill `#FFF2C7`, border keliling `2px` `#FCBF10`, `rx: 20px`):** chip `Stethoscope` Navy + teks `#1A2744`: **`Mendekati usia 7 bulan kepala belum stabil?`** *Bicarakan dulu bersama dokter anak sebelum memulai MPASI*.
- **Visual Hero:** `readiness-posture-cards.svg` dengan animasi garis sumbu `90°` stabil pada Kartu 1 dan panah ketertarikan pada Kartu 3.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kepala tegak stabil"* → Kartu 1 memantul, garis sudut `90°` menyala Teal.
  - Saat VO: *"bisa duduk dengan sedikit bantuan"* → Kartu 2 pop-in.
  - Saat VO: *"refleks menjulur lidah berkurang diikuti ketertarikan meraih makanan saat sendok mendekat"* → Kartu 3 pop-in dengan panah ke arah sendok.
  - Saat VO: *"Bila mendekati usia tujuh bulan si kecil belum mampu menopang kepala stabil, bicarakan bersama dokter anak"* → Pita catatan bawah menyala tenang.
- **Detail Visual Pelengkap:** Kartu `01` menampilkan redaksi verifikasi Booklet IDAI 2018 hal. 3 (`"Duduk dengan leher tegak & mengangkat kepala mandiri"`) dan Kartu `03` mencantumkan istilah mikro `Tongue thrust berkurang`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 3–4); WHO Guideline (2023)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out. **Transisi keluar (`2:46.2–2:47.0`):** pita catatan bawah menyapu naik menjadi papan klarifikasi `< 6 bulan` di kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_caution_pulse` lembut pada catatan usia 7 bulan; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` · Meluruskan Salah Paham Bayi Gelisah di Bawah 6 Bulan
- **Timing & Act:** `2:47–3:05` (`18s` · frame `5010–5550`) · Act 3: Pengaman Klinis Usia di Bawah 6 Bulan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Star Yellow Tint** `#FFF2C7` (`opacity 0.50`) di kiri + **Teal Tint** `#D5F1E8` (`opacity 0.45`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `< 6 BLN` (`Fredoka 700 tabular-nums`, `250px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Fase tumbuh normal di bawah 6 bulan`**.
  - `under-six-myth-filter.svg`:
    - Baris atas (`y: 250–580`): 3 kartu putih sejajar (`510×295px`, `rx: 22px`, border keliling `2px` `#12977A`, nol left-border stripe):
      1. **`Bayi tampak gelisah`** *(sering menyusu saat growth spurt)*.
      2. **`Sering bangun di malam hari`** *(pola tidur & lonjakan tumbuh)*.
      3. **`Memasukkan tangan ke mulut`** *(tahap eksplorasi oromotor normal 4–5 bulan)*.
    - Baris bawah (`y: 645–860`): 2 kapsul kontras sejajar:
      - Kiri (Teal `#D5F1E8` teks `#0E7C64`): **`Fase tumbuh normal · Lanjutkan ASI rutin`**.
      - Kanan (Coral `#FFE4E0` dicoret rapi): ~~`Alasan memulai MPASI dini < 6 bulan`~~.
- **Visual Hero:** `under-six-myth-filter.svg` dengan coretan bersih pada stempel MPASI dini dan centang tenang pada fase tumbuh normal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bayi di bawah enam bulan yang gelisah, sering bangun malam, atau memasukkan tangan ke mulut"* → 3 kartu atas pop-in berurutan sinkron per gejala.
  - Saat VO: *"sedang menjalani fase tumbuh normal"* → Kapsul Teal kiri menyala hangat.
  - Saat VO: *"bukan alasan memulai MPASI dini sebelum kontrol kepala dan usianya benar-benar siap"* → Stempel Coral kanan dicoret rapi.
- **Detail Visual Pelengkap:** Sub-label mikro `Growth spurt & eksplorasi oromotor 3–5 bln (WHO 2023; IDAI 2018)` memperjelas konteks tanpa menambah kalimat VO.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: WHO Guideline (2023); Booklet UKK NPM IDAI (2018)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`3:04.2–3:05.0`):** kapsul Teal kiri melebar menjadi 4 pilar utuh di atas panggung Dark Navy `s09`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_stamp_clear` saat mencoret mitos MPASI dini; `sfx_soft_whoosh` ke `s09`.

---

### Scene `s09` · Penutup & Jembatan ke Lesson 3.2
- **Timing & Act:** `3:05–3:24` (`19s` · frame `5550–6120`) · Act 4: Penutup & Jembatan Lesson 3.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Dark Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 14%, **Coral** `#FF5757` 12%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.2` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` Kidomido (`56×56px`).
  - Tengah-atas (`y: 165`): `four-pillars-temple.svg`: 4 pilar terkunci rapi (`Tepat waktu`, `Adekuat`, `Aman`, `Cara yang benar`) menyangga atap Star Yellow **`Pegangan hari pertama di dapur`**.
  - Tengah-bawah (`y: 585`): 2 kartu langkah berikutnya sejajar (`760×265px`, `rx: 22px`, nol left-border stripe):
    - Kiri (`#0E7C64`, teks putih): **`Cek pemahaman lewat kuis singkat`** (`4 soal Lesson 3.1`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Lanjut ke Lesson 3.2 →`**: *Tangga tekstur, frekuensi, dan ukuran mangkuk*.
- **Visual Hero:** 4 pilar berkilau serempak mengunci atap, lalu kartu Lesson `3.2` menyala terang bersama pratinjau 3 anak tangga (`6–8`, `9–11`, `12–23 bln`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Empat pilar dan tanda kesiapan ini siap menjadi pegangan hari pertama di dapur"* → 4 pilar menyala berurutan mengunci atap.
  - Saat VO: *"kuis singkat di bawah, lalu lanjut ke Lesson tiga titik dua untuk menakar tekstur, frekuensi, dan ukuran mangkuk"* → Kartu kiri lalu kartu kanan `Lesson 3.2` menyala terang.
- **Detail Visual Pelengkap:** Kartu kanan menampilkan 3 chip pratinjau angka (`200 kkal`, `300 kkal`, `550 kkal`) sebagai pengantar visual ke Lesson `3.2`.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup & jembatan ke Lesson 3.2).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `3:24`.
- **Cue Musik & SFX:** `sfx_pillar_lock` penutup; *warm G-Major resolve* berakhir bersih di `3:24`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Celah energi MPASI lewat 180 hari: **~30% (6–8 bln)** → **50% (9–11 bln)** → **70% (12–23 bln)**; simpanan **zat besi dan seng** menipis | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy` (`edukasi_klinis`) | Persentase diucapkan langsung di VO; nilai kalori `200/300/550 kkal` & Vitamin B6 melengkapi di grafik layar |
| **Empat Pilar MPASI** (*Tepat Waktu, Adekuat, Aman, Diberikan dengan Cara yang Benar*) + penguatan **WHO (2023)** (hewani harian, nol pemanis berlebih, lanjut ASI) | Ya | `who-cf-health-topic`, `idai-2018-mpasi-booklet`, `who-2023-cf` (`pedoman`) | Memisahkan atribusi 4 Pilar (WHO & IDAI 2018) dari penguatan WHO (2023) |
| **Protein hewani & nabati sejak hari pertama** (bukan menu tunggal buah); karbohidrat, daging/ikan/telur, lemak, sayur/buah; **tanpa jus `< 1 tahun`** | Ya | `idai-2018-mpasi-booklet` hal. 16 (`pedoman`), `who-2023-cf` Rec 4 (`pedoman`) | Bayi prematur/BBLR dibahas bersama dokter anak |
| Standar keamanan dapur: cuci tangan sabun, pisah talenan mentah & matang, masak matang merata, **kulkas `< 5°C`**, **jangan diamkan `> 2 jam` di suhu ruang**, sendok-mangkuk, **nol madu `< 1 tahun` (botulisme)** | Ya | `idai-2018-mpasi-booklet` hal. 12–13 (`pedoman`), `who-cf-health-topic` (`pedoman`) | Seluruh angka suhu & waktu diucapkan langsung di VO |
| 3 tanda kesiapan fisik (kepala tegak stabil, duduk dengan sedikit bantuan, refleks menjulur lidah berkurang & tertarik meraih makanan) + klarifikasi bayi gelisah `< 6 bln` | Ya | `idai-2018-mpasi-booklet` hal. 3–4 (`pedoman`), `who-2023-cf` (`pedoman`) | Redaksi verifikasi Booklet IDAI hal. 3 (`leher tegak & mengangkat kepala mandiri`) tampil presisi di kartu `s07`; catatan organik bila mendekati 7 bulan belum stabil → dokter anak |

### Daftar Larangan (Do Not Say / Do Not Show · Kepatuhan Wajib 100%)
1. **Dilarang** memasukkan catatan hukum/medis bergaya teks legal di VO maupun on-screen (catatan edukasi cukup ada di halaman bacaan MDX).
2. **Dilarang** mengulang kuliah panjang bebas layar, suap paksa, atau membacakan daftar ceklis MDX poin demi poin di dalam VO.
3. **Dilarang** mengulang daftar umum tanda rujukan dokter + aturan 2 minggu (hak milik Lesson `5.1`); cukup 1 kalimat organik khas kesiapan kepala di `s07`.
4. **Dilarang** menganjurkan MPASI dini `< 6 bulan` hanya karena bayi gelisah atau sering bangun malam.
5. **Dilarang** menyebut merek komersial atau menampilkan maskot, wajah manusia, emoji, generative raster image, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Star Yellow `#FCBF10` di kanan-atas, plus angka hantu `180` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · 3.1` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris, *sentence case*):
    - Baris 1: **`Empat pilar`** (`#FCBF10`)
    - Baris 2: **`MPASI`** (`#FFFFFF`)
    - Baris 3: **`WHO dan IDAI`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `Hari ke-180 · Hewani sejak hari 1 · Nol madu < 1 thn`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero `four-pillars-temple.svg` (4 pilar berlabel `Tepat waktu · Adekuat · Aman · Responsif`) menopang `illo-bowl.svg` yang bersinar hangat.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-01-empat-pilar-mpasi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Celah Energi dan Zat Besi Setelah Usia 6 Bulan (180 Hari)` | `<Timestamp t="0:20" label="Celah Energi 30%, 50%, 70% dan Simpanan Zat Besi Lewat 6 Bulan" />` | Sebelum diagram celah energi & *problem nutrients* |
| `## Empat Pilar MPASI & Pembaruan WHO (2023)` | `<Timestamp t="0:50" label="Empat Pilar MPASI WHO & IDAI dan Penguatan WHO (2023)" />` | Sebelum penjelasan 4 Pilar & diagram |
| Tab `1. Tepat Waktu` & `2. Adekuat` (`<Tabs>`) | `<Timestamp t="1:09" label="Pilar Tepat Waktu dan Adekuat: Menu Lengkap Hewani Sejak Hari Pertama" />` | Klarifikasi anti-menu tunggal & catatan prematur/BBLR |
| Tab `3. Aman & Higienis` (`<Tabs>`) | `<Timestamp t="1:39" label="Pilar Aman: Suhu Kulkas < 5°C, Batas 2 Jam, dan Nol Madu < 1 Thn" />` | Sebelum rincian higiene dapur & risiko botulisme |
| Tab `4. Responsif` (`<Tabs>`) | `<Timestamp t="2:09" label="Pilar Cara yang Benar: Membaca Isyarat Lapar dan Kenyang Anak" />` | Penghormatan sinyal kenyang anak |
| `## Mengevaluasi Tanda Kesiapan Oromotor & Perilaku di Usia 6 Bulan` | `<Timestamp t="2:25" label="3 Tanda Kesiapan Fisik IDAI dan Meluruskan Bayi Gelisah < 6 Bulan" />` | Sebelum daftar 3 tanda kesiapan & callout pengaman `< 6 bulan` |
