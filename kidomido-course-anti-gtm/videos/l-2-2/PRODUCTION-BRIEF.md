# Production Brief · Lesson 2.2: Suasana Meja Makan, Screen Time & Pola Pengasuh (`l-2-2`)

> **Paket Produksi Siap Eksekusi (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines` · Palette v1.1 "Teal Kalem")**  
> Dokumen ini memuat spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.2** Kursus Anti-GTM Kidomido. Seluruh isi disinkronkan dengan [02-02-suasana-screen-time-pengasuh.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-02-suasana-screen-time-pengasuh.mdx) tanpa rekap materi Lesson 1.2 dan tanpa membocorkan sDOR (milik Lesson 4.2).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-2-2` · Modul 2, Lesson `2.2` (`videos/l-2-2/`: HTML `/videos/l-2-2/index.html`, MP4 `/videos/l-2-2.mp4`, Poster `/videos/l-2-2.jpg`, Captions `/videos/l-2-2.vtt`) |
| **Judul & Subjudul** | **Suasana Meja Makan, Screen Time & Pola Pengasuh**: *Patokan WHO 2019, efek TV latar Avery 2017, Sapih Layar 7 Hari, kemandirian 9–18 bulan, small eater & 3 aturan serumah* |
| **Sumber MDX & Evidence** | `content/modul-02/02-02-suasana-screen-time-pengasuh.mdx` (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `who-2019-screen-time-under5`, `aap-2016-media-young-minds`, `aap-healthychildren-media-free-meals`, `avery-2017-tv-meals-sr`, `dewi-2025-screentime-gtm`, `kerzner-2015-feeding-difficulties`, `goday-2019-pfd-consensus`) |
| **Target Durasi & Frame** | **4:03** (`243 detik` · `7.290 frame` pada `30 fps`, resolusi `1920×1080`) |
| **Jumlah Kata VO & Ritme** | **529 kata** (`videos/l-2-2/vo-script.txt`) · Ritme presenter natural **~130,6 WPM** |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`) dalam 4 Act |
| **Rumah Utama Konsep (`l-2-2`)** | Adegan kontras satu rumah, **patokan resmi WHO (2019)** (`< 2 tahun = 0 menit`, `2–4 tahun ≤ 1 jam/hari di luar jam makan`), **temuan riset Avery (2017)** (TV latar tetap menurunkan kualitas asupan meski makan bersama keluarga), **Rencana Sapih Layar Tujuh Hari** + fase adaptasi wajar 3–5 hari pertama, jam ngantuk & dorongan mandiri 9–18 bulan (**teknik dua sendok**), karakter ***small eater*** sehat, serta **menyatukan 3 aturan serumah** dengan skrip hangat untuk pasangan, kakek-nenek, dan pengasuh. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik`. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene via **HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia, `Putri - Soft & Friendly`)** + word timestamps → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp VO → (3) Bangun komposisi HyperFrames sinkron tiap kata. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*), atau **Canvas 2D / CSS 3D**. |
| **Tipografi** | **Fredoka** (`600–700`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label kartu & sitasi mikro `24–26px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Pembuka & Penutup** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Zona Bebas Layar, Sapih 7 Hari & 3 Aturan** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Layar Menyala & Aturan Bertabrakan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Adaptasi 3–5 Hari & Sorotan Kunci** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Struktur Rumah & Pengasuhan Bersama** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Kanvas Terang & Kartu Konten** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia (termasuk saat menggambarkan pasangan, kakek-nenek, pengasuh, atau anak: gunakan chip peran, ikon obrolan, dan siluet objek meja makan geometris), tanpa emoji, tanpa merek komersial, tanpa *left-border stripe*, dan nol pita peringatan medis di layar.**

1. **Aset Brand Eksisting (`/public/brand/`):**
   - `logo-mark.svg` (`s01`, `s10`), `illo-bowl.svg` (`s01`, `s07`), `illo-video.svg` (`s01`, `s03`), `illo-moon.svg` (`s06`), `illo-speech.svg` (`s09`), `illo-journal.svg` (`s10`).
2. **Aset Flat-Vector SVG Kustom (`stroke-linecap: round`, `stroke-linejoin: round`):**
   - `one-house-contrast.svg`: Split pagi vs sore satu rumah: kiri meja tenang tanpa ponsel (Teal), kanan TV menyala & jalur jalan keliling (Coral) (`s01`).
   - `who-2019-screen-cards.svg`: 2 kartu angka besar `WHO 2019` (`< 2 tahun: 0 menit` & `2–4 tahun: ≤ 1 jam/hari di luar jam makan`) + pita konsensus zona bebas layar (`s02`).
   - `avery-2017-bg-tv.svg`: Meja makan keluarga hangat dengan TV menyala di sudut latar memancarkan gelombang gangguan yang menurunkan batang sayur & buah (`Avery et al., 2017 · 13 studi, n = 61.674`) + tombol **Power TV** (`s03`).
   - `wean-7day-track.svg`: Pita 4 tonggak 7 hari (`Parkir ponsel dewasa`, `Matikan TV`, `Beri tahu saat ceria`, `Sendok sendiri, obrolan hangat & makan bersama`) (`s04`).
   - `adapt-curve-3to5.svg`: Grafik kurva adaptasi 7 hari menyorot lembah wajar `Hari 3–5` (protes lebih kencang / porsi turun sementara) lalu naik stabil di `Hari 6–7` (`s05`).
   - `sleepy-and-two-spoons.svg`: Split kiri jam + `illo-moon.svg` (`Mepet jam tidur → lelah mengunyah`) vs kanan `9–18 bulan · Teknik dua sendok` (sendok 1 untuk anak, sendok 2 untuk orang tua + potongan *finger food* lunak) (`s06`).
   - `small-eater-card.svg`: `illo-bowl.svg` ukuran mungil padat gizi berdampingan dengan mini kurva Buku KIA menanjak baik & 2 chip (`Aktif & ceria`, `Porsi kecil padat gizi`) (`s07`).
   - `rules-clash-to-3rules.svg`: Transformasi `Beda cara menyuapi` → panah Teal → `3 aturan sederhana serumah` (`1. Bebas layar & mainan`, `2. Tanpa paksaan, ancaman, atau iming-iming`, `3. Jadwal & porsi ramah sama`) (`s08`).
   - `warm-caregiver-scripts.svg`: 3 kartu komunikasi hangat tanpa wajah (`Pasangan`, `Kakek & nenek`, `Pengasuh / ART`) + magnet jadwal kulkas (`s09`).
   - `matrix-11-and-bridge.svg`: Peta 4 klaster `11 pemicu harian` dengan sorotan `Pilih 1–2 situasi` + miniatur daftar sapih layar 7 hari + jembatan Lesson 2.3 (`s10`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `SmartphoneOff`, `Tv`, `Power`, `Clock`, `Moon`, `Utensils`, `TrendingUp`, `Users`, `MessageCircle`, `ClipboardCheck`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **WHO** | **we-ha-o** | Ejaan baku Indonesia |
| **i-de-a-i** | **i-de-a-i** | Terurai lembut |
| **KIA** | **ka-i-a** | Buku KIA |
| **screen time** | **skrin taim** | Natural Inggris-Indonesia |
| **Avery** | **EI-ve-ri** | Jelas saat menyebut *"riset Avery"* |
| **finger food** | **FING-ger fud** | Ringan dan natural |
| **small eater** | **smol I-ter** | Ramah, tanpa stigma |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang **hangat, menyatukan keluarga, bebas menghakimi, dan praktis**. Hidup pada adegan kontras pagi vs sore di pembuka, jernih pada patokan WHO 2019 dan temuan Avery 2017, menenangkan di fase adaptasi 3–5 hari, serta diplomatis penuh hormat saat membicarakan pasangan, kakek-nenek, dan pengasuh.
- **Sapaan Wajib:** **"Bunda dan Ayah"** / **"Bunda"** / **"orang tua"** dan **"si kecil"**.
- **Spesifikasi Generate VO Wajib:** HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia `id`, suara `Putri - Soft & Friendly`), input `videos/l-2-2/vo-script.txt` (**10 paragraf = `s01`–`s10`**), output `public/videos/l-2-2/assets/audio/vo-s01.mp3`..`vo-s10.mp3` + `vo-sXX.transcript.json`.
- **Catatan Intonasi:** *"Bacakan dalam Bahasa Indonesia yang hangat, natural, dan menyatukan keluarga, sekitar 131 kata per menit. Eja WHO (we-ha-o), i-de-a-i, dan KIA (ka-i-a) secara jernih. Lafalkan screen time (skrin taim), Avery (EI-ve-ri), finger food (FING-ger fud), dan small eater (smol I-ter) dengan luwes. Gunakan nada diplomatis dan penuh apresiasi saat membahas pasangan, kakek-nenek, dan pengasuh."*
- **Arahan Musik Bed (BGM) & Ducking:** *Warm Modern Acoustic-Editorial*, `92 BPM`, D Mayor. `s01`–`s03` memadukan felt piano + *subtle muted synth pulse* tipis (mewakili distraksi layar); tepat pada tombol **Power TV mati** di akhir `s03` (`1:14.2`), *synth pulse* padam dengan `0.4s` *audio breath* dan `s04`–`s10` mengalir penuh akustik hangat (felt piano, gitar akustik, marimba kayu, bass). Ducking **`-17 dB`** (`data-volume="0.18"`).
- **Katalog SFX Mikro Halus:** `sfx_phone_chime_soft.wav`, `sfx_tv_power_off.wav`, `sfx_check_bell.wav`, `sfx_wood_tick.wav`, `sfx_soft_whoosh.wav`.

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**529 kata, 10 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-2/vo-script.txt).

### [s01 · 0:00–0:23] Adegan Kontras Satu Rumah: Pagi Tenang vs Sore Layar & Keliling *(51 kata)*
`[hidup, bercerita akrab]`  
**Pagi hari** di meja makan bersama Bunda aturannya **tenang tanpa ponsel**. **Sore hari** di ruang tamu **televisi menyala**, kakek ikut menyuapi sambil **jalan keliling**. `[jeda 0.3s]` Si kecil pun **bingung** mana aturan yang sebenarnya berlaku. Di **Lesson dua titik dua**, kita menata ulang **layar**, **ritme meja makan**, dan **kekompakan seluruh pengasuh** di rumah. `[jeda 0.4s]`

### [s02 · 0:23–0:50] Patokan Resmi Layar Sesuai Usia: WHO Tahun 2019 *(59 kata)*
`[jernih, tegas lembut]`  
Mari pegang dulu **patokan resmi layar sesuai usia**. Pedoman **WHO tahun dua ribu sembilan belas** menetapkan **nol menit screen time duduk diam** bagi anak **di bawah dua tahun**. `[jeda 0.3s]` Untuk usia **dua sampai empat tahun**, batasnya **maksimal satu jam per hari** dan ditempatkan **di luar jam makan**. Karena itu, pedoman internasional dan **i-de-a-i** sepakat menjadikan **meja makan zona bebas layar**. `[jeda 0.4s]`

### [s03 · 0:50–1:15] Temuan Riset Avery Tahun 2017: Efek Televisi Latar *(55 kata)*
`[membuka wawasan, lugas]`  
Satu hal yang sering luput adalah **suara televisi di ruang makan**. Tinjauan riset **Avery tahun dua ribu tujuh belas** menemukan bahwa meskipun seluruh keluarga duduk makan bersama, **televisi yang sekadar menyala di latar belakang** tetap **menurunkan kualitas asupan anak**, terutama sayur dan buah. `[jeda 0.3s]` Jadi, **matikan televisi latar** dan jauhkan semua ponsel dewasa sebelum makan dimulai. `[jeda 0.4s]`

### [s04 · 1:15–1:41] Rencana Sapih Layar Tujuh Hari Bertahap *(58 kata)*
`[cerah, praktis, menyemangati]`  
Jika si kecil sudah telanjur terbiasa makan ditemani video, Bunda dan Ayah bisa menjalankan **Rencana Sapih Layar Tujuh Hari** secara bertahap. Mulai dengan membuat **tempat parkir ponsel** di luar ruang makan bagi semua orang dewasa, lalu **matikan televisi**. `[jeda 0.3s]` **Beri tahu si kecil saat suasana hatinya ceria**, lalu ganti tontonan dengan **memegang sendok sendiri**, **obrolan hangat**, dan **makan bersama**. `[jeda 0.4s]`

### [s05 · 1:41–2:02] Fase Adaptasi Wajar Tiga Sampai Lima Hari Pertama *(46 kata)*
`[tenang menguatkan]`  
Bersiaplah untuk **tiga sampai lima hari pertama**. Sangat wajar bila si kecil sempat **protes lebih kencang** atau porsi makannya turun sementara. `[jeda 0.3s]` Itu **fase adaptasi alami** saat otaknya kembali fokus pada rasa dan tekstur makanan nyata. **Tetap tenang**, **akhiri sesi secara netral**, dan **jangan menyalakan layar kembali**. `[jeda 0.4s]`

### [s06 · 2:02–2:31] Jam Ngantuk & Dorongan Mandiri Usia 9–18 Bulan (Teknik Dua Sendok) *(64 kata)*
`[terstruktur, mudah dibayangkan]`  
Selain layar, perhatikan **jam ngantuk** dan **dorongan mandiri** si kecil. Jadwal makan yang terlalu **mepet jam tidur** membuat tubuhnya terlalu lelah untuk mengunyah. `[jeda 0.3s]` Sementara pada usia **sembilan sampai delapan belas bulan**, anak yang menepis sendok sering kali ingin makan sendiri. Mengacu **i-de-a-i**, beri ruang lewat **finger food lunak** atau **teknik dua sendok**: satu sendok dipegang anak untuk berlatih, satu sendok dipegang orang tua bergantian. `[jeda 0.4s]`

### [s07 · 2:31–2:53] Mengenali Karakter Small Eater yang Aktif & Sehat *(48 kata)*
`[lembut, menenangkan]`  
Kenali juga karakter **small eater**. Sebagian anak sehat memang memiliki kapasitas perut kecil sehingga **porsinya tampak sedikit** dibanding teman sebaya, namun ia tetap **aktif**, **ceria**, dan **kurva berat badannya naik baik di Buku KIA**. `[jeda 0.3s]` Cukup sajikan **porsi kecil yang padat gizi** secara teratur tanpa memaksa mangkuk besar habis. `[jeda 0.4s]`

### [s08 · 2:53–3:13] Menyatukan Tiga Aturan Sederhana Serumah *(43 kata)*
`[rapi, meyakinkan]`  
Untuk menyatukan perbedaan cara menyuapi di rumah, sepakati cukup **tiga aturan sederhana serumah**: **bebas layar dan mainan saat makan**, **tanpa paksaan, ancaman, atau iming-iming**, serta **jadwal dan porsi ramah yang sama**. `[jeda 0.3s]` Aturan yang ringkas jauh lebih mudah diikuti semua orang dewasa di rumah. `[jeda 0.4s]`

### [s09 · 3:13–3:36] Skrip Komunikasi Hangat untuk Pasangan, Kakek-Nenek & Pengasuh *(51 kata)*
`[diplomatis, hangat, penuh apresiasi]`  
Kuncinya, **hargai rasa sayang keluarga dulu** lalu ajak mengobrol santai **di luar jam makan**. Dengan **pasangan**, saling ingatkan pelan saat mulai panik. Kepada **kakek-nenek**, ucapkan terima kasih dan ajak kompak agar cucu makin lahap bersama Eyang. Untuk **pengasuh**, bebaskan dari **rasa takut ditegur** bila porsi bersisa, lalu **tempel jadwal di kulkas**. `[jeda 0.4s]`

### [s10 · 3:36–4:03] Matriks Sebelas Pemicu & Jembatan ke Lesson 2.3 *(54 kata)*
`[ringan, memantik rasa ingin tahu ke 2.3]`  
Seluruh **sebelas pemicu harian** dari Lesson dua titik satu dan dua titik dua terangkum dalam **matriks interaktif** di halaman bacaan. Cukup pilih **satu sampai dua situasi** paling mirip minggu ini dan pantau **daftar sapih layar tujuh hari**. `[jeda 0.3s]` Jika suasana sudah kompak namun anak tetap terasa belum lapar, kita cek di **Lesson dua titik tiga**. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Color-block Deep Teal `#0E7C64` → `s05` Off-white `#F6F7F4` → `s06` Color-block Warm Yellow `#FFF2C7` → `s07` Navy `#1A2744` → `s08` Color-block Deep Slate `#45557A` → `s09` Off-white `#F6F7F4` → `s10` Deep Navy `#0F1A30`.

### Scene `s01` · Adegan Kontras Satu Rumah: Pagi Tenang vs Sore Layar & Keliling
- **Timing & Act:** `0:00–0:23` (`23s` · frame `0–690`) · **Act 1: Layar & Kontras Satu Rumah** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual wash (Teal kiri, Coral kanan) + teks hantu `"02.2"`.
- **Komposisi & Visual Hero (`one-house-contrast.svg`):** Micro-tag `MODUL 2 · 2.2` + `logo-mark.svg`. Split 2 kartu besar (`Pagi · Meja makan tenang tanpa ponsel` dengan `illo-bowl.svg` vs `Sore · TV menyala & jalan keliling` dengan `illo-video.svg` + tanda tanya tengah `"Aturan mana yang berlaku?"`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Pagi hari di meja makan bersama Bunda aturannya tenang tanpa ponsel"` (`0:00.8`) → Sisi kiri Teal menyala tenang.
  - `Saat VO: "Sore hari di ruang tamu televisi menyala, kakek ikut menyuapi sambil jalan keliling"` (`0:06.2`) → Sisi kanan Coral + ikon TV menyala.
  - `Saat VO: "menata ulang layar, ritme meja makan, dan kekompakan seluruh pengasuh"` (`0:15.5`) → 3 chip fokus bawah pop-in urut.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:22.2–0:23.0`):** Bingkai kanan meluas terang membuka Off-white `s02`.
- **Cue Musik & SFX:** Hybrid felt piano + subtle synth pulse `0.18`; `sfx_phone_chime_soft`; `sfx_soft_whoosh`.

### Scene `s02` · Patokan Resmi Layar Sesuai Usia: WHO Tahun 2019
- **Timing & Act:** `0:23–0:50` (`27s` · frame `690–1.500`) · **Act 1** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + dot-grid Slate tint + teks hantu `"WHO 2019"`.
- **Komposisi & Visual Hero (`who-2019-screen-cards.svg`):** Slab pill Kidomido Red `"Patokan resmi screen time WHO 2019"`. Dua kartu besar sejajar (`rx: 24px`, tanpa left-border stripe):
  - **Kartu Kiri (Coral tint):** Micro-tag `WHO 2019` · `Usia < 2 tahun` → angka besar `Fredoka 700 tabular-nums`: **`0 menit`** *(screen time duduk diam)*.
  - **Kartu Kanan (Yellow tint):** Micro-tag `WHO 2019` · `Usia 2–4 tahun` → **`≤ 1 jam / hari`** *(di luar jam makan)*.
  - **Pita Bawah Teal:** `"Kesepakatan WHO, AAP & IDAI · Meja makan zona bebas layar"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "WHO tahun dua ribu sembilan belas menetapkan nol menit screen time duduk diam bagi anak di bawah dua tahun"` (`0:27.0`) → Kartu Kiri pop-in, `0 menit` berdenyut tegas.
  - `Saat VO: "usia dua sampai empat tahun, batasnya maksimal satu jam per hari dan ditempatkan di luar jam makan"` (`0:35.2`) → Kartu Kanan pop-in, `≤ 1 jam / hari` menyala.
  - `Saat VO: "meja makan zona bebas layar"` (`0:45.2`) → Pita Teal bawah mengunci penuh.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: WHO Guidelines (2019); AAP (2016, 2024); IDAI (2015)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`0:49.2–0:50.0`):** Whip-pan ke Deep Slate `s03`.
- **Cue Musik & SFX:** `sfx_wood_tick` × 3; `sfx_soft_whoosh`.

### Scene `s03` · Temuan Riset Avery Tahun 2017: Efek Televisi Latar
- **Timing & Act:** `0:50–1:15` (`25s` · frame `1.500–2.250`) · **Act 1** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Slate `#45557A` + garis gelombang latar halus + teks hantu `"TV LATAR"`.
- **Komposisi & Visual Hero (`avery-2017-bg-tv.svg`):** Slab pill Star Yellow (teks Navy) `"Temuan riset Avery et al. (2017)"`. Kiri: ilustrasi meja makan keluarga + TV latar menyala memancarkan gelombang Coral. Kanan: kartu data putih (`13 studi · n = 61.674 anak` · `7 dari 8 studi: asupan sayur & buah turun` · `"Makan bersama keluarga tidak menghilangkan efek TV latar"`) + tombol bulat **Power TV** merah-teal di kanan bawah.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "riset Avery tahun dua ribu tujuh belas menemukan"` (`0:54.5`) → Kartu data Avery pop-in di kanan.
  - `Saat VO: "televisi yang sekadar menyala di latar belakang tetap menurunkan kualitas asupan anak, terutama sayur dan buah"` (`1:00.2`) → Batang sayur & buah melandai; gelombang TV latar disorot Coral.
  - `Saat VO: "matikan televisi latar dan jauhkan semua ponsel dewasa sebelum makan dimulai"` (`1:09.2`) → Tombol **Power TV** berdenyut lalu diklik mati.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Avery, Anderson & McCullough (2017, Matern Child Nutr, 13 studi, n = 61.674); AAP (2024)` (`Poppins 22px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:14.2–1:15.0`):** Efek *classic TV power-off morph* (layar menyusut menjadi garis cahaya putih lalu padam) membuka Deep Teal tenang `s04`.
- **Cue Musik & SFX:** `1:14.2` `sfx_tv_power_off.wav` + `0.4s` *audio breath* mematikan *synth pulse* → akustik hangat murni masuk di `s04`.

### Scene `s04` · Rencana Sapih Layar Tujuh Hari Bertahap
- **Timing & Act:** `1:15–1:41` (`26s` · frame `2.250–3.030`) · **Act 2: Sapih Layar & Adaptasi** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Teal `#0E7C64` + dot-grid `#D5F1E8` (`opacity 0.14`) + teks hantu `"7 HARI"`.
- **Komposisi & Visual Hero (`wean-7day-track.svg`):** Slab pill Star Yellow (teks Navy) `"Rencana sapih layar 7 hari bertahap"`. 4 kartu tonggak putih sejajar sepanjang rel lintasan:
  1. `Hari 1–2` (`Parkir ponsel orang dewasa & matikan TV`)
  2. `Hari 3` (`Beri tahu si kecil saat suasana hati ceria`)
  3. `Hari 4–5` (`Ganti tontonan: pegang sendok & obrolan hangat`)
  4. `Hari 6–7` (`Duduk makan bersama & rayakan kemajuan kecil`)
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tempat parkir ponsel di luar ruang makan bagi semua orang dewasa, lalu matikan televisi"` (`1:22.2`) → Tonggak 1 menyala + tercentang.
  - `Saat VO: "Beri tahu si kecil saat suasana hatinya ceria"` (`1:29.5`) → Tonggak 2 tercentang.
  - `Saat VO: "memegang sendok sendiri, obrolan hangat, dan makan bersama"` (`1:33.5`) → Tonggak 3 & 4 menyala beruntun + tercentang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Penerapan Media-Free Meals AAP (2024) & IDAI (2015)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`1:40.2–1:41.0`):** Jalur lintasan memanjang menjadi sumbu grafik di Off-white `s05`.
- **Cue Musik & SFX:** Akustik hangat murni `0.18`; 4× `sfx_check_bell`; `sfx_soft_whoosh`.

### Scene `s05` · Fase Adaptasi Wajar Tiga Sampai Lima Hari Pertama
- **Timing & Act:** `1:41–2:02` (`21s` · frame `3.030–3.660`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + halo lembut Star Yellow `#FFF2C7` + teks hantu `"3–5 HARI"`.
- **Komposisi & Visual Hero (`adapt-curve-3to5.svg`):** Slab pill Navy `"Fase adaptasi wajar: hari ke-3 sampai ke-5"`. Tengah: kurva progres 7 hari berwarna Teal dengan zona lembah kuning `Hari 3–5 · Protes lebih kencang / porsi turun sementara (wajar)` lalu naik stabil `Hari 6–7`. Bawah: 3 pill Teal (`Tetap tenang`, `Akhiri sesi netral`, `Jangan nyalakan layar lagi`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tiga sampai lima hari pertama"` (`1:42.5`) → Zona lembah kuning `Hari 3–5` tersorot lembut.
  - `Saat VO: "fase adaptasi alami saat otaknya kembali fokus pada rasa dan tekstur makanan nyata"` (`1:49.5`) → Kurva naik stabil ke kanan dengan titik puncak Teal.
  - `Saat VO: "Tetap tenang, akhiri sesi secara netral, dan jangan menyalakan layar kembali"` (`1:55.5`) → 3 pill aksi bawah memantul masuk berurutan.
- **Gerak Kamera & Transisi Morfik:** Drift mengikuti kurva kiri → kanan. **Transisi keluar (`2:01.2–2:02.0`):** Zona kuning membesar menjadi Color-block Warm Yellow `s06`.
- **Cue Musik & SFX:** `sfx_wood_tick` × 3; `sfx_soft_whoosh`.

### Scene `s06` · Jam Ngantuk & Dorongan Mandiri Usia 9–18 Bulan (Teknik Dua Sendok)
- **Timing & Act:** `2:02–2:31` (`29s` · frame `3.660–4.530`) · **Act 3: Ritme Anak & Kekompakan Rumah** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Color-block Warm Yellow `#FFF2C7` + grid Star Yellow (`opacity 0.22`) + teks hantu `"9–18 BLN"`.
- **Komposisi & Visual Hero (`sleepy-and-two-spoons.svg`):** Split 2 kartu putih bersih berdampingan (`780×620px`, `rx: 24px`, tanpa left-border stripe):
  - **Kartu Kiri (Border Slate · `Jam ngantuk`):** Dial jam + `illo-moon.svg` → `"Makan mepet jam tidur bikin tubuh lelah mengunyah"`.
  - **Kartu Kanan (Border Teal · `Dorongan mandiri 9–18 bulan`):** Ilustrasi 2 sendok datar sejajar + potongan *finger food* lunak: **`Teknik dua sendok (IDAI 2015)`** (`Sendok 1: dipegang anak untuk berlatih` · `Sendok 2: dipegang orang tua bergantian`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Jadwal makan yang terlalu mepet jam tidur membuat tubuhnya terlalu lelah untuk mengunyah"` (`2:06.5`) → Kartu Kiri menyala; ikon bulan berdenyut lembut.
  - `Saat VO: "usia sembilan sampai delapan belas bulan, anak yang menepis sendok sering kali ingin makan sendiri"` (`2:13.5`) → Kartu Kanan + badge `9–18 bln` menyala Teal.
  - `Saat VO: "finger food lunak atau teknik dua sendok: satu sendok dipegang anak untuk berlatih, satu sendok dipegang orang tua bergantian"` (`2:20.5`) → Animasi dua sendok bergerak bergantian halus.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al. (2019); IDAI (2015)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`2:30.2–2:31.0`):** Iris wipe gelap Navy `#1A2744` membuka `s07`.
- **Cue Musik & SFX:** `sfx_wood_tick` × 2; `sfx_soft_whoosh`.

### Scene `s07` · Mengenali Karakter *Small Eater* yang Aktif & Sehat
- **Timing & Act:** `2:31–2:53` (`22s` · frame `4.530–5.190`) · **Act 3** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Navy `#1A2744` + radial bloom Teal & Star Yellow + teks hantu `"SMALL EATER"`.
- **Komposisi & Visual Hero (`small-eater-card.svg`):** Slab pill Star Yellow (teks Navy) `"Mengenali karakter small eater"`. Tengah: kartu besar putih bersih memadukan `illo-bowl.svg` ukuran mungil padat gizi di kiri dengan 3 indikator kesehatan di kanan (`Aktif & ceria`, `Kurva berat badan naik baik di Buku KIA`, `Porsi kecil padat gizi teratur · Tanpa paksa`). *(Nol visual neraca sDOR; disimpan untuk Lesson 4.2.)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "kapasitas perut kecil sehingga porsinya tampak sedikit"` (`2:34.2`) → Mangkuk mungil bercahaya Star Yellow muncul di kiri.
  - `Saat VO: "aktif, ceria, dan kurva berat badannya naik baik di Buku KIA"` (`2:40.2`) → Mini kurva pertumbuhan Buku KIA tergambar menanjak hijau + 2 chip tercentang.
  - `Saat VO: "porsi kecil yang padat gizi secara teratur tanpa memaksa mangkuk besar habis"` (`2:46.5`) → Pill bawah Teal menyala mantap.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics (2015) · Limited appetite / small eater sehat` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`2:52.2–2:53.0`):** Split-panel morph ke Deep Slate `s08`.
- **Cue Musik & SFX:** `sfx_check_bell`; `sfx_soft_whoosh`.

### Scene `s08` · Menyatukan Tiga Aturan Sederhana Serumah
- **Timing & Act:** `2:53–3:13` (`20s` · frame `5.190–5.790`) · **Act 3** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Slate `#45557A` + garis diagonal halus + teks hantu `"3 ATURAN"`.
- **Komposisi & Visual Hero (`rules-clash-to-3rules.svg`):** Slab pill Star Yellow (teks Navy) `"Menyatukan 3 aturan sederhana serumah"`. Kiri: blok Coral kecil `"Beda cara menyuapi"` → panah Teal → Kanan: 3 kartu aturan putih bernomor bulat Teal:
  1. `01` **`Bebas layar dan mainan saat makan`**
  2. `02` **`Tanpa paksaan, ancaman, atau iming-iming`**
  3. `03` **`Jadwal dan porsi ramah yang sama`**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "bebas layar dan mainan saat makan"` (`2:58.2`) → Kartu `01` pop-in + centang Teal.
  - `Saat VO: "tanpa paksaan, ancaman, atau iming-iming"` (`3:01.5`) → Kartu `02` pop-in + centang Teal.
  - `Saat VO: "jadwal dan porsi ramah yang sama"` (`3:05.0`) → Kartu `03` pop-in + centang Teal.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al. (2015); IDAI (2015); WHO (2023)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`3:12.2–3:13.0`):** Panel Teal meluncur ke puncak menjadi pita header di Off-white `s09`.
- **Cue Musik & SFX:** 3× `sfx_check_bell`; `sfx_soft_whoosh`.

### Scene `s09` · Skrip Komunikasi Hangat untuk Pasangan, Kakek-Nenek & Pengasuh
- **Timing & Act:** `3:13–3:36` (`23s` · frame `5.790–6.480`) · **Act 4: Komunikasi Keluarga & Matriks** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + dot-grid Slate tint + teks hantu `"KOMPAK"`.
- **Komposisi & Visual Hero (`warm-caregiver-scripts.svg`):** Pita header Teal `"Hargai rasa sayang keluarga dulu · Obrolan santai di luar jam makan"`. Tengah: 3 kartu peran sejajar (`525×580px`, `rx: 24px`, nol wajah manusia, menggunakan `illo-speech.svg` & chip peran):
  1. **Untuk pasangan:** `"Saling ingatkan pelan saat mulai panik"`
  2. **Untuk kakek & nenek:** `"Ucapkan terima kasih · Ajak kompak agar cucu makin lahap bersama Eyang"`
  3. **Untuk pengasuh:** `"Bebaskan dari rasa takut ditegur bila porsi bersisa · Tempel jadwal di kulkas"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hargai rasa sayang keluarga dulu lalu ajak mengobrol santai di luar jam makan"` (`3:14.0`) → Pita header Teal menyala hangat.
  - `Saat VO: "Dengan pasangan, saling ingatkan pelan saat mulai panik"` (`3:19.0`) → Kartu 1 memantul naik.
  - `Saat VO: "Kepada kakek-nenek, ucapkan terima kasih dan ajak kompak"` (`3:23.0`) → Kartu 2 memantul naik.
  - `Saat VO: "Untuk pengasuh, bebaskan dari rasa takut ditegur bila porsi bersisa, lalu tempel jadwal di kulkas"` (`3:28.5`) → Kartu 3 memantul naik + ikon jadwal kulkas berkilau.
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`3:35.2–3:36.0`):** Ketiga kartu mengorbit ke pusat membentuk hub `11 Pemicu` di Deep Navy `s10`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_soft_whoosh`.

### Scene `s10` · Matriks Sebelas Pemicu & Jembatan ke Lesson 2.3
- **Timing & Act:** `3:36–4:03` (`27s` · frame `6.480–7.290`) · **Act 4** · Beat 2 (Alat Bantu & Preview 2.3).
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual radial glow Teal & Star Yellow + teks hantu `"11 PEMICU"`.
- **Komposisi & Visual Hero (`matrix-11-and-bridge.svg`):** Pojok kanan atas `logo-mark.svg`. Kiri: Peta 4 klaster **`11 pemicu harian`** (`Menu & rasa`, `Oral & sensori`, `Jadwal & fisik`, `Emosi & lingkungan`) dengan cincin sorotan kuning `"Pilih 1–2 situasi paling mirip"` + chip miniatur `Daftar sapih layar 7 hari` (`illo-journal.svg`). Kanan: kartu jembatan border Star Yellow `"Berikutnya · Lesson 2.3: Sinyal lapar, batas susu & pilih-pilih makan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "sebelas pemicu harian dari Lesson dua titik satu dan dua titik dua terangkum dalam matriks interaktif"` (`3:37.5`) → Hub `11 Pemicu` & 4 klaster pop-in berurutan.
  - `Saat VO: "pilih satu sampai dua situasi paling mirip minggu ini dan pantau daftar sapih layar tujuh hari"` (`3:45.2`) → Cincin kuning menyorot 2 contoh item + chip daftar 7 hari tercentang.
  - `Saat VO: "anak tetap terasa belum lapar, kita cek di Lesson dua titik tiga"` (`3:53.5`) → Kartu jembatan Lesson 2.3 menyala tegas; hold bersih `2.5s`.
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `sfx_check_bell`; BGM swell ke `0.38` di `3:59.0` lalu *fade out* bersih di `4:03.0`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-2`)

| Klaim / Angka di Video (`sXX`) | Cocok dengan MDX (`02-02`)? | Sumber Primer |
| :--- | :--- | :--- |
| **WHO (2019):** `< 2 tahun = 0 menit` *screen time* duduk diam; `2–4 tahun = ≤ 1 jam/hari` di luar jam makan; meja makan zona bebas layar (`s02`) | 100% cocok | `who-2019-screen-time-under5`, `aap-2016-media-young-minds`, `aap-healthychildren-media-free-meals`, `idai-2015-gtm` |
| **Avery et al. (2017 · 13 studi, `n = 61.674`):** TV latar tetap menurunkan kualitas asupan anak (terutama sayur & buah) meski makan bersama keluarga (`s03`) | 100% cocok | `avery-2017-tv-meals-sr` (`PMC6866147`) |
| **Rencana Sapih Layar 7 Hari** bertahap + protes lebih kencang `3–5 hari pertama` adalah fase adaptasi alami (`s04`–`s05`) | 100% cocok | `<Checklist id="sapih-layar-7-hari">` & `<Callout>` MDX `02-02` |
| Makan mepet jam tidur bikin lelah mengunyah; usia `9–18 bulan` dorongan mandiri (**teknik dua sendok** anjuran IDAI 2015); karakter ***small eater*** aktif-sehat dengan kurva Buku KIA naik baik (`s06`–`s07`) | 100% cocok | `goday-2019-pfd-consensus`, `idai-2015-gtm`, `kerzner-2015-feeding-difficulties` |
| **3 aturan sederhana serumah** + skrip hangat pasangan, kakek-nenek, pengasuh + Matriks 11 pemicu harian (`s08`–`s10`) | 100% cocok | `<Diagram>`, `<Tabs>`, & `<ProblemSolutionMatrix />` MDX `02-02` |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-2`)
1. **Dilarang** membuka dengan kalimat rekap *"Seperti di Lesson 1.2..."* atau mengulang penjelasan *mindless eating* dan siklus tekanan dua arah dari awal.
2. **Dilarang** membocorkan pembagian peran **sDOR** (*orang tua memilih apa/kapan, anak memilih seberapa banyak*, hak eksklusif Lesson `4.2`), angka batas 30 menit (Lesson `4.1`), maupun *grazing* (Lesson `2.3`).
3. **Dilarang** menempatkan kalimat peringatan medis batas layanan dokter maupun blok daftar 3 tanda ke dokter + batas 2 minggu di akhir video (hak eksklusif `l-5-1`).
4. **Dilarang** menampilkan maskot, wajah/karakter manusia, emoji, merek komersial, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-2.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow tipis di tengah kanan, dan teks hantu `"3 ATURAN"` (`opacity 0.06`).
- **Zona Kiri (`x: 110..1020`):**
  - Micro-tag pill Teal: `MODUL 2 · 2.2`
  - Judul utama (`Fredoka 700 · 88px`, sentence case): `"Meja makan"` (`#FFFFFF`) / `"bebas layar"` (`#FCBF10`) / `"& kompak serumah"` (`#D5F1E8`)
  - Sub-pill bawah (`#FFF2C7`, `#1A2744`): `"WHO 2019 · Sapih 7 hari · 3 aturan serumah"`
- **Zona Kanan (`x: 1060..1810`):** Ponsel berikon `Power-Off` Teal + `illo-bowl.svg` hangat + papan mini `3 aturan` tercentang Teal & cincin `11 pemicu`. `logo-mark.svg` di pojok kanan atas. Nol maskot, nol wajah manusia, nol emoji.

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-02-suasana-screen-time-pengasuh.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Batas Screen Time, TV saat Makan Bersama & Sapih Layar 7 Hari` | `<Timestamp t="0:23" label="Patokan WHO 2019 & efek TV latar Avery 2017" />` | `s02`–`s03`: Batas usia & riset TV latar |
| Tepat di atas `<Checklist id="sapih-layar-7-hari">` | `<Timestamp t="1:15" label="Rencana Sapih Layar 7 Hari & adaptasi hari ke-3–5" />` | `s04`–`s05`: 4 tonggak & kurva adaptasi |
| `## 2. Suasana Emosi, Jam Ngantuk, Kemandirian & Small Eater` | `<Timestamp t="2:02" label="Jam ngantuk, teknik dua sendok 9–18 bln & small eater" />` | `s06`–`s07`: 3 ritme anak |
| `## 3. Menyamakan 3 Aturan Sederhana Serumah` | `<Timestamp t="2:53" label="3 aturan sederhana serumah & skrip hangat keluarga" />` | `s08`–`s09`: 3 aturan + 3 pihak keluarga |
| `## 4. Matriks Interaktif 11 Pemicu Harian` | `<Timestamp t="3:36" label="Cara memilih 1–2 situasi di Matriks 11 Pemicu" />` | `s10`: Alat bantu bacaan & jembatan 2.3 |
