# Production Brief — Lesson 3.1: Empat Pilar MPASI WHO & IDAI

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video pembuka Modul 3 — Lesson `3.1` Kursus Anti-GTM Kidomido. Seluruh klaim mengenai Empat Pilar MPASI WHO & IDAI (2018), pembaruan praktis WHO (2023), tanda kesiapan oromotor, serta keamanan dapur telah disinkronkan 100% dengan `content/modul-03/03-01-empat-pilar-mpasi.mdx` dan `research/modul-03-evidence.md` (`M3-C01`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.1` · `videos/l-3-1/` (HTML: `/videos/l-3-1/index.html`, MP4: `/videos/l-3-1.mp4`, Poster: `/videos/l-3-1.jpg`, Captions: `/videos/l-3-1.vtt`) |
| **Judul & Subjudul** | **Empat Pilar MPASI WHO & IDAI** — *Timely, Adequate, Safe, Properly Fed & tanda kesiapan oromotor 6 bulan* |
| **Sumber MDX & Evidence** | `content/modul-03/03-01-empat-pilar-mpasi.mdx` · `research/modul-03-evidence.md` (`M3-C01`) · 5 sumber terverifikasi (`who-cf-health-topic`, `idai-2018-mpasi-booklet`, `who-2023-cf`, `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy`) |
| **Target Durasi & Frame** | **3:53** (`233 detik`, `6.990 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **510 kata** (plain text di `videos/l-3-1/vo-script.txt`), ritme presenter natural **~131,3 WPM** efektif (~135 WPM bicara + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO berfungsi sebagai pemandu cerita hangat selayaknya edukator parenting berbicara langsung di depan layar interaktif (tanpa kaku membacakan tabel angka `200/300/550 kkal`, deretan istilah Inggris, atau nama/tahun peneliti); sementara panggung visual menampilkan data spesifik, istilah internasional (*Timely · Adequate · Safe · Properly Fed*), parameter suhu/waktu dapur (`< 5°C`, `≥ 2 jam`), kutipan resmi, dan sitasi lengkap secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) agar tetap **bold kinetik, lega, anti-slide PPT, dan anti-website** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `3.2` |
| **Arc Emosi** | Empati hangat ("banjir saran bikin ragu di dapur") → Jernih memahami fisiologi celah energi & zat besi 6 bulan → Lega merangkum Empat Pilar WHO/IDAI + penguatan praktis WHO (2023) → Terstruktur & praktis di dapur (menu lengkap hewani, higiene `<5°C`, nol madu `<1 thn`, responsif tanpa paksaan) → Teliti membaca tanda kesiapan fisik + pengaman klinis `<6 bln` → Sigap konsultasi Sp.A & siap masuk Lesson `3.2` |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka usia (`6 bln`, `180 hari`), kalori (`200/300/550 kkal`), suhu (`< 5°C`), & slab pill miring · **Poppins** (`400`–`600`) untuk rincian pilar, ceklis dapur, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh visual tanda kesiapan (`s07`), dapur (`s01`, `s05`), dan meja makan responsif (`s06`) wajib menggunakan **objek flat-vector geometris, siluet postur kursi/diagram abstrak tanpa wajah, dan instrumen data bersih** dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark pojok kanan-atas (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk MPASI di pembuka (`s01`), Pilar *Adequate* (`s04`), & penutup (`s10`).
  - `illo-sprout.svg` — simbol fondasi tumbuh sehat di gerbang Modul 3 (`s01`, `s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `kitchen-noise-prep.svg` — meja persiapan MPASI minimalis (kukusan, saringan kawat, mangkuk kecil) dikelilingi 2 balon teks saran kontradiktif (tanpa wajah) yang menyatu menjadi lencana `4 PILAR`.
  2. `energy-iron-gap-bars.svg` — diagram 4 kolom bertumpuk usia `0–6 bln (100% ASI)` → `6–8 bln (30% MPASI · 200 kkal)` → `9–11 bln (50% · 300 kkal)` → `12–23 bln (70% · 550 kkal)` dengan pita atas Coral `Cadangan Zat Besi Menipis` + 3 chip *problem nutrients* (`Zat Besi`, `Seng`, `Vit B6`).
  3. `pedoman-bridge-map.svg` — arsitektur dua kolom terhubung oleh garis tautan Teal: kiri 4 Pilar vertikal (`Timely`, `Adequate`, `Safe`, `Properly Fed` — WHO & IDAI 2018) ↔ kanan 4 kartu penguatan dapur WHO (2023) (`Mulai 6 bln + ASI`, `Hewani harian`, `Hindari gula/garam/lemak trans/manis berlebih`, `Dampingi tanpa paksaan`).
  4. `timely-adequate-split.svg` — kalender `180 HARI` bersinar Star Yellow di kiri + mangkuk komposisi lengkap hari pertama (ikon abstrak karbo, lauk hewani, tetes minyak/lemak, daun sayur) di kanan dengan kartu mitos `"Menu Tunggal Buah"` dicoret rapi.
  5. `safe-kitchen-five-grid.svg` — 5 instrumen keamanan dapur geometris (tetes sabun & air, dua talenan terpisah merah-mentah vs hijau-matang, panci termometer matang, lemari es `< 5°C` + jam `≥ 2 jam` dicoret, sendok-mangkuk vs botol dot dicoret) + stempel Alert Crimson besar **`NOL MADU < 1 TAHUN (Botulisme)`**.
  6. `responsive-table-calm.svg` — panggung meja makan tenang tampak atas (mangkuk, sendok, jam jadwal konsisten, gelombang dialog lembut, ikon layar ponsel dicoret) tanpa wajah manusia, membingkai kutipan resmi IDAI (2018).
  7. `readiness-posture-cards.svg` — 3 kartu kesiapan oromotor geometris (ikon vektor garis sumbu postur duduk tegak 90° & sendok, ikon panah ketertarikan menuju mangkuk, ikon gelombang sinyal lapar) + papan pengaman Coral/Yellow untuk usia `< 6 bulan`.
  8. `six-point-kitchen-checklist.svg` — papan ceklis 6 item interaktif dengan kotak centang Teal yang terisi berurutan.
  9. `four-pillars-temple.svg` — empat pilar berwarna berbeda (Teal, Star Yellow, Slate, Coral) yang mengunci ke atap Navy `"Fondasi Anti-GTM"` lalu bergeser membuka gerbang `Lesson 3.2`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `Clock`, `Utensils`, `ShieldCheck`, `HeartHandshake`, `Thermometer`, `Droplets`, `Ban`, `CheckCircle2`, `AlertTriangle`, `Stethoscope`, `Calendar`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *i-de-a-i* | **i-de-a-i** | Di `vo-script.txt` ditulis `i-de-a-i` agar TTS melafalkan tiap huruf secara jernih |
| *WHO* | **we-ha-o** | Natural Indonesia, konsisten di seluruh modul |
| *MPASI* | **em-pe-a-si** | Konsisten di seluruh seri |
| *GTM* | **ge-te-em** | Dieja lembut, bukan *"getem"* |
| *botulisme* | **bo-tu-LIS-me** | Jelas saat larangan madu `< 1 tahun` |
| *adekuat* | **a-de-KU-at** | Jernih dan natural sebagai padanan Indonesia *Adequate* |
| *Timely / Adequate / Safe / Properly Fed* *(on-screen)* | Di VO disebut dalam Bahasa Indonesia natural (*tepat waktu, adekuat, aman higienis, diberikan secara responsif*) | Istilah Inggris resmi tampil mencolok pada kartu pilar di layar |
| *Dewey & Brown (2003)* *(on-screen)* | Hanya tampil di sitasi & anotasi grafik layar (`s02`) | Tidak perlu dibacakan kaku di VO agar narasi mengalir seperti presenter |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang hangat, akrab, dan meyakinkan — seperti dokter anak sahabat keluarga yang berbicara natural di depan papan visual interaktif bersama **"Bunda dan Ayah"** dan **"si kecil"**. Alur bicara terasa mengalir (bukan membacakan jurnal atau deretan angka tabel), memandu perhatian penonton ke grafik/kartu di layar (`"seperti grafik di layar"`, `"di sisi kanan layar"`, `"terangkum rapi di layar"`). Nada empatik saat meredakan banjir saran sekitar (`s01`), ringan-terstruktur saat membedah Empat Pilar (`s03`–`s06`), lalu tegas-protektif pada larangan madu `< 1 tahun` (`s05`), pengaman klinis `< 6 bulan` (`s07`), dan blok Sp.A (`s09`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-3-1/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-3-1/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, conversational, trustworthy Indonesian like a friendly parenting educator presenting naturally beside an interactive screen for Indonesian parents (Bunda dan Ayah). Keep a relaxed, articulate presenter pace around 133 to 135 words per minute with smooth breathing pauses between paragraphs—never stiff or academic like reading a journal table. Pronounce acronyms and medical terms smoothly: MPASI (em-pe-a-si), GTM (ge-te-em), WHO (we-ha-o), i-de-a-i, botulisme (bo-tu-LIS-me). Sound empathetic in the opening, clearly guiding attention when referring to on-screen graphics, and shift to a calm, clearly protective tone when stating the absolute no-honey under 1 year rule, the under-6-months clinical safeguard, and when to consult a pediatrician."*

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **G Mayor** (*fresh-warm editorial*), instrumen *felt piano*, *gentle acoustic guitar pluck*, *soft marimba pulse*, dan *subtle warm strings* saat merangkum 4 pilar.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat transisi pergantian Act (`1:21`, `2:39`) dan `+4 dB` di penutup (`3:47–3:53`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + pluck gitar ringan (hangat, mengajak fokus ke grafik).
    - `s03`–`s06`: marimba halus masuk membangun ritme 4 pilar yang terstruktur dan memberdayakan.
    - `s07`–`s08`: ritme bersih dan praktis saat evaluasi kesiapan & ceklis dapur.
    - `s09` (Alert Crimson): perkusi berhenti; *calm low strings pad* protektif.
    - `s10`: kembali cerah dengan akor G Mayor hangat menuju Lesson `3.2`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_soft_whoosh.wav` — transisi morfik lembut antar-scene.
  - `sfx_bar_rise.wav` — 4 nada naik halus saat batang celah energi 0–23 bulan muncul (`s02`).
  - `sfx_pillar_lock.wav` — klik kayu lembut penuh bobot saat tiap pilar/rekomendasi terkunci (`s03`–`s06`).
  - `sfx_stamp_clear.wav` — stempel halus saat mencoret mitos menu tunggal (`s04`) & stempel larangan madu (`s05`).
  - `sfx_check_tick.wav` — 6 denting bersih saat ceklis 6 poin tercentang (`s08`).
  - `sfx_caution_pulse.wav` — denyut lembut pada pengaman klinis `< 6 bln` (`s07`) & blok Sp.A (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini (tanpa `[...]` dan `**`) identik 100% (510 kata) karakter-demi-karakter dengan plain text di `videos/l-3-1/vo-script.txt`.

### [s01 · 0:00–0:30] Hook Pembuka Modul 3 — Banjir Saran Dapur & Disclaimer *(66 kata)*
[hangat, menyambut santai] Selamat datang di **Modul tiga**, Bunda dan Ayah. Jelang si kecil genap **enam bulan**, dapur biasanya ramai oleh kukusan, saringan, plus banjir saran sekitar: mulai buah manis dua minggu dulu, atau pisang di empat bulan. [jernih, menenangkan] Yuk, tata **fondasi MPASI** paling jernih agar si kecil tumbuh optimal dan terlindungi dari GTM sejak suapan pertama. Sebagai catatan, materi ini **edukasi orang tua**, bukan pengganti evaluasi dokter spesialis anak.

### [s02 · 0:30–0:57] Mengapa 6 Bulan (180 Hari)? Celah Energi & Zat Besi ASI *(60 kata)*
[presenter natural, memandu mata ke grafik] Mengapa MPASI dimulai tepat di **enam bulan, atau seratus delapan puluh hari**? Lewat enam bulan, ASI tetap dilanjutkan, tapi **celah energi** yang harus diisi makanan padat terus melebar, seperti grafik di layar. [penekanan lembut] Di saat yang sama, **cadangan zat besi** bawaan lahir mulai menipis. Karena itu, MPASI wajib memasok **zat besi, seng**, dan zat gizi kunci agar tumbuh kembangnya tetap terjaga.

### [s03 · 0:57–1:22] Empat Pilar MPASI & Penguatan Praktis WHO (2023) *(54 kata)*
[jernih, hangat, mengalir] Kabar baiknya, panduan **WHO dan i-de-a-i** merangkum fondasi MPASI dalam **Empat Pilar** yang mudah diingat: **tepat waktu**, **adekuat**, **aman higienis**, dan **diberikan secara responsif**. [jeda 0.3s] Keempatnya makin diperkuat **pedoman WHO terbaru** di sisi kanan layar: mulai **enam bulan** sambil lanjut menyusui, sajikan **lauk hewani tiap hari**, hindari gula garam berlebih, dan **dampingi makan tanpa paksaan**.

### [s04 · 1:22–1:54] Pilar 1 (*Timely*) & Pilar 2 (*Adequate*) — Tepat Waktu & Menu Lengkap Hewani *(71 kata)*
[terstruktur, meyakinkan] Di dua pilar pertama, **tepat waktu** berarti mulai makan padat di **enam bulan** sambil lanjut ASI; khusus bayi **prematur atau berat lahir rendah**, waktu mulai dan suplementasi zat besinya dibahas bersama dokter anak. [jeda 0.3s] Lalu pada pilar **adekuat**, **i-de-a-i** menegaskan **protein hewani dan nabati sudah diberikan sejak hari pertama**, bukan menu tunggal buah. Lengkapi mangkuknya dengan karbohidrat, **lauk hewani harian**, lemak sehat, plus sayur dan buah, tanpa jus di bawah satu tahun.

### [s05 · 1:54–2:21] Pilar 3 (*Safe*) — Lima Kebiasaan Dapur Aman & Larangan Madu `< 1 Tahun` *(60 kata)*
[rapi, protektif, memandu kartu layar] Pilar ketiga adalah **aman dan higienis**, karena diare berulang mudah memicu GTM. **Lima kebiasaan dapur i-de-a-i** terangkum rapi di layar: cuci tangan pakai sabun, pisahkan talenan mentah dan matang, masak lauk hingga **matang sempurna**, jaga suhu kulkas tetap dingin aman, serta pakai sendok mangkuk, bukan botol dot. [penekanan tegas] Dan larangan mutlaknya: **jangan berikan madu sebelum lewat satu tahun** karena risiko **botulisme**.

### [s06 · 2:21–2:40] Pilar 4 (*Properly Fed*) — Pemberian Makan Responsif Tanpa Paksaan *(41 kata)*
[hangat, menyentuh keseharian] Pilar keempat inilah kunci mencegah GTM sejak awal, yaitu **pemberian makan secara responsif**. Panduan **i-de-a-i** mengingatkan jelas: berikan MPASI sesuai **sinyal lapar kenyang** anak, dan **jangan memaksa bayi makan**. Jadwal teratur, suasana tenang, dan meja **bebas layar** membangun hubungan makan positif.

### [s07 · 2:40–3:09] Evaluasi 3 Tanda Kesiapan Oromotor & Pengaman Klinis `< 6 Bulan` *(65 kata)*
[cermat, edukatif] Selain usia enam bulan, cek **tiga tanda kesiapan i-de-a-i** di layar: duduk dengan **leher tegak dan mengangkat kepala sendiri tanpa bantuan** sambil membuka mulut saat sendok mendekat, **tertarik meraih makanan**, serta **tetap lapar walau ASI rutin**. [jeda 0.3s] [penekanan protektif] Pegang pengaman klinis ini: gelisah atau memasukkan tangan ke mulut di bawah enam bulan bisa jadi fase tumbuh normal, **bukan alasan MPASI dini** tanpa kesiapan leher dan penilaian dokter.

### [s08 · 3:09–3:24] Coba di Rumah — Ceklis 6 Poin Kesiapan & Keamanan Dapur *(33 kata)*
[praktis, ringan] Di rumah, langsung centang **ceklis enam poin** di halaman kursus ini: usia genap **enam bulan**, **leher tegak mandiri**, tertarik makanan, **menu lengkap hewani**, dapur **higienis tanpa madu**, dan meja makan **responsif bebas layar**.

### [s09 · 3:24–3:39] Kapan Harus Konsultasi ke Sp.A? (Blok Alert Crimson) *(32 kata)*
[tenang, serius, protektif] **Segera konsultasi ke dokter spesialis anak** bila si kecil lahir **prematur atau berat lahir rendah**, berat badannya **melambat sebelum enam bulan**, atau di enam bulan **lehernya belum tegak** maupun ada gangguan menelan.

### [s10 · 3:39–3:53] Ringkasan 4 Pilar & Jembatan ke Lesson 3.2 *(28 kata)*
[hangat, menyemangati] **Keempat pilar** kini terkunci kuat, Bunda dan Ayah. Yuk kerjakan kuis di bawah, lalu di **Lesson tiga titik dua** kita bedah **tangga tekstur, frekuensi, dan porsi** per usia.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Deep Teal → `s05` Off-white → `s06` Dark Navy → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook Pembuka Modul 3: Banjir Saran Dapur & Disclaimer
- **Timing & Act:** `0:00–0:30` (`30s` · frame `0–900`) · Act 1: Menata Fondasi Modul 3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.18`) di kiri-bawah + **Star Yellow** `#FCBF10` (`opacity 0.12`) di kanan-atas + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.1 · MPASI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 110`): badge pill `MODUL 3 · LESSON 3.1` (`#12977A` teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Empat Pilar MPASI WHO & IDAI`**.
  - Tengah (`y: 340–760`): `kitchen-noise-prep.svg` — meja dapur flat-vector dengan kukusan kecil, saringan kawat, dan `illo-bowl.svg` di tengah; dua balon ucapan miring `-2deg`/`+2deg` Coral tint `#FFE4E0` (tanpa wajah) bertuliskan `"Buah manis 2 minggu?"` dan `"Pisang di 4 bulan?"` muncul bergantian lalu memudar tertata oleh lencana Teal `"Fondasi Anti-GTM Sejak Suapan Pertama"`.
  - Bawah (`y: 865`): kartu disclaimer `#1A2744` (border keliling `1.5px` `#5B6B8F`, `rx: 18px`, nol left-border stripe) + chip Lucide `Stethoscope`: `"Edukasi orang tua — bukan pengganti evaluasi Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `kitchen-noise-prep.svg` yang merapikan kebisingan saran menjadi mangkuk bersih bercahaya Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selamat datang di Modul tiga... genap enam bulan"* → Badge `MODUL 3` & slab judul `Empat Pilar MPASI WHO & IDAI` memantul masuk.
  - Saat VO: *"mulai buah manis dua minggu dulu, atau pisang di empat bulan"* → Dua balon saran Coral pop-in di sisi kiri dan kanan mangkuk.
  - Saat VO: *"tata fondasi MPASI paling jernih... terlindungi dari GTM"* → Dua balon menyusut rapi, mangkuk `illo-bowl.svg` bersinar dengan pita Teal `"Fondasi Anti-GTM"`.
  - Saat VO: *"Sebagai catatan, materi ini edukasi orang tua..."* → Strip disclaimer bawah menyala tenang.
- **Detail Visual di Luar VO (Balanced Presentation):** *Progressive reveal* sub-badge `Pedoman WHO (2023) & UKK NPM IDAI (2018)` muncul tepat di bawah judul saat balon mitos menyusut, disertai chip mikro `Usia Target: 6–23 Bulan` di sisi kanan mangkuk — melengkapi konteks tanpa memadatkan layar dan tanpa dibacakan kaku di VO.
- **Sitasi Mikro (`source_on_screen`):** `Acuan: WHO Guideline (2023); Booklet & Leaflet UKK NPM IDAI (2018)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`, tampil setelah balon mitos mereda).
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`29.2s–30.0s`):** mangkuk `illo-bowl.svg` di tengah membesar menjadi sumbu horizontal `0–23 Bulan` yang menyapu panggung berubah ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + acoustic guitar `90 BPM`; `sfx_wood_tick` pada dua balon saran; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Mengapa 6 Bulan (180 Hari)? Celah Energi & Zat Besi ASI
- **Timing & Act:** `0:30–0:57` (`27s` · frame `900–1710`) · Act 1: Fisiologi Celah Energi & Zat Gizi Kritis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + pita peringatan atas **Coral Tint** `#FFE4E0` yang menandai zona kritis `> 6 Bulan`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `180 HARI` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`MENGAPA 6 BULAN (180 HARI)? CELAH ENERGI & ZAT BESI`**.
  - Tengah (`y: 250–800`): `energy-iron-gap-bars.svg` (`1560×520px`) — 4 batang vertikal bertumpuk (`rx: 14px`, angka `tabular-nums`):
    1. **`0–6 Bln`** — `100% ASI Eksklusif` (Slate `#5B6B8F`).
    2. **`6–8 Bln`** — `70% ASI` + **`30% MPASI (200 kkal/hari)`** (Teal `#12977A`).
    3. **`9–11 Bln`** — `50% ASI` + **`50% MPASI (300 kkal/hari)`** (Teal `#12977A`).
    4. **`12–23 Bln`** — `30% ASI/Susu` + **`70% MPASI (550 kkal/hari)`** (Teal `#12977A`).
  - Pita atas batang 2–4 (`#FFE4E0`, border keliling `#FF5757`, `rx: 14px`): **`KRITIS > 6 BLN: Cadangan Zat Besi Lahir Menipis`** + 3 chip *problem nutrients* (Dewey & Brown, 2003): **`Zat Besi`** · **`Seng (Zinc)`** · **`Vitamin B6`**.
- **Visual Hero:** `energy-iron-gap-bars.svg` dengan porsi Teal yang membesar bertahap dari `30%` → `50%` → `70%` dan counter kalori `tabular-nums`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam bulan, atau seratus delapan puluh hari"* → Header & batang `0–6 Bln` (`100% ASI Eksklusif`) terisi penuh.
  - Saat VO: *"celah energi yang harus diisi makanan padat terus melebar, seperti grafik di layar"* → *Spotlight scrubber* meluncur mulus dari kiri ke kanan menaikkan batang `6–8 Bln` (`30% · 200 kkal`), `9–11 Bln` (`50% · 300 kkal`), hingga `12–23 Bln` (`70% · 550 kkal`) secara berurutan.
  - Saat VO: *"cadangan zat besi bawaan lahir mulai menipis... zat besi, seng, dan zat gizi kunci"* → Pita Coral di atas menyala dan 3 chip *problem nutrients* (`Zat Besi`, `Seng/Zinc`, `Vitamin B6`) memantul masuk.
- **Detail Visual di Luar VO (Balanced Presentation):** Di saat VO berbicara mengalir tanpa mengeja angka tabel satu per satu, grafik melakukan *progressive bar-sweep* memunculkan angka spesifik **`200 kkal (30%)` · `300 kkal (50%)` · `550 kkal (70%)`** plus chip **`Vitamin B6`** dan legenda ringkas `"Problem nutrients (Dewey & Brown, 2003) — cegah growth faltering & ADB"` — lega dengan ruang putih melimpah, bukan tabel padat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Dewey & Brown, Food Nutr Bull (2003); UKK NPM IDAI (2018); IDAI (2020); WHO (2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kiri (`0–6 bln`) ke kanan (`12–23 bln`). **Transisi keluar (`0:56.2–0:57.0`):** keempat batang vertikal memanjang ke atas lalu berputar menjadi **4 kolom arsitektur pilar** di atas panggung gelap Navy `s03`.
- **Cue Musik & SFX:** 4× `sfx_bar_rise` sinkron 4 kolom usia; `sfx_wood_tick` pada 3 chip mikronutrien; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Empat Pilar MPASI & Penguatan Praktis WHO (2023)
- **Timing & Act:** `0:57–1:22` (`25s` · frame `1710–2460`) · Act 2: Empat Pilar & Penguatan Praktis WHO (2023)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Radial glow **Teal** `#12977A` (`opacity 0.16`) di kiri + **Star Yellow** `#FCBF10` (`opacity 0.12`) di kanan + garis penghubung vektor putus-putus.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 PILAR` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`EMPAT PILAR MPASI & PENGUATAN WHO (2023)`**.
  - `pedoman-bridge-map.svg` — dua panel besar sejajar (`740×640px`, fill `#0F1A30`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#12977A`) — `Empat Pilar MPASI (WHO & IDAI 2018)`:**
      - 4 kartu pilar horizontal:
        1. `1 · Timely` (*Tepat Waktu*) — chip `#D5F1E8`.
        2. `2 · Adequate` (*Adekuat*) — chip `#FFF2C7`.
        3. `3 · Safe` (*Aman & Higienis*) — chip `#E8EBF2`.
        4. `4 · Properly Fed` (*Responsif*) — chip `#FFE4E0`.
    - **Panel Kanan (Border `#FCBF10`) — `Penguatan Dapur WHO Guideline (2023)`:**
      - 4 kartu aksi harian yang tersambung garis animasi dari kiri:
        - **Mulai 6 bln (180 hari)** sambil terus menyusui `≥ 2 tahun`.
        - **Pangan hewani setiap hari** (*daging, ikan, telur*) + sayur, buah & kacang/biji.
        - **Hindari gula, garam, lemak trans, & minuman manis** berlebih; batasi jus buah.
        - **Dampingi makan tanpa paksaan** (*responsive feeding*).
- **Visual Hero:** `pedoman-bridge-map.svg` — garis cahaya Teal yang menghubungkan keempat pilar ke 4 pegangan dapur praktis WHO (2023).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"tepat waktu, adekuat, aman higienis, dan diberikan secara responsif"* → 4 kartu pilar di kiri menyala berurutan memunculkan pasangan istilah Inggris–Indonesia (`Timely`, `Adequate`, `Safe`, `Properly Fed`).
  - Saat VO: *"pedoman WHO terbaru di sisi kanan layar: mulai enam bulan... lauk hewani tiap hari... gula garam berlebih... tanpa paksaan"* → Panel kanan & 4 garis penghubung meluncur menyala satu per satu dengan *spotlight* lembut.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu kiri menautkan istilah internasional resmi (`Timely · Adequate · Safe · Properly Fed`) secara visual tanpa perlu dieja Inggris di VO, sementara panel kanan memperkaya 4 pegangan WHO (2023) dengan detail mikro bertahap: `ASI lanjut hingga ≥ 2 tahun`, `hindari lemak trans & minuman berpemanis / pemanis buatan`, dan kutipan ringkas WHO (2023) `"6 months (180 days) while continuing to breastfeed"` — tampil bersih lewat *spotlight* per baris.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: WHO Complementary Feeding; Booklet UKK NPM IDAI (2018); WHO Guideline for Complementary Feeding (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out memperlihatkan keempat pilar terhubung rapi. **Transisi keluar (`1:21.2–1:22.0`):** kartu Pilar 1 (`Timely`) dan Pilar 2 (`Adequate`) meluas memenuhi layar mengubah panggung menjadi Color-block Deep Teal `s04`.
- **Cue Musik & SFX:** Marimba pulse masuk; 4× `sfx_pillar_lock` di kiri + 4× `sfx_wood_tick` di kanan; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Pilar 1 (*Timely*) & Pilar 2 (*Adequate*): Tepat Waktu & Menu Lengkap Hewani
- **Timing & Act:** `1:22–1:54` (`32s` · frame `2460–3420`) · Act 2: Membedah Empat Pilar (Bagian 1)
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola garis geometris lembut `#12977A` (`opacity 0.35`) + halo terang di belakang dua kartu instrumen putih.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PILAR 1–2` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - `timely-adequate-split.svg` — 2 kartu besar putih berdampingan (`780×720px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#D5F1E8`, nol left-border stripe):
    - **Kartu Kiri — `PILAR 1 · TIMELY (TEPAT WAKTU)`:**
      - Kalender geometris besar **`6 BULAN / 180 HARI`** + chip `Lanjut ASI` (WHO 2023).
      - Kotak catatan klinis lembut `#FFF2C7` border `#FCBF10`: **`Prematur / BBLR`** → *"Waktu mulai & suplementasi zat besi wajib dibahas bersama Sp.A (WHO 2023)"*.
    - **Kartu Kanan — `PILAR 2 · ADEQUATE (ADEKUAT)`:**
      - `illo-bowl.svg` dikelilingi 4 chip lengkap hari pertama: **`Karbohidrat`** · **`Protein Hewani Harian`** (*Daging, Ikan, Telur*) · **`Lemak Sehat`** · **`Sayur & Buah`**.
      - Stempel Coral `#FFE4E0` dicoret rapi: ~~`Menu Tunggal Buah`~~.
      - Strip bawah Slate `#E8EBF2`: **`Hindari Gula/Garam/Lemak Trans Berlebih & Jus Buah < 1 Tahun`** (WHO 2023; IDAI 2018).
- **Visual Hero:** `timely-adequate-split.svg` dengan animasi coretan tegas pada mitos menu tunggal saat 4 chip menu lengkap mengunci ke dalam mangkuk.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"tepat waktu berarti mulai makan padat di enam bulan sambil lanjut ASI"* → Kalender `6 BULAN / 180 HARI` memantul menyala.
  - Saat VO: *"prematur atau berat lahir rendah... dibahas bersama dokter anak"* → Kotak kuning catatan klinis WHO (2023) muncul.
  - Saat VO: *"protein hewani dan nabati sudah diberikan sejak hari pertama, bukan menu tunggal buah"* → Stempel mitos dicoret rapi, 4 chip menu lengkap mengunci ke mangkuk.
  - Saat VO: *"karbohidrat, lauk hewani harian, lemak sehat, plus sayur dan buah, tanpa jus di bawah satu tahun"* → Empat chip & strip pembatasan bawah menyala berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah kalender kiri muncul garis mikro penjelas dua risiko (*progressive reveal*): `Terlalu dini → risiko tersedak & infeksi` vs `Terlambat → celah besi makin lebar & oromotor tertunda`; di kartu kanan muncul sub-label spesifik contoh hewani (`Daging · Ikan · Telur — WHO 2023 Rec 4; IDAI 2018 hal. 16`) serta keterangan `Hindari gula, garam & lemak trans berlebih` — kaya info namun tetap sangat lega.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 16); WHO Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari kiri (`Timely`) ke kanan (`Adequate`). **Transisi keluar (`1:53.2–1:54.0`):** bingkai mangkuk kanan membesar memunculkan perisai higienis yang menyapu latar menjadi kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** `sfx_pillar_lock` di awal tiap kartu; `sfx_stamp_clear` saat mencoret mitos menu tunggal; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Pilar 3 (*Safe*): Lima Kebiasaan Dapur Aman & Larangan Madu `< 1 Tahun`
- **Timing & Act:** `1:54–2:21` (`27s` · frame `3420–4230`) · Act 2: Membedah Empat Pilar (Bagian 2)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid higienis **Slate Tint** `#E8EBF2` + pita peringatan bawah **Alert Crimson Tint** `#FDECEC`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `PILAR 3 · SAFE` (`Fredoka 700`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Slate `#45557A` teks putih: **`PILAR 3 · SAFE (5 KEBIASAAN DAPUR IDAI 2018)`**.
  - `safe-kitchen-five-grid.svg` — 5 kartu bersih tersusun 3 atas + 2 bawah (`#FFFFFF`, `rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe):
    1. **`01 · Cuci Tangan Sabun`** (`Droplets`) — Pengasuh & tangan si kecil sebelum makan.
    2. **`02 · Pisahkan Talenan`** (`ShieldCheck`) — Bahan mentah (daging/ikan/ayam) vs matang.
    3. **`03 · Masak Matang Sempurna`** (`Thermometer`) — Daging, ikan, & telur (nol setengah matang).
    4. **`04 · Suhu < 5°C & Batas 2 Jam`** (`Clock`) — Simpan kulkas `< 5°C`; di suhu ruang `≥ 2 jam` = jangan pakai ulang.
    5. **`05 · Sendok & Mangkuk Bersih`** (`Utensils`) — Bukan botol atau dot.
  - **Banner Larangan Mutlak di Bawah (`y: 805`, fill `#B82B2B`, `rx: 20px`, border keliling `#FDECEC`):** chip `Ban` putih + teks besar `Fredoka 700`: **`LARANGAN MUTLAK: NOL MADU < 1 TAHUN`** · sublabel `#FFF2C7`: *Risiko botulisme pada bayi (Booklet UKK NPM IDAI 2018, hal. 12–13)*.
- **Visual Hero:** `safe-kitchen-five-grid.svg` — ikon-ikon dapur geometris yang beranimasi singkat (termometer `< 5°C`, dua talenan berpisah, stempel larangan madu menyala Crimson).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cuci tangan pakai sabun, pisahkan talenan... masak lauk hingga matang sempurna, jaga suhu kulkas tetap dingin aman... pakai sendok mangkuk"* → Kartu `01` s.d. `05` *spotlight* berurutan mengikuti ritme bicara presenter.
  - Saat VO: *"jangan berikan madu sebelum lewat satu tahun karena risiko botulisme"* → Banner Crimson bawah menghantam masuk dengan penekanan kuat.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menyebut *"masak lauk hingga matang sempurna, jaga suhu kulkas tetap dingin aman"* secara natural, Kartu `03` dan `04` melakukan *micro-zoom spotlight* menampilkan angka presisi dapur: **`Daging · Ikan · Telur (Nol Setengah Matang)`**, **`Kulkas < 5°C`**, dan ikon jam dicoret **`Suhu Ruang ≥ 2 Jam = Jangan Pakai Ulang`** — memberi presisi klinis tanpa membebani telinga.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 12–13); WHO Complementary Feeding` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah menyorot banner madu. **Transisi keluar (`2:20.2–2:21.0`):** ikon sendok dan mangkuk dari Kartu 05 melayang ke tengah dan membuka iris melingkar gelap Navy `s06`.
- **Cue Musik & SFX:** 5× `sfx_wood_tick` pada 5 kartu dapur; `sfx_stamp_clear` tegas pada banner `NOL MADU < 1 TAHUN`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Pilar 4 (*Properly Fed*): Pemberian Makan Responsif Tanpa Paksaan
- **Timing & Act:** `2:21–2:40` (`19s` · frame `4230–4800`) · Act 2: Kunci Pencegahan GTM Sejak Hari Pertama
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Warm dual glow **Coral** `#FF5757` (`opacity 0.14`) di kiri + **Teal** `#12977A` (`opacity 0.18`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RESPONSIF` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Coral `#FF5757` teks putih: **`PILAR 4 · PROPERLY FED (RESPONSIVE FEEDING)`**.
  - **Sisi Kiri (`760px`) — `responsive-table-calm.svg`:** Diagram tampak atas meja makan tenang (mangkuk, sendok, ikon jam terjadwal, gelombang interaksi hangat, dan ikon layar ponsel dicoret `Bebas Layar` — tanpa wajah manusia).
  - **Sisi Kanan (`820px`) — Kartu Kutipan Resmi IDAI (2018) (`#1A2744`, border keliling `2px` `#12977A`, `rx: 24px`, nol left-border stripe):**
    - Kutipan verbatim (`Fredoka 600`, `36px`, `#FFFFFF`): *"MPASI diberikan secara konsisten sesuai dengan sinyal lapar atau kenyang dari anak."*
    - Chip tegas Star Yellow `#FCBF10` teks `#1A2744`: **`"Jangan memaksa bayi untuk makan" (IDAI 2018)`**.
    - Sub-badge Teal `#D5F1E8`: `Diperkuat Pedoman WHO (2023) · Responsive Feeding`.
- **Visual Hero:** `responsive-table-calm.svg` yang memperlihatkan ikon layar dicoret dan ritme sinyal lapar–kenyang tenang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Pilar keempat inilah kunci mencegah GTM sejak awal, yaitu pemberian makan secara responsif"* → Header & diagram meja makan kiri menyala.
  - Saat VO: *"berikan MPASI sesuai sinyal lapar kenyang anak, dan jangan memaksa bayi makan"* → Kartu kutipan kanan & chip Star Yellow memantul masuk.
  - Saat VO: *"Jadwal teratur, suasana tenang, dan meja bebas layar"* → 3 tag mikro di bawah meja makan menyala berurutan (`Terjadwal`, `Tenang`, `Bebas Layar`).
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah kartu kutipan kanan muncul *progressive micro-note* sumber halaman verbatim `Booklet UKK NPM IDAI (2018), hal. 2` + chip pratinjau tipis `Dilatih tuntas di Modul 4: Feeding Rules & sDOR`, serta contoh visual mikro sinyal kenyang (`Tutup mulut · Palingkan kepala = Berhenti tenang`) — melengkapi pemahaman praktis tanpa mengulang teks VO.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 2); WHO Guideline (2023)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:39.2–2:40.0`):** garis horisontal tepi meja makan kiri memutar vertikal menjadi sumbu postur duduk 90° di atas Color-block Slate `s07`.
- **Cue Musik & SFX:** `sfx_pillar_lock` hangat; felt piano lembut menonjol; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Evaluasi 3 Tanda Kesiapan Oromotor & Pengaman Klinis `< 6 Bulan`
- **Timing & Act:** `2:40–3:09` (`29s` · frame `4800–5670`) · Act 3: Cek Kesiapan Fisik Tanpa Terburu-buru
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Garis grid geometris halus `#5B6B8F` (`opacity 0.25`) + pita peringatan bawah beraksen Star Yellow `#FCBF10`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SIAP 6 BLN` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`3 TANDA KESIAPAN FISIK & PERILAKU (BOOKLET IDAI 2018)`**.
  - `readiness-posture-cards.svg` — 3 kartu vertikal sejajar (`510×430px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#D5F1E8`, nol left-border stripe):
    1. **`01 · Kontrol Kepala & Leher`** — Ikon sumbu tegak `90°` + sendok: *"Duduk dengan leher tegak dan mengangkat kepalanya sendiri tanpa memerlukan bantuan; membuka mulut saat sendok didekatkan"*.
    2. **`02 · Tertarik Makanan`** — Ikon panah arah menuju mangkuk: *"Memperhatikan makan keluarga & mencoba meraih makanan"*.
    3. **`03 · Sinyal Lapar Meski ASI Rutin`** — Ikon gelombang lapar: *"Tetap tampak lapar/gelisah walau ASI rutin"*.
  - **Banner Pengaman Klinis Wajib di Bawah (`y: 770`, fill `#FFF2C7`, border keliling `2.5px` `#D93B3B`, `rx: 20px`):** chip `AlertTriangle` Crimson + teks Navy: **`PENGAMAN KLINIS < 6 BULAN:`** *Gelisah atau memasukkan tangan ke mulut di usia 3–5 bulan bisa berupa growth spurt / eksplorasi normal — **BUKAN** dasar memulai MPASI dini tanpa kesiapan kepala-leher & penilaian Sp.A!*
- **Visual Hero:** `readiness-posture-cards.svg` — animasi garis sumbu postur lurus stabil pada Kartu 1 dan nyala peringatan protektif pada banner pengaman di bawah Kartu 3.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"duduk dengan leher tegak dan mengangkat kepala sendiri tanpa bantuan sambil membuka mulut saat sendok mendekat"* → Kartu 1 memantul, garis sudut `90°` tegak menyala Teal.
  - Saat VO: *"tertarik meraih makanan"* → Kartu 2 pop-in.
  - Saat VO: *"tetap lapar walau ASI rutin"* → Kartu 3 pop-in.
  - Saat VO: *"Pegang pengaman klinis ini... bukan alasan MPASI dini tanpa kesiapan leher dan penilaian dokter"* → Banner pengaman di bawah Kartu 3 membesar tegas.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu `01` menyertakan sub-anotasi mekanisme menelan (`Mampu memindahkan makanan dari sendok ke belakang mulut · cek refleks tongue thrust — IDAI 2018 hal. 3`), sedangkan banner kuning di bawah menyoroti rentang usia spesifik **`3–5 Bulan = Growth Spurt / Eksplorasi Oromotor Normal`** dengan tag rujukan `Booklet UKK NPM IDAI (2018), hal. 3–4` — tampil berurutan agar tetap lapang dan tidak penuh teks.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Booklet UKK NPM IDAI (2018, hal. 3–4); WHO Guideline (2023)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out melihat 3 kartu + banner pengaman. **Transisi keluar (`3:08.2–3:09.0`):** ketiga kartu meluncur rapat ke kiri membentuk papan ceklis putih 6 baris di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick` pada 3 kartu; `sfx_caution_pulse` lembut pada banner pengaman `< 6 bln`; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Coba di Rumah: Ceklis 6 Poin Kesiapan & Keamanan Dapur
- **Timing & Act:** `3:09–3:24` (`15s` · frame `5670–6120`) · Act 3: Aksi Praktis di Dapur Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.5`) di tengah + dot-grid halus `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEKLIS` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`COBA DI RUMAH · CEKLIS 6 POIN SIAP MPASI`**.
  - `six-point-kitchen-checklist.svg` — Grid `2 × 3` kartu ceklis putih (`780×185px`, `rx: 20px`, border keliling `1.8px` `#12977A`, nol left-border stripe):
    1. **`01` · Usia genap 6 bulan (180 hari)** + lanjut ASI.
    2. **`02` · Kepala & leher tegak mandiri** saat duduk.
    3. **`03` · Tertarik & meraih makanan** saat sendok didekatkan.
    4. **`04` · Menu lengkap hewani** direncanakan sejak hari pertama.
    5. **`05` · Dapur higienis `< 5°C`**, talenan terpisah, **nol madu `< 1 thn`**.
    6. **`06` · Meja responsif tanpa layar**, fokus pengalaman positif.
- **Visual Hero:** 6 kotak centang Lucide `CheckCircle2` yang terisi berurutan cepat dan memuaskan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"usia genap enam bulan, leher tegak mandiri, tertarik makanan, menu lengkap hewani, dapur higienis tanpa madu, dan meja makan responsif bebas layar"* → Kotak centang `1` s.d. `6` terisi serempak mengikuti irama presenter.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat tiap kotak tercentang, baris *micro-hint* tipis muncul di bawah judul kartu (`01: prematur → cek usia koreksi Sp.A`, `05: kulkas < 5°C · suhu ruang ≥ 2 jam = buang`, `06: porsi awal wajar 2–3 sdm`) + indikator `Tersimpan Otomatis di Halaman Lesson 3.1` — memperkaya panduan dapur tanpa memanjangkan VO.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia sebagai Ceklis Interaktif tersimpan otomatis di halaman Lesson 3.1 (IDAI 2018; WHO 2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`3:23.2–3:24.0`):** ikon stetoskop menyala dari sudut kanan-bawah dan menyapu iris diagonal menuju panggung Alert Crimson `s09`.
- **Cue Musik & SFX:** 6× `sfx_check_tick` ringan; perkusi berhenti lembut masuk `s09`.

---

### Scene `s09` — Kapan Harus Konsultasi ke Sp.A? (Blok Alert Crimson)
- **Timing & Act:** `3:24–3:39` (`15s` · frame `6120–6570`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu klinis putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `Sp.A` (`Fredoka 700`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `Stethoscope`: **`KAPAN HARUS KONSULTASI Sp.A SEBELUM MULAI MPASI?`**.
  - 3 kartu vertikal sejajar (`510×490px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    1. **Kartu 1 (`Calendar`):** **`Lahir Prematur / BBLR`** — *"Tentukan waktu mulai berdasar usia koreksi & kebutuhan suplementasi zat besi (WHO 2023)"*.
    2. **Kartu 2 (`AlertTriangle`):** **`BB Melambat / Mendatar < 6 Bulan`** — *"Evaluasi manajemen menyusui & medis dulu sebelum memutuskan MPASI dini"*.
    3. **Kartu 3 (`ShieldCheck`):** **`Kepala–Leher Belum Tegak di 6 Bulan`** — *"Atau ada riwayat gangguan menelan, kelainan rongga mulut, maupun kondisi neurologis"*.
- **Visual Hero:** 3 kartu klinis simetris yang tegas namun tetap menenangkan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"lahir prematur atau berat lahir rendah"* → Kartu 1 pop-in.
  - Saat VO: *"berat badannya melambat sebelum enam bulan"* → Kartu 2 pop-in.
  - Saat VO: *"di enam bulan lehernya belum tegak maupun ada gangguan menelan"* → Kartu 3 pop-in.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tiap kartu muncul sub-tag tindakan klinis terukur (`Kartu 1: Usia koreksi + cek besi · WHO 2023`, `Kartu 2: Audit laktasi dulu — nol MPASI dini sepihak`, `Kartu 3: Evaluasi oromotor & menelan · IDAI 2018`) secara *progressive reveal* — memberi kejelasan langkah untuk orang tua tanpa nada menakut-nakuti.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: WHO Guideline (2023); Booklet UKK NPM IDAI (2018); konsultasi Sp.A` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`3:38.2–3:39.0`):** ketiga kartu klinis berputar **3D flip** (`rotateY 0→180deg`) membuka struktur empat pilar utuh di panggung Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; 3 ketukan halus; *warm G-Major chord swell* masuk `s10`.

---

### Scene `s10` — Ringkasan 4 Pilar & Jembatan ke Lesson 3.2
- **Timing & Act:** `3:39–3:53` (`14s` · frame `6570–6990`) · Act 4: Penutup & Jembatan Lesson 3.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 14%, **Coral** `#FF5757` 12%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.2` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` Kidomido (`56×56px`).
  - Tengah-atas (`y: 170`): `four-pillars-temple.svg` — 4 pilar terkunci rapi (`Timely`, `Adequate`, `Safe`, `Properly Fed`) menyangga balok atap Star Yellow **`FONDASI MPASI ANTI-GTM`**.
  - Tengah-bawah (`y: 590`): Dua kartu langkah berikutnya sejajar (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Kerjakan Kuis Lesson 3.1`** (`4 pertanyaan cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Lanjut Lesson 3.2 →`** — *Tangga Tekstur, Frekuensi & Porsi (200 / 300 / 550 kkal/hari)*.
- **Visual Hero:** 4 pilar berkilau serempak saat kunci fondasi terkunci, lalu kartu Lesson `3.2` menyala terang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Keempat pilar kini terkunci kuat, Bunda dan Ayah"* → Keempat pilar menyala berurutan mengunci atap.
  - Saat VO: *"Yuk kerjakan kuis di bawah, lalu di Lesson tiga titik dua kita bedah tangga tekstur, frekuensi, dan porsi"* → Kartu kiri lalu kartu kanan `Lesson 3.2` menyala terang.
- **Detail Visual di Luar VO (Balanced Presentation):** Pada kartu kanan `Lanjut Lesson 3.2 →` tampil 3 chip pratinjau angka (`6–8 bln · 200 kkal`, `9–11 bln · 300 kkal`, `12–23 bln · 550 kkal`) sebagai *visual teaser* terstruktur tanpa harus disebutkan di VO, sementara 4 pilar di atas memuat ringkasan 1 frasa (`180 hari`, `Hewani harian`, `< 5°C · Nol madu`, `Nol paksaan`).
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 3.2)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `3:53`.
- **Cue Musik & SFX:** `sfx_pillar_lock` penutup; *warm G-Major resolve* berakhir bersih di `3:53`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Kerangka **4 Pilar MPASI (*Timely, Adequate, Safe, Properly Fed*)** = WHO Complementary Feeding & **Booklet/Leaflet UKK NPM IDAI (2018)** | Ya | `who-cf-health-topic`, `idai-2018-mpasi-booklet` (`pedoman`) | Di VO disampaikan natural berbahasa Indonesia; istilah Inggris & sitasi lengkap tampil rapi di layar |
| **Penguatan praktis WHO (2023):** mulai **6 bln (180 hari)** sambil lanjut ASI, **pangan hewani setiap hari**, hindari gula/garam/lemak trans/minuman manis, dan ***responsive feeding*** | Ya | `who-2023-cf` (`pedoman`) | Bayi prematur/BBLR butuh evaluasi & suplementasi medis Sp.A |
| Celah energi MPASI: **200 kkal (30%)** di 6–8 bln → **300 kkal (50%)** di 9–11 bln → **550 kkal (70%)** di 12–23 bln; *problem nutrients* **zat besi, seng, vit B6** | Ya | `idai-2018-mpasi-booklet` (`pedoman`), `idai-2020-nutrisi-batita`, `dewey-brown-2003-cf-energy` (`edukasi_klinis`) | VO memandu alur celah energi & zat besi secara natural; angka detail & atribusi Dewey & Brown (2003) tampil presisi di grafik layar |
| **Protein hewani & nabati diberikan sejak usia 6 bulan** (bukan menu tunggal buah/sayur berkepanjangan) | Ya | `idai-2018-mpasi-booklet` hal. 16 (`pedoman`); `who-2023-cf` Rec 4 (`pedoman`) | Meluruskan mitos menu tunggal buah 2 minggu |
| Pilar *Safe*: cuci tangan, pisah talenan mentah/matang, masak matang sempurna, simpan kulkas **`< 5°C`**, makanan kulkas di suhu ruang **`≥ 2 jam`** tidak boleh dipakai ulang, sendok-mangkuk (bukan botol/dot), **nol madu `< 1 tahun` (risiko botulisme)**, hindari jus `< 1 tahun` | Ya | `idai-2018-mpasi-booklet` hal. 12–13 (`pedoman`); `who-cf-health-topic` (`pedoman`) | Larangan madu `< 1 tahun` tampil mencolok di VO & layar; angka `< 5°C` dan `≥ 2 jam` di-spotlight bersih pada kartu dapur |
| Tanda kesiapan fisik: *"duduk dengan leher tegak dan mengangkat kepalanya sendiri tanpa memerlukan bantuan"*, tertarik meraih makanan, tetap lapar/gelisah walau ASI rutin + **pengaman klinis `< 6 bln`** | Ya | `idai-2018-mpasi-booklet` hal. 3–4 (`pedoman`) | Gunakan redaksi presisi IDAI 2018 (bukan *"bantuan minimal"*); wajib sertakan pengaman klinis bahwa gelisah saja `< 6 bln` bukan alasan MPASI dini |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** memajang jargon audit literatur, tingkat kepastian metodologi, atau silsilah bab pedoman di VO maupun teks on-screen utama — simpan catatan teknis pedoman di Accordion opsional MDX, dan jangan mencampuradukkan 4 Pilar WHO/IDAI (2018) sebagai judul bab WHO (2023).
2. **DILARANG** memakai frasa *"duduk dengan bantuan minimal"* sebagai kutipan Booklet IDAI 2018 — redaksi resmi Booklet hal. 3 adalah *"duduk dengan leher tegak dan mengangkat kepalanya sendiri tanpa memerlukan bantuan"*.
3. **DILARANG** menganjurkan MPASI dini `< 6 bulan` hanya karena bayi tampak gelisah atau sering menyusu malam (wajib hadirkan pengaman klinis & evaluasi Sp.A).
4. **DILARANG** menampilkan madu sebagai bahan aman untuk bayi `< 1 tahun` atau menganjurkan botol dot untuk bubur MPASI.
5. **DILARANG** menyebut merek komersial (merek bubur instan, saringan, kukusan, botol, atau susu formula).
6. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kiri-bawah dan Star Yellow `#FCBF10` di kanan-atas, plus angka hantu `180` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · LESSON 3.1` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `96px`, 3 baris):
    - Baris 1: **`EMPAT PILAR`** (`#FCBF10`)
    - Baris 2: **`MPASI`** (`#FFFFFF`)
    - Baris 3: **`WHO & IDAI`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `6 Bulan (180 Hari) · Hewani Harian · Nol Madu < 1 Thn`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero `four-pillars-temple.svg` (4 pilar berlabel `Timely · Adequate · Safe · Properly Fed`) menopang `illo-bowl.svg` yang bersinar hangat.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-01-empat-pilar-mpasi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Mengapa 6 Bulan (180 Hari)? Memahami Celah Energi & Zat Besi` | `<Timestamp t="0:30" label="Celah Energi 200/300/550 kkal & Zat Besi > 6 Bulan" />` | Sebelum diagram celah energi & *problem nutrients* Dewey & Brown (2003) |
| `## Empat Pilar MPASI & Pembaruan WHO (2023)` | `<Timestamp t="0:57" label="Empat Pilar MPASI WHO & IDAI + Penguatan Praktis WHO (2023)" />` | Sebelum penjelasan 4 Pilar & diagram |
| Tab `1. Tepat Waktu` & `2. Adekuat` (`<Tabs>`) | `<Timestamp t="1:22" label="Pilar Timely & Adequate: Menu Lengkap Hewani Sejak Hari Pertama" />` | Klarifikasi anti-menu tunggal & catatan prematur/BBLR |
| Tab `3. Aman & Higienis` (`<Tabs>`) | `<Timestamp t="1:54" label="Pilar Safe: 5 Kebiasaan Dapur < 5°C & Larangan Madu < 1 Thn" />` | Sebelum rincian higiene dapur & risiko botulisme |
| Tab `4. Responsif` (`<Tabs>`) | `<Timestamp t="2:21" label="Pilar Properly Fed: Responsif Tanpa Paksaan & Bebas Layar" />` | Pengenalan awal *responsive feeding* menuju Modul 4 |
| `## Mengevaluasi Tanda Kesiapan Oromotor & Perilaku di Usia 6 Bulan` | `<Timestamp t="2:40" label="3 Tanda Kesiapan IDAI (2018) & Pengaman Klinis < 6 Bulan" />` | Sebelum daftar 3 tanda kesiapan & callout pengaman klinis |
| `## Coba di Rumah: Ceklis Kesiapan MPASI 6 Bulan & Keamanan Dapur` | `<Timestamp t="3:09" label="Ceklis 6 Poin Dapur & Kapan Konsultasi Sp.A" />` | Sebelum komponen `<Checklist>` dan `<Callout type="doctor">` |
