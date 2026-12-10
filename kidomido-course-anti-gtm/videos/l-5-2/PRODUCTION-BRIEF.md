# Production Brief — Lesson 5.2: Evaluasi Gigi & Rongga Mulut (*Dental Home*) (`l-5-2`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk Lesson `5.2` Kursus Anti-GTM KidoMido. Seluruh klaim mengenai batas waktu *Dental Home*, bahaya *Early Childhood Caries* (ECC `< 72 bulan`), 5 fokus pemeriksaan dini gabungan 4 dokumen resmi **AAPD *Reference Manual* 2026**, takaran pasta gigi berfluoride **1.000 ppm** (*smear* `< 3 thn` / *pea-sized* `3–6 thn`), larangan botol dot malam `> 12 bulan`, serta larangan gel anestesi topikal / benzokain telah disinkronkan 100% dengan [05-02-evaluasi-gigi-dental-home.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-02-evaluasi-gigi-dental-home.mdx) dan [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C03`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `5.2` · `videos/l-5-2/` (HTML: `/videos/l-5-2/index.html`, MP4: `/videos/l-5-2.mp4`, Poster: `/videos/l-5-2.jpg`, Captions: `/videos/l-5-2.vtt`) |
| **Judul & Subjudul** | **Evaluasi Gigi & Rongga Mulut (*Dental Home*)** — *Mengapa kunjungan pertama dokter gigi dimulai sebelum usia 12 bulan* |
| **Sumber MDX & Evidence** | [05-02-evaluasi-gigi-dental-home.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-05/05-02-evaluasi-gigi-dental-home.mdx) · [modul-05-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-05-evidence.md) (`M5-C03`) · 4 dokumen resmi AAPD 2026 terverifikasi (`aapd-2026-ecc-policy`, `aapd-2026-dental-home-policy`, `aapd-2026-periodicity`, `aapd-2026-perinatal-infant`) |
| **Target Durasi & Frame** | **3:53** (`233 detik`, `6.990 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **507 kata** (plain text di [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-2/vo-script.txt)), ritme hangat-tenang **~130,6 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **9 Scene** (`s01`–`s09`), 4 Act terstruktur + jembatan ke Lesson `5.3` |
| **Arc Emosi** | Empatik membuka mata ("nyeri kunyah diam-diam yang tak bisa diceritakan batita") → Lega & proaktif (*Dental Home* pencegahan `≤ 12 bulan`, bukan menunggu lubang hitam) → Jernih & ilmiah (bantah mitos gigi susu + 5 fokus pemeriksaan gabungan 4 pedoman AAPD 2026) → Praktis & percaya diri di kamar mandi & meja makan (pasta `1.000 ppm` *smear* vs *pea-sized*, stop botol malam, nol benzokain) → Hangat & bebas cemas (persiapan *knee-to-knee* ramah anak) → Tegas-protektif (Alert Crimson kapan segera ke Sp.KGA/IGD) → Siap lanjut ke Lesson `5.3` |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka usia (`6 bln`, `12 bln`, `< 72 bln`), konsentrasi (`1.000 ppm`), volume (`118 mL`), & slab pill miring `-2deg/-3deg` · **Poppins** (`400`–`600`) untuk rincian pemeriksaan, ceklis kunjungan, & sitasi mikro (`24–28px`) |

### Palet Dominan — Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Dental Home, Higiene & Pencegahan** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Nyeri Kunyah, Sariawan & Larangan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Erupsi, Oklusi & Tips Ramah Anak** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Pola Minum, Pedoman & Struktur** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Darurat Gigi, Bengkak & Rujuk Sp.KGA** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Instrumen** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Bahkan untuk ilustrasi posisi ***knee-to-knee*** (`s07`) maupun pemeriksaan rongga mulut (`s04`), WAJIB menggunakan **diagram kursi/lengkung gigi/kaca mulut geometris abstrak tanpa wajah manusia** dan ikon Lucide 2px dalam chip tint-100 dengan border keliling utuh (`border: 1.8px solid ...`, `rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — identitas KidoMido pojok kanan-atas (`s01`, `s09`) & thumbnail poster.
  - `illo-bowl.svg` — mangkuk makanan padat yang ditolak karena nyeri kunyah tersembunyi (`s01`).
  - `illo-heart.svg` — aksen kehangatan kunjungan bebas trauma (`s07`).
  - `illo-community.svg` — preview kolaborasi multidisiplin menuju Lesson `5.3` (`s09`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `silent-toothache-bowl.svg` — mangkuk `illo-bowl.svg` berisi potongan padat geometris berdampingan dengan **lengkung gigi flat-vector minimal** yang memancarkan dua sinyal berdenyut lembut Coral: bercak putih kapur kecil (*white spot*) di gigi depan atas dan titik merah kecil di mukosa dalam — tanpa wajah manusia (`s01`).
  2. `dental-home-timeline-0-36.svg` — garis waktu horizontal 4 tahap `0–6 bln` (Pra-Erupsi) → `6–12 bln` (**Kunjungan Pertama Dental Home!** — berbingkai perisai Teal bercahaya) → `12–24 bln` (Kontrol 6 Bln & Stop Botol Malam) → `24–36 bln` (Oklusi & Takaran Kacang Polong) (`s02`).
  3. `ecc-myth-vs-impact.svg` — kartu mitos miring `-2deg` yang tercoret rapi (`"Gigi susu nanti tanggal sendiri?"`) berhadapan dengan diagram dampak berantai ECC (`< 72 bulan`): `Bercak Putih / Lubang` → `Nyeri Mengunyah` → `Penolakan Makan & Defisiensi Nutrisi` → `Risiko IGD` + fungsi penjaga ruang gigi tetap (`s03`).
  4. `five-point-oral-radar.svg` — diagram radial 5 fokus pemeriksaan mengelilingi **lengkung gigi + kaca mulut dokter gigi geometris** di tengah: (1) CRA & *White Spot* + *Fluoride Varnish* `22.500 ppm`, (2) Nyeri & Jaringan Lunak/Sariawan, (3) Erupsi & Frenulum Berbasis Fungsi, (4) Lintasan Oklusi (`formal 2–6 thn`), (5) Konseling Higiene & Diet — dengan pita sumber 4 dokumen AAPD 2026 (`s04`).
  5. `toothbrush-dosage-compare.svg` — dua kepala sikat gigi flat-vector ukuran besar berdampingan di atas skala `1.000 ppm Fluoride · 2×/Hari`: kiri **Usia `< 3 Tahun`** dengan olesan tipis **sebesar butir beras (*smear*, ~0,1 mg F)** dalam lingkaran kaca pembesar Teal; kanan **Usia `3–6 Tahun`** dengan bulatan **sebesar kacang polong (*pea-sized*, ~0,25 mg F)** dalam lingkaran Star Yellow + badge `"Bilas Minimal"` (`s05`).
  6. `tooth-friendly-drink-rules.svg` — 4 kartu aturan minum & keamanan *teething*: botol dot malam `> 12 bln` (dicoret), kubus gula `< 2 thn` (dicoret `0 g`), gelas jus `6–12 bln` (dicoret) vs `1–3 thn ≤ 118 mL (4 oz)` (terukur), dan tube bertuliskan **`Gel Benzokain / Anestesi Topikal`** distempel silang besar Alert Crimson (`s06`).
  7. `knee-to-knee-schematic.svg` — **diagram arsitektur ergonomis top-down / side-schematic murni (TANPA wajah/karakter manusia!)** memperlihatkan 2 kursi berhadapan lutut-ke-lutut (`Kursi Orang Tua` ↔ `Kursi Sp.KGA`) dengan jembatan aman bertanda `"Zona Nyaman & Pelukan Aman"` + 4 chip persiapan (Jam Segar, Main Peran Hitung Gigi, Bahasa Positif, Ekspresi Tenang) (`s07`).
  8. `dental-urgency-2tier.svg` — 2 papan klinis Alert Crimson: kiri **`SEGERA KE Sp.KGA / IGD`** (bengkak gusi/pipi, demam+nyeri, gigi patah/goyang, sariawan luas tolak minum) vs kanan **`JADWALKAN SEGERA KE Sp.KGA`** (bercak putih kapur/lubang, bau mulut/gusi berdarah, mendadak tolak kunyah, lewat `12 bln` belum cek) (`s08`).
  9. `multidisciplinary-hub-teaser.svg` — ikon 4 cincin domain terhubung menuju pratinjau `Lesson 5.3 · Jalur Kolaborasi Multidisiplin` (`s09`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100 `52×52px`): `Sparkles`, `Calendar`, `ShieldCheck`, `Search`, `AlertTriangle`, `Ban`, `Droplets`, `Clock`, `MessageCircleHeart`, `Stethoscope`, `Ambulance`, `CheckCircle2`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia / Gemini TTS) | Catatan |
| :--- | :--- | :--- |
| *AAPD* | **a-a-pe-de** | American Academy of Pediatric Dentistry |
| *Dental Home* | **DEN-tal HOUM** | Jelas, hangat, konsisten |
| *Early Childhood Caries* | **ER-li CAILD-hud KE-ris** | Langsung diikuti "atau karies usia dini" |
| *intraoral* | **in-tra-O-ral** | Jaringan di dalam rongga mulut |
| *erupsi* | **e-RUP-si** | Proses tumbuhnya gigi |
| *frenulum* | **fre-NU-lum** | Jaringan tipis di bawah lidah/bibir |
| *oklusi* | **o-KLU-si** | Pertemuan rahang/gigi atas & bawah |
| *fluoride / ppm* | **FLU-o-raid** / **pe-pe-em** | `seribu ppm` = *seribu pe-pe-em* |
| *smear* | **SMIR** | Diikuti konteks "selapis tipis sebesar butir beras" |
| *on-demand* | **on di-MEN** | Menyusu malam *on-demand* |
| *benzokain* | **ben-zo-KA-in** | Jelas pada larangan gel anestesi topikal |
| *knee-to-knee* | **NI tu NI** | Posisi lutut-ke-lutut |
| *Sp.KGA* | Diucapkan penuh **"Dokter Gigi Spesialis Kedokteran Gigi Anak"** (di layar: `Sp.KGA`) | Sangat ramah telinga orang tua Indonesia |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Hangat, sabar, meyakinkan seperti dokter gigi anak (Sp.KGA) sahabat keluarga yang menghilangkan rasa takut orang tua terhadap ruang periksa gigi.
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo Target:** **~130 WPM** — tenang dan sangat jernih saat membacakan takaran pasta `1.000 ppm`, `0,1 mg`, batas usia `12 bulan / 2 tahun / 3–6 tahun`, dan `118 mililiter`.
- **Dinamika Emosi:**
  - `s01`: Empatik, lembut (mengajak memahami rasa ngilu yang tak terucap).
  - `s02–s04`: Cerah-informatif, terstruktur, menepis mitos tanpa menghakimi.
  - `s05–s06`: Praktis dan tegas-protektif saat menyebut larangan botol malam & gel benzokain.
  - `s07`: Hangat, ceria tenang (menciptakan bayangan kunjungan klinik yang bersahabat).
  - `s08`: Tegas, jernih, protektif (Alert Crimson).
  - `s09`: Ringan dan mengarahkan mulus ke Lesson `5.3`.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).

### Perintah CLI OpenRouter TTS (Siap Copy-Paste)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-5-2/vo-script.txt \
  --out videos/l-5-2/assets/vo.wav \
  --voice Zephyr \
  --instructions "Speak in warm, gentle, reassuring Indonesian like a trusted pediatric dentist (Sp.KGA) guiding parents (Bunda dan Ayah) on early dental care and the Dental Home concept. Keep a calm, steady pace around 130 words per minute with clear pauses between scenes. Pronounce medical and English terms smoothly: GTM (ge-te-em), AAPD (a-a-pe-de), Dental Home (DEN-tal HOUM), Early Childhood Caries (ER-li CAILD-hud KE-ris), IGD (i-ge-de), intraoral (in-tra-O-ral), erupsi (e-RUP-si), frenulum (fre-NU-lum), oklusi (o-KLU-si), fluoride (FLU-o-raid), ppm (pe-pe-em), smear (SMIR), on-demand (on di-MEN), benzokain (ben-zo-KA-in), knee-to-knee (NI tu NI). Sound empathetic when describing hidden chewing pain, crystal-clear on toothpaste measurements and drink limits, warm on trauma-free visit prep, and calmly protective on urgent dental warning signs."
```

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Clean Preventive Warmth* — **92 BPM**, kunci **F Mayor**, instrumen *felt piano*, *bright acoustic guitar harmonics*, *light glockenspiel accent* (memberi kesan bersih & segar), dan *soft warm pad*.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`).
  - **Swell antar-Act (`0:53`, `1:50`, `2:49`) & Penutup (`3:47–3:53`):** Naik halus `+3 dB`.
  - **Khusus `s08` (Alert Crimson):** Glockenspiel dan ritme berhenti; *steady low strings pad* yang tenang-protektif.

### Palet SFX Mikro Halus (`≤ -18 dB` relatif VO)
- `sfx_gentle_ping.wav` — Denyut kaca halus saat bercak putih & titik nyeri menyala (`s01`, `-20 dB`).
- `sfx_timeline_step.wav` — 4 ketukan lembut saat 4 node timeline `0–36 bulan` menyala (`s02`, `-19 dB`).
- `sfx_stamp_clear.wav` — Cap halus mencoret mitos gigi susu (`s03`) & mencoret botol malam/gula/benzokain (`s06`, `-18 dB`).
- `sfx_radar_click.wav` — 5 klik bersih untuk 5 fokus pemeriksaan rongga mulut (`s04`, `-19 dB`).
- `sfx_sparkle_clean.wav` — Kilau halus (`clean chime`) saat takaran *smear* & *pea-sized* terkunci (`s05`, `-18 dB`).
- `sfx_soft_whoosh.wav` — Transisi morfik lembut antar-scene (`-20 dB`).
- `sfx_triage_pulse.wav` — Nada rendah tenang masuk Alert Crimson (`s08`, `-18 dB`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah ini (tanpa tag `[...]` dan `**`) identik 100% karakter-demi-karakter (**507 kata**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-5-2/vo-script.txt).

### [s01 · 0:00–0:27] Hook — GTM yang Berawal dari Nyeri Kunyah Diam-Diam & Disclaimer *(59 kata)*
[empatik, lembut] Bayi dan batita belum bisa berkata, **gigiku ngilu** saat menggigit buah atau **pipi dalamku perih** kena kuah hangat. Cara paling jujur mereka melindungi diri adalah **menutup mulut** atau **melepeh makanan padat**. [jernih] Karena itu, **evaluasi gigi dan mulut** adalah bagian penting strategi **anti GTM**. [jeda 0.4s] Materi ini bersifat **edukatif** dan bukan pengganti pemeriksaan langsung **dokter gigi anak** maupun **dokter spesialis anak**.

### [s02 · 0:27–0:54] Konsep Dental Home & Aturan Emas AAPD (2026) *(58 kata)*
[hangat, membuka wawasan] Banyak orang tua baru membawa anak ke dokter gigi saat gigi sudah berlubang dan nyeri. Padahal, pedoman resmi **AAPD tahun dua ribu dua puluh enam** memperkenalkan **Dental Home**: **kemitraan pencegahan jangka panjang**. [jeda 0.3s] Kunjungan pertama direkomendasikan **dalam enam bulan setelah gigi pertama tumbuh** dan **paling lambat usia dua belas bulan**, lalu kontrol berkala tiap **enam bulan** atau sesuai risiko.

### [s03 · 0:54–1:16] Mitos Gigi Susu vs Fakta Early Childhood Caries (ECC) *(48 kata)*
[tegas namun ramah] Gigi susu memang akan tanggal, tetapi **jangan diremehkan**. **Early Childhood Caries** atau karies usia dini pada anak **di bawah tujuh puluh dua bulan** terbukti berkorelasi dengan **nyeri akut maupun kronis**, **penolakan mengunyah**, **defisiensi nutrisi**, hingga **kunjungan IGD**. Gigi susu juga menjaga **ruang tumbuh gigi tetap** dan mendukung **bicara**.

### [s04 · 1:16–1:51] Lima Fokus Pemeriksaan Dini — Gabungan 4 Dokumen Resmi AAPD (2026) *(76 kata)*
[terstruktur, jernih] Memangnya apa yang diperiksa saat anak baru punya beberapa gigi? Merujuk **gabungan empat dokumen resmi AAPD tahun dua ribu dua puluh enam**, dokter gigi anak memeriksa **lima hal utama**: **penilaian risiko karies** untuk mendeteksi **bercak putih kapur awal** jauh sebelum berlubang, **penilaian nyeri dan jaringan lunak intraoral** termasuk **sariawan tersembunyi**, **urutan erupsi serta frenulum** berdasarkan **fungsi makan nyata**, **pemantauan lintasan oklusi** yang penilaian formalnya dimulai usia **dua sampai enam tahun**, serta **konseling kebersihan dan pola makan**.

### [s05 · 1:51–2:19] Fondasi Higiene di Rumah — Sikat 2×/Hari Pasta 1.000 ppm *(61 kata)*
[praktis, sangat jelas di angka] Di rumah, fondasi utamanya sederhana namun sangat kuat menurut AAPD. **Sikat gigi** si kecil **dua kali sehari** sejak **gigi pertama tumbuh** memakai pasta gigi berfluoride **seribu ppm**. [jeda 0.3s] Untuk usia **di bawah tiga tahun**, cukup selapis tipis **sebesar butir beras** atau **smear** sekitar **nol koma satu miligram fluoride**. Di usia **tiga sampai enam tahun**, naik menjadi **sebesar kacang polong**, dengan **bilas minimal**.

### [s06 · 2:19–2:50] Pola Minum Ramah Gigi & Larangan Botol Malam / Gel Benzokain *(68 kata)*
[tegas-protektif, rapi] Lengkapi dengan **pola minum ramah gigi**. **Hentikan** kebiasaan minum **botol dot atau menyusu malam on-demand** setelah usia **dua belas bulan** agar susu tidak menggenangi gigi saat tidur. Hindari **gula tambahan di bawah usia dua tahun**, **tanpa jus buah** pada enam sampai dua belas bulan, dan maksimal **seratus delapan belas mililiter** jus murni untuk satu sampai tiga tahun. [jeda 0.3s] [penekanan tegas] Penting pula: **hindari gel anestesi topikal seperti benzokain** saat tumbuh gigi.

### [s07 · 2:50–3:14] Persiapan Kunjungan Pertama Bebas Trauma — Knee-to-Knee & 4 Tip *(52 kata)*
[hangat, menenangkan] Kunjungan dini sejak bayi justru **mencegah trauma klinik** karena belum ada tindakan menyakitkan. Dokter gigi anak biasanya memakai posisi **knee-to-knee**, sehingga tubuh si kecil tetap nyaman dalam pelukan Bunda dan Ayah. [jeda 0.3s] Pilih **jam anak segar**, ajak **main peran menghitung gigi** di rumah, dan gunakan **bahasa positif** tanpa kata sakit, suntik, atau cabut.

### [s08 · 3:14–3:39] Kapan Harus ke Sp.KGA atau IGD? (Blok Alert Crimson) *(54 kata)*
[tenang, serius, protektif] Jangan tunggu kontrol enam bulanan jika muncul tanda ini. **Segera ke Dokter Gigi Spesialis Kedokteran Gigi Anak atau IGD** bila **gusi atau pipi membengkak**, **demam disertai nyeri gigi**, **gigi patah karena jatuh**, atau **sariawan luas** hingga anak menolak minum. [jeda 0.3s] **Jadwalkan segera** pula bila terlihat **bercak putih kapur**, **lubang gigi**, atau anak **mendadak menolak mengunyah**.

### [s09 · 3:39–3:53] Ringkasan & Jembatan ke Lesson 5.3 (Jalur Kolaborasi Multidisiplin) *(31 kata)*
[hangat, menyemangati] Membangun **Dental Home sebelum dua belas bulan** melindungi kenyamanan makan sekaligus senyum si kecil. Kerjakan ceklis dan kuis di bawah, lalu lanjut ke **Lesson lima titik tiga** tentang **jalur kolaborasi multidisiplin**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Color-block Deep Teal → `s04` Dark Navy → `s05` Off-white → `s06` Color-block Slate → `s07` Off-white → `s08` Alert Crimson Deep → `s09` Dark Navy.
> *(0 permukaan sama berurutan, ≥ 2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook: GTM yang Berawal dari Nyeri Kunyah Diam-Diam & Disclaimer
- **Timing & Act:** `0:00–0:27` (`27s`) · Act 1: Membuka Kaitan Nyeri Mulut & GTM
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow lembut **Teal** `#12977A` (`opacity 0.18`) di kiri + **Kidomido Red** `#FF5757` (`opacity 0.14`) di kanan-bawah + grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `05.2 · GIGI` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Atas (`y: 105`): pill `MODUL 5 · LESSON 5.2` (`#12977A`, teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Evaluasi Gigi & Rongga Mulut (Dental Home)`**.
  - Tengah (`y: 330–760`): `silent-toothache-bowl.svg` — di kiri `illo-bowl.svg` (makanan padat geometris) dengan panah penolakan lembut; di kanan **lengkung gigi flat-vector minimal** (tanpa wajah) dengan 2 titik fokus melingkar Coral (`Bercak Putih / Ngilu` & `Sariawan Mukosa Dalam`) + dua balon teks miring `-2deg`/`+2deg` Navy-bordered `"Gigiku ngilu..."` dan `"Pipi dalamku perih..."`.
  - Bawah (`y: 865`): kartu disclaimer utuh `#1A2744` (`rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe) + chip `Stethoscope`: `"Edukasi orang tua — bukan pengganti pemeriksaan langsung Dokter Gigi Anak (Sp.KGA) maupun Sp.A"`.
- **Visual Hero:** `silent-toothache-bowl.svg` yang menghubungkan penolakan mangkuk padat dengan sumber nyeri tersembunyi di rongga mulut.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"gigiku ngilu saat menggigit buah atau pipi dalamku perih"* → Dua titik sinyal Coral pada lengkung gigi dan dua balon teks pop-in berurutan.
  - Saat VO: *"menutup mulut atau melepeh makanan padat"* → Garis koneksi bergerak ke `illo-bowl.svg` dengan pill `"Proteksi Alami Anak"`.
  - Saat VO: *"evaluasi gigi dan mulut adalah bagian penting strategi anti GTM"* → Lingkaran Teal membungkus lengkung gigi dan mangkuk bersamaan.
  - Saat VO: *"bersifat edukatif dan bukan pengganti pemeriksaan..."* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka & disclaimer medis Lesson 5.2)*
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`26.2s–27.0s`):** lengkung gigi di tengah melebar menjadi pita kalender horizontal **`0–36 Bulan`** yang menyapu layar berubah ke kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + acoustic harmonics `92 BPM`; `sfx_gentle_ping` di dua titik nyeri; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Konsep Dental Home & Aturan Emas AAPD (2026)
- **Timing & Act:** `0:27–0:54` (`27s`) · Act 1: Paradigma *Dental Home*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid halus `#E8EBF2` + halo **Teal Tint** `#D5F1E8` (`opacity 0.60`) berpusat di simpul `6–12 Bulan`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `≤ 12 BLN` (`Fredoka 700 tabular-nums`, `250px`, `#12977A`, `opacity 0.07`).
  - Header (`y: 95`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`ATURAN EMAS DENTAL HOME (AAPD, 2026)`** + sub-pill `#FFF2C7` teks `#1A2744`: `"Dalam 6 Bulan Gigi Pertama · Paling Lambat 12 Bulan"`.
  - Tengah (`y: 270–875`): `dental-home-timeline-0-36.svg` — 4 kartu tahap sejajar terhubung garis waktu putus-putus dengan node bernomor `1`–`4` (`395×505px`, `#FFFFFF`, `rx: 22px`, border keliling `1.8px`, nol left-border stripe):
    1. **`0–6 Bln` (Slate):** Pra-erupsi, bersihkan gusi lembut, cek frenulum bila ada gejala makan.
    2. **`6–12 Bln` (Teal `border 2.5px`, terangkat +14px):** **Kunjungan Pertama Dental Home!** Dalam `6 bln` gigi pertama, maksimal `12 bln`, mulai sikat `2×/hari` pasta `1.000 ppm` *smear*.
    3. **`12–24 Bln` (Star Yellow):** Kontrol berkala tiap **`6 bulan`**, stop botol malam, nol gula `< 2 thn`.
    4. **`24–36 Bln` (Navy):** Kontrol rutin `6 bulan`, penilaian formal oklusi (`2–6 thn`), transisi takaran *pea-sized* di `3 thn`.
- **Visual Hero:** Simpul 2 (`6–12 Bln`) menyala paling cerah dengan cincin perisai Teal, menonjolkan kemitraan pencegahan sejak dini.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"AAPD tahun dua ribu dua puluh enam memperkenalkan Dental Home"* → Header & garis waktu horizontal tergambar.
  - Saat VO: *"dalam enam bulan setelah gigi pertama tumbuh dan paling lambat usia dua belas bulan"* → Kartu 2 (`6–12 Bln`) terangkat dengan cahaya Teal & angka `≤ 12 BLN` berdenyut.
  - Saat VO: *"kontrol berkala tiap enam bulan atau sesuai risiko"* → Kartu 3 & 4 menyala berurutan dengan badge `Tiap 6 Bln`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD ECC Policy (Rev. 2025), Policy on the Dental Home (Rev. 2023), Periodicity of Examination — Ref Manual 2026` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut mengikuti timeline dari kiri ke kanan. **Transisi keluar (`53.2s–54.0s`):** Kartu 2 melebarkan aura Teal-nya menjadi sapuan penuh mengubah layar menjadi **Color-block Deep Teal** `s03`.
- **Cue Musik & SFX:** 4× `sfx_timeline_step`; *music swell* `+2 dB` ke `s03`.

---

### Scene `s03` — Mitos Gigi Susu vs Fakta Early Childhood Caries (ECC < 72 Bulan)
- **Timing & Act:** `0:54–1:16` (`22s`) · Act 2: Bahaya Nyata ECC & 5 Fokus Pemeriksaan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Deep Teal** `#0E7C64`.
  - Lapis 2: Pola lingkaran geometris tipis `#12977A` (`opacity 0.35`) + gradasi vignette halus `#0F1A30`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `< 72 BLN` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Kiri (`x: 120–710, y: 185–845`): Kartu Mitos miring `-2.5deg` (`#FFE4E0`, border keliling `2px` `#E5483F`, `rx: 24px`): badge `MITOS POPULER` — *"Gigi susu nanti tanggal sendiri, tak perlu dicek sebelum sakit?"* → dicoret tegas oleh pita diagonal Navy **`TIDAK TEPAT!`**.
  - Kanan (`x: 770–1800, y: 155–885`): `ecc-myth-vs-impact.svg` — Kartu Fakta putih (`1030×710px`, `rx: 24px`, border keliling `2px` `#D5F1E8`):
    - Header badge `#1A2744` teks `#FCBF10`: **`FAKTA ECC (EARLY CHILDHOOD CARIES · < 72 BULAN)`**.
    - Rantai dampak 4 chip vertikal berpanah (ikon Lucide dalam chip tint):
      1. `≥ 1 permukaan gigi sulung berlubang / non-kavitasi / hilang / ditambal`
      2. `Nyeri akut & kronis → Anak menolak mengunyah makanan padat`
      3. `Defisiensi nutrisi & risiko kunjungan IGD / rawat inap`
    - Strip bawah (`#D5F1E8`, teks `#0E7C64`): **`Fungsi Vital Gigi Susu:`** *Menjaga ruang tumbuh gigi tetap · Mendukung mengunyah & perkembangan bicara*.
- **Visual Hero:** Kartu mitos yang dicoret tajam berhadapan dengan diagram dampak klinis ECC `< 72 bulan`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Gigi susu memang akan tanggal, tetapi jangan diremehkan"* → Kartu Mitos kiri tercoret diagonal.
  - Saat VO: *"Early Childhood Caries... di bawah tujuh puluh dua bulan... nyeri akut maupun kronis, penolakan mengunyah, defisiensi nutrisi, hingga kunjungan IGD"* → 3 tingkat rantai dampak menyala berurutan ke bawah.
  - Saat VO: *"menjaga ruang tumbuh gigi tetap dan mendukung bicara"* → Strip Teal bawah menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD Policy on Early Childhood Caries (ECC): Consequences and Preventive Strategies (Rev. 2025; Ref Manual 2026:101–105)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus menuju kartu kanan. **Transisi keluar (`1:15.2–1:16.0`):** ikon kaca pembesar di butir 1 membesar menjadi cincin radar lingkaran penuh di panggung **Dark Navy** `s04`.
- **Cue Musik & SFX:** `sfx_stamp_clear` saat mitos dicoret; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Lima Fokus Pemeriksaan Dini (Gabungan 4 Dokumen Resmi AAPD 2026)
- **Timing & Act:** `1:16–1:51` (`35s`) · Act 2: Membedah Isi Pemeriksaan *Dental Home*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Lingkaran konsentris radar halus `#1A2744` + radial glow **Teal** `#12977A` (`opacity 0.22`) di pusat layar.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `5 FOKUS` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 78`): slab pill miring `-2deg` `#FCBF10` teks `#1A2744`: **`5 FOKUS PEMERIKSAAN DINI (GABUNGAN 4 PEDOMAN AAPD 2026)`**.
  - Tengah (`y: 205–905`): `five-point-oral-radar.svg` — di pusat (`x: 960, y: 500`) lingkaran ikon lengkung gigi + kaca mulut geometris (`r: 120px`, border `#12977A`); dikelilingi **5 kartu putih bersudut melengkung** (`rx: 20px`, border keliling `1.8px`, nol left-border stripe) terhubung garis putus-putus radial:
    1. **Kiri-Atas (`#12977A`):** **`01 · Risiko Karies (CRA)`** — Deteksi bercak putih kapur (*white spot*) + pertimbangan *fluoride varnish* (`5% NaF / 22.500 ppm`).
    2. **Kanan-Atas (`#FF5757`):** **`02 · Nyeri & Jaringan Lunak`** — Cek gusi, bibir, pipi dalam, lidah, sariawan/lesi mukosa tersembunyi.
    3. **Kiri-Tengah (`#5B6B8F`):** **`03 · Erupsi & Frenulum`** — Urutan gigi sulung & evaluasi frenulum **berbasis fungsi makan nyata**.
    4. **Kanan-Tengah (`#FCBF10`):** **`04 · Lintasan Oklusi`** — Pantau rahang & kebiasaan isap; penilaian formal terjadwal **2–6 tahun**.
    5. **Bawah-Tengah (`#0E7C64`, lebar `1120px`):** **`05 · Panduan Antisipatif Higiene & Diet`** — Sikat gigi `1.000 ppm`, pola minum & makan ramah gigi.
- **Visual Hero:** Radar 5-titik yang menyala searah jarum jam memindai seluruh komponen rongga mulut secara transparan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"gabungan empat dokumen resmi AAPD tahun dua ribu dua puluh enam"* → Lingkaran pusat + badge `"ECC · Dental Home · Periodicity · Perinatal/Infant"` muncul.
  - Saat VO: *"penilaian risiko karies... bercak putih kapur awal"* → Kartu `01` menyala.
  - Saat VO: *"penilaian nyeri dan jaringan lunak intraoral termasuk sariawan"* → Kartu `02` menyala.
  - Saat VO: *"urutan erupsi serta frenulum berdasarkan fungsi makan nyata"* → Kartu `03` menyala.
  - Saat VO: *"lintasan oklusi... usia dua sampai enam tahun"* → Kartu `04` menyala.
  - Saat VO: *"konseling kebersihan dan pola makan"* → Kartu `05` di bawah menyala lebar.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD ECC Policy, Policy on the Dental Home, Periodicity of Examination, & Perinatal/Infant Oral Health Care (Ref Manual 2026)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift pelan `scale 1.00→1.03`. **Transisi keluar (`1:50.2–1:51.0`):** Kartu `05` di bawah naik dan meluas menyapu layar menjadi kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** 5× `sfx_radar_click` searah jarum jam; *music swell* `+3 dB` masuk Act 3 (`s05`).

---

### Scene `s05` — Fondasi Higiene di Rumah: Sikat 2×/Hari Pasta 1.000 ppm (*Smear* vs *Pea-Sized*)
- **Timing & Act:** `1:51–2:19` (`28s`) · Act 3: Kebersihan Mulut & Pola Minum Ramah Gigi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pola gelombang air halus `#D5F1E8` (`opacity 0.50`) di bagian bawah + grid lembut `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `1.000 PPM` (`Fredoka 700 tabular-nums`, `220px`, `#12977A`, `opacity 0.06`).
  - Header (`y: 90`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`SIKAT GIGI 2× SEHARI · PASTA FLUORIDE 1.000 PPM`** + badge `#FFF2C7` teks `#1A2744`: `"Mulai Sejak Gigi Pertama Tumbuh"`.
  - Tengah (`y: 250–865`): `toothbrush-dosage-compare.svg` — 2 kartu perbandingan besar berdampingan (`790×580px`, `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kiri (border `#12977A`, chip `#D5F1E8`):** **`USIA < 3 TAHUN`**
      - Ilustrasi kepala sikat gigi flat-vector + lingkaran kaca pembesar menunjukkan **selapis tipis sebesar butir beras (*smear*)**.
      - Angka `tabular-nums`: **`~0,1 mg fluoride`** · label `"Tipis saja — aman walau belum bisa meludah"`.
    - **Kanan (border `#FCBF10`, chip `#FFF2C7`):** **`USIA 3–6 TAHUN`**
      - Ilustrasi kepala sikat gigi flat-vector + lingkaran kaca pembesar menunjukkan **bulatan sebesar kacang polong (*pea-sized*)**.
      - Angka `tabular-nums`: **`~0,25 mg fluoride`** · label `"Awasi menyikat & ludahkan busa"`.
  - Bawah tengah (pill Navy `#1A2744` teks `#D5F1E8`): **`Bilas Minimal / Tanpa Berkumur Keras`** *(agar fluoride tetap melindungi email gigi)*.
- **Visual Hero:** Perbandingan takaran *smear* vs *pea-sized* berskala jelas di atas bulu sikat geometris.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Sikat gigi si kecil dua kali sehari sejak gigi pertama tumbuh memakai pasta gigi berfluoride seribu ppm"* → Header & angka `2×/Hari · 1.000 ppm` menyala cerah.
  - Saat VO: *"di bawah tiga tahun... sebesar butir beras atau smear sekitar nol koma satu miligram"* → Kartu Kiri dan kaca pembesar *smear* membesar lembut.
  - Saat VO: *"tiga sampai enam tahun... sebesar kacang polong, dengan bilas minimal"* → Kartu Kanan *pea-sized* lalu pill `"Bilas Minimal"` muncul mantap.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD Policy on Early Childhood Caries (Rev. 2025; Ref Manual 2026:102–103)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus kiri→kanan. **Transisi keluar (`2:18.2–2:19.0`):** ikon tetes air di pill `"Bilas Minimal"` mengembang secara vertikal menjadi 4 kolom kartu pola minum di panggung **Color-block Slate** `s06`.
- **Cue Musik & SFX:** 2× `sfx_sparkle_clean` saat dua takaran terkunci; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Pola Minum Ramah Gigi & Larangan Botol Malam / Gel Benzokain
- **Timing & Act:** `2:19–2:50` (`31s`) · Act 3: Proteksi Diet & Keamanan *Teething*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Color-block Slate** `#45557A`.
  - Lapis 2: Grid halus `#5B6B8F` + cahaya tegas **Alert Crimson** `#D93B3B` (`opacity 0.16`) di kuadran kanan-bawah untuk larangan benzokain.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AMAN` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 85`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`POLA MINUM RAMAH GIGI & LARANGAN KEAMANAN`**.
  - Tengah (`y: 220–900`): `tooth-friendly-drink-rules.svg` — Grid `2 × 2` kartu instrumen putih (`805×310px`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kiri-Atas (border `#FF5757`, ikon botol + bulan dicoret):** **`Stop Botol / Menyusu Malam > 12 Bln`** — Hentikan *on-demand nocturnal* agar cairan tak menggenangi gigi saat tidur.
    2. **Kanan-Atas (border `#FCBF10`, ikon kubus gula dicoret):** **`Nol Gula Tambahan < 2 Tahun`** — Hindari minuman/makanan berpemanis tambahan.
    3. **Kiri-Bawah (border `#12977A`, ikon gelas ukur):** **`Aturan Jus Buah`** — `6–12 bln`: **0 jus** (air putih 4–8 oz / ~120–240 mL); `1–3 thn`: maks **`118 mL (4 oz)`** jus 100% buah/hari.
    4. **Kanan-Bawah (fill `#FDECEC`, border `#D93B3B`, stempel `BAN`):** **`LARANGAN GEL BENZOKAIN / ANESTESI TOPIKAL`** — Dilarang saat *teething* (AAPD, AAP & FDA — risiko methemoglobinemia).
- **Visual Hero:** 4 kartu keputusan praktis dengan kartu keempat menonjol sebagai pagar keamanan mutlak saat tumbuh gigi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"botol dot atau menyusu malam on-demand setelah usia dua belas bulan"* → Kartu 1 pop-in + stempel silang.
  - Saat VO: *"gula tambahan di bawah usia dua tahun"* → Kartu 2 pop-in + stempel `0 g`.
  - Saat VO: *"tanpa jus buah pada enam sampai dua belas bulan... maksimal seratus delapan belas mililiter"* → Kartu 3 pop-in dengan angka `0` & `≤ 118 mL`.
  - Saat VO: *"hindari gel anestesi topikal seperti benzokain saat tumbuh gigi"* → Kartu 4 Alert Crimson berdenyut tegas dengan stempel silang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD ECC Policy (2026:102–103) & Perinatal/Infant Oral Health Care (2026:361–365); larangan benzokain AAP/FDA` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan ke kanan-bawah. **Transisi keluar (`2:49.2–2:50.0`):** keempat kartu terlipat serempak membentuk denah ruang klinik hangat pada panggung Off-white `s07`.
- **Cue Musik & SFX:** 3× `sfx_stamp_clear` pada larangan botol, gula, & benzokain; *music swell* hangat masuk Act 4 (`s07`).

---

### Scene `s07` — Persiapan Kunjungan Pertama Bebas Trauma: *Knee-to-Knee* & 4 Tip
- **Timing & Act:** `2:50–3:14` (`24s`) · Act 4: Pengalaman Klinik Ramah Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo hangat **Star Yellow Tint** `#FFF2C7` (`opacity 0.60`) di kiri + **Teal Tint** `#D5F1E8` (`opacity 0.50`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TENANG` (`Fredoka 700`, `240px`, `#12977A`, `opacity 0.06`).
  - Header (`y: 85`): slab pill miring `-2deg` Teal `#12977A` teks `#FFFFFF`: **`KUNJUNGAN PERTAMA BEBAS TRAUMA`**.
  - Kiri (`x: 120–930, y: 225–900`): `knee-to-knee-schematic.svg` — kartu skema posisi **`Knee-to-Knee`** (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#12977A`): diagram geometris abstrak **2 kursi saling berhadapan (TANPA wajah/karakter manusia!)** dengan jembatan penopang lunak berlabel `"Kepala bersandar nyaman · Tubuh tetap dipeluk aman Bunda & Ayah"` + ikon `illo-heart.svg` kecil.
  - Kanan (`x: 970–1800, y: 225–900`): 4 kartu tip persiapan bertumpuk rapi (`830×150px`, `#FFFFFF`, `rx: 20px`, border keliling `1.8px` `#5B6B8F`, nol left-border stripe):
    1. **`01 · Pilih Jam Segar`** — Pagi setelah tidur cukup & sarapan, bukan jam mengantuk/lapar.
    2. **`02 · Main Peran 2–3 Hari Sebelumnya`** — Latih *"buka mulut aaaa & hitung gigi"* secara santai.
    3. **`03 · Bahasa Positif & Jujur`** — Katakan *"hitung & lap gigi"*; **coret kata** `"sakit"`, `"suntik"`, `"cabut"`, `"bor"`.
    4. **`04 · Ketenangan Bunda & Ayah`** — Nada suara rileks menjadi sinyal aman terbaik di klinik.
- **Visual Hero:** Skema posisi *knee-to-knee* abstrak nan menenangkan + coretan rapi pada kata-kata pemicu takut.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"posisi knee-to-knee, sehingga tubuh si kecil tetap nyaman dalam pelukan Bunda dan Ayah"* → Skema 2 kursi kiri bergeser rapat membentuk jembatan aman + `illo-heart.svg` menyala.
  - Saat VO: *"Pilih jam anak segar... main peran menghitung gigi... bahasa positif tanpa kata sakit, suntik, atau cabut"* → Kartu 1–4 pop-in berurutan, lalu tiga chip kata negatif di Kartu 3 dicoret rapi.
- **Sitasi Mikro (`source_on_screen`):** `Checklist persiapan 6 poin tersimpan otomatis tersedia di halaman Lesson 5.2 (Adaptasi klinis AAPD, 2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift lembut ke kanan. **Transisi keluar (`3:13.2–3:14.0`):** ikon stetoskop/tanda waspada muncul dari sudut kanan-bawah menyapu iris diagonal menuju panggung **Alert Crimson Deep** `s08`.
- **Cue Musik & SFX:** 4 ketukan marimba ringan; perkusi berhenti lembut masuk `s08`.

---

### Scene `s08` — Kapan Harus ke Sp.KGA atau IGD? (Blok Alert Crimson)
- **Timing & Act:** `3:14–3:39` (`25s`) · Act 4: Keselamatan & Urgensi Dental
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + dua papan triase putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `Sp.KGA` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Header (`y: 85`): pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`JANGAN TUNGGU KONTROL 6 BULANAN JIKA MUNCUL TANDA INI`**.
  - Tengah (`y: 225–900`): `dental-urgency-2tier.svg` — 2 papan putih sejajar (`800×645px`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    - **Kiri (badge `#D93B3B` teks `#FFFFFF` + ikon `Ambulance`):** **`SEGERA KE Sp.KGA ATAU IGD`**
      1. Pembengkakan gusi atau pipi
      2. Demam disertai nyeri gigi
      3. Gigi patah, goyang, atau terlepas akibat jatuh
      4. Sariawan sangat luas hingga anak menolak minum (risiko dehidrasi)
    - **Kanan (badge `#1A2744` teks `#FCBF10` + ikon `Stethoscope`):** **`JADWALKAN SEGERA KE Sp.KGA (+ Sp.A)`**
      1. Bercak putih kapur (*white spot*), kuning kecokelatan, atau lubang gigi
      2. Bau mulut menetap atau gusi mudah berdarah
      3. Anak **mendadak menolak mengunyah** makanan padat/bertekstur
      4. Usia sudah **> 12 bulan** namun belum pernah kunjungan *Dental Home*
- **Visual Hero:** 2 papan urgensi gigi yang tegas, simetris, dan langsung mudah dipindai orang tua.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Segera ke Dokter Gigi Spesialis Kedokteran Gigi Anak atau IGD bila gusi atau pipi membengkak, demam disertai nyeri gigi, gigi patah karena jatuh, atau sariawan luas hingga anak menolak minum"* → Papan Kiri & 4 butir menyala berurutan.
  - Saat VO: *"Jadwalkan segera pula bila terlihat bercak putih kapur, lubang gigi, atau anak mendadak menolak mengunyah"* → Papan Kanan & butir-butir kunci menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan klinis: AAPD Policy on the Dental Home & Periodicity of Examination (Ref Manual 2026)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`3:38.2–3:39.0`):** kedua papan berputar **3D flip** (`rotateY 0→180deg`) membuka panggung penutup **Dark Navy** `s09`.
- **Cue Musik & SFX:** *Steady low strings pad*; `sfx_triage_pulse` di awal; *warm F-Major chord swell* masuk `s09`.

---

### Scene `s09` — Ringkasan & Jembatan ke Lesson 5.3 (Jalur Kolaborasi Multidisiplin)
- **Timing & Act:** `3:39–3:53` (`14s`) · Act 4: Penutup & Jembatan Lesson 5.3
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual warm glow **Teal** `#12977A` (`opacity 0.22`) + **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `05.3` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 165–440`): Slab kinetik Teal **`Dental Home ≤ 12 Bln · Sikat 2× (1.000 ppm) · Nyaman Mengunyah`**.
  - Tengah-bawah (`y: 515–850`): Dua kartu langkah berikutnya berdampingan (`760×295px`, `rx: 24px`):
    - Kiri (`#0E7C64`, teks putih, ikon `CheckCircle2`): **`Isi Ceklis Persiapan & Kuis Lesson 5.2`** (`4 soal cek pemahaman`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`, `multidisciplinary-hub-teaser.svg` + `illo-community.svg`): **`Lanjut Lesson 5.3 →`** — *Jalur Kolaborasi Multidisiplin (4 Domain PFD & Bekal Konsultasi 15 Menit)*.
- **Visual Hero:** Cincin 4 domain berputar lembut di kartu pratinjau Lesson `5.3`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Dental Home sebelum dua belas bulan melindungi kenyamanan makan sekaligus senyum si kecil"* → Slab ringkasan menyala.
  - Saat VO: *"Kerjakan ceklis dan kuis di bawah, lalu lanjut ke Lesson lima titik tiga tentang jalur kolaborasi multidisiplin"* → Kartu Kiri lalu Kartu Kanan menyala hangat.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 5.3)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `3:53`.
- **Cue Musik & SFX:** `sfx_sparkle_clean` penutup; *warm F-Major resolve* meluruh bersih di `3:53`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Kunjungan pertama *Dental Home* **dalam 6 bulan setelah erupsi gigi pertama & paling lambat usia 12 bulan**, kontrol berkala umumnya tiap **6 bulan** | Ya | `aapd-2026-ecc-policy` (`pedoman`), `aapd-2026-dental-home-policy` (`pedoman`), `aapd-2026-periodicity` (`pedoman`) | Verbatim terverifikasi di *AAPD Reference Manual 2026* |
| **Definisi & dampak ECC:** anak usia **`< 72 bulan` (`< 6 tahun`)**, ≥ 1 permukaan gigi sulung berlubang/hilang/ditambal; berkorelasi dengan nyeri akut/kronis, defisiensi nutrisi, kunjungan IGD/rawat inap | Ya | `aapd-2026-ecc-policy` hal. 101–102 (`pedoman`) | Menjawab langsung mitos "gigi susu nanti tanggal sendiri" |
| **5 Fokus Pemeriksaan Dini:** CRA & *white spot* (+ *fluoride varnish* 5% NaF / `22.500 ppm`), nyeri & jaringan lunak intraoral (sariawan/lesi mukosa), erupsi & frenulum **berbasis fungsi makan**, lintasan oklusi (formal **`2–6 tahun`**), konseling higiene & diet | Ya | Gabungan 4 dokumen: `aapd-2026-ecc-policy`, `aapd-2026-dental-home-policy`, `aapd-2026-periodicity`, `aapd-2026-perinatal-infant` (`pedoman`) | **WAJIB** mencantumkan gabungan 4 dokumen AAPD 2026 (bukan ECC Policy sendirian!) |
| **Sikat gigi `2×/hari`** sejak gigi pertama tumbuh, pasta **1.000 ppm fluoride**: **`< 3 tahun` = *smear* / sebutir beras (~0,1 mg F)**; **`3–6 tahun` = *pea-sized* / kacang polong (~0,25 mg F)**; bilas minimal | Ya | `aapd-2026-ecc-policy` hal. 102–103 (`pedoman`) | Konsisten penuh dengan Modul 4 |
| **Stop botol dot / menyusu malam *on-demand* setelah 12 bulan**; **nol gula tambahan `< 2 tahun`**; **0 jus `6–12 bulan`** (air putih 4–8 oz); maks **`4 oz (~118 mL)/hari`** jus 100% buah usia **`1–3 tahun`** | Ya | `aapd-2026-ecc-policy` hal. 102–103 (`pedoman`) | Mencegah karies botol & erosi email |
| **Larangan gel anestesi topikal / gel benzokain** saat *teething* | Ya | `aapd-2026-perinatal-infant` (`pedoman`); AAP/FDA (risiko methemoglobinemia) | Wajib tegas di layar & VO |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** hanya menyitasi *ECC Policy* sendirian untuk klaim pemeriksaan sariawan/jaringan lunak, frenulum, atau oklusi — wajib rujuk gabungan 4 dokumen resmi **AAPD (2026)**.
2. **DILARANG** menganjurkan pasta gigi bebas fluoride bagi bayi/batita atau takaran sepanjang bulu sikat.
3. **DILARANG** menganjurkan botol dot saat tidur malam di atas usia 12 bulan.
4. **DILARANG** merekomendasikan gel benzokain / anestesi topikal gusi untuk meredakan nyeri tumbuh gigi.
5. **DILARANG** menilai frenulum (*tongue-tie/lip-tie*) semata dari foto visual tanpa menilai **fungsi dan gejala makan nyata**.
6. **DILARANG** menyebut merek komersial (pasta gigi, sikat gigi, botol, *teether*, atau klinik gigi).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia (termasuk pada skema *knee-to-knee*!), emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-5-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-tengah dan Star Yellow `#FCBF10` (`opacity 0.16`) di kiri-bawah, plus angka hantu `12` (`Fredoka 700 tabular-nums`, `380px`, `opacity 0.06`).
- **Zona Kiri (`x: 110–1010`):**
  - Pill atas: `MODUL 5 · LESSON 5.2` (Teal `#12977A`, teks putih).
  - Judul utama (`Fredoka 700`, `90px`, 3 baris):
    - Baris 1: **`EVALUASI GIGI`** (`#FCBF10`)
    - Baris 2: **`& DENTAL HOME`** (`#FFFFFF`)
    - Baris 3: **`SEBELUM 12 BLN`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#D5F1E8` fill, `#0E7C64` teks): `AAPD 2026 · 1.000 ppm Fluoride · Cegah Nyeri Kunyah`.
- **Zona Kanan (`x: 1050–1810`):** Ilustrasi flat-vector lengkung gigi bersih bercahaya Teal dikelilingi cincin kaca mulut geometris + 2 chip melayang (`≤ 12 Bulan` & `Smear 1.000 ppm`).
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp>` untuk `content/modul-05/05-02-evaluasi-gigi-dental-home.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Apa Itu Dental Home dan Mengapa Dimulai Sebelum Usia 12 Bulan?` | `<Timestamp t="0:27" label="Aturan Emas Dental Home (≤ 12 Bln) & Timeline 0–36 Bln" />` | Sebelum penjelasan aturan AAPD 2026 & diagram timeline |
| `<FlipCard front="Gigi susu kan nanti tanggal sendiri..." />` | `<Timestamp t="0:54" label="Mitos Gigi Susu vs Dampak Nyata Early Childhood Caries" />` | Tepat sebelum FlipCard mitos gigi susu |
| `## 2. Apa Saja yang Diperiksa Dokter Gigi Anak Saat Kunjungan Dini?` | `<Timestamp t="1:16" label="5 Fokus Pemeriksaan Dini (Gabungan 4 Pedoman AAPD 2026)" />` | Sebelum daftar 5 komponen pemeriksaan & diagram radar |
| Poin 5 `Panduan Antisipatif Higiene Mulut & Pola Makan Ramah Gigi` | `<Timestamp t="1:51" label="Takaran Pasta 1.000 ppm (Smear vs Pea-Sized) & Aturan Minum" />` | Sebelum rincian higiene mulut, stop botol malam, & larangan benzokain |
| `## 3. Mempersiapkan Kunjungan Pertama Bebas Trauma` | `<Timestamp t="2:50" label="Posisi Knee-to-Knee & 4 Tip Kunjungan Bebas Trauma" />` | Sebelum rincian persiapan & `<Checklist>` Sp.KGA |
| `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:14" label="Kapan Harus Segera ke Sp.KGA atau IGD?" />` | Tepat di atas callout urgensi kesehatan gigi |
