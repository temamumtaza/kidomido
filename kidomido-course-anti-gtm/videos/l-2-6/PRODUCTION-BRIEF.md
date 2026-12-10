# Production Brief — Lesson 2.6: Sinyal Lapar-Kenyang yang Rusak

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `2.6` Kursus Anti-GTM KidoMido. Seluruh klaim, desain RCT, dan angka telah disinkronkan 100% dengan `content/modul-02/02-06-sinyal-lapar-kenyang.mdx` dan `research/modul-02-evidence.md` (`M2-C10` — Prioritas 4.3).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.6` · `videos/l-2-6/` (HTML: `/videos/l-2-6/index.html`, MP4: `/videos/l-2-6.mp4`, Poster: `/videos/l-2-6.jpg`, Captions: `/videos/l-2-6.vtt`) |
| **Judul & Subjudul** | **Sinyal Lapar-Kenyang yang Rusak** — *Grazing, kontrol berlebih, dan bukti bahwa self-regulation bisa dilatih ulang* |
| **Sumber MDX & Evidence** | `content/modul-02/02-06-sinyal-lapar-kenyang.mdx` · `research/modul-02-evidence.md` (`M2-C10`) · 6 sumber terverifikasi (`goday-2019-pfd-consensus`, `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success`, `satter-sdor`, `idai-2015-gtm`, `kerzner-2015-feeding-difficulties`) |
| **Target Durasi & Frame** | **4:17** (`257 detik`, `7.710 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **556 kata** (plain text di `videos/l-2-6/vo-script.txt`), ritme hangat **~129,8 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Arc Emosi** | "Aha!" instan yang akrab (rekaman ulang 09.30–12.00) → Paham mekanisme tanpa rasa bersalah (*grazing* & *over-control* lahir dari niat baik) → Harapan ilmiah yang jujur (RCT *Recipe 4 Success* membuktikan plastisitas dengan 4 luaran transparan) → Aksi terstruktur (Detoks *Grazing* 5 Hari) → Kesiapsiagaan medis (Alert Crimson) → Lega & siap lanjut ke Lesson 2.7 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka Cohen's `d`, jam, judul, & slab pill · **Poppins** (`400`–`600`) untuk label grafik, daftar langkah, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Gunakan kontainer penuh sudut membulat (`rx: 20–24px`), garis keliling tipis (`1.5–2px`), chip tint-100, dan visual instrumen data geometris bersih.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas penutup (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk makan siang pukul 12.00 (`s01`).
  - `illo-journal.svg` — ikon pendukung untuk Checklist 5 Hari (`s08`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `rewind-timeline-noon.svg` — garis waktu mundur interaktif `12.00 ← 11.20 ← 10.30 ← 09.30` dengan 3 ikon kalori kecil geometris (kotak minuman polos tanpa merek, 2 keping biskuit bundar, gelas jus) menuju mangkuk makan siang yang didorong menjauh.
  2. `biological-compass.svg` — kompas presisi Navy & Teal dengan kutub `LAPAR` (atas, Teal) dan `KENYANG` (bawah, Slate), jarum bergerak lembut, plus dua magnet pengganggu di kiri (`Grazing`) dan kanan (`Over-Control`).
  3. `hunger-satiety-waves.svg` — grafik 3 zona datar (Zona Lapar Sehat `#D5F1E8`, Zona Kenyang Semu `#FFF2C7`, Zona Kenyang Puas `#E8EBF2`) dengan 2 kurva hidup yang digambar via `stroke-dashoffset`: kurva sinus sehat Teal (`07.00 · 09.30 · 12.00 · 15.00 · 18.00` + tetes air putih di sela) vs kurva zig-zag Coral putus-putus yang macet di tengah.
  4. `override-signal-meter.svg` — visual sinyal gelombang internal Teal lembut yang tertimpa bar blok eksternal Coral berstempel `OVERRIDE · "2 Suap Lagi!"`.
  5. `rct-study-badge.svg` — kartu desain ilmiah bersih (ikon pembagian acak 1:1, `n = 73 / 66`, `18–36 bln`, `10 minggu`, `Blinded Assessment`, 3–6 bahan dapur sederhana).
  6. `cohen-d-bars-r4s.svg` — grafik batang horizontal 4 luaran primer Nix et al. (2021) dengan garis referensi vertikal `d = 0,50 (Sedang)` & `d = 0,80 (Besar)` + pop-out 3 sub-komponen komposit (`Snack Delay`, `Task Orientation`, `ITSEA`).
  7. `proof-balance-card.svg` — neraca jujur metodologi (kiri Slate: keterbatasan studi; kanan Teal: makna *proof of principle*).
  8. `detox-5-day-stepper.svg` — kalender pita horizontal `Hari 1 → Hari 5` dengan 5 titik makan harian, tetes air putih, dan mangkuk ramah.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip bulat/squircle tint-100): `Clock`, `Compass`, `Droplets`, `Waves`, `ShieldOff`, `FlaskConical`, `BarChart3`, `Scale`, `CalendarCheck`, `Stethoscope`, `AlertTriangle`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *self-regulation* | **self re-gyu-LEI-syen** | Jernih, hangat |
| *grazing* | **GREI-zing** | Konsisten di seluruh video |
| *Pediatric Feeding Disorder* | **pe-di-A-trik FI-ding dis-OR-der** | Tenang dan terartikulasi |
| *false sense of satiety* | **fols sens of sa-TAI-e-ti** | Jeda mikro sebelum terjemahan "rasa kenyang semu" |
| *over-control* | **O-ver kon-TROL** | Tanpa nada menghakimi |
| *override* | **o-ver-RAID** | Tegas dan jelas |
| *Pérez-Escamilla* | **PE-res es-ka-MI-ya** | Pelafalan Spanyol lembut pada *ll* |
| *Recipe 4 Success* | **RE-si-pi for sak-SES** | Di `vo-script.txt` ditulis *Recipe Four Success* agar TTS akurat |
| *Early Head Start* | **ER-li hed start** | Rapi, informatif |
| *responsive feeding* | **ri-SPON-sif FI-ding** | Hangat |
| *sensitive scaffolding* | **SEN-si-tif SKA-fol-ding** | Jelas pada kata kedua |
| *d = 0,95* | **nilai de nol koma sembilan lima** | Eja *d* sebagai "de" lembut |
| *P < 0,001* | **pe kurang dari nol koma nol nol satu** | Tenang, tidak terburu-buru |
| *Pediatrics* | **pe-di-A-triks** | Nama jurnal ilmiah |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Hangat, berempati, dan melegakan — mengajak Bunda/Ayah menertawakan sedikit pola harian yang sering tidak disadari ("oh iya, ternyata jam 10.30 sempat makan biskuit!"), lalu membangun rasa percaya diri lewat sains RCT yang jujur dan mudah dicerna.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`); sibilance dikontrol lembut (*de-esser* ringan pada `6–8 kHz`).
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-2-6/vo-script.txt --out videos/l-2-6/assets/vo.wav --instructions "Speak in warm, reassuring, clear Indonesian like a friendly pediatrician guiding parents (Bunda dan Ayah) without blame. Keep a smooth conversational pace around 130 words per minute with clear breathing pauses between paragraphs. Pronounce English and scientific terms cleanly: self-regulation (self re-gyu-LEI-syen), grazing (GREI-zing), Pediatric Feeding Disorder, false sense of satiety (fols sens of sa-TAI-e-ti), over-control, override (o-ver-RAID), Perez-Escamilla (PE-res es-ka-MI-ya), Recipe Four Success (RE-si-pi for sak-SES), Early Head Start, responsive feeding, sensitive scaffolding. Slow down subtly when reading the four statistical outcomes (nilai d nol koma sembilan lima, delapan tujuh, lima delapan, lima tujuh) so parents can absorb the science easily."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **F Mayor** (*curious-warm editorial*), instrumen *soft marimba*, *warm Rhodes/felt piano*, petikan *acoustic guitar* ringan, dan *subtle shaker* pada babak solusi (`s08`).
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO saat bicara; naik `+3,5 dB` saat transisi morfik.
  - **Modulasi Babak:**
    - `s01`: detak lembut ritmis (*soft muted pluck*) mengikuti gerak jam mundur.
    - `s02`–`s04`: felt piano + pizzicato halus (analitis dan akrab).
    - `s05`–`s06`: lapisan *warm strings/pad* masuk perlahan di latar (aura optimis dan ilmiah saat membentangkan hasil RCT).
    - `s07`–`s08`: ritme segar teratur seperti jadwal harian yang rapi.
    - `s09` (Alert Crimson): perkusi keluar, diganti *calm low pad* protektif.
    - `s10`: resolusi hangat F Mayor penuh harapan.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_clock_rewind.wav` — 3 klik lembut mundur jam (`s01`).
  - `sfx_compass_settle.wav` — suara putaran logam halus saat jarum kompas berayun (`s02`).
  - `sfx_water_drop.wav` — satu tetes air lembut saat pesan "air putih saja" muncul (`s03`, `s08`).
  - `sfx_bar_rise.wav` — nada naik lembut bertingkat (C–D–E–G) untuk 4 bar Cohen's `d` (`s06`).
  - `sfx_caution_pulse.wav` — denyut lembut untuk blok Alert Crimson (`s09`).
  - `sfx_chime_clear.wav` — denting hangat penutup (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (556 kata) dengan plain text di `videos/l-2-6/vo-script.txt`.

### [s01 · 0:00–0:29] Hook Cerita 12.00 Siang & Disclaimer Medis *(63 kata)*
[hangat, bercerita akrab] Jam **dua belas siang** nasi tim hangat sudah tersaji, [jeda 0.3s] tapi baru **tiga sendok**, si kecil langsung mendorong mangkuknya. [penasaran lembut] Saat ditarik mundur, jam **sembilan tiga puluh** ia minum setengah kotak susu, jam **sepuluh tiga puluh** makan dua biskuit, lalu jam **sebelas dua puluh** menyeruput jus. [jeda 0.4s] [jernih, tenang] Sebelum kita bedah penyebabnya, ingat ya, materi ini adalah **edukasi orang tua** dan bukan pengganti pemeriksaan dokter spesialis anak.

### [s02 · 0:29–0:48] Kompas Biologis Self-Regulation *(42 kata)*
[hangat, membuka wawasan] Setiap bayi sehat lahir membawa **kompas biologis** bernama **self-regulation**, yaitu kepekaan alami merasakan **lapar dan kenyang**. [jeda 0.3s] Namun kompas halus ini mudah terganggu oleh **dua kebiasaan harian** yang sering muncul justru dari niat baik kita: kebiasaan **grazing** dan **kontrol berlebihan** di meja makan.

### [s03 · 0:48–1:22] Jebakan #1 — Grazing & Rasa Kenyang Semu (Goday 2019) *(74 kata)*
[informatif, jernih] Jebakan pertama, **grazing**. Dalam konsensus **Pediatric Feeding Disorder**, **Goday** dan kolega mendefinisikan grazing sebagai konsumsi makanan atau minuman berkalori sedikit-sedikit sepanjang hari. [jeda 0.3s] Sepotong biskuit atau beberapa teguk susu cukup menaikkan gula darah sesaat dan memicu **rasa kenyang semu**, atau **false sense of satiety**. Akibatnya, saat jam makan utama tiba, radar lapar tidak menyala dan total asupan harian justru merosot. [penekanan tenang] IDAI dan Ellyn Satter sepakat: di sela jadwal makan dan camilan, tawarkan **air putih saja**.

### [s04 · 1:22–1:41] Jebakan #2 — Kontrol Berlebih Menimpa Radar Tubuh (Pérez-Escamilla 2021) *(41 kata)*
[empatik, tanpa menghakimi] Jebakan kedua, **kontrol berlebih** atau **over-control**, seperti memaksa si kecil menghabiskan **dua suap terakhir** demi piring bersih meski ia sudah menggeleng. [jeda 0.3s] Tinjauan **Perez-Escamilla** mengingatkan bahwa tekanan semacam ini berpotensi **menimpa, atau override**, sinyal lapar kenyang internal anak sekaligus menghambat kemandirian makannya.

### [s05 · 1:41–2:11] Kabar Baik Sains — Desain RCT Recipe 4 Success (Nix 2021) *(64 kata)*
[lembut bertanya, lalu segera melegakan] Apakah sinyal itu telanjur rusak permanen? [jeda 0.3s] **Tidak, Bunda dan Ayah.** Uji acak terkontrol **Recipe Four Success** oleh **Nix** dan kolega di jurnal **Pediatrics** melibatkan **tujuh puluh tiga** pasangan orang tua dan batita usia **delapan belas sampai tiga puluh enam bulan** peserta Early Head Start, dengan **enam puluh enam** pasangan menyelesaikan **sepuluh minggu** pendampingan memasak sederhana bersama, **responsive feeding**, dan arahan hangat dengan penilai tersamar.

### [s06 · 2:11–2:55] Empat Luaran Primer RCT Recipe 4 Success (Presisi `d = 0,95`) *(95 kata)*
[tempo tenang, artikulasi jernih pada setiap angka] Mari baca **keempat luaran utamanya** secara presisi. [jeda 0.3s] Pertama, **komposit regulasi diri perilaku batita** meningkat besar dengan **nilai d nol koma sembilan lima** dan **p kurang dari nol koma nol nol satu**. [penekanan jujur, sedikit melambat] Ingat, angka ini mengukur **regulasi diri perilaku komposit** dari uji menunggu camilan, fokus tugas, dan kontrol emosi perilaku, **bukan** pengukuran langsung hormon lambung. [jeda 0.4s] Kedua, praktik **responsive feeding** orang tua naik besar dengan **d nol koma delapan tujuh**. Ketiga, pendampingan bertahap atau **sensitive scaffolding** naik sedang dengan **d nol koma lima delapan**. Keempat, **kebiasaan makan sehat batita** naik sedang dengan **d nol koma lima tujuh**.

### [s07 · 2:55–3:15] Transparansi Batas Studi & Proof of Principle *(43 kata)*
[rendah hati, kredibel] Kita juga jujur membaca batas studinya: sampelnya relatif kecil, evaluasinya **jangka pendek sepuluh minggu**, dan dirancang untuk **pencegahan obesitas dini**, bukan uji klinis anak GTM gagal tumbuh. [jeda 0.3s] [penuh harapan] Namun sebagai **bukti prinsip**, hasilnya kuat: gaya pengasuhan dan regulasi diri batita **sangat bisa dilatih ulang**.

### [s08 · 3:15–3:39] Aksi di Rumah — Detoks Grazing 5 Hari *(52 kata)*
[praktis, menyemangati] Di rumah, coba **Detoks Grazing lima hari**. Tetapkan **lima titik makan** berjeda **dua sampai tiga jam**. Di sela jadwal, berikan **air putih saja**. Sajikan porsi ramah dan hentikan kalimat habiskan dua suap lagi. Untuk batita **delapan belas bulan ke atas**, libatkan **satu langkah sederhana di dapur**, lalu amati laparnya di hari kelima.

### [s09 · 3:39–4:03] Kapan Harus ke Dokter? (Blok Alert Crimson) *(52 kata)*
[serius, tenang, protektif] **Segera konsultasi ke dokter spesialis anak** bila setelah **satu sampai dua minggu** bebas grazing si kecil tetap tidak pernah lapar atau selalu berhenti setelah **dua sampai tiga suap**; bila ia tampak **ketakutan ekstrem**, menangis panik, atau muntah melihat makanan dan kursi makan; atau bila **berat badan mendatar, turun**, maupun anak tampak **lesu**.

### [s10 · 4:03–4:17] Penutup & Jembatan ke Lesson 2.7 *(30 kata)*
[hangat, optimis] Kompas biologis si kecil hanya butuh **ritme dan rasa aman** untuk menyala kembali. Uji **kalkulator jarak makan** dan **checklist lima hari** di bawah, lalu lanjut ke **Lesson dua titik tujuh**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Slate → `s05` Off-white → `s06` Dark Navy → `s07` Off-white → `s08` Color-block Deep Teal → `s09` Alert Crimson → `s10` Dark Navy. *(0 pengulangan berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Hook Cerita 12.00 Siang & Disclaimer Medis
- **Timing & Act:** `0:00–0:29` (`29s`) · Act 1: Misteri "Kenapa Tak Pernah Lapar?"
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Radial glow **Coral** `#FF5757` (`opacity 0.14`) di kiri-atas + **Teal** `#12977A` (`opacity 0.15`) di kanan-bawah + rel garis waktu horizontal tipis `#5B6B8F` (`opacity 0.3`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `12:00` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 130`): pill modul `MODUL 2 · LESSON 2.6` + slab judul miring `-2deg` Star Yellow `#FCBF10`: **`Sinyal Lapar-Kenyang`**.
  - Tengah (`y: 350–700`): `rewind-timeline-noon.svg` — 4 titik waktu sejajar dengan mangkuk nasi tim di kanan (`12.00`) yang tergeser menjauh + 3 chip mundur Coral muncul ke kiri (`11.20 Jus` ← `10.30 2 Biskuit` ← `09.30 ½ Kotak Susu`).
  - Bawah (`y: 855`): strip disclaimer horizontal `#1A2744` (border keliling `1.5px` `#5B6B8F`, `rx: 18px`, tanpa left-border stripe) + chip Lucide `Stethoscope`: `"Materi edukasi orang tua — bukan pengganti pemeriksaan langsung Sp.A"`.
- **Visual Hero:** `rewind-timeline-noon.svg` (jam digital `12:00` memutar balik jarumnya `12:00 → 09:30` sambil menyalakan 3 ikon kalori polos tanpa merek).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Jam dua belas siang... baru tiga sendok, si kecil langsung mendorong mangkuknya"* → Mangkuk di `12.00` bergeser `45px` menjauh dengan lencana `3 sendok · Stop`.
  - Saat VO: *"jam sembilan tiga puluh... setengah kotak susu"* → Node `09.30` menyala Coral + ikon kotak minuman polos.
  - Saat VO: *"jam sepuluh tiga puluh... dua biskuit"* → Node `10.30` menyala Coral + 2 bulatan biskuit.
  - Saat VO: *"jam sebelas dua puluh menyeruput jus"* → Node `11.20` menyala Coral + gelas jus.
  - Saat VO: *"edukasi orang tua dan bukan pengganti pemeriksaan..."* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(skenario ilustratif & disclaimer Lesson 2.6)*
- **Gerak Kamera & Transisi Morfik:** Drift mengikuti garis waktu dari kanan ke kiri lalu kembali ke tengah. **Transisi keluar (`28.2s–29.0s`):** dial jam `12:00` meluas menjadi lingkaran kompas penuh yang menyapu kanvas menjadi Off-white `#F6F7F4` untuk `s02`.
- **Cue Musik & SFX:** Muted pluck + felt piano `90 BPM`; 3× `sfx_clock_rewind` sinkron `09.30 / 10.30 / 11.20`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Kompas Biologis *Self-Regulation*
- **Timing & Act:** `0:29–0:48` (`19s`) · Act 1: Konsep Inti Kompas Tubuh
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Lingkaran konsentris halus **Teal Tint** `#D5F1E8` (`stroke 1.5px`, 4 cincin memusat di `960, 520`) + dot-grid ringan `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `KOMPAS` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.06`).
  - Tengah (`x: 960, y: 500`): `biological-compass.svg` diameter `380px` — bezel Navy `#1A2744`, tanda utara Teal **`LAPAR`**, tanda selatan Slate **`KENYANG`**, pill miring `-2.5deg` Teal di atasnya **`Self-Regulation`**.
  - Sisi kiri (`x: 310`): magnet pengganggu #1 (`#FFE4E0` / stroke `#FF5757`) bertuliskan **`#1 Grazing`**.
  - Sisi kanan (`x: 1610`): magnet pengganggu #2 (`#FFF2C7` / stroke `#FCBF10`) bertuliskan **`#2 Over-Control`**.
- **Visual Hero:** Jarum kompas awalnya stabil lembut mengayun antara `LAPAR` dan `KENYANG`, lalu mulai bergetar tak tentu saat dua kartu magnet mendekat dari kiri dan kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kompas biologis bernama self-regulation"* → Kompas & pill `Self-Regulation` pop-in (`back.out`).
  - Saat VO: *"merasakan lapar dan kenyang"* → Label utara `LAPAR` dan selatan `KENYANG` menyala bergantian.
  - Saat VO: *"kebiasaan grazing dan kontrol berlebihan"* → Dua blok magnet mendekat `60px` ke arah kompas, jarum mulai oleng.
- **Sitasi Mikro (`source_on_screen`):** `Konsep regulasi makan dini: Goday et al. (2019); Pérez-Escamilla et al. (2021)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mikro `scale 1.00→1.03`. **Transisi keluar (`47.2s–48.0s`):** blok magnet `#1 Grazing` di kiri menarik garis horizontal kompas memanjang menjadi sumbu X grafik pada panggung gelap Navy `s03`.
- **Cue Musik & SFX:** `sfx_compass_settle` saat jarum berayun; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Jebakan #1: *Grazing* & Rasa Kenyang Semu (Goday 2019)
- **Timing & Act:** `0:48–1:22` (`34s`) · Act 2: Dua Pengganggu Utama
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Grid grafik presisi (`#5B6B8F`, `opacity 0.16`) + 3 pita horizontal tembus pandang di dalam area plot (`Zona Lapar Sehat` `#12977A` 15%, `Zona Kenyang Semu` `#FCBF10` 16%, `Zona Kenyang Puas` `#5B6B8F` 15%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `GRAZING` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757`: **`JEBAKAN #1 · GRAZING → KENYANG SEMU`**.
  - Hero grafik tengah (`1560×540px`, `y: 230–770`): `hunger-satiety-waves.svg` menampakkan sumbu waktu `07.00 Sarapan · 09.30 Camilan · 12.00 Siang · 15.00 Camilan · 18.00 Malam`:
    - **Kurva Teal solid (`#12977A`, `stroke 5px`):** naik tajam ke puncak Zona Lapar Sehat di jam makan, turun puas ke Zona Kenyang Puas pascamakan.
    - **Kurva Coral putus-putus (`#FF5757`, `stroke 4px`):** bergerigi pendek-pendek terjebak di tengah **Zona Kenyang Semu (*False Sense of Satiety*)**.
  - Bawah (`y: 820`): pill penutup Teal `#0E7C64` dengan chip Lucide `Droplets`: **`Di sela jadwal makan & camilan: AIR PUTIH SAJA`**.
- **Visual Hero:** `hunger-satiety-waves.svg` dianimasikan `stroke-dashoffset` real-time sehingga penonton melihat persis perbedaan gelombang lapar yang sehat vs zig-zag *grazing* yang datar.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"konsumsi makanan atau minuman berkalori sedikit-sedikit sepanjang hari"* → Kurva zig-zag Coral mulai tergambar melintasi sumbu X.
  - Saat VO: *"memicu rasa kenyang semu, atau false sense of satiety"* → Pita kuning tengah berkedip lembut + badge **`False Sense of Satiety`** menyala.
  - Saat VO: *"radar lapar tidak menyala dan total asupan harian justru merosot"* → Panah turun Coral kecil di jam `12.00` & `18.00`.
  - Saat VO: *"di sela jadwal makan dan camilan, tawarkan air putih saja"* → Kurva sehat Teal tergambar mantap melampaui puncak lapar + 4 ikon tetes air putih muncul di sela waktu + pill bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510, Konsensus PFD); IDAI (2015); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri-ke-kanan mengikuti tergambarnya kurva (`translateX +15px→-15px`). **Transisi keluar (`1:21.2–1:22.0`):** segmen kurva Coral berputar tegak lurus menjadi bar tekanan vertikal pada panggung Color-block Slate `s04`.
- **Cue Musik & SFX:** `sfx_water_drop` saat tetes air putih menyala; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Jebakan #2: *Over-Control* Menimpa Radar Tubuh (Pérez-Escamilla 2021)
- **Timing & Act:** `1:22–1:41` (`19s`) · Act 2: Tekanan dari Luar
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Garis horizontal sinyal lembut `#5B6B8F` (`opacity 0.3`) + radial glow Coral `#FF5757` (`opacity 0.14`) di atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `OVERRIDE` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`JEBAKAN #2 · KONTROL BERLEBIH (OVER-CONTROL)`**.
  - Tengah (`1460×520px`): `override-signal-meter.svg`:
    - Lapis bawah: gelombang sinus lembut Teal `#D5F1E8` berlabel `Sinyal Internal Anak ("Aku sudah cukup")`.
    - Lapis atas (turun menekan dari atas): blok Coral `#FF5757` miring `-2deg` berstempel **`OVERRIDE · "Habiskan 2 Suap Lagi!"`** yang meredam gelombang Teal menjadi garis datar.
  - Dua chip konsekuensi di bawah (`#FFFFFF` fill, border keliling `#E8EBF2`, nol left-border stripe): `1. Sinyal lapar–kenyang internal tertimpa` · `2. Otonomi & kompetensi makan mandiri terhambat`.
- **Visual Hero:** `override-signal-meter.svg` — metafora visual bersih antara sinyal biologis internal vs instruksi paksa eksternal (nol wajah/anak menangis).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"memaksa si kecil menghabiskan dua suap terakhir demi piring bersih"* → Blok Coral turun menutup gelombang Teal.
  - Saat VO: *"berpotensi menimpa, atau override, sinyal lapar kenyang internal"* → Stempel **`OVERRIDE`** mengunci dengan getaran lembut `2px`, chip 1 menyala.
  - Saat VO: *"menghambat kemandirian makannya"* → Chip 2 menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla, Jimenez & Dewey, Curr Dev Nutr 2021 (PMC8178105; sintesis NASEM 2020)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mikro ke tengah. **Transisi keluar (`1:40.2–1:41.0`):** gelombang Teal yang sempat datar melenting balik menyala Star Yellow `#FCBF10` dan membuka panggung terang Off-white `s05` secara vertikal (*iris-split*).
- **Cue Musik & SFX:** Felt piano melambat sesaat di `OVERRIDE`, lalu chord cerah masuk menuju `s05`.

---

### Scene `s05` — Kabar Baik Sains: Desain RCT *Recipe 4 Success* (Nix 2021)
- **Timing & Act:** `1:41–2:11` (`30s`) · Act 3: Bukti Plastisitas dari Uji Acak Terkontrol
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo besar **Star Yellow Tint** `#FFF2C7` (`radius 540px`, tengah) + dot-grid halus `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RCT · 2021` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.06`).
  - Atas (`y: 130`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`TIDAK RUSAK PERMANEN! · UJI ACAK TERKONTROL (RCT)`**.
  - Tengah (`1560×580px`): kartu spesifikasi studi `rct-study-badge.svg` (`#FFFFFF` fill, border keliling `2px` `#1A2744`, `rx: 24px`, nol left-border stripe):
    - Judul kartu: **`Recipe 4 Success` · *Pediatrics* (Nix et al., 2021)**
    - 4 modul angka `tabular-nums` sejajar dalam chip tint-100:
      - `n = 73` *(66 selesai: 36 perlakuan vs 30 kontrol)* — chip `#D5F1E8`
      - `18–36 bln` *(rerata 30,72 bln · Early Head Start)* — chip `#FFF2C7`
      - `10 Minggu` *(kunjungan rumah · masak 3–6 bahan)* — chip `#E8EBF2`
      - `Blinded` *(penilai wawancara & pengode video tersamar)* — chip `#FFE4E0`
    - Bawah kartu: 3 pilar intervensi (`Responsive Feeding` + `Sensitive Scaffolding` + `Paparan 10–20×`).
- **Visual Hero:** `rct-study-badge.svg` — ilustrasi desain 1:1 acak dengan simbol spatula + 4 bahan geometris sederhana (tomat, daun, telur, mangkuk).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Tidak, Bunda dan Ayah."* → Slab pill Teal pop-in kuat dengan kilau Star Yellow.
  - Saat VO: *"Recipe Four Success oleh Nix dan kolega di jurnal Pediatrics"* → Kartu desain studi terbentang.
  - Saat VO: *"tujuh puluh tiga pasangan... delapan belas sampai tiga puluh enam bulan... enam puluh enam... sepuluh minggu"* → 4 modul angka menyala berurutan (`stagger 0.3s`).
  - Saat VO: *"memasak sederhana bersama, responsive feeding, dan arahan hangat dengan penilai tersamar"* → 3 pilar bawah + badge `Blinded` berkilau.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Nix et al., Pediatrics 2021; 147(1):e20193326 (PMC7780956; RCT NCT03976089)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan ke kanan. **Transisi keluar (`2:10.2–2:11.0`):** modul `10 Minggu` memanjang ke seluruh lebar layar menjadi sumbu X putih di panggung data gelap Navy `s06`.
- **Cue Musik & SFX:** Warm strings lembut masuk di latar menambah rasa optimisme; `sfx_wood_tick` pada 4 modul angka; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Empat Luaran Primer RCT *Recipe 4 Success* (Akurasi Penuh `d = 0,95`)
- **Timing & Act:** `2:11–2:55` (`44s`) · Act 3: Membaca 4 Angka Cohen's `d` Secara Presisi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Grid data vertikal halus (`#5B6B8F`, `opacity 0.2`) + dua garis batas putus-putus vertikal bercahaya: **`d = 0,50 (Sedang)`** (`#FCBF10`) & **`d = 0,80 (Besar)`** (`#12977A`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `d = 0,95` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`4 LUARAN PRIMER RCT RECIPE 4 SUCCESS (COHEN'S d)`**.
  - `cohen-d-bars-r4s.svg` — 4 batang horizontal animasi (`rx: 14px`, tinggi `78px`, angka `tabular-nums` tegas di ujung kanan tiap bar):
    1. **Bar 1 (Teal `#12977A`) — `Self-Regulation Perilaku Batita`:** **`d = 0,95`** (`P < 0,001 · IK 95%: 0,43–1,45 · EFEK BESAR`).
       - **Panel Kalibrasi Pop-Out tepat di bawah Bar 1 (`#1A2744`, border keliling `1.5px` `#FCBF10`, `rx: 14px`):** 3 chip kecil (`Snack Delay 5–60 dtk`, `Task Orientation`, `ITSEA Emosi-Perilaku`) + stempel tegas **`Komposit Perilaku ≠ Hormon Lambung`**.
    2. **Bar 2 (Star Yellow `#FCBF10`, teks gelap) — `Responsive Feeding Orang Tua`:** **`d = 0,87`** (`P < 0,002 · IK 95%: 0,34–1,40 · EFEK BESAR`).
    3. **Bar 3 (Slate terang `#5B6B8F`) — `Sensitive Scaffolding Orang Tua`:** **`d = 0,58`** (`P < 0,04 · EFEK SEDANG`).
    4. **Bar 4 (Teal tint `#D5F1E8`, teks gelap) — `Kebiasaan Makan Sehat Batita`:** **`d = 0,57`** (`P < 0,03 · EFEK SEDANG`).
- **Visual Hero:** `cohen-d-bars-r4s.svg` — grafik data hero utama video ini, dengan bar memanjang mulus `scaleX 0→1` (`power3.out`) melewati garis `0,50` dan `0,80`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"komposit regulasi diri perilaku batita meningkat besar dengan nilai d nol koma sembilan lima dan p kurang dari nol koma nol nol satu"* → Bar 1 melesat melewati garis `0,80`, counter `0,00 → 0,95`.
  - Saat VO: *"regulasi diri perilaku komposit dari uji menunggu camilan, fokus tugas, dan kontrol emosi perilaku, bukan pengukuran langsung hormon lambung"* → Panel kalibrasi pop-out membuka 3 chip komponen + stempel `≠ Hormon Lambung` menyala kuning.
  - Saat VO: *"responsive feeding orang tua naik besar dengan d nol koma delapan tujuh"* → Bar 2 melesat melewati `0,80`, angka `0,87`.
  - Saat VO: *"sensitive scaffolding naik sedang dengan d nol koma lima delapan"* → Bar 3 melesat melewati `0,50`, angka `0,58`.
  - Saat VO: *"kebiasaan makan sehat batita naik sedang dengan d nol koma lima tujuh"* → Bar 4 melesat melewati `0,50`, angka `0,57`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Nix et al., Pediatrics 2021 (PMC7780956; n = 73 terdaftar / 66 selesai, 18–36 bln, 10 minggu)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle push-in saat panel kalibrasi Bar 1 terbuka, lalu pull-back lembut melihat keempat bar utuh. **Transisi keluar (`2:54.2–2:55.0`):** keempat batang data mengerucut bersama membentuk gagang kaca pembesar yang menyibak kanvas terang Off-white `s07`.
- **Cue Musik & SFX:** `sfx_bar_rise` bertingkat 4 nada saat 4 bar naik; *strings pad* memberi rasa megah yang tetap tenang.

---

### Scene `s07` — Transparansi Batas Studi & *Proof of Principle*
- **Timing & Act:** `2:55–3:15` (`20s`) · Act 3: Membaca Sains dengan Jujur
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Garis blueprint halus **Slate** `#E8EBF2` + halo **Teal Tint** `#D5F1E8` (`opacity 0.5`) di sisi kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `JUJUR` (`Fredoka 700`, `260px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks putih: **`MEMBACA RCT SECARA JUJUR & PROPORSIONAL`**.
  - `proof-balance-card.svg` — dua kartu sejajar (`770×560px`, `rx: 24px`, border keliling `2px`, nol left-border stripe) dihubungkan ikon timbangan `Scale`:
    - **Kiri (Border `#5B6B8F`, fill `#FFFFFF`) — `Batas Studi yang Perlu Diketahui`:** 3 poin chip `#E8EBF2`: `Sampel relatif kecil (n = 73)`, `Evaluasi jangka pendek pasca-10 minggu`, `Konteks pencegahan obesitas Early Head Start (bukan uji GTM gagal tumbuh)`.
    - **Kanan (Border `#12977A`, fill `#D5F1E8`) — `Makna Kuat: Proof of Principle`:** Badge besar Teal **`Plastis & Bisa Dilatih Ulang!`** — pola pengasuhan makan & regulasi diri batita berubah nyata dalam hitungan minggu.
- **Visual Hero:** `proof-balance-card.svg` yang menjaga keseimbangan antara kejujuran ilmiah dan harapan bagi orang tua.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sampelnya relatif kecil, evaluasinya jangka pendek sepuluh minggu, dan dirancang untuk pencegahan obesitas dini"* → 3 poin kartu kiri muncul berurutan (`stagger 0.3s`).
  - Saat VO: *"sebagai bukti prinsip, hasilnya kuat: gaya pengasuhan dan regulasi diri batita sangat bisa dilatih ulang"* → Kartu kanan menyala penuh dengan badge `Proof of Principle · Bisa Dilatih Ulang!`.
- **Sitasi Mikro (`source_on_screen`):** `Keterbatasan eksplisit penulis: Nix et al., Pediatrics 2021 (PMC7780956)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ke kartu kanan. **Transisi keluar (`3:14.2–3:15.0`):** kartu kanan `#D5F1E8` memanjang ke seluruh layar dan mengental warnanya menjadi Color-block Deep Teal `#0E7C64` untuk `s08`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat badge kanan menyala; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Aksi di Rumah: Detoks *Grazing* 5 Hari
- **Timing & Act:** `3:15–3:39` (`24s`) · Act 3: Praktik Terstruktur di Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Dot-grid halus `#12977A` (`opacity 0.35`) + garis lintasan horizontal putih tipis menghubungkan 5 kartu langkah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `5 HARI` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`COBA DI RUMAH · DETOKS GRAZING 5 HARI`**.
  - `detox-5-day-stepper.svg` — 5 kartu putih vertikal bersih sejajar (`295×470px`, gap `28px`, `rx: 22px`, nol left-border stripe), masing-masing dengan chip angka `01`–`05` + ikon Lucide 2px:
    1. **`01` (`Clock`)**: `5 Titik Makan` — *3 utama + 2 selingan, jeda 2–3 jam*.
    2. **`02` (`Droplets`)**: `Air Putih Saja` — *Di sela jadwal, tanpa susu/jus/biskuit*.
    3. **`03` (`Utensils`)**: `Porsi Ramah` — *Stop kalimat "habiskan 2 suap lagi"*.
    4. **`04` (`Sparkles`)**: `1 Langkah Dapur` — *Batita ≥18 bln ikut bantu siapkan makan*.
    5. **`05` (`CalendarCheck`)**: `Evaluasi Hari 5` — *Amati respons lapar alami di meja makan*.
  - Kaki layar: pill Navy `#1A2744` teks `#D5F1E8`: `"Gunakan Simulasi Jarak Makan & Checklist interaktif di halaman bacaan"`.
- **Visual Hero:** `detox-5-day-stepper.svg` dengan garis penghubung menyala satu per satu seperti progres check-in harian.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"lima titik makan berjeda dua sampai tiga jam"* → Kartu `01` memantul masuk.
  - Saat VO: *"air putih saja"* → Kartu `02` memantul + ikon tetes air berkilau.
  - Saat VO: *"porsi ramah dan hentikan kalimat habiskan dua suap lagi"* → Kartu `03` memantul.
  - Saat VO: *"delapan belas bulan ke atas, libatkan satu langkah sederhana di dapur"* → Kartu `04` memantul.
  - Saat VO: *"amati laparnya di hari kelima"* → Kartu `05` memantul + tanda centang Star Yellow menyala.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi klinis praktis: IDAI (2015), Ellyn Satter Institute (2026), & prinsip RCT Nix et al. (2021)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan perlahan dari kartu `01` ke `05` (`translateX +12px→-12px`). **Transisi keluar (`3:38.2–3:39.0`):** bingkai `Evaluasi Hari 5` melebar dan menyapu warna menjadi Alert Crimson `#B82B2B` untuk `s09`.
- **Cue Musik & SFX:** Shaker lembut + marimba ceria; `sfx_water_drop` di kartu `02`; `sfx_wood_tick` di tiap kartu; `sfx_caution_pulse` masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Dokter? (Blok Alert Crimson)
- **Timing & Act:** `3:39–4:03` (`24s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Pola garis arsitektur halus `#D93B3B` (`opacity 0.35`) + permukaan 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK Sp.A` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`KAPAN HARUS KE DOKTER SPESIALIS ANAK (Sp.A)?`**.
  - 3 kartu kolom vertikal lega (`510×490px`, gap `36px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#FDECEC`, **tanpa left-border stripe** — memakai chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    - **Kartu 1 (`Clock`):** `1–2 Minggu Bebas Grazing Tetap Tak Lapar` — *"Atau selalu berhenti setelah 2–3 suap (early satiety persisten → saring ADB, konstipasi, GERD)"*.
    - **Kartu 2 (`AlertTriangle`):** `Takut Ekstrem / Panik / Muntah` — *"Setiap kali melihat makanan atau kursi makan (indikasi trauma/gangguan klinis → Lesson 2.7)"*.
    - **Kartu 3 (`TrendingDown`):** `Berat Badan Mendatar / Turun / Lesu` — *"Pada kurva Buku KIA/WHO, atau tipe small eater dengan energi tampak lemah (Kerzner 2015)"*.
- **Visual Hero:** 3 pilar alarm klinis yang sangat mudah dipindai dalam sekali pandang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"satu sampai dua minggu bebas grazing... selalu berhenti setelah dua sampai tiga suap"* → Kartu 1 pop-in, angka **`1–2 mgg`** & **`2–3 suap`** bold.
  - Saat VO: *"ketakutan ekstrem, menangis panik, atau muntah"* → Kartu 2 pop-in.
  - Saat VO: *"berat badan mendatar, turun, maupun anak tampak lesu"* → Kartu 3 pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: Kerzner et al. (2015); Goday et al. (2019); konsultasi Sp.A` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap (`scale 1.00→1.015`). **Transisi keluar (`4:02.2–4:03.0`):** tiga kartu alarm berputar **3D flip** (`rotateY 0→180deg`) membentuk kompas menyala di panggung penutup Dark Navy `s10`.
- **Cue Musik & SFX:** Perkusi off; *calm low pad* protektif; 3 ketukan lembut; chord resolusi saat 3D flip ke `s10`.

---

### Scene `s10` — Penutup & Jembatan ke Lesson 2.7
- **Timing & Act:** `4:03–4:17` (`14s`) · Act 4: Penutup & Langkah Berikutnya
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual glow lembut **Teal** `#12977A` (`opacity 0.22`) & **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.7` (`Fredoka 700`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas: ikon kompas mini menyala Star Yellow + headline `Fredoka 700`, `64px`, `#FFFFFF`: **`Ritme + Rasa Aman Menyalakan Kompas Lapar`**.
  - Tengah-bawah: 2 kartu aksi sejajar (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Coba Kalkulator Jarak Makan & Checklist 5 Hari`** (`di halaman bacaan + Kuis 2.6`).
    - Kanan (`#0F1A30`, border `#12977A`): **`Lanjut: Lesson 2.7 →`** — *Klasifikasi Klinis & Picky vs Problem Feeder*.
- **Visual Hero:** Jarum kompas biologis berhenti presisi di zona hijau-teal penuh cahaya.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"hanya butuh ritme dan rasa aman untuk menyala kembali"* → Kompas menyala + headline pop-in.
  - Saat VO: *"Uji kalkulator jarak makan dan checklist lima hari"* → Kartu kiri menyala.
  - Saat VO: *"lanjut ke Lesson dua titik tujuh"* → Kartu kanan menyala.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 2.7)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:17`.
- **Cue Musik & SFX:** `sfx_chime_clear` di `4:12`; resolusi F Mayor hangat berakhir di `4:17`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| *Grazing* = konsumsi makanan/cairan berkalori sedikit-sedikit sepanjang hari → ***false sense of satiety*** (kenyang semu) & total asupan turun | Ya | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Berlaku untuk camilan padat maupun minuman berkalori (susu, jus) |
| Di sela jadwal makan & camilan tawarkan **air putih saja** | Ya | `idai-2015-gtm` & `satter-sdor` (`edukasi_klinis`) | Lindungi puncak lapar sehat di 5 titik makan |
| *Over-control* berpotensi **menimpa (*override*)** sinyal lapar–kenyang internal & menghambat otonomi/kompetensi makan | Ya | `perez-escamilla-2021-rf-guidelines` (`PMC8178105`, `edukasi_klinis` / sintesis NASEM 2020) | Tanpa menyalahkan orang tua; jelaskan lahir dari niat baik |
| RCT *Recipe 4 Success*: **`n = 73`** terdaftar (**`n = 66`** selesai: 36 vs 30), usia **18–36 bulan** (*Early Head Start*), **10 minggu**, penilai tersamar (*blinded*) | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct` — *Pediatrics* 2021) | Sebut konteks populasi & durasi secara transparan |
| Luaran 1: **Komposit *self-regulation* perilaku batita `d = 0,95; P < 0,001`** (`IK 95%: 0,43–1,45`) — efek besar | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | **WAJIB KALIBRASI:** Diukur dari komposit 3 skala (*snack delay*, *task orientation*, *ITSEA*), **BUKAN** pengukuran langsung hormon lapar–kenyang di lambung! |
| Luaran 2–4 utuh: ***responsive feeding* `d = 0,87; P < 0,002`**, ***sensitive scaffolding* `d = 0,58; P < 0,04`**, **kebiasaan makan sehat `d = 0,57; P < 0,03`** | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | Tampilkan keempat luaran utuh agar tidak menyederhanakan studi hanya ke satu indikator makan |
| Batas studi: sampel kecil (`n = 73`), evaluasi jangka pendek pasca-10 mgg, konteks pencegahan obesitas dini *Early Head Start* | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | Posisikan sebagai ***proof of principle*** plastisitas regulasi diri & pola pengasuhan |
| *Small eater* dengan energi lesu/lemah atau BB mendatar/turun → konsultasi Sp.A | Ya | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Tampil jelas pada blok Alert Crimson `s09` |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **JANGAN** menyebut `d = 0,95` dari *Recipe 4 Success* sebagai pengukuran langsung "hormon lapar–kenyang" atau "skor makan tunggal" — wajib sebut **komposit regulasi diri perilaku batita** (*snack delay*, *task orientation*, *ITSEA*) serta tampilkan ketiga luaran pendampingnya (`d = 0,87`, `d = 0,58`, `d = 0,57`).
2. **JANGAN** menyajikan *Recipe 4 Success* sebagai uji klinis penyembuhan GTM dengan gagal tumbuh berat atau bukti jangka panjang bertahun-tahun — nyatakan jujur sebagai evaluasi 10 minggu pencegahan obesitas *Early Head Start* (*proof of principle*).
3. **JANGAN** menyebut *grazing* hanya berlaku untuk makanan padat — tegaskan minuman berkalori (susu kotak, jus manis) di sela jadwal juga memicu kenyang semu.
4. **JANGAN** menyalahkan orang tua ("salah Bunda sendiri bikin sinyal anak rusak") — bingkai *grazing* dan *over-control* sebagai kebiasaan yang sering lahir dari niat baik dan sangat bisa diperbaiki.
5. **JANGAN** menyebut atau menampilkan merek komersial (merek biskuit, susu kotak, atau merek permen — di visual cukup sebut *snack delay* menunggu camilan, **jangan tampilkan merek makanan/minuman apa pun**!).
6. **JANGAN** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-2-6.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan gelombang aura Teal `#12977A` di kanan dan angka hantu `0,95` (`opacity 0.07`).
- **Zona Kiri (`x: 110–980`):**
  - Pill atas: `MODUL 2 · LESSON 2.6` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `98px`, 3 baris):
    - Baris 1: **`SINYAL LAPAR`** (`#FFFFFF`)
    - Baris 2: **`KENYANG`** (`#FCBF10`)
    - Baris 3: **`BISA DILATIH!`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFE4E0` fill, `#B82B2B` teks): `Grazing · Over-Control · RCT Pediatrics`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero gabungan `hunger-satiety-waves.svg` (kurva gelombang sehat Teal menjulang melewati zig-zag Coral putus-putus) + badge `d = 0,95` Star Yellow di sudut kanan-bawah grafik.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-02/02-06-sinyal-lapar-kenyang.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Jebakan #1: Grazing dan Rasa Kenyang Semu` | `<Timestamp t="0:48" label="Grafik Gelombang Lapar vs Grazing" />` | Mekanisme *false sense of satiety* (Goday 2019) & aturan air putih |
| `## Jebakan #2: Kontrol Berlebih (Over-Control)` | `<Timestamp t="1:22" label="Bagaimana Over-Control Menimpa Sinyal Tubuh" />` | Mekanisme *override* (Pérez-Escamilla 2021) sebelum Kalkulator Jarak Makan |
| `## Kabar Baik dari Sains: Self-Regulation Bisa Dilatih Ulang!` | `<Timestamp t="1:41" label="Desain & 4 Hasil RCT Recipe 4 Success" />` | Desain 10 minggu (`n = 73/66`) & 4 batang Cohen's `d` (`0,95 · 0,87 · 0,58 · 0,57`) |
| `Catatan Jujur Membaca RCT Recipe 4 Success` | `<Timestamp t="2:55" label="Membaca Batas Studi Secara Jujur" />` | Transparansi sampel & konteks *proof of principle* |
| `## Coba di Rumah: Detoks Grazing 5 Hari` | `<Timestamp t="3:15" label="5 Langkah Detoks Grazing" />` | Panduan 5 hari sebelum Checklist interaktif |
| `Kapan Harus ke Dokter?` | `<Timestamp t="3:39" label="3 Tanda Harus ke Sp.A" />` | Blok Alert Crimson keselamatan klinis |
