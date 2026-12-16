# Production Brief — Lesson 4.1: Tiga Pilar Feeding Rules & Ergonomi Duduk (`l-4-1`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido — **DILARANG** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-1` · Modul 4 — Lesson `4.1`: **Tiga Pilar Feeding Rules & Ergonomi Duduk** |
| **Sumber MDX & Evidence** | [04-01-tiga-pilar-feeding-rules.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-01-tiga-pilar-feeding-rules.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C01`) · Acuan Visual: `public/videos/l-1-1/` |
| **Target Durasi** | **3:49** (`229 detik` · `6.870 frame` pada 30 fps) |
| **Jumlah Kata VO** | **502 kata** (`videos/l-4-1/vo-script.txt`) · Ritme presenter natural **~131,5 WPM** efektif (~135 WPM bicara + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO mengalir santai, hangat, dan praktis seperti pendamping orang tua berbicara di depan papan interaktif (menghilangkan kekakuan sitasi lisan seperti deretan tahun IDAI, nama *Bernard-Bonnin*, *Goday et al.*, atau *Redstone & West*); sementara panggung visual menampilkan sitasi primer lengkap (`IDAI 2015 & 2016; Bernard-Bonnin 2006`, `Goday et al. 2019`, `Redstone & West 2004; Wilson et al. 2021`), parameter durasi & batas susu khusus `≥ 12 bln`, serta blueprint detail 4 titik tumpu kursi makan `90–90–90` + *footrest* secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) agar tetap **bold kinetik, lega, anti-slide PPT, dan anti-website** |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **WAJIB BERURUTAN:** (1) Generate VO per scene **DULU** via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri – Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **DILARANG KERAS** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual **HANYA BOLEH** berbasis **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **10 scene** (`s01`–`s10`) dalam 5 Act |
| **Arc Emosi** | **Empati Praktis Maraton 50 Menit** (`s01`) → **Penyatuan 3 Pilar IDAI & Detail Baru Prosedur** (`s02–s06`) → **Ergonomi Kursi Makan 90–90–90 & 4 Titik Tumpu** (`s07–s08`) → **Berdaya Lewat Audit 3 Hari & Tanda Sp.A** (`s09–s10`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Pilar Jadwal, Prosedur Aman & Footrest** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Maraton 50 Menit & Larangan Distraksi** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Batas Stop 10–15 Menit & Sorotan Pilar 3** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Pilar Lingkungan & Prinsip Biomekanik** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Batas >30 Menit & Tanda Evaluasi Sp.A** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**  
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, TANPA garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua penanda kategori kartu memakai **ikon Lucide (stroke `2px`) dalam chip tint-100 (`56×56px` / `64×64px`)** atau **slab pill badge miring (`-2deg` s.d. `-3deg`)**. Zero merek komersial kursi makan atau perlengkapan makan.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg` — Wordmark Kidomido (`s01`, `s10`).
   - `illo-bowl.svg` — Mangkuk makan hangat & porsi kecil (`s01`, `s06`).
   - `illo-video.svg` — Motif layar/distraksi untuk larangan layar (`s05`).
   - `illo-heart.svg` — Aksen suasana makan tenang & hangat (`s05`, `s10`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-1`):**
   - `marathon-clock-50m.svg` — Jam dinding geometris dengan busur merah `0→50 mnt` & mangkuk mendingin (`s01`).
   - `three-pillars-arch.svg` — 3 kolom arsitektur geometris (Jadwal Teal, Lingkungan Slate, Prosedur Star Yellow) menopang balok "Feeding Rules IDAI" (`s02`).
   - `hunger-wave-schedule.svg` — Kurva gelombang lapar 5 puncak harian (`3× utama + 2× selingan`), ikon gelas air putih di lembah jeda, & meteran susu `500–600 mL` khusus `≥12 bln` (`s03`).
   - `mealtime-ruler-30m.svg` — Penggaris durasi makan horizontal 3 zona (`0–10 mnt` Teal, `10–15 mnt` Star Yellow stop netral, `>30 mnt` Alert Crimson tanda *inefficient oral feeding*) (`s04`).
   - `distraction-ban-grid.svg` — 4 chip ringkas larangan distraksi IDAI (TV, ponsel/gawai, mainan, jalan keliling) dengan palang diagonal Navy + ikon serbet alas makan (`s05`).
   - `solid-first-sequence.svg` — Diagram alur 4 langkah prosedur (porsi kecil bertahap → padat dulu baru minum → sendok mandiri → lap mulut di akhir) (`s06`).
   - `proximal-chain-diagram.svg` — Sketsa kursi bar tanpa pijakan berdampingan dengan diagram rantai biomekanik vertikal 4 simpul (Panggul → Batang Tubuh → Kepala → Kontrol Rahang) (`s07`).
   - `highchair-4points-blueprint.svg` — Blueprint flat-vector kursi makan polos tanpa merek dengan panduan sudut `90–90–90` dan 4 titik tumpu bernomor `1–4` (sandaran tegak, ganjal handuk panggul, meja setinggi siku–dada bawah, *footrest* rata) (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `clock`, `calendar`, `droplets`, `milk`, `timer`, `tv`, `smartphone`, `footprints`, `utensils`, `sparkles`, `armchair`, `shield-check`, `check-circle-2`, `stethoscope`, `arrow-right`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca — Putri) | Catatan |
| :--- | :--- | :--- |
| **feeding rules** | *"fi-ding ruls"* | Lancar natural, bukan dieja kaku |
| **i-de-a-i** *(on-screen: IDAI)* | *"i-de-a-i"* | Ditulis fonetik di `vo-script.txt` untuk TTS |
| **solid first fluid last** | *"so-lid fers flu-id last"* | Jeda mikro antar frasa |
| **footrest** | *"fut-rest"* | Setelah *"penopang kaki atau"* |
| **Schedule Builder** | *"ske-jul bil-der"* | Nama widget interaktif di halaman kursus |
| **Division of Responsibility** | *"di-vi-syen of res-pon-si-bi-li-ti"* | Natural di penutup menuju Lesson 4.2 |
| **high chair** *(on-screen)* | Di VO disebut *"kursi makan"* agar natural | Di grafis layar ditulis `Kursi Makan (High Chair)` |
| **Bernard-Bonnin / Goday et al. / Pediatric Feeding Disorder / Redstone & West / proximal stability** *(on-screen)* | Tampil lengkap pada kartu bukti, kutipan, & sitasi layar | Tidak dibacakan kaku di VO agar narasi mengalir hangat layaknya presenter |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang hangat, luwes, terstruktur, dan membebaskan stres — terasa seperti sahabat praktisi yang berdiri di samping papan visual interaktif sambil ikut menata meja makan bersama Bunda dan Ayah (tanpa nada kaku seperti membacakan jurnal atau deretan tahun studi).
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~131,5 WPM efektif** (~135 WPM bicara + jeda antar-scene) — santai dan renyah; melambat sejenak (~124 WPM) saat menekankan batas susu khusus batita satu tahun ke atas `lima ratus sampai enam ratus mililiter` (`s03`), patokan `tiga puluh menit` vs `sepuluh sampai lima belas menit` (`s04`), serta alur biomekanik stabilitas panggul–rahang (`s07`).
- **Dinamika Emosi:**
  - `s01`: Hangat, empatik, senyum tipis penuh pengertian (*"maraton lima puluh menit keliling ruang tamu"*).
  - `s02–s06`: Mengalir, ritmis, memandu mata ke layar (*"Rujukan lengkapnya bisa Bunda dan Ayah lihat di layar"*), lega saat menyebut *"porsi kecil"* dan *"hanya setelah selesai makan"*.
  - `s07–s08`: Logis, akrab, membebaskan (*"Tak perlu beli kursi bermerek mahal"*).
  - `s09–s10`: Praktis, menenangkan, mendorong aksi ringan 3 hari dan tegas hati-hati pada tanda rujukan Sp.A.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`) — `Putri – Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-4-1/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-4-1/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci (JANGAN LOMPAT!):** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang hangat, natural, luwes, dan menenangkan stres di meja makan seperti presenter parenting tepercaya yang berbicara di depan layar interaktif untuk Bunda dan Ayah. Jaga tempo bicara nyaman sekitar 133 sampai 135 kata per menit dengan jeda bernapas alami antar-paragraf—hindari nada kaku seperti membaca makalah ilmiah. Pelankan sedikit dan perjelas saat menyebut batas susu lima ratus sampai enam ratus mililiter khusus satu tahun ke atas, durasi maksimal tiga puluh menit, dan aturan berhenti tenang sepuluh sampai lima belas menit. Eja i-de-a-i secara natural dan lancar. Lafalkan feeding rules, solid first fluid last, footrest, Schedule Builder, dan Division of Responsibility dengan jernih dan mengalir."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Calm Practical Rhythm* — **98–104 BPM**, *warm acoustic marimba* + *felt piano* lembut + *plucked acoustic guitar* ringan + *shaker* sangat halus (suasana pagi yang rapi di ruang makan keluarga).
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Act (`0:18`, `1:26`, `2:14`, `3:02`) & Outro (`3:44–3:49`):** Naik lembut ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s07` (prinsip biomekanik postur):** Sederhanakan perkusi agar penjelasan rantai stabilitas tubuh terasa jernih dan fokus.

### Palet SFX Mikro Halus
- `sfx-clock-tick-soft.wav` — 3 detak jarum jam lembut lalu berhenti saat maraton 50 menit dibuka (`s01`, `-21 dB`).
- `sfx-wood-pop.wav` — Ketukan marimba hangat untuk munculnya 3 pilar, kartu prosedur, dan 4 titik tumpu (`-18 dB`).
- `sfx-water-drop.wav` — Tetesan air jernih tunggal saat ikon air putih di sela jadwal muncul (`s03`, `-20 dB`).
- `sfx-timer-chime.wav` — Denting pengatur waktu halus (bukan alarm keras!) pada tanda `10–15 mnt` dan `30 mnt` (`s04`, `-18 dB`).
- `sfx-stamp-soft.wav` — Klik datar halus saat palang larangan distraksi mengunci (`s05`, `-19 dB`).
- `sfx-snap-lock.wav` — Klik ergonomis lembut saat 4 titik tumpu *high chair* terkunci pas (`s07–s08`, `-17 dB`).
- `sfx-check-bell.wav` — Denting hangat saat item audit 3 hari tercentang (`s09`, `-16 dB`).
- `sfx-soft-whoosh.wav` — Sapuan angin sangat halus untuk setiap transisi morfik (`-22 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik 100% (502 kata) karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-1/vo-script.txt).

### [s01 · 0:00–0:18] Pembuka — Maraton 50 Menit vs Struktur Meja Makan *(40 kata)*
`[hangat, empatik, senyum ringan]`  
Bunda dan Ayah, pernah merasakan satu mangkuk makan siang berubah jadi **maraton lima puluh menit** keliling ruang tamu? Badan pegal, makanan dingin, hati pun cemas. `[jeda 0.4s]` Selamat datang di **Modul empat**. Sering kali masalahnya bukan pada resep, melainkan **struktur meja makan**. `[jeda 0.4s]`

### [s02 · 0:18–0:36] Peta Utuh 3 Pilar Feeding Rules IDAI *(39 kata)*
`[presenter jernih, terstruktur]`  
Istilah **feeding rules** sering hanya diingat sepotong: pokoknya jangan lebih dari tiga puluh menit. `[jeda 0.3s]` Padahal panduan resmi **Ikatan Dokter Anak Indonesia** menyusunnya utuh dalam **tiga pilar**: **Jadwal**, **Lingkungan**, dan **Prosedur**. Rujukan lengkapnya bisa Bunda dan Ayah lihat di layar. `[jeda 0.4s]`

### [s03 · 0:36–1:02] Pilar #1 Jadwal — Penyatuan Ritme Lapar & Batas Susu *(58 kata)*
`[tenang, teratur, jelas pada angka]`  
**Pilar pertama, Jadwal**. Di sini kita menyatukan ritme dari **Modul satu dan dua**: **tiga kali makan utama** dan **dua kali selingan** terjadwal sesuai usia. `[jeda 0.3s]` Di sela jadwal, berikan hanya **air putih** agar lambung sempat kosong dan lapar alami muncul. `[penekanan lembut, sedikit lebih pelan]` Khusus batita usia **satu tahun ke atas**, jaga susu tetap di kisaran **lima ratus sampai enam ratus mililiter** sehari. `[jeda 0.4s]`

### [s04 · 1:02–1:27] Garis Waktu 30 Menit & Aturan Stop Netral 10–15 Menit *(56 kata)*
`[tegas lembut, meyakinkan]`  
Kunci penting Pilar Jadwal adalah batas sesi makan **maksimal tiga puluh menit**. Konsensus ahli makan anak menetapkan durasi **lebih dari tiga puluh menit** sebagai tanda sesi makan **tidak lagi efisien**. `[jeda 0.3s]` Bila si kecil menutup mulut atau menolak, tawarkan kembali secara **netral** tanpa memaksa, lalu **akhiri tenang** setelah **sepuluh sampai lima belas menit** bila ia tetap menolak. `[jeda 0.4s]`

### [s05 · 1:27–1:48] Pilar #2 Lingkungan — Meja Tenang Bebas Distraksi *(45 kata)*
`[hangat, bersih, artikulasi rapi]`  
**Pilar kedua, Lingkungan**. Menyatukan langkah bebas layar dari **Modul dua**, panduan **i-de-a-i** menekankan suasana **netral menyenangkan** dan **makan bersama di meja** bebas televisi, ponsel, mainan, atau jalan keliling. `[jeda 0.3s]` Siapkan **alas makan** sejak awal supaya kita rileks bila berantakan, dan jangan jadikan makanan **hadiah atau hukuman**. `[jeda 0.4s]`

### [s06 · 1:48–2:15] Pilar #3 Prosedur — Detail Baru yang Bikin Anak Merasa Mampu *(60 kata)*
`[praktis, ringan, solutif]`  
**Pilar ketiga, Prosedur**, membawa empat detail praktis yang langsung terasa di meja makan. Sajikan **porsi kecil** dulu agar si kecil merasa mampu, lalu tambah bila masih mau. `[jeda 0.3s]` Utamakan **makanan padat sebelum minum**, atau **solid first fluid last**, supaya lambung tak keburu penuh cairan. Dorong **makan mandiri** sesuai usia, dan **bersihkan mulutnya hanya setelah selesai makan** agar ritme mengunyah tidak terputus. `[jeda 0.4s]`

### [s07 · 2:15–2:38] Ergonomi Kursi Makan & Prinsip Biomekanik Postur *(51 kata)*
`[logis, hangat, memandu diagram]`  
Kini cek posisi duduk di **kursi makan**. Bayangkan makan di **kursi bar tinggi tanpa pijakan kaki**, pasti cepat pegal dan sulit fokus mengunyah. `[jeda 0.3s]` Prinsip biomekanik menunjukkan, saat **panggul dan tubuh bagian tengah** duduk stabil, kerja **rahang, bibir, dan lidah** jadi jauh lebih efisien dan aman, seperti alur di sisi kanan layar. `[jeda 0.4s]`

### [s08 · 2:38–3:03] 4 Titik Tumpu 90–90–90 Tanpa Kursi Mahal *(54 kata)*
`[membebaskan, sangat praktis]`  
Tak perlu beli kursi bermerek mahal. Cek **empat titik tumpu** posisi duduk tegak **sembilan puluh derajat** di layar: **punggung tegak** dan kepala netral menghadap depan; **panggul mantap**, ganjal gulungan handuk bersih bila kursi longgar; **tinggi meja** sejajar siku sampai dada bawah; serta pasang **penopang kaki atau footrest** yang rata agar telapak kaki menapak mantap. `[jeda 0.4s]`

### [s09 · 3:03–3:30] Coba di Rumah (Audit 3 Hari) & Batas Rujukan Sp.A *(60 kata)*
`[mendorong aksi ringan, lalu tegas hati-hati pada tanda klinis]`  
Tiga hari ini, susun jadwal seragam di **Schedule Builder** agar semua pengasuh satu suara, periksa **footrest**, serta latih **padat dulu baru minum** dan **lap mulut di akhir sesi**. `[jeda 0.3s]` Bila rutinitas sudah konsisten **satu sampai dua minggu** tetapi si kecil tetap butuh **lebih dari tiga puluh menit** setiap makan, cepat lelah mengunyah, atau mudah tersedak, segera diskusikan dengan **dokter spesialis anak**. `[jeda 0.4s]`

### [s10 · 3:30–3:49] Penutup & Jembatan ke Lesson 4.2 *(39 kata)*
`[hangat, optimis, memberdayakan]`  
Rangka meja makan kini kokoh, Bunda dan Ayah. Di **Lesson empat titik dua**, kita isi jiwanya lewat **Division of Responsibility** dan **Protokol Tujuh Langkah** agar emosi di meja makan makin tenang. Yuk susun jadwal dan kerjakan kuis di bawah! `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### Scene `s01` — Pembuka: Maraton 50 Menit vs Struktur Meja Makan
- **Timing & Durasi + Act/Beat:** `0:00–0:18` (`18s` · frame `0–540`) · **Act 1: Empati & Peta 3 Pilar** · Beat 1 (Pembuka Modul 4).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.14`, kanan bawah).
  3. Lapisan Kedalaman: Angka hantu `"04.1"` (`Fredoka 700 tabular-nums`, `360px`, putih `opacity 0.05`, kanan belakang).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 72px`): pill `MODUL 4 · LESSON 4.1` + `logo-mark.svg` (kanan atas). Kiri (`x: 120..820`): `marathon-clock-50m.svg` berdampingan dengan `illo-bowl.svg` yang garis uapnya meredup (makanan mendingin). Kanan (`x: 880..1800`): headline kinetik & slab pill miring.
- **Visual Hero:** Jam dinding flat-vector Navy-Offwhite dengan sektor merah `#FF5757` menyapu cepat `0 → 50 mnt` (`tabular-nums`), garis lintasan putus-putus berputar mengelilingi mangkuk (simbol maraton ruang tamu tanpa wajah manusia). Lalu sektor merah diredam oleh bingkai Teal persegi bersih bertuliskan `"Struktur Meja Makan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "maraton lima puluh menit"` (`0:03.0`) → Sektor merah jam menyapu ke `50 mnt`, angka `50 MNT` memantul.
  - `Saat VO: "Selamat datang di Modul empat"` (`0:09.8`) → Badge `MODUL 4 · TATALAKSANA PRAKTIS DI RUMAH` menyala Teal.
  - `Saat VO: "bukan pada resep, melainkan struktur meja makan"` (`0:13.2`) → Slab pill miring `-2.5deg` Teal `#12977A` menghantam ringan: `"Kunci Pertama: Struktur Meja Makan"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah slab Teal muncul 2 tag pratinjau tipis secara *progressive reveal*: `3 Pilar Feeding Rules IDAI` · `Ergonomi High Chair 90–90–90` — memetakan arah Lesson `4.1` seketika tanpa memperpanjang pembuka VO dan tetap menyisakan ruang gelap yang lega.
- **Sitasi Mikro di Layar:** Tidak ada (pembuka empatik Modul 4).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:17.2–0:18.0`):** Lingkar jam dinding membesar menjadi **sapuan iris melingkar** Off-white `#F6F7F4` yang membuka panggung terang `s02`.
- **Cue Musik & SFX:** `0:00` BGM `0.32` → duck `0.18` di `0:00.6`. `0:03.0` `sfx-clock-tick-soft.wav`; `0:13.2` `sfx-wood-pop.wav`; `0:17.2` `sfx-soft-whoosh.wav`.

### Scene `s02` — Peta Utuh 3 Pilar Feeding Rules IDAI
- **Timing & Durasi + Act/Beat:** `0:18–0:36` (`18s` · frame `540–1080`) · **Act 1** · Beat 2 (Atribusi IDAI 2015 & 2016 + 3 Pilar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2` (`spacing 36px`).
  3. Lapisan Kedalaman: Teks hantu `"3 PILAR"` (`Fredoka 700`, `320px`, Navy `opacity 0.05`, pusat atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 92px`): judul slab miring `-2deg` Navy `"Tiga Pilar Feeding Rules IDAI"`. Tengah (`y: 230..850`): `three-pillars-arch.svg` — 3 kolom kartu putih tinggi (`lebar 500px`, gap `50px`, tanpa left-border stripe) dengan chip ikon Lucide `64×64px` di bagian atas tiap pilar.
- **Visual Hero (`three-pillars-arch.svg`):**
  - Balok atas pemersatu Navy `#1A2744`: `"Bukan Sekadar 'Maks 30 Menit' — Tapi 3 Pilar Utuh"` (pill merah tipis `"30 mnt saja?"` dicoret halus di awal lalu meluas ke 3 kolom).
  - **Pilar 1 (chip `#D5F1E8`, ikon `calendar`):** **`01 · JADWAL`** — *Lapar alami & batas 30 mnt*.
  - **Pilar 2 (chip `#E8EBF2`, ikon `utensils`):** **`02 · LINGKUNGAN`** — *Netral, meja makan, nol distraksi*.
  - **Pilar 3 (chip `#FFF2C7`, ikon `sparkles`):** **`03 · PROSEDUR`** — *Porsi kecil, padat dulu, mandiri*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "hanya diingat sepotong: pokoknya jangan lebih dari tiga puluh menit"` (`0:20.0`) → Hanya potongan kecil `"≤ 30 mnt"` muncul sendiri, lalu membuka menjadi struktur penuh.
  - `Saat VO: "Ikatan Dokter Anak Indonesia menyusunnya utuh dalam tiga pilar: Jadwal, Lingkungan, dan Prosedur"` (`0:24.8–0:31.0`) → Ketiga kolom pilar memantul naik berurutan (`stagger 0.35s`).
  - `Saat VO: "Rujukan lengkapnya bisa Bunda dan Ayah lihat di layar"` (`0:31.5`) → Lencana atribusi Slate di balok atas menyala rapi: **`IDAI (2015, 2016) · UKK NPM IDAI · Bernard-Bonnin (2006)`**.
- **Detail Visual di Luar VO (Balanced Presentation):** Seluruh detail bibliografi yang sengaja dilepas dari VO hadir jernih di balok pemersatu dan kaki kartu lewat *spotlight* lembut: **`IDAI: Hanindita dkk. (2015); Galuh & Prawitasari (2016); UKK NPM IDAI; Bernard-Bonnin (2006), Can Fam Physician`** — menjaga kredibilitas ilmiah tinggi sekaligus membuat telinga penonton nyaman.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (Hanindita dkk., 2015; Galuh & Prawitasari, 2016) · UKK NPM IDAI · Bernard-Bonnin, 2006"` — tampil `0:31.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`0:35.2–0:36.0`):** Pilar `01 · JADWAL` meluncur ke tengah dan membesar penuh berubah warna menjadi panggung gelap Navy `s03`.
- **Cue Musik & SFX:** BGM `0.19`. `0:28.5`, `0:29.3`, `0:30.1` 3 ketukan `sfx-wood-pop.wav`; `0:35.2` `sfx-soft-whoosh.wav`.

### Scene `s03` — Pilar #1 Jadwal: Penyatuan Ritme Lapar & Batas Susu
- **Timing & Durasi + Act/Beat:** `0:36–1:02` (`26s` · frame `1080–1860`) · **Act 2: Bedah 3 Pilar IDAI** · Beat 1 (Penyatuan Pilar Jadwal dari Modul 1–2).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Grid Teknis: Garis jam vertikal tipis Slate `#45557A` (`opacity 0.20`).
  3. Lapisan Kedalaman: Angka hantu `"#01"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`, kiri atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 80px`): slab pill miring `-2deg` Teal `"PILAR 1 · JADWAL TERSTRUKTUR"`. Tengah-atas (`y: 200..570`): `hunger-wave-schedule.svg` (grafik gelombang lapar 5 titik harian). Bawah (`y: 620..880`): 2 kartu instrumen berdampingan (kiri: Air Putih di Sela Jadwal; kanan: Susu Khusus Batita `≥12 Bln`).
- **Visual Hero (`hunger-wave-schedule.svg`):**
  - Kurva bezier Teal bercahaya dengan 5 puncak berlabel `tabular-nums`: `Makan 1`, `Selingan 1`, `Makan 2`, `Selingan 2`, `Makan 3` (total `3× Utama + 2× Selingan`, bagian dari rentang `3–4× + 1–2×` Leaflet IDAI 2018).
  - Lembah di antara puncak memunculkan ikon tetesan air putih (`droplets`, chip `#D5F1E8`) dan pengingat ringkas `"Penyatuan Ritme Modul 1–2 · Cegah Grazing"`.
  - Kartu kanan beraksen Star Yellow `#FCBF10`: ikon `milk` + angka besar `Fredoka 700 tabular-nums`: **`500–600 mL/hari`** (`2–3×/hari`) dengan **badge tegas `KHUSUS BATITA ≥ 12 BULAN`** *(bukan bayi `< 12 bulan`)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tiga kali makan utama dan dua kali selingan terjadwal"` (`0:41.5`) → 5 titik puncak kurva menyala berurutan dari kiri ke kanan.
  - `Saat VO: "hanya air putih agar lambung sempat kosong"` (`0:48.5`) → Tetesan air muncul di lembah kurva; kartu kiri menyala bersih.
  - `Saat VO: "Khusus batita usia satu tahun ke atas... lima ratus sampai enam ratus mililiter sehari"` (`0:54.5`) → Kartu kanan menyala kuning terang dengan badge `KHUSUS ≥ 12 BLN` dan counter `500–600 mL`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di puncak kurva muncul penanda rentang penyelarasan mikro `Bagian dari rentang IDAI 3–4× utama + 1–2× selingan (Lesson 3.2)`, sementara Kartu Kanan menambahkan rincian frekuensi **`2–3×/hari (IDAI 2015)`** + pengingat kecil **`Selaras Lesson 1.2 & 2.3 · Tidak berlaku untuk bayi < 12 bln`** — memperjelas pagar klinis tanpa membuat VO padat.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016, Leaflet MPASI 2018)"` — tampil `0:41.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Pan mikro kiri → kanan `x: +14px → -14px`. **Transisi keluar (`1:01.2–1:02.0`):** Sumbu waktu horizontal di dasar kurva menebal dan meluas ke atas menjadi **penggaris durasi 0–30 menit** di panggung Slate `s04`.
- **Cue Musik & SFX:** BGM `0.18`. `0:41.5` `sfx-wood-pop.wav`; `0:48.5` `sfx-water-drop.wav`; `0:54.5` `sfx-wood-pop.wav`; `1:01.2` `sfx-soft-whoosh.wav`.

### Scene `s04` — Garis Waktu 30 Menit & Aturan Stop Netral 10–15 Menit
- **Timing & Durasi + Act/Beat:** `1:02–1:27` (`25s` · frame `1860–2610`) · **Act 2** · Beat 2 (Batas 30 Menit Goday 2019 + Stop 10–15 Menit IDAI).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Tekstur: Garis penggaris milimeter tipis putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Angka hantu `"30:00"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`, pusat).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 90px`): judul putih + pill kuning `"GARIS WAKTU SATU SESI MAKAN"`. Tengah (`y: 260..540`): `mealtime-ruler-30m.svg` memanjang `x: 120..1800`. Bawah (`y: 590..870`): 2 kartu bukti putih berdampingan (kiri: Konsensus PFD Goday 2019; kanan: Aturan Stop Netral IDAI 10–15 menit).
- **Visual Hero (`mealtime-ruler-30m.svg`):**
  - Bilah waktu bersegmen 3 warna dengan penanda jarum bergerak halus:
    - **`0–10 mnt` (Teal `#12977A`):** Mulai santai & tawarkan netral.
    - **`10–15 mnt` (Star Yellow `#FCBF10`):** Titik keputusan — akhiri tenang bila konsisten menolak.
    - **`> 30 mnt` (Alert Crimson `#D93B3B`):** Zona merah — *Inefficient Oral Feeding* (Goday et al., 2019).
  - Kartu kiri (chip `#FDECEC`, ikon `timer`): **`> 30 Menit = Inefficient Oral Feeding`** *(Konsensus 15 Pakar Multidisiplin PFD · Goday et al., 2019, JPGN)*.
  - Kartu kanan (chip `#FFF2C7`, ikon `shield-check`): **`Stop Netral di 10–15 Menit`** *(Tawarkan ulang tanpa bujuk/paksa; akhiri bila tetap menolak · IDAI 2015 & 2016)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "batas sesi makan maksimal tiga puluh menit"` (`1:04.5`) → Penggaris terisi hingga garis tegas `30 MNT`.
  - `Saat VO: "Konsensus ahli makan anak menetapkan durasi lebih dari tiga puluh menit sebagai tanda sesi makan tidak lagi efisien"` (`1:08.5`) → Zona merah `> 30 mnt` berdenyut lembut; kartu kiri Goday et al. (2019) muncul.
  - `Saat VO: "tawarkan kembali secara netral tanpa memaksa, lalu akhiri tenang setelah sepuluh sampai lima belas menit"` (`1:17.5`) → Penanda kuning `10–15 MNT` terkunci; kartu kanan IDAI menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menyampaikan inti konsensus dengan lugas tanpa mengeja nama peneliti/jurnal, Kartu Kiri menampilkan sitasi & kutipan mikro resmi **`Goday et al. (2019), JPGN · Konsensus 15 Pakar PFD: "prolonged mealtime duration (>30 minutes) = inefficient oral feeding"`** serta catatan mikro Kartu Kanan **`30 mnt = maks bila aktif makan; 10–15 mnt = stop tenang bila tetap tolak (IDAI 2015 & 2016)`** — menuntaskan salah kaprah umum secara visual.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Goday et al., 2019 (JPGN, PMC6314510, 15 pakar PFD) & IDAI (2015, 2016)"` — tampil `1:08.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`1:26.2–1:27.0`):** Bilah garis waktu horizontal terbelah dari tengah ke atas-bawah seperti tirai membuka ruang makan terang Off-white `s05`.
- **Cue Musik & SFX:** BGM `0.18`, swell singkat `0.28` di `1:26.2`. `1:09.0` & `1:19.0` `sfx-timer-chime.wav`; `1:26.2` `sfx-soft-whoosh.wav`.

### Scene `s05` — Pilar #2 Lingkungan: Meja Tenang Bebas Distraksi
- **Timing & Durasi + Act/Beat:** `1:27–1:48` (`21s` · frame `2610–3240`) · **Act 2** · Beat 3 (Pilar Lingkungan IDAI 2015 & 2016 — Penyatuan Bebas Layar).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Latar: Bidang lengkung lembut Slate tint `#E8EBF2` di kanan (`opacity 0.70`).
  3. Lapisan Kedalaman: Angka hantu `"#02"` (`Fredoka 700 tabular-nums`, `340px`, Navy `opacity 0.05`, kiri bawah).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 80px`): slab pill miring `-2deg` Slate `"PILAR 2 · LINGKUNGAN TENANG"`. Kiri (`x: 110..740`): 2 kartu positif (Suasana Netral + Makan Bersama Keluarga; Serbet Alas Makan + Bukan Hadiah/Hukuman). Kanan (`x: 800..1810`): `distraction-ban-grid.svg` (grid 2×2 ikon larangan distraksi berpalang diagonal Navy).
- **Visual Hero (`distraction-ban-grid.svg`):**
  - **Sisi Kiri (2 kartu putih, chip `#D5F1E8`):**
    1. Ikon `illo-heart.svg` — **`Suasana Netral & Makan Bersama di Meja`** *(Menyatukan langkah bebas layar Modul 2)*.
    2. Ikon `sparkles` — **`Siapkan Serbet / Alas Makan`** + tag Coral dicoret `"Bukan Hadiah / Hukuman"`.
  - **Sisi Kanan (4 chip putih berpalang diagonal Navy `#1A2744` & aksen `#FFE4E0`):** `Televisi` (`tv`), `Ponsel / Layar` (`smartphone`), `Mainan` (`sparkles`), `Jalan Keliling` (`footprints`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "suasana netral menyenangkan dan makan bersama di meja"` (`1:31.5`) → Kartu kiri atas memantul hangat.
  - `Saat VO: "bebas televisi, ponsel, mainan, atau jalan keliling"` (`1:35.8–1:39.2`) → 4 chip larangan kanan terpalang berurutan sinkron per item (`stagger 0.3s`).
  - `Saat VO: "alas makan sejak awal ... hadiah atau hukuman"` (`1:40.5`) → Kartu kiri bawah menyala; tag hadiah/hukuman dicoret rapi.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah chip `Jalan Keliling` muncul catatan keamanan mikro `Gendong keliling / naik sepeda = konsentrasi kunyah pecah + risiko tersedak`, dan di bawah tag `Bukan Hadiah / Hukuman` tampil penjelas ringkas `Hindari barter suapan dengan camilan manis/tontonan (IDAI 2015 & 2016)` — *progressive reveal* tanpa memenuhi kartu.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015: GTM pada Batita; 2016: Sulit Makan pada Bayi dan Anak)"` — tampil `1:33.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `x: 0 → -12px`. **Transisi keluar (`1:47.2–1:48.0`):** Ikon serbet alas makan di kiri bawah membentang lebar ke kanan berubah warna menjadi **kanvas Deep Teal `#0E7C64`** di `s06`.
- **Cue Musik & SFX:** BGM `0.19`. 4 ketukan halus `sfx-stamp-soft.wav` sinkron larangan; `1:41.0` `sfx-wood-pop.wav`; `1:47.2` `sfx-soft-whoosh.wav`.

### Scene `s06` — Pilar #3 Prosedur: Detail Baru yang Bikin Anak Merasa Mampu
- **Timing & Durasi + Act/Beat:** `1:48–2:15` (`27s` · frame `3240–4050`) · **Act 2** · Beat 4 (Pilar Prosedur IDAI 2015 & 2016 — Bintang Baru).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Deep Teal `#0E7C64`.
  2. Tekstur: Dot-grid halus putih (`opacity 0.08`, spacing `44px`).
  3. Lapisan Kedalaman: Angka hantu `"#03"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`, kanan atas).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 80px`): slab pill miring `-2deg` Star Yellow `#FCBF10` (teks Navy) `"PILAR 3 · PROSEDUR TEKNIS"`. Tengah (`y: 220..860`): `solid-first-sequence.svg` — grid 2×2 kartu putih bersih (`780×280px`, gap `40px`, tanpa left-border stripe) dengan angka urutan `1–4` di chip tint-100.
- **Visual Hero (`solid-first-sequence.svg`):**
  1. **Kartu 1 (chip `#FFF2C7`, `illo-bowl.svg` ukuran mini):** **`1. Porsi Kecil Bertahap`** — *Ramah di mata anak; tambah bila masih mau*.
  2. **Kartu 2 (chip `#D5F1E8`, ikon mangkuk → gelas):** **`2. Solid First, Fluid Last`** — *Makanan padat dulu, minum utama di akhir*.
  3. **Kartu 3 (chip `#E8EBF2`, ikon `utensils`):** **`3. Dorong Makan Mandiri`** — *Pegang sendok / finger food meski berantakan*.
  4. **Kartu 4 (chip `#FFE4E0`, ikon `sparkles`):** **`4. Lap Mulut Setelah Selesai`** — *Jangan lap tiap suapan agar ritme kunyah utuh*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "porsi kecil dulu ... tambah bila masih mau"` (`1:53.0`) → Kartu 1 memantul dengan ilustrasi porsi kecil + tanda `+` halus.
  - `Saat VO: "makanan padat sebelum minum, atau solid first fluid last"` (`1:59.0`) → Kartu 2 menyala; panah menghubungkan ikon padat ke gelas minum.
  - `Saat VO: "Dorong makan mandiri sesuai usia"` (`2:05.5`) → Kartu 3 memantul masuk.
  - `Saat VO: "bersihkan mulutnya hanya setelah selesai makan"` (`2:08.5`) → Kartu 4 menyala kuning-tegas dengan badge `"Setelah Selesai Saja"`.
- **Detail Visual di Luar VO (Balanced Presentation):** Tiap kartu menyertakan *micro-nuance* klinis IDAI (2015 & 2016) yang tampil halus setelah judul: Kartu 2 menambahkan `Seteguk air secukupnya boleh bila perlu membasahi tenggorokan`, Kartu 4 menambahkan `Lap tiap suapan mengganggu kenyamanan sensori mulut`, melengkapi praktik lapangan tanpa memperpanjang kalimat VO.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#D5F1E8`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (Galuh & Prawitasari, 2016; Hanindita dkk., 2015)"` — tampil `1:52.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`2:14.2–2:15.0`):** Keempat kartu prosedur menyusut sejajar membentuk **siluet sandaran & dudukan kursi** yang menukik ke panggung gelap Navy `s07`.
- **Cue Musik & SFX:** BGM `0.19`, swell halus `0.28` di `2:14.2`. 4 ketukan `sfx-wood-pop.wav`; `2:14.2` `sfx-soft-whoosh.wav`.

### Scene `s07` — Ergonomi Kursi Makan & Prinsip Biomekanik Postur
- **Timing & Durasi + Act/Beat:** `2:15–2:38` (`23s` · frame `4050–4740`) · **Act 3: Ergonomi Duduk 90–90–90** · Beat 1 (Analogi Kursi Bar & *Proximal Stability* Redstone & West 2004).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kanan) + Slate `#5B6B8F` (`opacity 0.16`, kiri).
  3. Lapisan Kedalaman: Teks hantu `"POSTUR"` (`Fredoka 700`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow `"ERGONOMI KURSI MAKAN · PRINSIP BIOMEKANIK"`. Kiri (`x: 110..860`): kartu analogi kursi bar tinggi tanpa pijakan kaki (tanpa left-border stripe). Kanan (`x: 920..1810`): `proximal-chain-diagram.svg` — rantai 4 simpul vertikal bercahaya dari bawah ke atas.
- **Visual Hero (`proximal-chain-diagram.svg`):**
  - **Kiri (Kartu Analogi, chip `#FFE4E0`):** Sketsa bersih kursi bar tinggi tanpa pijakan yang sedikit bergoyang — **`Kaki Menggantung → Cepat Pegal & Sulit Fokus Mengunyah`**.
  - **Kanan (Rantai *Proximal Stability*, 4 kapsul terhubung panah naik):**
    - `4. Kontrol Rahang, Bibir & Lidah` (puncak Teal `#12977A`) ↑
    - `3. Stabilitas Kepala` ↑
    - `2. Keselarasan Batang Tubuh` ↑
    - `1. Stabilitas Panggul` (dasar Star Yellow `#FCBF10`) — berlabel *"Proximal Stability → Distal Mobility"*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "kursi bar tinggi tanpa pijakan kaki, pasti cepat pegal"` (`2:18.5`) → Kartu analogi kursi bar kiri muncul & bergoyang halus.
  - `Saat VO: "Prinsip biomekanik menunjukkan, saat panggul dan tubuh bagian tengah duduk stabil"` (`2:24.5`) → Label sumber `Redstone & West (2004)` menyala rapi; simpul 1–3 menyala naik.
  - `Saat VO: "kerja rahang, bibir, dan lidah jadi jauh lebih efisien dan aman, seperti alur di sisi kanan layar"` (`2:29.5`) → Simpul 4 (`Kontrol Rahang, Bibir & Lidah`) menyala Teal penuh.
- **Detail Visual di Luar VO (Balanced Presentation):** Di saat VO menjelaskan alur biomekanik secara lugas tanpa menyebut nama peneliti, panel kanan memunculkan kutipan mikro & nuansa bukti secara bertahap: **`Redstone & West (2004), Pediatr Nurs: "Better head stability → improved jaw control"`** + chip jujur **`Prinsip Kontrol Postur (Wilson et al., 2021 · adaptasi ergonomi harian, bukan klaim RCT tunggal)`** — presisi akademik sekaligus patuh penuh pada guardrail medis.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: Prinsip kontrol postur makan Redstone & West, 2004 (PMID 15185730) & Wilson et al., 2021 (PMC8585681)"` — tampil `2:24.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.00 → 1.02`. **Transisi keluar (`2:37.2–2:38.0`):** 4 simpul rantai kanan bergeser ke kiri dan menyambung menjadi **blueprint struktural kursi makan** di kanvas terang `s08`.
- **Cue Musik & SFX:** BGM `0.17` (perkusi lebih tipis untuk fokus). `2:25.0` 4 klik naik `sfx-snap-lock.wav`; `2:37.2` `sfx-soft-whoosh.wav`.

### Scene `s08` — 4 Titik Tumpu 90–90–90 Tanpa Kursi Mahal
- **Timing & Durasi + Act/Beat:** `2:38–3:03` (`25s` · frame `4740–5490`) · **Act 3** · Beat 2 (Panduan Praktis 4 Titik Tumpu `90–90–90` + *Footrest* Zero Merek).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Grid Blueprint: Grid tipis Teal tint `#D5F1E8` (`opacity 0.55`, spacing `40px`).
  3. Lapisan Kedalaman: Teks hantu `"90·90·90"` (`Fredoka 700 tabular-nums`, `280px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"CEK 4 TITIK TUMPU 90–90–90 · TANPA KURSI MAHAL"`. Kiri (`x: 110..810`): `highchair-4points-blueprint.svg` (skema kursi makan polos geometris tanpa merek & tanpa sosok manusia). Kanan (`x: 870..1810`): 4 kartu horizontal ramping bernomor `1–4` tanpa left-border stripe.
- **Visual Hero (`highchair-4points-blueprint.svg`):**
  - Skema kursi makan datar Navy (`sandaran tegak`, `dudukan rata`, `meja tray Teal`, `footrest Star Yellow` dengan 3 busur sudut `90°` di pinggul, lutut, dan pergelangan kaki) dengan 4 titik bernomor `1–4` berdenyut sinkron saat disebut:
    1. **`1. Sandaran Tegak & Kepala Netral`** — *Menghadap depan; hindari rebah atau mendongak*.
    2. **`2. Stabilitas Panggul`** — *Duduk mantap; selipkan gulungan handuk bersih bila longgar*.
    3. **`3. Meja (Tray) Setinggi Siku–Dada Bawah`** — *Bahu rileks, tangan leluasa meraih makanan*.
    4. **`4. Penopang Kaki (Footrest) Rata`** — *Telapak kaki menapak mantap (pijakan tambahan / kotak kokoh aman)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "empat titik tumpu posisi duduk tegak sembilan puluh derajat di layar"` (`2:40.5`) → 3 busur penanda sudut **`90° Pinggul · 90° Lutut · 90° Pergelangan Kaki`** menyala serentak di blueprint.
  - `Saat VO: "punggung tegak dan kepala netral"` (`2:45.0`) → Titik `1` di sandaran & kartu `1` menyala.
  - `Saat VO: "panggul mantap, ganjal gulungan handuk bersih"` (`2:48.5`) → Titik `2` di dudukan & kartu `2` menyala.
  - `Saat VO: "tinggi meja sejajar siku sampai dada bawah"` (`2:53.0`) → Titik `3` di *tray* & kartu `3` menyala.
  - `Saat VO: "penopang kaki atau footrest yang rata"` (`2:56.8`) → Titik `4` *footrest* Star Yellow terkunci mantap & kartu `4` menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Blueprint kursi makan kiri melengkapi panduan rumah dengan anotasi teknis *spotlight* di tiap titik: Titik `1` (`Hindari mendongak/rebah → lindungi jalur napas`), Titik `2` (`Khusus bayi 6–9 bln: ganjal handuk kanan-kiri pinggul`), Titik `3` (`Nol meja setinggi ketiak/dagu agar bahu tak cepat lelah`), dan Titik `4` (`Solusi hemat: pijakan tambahan, tali elastis lebar, atau kotak kokoh terikat aman`) — diposisikan rapi sebagai panduan ergonomi praktis harian (bukan kutipan abstrak Redstone & West 2004).
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#45557A`, `left: 96px; bottom: 40px`: `"Panduan ergonomi praktis 90–90–90 · berlandaskan prinsip kontrol postur Redstone & West (2004)"` — tampil `2:44.0`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift `scale: 1.00 → 1.02`. **Transisi keluar (`3:02.2–3:03.0`):** Keempat kartu titik tumpu melipat ke kanan menjadi **papan jadwal & ceklis 3 hari** di panggung Slate `s09`.
- **Cue Musik & SFX:** BGM `0.19`, swell halus `0.28` di `3:02.2`. 4 ketukan `sfx-snap-lock.wav`; `3:02.2` `sfx-soft-whoosh.wav`.

### Scene `s09` — Coba di Rumah (Audit 3 Hari) & Batas Rujukan Sp.A
- **Timing & Durasi + Act/Beat:** `3:03–3:30` (`27s` · frame `5490–6300`) · **Act 4: Aksi 3 Hari & Tanda Waspada** · Beat 1 (Audit Rumah & Sinyal Sp.A).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Color-block Slate `#45557A`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`).
  3. Lapisan Kedalaman: Teks hantu `"3 HARI"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 78px`): slab pill miring `-2deg` Teal `"COBA DI RUMAH · AUDIT 3 HARI"`. Tengah (`y: 200..610`): 4 kartu ceklis putih dalam baris 2×2 (`780×185px`, gap `36px`, tanpa left-border stripe). Bawah (`y: 660..870`): strip klinis Alert Crimson `#B82B2B` (`rx: 22px`, teks putih & kuning).
- **Visual Hero:**
  - **4 Kartu Ceklis (chip ikon Lucide + centang animasi Teal):**
    1. `calendar` — **`Susun di Schedule Builder`** *(Samakan jam makan, selingan, susu & tidur)*.
    2. `armchair` — **`Periksa 4 Titik Tumpu & Footrest`** *(Ganjal handuk / pijakan kokoh 90–90–90)*.
    3. `utensils` — **`Latih Porsi Kecil & Solid First`** *(Makanan padat dulu, minum di akhir)*.
    4. `sparkles` — **`Lap Mulut Setelah Selesai`** *(Stop tenang 10–15 mnt bila tetap menolak)*.
  - **Strip Bawah Alert Crimson (`#B82B2B`, chip `stethoscope`):** **`Kapan ke Dokter Spesialis Anak (Sp.A)?`** — *Konsisten `1–2 minggu` tapi tetap `>30 menit` setiap makan (menetap ≥2 minggu per Goday 2019), cepat lelah mengunyah, sulit tegak, atau mudah tersedak*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Schedule Builder ... periksa footrest ... padat dulu baru minum dan lap mulut di akhir sesi"` (`3:04.5–3:13.0`) → Keempat kartu ceklis masuk & tercentang berurutan (`stagger 0.4s`).
  - `Saat VO: "konsisten satu sampai dua minggu ... lebih dari tiga puluh menit ... dokter spesialis anak"` (`3:15.5`) → Strip bawah Alert Crimson terangkat tegas dengan ikon `stethoscope`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di strip Alert Crimson bawah muncul ambang klinis persis **`Goday et al. (2019): >30 mnt menetap ≥ 2 minggu + asupan inadekuat → skrining PFD & evaluasi medis`** serta chip kecil di Kartu 1 **`Cetak / tempel di kulkas agar semua pengasuh satu suara`** — memperkaya panduan praktis dan ketepatan rujukan tanpa menambah kata VO.
- **Sitasi Mikro di Layar:** `Poppins 400 · 24px`, `#E8EBF2`, `left: 96px; bottom: 40px`: `"Sumber: IDAI (2015, 2016) & Konsensus PFD Goday et al., 2019 (>30 mnt menetap ≥2 minggu)"` — tampil `3:15.5`.
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift halus `y: +6px → -6px`. **Transisi keluar (`3:29.2–3:30.0`):** Strip bawah dan kartu atas berputar **3D flip** secara serentak membuka panggung penutup Navy `s10`.
- **Cue Musik & SFX:** BGM `0.20`. 4 denting `sfx-check-bell.wav`; `3:15.5` `sfx-wood-pop.wav`; `3:29.2` `sfx-soft-whoosh.wav`.

### Scene `s10` — Penutup & Jembatan ke Lesson 4.2
- **Timing & Durasi + Act/Beat:** `3:30–3:49` (`19s` · frame `6300–6870`) · **Act 5: Penutup & Navigasi** · Beat 1 (Rangkuman & Preview Lesson 4.2).
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Lapisan Kedalaman: Teks hantu `"4.2 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):** Atas (`y: 112px`): `logo-mark.svg`. Tengah-atas (`y: 240..390`): 4 pill rangkuman miring berjajar (`Jadwal` · `Lingkungan` · `Prosedur` · `Postur 90–90–90`). Tengah-bawah (`y: 470..690`): kartu preview `Lesson 4.2`. Bawah (`y: 770..890`): CTA pill Teal.
- **Visual Hero:** Kartu preview `#0F1A30` (`border 2px solid #45557A`, `rx: 26px`) bertajuk `"Berikutnya · Lesson 4.2: Division of Responsibility & Protokol 7 Langkah"` dengan chip ikon `illo-heart.svg` dan tag `"Tenang di Meja Makan"`. Tombol pill Teal `#12977A`: `"Coba Schedule Builder & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Rangka meja makan kini kokoh, Bunda dan Ayah"` (`3:30.5`) → 4 pill rangkuman memantul serentak.
  - `Saat VO: "Lesson empat titik dua ... Division of Responsibility dan Protokol Tujuh Langkah"` (`3:34.5`) → Kartu preview Lesson `4.2` menyala terang.
  - `Saat VO: "Yuk susun jadwal dan kerjakan kuis di bawah"` (`3:43.0`) → Tombol CTA Teal berdenyut halus; hold bersih `2.5s`.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah tiap pill rangkuman tersemat 1 pengingat angka mikro (`≤ 30 mnt · Stop 10–15 mnt`, `Nol Layar & Mainan`, `Solid First · Lap Akhir`, `4 Titik + Footrest`) sebagai kartu pengunci memori visual di akhir episode, sementara kartu preview `Lesson 4.2` menyertakan sub-tag `sDOR · Tanpa Paksaan & Drama Emosi`.
- **Sitasi Mikro di Layar:** Tidak ada (ringkasan & jembatan ke Lesson `4.2`).
- **Gerak Kamera (`#world` drift) & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `3:44.0` BGM swell ke `0.36`, resolve chord & fade out di `3:47.5–3:49.0`. `3:31.0` `sfx-wood-pop.wav`; `3:43.0` `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Pembagian 3 Pilar *Feeding Rules* (**Jadwal, Lingkungan, Prosedur**), porsi kecil, *solid first fluid last*, serbet alas makan, lap mulut hanya setelah selesai (`s02`, `s05`, `s06`) | 100% cocok (`04-01` & `M4-C01`) | **IDAI (2016)** (`idai-2016-sulit-makan`, merujuk UKK NPM IDAI 2015 & **Bernard-Bonnin, 2006**) (`edukasi_klinis`) |
| 3× makan utama + 2× selingan terjadwal, hanya air putih di sela jadwal, susu 2–3×/hari **`500–600 mL/hari`** **KHUSUS batita `≥ 12 bulan`**, batas maks **30 menit**, stop netral **10–15 menit** bila tetap menolak, bebas layar/mainan/jalan keliling, bukan hadiah (`s03`, `s04`, `s05`) | 100% cocok (`04-01` & `M4-C01`) | **IDAI (2015)** (`idai-2015-gtm`) + **Leaflet Resmi UKK NPM IDAI (2018)** (`idai-2018-leaflet-mpasi`) (`edukasi_klinis` & `pedoman`) |
| Durasi makan berkepanjangan **`> 30 menit`** = tanda *inefficient oral feeding* (menetap ≥2 minggu → skrining PFD) (`s04`, `s09`) | 100% cocok (`04-01` & `M4-C01`) | **Goday et al. (2019)**, *JPGN* `PMC6314510` (konsensus 15 pakar multidisiplin PFD) (`pedoman`) |
| Rantai biomekanik *proximal stability* (panggul → batang tubuh → kepala → kontrol rahang) sebagai prinsip kontrol postur makan aman (`s07`, `s08`); detail populasi studi klinis ditaruh di Accordion bacaan MDX | 100% cocok (`04-01` & `M4-C01`) | **Redstone & West (2004)**, *Pediatr Nurs* `PMID 15185730` (`edukasi_klinis`) & **Wilson et al. (2021)** (`PMC8585681`) |

### Daftar DO NOT SAY / DO NOT SHOW (Wajib Dipatuhi)
- **DILARANG** mengklaim ada **RCT kursi makan (*high chair*) pada batita sehat** atau menyebut *footrest* terbukti menyembuhkan GTM secara tunggal — posisikan sebagai prinsip biomekanik dan panduan ergonomi praktis makan aman.
- **DILARANG** mengutip angka sudut `"90–90–90"` sebagai kutipan langsung abstrak Redstone & West (2004); posisikan `90–90–90` sebagai panduan ergonomi praktis harian dan atribusikan Redstone & West (2004) pada prinsip stabilitas panggul–batang tubuh–kepala–rahang.
- **DILARANG** menerapkan batas susu `500–600 mL/hari` pada bayi `< 12 bulan` — wajib selalu diberi pagar **khusus batita `≥ 12 bulan`**.
- **DILARANG** hanya menyitasi IDAI 2015 tanpa IDAI 2016 untuk label 3 Pilar, porsi kecil, *solid first fluid last*, dan lap mulut setelah selesai.
- **DILARANG** menyebut atau menampilkan merek kursi makan, botol, atau perlengkapan makan komersial apa pun.
- **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, *left-border stripe* pada kartu, atau transisi *fade-slide* generik.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-1.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Star Yellow `#FCBF10` tipis di kiri-bawah; angka hantu `"30"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · LESSON 4.1"`
  - Judul besar 2 baris (`Fredoka 700 · 88px`, putih): `"3 Pilar"` / slab pill miring `-2.5deg` Teal `#12977A` `"Feeding Rules"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Jadwal · Lingkungan · Prosedur · Ergonomi 90–90–90"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Ilustrasi flat-vector gabungan skema *high chair* polos ber-4 titik tumpu Teal/Yellow di samping lencana penggaris waktu `≤ 30 Menit` & `Stop 10–15 Menit` — **nol wajah/maskot, nol emoji, nol merek**.

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-01-tiga-pilar-feeding-rules.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:18" label="Peta utuh 3 Pilar Feeding Rules IDAI" />` | Atribusi IDAI 2015 & 2016 | `## Tiga Pilar Feeding Rules IDAI: Menyatukan Ritme, Lingkungan, dan Prosedur` |
| `<Timestamp t="0:36" label="Pilar 1 Jadwal: ritme lapar & susu ≥12 bln" />` | 3× utama, 2× selingan, 500–600 mL | `### 1. Pilar Jadwal: Penyatuan Ritme Lapar & Alasan Klinis Batas ≤ 30 Menit` |
| `<Timestamp t="1:02" label="Batas 30 menit (Goday 2019) & stop 10–15 mnt" />` | Garis waktu sesi makan | Kutipan Goday et al. (2019) & Diagram 3 Pilar |
| `<Timestamp t="1:27" label="Pilar 2 Lingkungan: bebas layar & distraksi" />` | Suasana netral & alas makan | `### 2. Pilar Lingkungan: Menjaga Meja Makan Tetap Tenang dan Netral` |
| `<Timestamp t="1:48" label="Pilar 3 Prosedur: porsi kecil & solid first" />` | Urutan padat-minum & lap mulut di akhir | `### 3. Pilar Prosedur: Empat Detail Mikro Baru yang Mengubah Suasana Makan` |
| `<Timestamp t="2:15" label="Ergonomi duduk & prinsip biomekanik postur" />` | Proximal stability (Redstone & West, 2004) | `## Ergonomi Duduk di High Chair: 4 Titik Tumpu (90–90–90 + Footrest)` |
| `<Timestamp t="2:38" label="Cek 4 titik tumpu 90–90–90 di rumah" />` | Sandaran, panggul, tray, footrest | `### Cara Praktis Mengatur High Chair di Rumah (Tanpa Harus Beli Kursi Mahal)` |
| `<Timestamp t="3:03" label="Audit 3 hari & kapan >30 menit perlu cek Sp.A" />` | ScheduleBuilder & tanda rujukan | `## Susun Jadwal Harian Si Kecil Sekarang` & `## Coba di Rumah` |
