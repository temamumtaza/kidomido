# Production Brief — Lesson 1.2: Tiga Jebakan Pengasuhan (`l-1-2`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido — **DILARANG** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-1-2` · Modul 1 — Lesson `1.2`: **Tiga Jebakan Pengasuhan** |
| **Sumber MDX & Evidence** | [01-02-tiga-jebakan-pengasuhan.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-01/01-02-tiga-jebakan-pengasuhan.mdx) · [modul-01-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-01-evidence.md) (`M1-C03`, `M1-C04`, `M1-C05`) |
| **Target Durasi** | **3:19** (`199 detik` · `5.970 frame` pada 30 fps) |
| **Jumlah Kata VO** | **438 kata** (`videos/l-1-2/vo-script.txt`) · Ritme **~132,1 WPM** (hangat, luwes, tidak padat hafalan angka) |
| **Jumlah Scene** | **8 scene** (`s01`–`s08`) dalam 4 Act |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO memandu narasi dengan nada presenter parenting yang empatik dan santai (bebas pembacaan angka sampel jurnal yang kaku); sementara layar visual menampilkan detail studi lengkap (`Lumeng 2018 n = 222`, `Galloway 2006 n = 27`, `Wang 2022 · 14 kohort n = 15.348`, `WHO 2023 & Elorriaga 2021 · 26 RCT n = 10.009`), kutipan pedoman (`IDAI 2015`, `RSA UGM 2025`, `NASEM 2020`), dan contoh respons konkret secara bertahap (*progressive reveal* / *spotlight*) — tetap **bold kinetik, lega, anti-slide PPT, anti-website**, serta tetap menahan matriks angka mL susu untuk **Lesson 2.3**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | **Pelukan Empatik Tanpa Menyalahkan** (`s01`) → **Analogi Tajam Jebakan #1 Suap Paksa & Memutus Siklus** (`s02–s03`) → **Jernih Jebakan #2 Distraksi** (`s04`) → **Visual Kuat Jebakan #3 Susu Berlebih & Janji Lesson 2.3** (`s05–s06`) → **Berdaya Lewat 4 Langkah Pengamatan Ringan** (`s07–s08`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Responsive Feeding & Solusi Tenang** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan 3 Jebakan & Distraksi** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Kenyang Semu & Sorotan Positif** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Data Ilmiah, IDAI & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Larangan Susu Sapi < 12 Bln** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua kategori kartu ditandai memakai **ikon Lucide (stroke `2px`) di dalam chip tint-100** atau **slab pill badge**.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark Kidomido (`s01`, `s08`).
   - `illo-bowl.svg` — Mangkuk makan & perbandingan kondisi dipaksa vs tanpa paksa (`s01`, `s02`).
   - `illo-video.svg` — Motif layar/video untuk jebakan distraksi (`s01`, `s04`).
   - `illo-heart.svg` — Aksen kehangatan tanpa menyalahkan (`s01`, `s03`).
2. **Aset Flat-Vector SVG Custom (Orisinal per Video):**
   - `pressure-vs-calm-scale.svg` — Visual perbandingan dua sisi: tekanan makan (berat badan datar) vs tanpa paksa (makan lebih nyaman & lebih banyak) (`s02`).
   - `pressure-cycle-4quad.svg` — Diagram siklus dua arah 4 kuadran + kapsul pemutus Teal `Responsive Feeding` (`s03`).
   - `distraction-4cards-idai.svg` — 4 kartu ikon berpalang diagonal Navy (bermain, TV, berjalan-jalan, sepeda) + kartu perluasan ponsel (`s04`).
   - `stomach-milk-beaker.svg` — Skema lambung mungil batita terisi 80% cairan susu menekan ruang makanan padat + 3 kartu domino ADB (`s05`).
   - `milk-age-guardrail-cards.svg` — Dua kartu pemisah tegas `< 12 Bulan` (Alert Crimson) vs `≥ 12 Bulan` (Teal pelengkap padat) + kartu janji `Lesson 2.3` (`s06`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100 `56×56px`):** `utensils`, `tv`, `smartphone`, `bike`, `footprints`, `gamepad-2`, `milk`, `clipboard-list`, `droplets`, `message-circle`, `eye`, `check-circle-2`, `ban`, `bar-chart-3`, `calculator`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris (TTS-Safe)

| Tertulis di VO | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca — Putri) | Catatan |
| :--- | :--- | :--- |
| **i-de-a-i** | *"i-de-a-i"* | Ditulis terurai agar TTS tidak membaca *"idai"* |
| **we-ha-o** | *"we-ha-o"* | Ditulis terurai agar ejaan konsisten Indonesia |
| **ge-te-em** | *"ge-te-em"* | Ditulis terurai lembut, bukan *"getem"* |
| **responsive feeding** | *"res-pon-sif fi-ding"* | Lembut dan jelas |
| **early satiety** | *"er-li sa-tai-e-ti"* | Setelah *"kenyang semu atau"* |
| **anemia defisiensi besi** | Dieja utuh Bahasa Indonesia | Tidak disingkat ADB di VO agar ramah telinga |
| **air susu ibu** | Diucapkan utuh | Menghindari salah pelafalan akronim ASI |
| **Angka & Lesson** | Seluruh angka dieja kata (*tiga*, *lima*, *dua belas*, *dua puluh empat*, *tujuh*, *dua titik tiga*, *dua titik dua*, *satu titik tiga*, *enam sampai dua puluh tiga*) | 100% bebas angka/simbol membingungkan TTS |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter & mentor parenting hangat yang jujur, santai, dan tidak menghakimi — berbicara natural seolah sedang memandu Bunda dan Ayah di depan layar interaktif, memeluk emosi orang tua di awal (`s01`) lalu menjelaskan mekanisme tiga jebakan secara visual dan mudah dicerna tanpa membacakan deretan angka statistik studi.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~132 WPM** — mengalir nyaman, memberi jeda mikro agar penonton sempat mencerna detail studi, diagram siklus dua arah, gelas susu memenuhi lambung, dan patokan usia 12 bulan di layar.
- **Dinamika Emosi:**
  - `s01`: Hangat, merangkul (*"peluk diri sendiri dulu. Semua itu lahir dari rasa sayang"*).
  - `s02–s03`: Melegakan saat mematahkan anggapan suap paksa menaikkan berat badan sambil mengarahkan mata ke layar, lalu mantap di *"Cara memutusnya dimulai dari kita"*.
  - `s04`: Tegas lembut dan lugas saat menjelaskan larangan distraksi dan tiga dampaknya.
  - `s05–s06`: Jernih saat menggambarkan lambung mungil penuh cairan susu, lalu tenang dan antusias saat menjanjikan kalkulator takaran susu di Lesson 2.3.
  - `s07–s08`: Praktis, optimis, memberdayakan tanpa rasa bersalah.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-1-2/vo-script.txt` (pecah tepat **8 paragraf = `s01`–`s08`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-1-2/assets/audio/vo-s01.mp3`..`vo-s08.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s08.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 8 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia seperti presenter edukasi parenting yang hangat, natural, empatik, dan tidak menghakimi saat berbicara di depan layar visual interaktif — bukan pembaca naskah kaku. Tempo santai sekitar 132 kata per menit, artikulasi rapi dan hidup, beri jeda napas halus di setiap pergantian paragraf. Bacakan ejaan i-de-a-i, we-ha-o, dan ge-te-em secara lembut dan mengalir. Lafalkan responsive feeding dan early satiety dengan natural."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Empathetic Warm Acoustic Groove* — **94–98 BPM**, felt piano hangat + *muted acoustic guitar* + bass akustik lembut + perkusi *rim-click* tipis yang menjaga energi tetap mengalir.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Jebakan (`0:22`, `1:09`, `1:32`, `2:28`) & Outro (`3:15–3:19`):** Naik halus ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.38"`).

### Palet SFX Mikro Halus
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk kartu 3 jebakan & 4 langkah pengamatan (`-18 dB`).
- `sfx-breath-chime.wav` — Denting lembut saat momen empatik *"peluk diri sendiri dulu"* (`s01`, `-19 dB`).
- `sfx-cycle-lock.wav` — Bunyi klik halus memutus siklus panah saat kapsul Teal masuk (`s03`, `-17 dB`).
- `sfx-stamp-soft.wav` — Cap datar halus (non-kartun) saat palang larangan distraksi terkunci (`s04`, `-18 dB`).
- `sfx-liquid-pour.wav` — Suara tuang cairan sangat lembut 1,2 detik saat gelas susu terisi (`s05`, `-22 dB`).
- `sfx-domino-tap.wav` — 3 ketukan kayu berurutan cepat saat 3 kartu domino jatuh (`s05`, `-18 dB`).
- `sfx-card-flip.wav` — Balik kartu kertas untuk transisi kartu usia & ceklis (`-18 dB`).
- `sfx-check-bell.wav` — Denting lembut saat 4 langkah rumah tercentang (`s07`, `-16 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-1-2/vo-script.txt).

### [s01 · 0:00–0:23] Pembuka — Tiga Refleks yang Lahir dari Rasa Sayang *(50 kata)*
`[hangat, merangkul, tidak menghakimi]`  
Si kecil baru makan **tiga suap** lalu menutup mulut rapat. Refleks kita biasanya cepat: membujuk sambil **menekan**, menyalakan **video** atau menggendong keliling, atau langsung membuatkan **sebotol susu**. `[jeda 0.4s]` `[lembut, empatik]` Kalau Bunda dan Ayah pernah melakukan ketiganya, **peluk diri sendiri dulu**. Semua itu lahir dari **rasa sayang**, walau tanpa sadar bisa jadi **jebakan**. `[jeda 0.5s]`

### [s02 · 0:23–0:46] Jebakan #1 — Suap Paksa Tidak Menaikkan Berat Badan *(52 kata)*
`[jernih, melegakan, presenter mengarahkan ke bukti di layar]`  
Jebakan pertama adalah **suap paksa**, termasuk tekanan halus seperti **lima suap lagi ya biar berat badannya naik**. `[jeda 0.3s]` Padahal, temuan riset justru melegakan: **memaksa makan tidak terbukti menaikkan berat badan** si kecil, detail studinya bisa Bunda dan Ayah lihat di layar. Sebaliknya, saat **tidak ditekan**, anak justru makan **lebih nyaman** dan **lebih banyak**. `[jeda 0.4s]`

### [s03 · 0:46–1:10] Memutus Lingkaran Setan Dua Arah di Meja Makan *(52 kata)*
`[ritmis mengikuti 4 tahap siklus, lalu tenang-mantap]`  
Tekanan di meja makan justru membentuk **lingkaran setan dua arah**: anak **menolak**, kita **cemas lalu menekan**, suasana makan jadi **tegang**, dan **rasa senang** anak saat makan makin turun. `[jeda 0.3s]` Karena itu, **we-ha-o** dan **i-de-a-i** menganjurkan **responsive feeding**. Cara **memutusnya** dimulai dari kita: **tawarkan dengan tenang**, lalu berhenti saat si kecil memberi sinyal selesai. `[jeda 0.4s]`

### [s04 · 1:10–1:33] Jebakan #2 — Makan Sambil Bermain, Keliling, atau Layar *(51 kata)*
`[tegas lembut, artikulasi rapi]`  
Jebakan kedua adalah makan sambil **distraksi**. Sejak lama, **i-de-a-i** mengingatkan agar anak tidak dibiasakan makan sambil **bermain**, **menonton televisi**, **berjalan-jalan**, atau **naik sepeda**, dan panduan terbaru meluaskannya ke **layar ponsel**. `[jeda 0.3s]` Mulut memang bisa terbuka hari ini, tapi **sinyal lapar dan kenyang terputus**, latihan **mengunyah tertunda**, dan makan akhirnya **bergantung pada hiburan**. `[jeda 0.4s]`

### [s05 · 1:33–1:59] Jebakan #3 — Efek Domino Kompensasi Susu Berlebih *(58 kata)*
`[menjelaskan analogi visual lambung dengan jelas]`  
Jebakan ketiga sering paling nggak terasa: langsung menebus nasi dan lauk yang ditolak dengan **susu berlebih**. Di **lambung batita yang mungil**, cairan susu cepat bikin **kenyang semu** atau **early satiety**, sehingga di jam makan berikutnya si kecil makin menolak makanan padat. `[jeda 0.3s]` Susu sapi murni juga **rendah zat besi** dan menggeser lauk hewani, sehingga risiko **anemia defisiensi besi** meningkat. `[jeda 0.4s]`

### [s06 · 1:59–2:29] Patokan Pengaman Usia & Janji Hitung Tuntas di Lesson 2.3 *(67 kata)*
`[jernih, tenang, membangun rasa ingin tahu ke Modul 2]`  
Pegang dulu satu **patokan pengaman sederhana** di rumah. Untuk bayi **di bawah dua belas bulan**, **susu sapi utuh** belum dianjurkan sebagai minuman utama, tetap utamakan **air susu ibu** atau formula bayi sesuai indikasi. `[jeda 0.4s]` Untuk batita **dua belas bulan ke atas**, jaga agar susu tetap jadi **pelengkap**, bukan pengganti nasi dan lauk. `[jeda 0.3s]` Soal angka batas harian dan **kalkulator takaran susunya**, kita hitung tuntas di **Lesson dua titik tiga**. `[jeda 0.4s]`

### [s07 · 2:29–2:55] Coba di Rumah — Empat Langkah Pengamatan Tanpa Menghakimi *(57 kata)*
`[praktis, ringan, mengajak mengamati tanpa tekanan]`  
Mulai hari ini, Bunda dan Ayah cukup coba **empat langkah pengamatan ringan**. **Catat total susu** si kecil selama **dua puluh empat jam**, tawarkan **air putih saja** di sela jadwal makan, ganti kalimat paksaan jadi **respons netral**, lalu **amati dulu kapan layar biasanya muncul** supaya siap menerapkan **sapih layar tujuh hari** tanpa drama di **Lesson dua titik dua**. `[jeda 0.4s]`

### [s08 · 2:55–3:19] Penutup & Jembatan ke Lesson 1.3 *(51 kata)*
`[hangat, optimis, memberdayakan]`  
Mengenali **tiga jebakan** ini sudah jadi **kemenangan besar**, karena perubahannya sepenuhnya ada di tangan kita di rumah. `[jeda 0.3s]` Di **Lesson satu titik tiga** berikutnya, kita akan membaca **data ge-te-em** secara jujur dan melihat mengapa usia **enam sampai dua puluh tiga bulan** begitu berharga. Yuk, lanjut ke latihan keputusan dan kuis di bawah. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s08`)

### Scene `s01` — Pembuka: Tiga Refleks yang Lahir dari Rasa Sayang
- **Timing & Durasi + Act/Beat:** `0:00–0:23` (`23s` · frame `0–690`) · **Act 1: Empati & Peta 3 Jebakan** · Beat 1 (Validasi & Pengenalan 3 Jebakan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri-tengah) + Star Yellow `#FCBF10` (`opacity 0.12`, kanan-atas).
  3. Lapisan Kedalaman: Angka hantu raksasa `"03"` (`Fredoka 700 tabular-nums`, `380px`, putih `opacity 0.05`, pusat belakang).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): badge `MODUL 1 · LESSON 1.2` + `logo-mark.svg`. Tengah (`y: 235..670`): 3 kartu ikon datar melayang miring (`-2deg`, `0deg`, `+2deg`) berjajar horizontal (`lebar 480px`, gap `60px`, tanpa left-border stripe). Bawah (`y: 765..905`): slab pill penenang Teal.
- **Visual Hero:** 3 kartu Navy-cerah (`#1A2744`, border `2px solid #45557A`, `rx: 26px`) masing-masing dengan chip ikon tint-100 `72×72px`:
  1. **`01 · Suap Paksa`** — chip `#FFE4E0` + ikon sendok datar bergetar mikro.
  2. **`02 · Distraksi`** — chip `#FFF2C7` + ikon TV & roda sepeda datar (`illo-video.svg` motif).
  3. **`03 · Susu Berlebih`** — chip `#E8EBF2` + ikon botol takar terisi penuh.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "membujuk sambil menekan"` (`0:04.2`) → Kartu `01` memantul masuk.
  - `Saat VO: "menyalakan video atau menggendong keliling"` (`0:07.2`) → Kartu `02` memantul masuk.
  - `Saat VO: "langsung membuatkan sebotol susu"` (`0:10.4`) → Kartu `03` memantul masuk.
  - `Saat VO: "peluk diri sendiri dulu. Semua itu lahir dari rasa sayang, walau tanpa sadar bisa jadi jebakan"` (`0:14.8`) → Ikon hati flat-vector `illo-heart.svg` berdenyut lembut + slab pill miring `-2.5deg` Teal `#12977A`: `"Lahir dari Rasa Sayang, Tapi Sering Jadi Jebakan"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di dalam 3 kartu refleks muncul 1 baris contoh mikro harian secara *progressive reveal*: Kartu 1 (*"Tekanan halus: '5 suap lagi ya!'"*), Kartu 2 (*"Kartun, gawai, gendong keliling, sepeda"*), Kartu 3 (*"Menebus nasi tersisa dengan botol susu"*); serta badge konteks tipis di atas (`Berbasis WHO 2023 · IDAI 2015 · NASEM 2020`).
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:22.2–0:23.0`):** Kartu `01` meluncur ke kiri sambil membesar mengisi seluruh kanvas menjadi latar terang Off-white `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. 3 ketukan `sfx-wood-pop.wav`; `0:15.0` `sfx-breath-chime.wav`; `0:22.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Jebakan #1: Suap Paksa Tidak Menaikkan Berat Badan
- **Timing & Durasi + Act/Beat:** `0:23–0:46` (`23s` · frame `690–1380`) · **Act 2: Bedah Jebakan #1 — Suap Paksa** · Beat 1 (Mitos vs Realitas Bukti Ilmiah).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Samping: Bidang lengkung tipis Coral tint `#FFE4E0` di kiri (`opacity 0.65`) & Teal tint `#D5F1E8` di kanan (`opacity 0.50`).
  3. Lapisan Kedalaman: Angka hantu `"#01"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kiri bawah).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 92px`): slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"JEBAKAN #1 · SUAP PAKSA"`. Tengah (`y: 220..855`): dua kartu perbandingan besar berdampingan (`pressure-vs-calm-scale.svg`, tanpa left-border stripe).
- **Visual Hero (`pressure-vs-calm-scale.svg`):**
  - **Kartu Kiri (Dipaksa — Coral tint `#FFE4E0`):** `illo-bowl.svg` + gelembung dialog datar `"5 suap lagi ya, biar BB naik!"` → indikator panah mendatar Coral: **`Berat Badan (WLZ) Tidak Terbukti Naik`** & `Suasana Tegang`.
  - **Kartu Kanan (Tanpa Paksa — Teal tint `#D5F1E8`):** `illo-bowl.svg` hangat dengan aura bintang → indikator naik Teal: **`Makan Lebih Nyaman & Lebih Banyak`** & `Komentar Negatif Turun`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "suap paksa ... lima suap lagi ya biar berat badannya naik"` (`0:24.2`) → Pill `#1` masuk; gelembung dialog muncul di kartu kiri.
  - `Saat VO: "memaksa makan tidak terbukti menaikkan berat badan si kecil, detail studinya bisa Bunda dan Ayah lihat di layar"` (`0:31.5`) → Garis indikator datar Coral mengunci tegas & kartu studi Lumeng (2018) terbuka halus di bagian bawah kartu kiri (*spotlight*).
  - `Saat VO: "saat tidak ditekan, anak justru makan lebih nyaman dan lebih banyak"` (`0:39.2`) → Kartu kanan terangkat terang dengan batang Teal memanjang naik & kartu eksperimen Galloway (2006) menyala di bawahnya.
- **Detail Visual di Luar VO (Balanced Presentation):** Sementara VO tetap luwes tanpa angka statistik, setiap sisi menampilkan 1 blok bukti ringkas yang terbuka bertahap (*progressive reveal*):
  - Kiri: **`Lumeng et al., 2018 (Appetite · Kohort)`** — `n = 244 terdaftar / 222 teranalisis · Usia 21–33 bln` · *"Hadir bersamaan dgn picky eating (asosiasi konkuren), tetapi tidak ada efek prospektif menaikkan berat badan (WLZ)"*.
  - Kanan: **`Galloway et al., 2006 (Appetite · Eksperimen)`** — `n = 27 anak · Usia 3–5 thn` · *"Saat tidak dipaksa menghabiskan sup, asupan lebih banyak secara signifikan & komentar negatif jauh lebih sedikit"*.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: Lumeng et al., 2018 (PMC5817026, n = 222) & Galloway et al., 2006 (PMC2604806, n = 27)"` — tampil `0:31.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `x: 0 → -14px`. **Transisi keluar (`0:45.2–0:46.0`):** Panah melingkar di antara kedua kartu membesar memenuhi layar menjadi **orbit diagram lingkaran setan 4 kuadran** di `s03`.
- **Cue Musik & SFX:** BGM `0.18`. `0:31.8` & `0:39.4` `sfx-wood-pop.wav`; `0:45.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Memutus Lingkaran Setan Dua Arah di Meja Makan
- **Timing & Durasi + Act/Beat:** `0:46–1:10` (`24s` · frame `1380–2100`) · **Act 2** · Beat 2 (Diagram Siklus Dua Arah & Titik Pemutus *Responsive Feeding*).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Halo Pusat: Lingkaran lembut Teal `#12977A` (`opacity 0.20`, pusat layar).
  3. Tekstur: Dot-grid Slate `#45557A` (`opacity 0.22`).
- **Komposisi Layar (`1920×1080`):** Diagram kuadran simetris `pressure-cycle-4quad.svg` menempati `x: 180..1740`, `y: 120..900` dengan kapsul pemutus besar persis di titik pusat `(960, 510)`.
- **Visual Hero:** 4 kartu kuadran putih bersih dengan chip nomor tint-100 (tanpa left-border stripe), terhubung panah searah jarum jam:
  - Kiri-Atas (`#FFF2C7`): **`1. Si Kecil Menolak / Baru 2–3 Suap`**
  - Kanan-Atas (`#FFE4E0`): **`2. Orang Tua Cemas & Menekan`**
  - Kanan-Bawah (`#FDECEC`): **`3. Suasana Tegang · Kesenangan ↓`**
  - Kiri-Bawah (`#E8EBF2`): **`4. Penolakan Makin Kuat`**
  - **Pusat Pemutus:** Kapsul pil besar Teal `#12977A` (`620×156px`, `rx: 78px`): **`PUTUS SIKLUS: RESPONSIVE FEEDING`** / `Tawarkan Tenang · Hormati Sinyal Selesai (WHO 2023 & IDAI 2015)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "anak menolak, kita cemas lalu menekan, suasana makan jadi tegang, dan rasa senang anak saat makan makin turun"` (`0:49.5–0:57.5`) → Keempat kuadran dan panah penghubung menyala berurutan searah jarum jam.
  - `Saat VO: "we-ha-o dan i-de-a-i menganjurkan responsive feeding. Cara memutusnya dimulai dari kita"` (`0:59.0`) → Panah merah meredup; kapsul Teal pusat membesar mantap (`scale: 0.4 → 1.0`, `back.out(1.4)`).
- **Detail Visual di Luar VO (Balanced Presentation):** Dua lencana bukti ilmiah tampil bertahap (*progressive reveal*) di zona kosong atas & bawah poros tengah tanpa mengganggu 4 kuadran: (1) Saat siklus berputar (`0:53.0`), badge Slate atas menyala: **`Wang et al., 2022 · 14 Kohort Prospektif (n = 15.348, usia 1–6 thn) · Hubungan Dua Arah & Enjoyment of Food ↓`**; (2) Saat kapsul pemutus Teal masuk (`0:59.5`), badge Teal bawah menyala: **`WHO Guideline 2023 (Rec. 7) & Elorriaga et al., 2021 · 26 RCT (n = 10.009)`**.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: Wang et al., 2022 (14 kohort, n = 15.348); WHO 2023 & Elorriaga et al., 2021 (26 RCT, n = 10.009); IDAI, 2015"` — tampil `0:50.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:09.2–1:10.0`):** Kapsul Teal pusat meluncur cepat ke kanan berubah warna menjadi Kidomido Red `#E5483F` yang menyapu kanvas ke panggung Jebakan #2 `s04`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:09.2`. `1:00.0` `sfx-cycle-lock.wav`; `1:09.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Jebakan #2: Makan Sambil Bermain, Keliling, atau Layar
- **Timing & Durasi + Act/Beat:** `1:10–1:33` (`23s` · frame `2100–2790`) · **Act 3: Bedah Jebakan #2 & #3** · Beat 1 (Larangan Distraksi & 3 Dampak).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Kidomido Red `#E5483F`.
  2. Tekstur: Garis diagonal lembut putih (`opacity 0.07`, spacing `56px`).
  3. Lapisan Kedalaman: Angka hantu `"#02"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.08`, kiri).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 88px`): slab pill Navy `"JEBAKAN #2 · MAKAN SAMBIL DISTRAKSI"`. Tengah (`y: 225..635`): 4 kartu putih sejajar (larangan tertulis IDAI 2015) + 1 kartu perluasan berbingkai Star Yellow di kanan (`Layar Ponsel / Gawai`). Bawah (`y: 705..885`): 3 pill Navy dampak + tag jembatan Lesson 2.2.
- **Visual Hero (`distraction-4cards-idai.svg`):**
  - **Grup IDAI (2015) — 4 Kartu Putih (`270×320px`, `rx: 24px`, palang diagonal Navy `#1A2744`):** `Bermain` (`gamepad-2`), `Menonton TV` (`tv`), `Berjalan-jalan` (`footprints`), `Naik Sepeda` (`bike`).
  - **Kartu Ekstensi Terpisah (bingkai Star Yellow `#FCBF10`, pill Slate `"Perluasan Pedoman Terkini: RSA UGM 2025 & NASEM 2020"`):** `Layar Ponsel & Gawai` (`smartphone`) dengan palang diagonal Navy.
  - **Baris Bawah (3 Pill Navy `#0F1A30`, teks putih & kuning):** `1. Sinyal Lapar–Kenyang Putus` · `2. Latihan Mengunyah Tertunda` · `3. Makan Bergantung Hiburan`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bermain, menonton televisi, berjalan-jalan, atau naik sepeda"` (`1:14.8–1:19.0`) → 4 kartu IDAI muncul & terpalang satu per satu sinkron per kata.
  - `Saat VO: "panduan terbaru meluaskannya ke layar ponsel"` (`1:20.2`) → Kartu ke-5 menyala kuning lalu terpalang mantap.
  - `Saat VO: "sinyal lapar dan kenyang terputus ... mengunyah tertunda ... bergantung pada hiburan"` (`1:24.8–1:31.8`) → 3 pill Navy bawah memantul urut dari kiri ke kanan.
- **Detail Visual di Luar VO (Balanced Presentation):** Di atas 4 kartu putih tampil tag sumber tegas **`Larangan Tertulis IDAI (2015)`** + mikro-kutipan (*progressive reveal*): *"Jangan membiasakan anak makan sambil aktivitas lain"* sementara kartu ke-5 memisahkan secara eksplisit perluasan gawai oleh **`RSA UGM (2025) & RWJF-HER / NASEM (2020 · NBK561318)`**. Di bawah 3 pill dampak muncul mikro-istilah `Mindless Eating (Makan Pasif)` · `Koordinasi Oromotor` + badge tipis kanan-bawah `Strategi Sapih Layar 7 Hari → Lesson 2.2`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#FFFFFF` (`opacity 0.90`), `left: 96px; bottom: 38px`: `"Sumber: IDAI (2015); perluasan layar gawai oleh RSA UGM (2025) & RWJF-HER / NASEM (2020, NBK561318)"` — tampil `1:14.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:32.2–1:33.0`):** Gelombang cairan putih-krem susu (path SVG bezier bergelombang) naik cepat dari tepi bawah menenggelamkan layar merah, lalu surut menyingkap panggung gelap `s05`.
- **Cue Musik & SFX:** BGM `0.19`. 5 bunyi `sfx-stamp-soft.wav` ringan; `1:32.2` `sfx-liquid-pour.wav`.

### Scene `s05` — Jebakan #3: Efek Domino Kompensasi Susu Berlebih
- **Timing & Durasi + Act/Beat:** `1:33–1:59` (`26s` · frame `2790–3570`) · **Act 3** · Beat 2 (Analogi Lambung Penuh Cairan & Risiko ADB).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow hangat Star Yellow `#FCBF10` (`opacity 0.14`, kiri di belakang wadah ukur) + Coral `#FF5757` (`opacity 0.15`, kanan bawah).
  3. Lapisan Kedalaman: Angka hantu `"#03"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Kiri (`x: 130..790`): ilustrasi `stomach-milk-beaker.svg` (skema lambung mungil terisi cairan) + kutipan singkat. Kanan (`x: 880..1800`): slab pill `#3` + 3 kartu efek domino vertikal bertingkat.
- **Visual Hero:**
  - **Kiri (`stomach-milk-beaker.svg`):** Wadah datar lambung mungil batita. Cairan susu krem-putih `#FFF2C7` naik dari `20% → 80%` kapasitas, menekan ruang ikon makanan padat (`nasi/ikan/sayur` geometris) hingga tinggal celah tipis `20%` di puncak, muncul badge Star Yellow `"Early Satiety (Kenyang Semu)"`.
  - **Kanan (3 Kartu Domino Miring `-1.5deg`, permukaan Navy-terang `#1A2744`, tanpa left-border stripe):**
    1. Chip `#FFF2C7` — **`1. Lambung Cepat Penuh Cairan`** *(Kenyang semu / early satiety)*.
    2. Chip `#FFE4E0` — **`2. Sinyal Lapar Padat Tumpul`** *(Makin tolak nasi & lauk · Pola tukar nasi → susu)*.
    3. Chip `#FDECEC` — **`3. Risiko Anemia Defisiensi Besi (ADB)`** *(Susu sapi rendah zat besi & geser lauk hewani)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lambung batita yang mungil, cairan susu cepat bikin kenyang semu atau early satiety"` (`1:39.5`) → Level cairan susu naik ke `80%` sambil ruang makanan padat menyempit; Domino 1 masuk.
  - `Saat VO: "di jam makan berikutnya si kecil makin menolak makanan padat"` (`1:46.8`) → Domino 2 terpicu masuk.
  - `Saat VO: "rendah zat besi dan menggeser lauk hewani, sehingga risiko anemia defisiensi besi meningkat"` (`1:51.5`) → Domino 3 menyala Coral `#FF5757` dengan badge `"Risiko ADB"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah wadah lambung kiri tampil kutipan ringkas verbatim (*progressive reveal*): **`"Too much milk may decrease your toddler's appetite for other food"` — Pérez-Escamilla et al., 2017 (NASEM, 2020)**; pada Domino 2 muncul anotasi mikro `"Anak belajar: tolak nasi → dapat botol susu"`; pada Domino 3 muncul catatan mikro `"ADB sendiri justru bikin nafsu makan makin turun · Dibahas di Lesson 2.4"`.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 38px`: `"Sumber: Pérez-Escamilla et al., 2017 dalam NASEM (2020, NBK561318) & IDAI (2015)"` — tampil `1:40.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`1:58.2–1:59.0`):** Garis pemisah horizontal di tengah wadah ukur meluas ke kanan-kiri membelah kanvas menjadi dua kartu usia di kanvas terang `s06`.
- **Cue Musik & SFX:** BGM `0.18`. `1:39.0` `sfx-liquid-pour.wav`; `1:41.0`, `1:47.0`, `1:52.0` `sfx-domino-tap.wav`; `1:58.2` `sfx-soft-whoosh.wav`.

### Scene `s06` — Patokan Pengaman Usia & Janji Hitung Tuntas di Lesson 2.3
- **Timing & Durasi + Act/Beat:** `1:59–2:29` (`30s` · frame `3570–4470`) · **Act 3** · Beat 3 (Patokan Ringkas `< 12 bln` vs `≥ 12 bln` + Teaser Lesson 2.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Kanvas terang Off-white `#F6F7F4`.
  2. Dual Wash Halus: Kiri tipis Crimson tint `#FDECEC` (`opacity 0.55`) | Kanan tipis Teal tint `#D5F1E8` (`opacity 0.55`).
  3. Lapisan Kedalaman: Teks hantu `"12 BLN"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 86px`): slab pill Slate `"PATOKAN PENGAMAN SEDERHANA"`. Tengah (`y: 195..655`): 2 kartu berdampingan (`milk-age-guardrail-cards.svg`, tanpa left-border stripe). Bawah (`y: 705..895`): pita teaser penuh Navy-Teal menuju Lesson 2.3.
- **Visual Hero (`milk-age-guardrail-cards.svg`):**
  - **Kartu Kiri (`Usia < 12 Bulan` · Chip Crimson `#FDECEC`, ikon `ban`):** **`Belum Dianjurkan Susu Sapi Utuh`** — *"Utamakan ASI atau formula bayi sesuai indikasi medis + MPASI bertahap mulai 6 bulan"*.
  - **Kartu Kanan (`Usia ≥ 12 Bulan` · Chip Teal `#D5F1E8`, ikon `milk`):** **`Susu Polos = Pelengkap, Bukan Pengganti`** — *"Utamakan porsi nasi & lauk; sela jadwal cukup air putih"*.
  - **Banner Bawah (`Navy #1A2744`, chip ikon `calculator` Star Yellow `#FFF2C7`):** **`Nanti di Lesson 2.3: Hitung Tuntas Batas Aman Susu Lintas Pedoman + Kalkulator Takaran Susu`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bayi di bawah dua belas bulan, susu sapi utuh belum dianjurkan sebagai minuman utama"` (`2:02.5`) → Kartu Kiri menyala tegas dengan ikon `ban` Crimson.
  - `Saat VO: "batita dua belas bulan ke atas, jaga agar susu tetap jadi pelengkap"` (`2:12.5`) → Kartu Kanan menyala Teal dengan piring nasi-lauk lebih besar dari gelas susu.
  - `Saat VO: "angka batas harian dan kalkulator takaran susunya, kita hitung tuntas di Lesson dua titik tiga"` (`2:21.5`) → Banner Navy-Yellow bawah naik mantap (`back.out(1.3)`) menampilkan ikon kalkulator & badge `Lesson 2.3`.
- **Detail Visual di Luar VO (Balanced Presentation):** Memperjelas pemisahan usia **sambil tetap menahan matriks angka mL untuk Lesson 2.3**: Kartu Kiri menambahkan tag sumber `AAP & ESPGHAN dalam NASEM (2020) · IDAI (2015)`; Kartu Kanan menambahkan pengingat penting **`WHO Guideline (2023): Hindari susu berpemanis / berperisa · Utamakan 3× makan utama + 2× selingan`**; dan Banner Lesson 2.3 menampilkan 2 mikro-chip pratinjau (`Matriks Pedoman: IDAI · AAP · ESPGHAN · Klarifikasi WHO` & `Kalkulator Takaran Susu Interaktif`) tanpa membocorkan tabel angka mL di Lesson 1.2.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 38px`: `"Sumber: IDAI (2015), NASEM (2020) & WHO (2023) — matriks batas mL lintas pedoman & kalkulator dibahas tuntas di Lesson 2.3"` — tampil `2:03.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`2:28.2–2:29.0`):** Banner bawah melipat **3D card flip** menjadi lembar ceklis pengamatan di `s07`.
- **Cue Musik & SFX:** BGM `0.18`. `2:02.8`, `2:12.8`, `2:21.8` `sfx-wood-pop.wav`; `2:28.2` `sfx-card-flip.wav`.

### Scene `s07` — Coba di Rumah: Empat Langkah Pengamatan Tanpa Menghakimi
- **Timing & Durasi + Act/Beat:** `2:29–2:55` (`26s` · frame `4470–5250`) · **Act 4: Aksi Pengamatan Ringan & Penutup** · Beat 1 (4 Langkah Pengamatan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Dot-grid halus `#D5F1E8` (`opacity 0.14`, spacing `38px`).
  3. Lapisan Kedalaman: Teks hantu `"AMATI"` (`Fredoka 700`, `320px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):** Puncak (`y: 92px`): slab pill miring `-2deg` Star Yellow `#FCBF10` (teks Navy) `"COBA DI RUMAH · 4 LANGKAH PENGAMATAN RINGAN"`. Tengah (`y: 225..885`): grid 2×2 kartu ceklis putih (`760×285px`, gap `40px`, tanpa left-border stripe).
- **Visual Hero:** 4 kartu ceklis putih dengan chip ikon Lucide `56×56px` + centang animasi Teal:
  1. Chip `#FFF2C7` (`clipboard-list`) — **`1. Catat Total Susu 24 Jam`**
  2. Chip `#D5F1E8` (`droplets`) — **`2. Air Putih Saja di Sela Jadwal`**
  3. Chip `#E8EBF2` (`message-circle`) — **`3. Ganti Kalimat Paksa → Netral`**
  4. Chip `#FFE4E0` (`eye`) — **`4. Amati Kapan Layar Muncul`**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Catat total susu si kecil selama dua puluh empat jam"` (`2:33.0`) → Kartu 1 masuk + centang animasi Teal.
  - `Saat VO: "tawarkan air putih saja di sela jadwal makan"` (`2:37.5`) → Kartu 2 masuk + centang animasi Teal.
  - `Saat VO: "ganti kalimat paksaan jadi respons netral"` (`2:41.5`) → Kartu 3 masuk + centang animasi Teal.
  - `Saat VO: "amati dulu kapan layar biasanya muncul ... sapih layar tujuh hari ... Lesson dua titik dua"` (`2:45.8`) → Kartu 4 masuk + centang animasi Teal & badge `Lesson 2.2`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tiap judul kartu ceklis muncul 1 baris panduan praktis mikro (*progressive reveal* saat masing-masing kartu di-*spotlight*): Kartu 1 (*"Dari bangun tidur s.d. sebelum tidur → modal hitung di Lesson 2.3"*), Kartu 2 (*"Jaga lambung tidak kenyang semu sebelum jam makan utama"*), Kartu 3 (*"Contoh: 'Sudah kenyang ya? Tidak apa-apa, kita rapikan dulu'"*), Kartu 4 (*"Catat jam & pemicunya tanpa stop mendadak hari ini → Sapih Layar 7 Hari di Lesson 2.2"*).
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 38px`: `"Sumber: Prinsip Responsive Feeding WHO (2023) & IDAI (2015)"` — tampil `2:32.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +8px → -8px`. **Transisi keluar (`2:54.2–2:55.0`):** Pita centang Teal dari Kartu 4 melesat melebar menyapu layar ke panggung gelap penutup `s08`.
- **Cue Musik & SFX:** BGM `0.20`. 4 ketukan `sfx-check-bell.wav` naik lembut; `2:54.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — Penutup & Jembatan ke Lesson 1.3
- **Timing & Durasi + Act/Beat:** `2:55–3:19` (`24s` · frame `5250–5970`) · **Act 4** · Beat 2 (Rangkuman 3 Kunci & Preview Lesson 1.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"1.3 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 115px`): `logo-mark.svg`. Tengah-atas (`y: 240..405`): 3 slab pill miring berjajar merangkum pelajaran. Tengah-bawah (`y: 480..715`): kartu preview `Lesson 1.3`. Bawah (`y: 785..915`): CTA pill Teal.
- **Visual Hero:** 3 pill miring Teal/Yellow/Slate: `"Tanpa Paksa"` · `"Tanpa Distraksi"` · `"Susu Jadi Pelengkap"`. Kartu preview `#0F1A30` bertajuk `"Berikutnya · Lesson 1.3: Kenapa GTM Perlu Ditangani Serius"` dengan chip ikon `bar-chart-3` dan lencana `6–23 Bulan`. Tombol pill Teal `#12977A`: `"Lanjut Latihan Keputusan & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Mengenali tiga jebakan ini sudah jadi kemenangan besar"` (`2:57.5`) → 3 pill rangkuman memantul urut ke panggung.
  - `Saat VO: "Lesson satu titik tiga ... data ge-te-em ... usia enam sampai dua puluh tiga bulan"` (`3:03.5`) → Kartu preview Lesson 1.3 menyala bersama 2 tag pratinjau.
  - `Saat VO: "lanjut ke latihan keputusan dan kuis di bawah"` (`3:12.5`) → Tombol CTA Teal memantul masuk; hold bersih `2.5s`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di dalam kartu preview Lesson 1.3 muncul 2 mikro-tag jujur (*progressive reveal*): `Data Global vs Lokal & SKI 2023` · `Jendela Kritis 6–23 Bulan (WHO 2023)`; dan di bawah tombol CTA tampil sub-label `"Skenario: Baru 3 Suap Lalu Menolak + Kuis 4 Soal"`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson 1.3).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `3:14.8` BGM swell ke `0.38`, resolve chord & fade out di `3:17.5–3:19.0`. `2:58.0` `sfx-wood-pop.wav`; `3:04.0` & `3:12.8` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Memaksa makan hadir bersamaan dgn *picky eating* (asosiasi konkuren) namun tidak terbukti menaikkan berat badan/WLZ (`s02`, visual detail `n = 244 / 222`, 21–33 bln) | 100% cocok (`01-02-tiga-jebakan-pengasuhan.mdx` & `M1-C03`) | **Lumeng et al. (2018)**, *Appetite* `PMC5817026` (`kohort` — bukan asosiasi longitudinal prospektif) |
| Saat tidak dipaksa, anak makan lebih banyak & komentar negatif jauh lebih sedikit (`s02`, visual detail `n = 27`, 3–5 thn) | 100% cocok (`M1-C03`) | **Galloway et al. (2006)**, *Appetite* `PMC2604806` (eksperimental *repeated-measures*) |
| Hubungan dua arah & turunnya *enjoyment of food*; rekomendasi kuat *responsive feeding* (`s03`, visual detail 14 kohort `n = 15.348` & 26 RCT `n = 10.009`) | 100% cocok (`M1-C03`) | **Wang et al. (2022)** (`systematic_review`), **WHO (2023 Rec. 7)**, **Elorriaga et al. (2021)**, & **IDAI (2015)** |
| IDAI (2015) melarang makan sambil bermain, menonton TV, berjalan-jalan, naik sepeda; perluasan ponsel dari RSA UGM (2025) & NASEM (2020) (`s04`) | 100% cocok (`M1-C04`) | **IDAI (2015)**, **RSA UGM (2025)**, **NASEM (2020)** `NBK561318` |
| Susu berlebih memicu *early satiety*, menekan lapar makanan padat, rendah zat besi & tingkatkan risiko ADB (`s05`) | 100% cocok (`M1-C05`) | **Pérez-Escamilla et al., 2017** dalam **NASEM (2020)** & **IDAI (2015)** |
| Bayi `< 12 bln` belum dianjurkan susu sapi utuh; batita `≥ 12 bln` susu polos sebagai pelengkap padat & hindari berpemanis/berperisa (WHO 2023); matriks batas mL lintas pedoman & kalkulator dibahas tuntas di **Lesson 2.3** (`s06`) | 100% cocok (`01-02` & jembatan ke `02-03`) | **IDAI (2015)**, **NASEM (2020)**, & **WHO (2023)** (`pedoman`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** menampilkan atau menjejali VO maupun layar `l-1-2` dengan matriks angka batas mL susu lintas 6 pedoman (rumah utamanya berada di **Lesson 2.3**).
- **DILARANG** meminta orang tua menghentikan layar secara mendadak hari ini sebelum strategi **Sapih Layar 7 Hari** diajarkan di **Lesson 2.2**.
- **DILARANG** mencampur aturan susu bayi `< 12 bulan` dengan batita `≥ 12 bulan` atau menyebut merek susu/suplemen komersial apa pun.
- **DILARANG** mengklaim Lumeng et al. (2018) menemukan hubungan longitudinal prospektif — wajib akurat sebagai asosiasi konkuren tanpa efek kenaikan WLZ.
- **DILARANG** menyebut angka prevalensi sekunder viral yang belum terverifikasi (`60,3%`, `41,9%`) sebagai data GTM nasional atau provinsi resmi, atau mendaur ulang `Kidomido Intro`.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau *left-border stripe* pada kartu.
- **DILARANG** memakai transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-1-2.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan glow Kidomido Red `#FF5757` tipis di kiri-bawah dan Teal `#12977A` di kanan-atas; angka hantu `"03"` `opacity 0.06`.
- **Kiri (`x: 110..1040`):**
  - Badge pill Coral tint `#FFE4E0` (`Poppins 600 · 28px`, `#B82B2B`): `"MODUL 1 · LESSON 1.2"`
  - Judul besar 2 baris (`Fredoka 700 · 92px`, putih): `"3 Jebakan"` / slab pill miring `-2.5deg` Kidomido Red `#FF5757` `"Pengasuhan"`
  - Sub-label (`Poppins 500 · 32px`, `#D5F1E8`): `"Suap Paksa · Distraksi · Susu Berlebih"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Susunan 3 kartu ikon flat-vector miring bertingkat (sendok, layar TV/gawai, gelas susu) di atas pita Teal `"Putus Siklus dengan Tenang"` — **nol wajah/maskot, nol emoji**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`01-02-tiga-jebakan-pengasuhan.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:23" label="Jebakan #1: Suap paksa tidak menaikkan berat badan" />` | Mitos vs realitas bukti ilmiah | `## Jebakan #1: Suap Paksa (Pressuring Feeding)` |
| `<Timestamp t="0:46" label="Memutus lingkaran setan dua arah" />` | Diagram 4 kuadran & Responsive Feeding | Diagram `Lingkaran Setan Suap Paksa` |
| `<Timestamp t="1:10" label="Jebakan #2: Larangan distraksi & layar ponsel" />` | 4 larangan IDAI + perluasan gawai | `## Jebakan #2: Makan Sambil Bermain, Berkeliling, atau Menonton TV/Gawai` |
| `<Timestamp t="1:33" label="Jebakan #3: Kenyang semu & risiko ADB" />` | Efek domino kompensasi susu berlebih | `## Jebakan #3: Kompensasi Kalori dengan Susu Berlebih` |
| `<Timestamp t="1:59" label="Patokan usia < 12 bln vs ≥ 12 bln" />` | Pegangan awal + janji Lesson 2.3 | `### Satu Patokan Pengaman Sederhana di Rumah` |
| `<Timestamp t="2:29" label="4 langkah pengamatan ringan di rumah" />` | Checklist kebiasaan harian | `## Coba di Rumah: Pengamatan Ringan Tanpa Menghakimi` |
