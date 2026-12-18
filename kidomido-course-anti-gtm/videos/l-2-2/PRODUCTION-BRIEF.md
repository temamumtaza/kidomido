# Production Brief · Lesson 2.2: Suasana Meja Makan, Screen Time & Pola Pengasuh (`l-2-2`)

> **Paket Produksi Siap Eksekusi (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines` · Palette v1.1 "Teal Kalem")**  
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.2** Kursus Anti-GTM Kidomido versi ringkas & hangat (menggabungkan *Screen Time* dan Suasana Meja Makan/Pengasuh). Seluruh narasi, alat bantu interaktif, skrip komunikasi keluarga, dan sitasi layar telah disinkronkan 100% dengan [02-02-suasana-screen-time-pengasuh.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset atau komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-2-2` · Modul 2, Lesson `2.2` (`videos/l-2-2/`: HTML `/videos/l-2-2/index.html`, MP4 `/videos/l-2-2.mp4`, Poster `/videos/l-2-2.jpg`, Captions `/videos/l-2-2.vtt`) |
| **Judul & Subjudul** | **Suasana Meja Makan, Screen Time & Pola Pengasuh**: *Mengapa layar memicu makan pasif, dampak tekanan emosi, menyamakan aturan serumah, & Matriks 11 Pemicu* |
| **Sumber MDX & Evidence** | [02-02-suasana-screen-time-pengasuh.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx) · 13 sumber terverifikasi (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `who-2019-screen-time-under5`, `aap-2016-media-young-minds`, `aap-healthychildren-media-free-meals`, `calcaterra-2026-mindless-eating`, `avery-2017-tv-meals-sr`, `dewi-2025-screentime-gtm`, `who-2023-cf`, `galloway-2006-pressure`, `wang-2022-bidirectional-feeding-srma`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus`) |
| **Target Durasi & Frame** | **4:36** (`276 detik` · `8.280 frame` pada `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **632 kata** (plain text eksak di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt)) · Ritme presenter natural **~135–137 WPM** (mengikuti durasi aktual TTS HeyGen Orca) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`) dalam 4 Act |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO berfungsi sebagai pemandu obrolan yang hangat, bebas menghakimi, dan tidak terasa membacakan makalah (*"Bahkan riset menunjukkan, makan bersama keluarga pun tetap terganggu kalau televisi dibiarkan menyala"*), sementara layar menghadirkan detail ilmiah & praktis secara bertahap (*progressive reveal* / *spotlight* / *scrubber*): `Avery et al., 2017 · 13 studi (n = 61.674)`, batas `WHO (2019)` (`< 2 thn: 0 · 2–4 thn: ≤ 1 jam/hari`), kurva & tahapan rinci `Sapih Layar 7 Hari`, skrip komunikasi 3 pihak keluarga, dan peta `11 Pemicu Harian`. Layar tetap **bold kinetik, lega, anti-website, dan anti-slide PowerPoint**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | **Empati Lelah Tanpa Menyalahkan** (`s01`) → **Paham Batas WHO 2019, Temuan Avery 2017 & Zona Bebas Layar** (`s02`) → **Optimis Sapih Layar Bertahap 7 Hari + Tenang di Fase 3–5 Hari** (`s03`) → **Lega Melepas Tekanan Emosi dengan Makan Responsif & Peka 3 Pemicu Harian** (`s04–s05`) → **Harmonis Menyatukan 3 Aturan Sederhana Serumah Tanpa Konflik** (`s06–s07`) → **Praktis Memilih 1–2 Pemicu di Matriks & Checklist** (`s08`) → **Sigap Kriteria ke Dokter & Penasaran ke Lesson 2.3** (`s09–s10`) |
| **Tipografi** | **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence-case*, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka, & slab pill · **Poppins** (`400–600`) untuk rincian kartu, skrip hangat, & sitasi mikro (`24–26px`, rasio kontras ≥ 4.5:1) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Pembuka, Emosi & Penutup** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Zona Bebas Layar, Sapih 7 Hari & 3 Aturan** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Layar Menyala, Tekanan & Aturan Bertabrakan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Sorotan Pemicu Harian, Adaptasi & Poin Kunci** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Struktur Rumah & Pengasuhan Bersama** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Blok Kriteria Rujukan Dokter Anak** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Konten** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia (termasuk saat menggambarkan pasangan, kakek/nenek, pengasuh/ART, atau anak: gunakan chip peran, ikon obrolan, dan siluet objek meja makan geometris), tanpa emoji, tanpa merek komersial, dan tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu.** Seluruh kartu wajib menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, serta ikon Lucide (`stroke-width: 2px`) di dalam chip tint-100 (`56×56px`).

1. **Aset Brand Eksisting (`/public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido sudut kanan-atas di `s01`, `s10`, dan thumbnail poster (`56×56px`, `opacity 0.92`).
   - `illo-bowl.svg`: Mangkuk makan yang meredup di samping ponsel (`s01`) serta mangkuk porsi kecil padat energi *small eater* (`s05`).
   - `illo-video.svg`: Motif layar video pembuka (`s01`) dan tahap awal makan pasif (`s02`).
   - `illo-moon.svg`: Ikon jam kantuk/tidur pada kartu jadwal makan (`s05`).
   - `illo-speech.svg`: Ikon dialog hangat keluarga (`s07`).
   - `illo-journal.svg`: Ikon daftar centang / checklist sapih layar 7 hari (`s08`).
2. **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
   - `phone-and-rules-tension.svg`: Komposisi datar ponsel menyala kuning di kanan memancarkan cahaya ke arah mangkuk meredup di kiri + 2 kartu sinyal aturan bertabrakan di bawah (`Disuapi keliling`, `Dibujuk keras`) (`s01`).
   - `who-avery-screen-board.svg`: Papan 3 kartu batas layar & fakta TV sinkron dengan MDX (`WHO 2019: < 2 thn = 0 menit`, `WHO 2019: 2–4 thn ≤ 1 jam/hari`, `Avery et al., 2017 · 13 studi (n = 61.674): Makan bersama ≠ hilangkan efek TV menyala`) dilengkapi tombol **Power** TV di ujung kanan (`s02`).
   - `wean-7day-and-curve.svg`: Pita lintasan 7 hari bertonggak 4 fase (`Hari 1–2`, `Hari 3`, `Hari 4–5`, `Hari 6–7`) + grafik mini kurva adaptasi wajar `Hari 3–5` (turun tipis lalu naik stabil) (`s03`).
   - `bidirectional-to-responsive-scale.svg`: Kiri: lingkaran panah dua arah empatik (`Anak menolak ⇄ Cemas & tekanan → Makin defensif`); kanan: neraca keseimbangan **Makan Responsif** yang berayun mantap ke posisi horizontal (`Orang tua: siapkan menu & suasana tenang` vs `Si kecil: pilih seberapa banyak tanpa paksaan` + tag rujuk `Lesson 4.2`) (`s04`).
   - `three-daily-triggers-trio.svg`: 3 objek vektor bersih berdampingan: dial jam + bulan (mepet tidur & jadwal acak), teknik 2 sendok + potongan wortel lunak (*finger food* `9–18 bln`), dan mangkuk mungil bercahaya 3 gizi (`Karbo · Protein · Lemak` *small eater*) (`s05`).
   - `rules-clash-to-3rules.svg`: Komparasi kiri-kanan sinkron MDX: blok Coral `Aturan bertabrakan` (Tenang vs Memaksa vs Serba Menuruti) → panah Teal → blok Teal `3 aturan sederhana serumah` (`1. Bebas layar & mainan saat makan`, `2. Tanpa paksaan/ancaman/iming-iming`, `3. Sepakat jadwal & porsi yang sama`) (`s06`).
   - `warm-caregiver-scripts.svg`: Papan magnet kulkas mini di puncak terhubung ke 3 kartu komunikasi hangat tanpa wajah (`Untuk pasangan`, `Untuk kakek & nenek`, `Untuk pengasuh / ART`) dengan chip strategi & cuplikan kalimat masing-masing (`s07`).
   - `matrix-11-and-checklist-preview.svg`: Kiri: Peta 4 Klaster berhub **`11 Pemicu Harian`** (`Menu & rasa`, `Oral & sensori`, `Jadwal & fisik`, `Emosi & lingkungan`) dengan cincin sorotan kuning `Pilih 1–2 situasi`; kanan: kartu miniatur checklist `Sapih layar 7 hari` tercentang rapi (`s08`).
3. **Ikon UI Standar · Lucide Icons (`stroke-width: 2px`, dalam chip tint-100):** `Smartphone`, `SmartphoneOff`, `Tv`, `Power`, `Zap`, `Clock`, `Moon`, `Utensils`, `Scale`, `RefreshCw`, `Users`, `MessageCircle`, `ClipboardCheck`, `SlidersHorizontal`, `AlertTriangle`, `TrendingDown`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO / Layar | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* | Lembut, jeda mikro natural |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **i-de-a-i** | *"i-de-a-i"* | Wajib ejaan per huruf Indonesia (`i-de-a-i` di VO) |
| **KIA** | *"ka-i-a"* | Buku KIA, jelas dan akrab |
| **screen time** | *"skrin taim"* | Natural Inggris-Indonesia di `s02` |
| **finger food** | *"FING-ger fud"* | Ringan dan natural |
| **small eater** | *"smol I-ter"* | Ramah, tanpa stigma |
| **checklist** | *"CEK-lis"* | Akrab di telinga orang tua Indonesia |
| **Avery et al. (2017) / AAP / mindless eating / media-free meals** *(on-screen)* | Di VO disampaikan secara natural dalam Bahasa Indonesia (*"riset menunjukkan"*, *"pedoman internasional"*, *"makan pasif"*, *"meja makan wajib bebas layar"*) | Sumber, angka `n = 61.674`, dan istilah asli tampil rapi di grafis progresif layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang **hangat, natural, santai namun terpercaya, bebas menghakimi, dan menyatukan keluarga**, berbicara akrab di depan layar visual interaktif, bukan membacakan kutipan makalah atau aturan kaku. Arahkan perhatian penonton secara ringan ke rincian layar pada momen kunci (*"Detail studinya bisa dilihat di layar"*, *"Tahap hariannya tersusun di layar"*, *"Contoh kalimat hangatnya ada di layar"*).
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Tempo & Loudness Target:** Ritme percakapan presenter stabil **~135 WPM** (total `632 kata`), VO dinormalisasi ke **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* lembut `80 Hz`, *de-esser* ringan `6–8 kHz`.
- **Dinamika Emosi per Babak:**
  - `s01`: Akrab, merangkul rasa lelah orang tua (*"karena lelah dan niat baik, bukan karena gagal mengasuh"*).
  - `s02–s03`: Jernih, jujur, dan optimis, memberi pegangan batas WHO & fakta TV secara luwes tanpa menyudutkan, lalu menyemangati langkah 7 hari & menenangkan fase adaptasi 3–5 hari.
  - `s04–s05`: Melegakan saat melepas rasa bersalah atas tekanan dua arah lewat makan responsif hangat, lalu terstruktur-ringan pada 3 pemicu harian.
  - `s06–s07`: Diplomatis dan menyatukan keluarga, bernada penuh hormat saat berbicara tentang pasangan, kakek dan nenek, serta pengasuh.
  - `s08`: Praktis dan meringankan beban (*"Tidak perlu membereskan semuanya sekaligus"*).
  - `s09`: Jernih, tenang, dan protektif tanpa nada menakuti.
  - `s10`: Hangat dan memantik rasa ingin tahu menuju Lesson 2.3.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-2-2/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-2-2/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang sangat hangat, natural, empatik, dan santai namun terpercaya, layaknya presenter edukasi parenting yang berbicara akrab di depan layar visual interaktif bersama Bunda dan Ayah. Hindari nada kaku seperti membacakan makalah ilmiah; jaga tempo percakapan nyaman sekitar 131 sampai 135 kata per menit dengan jeda napas halus di akhir kalimat dan antar-paragraf. Eja akronim secara jernih dan baku Indonesia: WHO (we-ha-o), i-de-a-i, KIA (ka-i-a). Lafalkan istilah Inggris dengan natural dan ringan: screen time (skrin taim), finger food (FING-ger fud), small eater (smol I-ter), checklist (CEK-lis). Gunakan nada menyatukan penuh hormat saat membicarakan pasangan, kakek, nenek, dan pengasuh, serta nada tenang protektif saat membacakan tanda konsultasi dokter spesialis anak."*

### Arahan Musik Bed (BGM) & Audio Ducking
- **Karakter Musik:** *Warm Modern Acoustic-Editorial* (`92 BPM`, kunci **D Mayor**).
  - **`s01`–`s02` (Nuansa Layar Aktif):** *Felt piano* dipadu tekstur *subtle muted synth pulse* tipis yang mewakili distraksi layar.
  - **Momen Transisi "Power Off TV" (`0:58.2–0:59.0`):** *Synth pulse* berhenti seketika dengan **`0.4s` *audio breath*** bersamaan bunyi klik tombol power mati (`sfx_tv_power_off.wav`), lalu **seluruh sisa video (`s03`–`s10`) mengalir dalam akustik murni yang hangat** (*felt piano* + petikan gitar akustik lembut + *soft wooden marimba* + *warm upright bass*).
  - **`s04`–`s05`:** *Warm strings pad* halus masuk saat neraca makan responsif mengunci seimbang.
  - **`s06`–`s08`:** Gitar akustik dan marimba berdetak ringan teratur menyemangati kekompakan serumah & alat bantu praktis.
  - **`s09` (Blok Alert Crimson):** Perkusi & marimba keluar total, menyisakan *calm low pad* protektif (`-19 dB`).
  - **`s10` (Outro):** Akor D Mayor hangat masuk kembali, *swell* lembut ke **`-10 dB`** (`data-volume="0.38"`) di `4:32–4:36` lalu *fade out* alami.
- **Aturan Audio Ducking:**
  - **Saat VO aktif:** Ducking adaptif **`-16` s.d. `-18 dB`** (`data-volume="0.17"` s.d. `"0.20"` / sekitar `-31 LUFS`).
  - **Jeda antar-scene (`0.6–0.8s`):** *Swell* halus `+3 dB` agar transisi morfik terasa bernapas.

### Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun)
- `sfx_phone_chime_soft.wav`: Nada notifikasi teredam sangat halus saat ponsel menyala di `s01` (`-22 dB`).
- `sfx_signal_cut.wav`: Klik sirkuit lembut terputus (*damped soft off*, bukan bunyi listrik kasar) saat tahap "Sinyal putus" di `s02` (`-19 dB`).
- `sfx_tv_power_off.wav`: Klik tombol *power* yang bersih & memuaskan saat transisi keluar `s02 → s03` (`-16 dB`).
- `sfx_check_bell.wav`: Denting hangat lembut untuk tonggak 7 hari (`s03`), 3 aturan terkunci (`s06`), & checklist (`s08`) (`-18 dB`).
- `sfx_scale_settle.wav`: Bunyi seimbang halus saat neraca makan responsif berhenti mendatar (`s04`, `-18 dB`).
- `sfx_wood_tick.wav`: Ketukan kayu marimba halus untuk 3 pemicu harian (`s05`), 3 kartu komunikasi keluarga (`s07`), & 4 klaster matriks (`s08`) (`-19 dB`).
- `sfx_caution_pulse.wav`: Dua denyut bass lembut (bukan sirine) membuka layar Alert Crimson `s09` (`-19 dB`).
- `sfx_soft_whoosh.wav`: Sapuan udara lembut pada setiap transisi morfik (`-19 dB`).

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100% Kata-per-Kata:** Seluruh teks lisan di bawah ini (apabila tanda arahan `[...]` dan penekanan `**` dilepas) **100% identik karakter-per-karakter (632 kata, 10 paragraf)** dengan plain text siap TTS di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt).

### [s01 · 0:00–0:26] Hook Empati "Cuma Mau Membuka Mulut Kalau Ada Ponsel" & Catatan Edukasi *(63 kata)*
[hangat, akrab, sangat empatik] Pagi hari si kecil baru mau **membuka mulut** kalau ada **ponsel**, lalu siangnya bersama nenek atau pengasuh ia **disuapi keliling rumah** dan **dibujuk keras** supaya habis. [jeda 0.35s] [lembut menenangkan] Situasi seperti ini akrab di banyak rumah, Bunda dan Ayah. Hampir semua keluarga melakukannya karena **lelah dan niat baik**, bukan karena gagal mengasuh. [jeda 0.3s] [jernih] Ingat, panduan ini membantu menata suasana rumah, bukan pengganti **evaluasi langsung dokter spesialis anak**.

### [s02 · 0:26–0:59] Pengingat Makan Pasif → Batas WHO (2019), Fakta TV Menyala & Zona Bebas Layar *(72 kata)*
[memahami, lalu jernih] Seperti di **Lesson satu titik dua**, layar saat makan memicu **makan pasif** yang memutus kesadaran rasa dan kenyang. [informatif, presenter luwes] **WHO** tidak menyarankan **screen time duduk diam di bawah dua tahun**, dan membatasinya maksimal **satu jam sehari** di usia **dua sampai empat tahun**. Bahkan **riset menunjukkan**, **makan bersama keluarga pun tetap terganggu** kalau **televisi dibiarkan menyala**. **Detail studinya bisa dilihat di layar.** Karena itu, **pedoman internasional dan i-de-a-i** sepakat **meja makan wajib bebas layar**.

### [s03 · 0:59–1:31] Rencana Sapih Layar Bertahap 7 Hari & Fase Adaptasi 3–5 Hari *(77 kata)*
[cerah, praktis, menyemangati] Kita bisa **menyapih kebiasaan layar secara bertahap dalam tujuh hari**. Mulai dengan membuat **tempat parkir ponsel** di luar ruang makan bagi semua orang dewasa, lalu **matikan televisi**. **Beri tahu si kecil saat suasana hatinya ceria**, dan ganti tontonan dengan **memegang sendok sendiri**, **obrolan hangat**, serta **makan bersama**. **Tahap hariannya tersusun di layar.** [jeda 0.35s] [tenang menguatkan] Wajar bila **tiga sampai lima hari pertama** ia sempat protes atau makan lebih sedikit. Tetap tenang, lalu **akhiri sesi secara netral** tanpa menyalakan layar lagi.

### [s04 · 1:31–2:01] Tekanan Emosi Dua Arah & Makan Responsif Hangat *(67 kata)*
[lembut, membebaskan rasa bersalah] Selain layar, **suasana emosi** di meja makan juga sangat menentukan. Seperti di **Lesson satu titik dua**, **tekanan dan bujukan keras** justru bikin anak makin defensif dalam **pola dua arah** yang **bukan salah Bunda dan Ayah**. [jeda 0.3s] Jalan keluarnya adalah **makan responsif**: orang tua menyiapkan **menu dan suasana tenang**, sementara si kecil memilih **seberapa banyak yang dimakan tanpa paksaan**. Pembagian peran resminya kita bedah di **Lesson empat titik dua**.

### [s05 · 2:01–2:31] Jam Mengantuk, Makan Mandiri (9–18 Bulan) & Tipe *Small Eater* *(66 kata)*
[rapi, ringan, mudah dibayangkan] Cek juga **tiga pemicu harian lain**. Pertama, **makan mepet jam tidur** bikin tubuh lelah mengunyah, dan **jadwal acak** membuat anak bingung. [jeda 0.3s] Kedua, usia **sembilan sampai delapan belas bulan**, anak yang menepis sendok sering **ingin mandiri**. Sesuai anjuran **i-de-a-i**, beri ruang lewat **sendok bayi, finger food lunak, atau teknik dua sendok**. [jeda 0.3s] Ketiga, untuk tipe **small eater** yang aktif sehat, sajikan **porsi kecil padat energi** teratur tanpa paksaan.

### [s06 · 2:31–2:56] Dari Aturan Bertabrakan ke 3 Aturan Sederhana Serumah *(55 kata)*
[akrab memahami rumah Indonesia, lalu terstruktur] Tantangan khas rumah kita lainnya adalah **beda cara menyuapi** antara Bunda dan Ayah, kakek, nenek, dan pengasuh. Saat **aturan bertabrakan**, si kecil bingung dan makin selektif. [jeda 0.3s] Solusinya cukup menyepakati **tiga aturan sederhana serumah**: **bebas layar dan mainan saat makan**, **tanpa paksaan, ancaman, atau iming-iming**, serta **sepakat jadwal dan porsi ramah yang sama** untuk semua pengasuh.

### [s07 · 2:56–3:27] Cara Hangat Menyamakan Aturan Bersama Keluarga & Pengasuh Tanpa Konflik *(69 kata)*
[diplomatis, hangat, penuh apresiasi] Agar harmonis tanpa konflik, **hargai rasa sayang keluarga dulu** lalu ajak ngobrol santai **di luar jam makan**. Dengan **pasangan**, saling ingatkan pelan saat mulai panik. Kepada **kakek dan nenek**, ucapkan terima kasih dan ajak kompak menjaga **makan bebas layar tanpa paksaan** agar cucu makin lahap bersama Eyang. Untuk **pengasuh**, bebaskan dari **rasa takut ditegur** bila porsi tak habis, lalu **tempel jadwal di kulkas**. **Contoh kalimat hangatnya ada di layar.**

### [s08 · 3:27–3:52] Buka Matriks Interaktif 11 Pemicu Harian & Checklist 7 Hari *(58 kata)*
[meringankan beban, mengajak praktik langsung] Seluruh pemicu dari **Lesson dua titik satu dan dua titik dua** sudah kita rangkum dalam **Matriks Interaktif sebelas pemicu harian** di halaman bacaan. Tidak perlu membereskan semuanya sekaligus. [jeda 0.3s] Setelah video ini, buka matriksnya, pilih **satu sampai dua situasi yang paling mirip** dengan kondisi di rumah minggu ini, lalu centang **checklist sapih layar tujuh hari** agar perubahan terasa ringan.

### [s09 · 3:52–4:14] Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson) *(58 kata)*
[tenang, jernih, protektif tanpa menakuti] **Segera konsultasikan ke dokter spesialis anak** bila muncul salah satu dari tiga tanda berikut. Pertama, tiga aturan bebas layar sudah kompak berjalan **dua minggu**, tetapi penolakan makan belum membaik. Kedua, si kecil tampak **ketakutan hebat, panik, atau muntah** setiap melihat kursi makan. Ketiga, anak **small eater tampak lesu**, atau **kurva berat badannya mendatar maupun turun** di buku **KIA**.

### [s10 · 4:14–4:36] Penutup Hangat & Jembatan ke Lesson 2.3 *(47 kata)*
[hangat, membuka rasa ingin tahu] Meja makan sudah tenang dan keluarga kompak, tapi kenapa ya si kecil tetap terasa **belum lapar** saat waktunya makan? Kita lanjut ke **Lesson dua titik tiga** tentang **jebakan ngemil sela, batas susu harian, dan membedakan pilih-pilih makan yang wajar**. Coba kuisnya di bawah ya, **Bunda dan Ayah**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan, ≥ 3 Lapis per Scene, 0 *Left-Border Stripe*, 0 *Fade-Slide* Generik):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Teal `#0E7C64` → `s04` Navy `#1A2744` → `s05` Color-block Warm Yellow Cream `#FFF2C7` → `s06` Color-block Deep Slate `#45557A` → `s07` Off-white `#F6F7F4` → `s08` Navy `#1A2744` → `s09` Alert Crimson Deep `#B82B2B` → `s10` Navy `#1A2744`.

---

### Scene `s01` · Hook Empati "Cuma Mau Membuka Mulut Kalau Ada Ponsel" & Catatan Medis
- **Timing & Durasi + Act/Beat:** `0:00–0:26` (`26s` · frame `0–780`) · **Act 1: Empati & Mengurai Layar / Makan Pasif** · Beat 1 (Hook Empatik & Disclaimer).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Deep Navy** `#0F1A30`.
  2. Cahaya & Grid: Kerucut glow Star Yellow `#FCBF10` (`opacity 0.16`) dari kanan + aura Coral `#FF5757` (`opacity 0.12`) di kiri-bawah + dot-grid halus `rgba(232,235,242,0.06)` (`36px`).
  3. Lapisan Kedalaman: Teks hantu `"02.2"` (`Fredoka 700 tabular-nums`, `320px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Atas (`y: 90px`): pill Teal `MODUL 2 · 2.2` + pojok kanan-atas `logo-mark.svg` (`56×56px`) + judul `Fredoka 700 · 58px` putih `"Suasana Meja Makan, Screen Time & Pola Pengasuh"`.
  - Tengah (`y: 280..740`): `phone-and-rules-tension.svg` (kiri: `illo-bowl.svg` meredup `opacity 0.45`; kanan: siluet ponsel datar vertikal menyala kuning dengan gelombang geometris `illo-video.svg` motif, nol wajah/kartun; di bawah keduanya 2 chip gangguan Coral `Disuapi keliling`, `Dibujuk keras`).
  - Bawah (`y: 830..940`): strip catatan medis `#1A2744` (`rx: 20px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip Lucide `Stethoscope` (`#D5F1E8`): `"Panduan menata suasana rumah, bukan pengganti evaluasi langsung Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `phone-and-rules-tension.svg` (100% vektor objek datar, nol maskot/wajah manusia).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:02.0` Saat VO: *"baru mau membuka mulut kalau ada ponsel"* → Ponsel kanan menyala kuning; mangkuk kiri meredup.
  - `0:07.5` Saat VO: *"disuapi keliling rumah dan dibujuk keras supaya habis"* → 2 chip gangguan Coral memantul masuk bergantian (`stagger 0.3s`).
  - `0:12.5` Saat VO: *"karena lelah dan niat baik, bukan karena gagal mengasuh"* → Pill Teal lembut `#12977A` miring `-2deg` meluncur di tengah: **`Lelah & niat baik · Bukan gagal mengasuh`**.
  - `0:19.5` Saat VO: *"bukan pengganti evaluasi langsung dokter spesialis anak"* → Strip catatan medis bawah menyala tenang.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah judul atas, 4 mini-tag roadmap muncul halus (*progressive reveal* 1 baris lega) agar penonton tahu isi lesson sejak detik awal: **`WHO 2019`** · **`Sapih 7 Hari`** · **`3 Aturan Serumah`** · **`Matriks 11 Pemicu`**, sementara pada diagram ponsel-vs-mangkuk tersemat mikro-label *"Pagi: duduk manis tanpa HP"* vs *"Siang: keliling + bujukan keras"* untuk memperjelas kontras aturan bertabrakan tanpa menambah panjang VO.
- **Sitasi Mikro (`source_on_screen`):** `Catatan edukasi Lesson 2.2 · Evaluasi klinis tetap melalui Dokter Spesialis Anak (Sp.A)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** `#world` drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:25.2–0:26.0`):** bingkai persegi panjang ponsel di kanan membesar meluas (*frame-expand morph*, fill `#F6F7F4`) berubah menjadi kanvas 3 kartu batas layar **Off-white** di `s02`.
- **Cue Musik & SFX:** `0:00` BGM hybrid (`felt piano + subtle synth pulse`, `92 BPM`) masuk di `0.28` → duck ke `0.18` di `0:00.8`. `0:02.0` `sfx_phone_chime_soft.wav`; `0:07.5` & `0:09.0` `sfx_wood_tick.wav`; `0:25.2` `sfx_soft_whoosh.wav`.

---

### Scene `s02` · Pengingat Makan Pasif → Batas WHO (2019), Temuan Avery (2017) & Zona Bebas Layar
- **Timing & Durasi + Act/Beat:** `0:26–0:59` (`33s` · frame `780–1.770`) · **Act 1** · Beat 2 (Batas WHO 2019, Temuan Avery 2017 & Konsensus Zona Bebas Layar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Off-white** `#F6F7F4`.
  2. Grid Teknis: Dot-grid halus Slate `#E8EBF2` (`spacing 40px`).
  3. Lapisan Kedalaman: Teks hantu `"0 MENIT"` (`Fredoka 700 tabular-nums`, `280px`, `#1A2744`, `opacity 0.05`, kanan-bawah).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 92px`): slab pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`Batas screen time & TV saat makan bersama`** + sub-tag Slate Tint `#E8EBF2` di kanan: `Pengingat Lesson 1.2: Layar → Makan pasif`.
  - Tengah (`y: 230..590`): `who-avery-screen-board.svg`: 3 kartu besar sejajar (`520×340px`, gap `45px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*, sinkron `<Diagram>` MDX):
    1. Tint `#FFE4E0` (`SmartphoneOff`): **`WHO (2019) · < 2 tahun`** → **`0 menit`** *(screen time duduk diam tidak disarankan)*
    2. Tint `#FFF2C7` (`Clock`): **`WHO (2019) · 2–4 tahun`** → **`≤ 1 jam/hari`** *(lebih sedikit lebih baik; bukan saat jam makan)*
    3. Fill Navy `#1A2744` teks putih (`Tv`): **`Avery et al. (2017)`** → **`Makan bersama keluarga tidak menghilangkan efek buruk TV menyala`** *(13 studi, n = 61.674 · 7/8 studi sayur & buah turun)*
  - Bawah (`y: 645..880`): Pita Konsensus 3 Lembaga (`1680×210px`, kartu putih border `#12977A`, `rx: 24px`, nol *left-border stripe*) + tombol bulat **Power TV** merah-teal di kanan:
    - **WHO (2019), AAP (2016, 2024) & IDAI (2015):** **Meja makan zona bebas layar** untuk seluruh anggota keluarga *(matikan TV latar & simpan ponsel orang tua)*.
- **Visual Hero:** `who-avery-screen-board.svg` (sinkron 100% dengan `<Diagram>` MDX) + tombol Power TV yang berkedip siap dimatikan di akhir scene.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:27.5` Saat VO: *"Seperti di Lesson satu titik dua, layar saat makan memicu makan pasif"* → Sub-tag pengingat di kanan-atas menyala singkat.
  - `0:33.5` Saat VO: *"WHO tidak menyarankan screen time duduk diam di bawah dua tahun, dan membatasinya maksimal satu jam sehari di usia dua sampai empat tahun"* → Kartu 1 (`0 menit`) lalu Kartu 2 (`≤ 1 jam/hari`) memantul masuk berurutan.
  - `0:43.5` Saat VO: *"Bahkan riset menunjukkan, makan bersama keluarga pun tetap terganggu kalau televisi dibiarkan menyala. Detail studinya bisa dilihat di layar"* → Kartu 3 Navy (`Avery et al., 2017`) menyala tegas dengan sorotan kuning-coral.
  - `0:52.0` Saat VO: *"pedoman internasional dan i-de-a-i sepakat meja makan wajib bebas layar"* → Pita Konsensus di bawah naik penuh; tombol **Power** di kanan berdenyut di `0:57.5`.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO berbicara natural tanpa menyebut nama penulis studi, layar menampilkan secara presisi & progresif (*spotlight* per kartu): Kartu 1–2 **`WHO Guidelines (2019)`** (`< 2 thn: 0 mnt` · `2–4 thn: ≤ 1 jam/hari, bukan saat makan`), Kartu 3 **`Avery et al., 2017 · Systematic Review 13 Studi (n = 61.674 anak)`** dengan badge statistik mikro **`7 dari 8 studi: asupan sayur & buah turun`**, sub-tag **`Calcaterra et al. (2026): Mindless Eating`** & catatan jujur **`Dewi et al. (2025, n = 83): korelasi, bukan sebab tunggal`**, serta kutipan singkat konsensus **`AAP (2024): "Make your meals media-free"`** bersama **`IDAI (2015)`** & **`RSA UGM (2025)`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Calcaterra et al. (2026); WHO (2019); Avery et al. (2017, 13 studi, n = 61.674); Dewi et al. (2025); AAP (2016, 2024); IDAI (2015); RSA UGM (2025)` (`Poppins 400 · 22px`, `#45557A`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan (`x: +14px → -14px`). **Transisi keluar (`0:58.2–0:59.0`):** tombol **Power TV** diklik sehingga seluruh layar menyusut vertikal menjadi satu garis cahaya putih tipis lalu padam (*classic TV power-off morph*), membuka panggung tenang **Deep Teal `#0E7C64`** di `s03`.
- **Cue Musik & SFX:** `0:33.5` & `0:43.5` `sfx_wood_tick.wav`; `0:58.2` `sfx_tv_power_off.wav` + **`0.4s` *audio breath*** mematikan *synth pulse* → felt piano & gitar akustik hangat murni masuk bersih di `s03`.

---

### Scene `s03` · Rencana Sapih Layar Bertahap 7 Hari & Fase Adaptasi 3–5 Hari
- **Timing & Durasi + Act/Beat:** `0:59–1:31` (`32s` · frame `1.770–2.730`) · **Act 1** · Beat 3 (Langkah Praktis 7 Hari & Kurva Adaptasi Wajar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Deep Teal** `#0E7C64`.
  2. Pita Lintasan & Tekstur: Jalur rel melengkung lembut Teal `#12977A` (`stroke-width: 12px`) + dot-grid halus `#D5F1E8` (`opacity 0.14`).
  3. Lapisan Kedalaman: Teks hantu `"7 HARI"` (`Fredoka 700 tabular-nums`, `300px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Rencana sapih layar bertahap 7 hari`**.
  - Tengah (`y: 210..590`): `wean-7day-and-curve.svg` bagian atas, 4 kartu tonggak putih sejajar (`390×355px`, gap `36px`, `rx: 22px`, nol *left-border stripe*) sepanjang jalur lintasan:
    1. **`Hari 1–2`** (chip `#E8EBF2`, `SmartphoneOff`): **Sepakat & parkir ponsel** *(Semua orang dewasa simpan HP di luar ruang makan · TV mati)*
    2. **`Hari 3`** (chip `#FFF2C7`, `MessageCircle`): **Beri tahu saat ceria** *(Komunikasi lembut sebelum jam makan)*
    3. **`Hari 4–5`** (chip `#FFE4E0`, `Utensils`): **Keterlibatan aktif & tenang** *(Pegang sendok, obrolan rasa · akhiri sesi secara netral tanpa layar)*
    4. **`Hari 6–7`** (chip `#D5F1E8`, `Users`): **Makan bareng & rayakan** *(Menu serupa bersama orang tua · rayakan kemajuan kecil)*
  - Bawah (`y: 635..915`): Kartu putih lebar (`1668×255px`, `rx: 24px`, nol *left-border stripe*) menampilkan **Kurva Adaptasi Wajar `Hari 3–5`** di kiri (garis Star Yellow `#FCBF10` turun tipis di zona `Hari 3–5: Protes / makan lebih sedikit (wajar)`, lalu naik stabil di `Hari 6–7+`) berpasangan dengan 2 pill kunci kanan: **`Akhiri sesi secara netral`** & **`Tanpa menyalakan layar lagi`**.
- **Visual Hero:** `wean-7day-and-curve.svg` yang menyatukan rencana aksi 7 hari dengan ekspektasi realistis hari ke-3 hingga ke-5 agar Bunda dan Ayah tidak patah semangat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:03.0` Saat VO: *"tempat parkir ponsel di luar ruang makan bagi semua orang dewasa, lalu matikan televisi"* → Tonggak `Hari 1–2` menyala + tercentang.
  - `1:09.0` Saat VO: *"Beri tahu si kecil saat suasana hatinya ceria"* → Garis lintasan memanjang ke `Hari 3` + tercentang.
  - `1:12.0` Saat VO: *"ganti tontonan dengan memegang sendok sendiri, obrolan hangat, serta makan bersama. Tahap hariannya tersusun di layar"* → `Hari 4–5` & `Hari 6–7` menyala beruntun + tercentang.
  - `1:20.0` Saat VO: *"tiga sampai lima hari pertama ia sempat protes atau makan lebih sedikit"* → Kartu kurva bawah tergambar mulus dari kiri ke kanan, menyorot lembah wajar `Hari 3–5`.
  - `1:26.0` Saat VO: *"Tetap tenang, lalu akhiri sesi secara netral tanpa menyalakan layar lagi"* → 2 pill kunci di kanan-bawah memantul masuk.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO mengarahkan *"Tahap hariannya tersusun di layar"*, scrubber lintasan 7 hari menampilkan rincian konkret tiap tonggak yang tidak dideklamasi panjang di VO: **`H1`** Sepakat pasangan & pengasuh · **`H2`** Parkir HP & TV mati sebelum duduk · **`H3`** Kalimat lembut *"HP-nya istirahat dulu ya, kita makan bareng"* · **`H4–H5`** Pegang sendok, sentuh lauk, ngobrol warna/rasa · **`H6`** Makan menu serupa `≥ 1×/hari` agar anak meniru · **`H7`** Rayakan kemajuan kecil (mis. duduk 10 menit tenang), plus label di lembah kurva **`Hari 3–5`**: *"Otak sedang belajar ulang mengenali lapar & makanan nyata"*.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Penerapan Media-Free Meals AAP (2024), Responsive Feeding IDAI (2015) & Checklist Sapih Layar 7 Hari MDX 2.2` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang kiri → kanan lalu turun lembut ke kurva bawah. **Transisi keluar (`1:30.2–1:31.0`):** kartu `Hari 4–5` ("Tetap tenang") membesar meluncur penuh (*card-zoom takeover*) berubah menjadi panggung **Navy `#1A2744`** untuk `s04`.
- **Cue Musik & SFX:** BGM akustik hangat murni `0.18`. 4 denting `sfx_check_bell.wav` pada 4 tonggak; 2 ketukan `sfx_wood_tick.wav` pada pill kunci; `sfx_soft_whoosh.wav` ke `s04`.

---

### Scene `s04` · Tekanan Emosi Dua Arah & Makan Responsif Hangat
- **Timing & Durasi + Act/Beat:** `1:31–2:01` (`30s` · frame `2.730–3.630`) · **Act 2: Emosi Meja Makan, Makan Responsif & 3 Pemicu Harian** · Beat 1 (Lingkaran Dua Arah & Neraca Makan Responsif).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Grid & Aura: Blueprint grid halus Teal `#12977A` (`opacity 0.11`) + dual glow lembut (Coral `#FF5757` `opacity 0.13` kiri; Teal `#12977A` `opacity 0.18` kanan).
  3. Lapisan Kedalaman: Teks hantu `"RESPONSIF"` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Coral `#FF5757` teks putih: **`Suasana emosi & makan responsif tanpa paksaan`**.
  - Split 2 kartu sejajar (`790×680px`, gap `60px`, `y: 210..890`, `rx: 24px`, nol *left-border stripe*) memakai `bidirectional-to-responsive-scale.svg`:
    - **Kartu Kiri (`#233356`, border `#FF5757`) · Pengingat Lesson 1.2: Pola Dua Arah:**
      - Diagram lingkaran 2 panah melengkung: **`Anak menolak`** ⇄ **`Cemas & bujukan keras`** → lencana Coral **`Makin defensif`**.
      - Pill bawah Star Yellow `#FFF2C7` teks `#1A2744`: **`Pola dua arah · Bukan salah orang tua`**.
    - **Kartu Kanan (`#FFFFFF`, border `#12977A`) · Makan Responsif Hangat:**
      - Neraca keseimbangan presisi yang berayun dari miring menjadi **horizontal seimbang sempurna**:
        - Piringan Kiri (Teal `#12977A`, **Orang Tua**): **`Siapkan menu & suasana tenang`**.
        - Piringan Kanan (Navy `#1A2744`, **Si Kecil**): **`Pilih seberapa banyak tanpa paksaan`**.
      - Sub-label bawah Teal: **`Pembagian peran resminya dibedah di Lesson 4.2 →`** *(WHO 2023 · IDAI 2015)*.
- **Visual Hero:** `bidirectional-to-responsive-scale.svg`, mengubah ketegangan lingkaran cemas menjadi rasa lega tanpa membocorkan istilah teknis `sDOR` sebelum Lesson 4.2.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:35.0` Saat VO: *"Seperti di Lesson satu titik dua, tekanan dan bujukan keras justru bikin anak makin defensif"* → Panah dua arah kiri berputar menyala hangat.
  - `1:42.0` Saat VO: *"pola dua arah yang bukan salah Bunda dan Ayah"* → Pill Star Yellow `Bukan salah orang tua` terkunci tenang.
  - `1:47.0` Saat VO: *"Jalan keluarnya adalah makan responsif: orang tua menyiapkan menu dan suasana tenang, sementara si kecil memilih seberapa banyak yang dimakan tanpa paksaan"* → Kartu kanan menyala penuh; neraca berayun mengunci horizontal seimbang.
  - `1:56.0` Saat VO: *"Pembagian peran resminya kita bedah di Lesson empat titik dua"* → Sub-label rujuk silang **`Lesson 4.2`** menyala halus.
- **Detail Visual di Luar VO (Balanced Presentation):** Di Kartu Kiri tercantum chip rujukan ringkas **`Pengingat Lesson 1.2 · Galloway et al. (2006) & Wang et al. (2022)`** (tanpa mengulang angka sampel studi Lesson 1.2) plus contoh perilaku defensif (*menutup mulut / memalingkan kepala*). Di Kartu Kanan, neraca **Makan Responsif (*Responsive Feeding*)** menampilkan lencana pedoman **`WHO (2023) & IDAI (2015)`** serta anotasi mikro *"Suasana nyaman → anak lebih terbuka mencoba"* dan panah rujuk **`Pendalaman pembagian peran → Lesson 4.2`** (tanpa menyebut `sDOR`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pengingat Lesson 1.2 (Galloway 2006; Wang 2022) · WHO (2023) · IDAI (2015) · Pendalaman peran di Lesson 4.2` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Subtle zoom-in ke neraca makan responsif (`scale 1.00 → 1.025`). **Transisi keluar (`2:00.2–2:01.0`):** piringan Star Yellow neraca meluas menyapu layar (*radial yellow bloom*) menjadi Color-block **Warm Yellow Cream `#FFF2C7`** di `s05`.
- **Cue Musik & SFX:** *Warm strings pad* masuk lembut. `1:48.5` `sfx_scale_settle.wav`; `2:00.2` `sfx_soft_whoosh.wav`.

---

### Scene `s05` · Jam Mengantuk, Makan Mandiri (9–18 Bulan) & Tipe *Small Eater*
- **Timing & Durasi + Act/Beat:** `2:01–2:31` (`30s` · frame `3.630–4.530`) · **Act 2** · Beat 2 (3 Pemicu Harian Meja Makan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Warm Yellow Cream** `#FFF2C7`.
  2. Grid Geometris: Pola kotak halus Star Yellow `#FCBF10` (`opacity 0.20`, `spacing 44px`).
  3. Lapisan Kedalaman: Teks hantu `"3 PEMICU"` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`3 pemicu harian lain yang sering terlewat`**.
  - Tengah (`y: 225..885`): `three-daily-triggers-trio.svg`: 3 kartu vertikal putih sejajar (`525×635px`, gap `42px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    1. **Kartu 1 (Border `#5B6B8F`, chip `Moon` `#E8EBF2`) · `1. Jam ngantuk & jadwal acak`:**
       - Dial jam + `illo-moon.svg` (`Mepet tidur → lelah mengunyah`) + ikon jam acak → pill Slate **`Jadwal berubah-ubah bikin bingung`**.
    2. **Kartu 2 (Border `#12977A`, chip `Utensils` `#D5F1E8`) · `2. Ingin makan sendiri (9–18 bln)`:**
       - Badge Teal **`9–18 bulan · Dorongan mandiri`**.
       - Ilustrasi datar 2 sendok sejajar + potongan wortel kukus lunak: **`Sendok bayi · Finger food lunak · Teknik 2 sendok`** *(Anjuran IDAI 2015)*.
    3. **Kartu 3 (Border `#FCBF10`, chip `Scale` `#FFF2C7`) · `3. Anak tipe small eater`:**
       - `illo-bowl.svg` ukuran mungil bercahaya Star Yellow dengan 3 chip gizi (`Karbo · Protein · Lemak sehat`) + badge Teal **`Aktif & sehat`** → **`Porsi kecil padat energi · Teratur · Tanpa paksaan`**.
- **Visual Hero:** `three-daily-triggers-trio.svg`: 3 pilar visual ringan yang langsung bisa dicek di rumah hari ini.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:03.5` Saat VO: *"makan mepet jam tidur bikin tubuh lelah mengunyah, dan jadwal acak membuat anak bingung"* → Kartu 1 naik penuh; ikon bulan berdenyut & pill jadwal acak menyala.
  - `2:11.5` Saat VO: *"usia sembilan sampai delapan belas bulan ... ingin mandiri. Sesuai anjuran i-de-a-i, beri ruang lewat sendok bayi, finger food lunak, atau teknik dua sendok"* → Kartu 2 menyala; badge `9–18 bln` & ikon 2 sendok bergerak ringan.
  - `2:22.0` Saat VO: *"tipe small eater yang aktif sehat, sajikan porsi kecil padat energi teratur tanpa paksaan"* → Kartu 3 menyala; 3 chip gizi jatuh masuk ke mangkuk mungil.
- **Detail Visual di Luar VO (Balanced Presentation):** Setiap kartu menyalakan micro-detail bertahap (*spotlight* 1 per 1): Kartu 1 menyertakan sumber **`Goday et al., 2019`** + sub-chip **`Jarak makan & grazing → Lesson 2.3`**; Kartu 2 menambahkan penjelasan visual singkat **`Teknik Dua Sendok (IDAI, 2015)`** (*"1 sendok dipegang anak untuk latihan + 1 sendok dipegang orang tua bergantian santai"*); Kartu 3 menampilkan label klinis **`Limited Appetite / Small Eater (Kerzner et al., 2015)`** + penegasan *"Kapasitas porsi kecil ≠ bermasalah selama aktif & kurva KIA baik"*.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al. (2019); IDAI (2015); Kerzner et al. (2015)` (`Poppins 400 · 24px`, `#1A2744`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan mengikuti 3 kartu (`x: +16px → -16px`). **Transisi keluar (`2:30.2–2:31.0`):** ketiga kartu putih melipat geser menjadi 2 panel rumah berdampingan (*split-panel morph*) di atas Color-block **Deep Slate `#45557A`** untuk `s06`.
- **Cue Musik & SFX:** BGM akustik `0.18`. 3 ketukan `sfx_wood_tick.wav` saat tiap kartu aktif; `sfx_soft_whoosh.wav` ke `s06`.

---

### Scene `s06` · Dari Aturan Bertabrakan ke 3 Aturan Sederhana Serumah
- **Timing & Durasi + Act/Beat:** `2:31–2:56` (`25s` · frame `4.530–5.280`) · **Act 3: Kekompakan Pengasuh & Alat Bantu Praktis** · Beat 1 (Transformasi Menuju 3 Aturan Sederhana).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Deep Slate** `#45557A`.
  2. Pola Arsitektur: Garis diagonal lembut `#5B6B8F` (`opacity 0.25`) + vignette Navy `#1A2744` sangat tipis di tepi.
  3. Lapisan Kedalaman: Teks hantu `"3 ATURAN"` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Dari beda aturan serumah menuju 3 aturan sederhana`**.
  - Tengah (`y: 215..895`): `rules-clash-to-3rules.svg`, sinkron 100% dengan `<Diagram>` MDX (2 panel besar `730×655px`, panah Teal tebal di tengah, `rx: 24px`, nol *left-border stripe*):
    - **Panel Kiri (`#FDECEC`, border `#D93B3B`) · `Aturan bertabrakan`:**
      - 3 sub-kartu putih bersih: **`Bunda & Ayah (tenang)`** *(Duduk manis, bebas layar, tanpa paksaan)* · **`Ada yang memaksa`** *(Harus habis, ancaman, bujukan keras)* · **`Ada yang serba menuruti`** *(Sambil keliling/HP & jam makan acak)*.
      - Footer Coral: **`Anak bingung & makin selektif`**.
    - **Panel Kanan (`#D5F1E8`, border `#12977A`) · `3 aturan sederhana serumah`:**
      - 3 sub-kartu putih dengan lencana angka bulat Teal:
        - **`01`** **`Bebas layar & mainan saat makan`** *(TV & HP disimpan; duduk tenang bersama)*
        - **`02`** **`Tanpa paksaan, ancaman, atau iming-iming`** *(Anak menolak? Tetap tenang & akhiri netral)*
        - **`03`** **`Sepakat jadwal & porsi yang sama`** *(Jam makan & porsi ramah seragam serumah)*
      - Footer Deep Teal: **`Anak merasa aman & suasana hangat`**.
- **Visual Hero:** `rules-clash-to-3rules.svg`: perbandingan sebelum/sesudah yang sangat jelas dan langsung dapat dicontoh seluruh keluarga.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:32.5` Saat VO: *"beda cara menyuapi antara Bunda dan Ayah, kakek, nenek, dan pengasuh. Saat aturan bertabrakan, si kecil bingung dan makin selektif"* → Panel kiri `Aturan bertabrakan` & 3 sub-kartunya menyala berurutan.
  - `2:42.0` Saat VO: *"menyepakati tiga aturan sederhana serumah"* → Panah Teal tengah melesat ke kanan membuka panel `3 aturan sederhana serumah`.
  - `2:45.0`–`2:54.5` Saat VO menyebut `bebas layar dan mainan saat makan`, `tanpa paksaan, ancaman, atau iming-iming`, `sepakat jadwal dan porsi ramah yang sama` → Kartu `01`, `02`, `03` tercentang satu per satu (`stagger 0.35s`).
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah Panel Kiri tampil anotasi kerangka gaya pengasuh **`Kerzner et al. (2015)`** secara ringkas (*4 gaya: responsive vs controlling vs indulgent vs neglectful*) agar penonton memahami akar benturan pola tanpa membuat VO akademis, sementara Panel Kanan menyorot sub-teks aksi konkret di bawah tiap aturan (`TV & HP disimpan`, `Menolak → akhiri netral`, `Jam & porsi ramah seragam`, nol angka 30 menit).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al. (2015); IDAI (2015); WHO (2023)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan menuju panel Teal. **Transisi keluar (`2:55.2–2:56.0`):** panel `3 aturan sederhana serumah` meluncur ke puncak layar (*board-slide-up morph*) berubah menjadi pita header di atas kanvas terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** Gitar akustik hangat berdetak teratur; `sfx_check_bell.wav` × 3 pada 3 aturan; `sfx_soft_whoosh.wav` ke `s07`.

---

### Scene `s07` · Cara Hangat Menyamakan Aturan Bersama Keluarga & Pengasuh Tanpa Konflik
- **Timing & Durasi + Act/Beat:** `2:56–3:27` (`31s` · frame `5.280–6.210`) · **Act 3** · Beat 2 (Skrip Komunikasi Hangat untuk 3 Pihak).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Off-white** `#F6F7F4`.
  2. Grid & Glow: Dot-grid halus Slate `#E8EBF2` (`36px`) + halo lembut Teal Tint `#D5F1E8` (`opacity 0.45`) di puncak.
  3. Lapisan Kedalaman: Teks hantu `"KOMPAK"` (`Fredoka 700`, `280px`, `#1A2744`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 86..220`): Pita header Teal `#0E7C64` (`rx: 20px`) hasil morfik dari `s06`: **`Hargai rasa sayang dulu · Ajak ngobrol santai di luar jam makan`**.
  - Tengah-bawah (`y: 265..900`): `warm-caregiver-scripts.svg`: 3 kartu peran putih sejajar (`525×605px`, gap `42px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*, nol wajah manusia, menggunakan chip peran + `illo-speech.svg` & ikon Lucide `Users`, `MessageCircle`, `ClipboardCheck`):
    1. **Kartu 1 (Border `#12977A`, chip `#D5F1E8`) · `Untuk pasangan`:**
       - Label aksi: **`Obrolan santai di luar jam makan`**.
       - Poin inti: *"Sepakati 3 aturan kecil · saling ingatkan pelan kalau salah satu mulai panik"*.
    2. **Kartu 2 (Border `#FCBF10`, chip `#FFF2C7`) · `Untuk kakek & nenek`:**
       - Label aksi: **`Awali apresiasi tulus`**.
       - Poin inti: *"Terima kasih sudah telaten · ajak kompak menjaga makan bebas layar tanpa paksaan supaya makin lahap bersama Eyang"*.
    3. **Kartu 3 (Border `#5B6B8F`, chip `#E8EBF2`) · `Untuk pengasuh / ART`:**
       - Label aksi: **`Bebaskan dari rasa takut ditegur`**.
       - Poin inti: *"Tidak akan dimarahi bila porsi tak habis · cukup 3 aturan & tempel jadwal tertulis di kulkas"*.
- **Visual Hero:** `warm-caregiver-scripts.svg` + ikon papan jadwal magnet kulkas berkilau di Kartu 3 (sinkron 100% dengan `<Tabs>` MDX).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:57.5` Saat VO: *"hargai rasa sayang keluarga dulu lalu ajak ngobrol santai di luar jam makan"* → Pita header Teal di atas menyala hangat.
  - `3:03.0` Saat VO: *"Dengan pasangan, saling ingatkan pelan saat mulai panik"* → Kartu 1 memantul naik & chip obrolan menyala.
  - `3:08.5` Saat VO: *"Kepada kakek dan nenek, ucapkan terima kasih dan ajak kompak menjaga makan bebas layar tanpa paksaan"* → Kartu 2 memantul naik.
  - `3:17.5` Saat VO: *"Untuk pengasuh, bebaskan dari rasa takut ditegur bila porsi tak habis, lalu tempel jadwal di kulkas. Contoh kalimat hangatnya ada di layar"* → Kartu 3 memantul naik + ikon jadwal kulkas berkilau lembut + cuplikan skrip menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat masing-masing kartu peran disorot (*spotlight* progresif), kotak kutipan di bagian bawah kartu menampilkan cuplikan kalimat siap pakai langsung dari `<Tabs>` MDX: **`Pasangan:`** *"Yuk minggu ini kompak 3 aturan kecil... kalau aku mulai panik, tolong ingatkan pelan ya"* · **`Kakek/Nenek:`** *"Makasih banyak sudah telaten... boleh bantu 2 minggu ini pakai jadwal sama biar makin lahap bareng Eyang"* · **`Pengasuh/ART:`** *"Tidak usah takut aku tegur kalau makan adek tak habis ya... cukup 3 aturan & ikuti jadwal di kulkas"*, tetap lega dengan spasi napas lebar.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Strategi Penyelarasan Keluarga Lesson 2.2 (Kerzner et al., 2015; WHO 2023) · Cek 3 skrip lengkap di tab bacaan` (`Poppins 400 · 24px`, `#45557A`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan (`x: +14px → -14px`). **Transisi keluar (`3:26.2–3:27.0`):** ketiga kartu peran mengorbit menyatu ke pusat layar (*orbital-hub convergence*) membentuk lingkaran hub **`11 Pemicu`** di atas panggung **Navy `#1A2744`** untuk `s08`.
- **Cue Musik & SFX:** 3 ketukan `sfx_wood_tick.wav` pada 3 kartu; `sfx_soft_whoosh.wav` ke `s08`.

---

### Scene `s08` · Buka Matriks Interaktif 11 Pemicu Harian & Checklist 7 Hari
- **Timing & Durasi + Act/Beat:** `3:27–3:52` (`25s` · frame `6.210–6.960`) · **Act 3** · Beat 3 (Alat Bantu Praktis di Halaman Bacaan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Grid & Jalur Radial: Dot-grid halus `#E8EBF2` (`opacity 0.08`) + 4 garis radial putus-putus memusat di sisi kiri.
  3. Lapisan Kedalaman: Teks hantu `"11 PEMICU"` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`Alat bantu praktis di halaman bacaan 2.2`**.
  - Tengah (`y: 215..880`): `matrix-11-and-checklist-preview.svg`: komposisi 2 kolom asimetris (62% kiri / 38% kanan, `rx: 24px`, nol *left-border stripe*):
    - **Kiri (Peta 4 Klaster · Hub `11 Pemicu Harian`, sinkron `ProblemSolutionMatrix.tsx`):**
      - Hub tengah Star Yellow `#FCBF10` teks `#1A2744`: **`11 Pemicu`** (`Lesson 2.1 + 2.2`) dikelilingi 4 kartu kuadran tint bersih:
        - **`Menu & rasa`** (`#FFF2C7`): Bosan monoton · Rasa hambar
        - **`Oral & sensori`** (`#D5F1E8`): Diemut · Tumbuh gigi · Mulut kotor/nyeri · Kurang sensori
        - **`Jadwal & fisik`** (`#E8EBF2`): Kenyang/lapar/ngantuk · Tipe *small eater*
        - **`Emosi & lingkungan`** (`#FFE4E0`): Ingin mandiri · Distraksi layar · Trauma dipaksa
      - Lencana sorotan Star Yellow di bawah peta: **`Pilih 1–2 situasi paling mirip minggu ini`**.
    - **Kanan (Kartu Miniatur `<Checklist>` `#FFFFFF`, border `#12977A`, ikon `illo-journal.svg`):**
      - Judul: **`Checklist sapih layar 7 hari`**.
      - 4 baris mini tercentang animatif Teal (`H1 Sepakat · H2 Parkir HP · H3–H4 Ceria & Sendok · H5–H7 Tenang & Rayakan`) + pill **`Ringan & konsisten`**.
- **Visual Hero:** `matrix-11-and-checklist-preview.svg`, memperlihatkan langsung dua komponen interaktif di halaman bacaan agar orang tua tergerak memakainya setelah menonton.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:29.0` Saat VO: *"Lesson dua titik satu dan dua titik dua ... Matriks Interaktif sebelas pemicu harian"* → Hub `11 Pemicu` menyala; 4 kuadran klaster pop-in beruntun (`stagger 0.2s`).
  - `3:38.5` Saat VO: *"pilih satu sampai dua situasi yang paling mirip dengan kondisi di rumah minggu ini"* → Cincin kuning melingkari 2 item contoh + lencana `Pilih 1–2 situasi` menyala.
  - `3:45.0` Saat VO: *"centang checklist sapih layar tujuh hari agar perubahan terasa ringan"* → Kartu kanan terangkat; 4 kotak centang menyala Teal berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):** Di saat VO menjaga pesan tetap ringan (*"Tidak perlu membereskan semuanya sekaligus"*), peta kiri menampilkan rincian lengkap **ke-11 item dalam 4 klaster** (`Menu & Rasa [2]`, `Oral & Sensori [4]`, `Jadwal & Fisik [2]`, `Emosi & Lingkungan [3]`) dengan cincin sorotan animatif (*spotlight ring*) yang memilih 2 contoh item (mis. `Distraksi Layar` + `Bosan Monoton`), sementara kartu kanan menunjukkan status simpan otomatis (`Checklist 7 Hari · Tersimpan di Halaman Bacaan`).
- **Sitasi Mikro (`source_on_screen`):** `Alat bantu interaktif halaman bacaan Lesson 2.2 · Rangkuman terpadu Lesson 2.1 & 2.2` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Subtle pull-back melihat kedua alat bantu utuh (`scale 1.02 → 1.00`). **Transisi keluar (`3:51.2–3:52.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik penuh (*bottom-up curtain sweep*) untuk `s09`.
- **Cue Musik & SFX:** `sfx_wood_tick.wav` × 4 pada 4 klaster; `sfx_check_bell.wav` pada checklist; `sfx_caution_pulse.wav` lembut membuka `s09`.

---

### Scene `s09` · Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson)
- **Timing & Durasi + Act/Beat:** `3:52–4:14` (`22s` · frame `6.960–7.620`) · **Act 4: Keselamatan Klinis & Jembatan Lesson 2.3** · Beat 1 (3 Tanda Evaluasi Sp.A).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Alert Crimson Deep** `#B82B2B`.
  2. Pola Geometris: Garis diagonal lembut `#D93B3B` (`opacity 0.34`).
  3. Lapisan Kedalaman: Teks hantu `"CEK Sp.A"` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 95px`): header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`Kapan harus ke Dokter Spesialis Anak (Sp.A)?`**.
  - Tengah (`y: 235..845`): 3 kartu kolom vertikal putih bersih (`520×575px`, gap `45px`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    1. **Kartu 1 (`Clock`):** **`2 minggu kompak belum membaik`**: *"Suasana makan tenang, bebas layar, & 3 aturan sederhana sudah berjalan konsisten, tetapi penolakan belum membaik"*.
    2. **Kartu 2 (`AlertTriangle`):** **`Ketakutan hebat, panik atau muntah`**: *"Si kecil tampak ketakutan hebat, menangis panik, atau muntah setiap melihat kursi makan atau makanan"*.
    3. **Kartu 3 (`TrendingDown`):** **`Small eater lesu / kurva BB turun`**: *"Tampak kurang aktif/lesu atau kurva berat badan mendatar maupun menurun di buku KIA"*.
- **Visual Hero:** 3 pilar keselamatan klinis berkontras tinggi yang jernih dipindai orang tua tanpa kesan menakut-nakuti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:56.0` Saat VO: *"Pertama, tiga aturan bebas layar sudah kompak berjalan dua minggu, tetapi penolakan makan belum membaik"* → Kartu 1 pop-in; **`2 minggu`** membesar tipis (`tabular-nums`).
  - `4:02.5` Saat VO: *"Kedua, si kecil tampak ketakutan hebat, panik, atau muntah setiap melihat kursi makan"* → Kartu 2 pop-in.
  - `4:07.5` Saat VO: *"Ketiga, anak small eater tampak lesu, atau kurva berat badannya mendatar maupun turun di buku KIA"* → Kartu 3 pop-in; ikon grafik turun di buku KIA menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tiap judul pilar muncul rincian kriteria klinis penuh dari `<Callout type="doctor">` MDX (`Kartu 1: suasana tenang + bebas layar + 3 aturan konsisten ≥ 2 minggu`, `Kartu 2: menangis panik atau muntah antisipatif tiap melihat kursi makan atau makanan`, `Kartu 3: tampak kurang aktif/lesu atau kurva BB Buku KIA mendatar/turun · Kerzner et al., 2015`) sehingga Bunda dan Ayah dapat memindai checklist evaluasi secara tuntas dan tenang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kriteria Evaluasi Klinis Lesson 2.2 · Kerzner et al. (2015) & Evaluasi Langsung Dokter Spesialis Anak (Sp.A)` (`Poppins 400 · 24px`, `#FDECEC`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Kamera tenang terkendali (`scale 1.00 → 1.015`). **Transisi keluar (`4:13.2–4:14.0`):** ketiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** Perkusi & marimba off; *calm low pad* protektif (`-19 dB`); 3 ketukan teredam saat 3 kartu muncul; akor D Mayor resolusi saat 3D flip ke `s10`.

---

### Scene `s10` · Penutup Hangat & Jembatan ke Lesson 2.3
- **Timing & Durasi + Act/Beat:** `4:14–4:36` (`22s` · frame `7.620–8.280`) · **Act 4** · Beat 2 (Penutup Hangat & Preview Lesson 2.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"2.3 →"` (`Fredoka 700 tabular-nums`, `300px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Atas-tengah (`y: 165..365`): 3 centang kecil Teal menyala di atas headline `Fredoka 700 · 66px` putih: **`Meja makan bebas layar,`** / slab pill miring `-2deg` Teal `#12977A`: **`Aturan serumah kompak.`**
  - Bawah-tengah (`y: 465..820`): 2 kartu aksi sejajar (`770×310px`, gap `50px`, `rx: 24px`, nol *left-border stripe*):
    - **Kiri (Fill `#0E7C64`):** Chip `ClipboardCheck`: **`Lanjut di halaman ini`** · *"Centang Checklist 7 Hari, buka Matriks 11 Pemicu, & kerjakan Kuis 2.2 di bawah"*.
    - **Kanan (Fill `#0F1A30`, border keliling `2px` `#12977A`):** Chip `ArrowRight` Star Yellow: **`Berikutnya · Lesson 2.3 →`** · **`Sinyal Lapar, Batas Susu & Pilih-Pilih Makan`** *(Jebakan ngemil sela, batas susu harian, & membedakan pilih-pilih wajar)*.
- **Visual Hero:** 2 kartu aksi sejajar dengan animasi gelombang sinyal lapar–kenyang tipis di kartu preview Lesson 2.3.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:16.0` Saat VO: *"Meja makan sudah tenang dan keluarga kompak"* → 3 centang & headline utama memantul masuk.
  - `4:22.0` Saat VO: *"Lesson dua titik tiga tentang jebakan ngemil sela, batas susu harian, dan membedakan pilih-pilih makan yang wajar"* → Kartu kanan preview Lesson 2.3 menyala tegas dengan gelombang Teal halus.
  - `4:30.5` Saat VO: *"Coba kuisnya di bawah ya, Bunda dan Ayah"* → Kartu kiri CTA berdenyut lembut; hold bersih `2.5s` hingga akhir musik.
- **Detail Visual di Luar VO (Balanced Presentation):** 3 centang Teal di atas headline menampilkan label rekap padat (`Bebas layar WHO 2019` · `Sapih 7 hari` · `3 aturan kompak`), Kartu Kiri merinci seluruh komponen interaktif halaman 2.2 (`Checklist 7 Hari · Matriks 11 Pemicu · Studi Kasus Keluarga · Kuis 2.2`), dan Kartu Kanan menyertakan 3 tag pratinjau Lesson 2.3 (`Grazing · Batas Susu IDAI/ESPGHAN/AAP · Picky vs Problem Feeder`).
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup & jembatan ke Lesson 2.3).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale 1.02 → 1.00` dengan *ambient glow breathing* hingga `4:36`.
- **Cue Musik & SFX:** `sfx_check_bell.wav` di `4:30.5`; BGM akustik hangat *swell* ke `0.38` di `4:32.5–4:34.5` lalu *fade out* bersih di `4:36.0`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-2`)

> **Prinsip Penyajian Presentasi Natural × Visual Detail Seimbang:** Rincian statistik studi (`Avery et al., 2017 · 13 studi, n = 61.674`, `Dewi et al., 2025 · n = 83`, 4 gaya Kerzner 2015) tersaji rapi secara progresif di grafis layar dan blok akordeon ilmiah MDX (`id="dasar-ilmiah-2-2"`), studi tekanan makan (`Galloway 2006`, `Wang 2022`) cukup dirujuk singkat ke Lesson 1.2 tanpa pengulangan angka, dan **VO mengalir santai sebagai pemandu cerita pada batas WHO 2019, fakta TV saat makan bersama, Sapih Layar 7 Hari, serta 3 Aturan Sederhana Serumah**.

| Klaim / Angka di Video (`sXX`) | Cocok dengan MDX (`02-02`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Pengingat Lesson 1.2: layar saat makan memicu **makan pasif (*mindless eating*)** yang memutus kesadaran rasa & kenyang (`s02`) | Ya (100% cocok) | `calcaterra-2026-mindless-eating` (`PMC13406753`, `edukasi_klinis`) | Ringkas 1 kalimat agar tidak mengulang panjang Lesson 1.2 |
| **WHO (2019):** tidak menyarankan layar duduk diam (`0 menit`) untuk `< 2 tahun`, dan maks. **`1 jam/hari`** untuk usia `2–4 tahun`; **Avery et al. (2017 · 13 studi, `n = 61.674`):** **makan bersama keluarga tidak menghilangkan dampak buruk TV yang tetap menyala**; **AAP & IDAI:** meja makan zona bebas layar (`s02`) | Ya (100% cocok) | `who-2019-screen-time-under5` (`pedoman`), `avery-2017-tv-meals-sr` (`PMC6866147`, `systematic_review`, 13 studi), `aap-2016-media-young-minds` (`pedoman`), `aap-healthychildren-media-free-meals`, `idai-2015-gtm`, `rsa-ugm-2025-gtm`, `dewi-2025-screentime-gtm` | Materi baru utama `s02`; VO mengalir natural tanpa membaca kutipan makalah, sementara detail lengkap tampil di papan 3 kartu layar; tetap jujur layar bukan satu-satunya sebab |
| **Rencana Sapih Layar Bertahap 7 Hari** + fase adaptasi wajar **`3–5 hari pertama`** (protes/makan lebih sedikit, akhiri sesi secara netral tanpa menyalakan layar lagi) (`s03`) | Ya (100% cocok) | `aap-healthychildren-media-free-meals`, `idai-2015-gtm`, `<Checklist id="sapih-layar-7-hari">` & `<Accordion id="adaptasi-3-5-hari">` | Nol premature spoiler `"30 menit"` maupun *grazing* |
| Tekanan/bujukan keras bersifat **dua arah & bukan salah orang tua** (rujuk Lesson 1.2); solusi lewat **makan responsif** hangat (orang tua siapkan menu & suasana tenang, anak memilih seberapa banyak tanpa paksaan; pembagian peran resminya di **Lesson 4.2**) (`s04`) | Ya (100% cocok) | `galloway-2006-pressure` (`rct`), `wang-2022-bidirectional-feeding-srma` (`systematic_review`), `who-2023-cf` (`pedoman`), `idai-2015-gtm` | Tunda istilah teknis `sDOR` ke Lesson 4.2 agar 0 premature spoiler |
| Makan mepet jam tidur membuat tubuh lelah mengunyah; jadwal acak membuat anak bingung (`s05`) | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Pembahasan penuh *grazing* disimpan untuk Rumah Utamanya di Lesson 2.3 |
| Usia **`9–18 bulan`** anak menepis sendok sering karena **ingin makan sendiri**; **IDAI (2015)** menganjurkan sendok bayi, *finger food* lunak, atau teknik dua sendok (`s05`) | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`) | Selaras dengan Q4 kuis MDX 2.2 |
| Anak tipe ***small eater*** (porsi kecil tetapi aktif sehat) → sajikan porsi kecil padat energi dalam jadwal teratur tanpa memaksa habis mangkuk besar (`s05`) | Ya (100% cocok) | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Tetap pantau kurva BB buku KIA (`s09`) |
| Beda cara menyuapi antar-pengasuh membuat anak bingung → hargai kasih sayang keluarga dulu lalu sepakati **3 aturan sederhana serumah** (`bebas layar & mainan saat makan`, `tanpa paksaan/ancaman/iming-iming`, `sepakat jadwal & porsi yang sama`) + 3 skrip hangat (Pasangan, Kakek/Nenek, Pengasuh/ART) (`s06–s07`) | Ya (100% cocok) | `kerzner-2015-feeding-difficulties`, `idai-2015-gtm`, `who-2023-cf` + `<Diagram>` & `<Tabs>` MDX 2.2 | Menjaga keharmonisan keluarga besar Indonesia tanpa membocorkan aturan 30 menit / *grazing* |
| **Matriks Interaktif 11 Pemicu Harian** (rangkuman Lesson `2.1` & `2.2` dalam 4 klaster) → cukup pilih **`1–2 situasi`** paling mirip minggu ini + **Checklist Sapih Layar 7 Hari** (`s08`) | Ya (100% cocok) | `<ProblemSolutionMatrix />` & `<Checklist id="sapih-layar-7-hari">` MDX 2.2 | Sinkron persis dengan 4 kategori & 11 baris `ProblemSolutionMatrix.tsx` |
| **3 Kriteria ke Dokter Spesialis Anak (Sp.A):** 3 aturan kompak **`2 minggu`** belum membaik; ketakutan hebat/panik/muntah tiap melihat kursi makan/makanan; atau *small eater* tampak lesu/kurva BB mendatar atau menurun di buku KIA (`s09`) | Ya (100% cocok) | `<Callout type="doctor">` MDX 2.2 & `kerzner-2015-feeding-difficulties` | Tegas, jernih, protektif tanpa menakuti |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-2`)
1. **Dilarang** menyalahkan, menyudutkan, atau meremehkan orang tua, pasangan, kakek/nenek, maupun pengasuh/ART karena pernah memakai layar, membujuk keras, atau menyuapi keliling. Selalu awali dengan empati dan apresiasi rasa sayang.
2. **Dilarang** mengklaim layar/gawai adalah satu-satunya penyebab GTM, membacakan kutipan makalah secara kaku di VO, atau mengulang detail studi `n=27` (Galloway 2006) & `14 kohort n=15.348` (Wang 2022) yang sudah diulas di Lesson 1.2.
3. **Dilarang** membocorkan prematur istilah **`sDOR`** (milik Lesson 4.2), angka **`maksimal 30 menit`** (milik Lesson 4.1), maupun pembahasan panjang ***grazing* / biskuit sebelum makan** (milik Lesson 2.3).
4. **Dilarang** melabeli anak *small eater* yang aktif-sehat sebagai anak "bermasalah" atau menyarankan paksaan menghabiskan mangkuk besar.
5. **Dilarang** memakai sapaan informal yang menyingkat kata "Bunda" (wajib utuh **"Bunda dan Ayah"** di VO dan **"Bunda & Ayah"** di layar), label kiasan penyidik/penyelidik, klaim peninjauan pihak ketiga yang tidak terverifikasi, maupun merek komersial (merek biskuit, susu, gawai, atau saluran tontonan).
6. **Dilarang** menampilkan **maskot**, **wajah atau karakter manusia**, **emoji**, ***left-border stripe*** pada kartu, atau transisi ***fade-slide*** generik di seluruh scene dan thumbnail.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, pancaran tipis Star Yellow `#FCBF10` di sisi tengah-kanan yang terpotong ikon tombol *Power-Off* Teal, serta teks hantu `"3 ATURAN"` (`Fredoka 700`, `opacity 0.06`).
- **Zona Kiri (`x: 110..1020`):**
  - Pill atas miring `-2deg` Teal `#12977A` teks putih (`Poppins 600 · 28px`): **`MODUL 2 · 2.2`**
  - Judul utama besar 3 baris (`Fredoka 700 · 88px`, sentence-case, terbaca tajam hingga ukuran `320×180`):
    - Baris 1: **`Meja makan`** (`#FFFFFF`)
    - Baris 2: **`bebas layar`** (`#FCBF10`)
    - Baris 3: **`& kompak serumah`** (`#D5F1E8`)
  - Sub-pill bawah (`#FFF2C7` fill, `#1A2744` teks, `Poppins 600 · 26px`): **`WHO 2019 · Sapih 7 hari · 3 aturan · 11 pemicu`**
- **Zona Kanan (`x: 1060..1810`):** Komposisi flat-vector bersih: ponsel berikon `Power-Off` Teal di atas + mangkuk `illo-bowl.svg` bercahaya hangat di tengah + papan mini **`3 aturan`** bercentang Teal & cincin **`11 pemicu`** di bawahnya.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol maskot, nol wajah/karakter manusia, nol emoji, nol merek komersial, nol *left-border stripe*.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-02-suasana-screen-time-pengasuh.mdx`
*(Saran penempatan setelah video dirender; jangan mengubah file MDX pada tahap pembaruan brief produksi ini)*

| Bagian / Heading MDX Baru (`02-02-suasana-screen-time-pengasuh.mdx`) | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Batas Screen Time, TV saat Makan Bersama & Sapih Layar 7 Hari` | `<Timestamp t="0:26" label="Batas screen time WHO 2019 & fakta TV menyala saat makan bersama" />` | `s02`: Batas WHO 2019, temuan Avery 2017 (`13 studi, n = 61.674`) & zona bebas layar |
| Tepat di atas `<Checklist id="sapih-layar-7-hari">` | `<Timestamp t="0:59" label="Rencana sapih layar 7 hari & adaptasi 3–5 hari pertama" />` | `s03`: 4 tonggak 7 hari + kurva wajar 3–5 hari |
| `## 2. Suasana Emosi, Jam Ngantuk, Kemandirian & *Small Eater*` | `<Timestamp t="1:31" label="Tekanan emosi dua arah, makan responsif & 3 pemicu harian" />` | `s04`–`s05`: Pola dua arah, makan responsif, ngantuk, mandiri `9–18 bln`, *small eater* |
| `## 3. Menyamakan 3 Aturan Sederhana Serumah` | `<Timestamp t="2:31" label="Dari aturan bertabrakan menuju 3 aturan sederhana serumah" />` | `s06`: Perbandingan aturan bertabrakan vs 3 aturan kunci |
| Tepat di atas `<Tabs>` (Pasangan, Kakek & Nenek, Pengasuh / ART) | `<Timestamp t="2:56" label="Cara hangat ngobrol dengan pasangan, kakek/nenek & pengasuh" />` | `s07`: 3 pendekatan komunikasi tanpa konflik & contoh kalimat |
| `## 4. Alat Bantu Praktis: Matriks Interaktif 11 Pemicu Harian` | `<Timestamp t="3:27" label="Cara pakai Matriks 11 Pemicu & Checklist 7 Hari" />` | `s08`: Peta 4 klaster, pilih 1–2 pemicu dominan, & checklist |
| Tepat di atas `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:52" label="3 tanda wajib evaluasi ke Dokter Spesialis Anak" />` | `s09`: Layar Alert Crimson 3 kriteria rujukan Sp.A |
