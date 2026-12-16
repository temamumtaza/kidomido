# Production Brief — Lesson 2.2: Suasana Meja Makan, Screen Time & Pola Pengasuh (`l-2-2`)

> **Paket Produksi Siap Eksekusi (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines` · Palette v1.1 "Teal Kalem")**  
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.2** Kursus Anti-GTM KidoMido versi ringkas & hangat (menggabungkan *Screen Time* dan Suasana Meja Makan/Pengasuh). Seluruh narasi, alat bantu interaktif, skrip komunikasi keluarga, dan sitasi layar telah disinkronkan 100% dengan [02-02-suasana-screen-time-pengasuh.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM KidoMido — **DILARANG** mendaur ulang aset atau komposisi `KidoMido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-2-2` · Modul 2 — Lesson `2.2` (`videos/l-2-2/`: HTML `/videos/l-2-2/index.html`, MP4 `/videos/l-2-2.mp4`, Poster `/videos/l-2-2.jpg`, Captions `/videos/l-2-2.vtt`) |
| **Judul & Subjudul** | **Suasana Meja Makan, Screen Time & Pola Pengasuh** — *Mengapa layar memicu makan pasif, dampak tekanan emosi, menyamakan aturan serumah, & Matriks 11 Pemicu* |
| **Sumber MDX & Evidence** | [02-02-suasana-screen-time-pengasuh.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx) · 14 sumber terverifikasi (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `who-2019-screen-time-under5`, `aap-2016-media-young-minds`, `aap-healthychildren-media-free-meals`, `calcaterra-2026-mindless-eating`, `avery-2017-tv-meals-sr`, `dewi-2025-screentime-gtm`, `who-2023-cf`, `galloway-2006-pressure`, `wang-2022-bidirectional-feeding-srma`, `satter-sdor`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus`) |
| **Target Durasi & Frame** | **4:30** (`270 detik` · `8.100 frame` pada `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **587 kata** (plain text eksak di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt)) · Ritme hangat & komunikatif **~130,4 WPM** (rentang ideal `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`) dalam 4 Act |
| **Arc Emosi** | **Empati Lelah Tanpa Menyalahkan** (`s01`) → **Paham Mekanisme Makan Pasif & Zona Bebas Layar** (`s02`) → **Optimis Sapih Layar Bertahap 7 Hari + Tenang di Fase 3–5 Hari** (`s03`) → **Lega Melepas Tekanan Emosi Lewat sDOR & Peka 3 Pemicu Harian** (`s04–s05`) → **Harmonis Menyatukan 3 Aturan Sederhana Serumah Tanpa Konflik** (`s06–s07`) → **Praktis Memilih 1–2 Pemicu di Matriks & Checklist** (`s08`) → **Sigap Kriteria ke Dokter & Penasaran ke Lesson 2.3** (`s09–s10`) |
| **Tipografi** | **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence-case*, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka, & slab pill · **Poppins** (`400–600`) untuk rincian kartu, skrip hangat, & sitasi mikro (`24–26px`, rasio kontras ≥ 4.5:1) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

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

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia (termasuk saat menggambarkan pasangan, kakek/nenek, pengasuh/ART, atau anak — gunakan chip peran, ikon obrolan, dan siluet objek meja makan geometris!), TANPA emoji, TANPA merek komersial, dan TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Seluruh kartu wajib menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, serta ikon Lucide (`stroke-width: 2px`) di dalam chip tint-100 (`56×56px`).

1. **Aset Brand Eksisting (`/public/brand/`):**
   - `logo-mark.svg` — Wordmark KidoMido sudut kanan-atas di `s01`, `s10`, dan thumbnail poster (`56×56px`, `opacity 0.92`).
   - `illo-bowl.svg` — Mangkuk makan yang meredup di samping ponsel (`s01`) serta mangkuk porsi kecil padat energi *small eater* (`s05`).
   - `illo-video.svg` — Motif layar video pembuka (`s01`) dan tahap awal makan pasif (`s02`).
   - `illo-moon.svg` — Ikon jam kantuk/tidur pada kartu jadwal makan (`s05`).
   - `illo-speech.svg` — Ikon dialog hangat keluarga (`s07`).
   - `illo-journal.svg` — Ikon daftar centang / checklist sapih layar 7 hari (`s08`).
2. **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
   - `phone-and-rules-tension.svg` — Komposisi datar ponsel menyala kuning di kanan memancarkan cahaya ke arah mangkuk meredup di kiri + 2 kartu sinyal aturan bertabrakan di bawah (`s01`).
   - `mindless-eating-flow.svg` — Diagram horizontal 4 tahap sinkron dengan MDX (`1. Layar Menyala` → `2. Fokus Terserap` → `3. Sinyal Putus` → `4. Makan Pasif`) dilengkapi ikon tombol **Power** TV di ujung kanan (`s02`).
   - `wean-7day-and-curve.svg` — Pita lintasan 7 hari bertonggak 4 fase (`Hari 1–2`, `Hari 3`, `Hari 4–5`, `Hari 6–7`) + grafik mini kurva adaptasi wajar `Hari 3–5` (turun tipis lalu naik stabil) (`s03`).
   - `bidirectional-to-sdor-scale.svg` — Kiri: lingkaran panah dua arah empatik (`Anak Menolak ⇄ Cemas & Tekanan → Makin Menutup Mulut`); kanan: neraca keseimbangan **sDOR** yang berayun mantap ke posisi horizontal (`Bunda/Ayah: Apa · Kapan · Di Mana` vs `Si Kecil: Mau Makan · Seberapa Banyak`) (`s04`).
   - `three-daily-triggers-trio.svg` — 3 objek vektor bersih berdampingan: dial jam + bulan (mepet tidur & ngemil sela), teknik 2 sendok + potongan wortel lunak (*finger food* `9–18 bln`), dan mangkuk mungil bercahaya 3 gizi (`Karbo · Protein · Lemak` *small eater*) (`s05`).
   - `rules-clash-to-3rules.svg` — Komparasi kiri-kanan sinkron MDX: blok Coral `Aturan Bertabrakan` (Tenang vs Memaksa vs Serba Menuruti) → panah Teal → blok Teal `3 Aturan Sederhana Serumah` (`1. Duduk Tenang Bebas Layar`, `2. Tanpa Paksaan · Maks. 30 Menit`, `3. Air Putih Saja di Sela Jadwal`) (`s06`).
   - `warm-caregiver-scripts.svg` — Papan magnet kulkas mini di puncak terhubung ke 3 kartu komunikasi hangat tanpa wajah (`Untuk Pasangan`, `Untuk Kakek & Nenek`, `Untuk Pengasuh / ART`) dengan chip strategi masing-masing (`s07`).
   - `matrix-11-and-checklist-preview.svg` — Kiri: Peta 4 Klaster berhub **`11 Pemicu Harian`** (`Menu & Rasa`, `Oral & Sensori`, `Jadwal & Fisik`, `Emosi & Lingkungan`) dengan cincin sorotan kuning `Pilih 1–2 Situasi`; kanan: kartu miniatur checklist `Sapih Layar 7 Hari` tercentang rapi (`s08`).
3. **Ikon UI Standar — Lucide Icons (`stroke-width: 2px`, dalam chip tint-100):** `Smartphone`, `SmartphoneOff`, `Tv`, `Power`, `Zap`, `Clock`, `Moon`, `Utensils`, `Scale`, `RefreshCw`, `Users`, `MessageCircle`, `ClipboardCheck`, `SlidersHorizontal`, `AlertTriangle`, `TrendingDown`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO / Layar | Cara Pelafalan Natural (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| **GTM** | *"ge-te-em"* | Lembut, jeda mikro natural |
| **WHO** | *"we-ha-o"* | Ejaan baku Indonesia |
| **AAP** | *"a-a-pe"* | Ejaan baku Indonesia |
| **IDAI** | *"i-de-a-i"* | Wajib ejaan per huruf Indonesia |
| **sDOR** | *"es-de-o-er"* | Jelas, santai, didahului *"prinsip pembagian peran"* |
| **KIA** | *"ka-i-a"* | Buku KIA — jelas dan akrab |
| **mindless eating** | *"maind-les I-ting"* | Langsung berpasangan dengan *"makan pasif"* |
| **finger food** | *"FING-ger fud"* | Ringan dan natural |
| **small eater** | *"smol I-ter"* | Ramah, tanpa stigma |
| **checklist** | *"CEK-lis"* | Akrab di telinga orang tua Indonesia |
| **screen time / grazing / media-free meals** *(on-screen)* | Di VO disampaikan dalam Bahasa Indonesia sehari-hari (*"layar"*, *"ngemil sela"*, *"meja makan bebas layar"*) | Istilah asli tampil bersih di grafis & sitasi layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Pendamping parenting yang **hangat, empatik, ringan dicerna, bebas menghakimi, dan menyatukan keluarga** — terasa seperti obrolan menenangkan di ruang keluarga, bukan kuliah akademis yang berat.
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Tempo & Loudness Target:** Ritme percakapan stabil **~130 WPM** (total `587 kata` dalam `4:30`), VO dinormalisasi ke **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* lembut `80 Hz`, *de-esser* ringan `6–8 kHz`.
- **Dinamika Emosi per Babak:**
  - `s01`: Akrab, merangkul rasa lelah orang tua (*"karena lelah dan niat baik, bukan gagal mengasuh"*).
  - `s02–s03`: Jernih, jujur, dan optimis — memberi rasa paham langsung tentang *mindless eating* tanpa menyudutkan, lalu menyemangati langkah 7 hari & menenangkan fase adaptasi 3–5 hari.
  - `s04–s05`: Melegakan saat melepas rasa bersalah atas tekanan dua arah, lalu terstruktur-ringan pada sDOR dan 3 pemicu harian.
  - `s06–s07`: Diplomatis dan menyatukan keluarga — nada penuh hormat saat berbicara tentang pasangan, kakek dan nenek, serta pengasuh.
  - `s08`: Praktis dan meringankan beban (*"tak perlu membereskan semuanya sekaligus"*).
  - `s09`: Jernih, tenang, dan protektif tanpa nada menakuti.
  - `s10`: Hangat dan memantik rasa ingin tahu menuju Lesson 2.3.

### Perintah CLI Generate VO (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-2/vo-script.txt \
  --out videos/l-2-2/assets/vo.wav \
  --voice Zephyr \
  --instructions "Bacakan dalam Bahasa Indonesia yang sangat hangat, empatik, praktis, dan bebas menyalahkan orang tua (Bunda dan Ayah). Hindari nada kaku atau terlalu akademis; jaga tempo percakapan nyaman sekitar 130 kata per menit dengan jeda napas halus di akhir kalimat dan antar-paragraf. Eja akronim secara jernih dan baku Indonesia: GTM (ge-te-em), WHO (we-ha-o), AAP (a-a-pe), IDAI (i-de-a-i), sDOR (es-de-o-er), KIA (ka-i-a). Lafalkan istilah Inggris dengan natural dan ringan: mindless eating (maind-les I-ting), finger food (FING-ger fud), small eater (smol I-ter), checklist (CEK-lis). Gunakan nada menyatukan penuh hormat saat membicarakan pasangan, kakek, nenek, dan pengasuh, serta nada tenang protektif saat membacakan tanda konsultasi dokter spesialis anak."
```

### Arahan Musik Bed (BGM) & Audio Ducking
- **Karakter Musik:** *Warm Modern Acoustic-Editorial* (`92 BPM`, kunci **D Mayor**).
  - **`s01`–`s02` (Nuansa Layar Aktif):** *Felt piano* dipadu tekstur *subtle muted synth pulse* tipis yang mewakili distraksi layar.
  - **Momen Transisi "Power Off TV" (`0:54.2–0:55.0`):** *Synth pulse* berhenti seketika dengan **`0.4s` *audio breath*** bersamaan bunyi klik tombol power mati (`sfx_tv_power_off.wav`), lalu **seluruh sisa video (`s03`–`s10`) mengalir dalam akustik murni yang hangat** (*felt piano* + petikan gitar akustik lembut + *soft wooden marimba* + *warm upright bass*).
  - **`s04`–`s05`:** *Warm strings pad* halus masuk saat neraca sDOR mengunci seimbang.
  - **`s06`–`s08`:** Gitar akustik dan marimba berdetak ringan teratur menyemangati kekompakan serumah & alat bantu praktis.
  - **`s09` (Blok Alert Crimson):** Perkusi & marimba keluar total, menyisakan *calm low pad* protektif (`-19 dB`).
  - **`s10` (Outro):** Akor D Mayor hangat masuk kembali, *swell* lembut ke **`-10 dB`** (`data-volume="0.38"`) di `4:26–4:30` lalu *fade out* alami.
- **Aturan Audio Ducking:**
  - **Saat VO aktif:** Ducking adaptif **`-16` s.d. `-18 dB`** (`data-volume="0.17"` s.d. `"0.20"` / sekitar `-31 LUFS`).
  - **Jeda antar-scene (`0.6–0.8s`):** *Swell* halus `+3 dB` agar transisi morfik terasa bernapas.

### Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun)
- `sfx_phone_chime_soft.wav` — Nada notifikasi teredam sangat halus saat ponsel menyala di `s01` (`-22 dB`).
- `sfx_signal_cut.wav` — Klik sirkuit lembut terputus (*damped soft off*, bukan bunyi listrik kasar) saat tahap "Sinyal Putus" di `s02` (`-19 dB`).
- `sfx_tv_power_off.wav` — Klik tombol *power* yang bersih & memuaskan saat transisi keluar `s02 → s03` (`-16 dB`).
- `sfx_check_bell.wav` — Denting hangat lembut untuk tonggak 7 hari (`s03`), 3 aturan terkunci (`s06`), & checklist (`s08`) (`-18 dB`).
- `sfx_scale_settle.wav` — Bunyi seimbang halus saat neraca sDOR berhenti mendatar (`s04`, `-18 dB`).
- `sfx_wood_tick.wav` — Ketukan kayu marimba halus untuk 3 pemicu harian (`s05`), 3 kartu komunikasi keluarga (`s07`), & 4 klaster matriks (`s08`) (`-19 dB`).
- `sfx_caution_pulse.wav` — Dua denyut bass lembut (bukan sirine) membuka layar Alert Crimson `s09` (`-19 dB`).
- `sfx_soft_whoosh.wav` — Sapuan udara lembut pada setiap transisi morfik (`-19 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100% Kata-per-Kata:** Seluruh teks lisan di bawah ini (apabila tanda arahan `[...]` dan penekanan `**` dilepas) **100% identik karakter-per-karakter (587 kata, 10 paragraf)** dengan plain text siap TTS di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt).

### [s01 · 0:00–0:26] Hook Empati "Cuma Mau Mangap Kalau Ada Ponsel" & Catatan Medis *(56 kata)*
[hangat, akrab, sangat empatik] Bunda dan Ayah, pernahkah si kecil baru mau **mangap** kalau ada **ponsel**, lalu siangnya bersama nenek atau pengasuh ia malah **disuapi sambil keliling** dan diberi **biskuit**? [jeda 0.35s] [lembut menenangkan] **Tarik napas dulu ya.** Hampir semua keluarga melakukannya karena **lelah dan niat baik**, bukan gagal mengasuh. [jeda 0.3s] [jernih] Ingat, panduan ini membantu menata suasana rumah, bukan pengganti **evaluasi langsung dokter spesialis anak**.

### [s02 · 0:26–0:55] Mengapa Layar Memicu Makan Pasif (*Mindless Eating*) & Zona Bebas Layar *(63 kata)*
[memahami, lalu jernih menjelaskan mekanisme] Wajar muncul pikiran, kalau pakai video kan mangkuknya habis. Masalahnya, saat **ponsel atau televisi menyala**, **fokus otak tersedot** ke gambar cepat sehingga terjadi **makan pasif** atau **mindless eating**. Si kecil tak sadar **aroma, tekstur, kunyah, maupun sinyal kenyangnya**. [jeda 0.3s] [jujur, berimbang] Jujur saja, layar adalah **pemicu besar GTM** meski **bukan satu-satunya sebab**. Maka **WHO, AAP, dan IDAI** sepakat **meja makan wajib bebas layar** bagi seluruh keluarga.

### [s03 · 0:55–1:28] Rencana Sapih Layar Bertahap 7 Hari & Fase Adaptasi 3–5 Hari *(72 kata)*
[cerah, praktis, menyemangati] Kabar baiknya, layar bisa **disapih bertahap dalam tujuh hari tanpa drama**. Buat **tempat parkir ponsel** bagi semua orang dewasa di luar ruang makan dan **matikan televisi**. **Beri tahu si kecil saat sedang ceria**, ganti tontonan dengan **memegang sendok sendiri dan obrolan hangat**, lalu **makan bersama**. [jeda 0.35s] [tenang menguatkan] Wajar bila **tiga sampai lima hari pertama** ia sempat protes atau makan lebih sedikit. Tetap tenang, akhiri maksimal **tiga puluh menit**, tanpa langsung diganti **susu atau biskuit**.

### [s04 · 1:28–1:59] Tekanan Emosi Dua Arah & Prinsip Pembagian Peran sDOR *(67 kata)*
[lembut, membebaskan rasa bersalah] Selain layar, **suasana emosi** di meja makan sangat menentukan. Saat anak menolak, wajar kita cemas lalu membujuk keras atau memaksa. Padahal **tekanan** justru membuat si kecil makin defensif dan **menutup mulut**. [jeda 0.3s] Ingat, hubungan ini **dua arah** dan **bukan salah Bunda dan Ayah**. Cara keluarnya adalah **prinsip pembagian peran sDOR**: orang tua mengatur **apa, kapan, dan di mana makan**, sementara si kecil menentukan **mau makan dan seberapa banyak**.

### [s05 · 1:59–2:29] Jam Mengantuk, Makan Mandiri (9–18 Bulan) & Tipe *Small Eater* *(66 kata)*
[rapi, ringan, mudah dibayangkan] Cek juga **tiga pemicu harian lain**. Pertama, **makan mepet jam tidur** membuat tubuh lelah mengunyah, sedangkan **ngemil sela** memicu **kenyang semu**. [jeda 0.3s] Kedua, di usia **sembilan sampai delapan belas bulan**, si kecil yang menepis sendok sering kali **ingin mandiri**; **IDAI** menganjurkan **sendok bayi, finger food lunak, atau teknik dua sendok**. [jeda 0.3s] Ketiga, pahami anak tipe **small eater** yang aktif sehat: sajikan **porsi kecil padat energi** teratur tanpa paksaan.

### [s06 · 2:29–2:54] Dari Aturan Bertabrakan ke 3 Aturan Sederhana Serumah *(55 kata)*
[akrab memahami rumah Indonesia, lalu terstruktur] Tantangan khas rumah kita lainnya adalah **beda cara menyuapi** antara Bunda dan Ayah, kakek, nenek, dan pengasuh. Saat **aturan bertabrakan**, si kecil bingung dan makin selektif. [jeda 0.3s] Solusinya bukan banyak aturan rumit, melainkan menyepakati cukup **tiga aturan sederhana serumah**: **duduk tenang bebas layar**, **tanpa paksaan maksimal tiga puluh menit**, dan **air putih saja di sela jadwal**.

### [s07 · 2:54–3:22] Cara Hangat Menyamakan Aturan Bersama Keluarga & Pengasuh Tanpa Konflik *(60 kata)*
[diplomatis, hangat, penuh apresiasi] Agar harmonis tanpa konflik, **hargai rasa sayang keluarga dulu** dan ajak bicara santai **di luar jam makan**. Dengan **pasangan**, saling ingatkan pelan saat mulai panik. Kepada **kakek dan nenek**, ucapkan terima kasih lalu jelaskan perut mungil cucu cepat kenyang bila ngemil biskuit sebelum makan. Untuk **pengasuh**, bebaskan dari **rasa takut ditegur** bila porsi tak habis, lalu **tempel jadwal di kulkas**.

### [s08 · 3:22–3:48] Buka Matriks Interaktif 11 Pemicu Harian & Checklist 7 Hari *(56 kata)*
[meringankan beban, mengajak praktik langsung] Seluruh pemicu harian dari **Lesson dua titik satu dan dua titik dua** kami rangkum dalam **Matriks Interaktif sebelas pemicu harian** di halaman bacaan. Tak perlu membereskan semuanya sekaligus. [jeda 0.3s] Setelah video ini, buka matriksnya, pilih **satu sampai dua situasi paling mirip** di rumah minggu ini, dan centang juga **checklist sapih layar tujuh hari** agar perubahan terasa ringan.

### [s09 · 3:48–4:10] Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson) *(48 kata)*
[tenang, jernih, protektif tanpa menakuti] **Segera konsultasikan ke dokter spesialis anak** bila tiga aturan bebas layar sudah kompak berjalan **dua minggu** namun penolakan belum membaik, bila si kecil **ketakutan hebat, panik, atau muntah** melihat kursi makan, atau bila anak **small eater tampak lesu** dan **kurva berat badannya mendatar atau turun** di buku **KIA**.

### [s10 · 4:10–4:30] Penutup Hangat & Jembatan ke Lesson 2.3 *(44 kata)*
[hangat, membuka rasa ingin tahu] Meja makan sudah tenang dan keluarga kompak, tetapi mengapa si kecil tetap terasa **belum lapar** saat waktunya makan? Kita lanjut ke **Lesson dua titik tiga** tentang **sinyal lapar dan kenyang, susu berlebih, serta pola perilaku anak**. Coba kuisnya di bawah ya, **Bunda dan Ayah**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm — 0 Duplikasi Berurutan, ≥ 3 Lapis per Scene, 0 *Left-Border Stripe*, 0 *Fade-Slide* Generik):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Teal `#0E7C64` → `s04` Navy `#1A2744` → `s05` Color-block Warm Yellow Cream `#FFF2C7` → `s06` Color-block Deep Slate `#45557A` → `s07` Off-white `#F6F7F4` → `s08` Navy `#1A2744` → `s09` Alert Crimson Deep `#B82B2B` → `s10` Navy `#1A2744`.

---

### Scene `s01` — Hook Empati "Cuma Mau Mangap Kalau Ada Ponsel" & Catatan Medis
- **Timing & Durasi + Act/Beat:** `0:00–0:26` (`26s` · frame `0–780`) · **Act 1: Empati & Mengurai Layar / Makan Pasif** · Beat 1 (Hook Empatik & Disclaimer).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Deep Navy** `#0F1A30`.
  2. Cahaya & Grid: Kerucut glow Star Yellow `#FCBF10` (`opacity 0.16`) dari kanan + aura Coral `#FF5757` (`opacity 0.12`) di kiri-bawah + dot-grid halus `rgba(232,235,242,0.06)` (`36px`).
  3. Lapisan Kedalaman: Teks hantu `"02.2"` (`Fredoka 700 tabular-nums`, `320px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Atas (`y: 90px`): pill Teal `MODUL 2 · LESSON 2.2` + pojok kanan-atas `logo-mark.svg` (`56×56px`) + judul `Fredoka 700 · 58px` putih `"Suasana Meja Makan, Screen Time & Pola Pengasuh"`.
  - Tengah (`y: 280..740`): `phone-and-rules-tension.svg` — kiri: `illo-bowl.svg` meredup (`opacity 0.45`); kanan: siluet ponsel datar vertikal menyala kuning dengan gelombang geometris (`illo-video.svg` motif, nol wajah/kartun); di bawah keduanya 2 chip gangguan Coral (`Disuapi Keliling`, `Biskuit Sebelum Makan`).
  - Bawah (`y: 830..940`): strip catatan medis `#1A2744` (`rx: 20px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip Lucide `Stethoscope` (`#D5F1E8`): `"Panduan menata suasana rumah — bukan pengganti evaluasi langsung Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `phone-and-rules-tension.svg` (100% vektor objek datar, nol maskot/wajah manusia).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:02.0` Saat VO: *"baru mau mangap kalau ada ponsel"* → Ponsel kanan menyala kuning; mangkuk kiri meredup.
  - `0:07.5` Saat VO: *"disuapi sambil keliling dan diberi biskuit"* → 2 chip gangguan Coral memantul masuk bergantian (`stagger 0.3s`).
  - `0:12.5` Saat VO: *"Tarik napas dulu ya... karena lelah dan niat baik, bukan gagal mengasuh"* → Pill Teal lembut `#12977A` miring `-2deg` meluncur di tengah: **`Lelah & Niat Baik · Bukan Gagal Mengasuh`**.
  - `0:19.5` Saat VO: *"bukan pengganti evaluasi langsung dokter spesialis anak"* → Strip catatan medis bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `Catatan medis Lesson 2.2 · Evaluasi klinis tetap melalui Dokter Spesialis Anak (Sp.A)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** `#world` drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:25.2–0:26.0`):** bingkai persegi panjang ponsel di kanan membesar meluas (*frame-expand morph*, fill `#F6F7F4`) berubah menjadi kanvas alur 4 kotak **Off-white** di `s02`.
- **Cue Musik & SFX:** `0:00` BGM hybrid (`felt piano + subtle synth pulse`, `92 BPM`) masuk di `0.28` → duck ke `0.18` di `0:00.8`. `0:02.0` `sfx_phone_chime_soft.wav`; `0:07.5` & `0:09.0` `sfx_wood_tick.wav`; `0:25.2` `sfx_soft_whoosh.wav`.

---

### Scene `s02` — Mengapa Layar Memicu Makan Pasif (*Mindless Eating*) & Zona Bebas Layar
- **Timing & Durasi + Act/Beat:** `0:26–0:55` (`29s` · frame `780–1.650`) · **Act 1** · Beat 2 (Mekanisme Makan Pasif & Konsensus WHO/AAP/IDAI).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Off-white** `#F6F7F4`.
  2. Grid Teknis: Dot-grid halus Slate `#E8EBF2` (`spacing 40px`).
  3. Lapisan Kedalaman: Teks hantu `"PASIF"` (`Fredoka 700`, `300px`, `#1A2744`, `opacity 0.05`, kanan-bawah).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 92px`): slab pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`MAKAN PASIF (MINDLESS EATING)`** + sub-tag Slate Tint `#E8EBF2` di kanan: `Layar = Pemicu Besar GTM · Bukan Satu-Satunya Sebab`.
  - Tengah (`y: 230..570`): `mindless-eating-flow.svg` — 4 kartu tahap sejajar (`370×310px`, `rx: 22px`, border keliling `2px`, nol *left-border stripe*) dihubungkan panah Navy:
    1. Tint `#FFE4E0` (`Tv`): **`1. Layar Menyala`** *(HP, tablet, atau TV di ruang makan)*
    2. Tint `#FFF2C7` (`Zap`): **`2. Fokus Terserap`** *(Otak tersedot gambar & suara cepat)*
    3. Tint `#E8EBF2` (`SmartphoneOff`): **`3. Sinyal Putus`** *(Aroma, tekstur, kunyah & kenyang tak disadari)*
    4. Fill Navy `#1A2744` teks putih: **`4. Makan Pasif`** *(Layar mati → protes & tolak makan duduk)*
  - Bawah (`y: 630..880`): Pita Konsensus 3 Lembaga (`1680×220px`, kartu putih border `#12977A`, `rx: 24px`, nol *left-border stripe*) berisi 3 blok bersih + tombol bulat **Power TV** merah-teal di kanan:
    - **WHO (2019):** `< 2 thn` tidak disarankan layar duduk diam · `2–4 thn` maks. **`1 jam/hari`**.
    - **AAP (2016, 2024) & IDAI (2015):** **Meja makan zona bebas layar** untuk seluruh keluarga *(termasuk matikan TV latar & simpan ponsel orang tua)*.
    - **Catatan Bukti (Avery 2017):** Makan bersama keluarga tidak meniadakan efek TV yang tetap menyala.
- **Visual Hero:** `mindless-eating-flow.svg` (sinkron 100% dengan `<Diagram>` di MDX) + tombol Power TV yang berkedip siap dimatikan di akhir scene.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:29.5` Saat VO: *"saat ponsel atau televisi menyala, fokus otak tersedot ... makan pasif atau mindless eating"* → Kotak 1 → 2 → 4 menyala beruntun searah panah.
  - `0:37.5` Saat VO: *"tak sadar aroma, tekstur, kunyah, maupun sinyal kenyangnya"* → Kotak 3 berdenyut dengan animasi garis sinyal terputus lembut.
  - `0:43.0` Saat VO: *"pemicu besar GTM meski bukan satu-satunya sebab"* → Sub-tag kejujuran di kanan-atas menyala tegas.
  - `0:47.5` Saat VO: *"WHO, AAP, dan IDAI sepakat meja makan wajib bebas layar bagi seluruh keluarga"* → Pita Konsensus 3 Lembaga di bawah naik penuh; tombol **Power** di kanan berdenyut di `0:53.5`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Calcaterra et al. (2026); Avery et al. (2017); Dewi et al. (2025); WHO (2019); AAP (2016, 2024); IDAI (2015); RSA UGM (2025)` (`Poppins 400 · 24px`, `#45557A`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan (`x: +14px → -14px`). **Transisi keluar (`0:54.2–0:55.0`):** tombol **Power TV** diklik — seluruh layar menyusut vertikal menjadi satu garis cahaya putih tipis lalu padam (*classic TV power-off morph*), membuka panggung tenang **Deep Teal `#0E7C64`** di `s03`!
- **Cue Musik & SFX:** `0:38.0` `sfx_signal_cut.wav`; `0:47.5` `sfx_wood_tick.wav`; `0:54.2` `sfx_tv_power_off.wav` + **`0.4s` *audio breath*** mematikan *synth pulse* → felt piano & gitar akustik hangat murni masuk bersih di `s03`!

---

### Scene `s03` — Rencana Sapih Layar Bertahap 7 Hari & Fase Adaptasi 3–5 Hari
- **Timing & Durasi + Act/Beat:** `0:55–1:28` (`33s` · frame `1.650–2.640`) · **Act 1** · Beat 3 (Langkah Praktis 7 Hari & Kurva Adaptasi Wajar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Deep Teal** `#0E7C64`.
  2. Pita Lintasan & Tekstur: Jalur rel melengkung lembut Teal `#12977A` (`stroke-width: 12px`) + dot-grid halus `#D5F1E8` (`opacity 0.14`).
  3. Lapisan Kedalaman: Teks hantu `"7 HARI"` (`Fredoka 700 tabular-nums`, `300px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`RENCANA SAPIH LAYAR BERTAHAP 7 HARI TANPA DRAMA`**.
  - Tengah (`y: 210..590`): `wean-7day-and-curve.svg` bagian atas — 4 kartu tonggak putih sejajar (`390×355px`, gap `36px`, `rx: 22px`, nol *left-border stripe*) sepanjang jalur lintasan:
    1. **`Hari 1–2`** (chip `#E8EBF2`, `SmartphoneOff`): **Sepakat & Parkir Ponsel** *(Semua orang dewasa simpan HP di luar ruang makan · TV mati)*
    2. **`Hari 3`** (chip `#FFF2C7`, `MessageCircle`): **Beri Tahu Saat Ceria** *(Komunikasi lembut sebelum jam makan)*
    3. **`Hari 4–5`** (chip `#FFE4E0`, `Utensils`): **Keterlibatan Aktif & Tenang** *(Pegang sendok, obrolan rasa · akhiri netral maks. 30 menit)*
    4. **`Hari 6–7`** (chip `#D5F1E8`, `Users`): **Makan Bareng & Rayakan** *(Menu serupa bersama orang tua · rayakan kemajuan kecil)*
  - Bawah (`y: 635..915`): Kartu putih lebar (`1668×255px`, `rx: 24px`, nol *left-border stripe*) menampilkan **Kurva Adaptasi Wajar `Hari 3–5`** di kiri (garis Star Yellow `#FCBF10` turun tipis di zona `Hari 3–5: Protes / Makan Lebih Sedikit — Wajar`, lalu naik stabil di `Hari 6–7+`) berpasangan dengan 2 pill kunci kanan: **`Akhiri Maks. 30 Menit (Netral)`** & **`Tanpa Langsung Ganti Susu / Biskuit`**.
- **Visual Hero:** `wean-7day-and-curve.svg` — menyatukan rencana aksi 7 hari dengan ekspektasi realistis hari ke-3 hingga ke-5 agar Bunda/Ayah tidak patah semangat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:59.5` Saat VO: *"tempat parkir ponsel bagi semua orang dewasa di luar ruang makan dan matikan televisi"* → Tonggak `Hari 1–2` menyala + tercentang.
  - `1:05.5` Saat VO: *"Beri tahu si kecil saat sedang ceria"* → Garis lintasan memanjang ke `Hari 3` + tercentang.
  - `1:08.5` Saat VO: *"ganti tontonan dengan memegang sendok sendiri dan obrolan hangat, lalu makan bersama"* → `Hari 4–5` & `Hari 6–7` menyala beruntun + tercentang.
  - `1:15.5` Saat VO: *"tiga sampai lima hari pertama ia sempat protes atau makan lebih sedikit"* → Kartu kurva bawah tergambar mulus dari kiri ke kanan, menyorot lembah wajar `Hari 3–5`.
  - `1:22.0` Saat VO: *"akhiri maksimal tiga puluh menit, tanpa langsung diganti susu atau biskuit"* → 2 pill kunci di kanan-bawah memantul masuk.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Penerapan Media-Free Meals AAP (2024), Responsive Feeding IDAI (2015) & Checklist Sapih Layar 7 Hari MDX 2.2` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang kiri → kanan lalu turun lembut ke kurva bawah. **Transisi keluar (`1:27.2–1:28.0`):** kartu `Hari 4–5` ("Tetap Tenang") membesar meluncur penuh (*card-zoom takeover*) berubah menjadi panggung **Navy `#1A2744`** untuk `s04`.
- **Cue Musik & SFX:** BGM akustik hangat murni `0.18`. 4 denting `sfx_check_bell.wav` pada 4 tonggak; 2 ketukan `sfx_wood_tick.wav` pada pill kunci; `sfx_soft_whoosh.wav` ke `s04`.

---

### Scene `s04` — Tekanan Emosi Dua Arah & Prinsip Pembagian Peran sDOR
- **Timing & Durasi + Act/Beat:** `1:28–1:59` (`31s` · frame `2.640–3.570`) · **Act 2: Emosi Meja Makan, sDOR & 3 Pemicu Harian** · Beat 1 (Lingkaran Dua Arah & Neraca sDOR).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Grid & Aura: Blueprint grid halus Teal `#12977A` (`opacity 0.11`) + dual glow lembut (Coral `#FF5757` `opacity 0.13` kiri; Teal `#12977A` `opacity 0.18` kanan).
  3. Lapisan Kedalaman: Teks hantu `"sDOR"` (`Fredoka 700`, `320px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Coral `#FF5757` teks putih: **`SUASANA EMOSI & PRINSIP PEMBAGIAN PERAN (sDOR)`**.
  - Split 2 kartu sejajar (`790×680px`, gap `60px`, `y: 210..890`, `rx: 24px`, nol *left-border stripe*) memakai `bidirectional-to-sdor-scale.svg`:
    - **Kartu Kiri (`#233356`, border `#FF5757`) — Pola Dua Arah Tekanan:**
      - Diagram lingkaran 2 panah melengkung: **`Anak Menolak`** ⇄ **`Orang Tua Cemas & Membujuk Keras / Memaksa`** → lencana Coral **`Makin Defensif & Menutup Mulut`**.
      - Pill bawah Star Yellow `#FFF2C7` teks `#1A2744`: **`Hubungan Dua Arah · Bukan Salah Orang Tua`**.
    - **Kartu Kanan (`#FFFFFF`, border `#12977A`) — Prinsip Pembagian Peran (`sDOR`):**
      - Neraca keseimbangan presisi yang berayun dari miring menjadi **horizontal seimbang sempurna**:
        - Piringan Kiri (Teal `#12977A` — **Bunda & Ayah**): **`APA`** *(Menu)* · **`KAPAN`** *(Jadwal)* · **`DI MANA`** *(Tempat Tenang)*.
        - Piringan Kanan (Navy `#1A2744` — **Si Kecil**): **`MAU MAKAN`** · **`SEBERAPA BANYAK`**.
      - Sub-label bawah Teal: **`Responsive Feeding · Bebas Paksaan (WHO 2023 · IDAI 2015)`**.
- **Visual Hero:** `bidirectional-to-sdor-scale.svg` — mengubah ketegangan lingkaran cemas menjadi rasa lega lewat pembagian peran yang jelas.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:32.0` Saat VO: *"Saat anak menolak, wajar kita cemas lalu membujuk keras atau memaksa"* → Panah dua arah kiri berputar menyala hangat.
  - `1:37.5` Saat VO: *"makin defensif dan menutup mulut. Ingat, hubungan ini dua arah dan bukan salah Bunda dan Ayah"* → Lencana Coral + pill Star Yellow `Bukan Salah Orang Tua` terkunci tenang.
  - `1:45.0` Saat VO: *"prinsip pembagian peran sDOR"* → Kartu kanan menyala penuh; neraca berayun mengunci horizontal seimbang.
  - `1:49.5` Saat VO: *"apa, kapan, dan di mana makan ... mau makan dan seberapa banyak"* → 3 pill Teal lalu 2 pill Navy memantul naik sesuai urutan ucapan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Galloway et al. (2006); Wang et al. (2022); WHO (2023); IDAI (2015); Ellyn Satter Institute (sDOR)` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Subtle zoom-in ke neraca sDOR (`scale 1.00 → 1.025`). **Transisi keluar (`1:58.2–1:59.0`):** piringan Star Yellow neraca meluas menyapu layar (*radial yellow bloom*) menjadi Color-block **Warm Yellow Cream `#FFF2C7`** di `s05`.
- **Cue Musik & SFX:** *Warm strings pad* masuk lembut. `1:46.5` `sfx_scale_settle.wav`; `1:58.2` `sfx_soft_whoosh.wav`.

---

### Scene `s05` — Jam Mengantuk, Makan Mandiri (9–18 Bulan) & Tipe *Small Eater*
- **Timing & Durasi + Act/Beat:** `1:59–2:29` (`30s` · frame `3.570–4.470`) · **Act 2** · Beat 2 (3 Pemicu Harian Meja Makan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Warm Yellow Cream** `#FFF2C7`.
  2. Grid Geometris: Pola kotak halus Star Yellow `#FCBF10` (`opacity 0.20`, `spacing 44px`).
  3. Lapisan Kedalaman: Teks hantu `"3 PEMICU"` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`3 PEMICU HARIAN LAIN YANG SERING TERLEWAT`**.
  - Tengah (`y: 225..885`): `three-daily-triggers-trio.svg` — 3 kartu vertikal putih sejajar (`525×635px`, gap `42px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    1. **Kartu 1 (Border `#5B6B8F`, chip `Moon` `#E8EBF2`) — `1. Jam Ngantuk & Ngemil Sela`:**
       - Dial jam + `illo-moon.svg` (`Mepet tidur → lelah mengunyah`) + titik ngemil sela → pill Coral **`Kenyang Semu (Grazing)`**.
    2. **Kartu 2 (Border `#12977A`, chip `Utensils` `#D5F1E8`) — `2. Ingin Makan Sendiri (9–18 Bln)`:**
       - Badge Teal **`9–18 Bulan · Dorongan Mandiri`**.
       - Ilustrasi datar 2 sendok sejajar + potongan wortel kukus lunak: **`Sendok Bayi · Finger Food Lunak · Teknik 2 Sendok`** *(Anjuran IDAI 2015)*.
    3. **Kartu 3 (Border `#FCBF10`, chip `Scale` `#FFF2C7`) — `3. Anak Tipe Small Eater`:**
       - `illo-bowl.svg` ukuran mungil bercahaya Star Yellow dengan 3 chip gizi (`Karbo · Protein · Lemak Sehat`) + badge Teal **`Aktif & Sehat`** → **`Porsi Kecil Padat Energi · Teratur · Tanpa Paksaan`**.
- **Visual Hero:** `three-daily-triggers-trio.svg` — 3 pilar visual ringan yang langsung bisa dicek di rumah hari ini.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:01.5` Saat VO: *"makan mepet jam tidur membuat tubuh lelah mengunyah, sedangkan ngemil sela memicu kenyang semu"* → Kartu 1 naik penuh; ikon bulan berdenyut & pill `Kenyang Semu` menyala.
  - `2:09.5` Saat VO: *"usia sembilan sampai delapan belas bulan ... ingin mandiri; IDAI menganjurkan sendok bayi, finger food lunak, atau teknik dua sendok"* → Kartu 2 menyala; badge `9–18 Bln` & ikon 2 sendok bergerak ringan.
  - `2:20.0` Saat VO: *"anak tipe small eater yang aktif sehat: sajikan porsi kecil padat energi teratur tanpa paksaan"* → Kartu 3 menyala; 3 chip gizi jatuh masuk ke mangkuk mungil.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al. (2019); IDAI (2015); Kerzner et al. (2015)` (`Poppins 400 · 24px`, `#1A2744`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan mengikuti 3 kartu (`x: +16px → -16px`). **Transisi keluar (`2:28.2–2:29.0`):** ketiga kartu putih melipat geser menjadi 2 panel rumah berdampingan (*split-panel morph*) di atas Color-block **Deep Slate `#45557A`** untuk `s06`.
- **Cue Musik & SFX:** BGM akustik `0.18`. 3 ketukan `sfx_wood_tick.wav` saat tiap kartu aktif; `sfx_soft_whoosh.wav` ke `s06`.

---

### Scene `s06` — Dari Aturan Bertabrakan ke 3 Aturan Sederhana Serumah
- **Timing & Durasi + Act/Beat:** `2:29–2:54` (`25s` · frame `4.470–5.220`) · **Act 3: Kekompakan Pengasuh & Alat Bantu Praktis** · Beat 1 (Transformasi Menuju 3 Aturan Sederhana).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block **Deep Slate** `#45557A`.
  2. Pola Arsitektur: Garis diagonal lembut `#5B6B8F` (`opacity 0.25`) + vignette Navy `#1A2744` sangat tipis di tepi.
  3. Lapisan Kedalaman: Teks hantu `"3 ATURAN"` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`DARI BEDA ATURAN SERUMAH MENUJU 3 ATURAN SEDERHANA`**.
  - Tengah (`y: 215..895`): `rules-clash-to-3rules.svg` — sinkron 100% dengan `<Diagram>` MDX (2 panel besar `730×655px`, panah Teal tebal di tengah, `rx: 24px`, nol *left-border stripe*):
    - **Panel Kiri (`#FDECEC`, border `#D93B3B`) — `ATURAN BERTABRAKAN`:**
      - 3 sub-kartu putih bersih: **`Bunda & Ayah (Tenang)`** *(Duduk manis, bebas layar, maks. 30 menit)* · **`Ada yang Memaksa`** *(Harus habis, ancaman, bujukan keras)* · **`Ada yang Serba Menuruti`** *(Sambil keliling/HP & langsung ganti jajan)*.
      - Footer Coral: **`Anak Bingung & Makin Selektif`**.
    - **Panel Kanan (`#D5F1E8`, border `#12977A`) — `3 ATURAN SEDERHANA SERUMAH`:**
      - 3 sub-kartu putih dengan lencana angka bulat Teal:
        - **`01`** **`Duduk Tenang Bebas Layar`** *(TV & HP disimpan; tidak makan keliling)*
        - **`02`** **`Tanpa Paksaan · Maks. 30 Menit`** *(Anak menolak? Tenang & akhiri netral)*
        - **`03`** **`Air Putih Saja di Sela Jadwal`** *(Tunggu jam makan; tanpa jajan/susu sela)*
      - Footer Deep Teal: **`Anak Merasa Aman & Rasa Lapar Pulih`**.
- **Visual Hero:** `rules-clash-to-3rules.svg` — perbandingan sebelum/sesudah yang sangat jelas dan langsung dapat dicontoh seluruh keluarga.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:30.5` Saat VO: *"beda cara menyuapi antara Bunda dan Ayah, kakek, nenek, dan pengasuh. Saat aturan bertabrakan, si kecil bingung dan makin selektif"* → Panel kiri `Aturan Bertabrakan` & 3 sub-kartunya menyala berurutan.
  - `2:40.0` Saat VO: *"cukup tiga aturan sederhana serumah"* → Panah Teal tengah melesat ke kanan membuka panel `3 Aturan Sederhana Serumah`.
  - `2:43.5`–`2:52.0` Saat VO menyebut `duduk tenang bebas layar`, `tanpa paksaan maksimal tiga puluh menit`, `air putih saja di sela jadwal` → Kartu `01`, `02`, `03` tercentang satu per satu (`stagger 0.35s`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al. (2015); IDAI (2015); Ellyn Satter Institute (sDOR)` (`Poppins 400 · 24px`, `#E8EBF2`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan menuju panel Teal. **Transisi keluar (`2:53.2–2:54.0`):** panel `3 Aturan Sederhana Serumah` meluncur ke puncak layar (*board-slide-up morph*) berubah menjadi pita header di atas kanvas terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** Gitar akustik hangat berdetak teratur; `sfx_check_bell.wav` × 3 pada 3 aturan; `sfx_soft_whoosh.wav` ke `s07`.

---

### Scene `s07` — Cara Hangat Menyamakan Aturan Bersama Keluarga & Pengasuh Tanpa Konflik
- **Timing & Durasi + Act/Beat:** `2:54–3:22` (`28s` · frame `5.220–6.060`) · **Act 3** · Beat 2 (Skrip Komunikasi Hangat untuk 3 Pihak).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Off-white** `#F6F7F4`.
  2. Grid & Glow: Dot-grid halus Slate `#E8EBF2` (`36px`) + halo lembut Teal Tint `#D5F1E8` (`opacity 0.45`) di puncak.
  3. Lapisan Kedalaman: Teks hantu `"KOMPAK"` (`Fredoka 700`, `280px`, `#1A2744`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 86..220`): Pita header Teal `#0E7C64` (`rx: 20px`) hasil morfik dari `s06`: **`Hargai Rasa Sayang Dulu · Ajak Ngobrol Santai di Luar Jam Makan`**.
  - Tengah-bawah (`y: 265..900`): `warm-caregiver-scripts.svg` — 3 kartu peran putih sejajar (`525×605px`, gap `42px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*, nol wajah manusia — menggunakan chip peran + `illo-speech.svg` & ikon Lucide `Users`, `MessageCircle`, `ClipboardCheck`):
    1. **Kartu 1 (Border `#12977A`, chip `#D5F1E8`) — `Untuk Pasangan`:**
       - Label aksi: **`Obrolan Santai di Luar Jam Makan`**.
       - Poin inti: *"Sepakati 3 aturan kecil · saling ingatkan pelan kalau salah satu mulai panik"*.
    2. **Kartu 2 (Border `#FCBF10`, chip `#FFF2C7`) — `Untuk Kakek & Nenek`:**
       - Label aksi: **`Awali Apresiasi Tulus`**.
       - Poin inti: *"Terima kasih sudah telaten · jelaskan perut mungil cepat kenyang bila ngemil biskuit sebelum makan supaya makin lahap bersama Eyang"*.
    3. **Kartu 3 (Border `#5B6B8F`, chip `#E8EBF2`) — `Untuk Pengasuh / ART`:**
       - Label aksi: **`Bebaskan dari Rasa Takut Ditegur`**.
       - Poin inti: *"Tidak akan dimarahi bila porsi tak habis · cukup 3 aturan & tempel jadwal tertulis di kulkas"*.
- **Visual Hero:** `warm-caregiver-scripts.svg` + ikon papan jadwal magnet kulkas berkilau di Kartu 3 (sinkron 100% dengan `<Tabs>` MDX).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:55.5` Saat VO: *"hargai rasa sayang keluarga dulu dan ajak bicara santai di luar jam makan"* → Pita header Teal di atas menyala hangat.
  - `3:01.0` Saat VO: *"Dengan pasangan, saling ingatkan pelan saat mulai panik"* → Kartu 1 memantul naik & chip obrolan menyala.
  - `3:06.0` Saat VO: *"Kepada kakek dan nenek, ucapkan terima kasih lalu jelaskan perut mungil cucu cepat kenyang bila ngemil biskuit sebelum makan"* → Kartu 2 memantul naik.
  - `3:14.0` Saat VO: *"Untuk pengasuh, bebaskan dari rasa takut ditegur bila porsi tak habis, lalu tempel jadwal di kulkas"* → Kartu 3 memantul naik + ikon jadwal kulkas berkilau lembut.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Strategi Penyelarasan Keluarga Lesson 2.2 (berbasis sDOR & Kerzner et al., 2015) · Cek 3 skrip lengkap di tab bacaan` (`Poppins 400 · 24px`, `#45557A`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan lembut kiri → kanan (`x: +14px → -14px`). **Transisi keluar (`3:21.2–3:22.0`):** ketiga kartu peran mengorbit menyatu ke pusat layar (*orbital-hub convergence*) membentuk lingkaran hub **`11 Pemicu`** di atas panggung **Navy `#1A2744`** untuk `s08`.
- **Cue Musik & SFX:** 3 ketukan `sfx_wood_tick.wav` pada 3 kartu; `sfx_soft_whoosh.wav` ke `s08`.

---

### Scene `s08` — Buka Matriks Interaktif 11 Pemicu Harian & Checklist 7 Hari
- **Timing & Durasi + Act/Beat:** `3:22–3:48` (`26s` · frame `6.060–6.840`) · **Act 3** · Beat 3 (Alat Bantu Praktis di Halaman Bacaan).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Grid & Jalur Radial: Dot-grid halus `#E8EBF2` (`opacity 0.08`) + 4 garis radial putus-putus memusat di sisi kiri.
  3. Lapisan Kedalaman: Teks hantu `"11 PEMICU"` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 90px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`ALAT BANTU PRAKTIS DI HALAMAN BACAAN 2.2`**.
  - Tengah (`y: 215..880`): `matrix-11-and-checklist-preview.svg` — komposisi 2 kolom asimetris (62% kiri / 38% kanan, `rx: 24px`, nol *left-border stripe*):
    - **Kiri (Peta 4 Klaster · Hub `11 Pemicu Harian`, sinkron `ProblemSolutionMatrix.tsx`):**
      - Hub tengah Star Yellow `#FCBF10` teks `#1A2744`: **`11 Pemicu`** (`Lesson 2.1 + 2.2`) dikelilingi 4 kartu kuadran tint bersih:
        - **`Menu & Rasa`** (`#FFF2C7`): Bosan monoton · Rasa hambar
        - **`Oral & Sensori`** (`#D5F1E8`): Diemut · Tumbuh gigi · Mulut kotor/nyeri · Kurang sensori
        - **`Jadwal & Fisik`** (`#E8EBF2`): Kenyang/lapar/ngantuk · Tipe *small eater*
        - **`Emosi & Lingkungan`** (`#FFE4E0`): Ingin mandiri · Distraksi layar · Trauma dipaksa
      - Lencana sorotan Star Yellow di bawah peta: **`Pilih 1–2 Situasi Paling Mirip Minggu Ini`**.
    - **Kanan (Kartu Miniatur `<Checklist>` `#FFFFFF`, border `#12977A`, ikon `illo-journal.svg`):**
      - Judul: **`Checklist Sapih Layar 7 Hari`**.
      - 4 baris mini tercentang animatif Teal (`H1 Sepakat · H2 Parkir HP · H3–H4 Ceria & Sendok · H5–H7 Tenang & Rayakan`) + pill **`Ringan & Konsisten`**.
- **Visual Hero:** `matrix-11-and-checklist-preview.svg` — memperlihatkan langsung dua komponen interaktif di halaman bacaan agar orang tua tergerak memakainya setelah menonton.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:24.0` Saat VO: *"Lesson dua titik satu dan dua titik dua ... Matriks Interaktif sebelas pemicu harian"* → Hub `11 Pemicu` menyala; 4 kuadran klaster pop-in beruntun (`stagger 0.2s`).
  - `3:33.5` Saat VO: *"pilih satu sampai dua situasi paling mirip di rumah minggu ini"* → Cincin kuning melingkari 2 item contoh + lencana `Pilih 1–2 Situasi` menyala.
  - `3:40.0` Saat VO: *"centang juga checklist sapih layar tujuh hari agar perubahan terasa ringan"* → Kartu kanan terangkat; 4 kotak centang menyala Teal berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Alat bantu interaktif halaman bacaan Lesson 2.2 · Rangkuman terpadu Lesson 2.1 & 2.2` (`Poppins 400 · 24px`, `#D5F1E8`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Subtle pull-back melihat kedua alat bantu utuh (`scale 1.02 → 1.00`). **Transisi keluar (`3:47.2–3:48.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik penuh (*bottom-up curtain sweep*) untuk `s09`.
- **Cue Musik & SFX:** `sfx_wood_tick.wav` × 4 pada 4 klaster; `sfx_check_bell.wav` pada checklist; `sfx_caution_pulse.wav` lembut membuka `s09`.

---

### Scene `s09` — Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson)
- **Timing & Durasi + Act/Beat:** `3:48–4:10` (`22s` · frame `6.840–7.500`) · **Act 4: Keselamatan Klinis & Jembatan Lesson 2.3** · Beat 1 (3 Tanda Evaluasi Sp.A).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Alert Crimson Deep** `#B82B2B`.
  2. Pola Geometris: Garis diagonal lembut `#D93B3B` (`opacity 0.34`).
  3. Lapisan Kedalaman: Teks hantu `"CEK Sp.A"` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 95px`): header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`KAPAN HARUS KE DOKTER SPESIALIS ANAK (Sp.A)?`**.
  - Tengah (`y: 235..845`): 3 kartu kolom vertikal putih bersih (`520×575px`, gap `45px`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    1. **Kartu 1 (`Clock`):** **`2 Minggu Kompak Belum Membaik`** — *"Suasana makan tenang, bebas layar, & 3 aturan sederhana sudah berjalan konsisten, tetapi penolakan belum membaik"*.
    2. **Kartu 2 (`AlertTriangle`):** **`Ketakutan Hebat, Panik atau Muntah`** — *"Si kecil tampak ketakutan hebat, menangis panik, atau muntah setiap melihat kursi makan atau makanan"*.
    3. **Kartu 3 (`TrendingDown`):** **`Small Eater Lesu / Kurva BB Turun`** — *"Tampak kurang aktif/lesu atau kurva berat badan mendatar maupun menurun di buku KIA"*.
- **Visual Hero:** 3 pilar keselamatan klinis berkontras tinggi yang jernih dipindai orang tua tanpa kesan menakut-nakuti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:51.0` Saat VO: *"sudah kompak berjalan dua minggu namun penolakan belum membaik"* → Kartu 1 pop-in; **`2 Minggu`** membesar tipis (`tabular-nums`).
  - `3:57.5` Saat VO: *"ketakutan hebat, panik, atau muntah melihat kursi makan"* → Kartu 2 pop-in.
  - `4:03.0` Saat VO: *"small eater tampak lesu dan kurva berat badannya mendatar atau turun di buku KIA"* → Kartu 3 pop-in; ikon grafik turun di buku KIA menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kriteria Evaluasi Klinis Lesson 2.2 · Kerzner et al. (2015) & Evaluasi Langsung Dokter Spesialis Anak (Sp.A)` (`Poppins 400 · 24px`, `#FDECEC`, `left: 120px; bottom: 38px`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Kamera tenang terkendali (`scale 1.00 → 1.015`). **Transisi keluar (`4:09.2–4:10.0`):** ketiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** Perkusi & marimba off; *calm low pad* protektif (`-19 dB`); 3 ketukan teredam saat 3 kartu muncul; akor D Mayor resolusi saat 3D flip ke `s10`.

---

### Scene `s10` — Penutup Hangat & Jembatan ke Lesson 2.3
- **Timing & Durasi + Act/Beat:** `4:10–4:30` (`20s` · frame `7.500–8.100`) · **Act 4** · Beat 2 (Penutup Hangat & Preview Lesson 2.3).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: **Navy** `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"2.3 →"` (`Fredoka 700 tabular-nums`, `300px`, `#FFFFFF`, `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Atas-tengah (`y: 165..365`): 3 centang kecil Teal menyala di atas headline `Fredoka 700 · 66px` putih: **`Meja Makan Bebas Layar,`** / slab pill miring `-2deg` Teal `#12977A`: **`Aturan Serumah Kompak.`**
  - Bawah-tengah (`y: 465..820`): 2 kartu aksi sejajar (`770×310px`, gap `50px`, `rx: 24px`, nol *left-border stripe*):
    - **Kiri (Fill `#0E7C64`):** Chip `ClipboardCheck` — **`Lanjut di Halaman Ini`** · *"Centang Checklist 7 Hari, buka Matriks 11 Pemicu, & kerjakan Kuis 2.2 di bawah"*.
    - **Kanan (Fill `#0F1A30`, border keliling `2px` `#12977A`):** Chip `ArrowRight` Star Yellow — **`Berikutnya · Lesson 2.3 →`** · **`Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak`** *(Jebakan ngemil sela, batas susu harian, & peta perilaku makan anak)*.
- **Visual Hero:** 2 kartu aksi sejajar dengan animasi gelombang sinyal lapar–kenyang tipis di kartu preview Lesson 2.3.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:11.0` Saat VO: *"Meja makan sudah tenang dan keluarga kompak"* → 3 centang & headline utama memantul masuk.
  - `4:17.5` Saat VO: *"Lesson dua titik tiga tentang sinyal lapar dan kenyang, susu berlebih, serta pola perilaku anak"* → Kartu kanan preview Lesson 2.3 menyala tegas dengan gelombang Teal halus.
  - `4:25.0` Saat VO: *"Coba kuisnya di bawah ya, Bunda dan Ayah"* → Kartu kiri CTA berdenyut lembut; hold bersih `2.5s` hingga akhir musik.
- **Sitasi Mikro (`source_on_screen`):** `—` *(penutup & jembatan ke Lesson 2.3)*.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale 1.02 → 1.00` dengan *ambient glow breathing* hingga `4:30`.
- **Cue Musik & SFX:** `sfx_check_bell.wav` di `4:25.0`; BGM akustik hangat *swell* ke `0.38` di `4:26.5–4:28.5` lalu *fade out* bersih di `4:30.0`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-2`)

> **Prinsip Penyajian Versi Ringkas & Hangat:** Seluruh angka studi rinci (`n = 83; r = 0,751`, `13 studi; n = 61.674`, `n = 27`, `14 kohort; n = 15.348`, 4 label gaya Kerzner) tetap dijaga akurat dan tersedia bagi orang tua di blok akordeon ilmiah MDX (`id="dasar-ilmiah-2-2"`), sementara **VO difokuskan pada mekanisme praktis yang langsung dipahami** tanpa mengurangi kejujuran ilmiah maupun akurasi sitasi layar (`source_on_screen`).

| Klaim / Angka di Video (`sXX`) | Cocok dengan MDX (`02-02`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Layar (HP, tablet, TV) menyedot perhatian otak sehingga memicu **makan pasif (*mindless eating*)** yang memutus kesadaran aroma, tekstur, ritme kunyah, & sinyal kenyang (`s02`) | Ya (100% cocok) | `calcaterra-2026-mindless-eating` (`PMC13406753`, `edukasi_klinis`) | Sinkron 100% dengan diagram 4 tahap MDX |
| Menonton TV saat makan berkaitan dengan turunnya asupan sayur/buah, dan **makan bersama keluarga tidak meniadakan dampak buruk TV yang tetap menyala** (`s02`) | Ya (100% cocok) | `avery-2017-tv-meals-sr` (`PMC6866147`, `systematic_review`, 13 studi) | Ditampilkan jernih di pita konsensus `s02` |
| Layar adalah **pemicu besar yang sering menguatkan GTM, namun bukan satu-satunya sebab** (`s02`) | Ya (100% cocok) | `dewi-2025-screentime-gtm` (`observasional`, potong-lintang) | **Kejujuran wajib:** tidak boleh mengklaim layar satu-satunya sebab tunggal GTM |
| **WHO (2019):** tidak menyarankan layar duduk diam untuk `< 2 tahun`, dan maks. **`1 jam/hari`** untuk usia `2–4 tahun`; **AAP (2016, 2024)** & **IDAI (2015)** / **RSA UGM (2025):** **meja makan zona bebas layar** termasuk menyimpan ponsel orang tua (`s02`) | Ya (100% cocok) | `who-2019-screen-time-under5` (`pedoman`), `aap-2016-media-young-minds` (`pedoman`), `aap-healthychildren-media-free-meals`, `idai-2015-gtm`, `rsa-ugm-2025-gtm` (`edukasi_klinis`) | Semua 3 pedoman utama kompak pada meja makan bebas layar |
| **Rencana Sapih Layar Bertahap 7 Hari** + fase adaptasi wajar **`3–5 hari pertama`** (protes/makan lebih sedikit, akhiri maks. **`30 menit`** netral tanpa langsung diganti susu/biskuit) (`s03`) | Ya (100% cocok) | `aap-healthychildren-media-free-meals`, `idai-2015-gtm`, `<Checklist id="sapih-layar-7-hari">` & `<Accordion id="adaptasi-3-5-hari">` | Membantu orang tua tetap tenang dan tidak cepat menyerah |
| Tekanan/bujukan keras bersifat **kontraproduktif & dua arah (bukan salah orang tua)**; solusi lewat *responsive feeding* & prinsip **pembagian peran sDOR** (*apa, kapan, di mana* = orang tua; *mau makan, seberapa banyak* = anak) (`s04`) | Ya (100% cocok) | `galloway-2006-pressure` (`rct`), `wang-2022-bidirectional-feeding-srma` (`systematic_review`), `who-2023-cf` (`pedoman`), `idai-2015-gtm`, `satter-sdor` (`edukasi_klinis`) | Bebas menyalahkan orang tua; bingkai hangat & melegakan |
| Makan mepet jam tidur membuat tubuh lelah mengunyah; ngemil sela (*grazing*) memicu **kenyang semu** (`s05`) | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Menjadi jembatan alami menuju Lesson 2.3 |
| Usia **`9–18 bulan`** anak menepis sendok sering karena **ingin makan sendiri** — **IDAI (2015)** menganjurkan sendok bayi, *finger food* lunak, atau teknik dua sendok (`s05`) | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`) | Selaras dengan Q4 kuis MDX 2.2 |
| Anak tipe ***small eater*** (porsi kecil tetapi aktif sehat) → sajikan porsi kecil padat energi dalam jadwal teratur tanpa memaksa habis mangkuk besar (`s05`) | Ya (100% cocok) | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Tetap pantau kurva BB buku KIA (`s09`) |
| Beda cara menyuapi antar-pengasuh membuat anak bingung → hargai kasih sayang keluarga dulu lalu sepakati **3 aturan sederhana serumah** (`duduk bebas layar`, `tanpa paksaan maks. 30 menit`, `air putih saja di sela jadwal`) + 3 skrip hangat (Pasangan, Kakek/Nenek, Pengasuh/ART) (`s06–s07`) | Ya (100% cocok) | `kerzner-2015-feeding-difficulties`, `idai-2015-gtm`, `satter-sdor` + `<Diagram>` & `<Tabs>` MDX 2.2 | Menjaga keharmonisan keluarga besar Indonesia |
| **Matriks Interaktif 11 Pemicu Harian** (rangkuman Lesson `2.1` & `2.2` dalam 4 klaster) → cukup pilih **`1–2 situasi`** paling mirip minggu ini + **Checklist Sapih Layar 7 Hari** (`s08`) | Ya (100% cocok) | `<ProblemSolutionMatrix />` & `<Checklist id="sapih-layar-7-hari">` MDX 2.2 | Sinkron persis dengan 4 kategori & 11 baris `ProblemSolutionMatrix.tsx` |
| **3 Kriteria ke Dokter Spesialis Anak (Sp.A):** 3 aturan kompak **`2 minggu`** belum membaik; ketakutan hebat/panik/muntah tiap melihat kursi makan/makanan; atau *small eater* tampak lesu/kurva BB mendatar atau menurun di buku KIA (`s09`) | Ya (100% cocok) | `<Callout type="doctor">` MDX 2.2 & `kerzner-2015-feeding-difficulties` | Tegas, jernih, protektif tanpa menakuti |

### Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-2`)
1. **DILARANG** menyalahkan, menyudutkan, atau meremehkan orang tua, pasangan, kakek/nenek, maupun pengasuh/ART karena pernah memakai layar, membujuk keras, atau menyuapi keliling — selalu awali dengan empati dan apresiasi rasa sayang.
2. **DILARANG** mengklaim layar/gawai adalah satu-satunya penyebab GTM — wajib jujur menyatakan layar adalah pemicu besar yang saling menguatkan dengan GTM, namun bukan satu-satunya sebab.
3. **DILARANG** menjadikan VO terlalu akademis atau menjejalkan statistik mentah jurnal (*p-value*, koefisien korelasi, jumlah sampel kohort) ke dalam narasi lisan — simpan rujukan studi pada sitasi layar (`source_on_screen`) dan akordeon ilmiah MDX.
4. **DILARANG** melabeli anak *small eater* yang aktif-sehat sebagai anak "bermasalah" atau menyarankan paksaan menghabiskan mangkuk besar.
5. **DILARANG** memakai sapaan informal yang menyingkat kata "Bunda" (wajib utuh **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di layar), label kiasan penyidik/penyelidik, klaim peninjauan pihak ketiga yang tidak terverifikasi, maupun merek komersial (merek biskuit, susu, gawai, atau saluran tontonan).
6. **DILARANG** menampilkan **maskot**, **wajah atau karakter manusia**, **emoji**, ***left-border stripe*** pada kartu, atau transisi ***fade-slide*** generik di seluruh scene dan thumbnail.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, pancaran tipis Star Yellow `#FCBF10` di sisi tengah-kanan yang terpotong ikon tombol *Power-Off* Teal, serta teks hantu `"3 ATURAN"` (`Fredoka 700`, `opacity 0.06`).
- **Zona Kiri (`x: 110..1020`):**
  - Pill atas miring `-2deg` Teal `#12977A` teks putih (`Poppins 600 · 28px`): **`MODUL 2 · LESSON 2.2`**
  - Judul utama besar 3 baris (`Fredoka 700 · 88px`, terbaca tajam hingga ukuran `320×180`):
    - Baris 1: **`MEJA MAKAN`** (`#FFFFFF`)
    - Baris 2: **`BEBAS LAYAR`** (`#FCBF10`)
    - Baris 3: **`& KOMPAK SERUMAH`** (`#D5F1E8`)
  - Sub-pill bawah (`#FFF2C7` fill, `#1A2744` teks, `Poppins 600 · 26px`): **`Sapih 7 Hari · sDOR · 3 Aturan · 11 Pemicu`**
- **Zona Kanan (`x: 1060..1810`):** Komposisi flat-vector bersih: ponsel berikon `Power-Off` Teal di atas + mangkuk `illo-bowl.svg` bercahaya hangat di tengah + papan mini **`3 Aturan`** bercentang Teal & cincin **`11 Pemicu`** di bawahnya.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol maskot, nol wajah/karakter manusia, nol emoji, nol merek komersial, nol *left-border stripe*.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-02-suasana-screen-time-pengasuh.mdx`
*(Saran penempatan setelah video dirender — jangan mengubah file MDX pada tahap pembaruan brief produksi ini)*

| Bagian / Heading MDX Baru (`02-02-suasana-screen-time-pengasuh.mdx`) | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Screen Time & Makan Pasif (*Mindless Eating*)` | `<Timestamp t="0:26" label="Kenapa layar memicu makan pasif & zona bebas layar" />` | `s02` — Alur 4 tahap *mindless eating* & kesepakatan WHO, AAP, IDAI |
| Tepat di atas `<Checklist id="sapih-layar-7-hari">` | `<Timestamp t="0:55" label="Rencana sapih layar 7 hari & adaptasi 3–5 hari pertama" />` | `s03` — 4 tonggak 7 hari + kurva wajar 3–5 hari |
| `## 2. Suasana Emosi, Jam Ngantuk, Kemandirian & *Small Eater*` | `<Timestamp t="1:28" label="Tekanan emosi dua arah, prinsip sDOR & 3 pemicu harian" />` | `s04`–`s05` — Lingkaran dua arah, neraca sDOR, ngantuk, mandiri `9–18 bln`, *small eater* |
| `## 3. Menyamakan 3 Aturan Sederhana Serumah` | `<Timestamp t="2:29" label="Dari aturan bertabrakan menuju 3 aturan sederhana serumah" />` | `s06` — Perbandingan aturan bertabrakan vs 3 aturan kunci |
| Tepat di atas `<Tabs>` (Pasangan, Kakek & Nenek, Pengasuh / ART) | `<Timestamp t="2:54" label="Cara hangat ngobrol dengan pasangan, kakek/nenek & pengasuh" />` | `s07` — 3 pendekatan komunikasi tanpa konflik |
| `## 4. Alat Bantu Praktis: Matriks Interaktif 11 Pemicu Harian` | `<Timestamp t="3:22" label="Cara pakai Matriks 11 Pemicu & Checklist 7 Hari" />` | `s08` — Peta 4 klaster, pilih 1–2 pemicu dominan, & checklist |
| Tepat di atas `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:48" label="3 tanda wajib evaluasi ke Dokter Spesialis Anak" />` | `s09` — Layar Alert Crimson 3 kriteria rujukan Sp.A |
