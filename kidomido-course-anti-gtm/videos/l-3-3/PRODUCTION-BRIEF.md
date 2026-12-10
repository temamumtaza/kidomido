# Production Brief — Lesson 3.3: Kepadatan Energi & Komposisi Menu

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `3.3` Kursus Anti-GTM KidoMido. Seluruh proporsi makronutrien Tabel 2 IDAI (2020), batas atas protein ESPGHAN (2017), pemisahan tegas **Mekanisme 1** (fisiologi kepadatan energi & *early satiety*) vs **Mekanisme 2** (dua publikasi kohort DONALD Günther et al. Juni & Des 2007 + RCT Tang et al. 2018 *AJCN* + tinjauan Tang 2018 *IJERPH*) telah disinkronkan 100% dengan `content/modul-03/03-03-kepadatan-energi-komposisi.mdx` dan `research/modul-03-evidence.md` (`M3-C03`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.3` · `videos/l-3-3/` (HTML: `/videos/l-3-3/index.html`, MP4: `/videos/l-3-3.mp4`, Poster: `/videos/l-3-3.jpg`, Captions: `/videos/l-3-3.vtt`) |
| **Judul & Subjudul** | **Kepadatan Energi & Komposisi Menu** — *Proporsi makronutrien IDAI dan risiko double protein ekstrem* |
| **Sumber MDX & Evidence** | `content/modul-03/03-03-kepadatan-energi-komposisi.mdx` · `research/modul-03-evidence.md` (`M3-C03`) · 8 sumber terverifikasi (`idai-2020-nutrisi-batita`, `idai-2018-mpasi-booklet`, `who-2023-cf`, `espghan-2017-cf`, `gunther-2007-total-protein`, `gunther-2007-protein-sources`, `tang-2018-protein-review`, `tang-2018-meat-dairy-rct`) |
| **Target Durasi & Frame** | **4:43** (`283 detik`, `8.490 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **612 kata** (plain text di `videos/l-3-3/vo-script.txt`), ritme jernih-terukur **~129,8 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + jembatan ke Lesson `3.4` |
| **Arc Emosi** | Rasa penasaran akrab ("mangkuk penuh tapi BB jalan di tempat?") → Terbuka wawasan melihat piring bayi berkebalikan dari diet dewasa (`35–60%` / `30–45%` / `10–15%`) → Paham matematika dapur `9 kkal/g vs 4 kkal/g` + bangga bahan lokal Indonesia → Kritis & jernih memisahkan dua mekanisme ilmiah *double protein* ekstrem tanpa panik → Praktis meracik porsi mungil *small eater* → Sigap ke Sp.A & Ahli Gizi saat BB mendatar |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk rentang persentase (`35–60%`, `30–45%`, `10–15%`), energi (`9 kkal/g` vs `4 kkal/g`), hasil studi (`18,37%`, `+0,33`, `+0,76`), & slab pill · **Poppins** (`400`–`600`) untuk legenda diagram, rincian studi, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Seluruh representasi makanan, neraca energi `9 vs 4 kkal/g`, perbandingan 3 mangkuk, kohort DONALD, dan RCT daging vs *dairy* wajib berupa **diagram data bersih dan objek flat-vector geometris** dengan border keliling penuh (`rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark kanan-atas penutup (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk MPASI perbandingan 3 tipe menu (`s01`, `s04`, `s08`).
  - `illo-abacus.svg` — aksen kalkulasi kepadatan kalori (`s03`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `full-bowl-flat-curve.svg` — mangkuk penuh di kiri (bubur encer sayur vs tumpukan daging tanpa nasi/minyak) dihubungkan panah ke grafik kurva berat badan mendatar di kanan, lalu disinari lencana `Kepadatan Energi`.
  2. `idai-macro-donut.svg` — donut chart presisi Tabel 2 IDAI (2020) dengan contoh titik tengah `50% Karbohidrat (35–60%)` Navy, `37% Lemak (30–45%)` Star Yellow, `13% Protein (10–15% · ≤15% ESPGHAN)` Teal, disertai tabel mikro `200 / 300 / 550 kkal/hari` dan chip catatan serat sayur secukupnya.
  3. `nine-vs-four-kcal-scale.svg` — perbandingan batang energi `1 g Lemak = 9 kkal` (Star Yellow, lebih dari 2× tinggi) vs `1 g Karbo/Protein = 4 kkal` (Slate/Teal) + 4 kapsul vitamin larut lemak (`A · D · E · K`) + sendok teh minyak/mentega (`1 sdt`) & takaran santan (`50 g`) + 5 chip protein hewani lokal (tanpa merek!).
  4. `three-bowls-density-mech1.svg` — perbandingan 3 mangkuk ukuran identik `125 mL`: (1) Bubur Encer & Banyak Sayur (kalori rendah), (2) Seimbang Padat Energi IDAI 2020 (optimal), (3) *Double Protein* Ekstrem Pangkas Karbo & Lemak (`4 kkal/g` → *early satiety* / cepat kenyang) + stempel batas tegas **`Mekanisme 1: Fisiologi Densitas Energi (≠ Studi Günther/Tang)`**.
  5. `donald-two-papers-split.svg` — dua kartu berdampingan kohort DONALD (`n = 203`): kiri **Paper 1 (Juni 2007 — Total Protein)** dengan batang `%BF` usia 7 tahun (`18,37%` vs `16,91%`, `P = 0,01`; BMI SDS `0,37 vs 0,08`); kanan **Paper 2 (Desember 2007 — Sumber Protein)** dengan pemisahan 3 kategori (*Dairy* menyala `P-trend = 0,07` vs Daging & Serealia tidak bermakna).
  6. `tang-rct-meat-vs-dairy.svg` — grafik dua arah divergensi pertumbuhan **RCT Tang et al. (2018 *AJCN*, `n = 64` bayi formula, 5–12 bln, ~15% protein)**: kiri **Daging (`n = 32`)** → `LAZ +0,33` naik Teal (`P = 0,001`), `WLZ NS (P = 0,55)`; kanan ***Dairy* (`n = 32`)** → `LAZ −0,30` turun (`P = 0,0002`), `WLZ +0,76` naik Coral (`P = 0,000002`) + chip kejujuran **Tang (2018 *IJERPH*)**.
  7. `balanced-kitchen-formula.svg` — 3 balok rumus dapur pengunci (Hewani Harian sejak 6 bln + Proporsi `35–60% / 30–45% / 10–15%` + Kendalikan *Dairy* Batita).
  8. `small-eater-spoon-pack.svg` — visual mangkuk kecil bertanda `6–8 Sendok` untuk bayi 10 bulan dengan ikon komposisi padat (nasi tim bersantan + hati ayam/ikan + `1 sdt` minyak/mentega + sedikit labu) dan meteran kalori-besi terisi penuh.
  9. `next-lesson-allergen-gate.svg` — mangkuk seimbang memunculkan 6 ikon geometris kelompok alergen menuju `Lesson 3.4 · Pengenalan Alergen Dini`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `PieChart`, `Flame`, `Scale`, `Split`, `BarChart2`, `TrendingUp`, `CheckCircle2`, `Utensils`, `AlertTriangle`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *double protein* | **DA-bel PRO-te-in** | Jernih dan akrab |
| *early satiety* | **ER-li sa-TAI-e-ti** | Didahului padanan "cepat kenyang" |
| *ESPGHAN* | **ES-pe-gan** | Konsisten lintas modul |
| *Günther* | **GUN-ter** | Pelafalan Jerman halus (ditulis `Gunther` di `vo-script.txt` agar TTS tidak tersendat umlaut) |
| *DONALD* | **DO-nald** | Kohort prospektif Dortmund |
| *dairy* | **DE-ri** | Produk olahan susu |
| *Tang, Hendricks, Krebs* | **TANG, HEN-driks, KREBS** | Jernih dan berwibawa |
| *overweight* | **o-fer-WEIT** | Natural |
| *LAZ / WLZ* | Di VO diucapkan ramah **"panjang badan"** & **"risiko overweight"** | Tampil presisi sebagai `LAZ +0,33`, `LAZ −0,30`, `WLZ +0,76` di layar |
| *small eater* | **SMOL I-ter** | Akrab di kalangan orang tua MPASI |
| *heme* | **HE-me** (atau **HIM**) | Zat besi heme yang mudah diserap |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Hangat, terstruktur, jernih, penuh semangat yang tenang seperti dokter anak & edukator gizi yang meluruskan tren media sosial tanpa menghakimi **"Bunda dan Ayah"**. Beri kontras tegas namun tetap ramah saat memisahkan **Mekanisme 1** (`s04`) dari **Mekanisme 2** (`s05`–`s06`), serta nada objektif-ilmiah saat menyebut hasil *mixed* pada tinjauan Tang (`s06`).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-3-3/vo-script.txt --out videos/l-3-3/assets/vo.wav --instructions "Speak in warm, clear, calm, evidence-based Indonesian like a friendly pediatric nutrition educator talking with parents (Bunda dan Ayah). Keep a crisp, steady pace around 130 words per minute with clean pauses between scenes and before statistical comparisons. Pronounce medical and English terms smoothly and accurately: double protein (DA-bel PRO-te-in), early satiety (ER-li sa-TAI-e-ti), ESPGHAN (ES-pe-gan), Gunther (GUN-ter), DONALD (DO-nald), dairy (DE-ri), Tang Hendricks Krebs, overweight (o-fer-WEIT), small eater (SMOL I-ter), heme (HE-me). Clearly separate Mechanism 1 (energy density physiology) from Mechanism 2 (cohort and RCT protein studies) using calm analytical clarity, celebrate affordable Indonesian local proteins warmly, and adopt a steady protective tone for the pediatrician and dietitian guidance."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **F Mayor** (*analytical-warm culinary science*), instrumen *felt piano*, *soft wooden marimba*, *light pizzicato strings* (saat membedah angka & mekanisme), dan *warm acoustic guitar*.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3 dB` saat berpindah dari Mekanisme 1 ke Mekanisme 2 (`s04→s05`) dan `+4 dB` di penutup (`s10`).
  - **Modulasi Babak:**
    - `s01`–`s03`: felt piano + marimba hangat (memperkenalkan rumus 3 makronutrien & `9 vs 4 kkal/g`).
    - `s04`–`s06`: pizzicato strings halus masuk memberi kesan investigasi ilmiah yang jernih dan berimbang.
    - `s07`–`s08`: gitar akustik hangat kembali dominan (rumus dapur & *small eater*).
    - `s09` (Alert Crimson): perkusi berhenti; *calm low strings pad* protektif.
    - `s10`: resolusi F Mayor hangat menuju Lesson `3.4`.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_donut_draw.wav` — 3 sapuan lembut saat 3 segmen donut makronutrien tergambar (`s02`).
  - `sfx_scale_boost.wav` — nada naik penuh saat batang `9 kkal/g` melesat melebihi `4 kkal/g` (`s03`).
  - `sfx_divider_lock.wav` — klik bersih saat garis pemisah tegas `Mekanisme 1 ≠ Mekanisme 2` terkunci (`s04`, `s05`).
  - `sfx_chart_pop.wav` — 2 nada kontras halus pada grafik divergensi daging vs *dairy* (`s06`).
  - `sfx_spoon_fill.wav` — denting hangat saat meteran kalori mangkuk *small eater* terisi penuh (`s08`).
  - `sfx_caution_pulse.wav` — denyut lembut pada blok Sp.A & Ahli Gizi (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (612 kata) dengan plain text di `videos/l-3-3/vo-script.txt`.

### [s01 · 0:00–0:24] Hook — Mangkuk Penuh Tapi BB Jalan di Tempat? *(52 kata)*
[hangat, menggugah rasa ingin tahu] Mangkuknya selalu habis, tapi kok **berat badan si kecil jalan di tempat**? Di satu sisi ada bubur encer penuh sayur, di sisi lain tren **double protein ekstrem** yang memangkas nasi dan minyak. [jernih, terstruktur] Di **Lesson tiga titik tiga**, kita bedah **kepadatan energi**, **proporsi IDAI**, dan **dua mekanisme terpisah** di balik tren double protein.

### [s02 · 0:24–0:55] Piring Bayi Bukan Diet Dewasa — Proporsi Resmi Tabel 2 IDAI (2020) *(67 kata)*
[terstruktur, meyakinkan] Piring bayi berkebalikan dari diet dewasa. Menurut **Tabel dua IDAI dua ribu dua puluh**, energi MPASI terdiri dari **karbohidrat tiga puluh lima sampai enam puluh persen**, **lemak tiga puluh sampai empat puluh lima persen**, dan **protein sepuluh sampai lima belas persen**, sejalan batas **ESPGHAN maksimal lima belas persen**. [penekanan lembut] Sayur dan buah tetap harian sesuai WHO, namun **secukupnya** karena IDAI mengingatkan serat berlebih menghambat serapan zat gizi penting.

### [s03 · 0:55–1:25] Matematika Kepadatan Energi (`9 vs 4 kkal/g`) & Bahan Lokal Indonesia *(65 kata)*
[jernih, praktis] Mengapa lemak bayi besar? **Satu gram lemak memberi sembilan kilokalori**, lebih dari dua kali lipat karbohidrat dan protein yang **empat kilokalori per gram**, serta membantu serapan **vitamin A, D, E, dan K**. IDAI mencontohkan **satu sendok teh minyak, margarin, atau mentega** per makan, atau **lima puluh gram santan**. [hangat, memberdayakan] Protein hewani harian cukup **bahan lokal**: hati ayam, telur, kembung, lele, dan ayam kaya zat besi heme.

### [s04 · 1:25–2:10] Meluruskan *Double Protein* — Mekanisme 1: Fisiologi Densitas Energi & *Early Satiety* *(97 kata)*
[analitis, jernih] Mari luruskan **double protein**. Memakai dua lauk hewani boleh asal proporsi total seimbang. Masalah muncul pada **double protein ekstrem** yang memangkas karbohidrat dan lemak, dan ada **dua mekanisme terpisah** yang jangan dicampur. [penekanan tegas] **Mekanisme pertama** adalah **fisiologi kepadatan energi dan early satiety** sesuai IDAI: memangkas karbohidrat dan lemak **sembilan kilokalori per gram** demi menumpuk protein **empat kilokalori per gram** menurunkan kalori per sendok, sementara protein membuat lambung mungil **cepat kenyang** sebelum target **dua ratus, tiga ratus, atau lima ratus lima puluh kilokalori** tercapai. [jeda 0.3s] Ingat, risiko berat badan mandek ini **hukum densitas energi**, bukan hasil studi Gunther maupun Tang.

### [s05 · 2:10–2:57] Mekanisme 2 (Bagian A): Dua Paper Kohort DONALD (Günther et al., Juni & Des 2007) *(102 kata)*
[objektif-ilmiah, teratur] Barulah **Mekanisme kedua** membahas kelebihan protein **di atas lima belas persen** dan sumbernya. Pada **paper pertama kohort DONALD** oleh **Gunther Juni dua ribu tujuh** terhadap **dua ratus tiga anak**, peneliti **hanya menguji total protein** dan mendapati asupan tinggi usia dua belas sampai dua puluh empat bulan berkorelasi dengan indeks massa tubuh serta lemak tubuh usia tujuh tahun lebih tinggi, **delapan belas koma tiga tujuh persen dibanding enam belas koma sembilan satu persen**. [jeda 0.3s] Pada **paper kedua Desember dua ribu tujuh** di kohort sama, peneliti **memisahkan sumber protein** dan melihat tren lemak tubuh di dua belas bulan berasal dari **dairy**, bukan daging atau serealia.

### [s06 · 2:57–3:41] Mekanisme 2 (Bagian B): RCT Daging vs *Dairy* (Tang 2018 *AJCN*) & Kejujuran Bukti (*IJERPH*) *(96 kata)*
[analitis, akurat, jujur] **Uji acak terkontrol Tang, Hendricks, dan Krebs dua ribu delapan belas** di **American Journal of Clinical Nutrition** pada **enam puluh empat bayi formula** lima sampai dua belas bulan menguatkan ini: pada protein setara lima belas persen, **kelompok daging** menaikkan panjang badan **plus nol koma tiga tiga** tanpa menaikkan risiko overweight, sedangkan **dairy** menurunkan panjang badan **minus nol koma tiga nol** dan menaikkan **risiko overweight plus nol koma tujuh enam**. [jeda 0.3s] [jujur, proporsional] Di tinjauan naratifnya di **International Journal of Environmental Research and Public Health**, Tang jujur mencatat bukti observasional sumber protein masih **beragam** dan riset bayi ASI terus berkembang.

### [s07 · 3:41–4:00] Rumus Dapur Anti-Bingung *(41 kata)*
[hangat, tegas-positif] Rumus dapurnya jelas, Bunda dan Ayah: **protein hewani harian sejak enam bulan**, jaga proporsi **sepuluh sampai lima belas persen** bersama **karbohidrat tiga puluh lima sampai enam puluh persen** dan **lemak tiga puluh sampai empat puluh lima persen**, serta kendalikan **dairy** batita.

### [s08 · 4:00–4:18] Simulasi *Small Eater* (10 Bulan · 6–8 Sendok) *(38 kata)*
[praktis, membangkitkan optimisme] Untuk bayi sepuluh bulan **small eater** yang sanggup **enam sampai delapan sendok**, sajikan **nasi tim cincang bersantan**, **hati ayam atau ikan empuk**, **satu sendok teh minyak atau mentega**, plus sedikit labu agar tiap suapan padat kalori dan besi.

### [s09 · 4:18–4:29] Kapan Harus ke Sp.A & Ahli Gizi? (Blok Alert Crimson) *(24 kata)*
[serius, tenang, protektif] Bila **berat badan mendatar atau turun**, **jangan menaikkan protein ekstrem atau memberi suplemen kalori tanpa resep**; segera konsultasikan ke **dokter anak dan ahli gizi**.

### [s10 · 4:29–4:43] Ringkasan & Jembatan ke Lesson 3.4 *(30 kata)*
[hangat, menyemangati] Kini **rumus kepadatan energi** di tangan Bunda dan Ayah. Kerjakan studi kasus dan kuis di bawah, lalu di **Lesson tiga titik empat** kita tuntaskan Modul tiga dengan **pengenalan alergen dini**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Deep Teal → `s05` Off-white → `s06` Dark Navy → `s07` Color-block Slate → `s08` Off-white → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook: Mangkuk Penuh Tapi BB Jalan di Tempat?
- **Timing & Act:** `0:00–0:24` (`24s`) · Act 1: Dilema Mangkuk Penuh vs Kalori Rendah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow **Star Yellow** `#FCBF10` (`opacity 0.14`) kiri + **Teal** `#12977A` (`opacity 0.18`) kanan + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.3 · ENERGI` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 110`): pill `MODUL 3 · LESSON 3.3` (`#12977A` teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Kepadatan Energi & Komposisi Menu`**.
  - Tengah (`y: 350–780`): `full-bowl-flat-curve.svg` — dua mangkuk ekstrem kiri (`Bubur Encer + Banyak Sayur` & `Double Protein Pangkas Nasi/Minyak`) dihubungkan panah ke grafik timbangan mendatar Coral, lalu diterangi lencana Teal `"Kepadatan Energi (Energy Density)"`.
- **Visual Hero:** `full-bowl-flat-curve.svg` — kurva mendatar berubah menjadi lengkung naik sehat saat lencana `Kepadatan Energi` menyala.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Mangkuknya selalu habis, tapi kok berat badan si kecil jalan di tempat?"* → Kurva timbangan mendatar menyala Coral.
  - Saat VO: *"bubur encer penuh sayur... double protein ekstrem yang memangkas nasi dan minyak"* → Dua kartu ekstrem muncul di kiri.
  - Saat VO: *"kepadatan energi, proporsi IDAI, dan dua mekanisme terpisah"* → 3 chip Teal-Yellow berjejer rapi.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka Lesson 3.3)*
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`23.2s–24.0s`):** lingkaran pinggiran mangkuk `illo-bowl.svg` membesar melingkar menjadi cincin donut chart makronutrien di atas kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + marimba `90 BPM`; `sfx_wood_tick`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Piring Bayi Bukan Diet Dewasa: Proporsi Resmi Tabel 2 IDAI (2020)
- **Timing & Act:** `0:24–0:55` (`31s`) · Act 1: Standar Makronutrien IDAI & ESPGHAN
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid **Slate Tint** `#E8EBF2` + halo lembut **Star Yellow Tint** `#FFF2C7` di belakang donut chart.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TABEL 2` (`Fredoka 700`, `240px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`PROPORSI MAKRONUTRIEN MPASI (TABEL 2 IDAI 2020)`**.
  - `idai-macro-donut.svg` — layout dua kolom:
    - **Kiri (`620px`):** Donut chart presisi (`50%` Karbo Navy, `37%` Lemak Star Yellow, `13%` Protein Teal) berlabel tengah `MPASI Seimbang · 100% kkal`.
    - **Kanan (`940px`):** 3 kartu rentang resmi (`#FFFFFF`, `rx: 18px`, border keliling `2px`, nol left-border stripe) + 1 strip catatan serat:
      1. **Karbohidrat (border `#1A2744`):** **`35–60%`** · *6–8 bln: 70–120 · 9–11 bln: 100–180 · 12–23 bln: 190–330 kkal/hari*.
      2. **Lemak Sehat (border `#FCBF10`):** **`30–45%`** · *6–8 bln: 60–90 · 9–11 bln: 90–130 · 12–23 bln: 170–250 kkal/hari*.
      3. **Protein Hewani (border `#12977A`):** **`10–15%`** · **`≤ 15% ESPGHAN (2017)`** · *20–30 / 30–45 / 55–80 kkal/hari*.
      4. **Strip Sayur & Buah (`#E8EBF2`):** *Harian (WHO 2023), tapi **secukupnya** — serat berlebih hambat serapan zat gizi (IDAI 2020)*.
- **Visual Hero:** `idai-macro-donut.svg` yang menggambar ketiga busur cincin makronutrien dengan transisi stroke halus.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"karbohidrat tiga puluh lima sampai enam puluh persen"* → Busur Navy & Kartu 1 menyala.
  - Saat VO: *"lemak tiga puluh sampai empat puluh lima persen"* → Busur Star Yellow & Kartu 2 menyala.
  - Saat VO: *"protein sepuluh sampai lima belas persen, sejalan batas ESPGHAN maksimal lima belas persen"* → Busur Teal & Kartu 3 + badge `≤ 15% ESPGHAN` menyala.
  - Saat VO: *"Sayur dan buah tetap harian... namun secukupnya karena IDAI mengingatkan serat berlebih menghambat serapan"* → Strip serat bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Tabel 2 IDAI (2020); ESPGHAN Position Paper (Fewtrell et al., 2017 — ≤ 15%); WHO Guideline (2023)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`54.2s–55.0s`):** busur Star Yellow (`Lemak 30–45%`) lepas dari donut, melurus vertikal menjadi batang `9 kkal/g` di atas panggung gelap Navy `s03`.
- **Cue Musik & SFX:** 3× `sfx_donut_draw`; `sfx_wood_tick` pada strip serat; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Matematika Kepadatan Energi (`9 vs 4 kkal/g`) & Bahan Lokal Indonesia
- **Timing & Act:** `0:55–1:25` (`30s`) · Act 1: Peran Lemak & Protein Hewani Lokal
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Radial glow **Star Yellow** `#FCBF10` (`opacity 0.16`) di kiri + **Teal** `#12977A` (`opacity 0.16`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `9 vs 4` (`Fredoka 700 tabular-nums`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`MATEMATIKA KEPADATAN ENERGI & BAHAN LOKAL`**.
  - `nine-vs-four-kcal-scale.svg` — 2 zona berdampingan:
    - **Kiri (`720px`):** Dua batang energi kontras tinggi (`tabular-nums`):
      - Batang tinggi Star Yellow **`1 g Lemak = 9 kkal`** (`> 2×` lebih padat!) + 4 kapsul vitamin **`A · D · E · K`**.
      - Batang pendek Slate/Teal **`1 g Karbo / Protein = 4 kkal`**.
    - **Kanan (`860px`):** Dua kartu dapur praktis (`#0F1A30`, border keliling `1.8px`, `rx: 20px`, nol left-border stripe):
      - **Takaran Lemak IDAI (2020) (border `#FCBF10`):** **`1 sdt`** minyak / margarin / mentega per makan, ATAU **`50 g`** santan.
      - **Protein Hewani Lokal Kaya Zat Besi Heme (border `#12977A`):** 5 chip ramah kantong: **`Hati Ayam`** · **`Telur`** · **`Ikan Kembung`** · **`Ikan Lele`** · **`Ayam Lokal`** *(nol keharusan bahan impor mahal!)*.
- **Visual Hero:** `nine-vs-four-kcal-scale.svg` dengan batang `9 kkal/g` melesat melebihi 2× lipat batang `4 kkal/g`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Satu gram lemak memberi sembilan kilokalori, lebih dari dua kali lipat karbohidrat dan protein yang empat kilokalori per gram"* → Batang `9 kkal` melesat naik melampaui `4 kkal`.
  - Saat VO: *"serapan vitamin A, D, E, dan K"* → 4 kapsul `A D E K` memantul menyala.
  - Saat VO: *"satu sendok teh minyak, margarin, atau mentega per makan, atau lima puluh gram santan"* → Kartu takaran lemak kanan-atas menyala.
  - Saat VO: *"bahan lokal: hati ayam, telur, kembung, lele, dan ayam kaya zat besi heme"* → 5 chip lokal kanan-bawah pop-in berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020 — takaran minyak/mentega 1 sdt, santan 50 g); WHO (2023 — pangan hewani harian lokal)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan ke kanan. **Transisi keluar (`1:24.2–1:25.0`):** batang `9 kkal` dan `4 kkal` membelah horizontal menjadi panggung perbandingan 3 mangkuk di atas Color-block Deep Teal `s04`.
- **Cue Musik & SFX:** `sfx_scale_boost` saat batang `9 kkal` melesat; 5× `sfx_wood_tick` pada chip bahan lokal; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Meluruskan *Double Protein* — Mekanisme 1: Fisiologi Densitas Energi & *Early Satiety*
- **Timing & Act:** `1:25–2:10` (`45s`) · Act 2: Memisahkan Tegas Mekanisme 1 dari Mekanisme 2
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola garis geometris lembut `#12977A` (`opacity 0.35`) + 3 kartu mangkuk putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `MEKANISME 1` (`Fredoka 700`, `200px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`MEKANISME 1 · FISIOLOGI KEPADATAN ENERGI & EARLY SATIETY`**.
  - Sub-banner klarifikasi atas (`#D5F1E8`, `rx: 14px`): **`Klarifikasi:`** *Gabung 2 lauk hewani BOLEH asal proporsi total tetap 35–60% Karbo · 30–45% Lemak · 10–15% Protein!*
  - `three-bowls-density-mech1.svg` — 3 kartu mangkuk `125 mL` sejajar (`510×430px`, `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Bubur Encer + Banyak Sayur** (border Coral `#E5483F`): Penuh air/serat · Tanpa lemak → `Kalori rendah · BB seret`.
    2. **Seimbang IDAI 2020** (border Teal `#12977A`, highlight): Karbo `35–60%` + Lemak `30–45% (9 kkal/g)` + Hewani `10–15%` → **`Padat Energi · Target 200/300/550 kkal Tercapai`**.
    3. ***Double Protein* Ekstrem Pangkas Lemak** (border Crimson `#D93B3B`): Karbo & lemak dipangkas · Protein cuma `4 kkal/g` → **`Early Satiety (Cepat Kenyang) · Risiko BB Mandek`**.
  - **Stempel Pemisah Ilmiah Wajib di Bawah (`y: 825`, fill `#1A2744`, border keliling `#FCBF10`, `rx: 16px`):** chip `Split` kuning + teks putih: **`GARIS PEMISAH ILMIAH: Ini hukum fisiologi densitas energi (IDAI 2020) — BUKAN temuan studi kohort Günther maupun RCT Tang!`**.
- **Visual Hero:** `three-bowls-density-mech1.svg` dengan meteran "penuh lambung" vs "kalori tercapai" pada tiap mangkuk.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Memakai dua lauk hewani boleh asal proporsi total seimbang"* → Sub-banner klarifikasi atas menyala.
  - Saat VO: *"Mekanisme pertama adalah fisiologi kepadatan energi dan early satiety... sembilan kilokalori... empat kilokalori... cepat kenyang"* → 3 kartu mangkuk muncul, Kartu 3 menyorot `4 kkal/g` + `Early Satiety`.
  - Saat VO: *"risiko berat badan mandek ini hukum densitas energi, bukan hasil studi Gunther maupun Tang"* → Stempel pemisah Navy-Yellow di bawah menghantam terkunci tegas.
- **Sitasi Mikro (`source_on_screen`):** `Prinsip fisiologi kepadatan energi & proporsi makronutrien: Tabel 2 IDAI (2020); ESPGHAN (2017)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out melihat garis pemisah bawah. **Transisi keluar (`2:09.2–2:10.0`):** stempel pemisah bawah bergeser naik membelah layar membuka panggung data terang Off-white `s05` (`MEKANISME 2`).
- **Cue Musik & SFX:** Pizzicato strings halus masuk; `sfx_divider_lock` tegas saat stempel pemisah muncul; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Mekanisme 2 (Bagian A): Dua Paper Kohort DONALD (Günther et al., Juni & Des 2007)
- **Timing & Act:** `2:10–2:57` (`47s`) · Act 2: Bukti Kohort Kelebihan Protein (`> 15%`) & Sumber Protein
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Analytical dot-grid **Slate Tint** `#E8EBF2` + banner konteks atas Navy `#1A2744`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2 PAPER` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`MEKANISME 2 · KOHORT DONALD (GÜNTHER ET AL., 2007 · n = 203)`**.
  - `donald-two-papers-split.svg` — 2 kartu studi sejajar (`780×610px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#5B6B8F`) — `PAPER 1 · Juni 2007 (AJCN · Total Protein Saja)`:**
      - Badge penjelas Slate: **`Hanya Menguji TOTAL Protein (Tidak Pisah Dairy vs Daging)`**.
      - Grafik batang `% Lemak Tubuh (%BF) Usia 7 Thn` (asupan tinggi usia `12 & 18–24 bln`): **`18,37%`** (Coral) vs **`16,91%`** (Teal), `P = 0,01` · BMI SDS `0,37 vs 0,08` (`P = 0,04`; `OR 2,39`).
      - Catatan jujur: *Studi kohort prospektif → asosiasi, bukan sebab-akibat mutlak*.
    - **Kartu Kanan (Border `#12977A`) — `PAPER 2 · Desember 2007 (AJCN · Sumber Protein)`:**
      - Badge penjelas Teal: **`Memisahkan Sumber Protein di Usia 12 Bulan`**.
      - 3 chip perbandingan hasil `%BF` usia 7 tahun (`protein hewani P-trend = 0,008`):
        - **`Protein Dairy (Susu)`** → Tren positif (`P-trend = 0,07`) · Disorot Coral/Yellow.
        - **`Daging`** → Tidak menunjukkan tren serupa (Slate tenang).
        - **`Serealia`** → Tidak menunjukkan tren serupa (Slate tenang).
- **Visual Hero:** `donald-two-papers-split.svg` — animasi pemisahan jelas antara Paper Juni (`Total Protein`) dan Paper Desember (`Sumber Protein: Dairy vs Daging/Serealia`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"paper pertama kohort DONALD oleh Gunther Juni dua ribu tujuh terhadap dua ratus tiga anak... hanya menguji total protein"* → Kartu kiri + badge `Total Protein Saja` pop-in.
  - Saat VO: *"delapan belas koma tiga tujuh persen dibanding enam belas koma sembilan satu persen"* → Dua batang `%BF` naik dengan counter `tabular-nums`.
  - Saat VO: *"paper kedua Desember dua ribu tujuh di kohort sama, peneliti memisahkan sumber protein... berasal dari dairy, bukan daging atau serealia"* → Kartu kanan + sorotan khusus chip `Protein Dairy` menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Günther et al., Am J Clin Nutr Jun 2007 (PMID 17556702) & Des 2007 (PMID 18065597); Kohort DONALD n = 203` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut dari Paper 1 ke Paper 2. **Transisi keluar (`2:56.2–2:57.0`):** dua chip `Daging` dan `Dairy` di kartu kanan membesar menjadi dua pilar uji klinis RCT di atas panggung gelap Navy `s06`.
- **Cue Musik & SFX:** `sfx_divider_lock`; 2× `sfx_chart_pop`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Mekanisme 2 (Bagian B): RCT Daging vs *Dairy* (Tang 2018 *AJCN*) & Kejujuran Bukti (*IJERPH*)
- **Timing & Act:** `2:57–3:41` (`44s`) · Act 2: Bukti Eksperimental RCT & Kejujuran Ilmiah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow kontras **Teal** `#12977A` (`opacity 0.20`) kiri (Daging) + **Coral** `#FF5757` (`opacity 0.16`) kanan (*Dairy*) + sumbu baseline nol putih tipis.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RCT · n=64` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`RCT TANG, HENDRICKS & KREBS (2018 · AJCN · n = 64 BAYI FORMULA)`**.
  - Sub-label kontekstual: `Usia 5–12 Bulan · Total Protein Identik (~3 g/kg/hari · ~15% Kalori)`.
  - `tang-rct-meat-vs-dairy.svg` — dua kartu divergensi (`770×470px`, fill `#1A2744`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    - **Kiri (Border `#12977A`) — `KELOMPOK MPASI DAGING (n = 32)`:**
      - Panjang Badan (**LAZ**): **`+0,33`** (`P = 0,001`) — panah naik Teal bersinar!
      - Berat/Panjang (**WLZ**): **`+0,30` (`P = 0,55`, Tidak Bermakna)** — risiko *overweight* tetap terkendali.
    - **Kanan (Border `#FF5757`) — `KELOMPOK MPASI DAIRY (n = 32)`:**
      - Panjang Badan (**LAZ**): **`−0,30`** (`P = 0,0002`) — panah turun Slate/Coral.
      - Berat/Panjang (**WLZ**): **`+0,76`** (`P = 0,000002`) — panah naik Coral (indikator risiko *overweight*).
  - **Banner Kejujuran Ilmiah di Bawah (`y: 815`, fill `#45557A`, border keliling `#E8EBF2`, `rx: 16px`):** **`Tinjauan Tang (2018 · Int J Environ Res Public Health):`** *Bukti observasional sumber protein masih beragam (mixed) & riset khusus bayi ASI terus berkembang*.
- **Visual Hero:** `tang-rct-meat-vs-dairy.svg` — batang divergensi atas/bawah yang bergerak berlawanan arah secara presisi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Uji acak terkontrol Tang, Hendricks, dan Krebs... enam puluh empat bayi formula... protein setara lima belas persen"* → Header, sub-label, dan dua rangka kartu menyala.
  - Saat VO: *"kelompok daging menaikkan panjang badan plus nol koma tiga tiga tanpa menaikkan risiko overweight"* → Batang kiri `LAZ +0,33` melesat naik Teal.
  - Saat VO: *"dairy menurunkan panjang badan minus nol koma tiga nol dan menaikkan risiko overweight plus nol koma tujuh enam"* → Batang kanan `LAZ −0,30` turun dan `WLZ +0,76` melesat Coral.
  - Saat VO: *"International Journal of Environmental Research and Public Health, Tang jujur mencatat bukti observasional... masih beragam dan riset bayi ASI terus berkembang"* → Banner kejujuran bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Tang, Hendricks & Krebs, Am J Clin Nutr 2018 (PMC6128676, RCT n = 64); Tang, Int J Environ Res Public Health 2018 (PMC6121580)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-out memperlihatkan perbandingan utuh. **Transisi keluar (`3:40.2–3:41.0`):** banner kejujuran bawah meluas menjadi Color-block Slate `s07` yang menyusun 3 balok rumus dapur.
- **Cue Musik & SFX:** 2× `sfx_chart_pop` pada divergensi; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Rumus Dapur Anti-Bingung
- **Timing & Act:** `3:41–4:00` (`19s`) · Act 3: Sintesis Praktis untuk Orang Tua
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal halus `#5B6B8F` (`opacity 0.25`) + cahaya radial putih lembut di tengah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RUMUS` (`Fredoka 700`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`3 KUNCI RUMUS DAPUR SEIMBANG ANTI-BINGUNG`**.
  - `balanced-kitchen-formula.svg` — 3 kartu vertikal besar (`510×500px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **`01 · Hewani Harian Sejak 6 Bln`** (chip Teal `CheckCircle2`) — Daging, ayam, ikan lokal, telur, hati setiap hari (WHO 2023; IDAI).
    2. **`02 · Jaga Proporsi IDAI`** (chip Star Yellow `PieChart`) — **`Karbo 35–60% · Lemak 30–45% · Protein 10–15%`** (nol pangkas karbo/lemak!).
    3. **`03 · Kendalikan Dairy Batita`** (chip Navy `Scale`) — Utamakan lauk padat hewani; susu tetap dalam batas wajar.
- **Visual Hero:** 3 kartu rumus yang terkunci serempak dengan animasi centang bersih.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"protein hewani harian sejak enam bulan"* → Kartu 1 memantul.
  - Saat VO: *"proporsi sepuluh sampai lima belas persen bersama karbohidrat tiga puluh lima sampai enam puluh persen dan lemak tiga puluh sampai empat puluh lima persen"* → Kartu 2 memantul.
  - Saat VO: *"kendalikan dairy batita"* → Kartu 3 memantul.
- **Sitasi Mikro (`source_on_screen`):** `Sintesis: WHO (2023); IDAI (2018 & 2020); ESPGHAN (2017); Günther (2007); Tang (2018)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`3:59.2–4:00.0`):** ketiga kartu rumus menyatu masuk ke dalam mangkuk kecil `6–8 sendok` di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** Gitar akustik hangat kembali dominan; 3× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Simulasi *Small Eater* (10 Bulan · 6–8 Sendok)
- **Timing & Act:** `4:00–4:18` (`18s`) · Act 3: Aksi Praktis di Dapur Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.55`) di tengah + dot-grid ringan `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–8 SDM` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`SIMULASI DAPUR · SMALL EATER 10 BULAN (6–8 SENDOK)`**.
  - `small-eater-spoon-pack.svg` — mangkuk kecil `illo-bowl.svg` di kiri dengan meteran "Padat Kalori & Zat Besi" penuh + 4 kartu bahan di kanan (`#FFFFFF`, `rx: 18px`, border keliling `1.8px` `#12977A`, nol left-border stripe):
    1. **Nasi Tim Cincang Bersantan** *(Karbo + Lemak 9 kkal/g)*.
    2. **Hati Ayam / Ikan Empuk** *(Protein Hewani + Zat Besi Heme)*.
    3. **`+ 1 sdt` Minyak / Mentega** *(Booster Densitas Energi)*.
    4. **Sedikit Labu Lembut** *(Vitamin & rasa, nol serat berlebih)*.
- **Visual Hero:** Animasi 4 bahan masuk ke mangkuk kecil membuat bar kalori & zat besi melesat ke zona hijau penuh.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bayi sepuluh bulan small eater yang sanggup enam sampai delapan sendok"* → Mangkuk kecil + badge `6–8 Sendok` muncul.
  - Saat VO: *"nasi tim cincang bersantan, hati ayam atau ikan empuk, satu sendok teh minyak atau mentega, plus sedikit labu"* → 4 kartu bahan masuk satu per satu mengisi meteran kalori & besi.
- **Sitasi Mikro (`source_on_screen`):** `Studi kasus interaktif tersedia di halaman Lesson 3.3 (adaptasi prinsip IDAI, 2020)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`4:17.2–4:18.0`):** ikon kurva berat badan di sudut kanan membesar menyapu latar menjadi Alert Crimson `s09`.
- **Cue Musik & SFX:** `sfx_spoon_fill` hangat; perkusi berhenti lembut masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Sp.A & Ahli Gizi? (Blok Alert Crimson)
- **Timing & Act:** `4:18–4:29` (`11s`) · Act 4: Keselamatan Klinis Gizi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + kartu klinis putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `Sp.A` (`Fredoka 700`, `290px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `Stethoscope`: **`BERAT BADAN MENDATAR / TURUN? JANGAN EKSPERIMEN SENDIRI!`**
  - 2 kartu besar berdampingan (`770×470px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    - **Kiri (Chip `AlertTriangle` Crimson):** **`JANGAN Lakukan Sendiri Tanpa Resep:`** *Menaikkan protein secara ekstrem atau memberi suplemen tinggi kalori sendiri*.
    - **Kanan (Chip `Stethoscope` Teal):** **`SEGERA Konsultasi Sp.A & Ahli Gizi:`** *Evaluasi akar medis (ADB, ISK, alergi) & hitung target kejar tumbuh (catch-up growth) yang aman dan personal*.
- **Visual Hero:** Dua kartu kontras "Jangan" vs "Segera Konsultasi" yang sangat tegas dan protektif.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"berat badan mendatar atau turun, jangan menaikkan protein ekstrem atau memberi suplemen kalori tanpa resep"* → Kartu kiri memantul tegas.
  - Saat VO: *"segera konsultasikan ke dokter anak dan ahli gizi"* → Kartu kanan menyala bersih.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi weight faltering & catch-up growth — konsultasi Sp.A & Ahli Gizi` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`4:28.2–4:29.0`):** kedua kartu melakukan **3D flip** (`rotateY 0→180deg`) membuka kartu jembatan penutup di atas panggung Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; `sfx_caution_pulse`; *warm F-Major swell* menyambut `s10`.

---

### Scene `s10` — Ringkasan & Jembatan ke Lesson 3.4
- **Timing & Act:** `4:29–4:43` (`14s`) · Act 4: Penutup & Jembatan Lesson 3.4
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Tri-tone warm glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 15%, **Coral** `#FF5757` 12%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `03.4` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas (`y: 175`): 3 badge angka rumus dapur (`Karbo 35–60%` · `Lemak 30–45% (9 kkal/g)` · `Protein 10–15%`).
  - Tengah-bawah (`y: 540`): `next-lesson-allergen-gate.svg` — dua kartu langkah berikutnya (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Kerjakan Studi Kasus & Kuis Lesson 3.3`** (`simulasi small eater + 4 pertanyaan`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Lanjut Lesson 3.4 (Penutup Modul 3) →`** — *Pengenalan Alergen Dini (LEAP, LEAP-On, EAT & Protokol Aman)*.
- **Visual Hero:** 3 badge proporsi berkilau rapi, lalu kartu kanan membuka preview 6 ikon kelompok alergen.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"rumus kepadatan energi di tangan Bunda dan Ayah"* → 3 badge angka proporsi menyala.
  - Saat VO: *"Kerjakan studi kasus dan kuis di bawah, lalu di Lesson tiga titik empat kita tuntaskan Modul tiga dengan pengenalan alergen dini"* → Kartu kiri lalu kartu kanan `Lesson 3.4` menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 3.4)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:43`.
- **Cue Musik & SFX:** *Warm F-Major resolve* berakhir bersih di `4:43`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| **Tabel 2 IDAI (2020):** Karbohidrat **`35–60%`** (`70–120` / `100–180` / `190–330 kkal`), Protein **`10–15%`** (`20–30` / `30–45` / `55–80 kkal`), Lemak **`30–45%`** (`60–90` / `90–130` / `170–250 kkal`) | Ya | `idai-2020-nutrisi-batita` (`edukasi_klinis`); `espghan-2017-cf` (`pedoman`: protein `≤ 15%`) | Eksak terhadap target energi harian MPASI (`200 / 300 / 550 kkal/hari`) |
| Lemak **`9 kkal/g`** vs Karbohidrat & Protein **`4 kkal/g`**; contoh lemak dapur IDAI: **`1 sdt`** minyak/mentega/margarin atau **`50 g`** santan; serat sayur berlebih hambat serapan zat gizi | Ya | `idai-2020-nutrisi-batita` (`edukasi_klinis`) + ilmu gizi dasar (vit A, D, E, K) | Jangan klaim kata "vitamin A, D, E, K" sebagai kutipan teks artikel IDAI 2020 — sajikan sebagai fungsi gizi dasar |
| **Mekanisme 1** (*double protein* ekstrem pangkas karbo & lemak → turun kalori/gram + *early satiety* → BB mandek) = **fisiologi densitas energi IDAI (2020)** | Ya | `idai-2020-nutrisi-batita` (`edukasi_klinis`) | **WAJIB** dipisahkan tegas — JANGAN diklaim sebagai luaran studi kohort Günther atau RCT Tang! |
| **Mekanisme 2 — Paper 1 Günther et al. (Juni 2007, *AJCN*, `PMID 17556702`, DONALD `n = 203`):** **total protein** tinggi usia 12 & 18–24 bln → BMI SDS (`0,37 vs 0,08`, `P = 0,04`) & `%BF` usia 7 thn (`18,37% vs 16,91%`, `P = 0,01`) | Ya | `gunther-2007-total-protein` (`kohort` prospektif) | **WAJIB:** Sebut eksplisit paper Juni 2007 hanya menguji **total protein** (tidak memisahkan *dairy* vs daging) |
| **Mekanisme 2 — Paper 2 Günther et al. (Desember 2007, *AJCN*, `PMID 18065597`, DONALD `n = 203`):** di usia 12 bln, protein hewani terkait `%BF` 7 thn (`P-trend = 0,008`), tren berasal dari ***dairy*** (`P-trend = 0,07`), **bukan daging/serealia** | Ya | `gunther-2007-protein-sources` (`kohort` prospektif) | Wajib dipisahkan sebagai publikasi Desember 2007 tersendiri |
| **Mekanisme 2 — RCT Tang, Hendricks & Krebs (2018, *AJCN*, `PMC6128676`, `n = 64` bayi formula 5–12 bln, ~15% protein):** **Daging** `LAZ +0,33` (`P = 0,001`), `WLZ NS` (`P = 0,55`); ***Dairy*** `LAZ −0,30` (`P = 0,0002`), `WLZ +0,76` (`P = 0,000002`) | Ya | `tang-2018-meat-dairy-rct` (`rct`) | Jujur menyebut populasi bayi formula; lengkapi dengan ulasan **Tang (2018, *Int J Environ Res Public Health*, `PMC6121580` — BUKAN *Nutrients*!)** yang mencatat bukti observasional masih *mixed* & riset bayi ASI terus berkembang |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** mencampuradukkan **Mekanisme 1** (fisiologi kepadatan energi & *early satiety* bila memangkas karbo/lemak) sebagai temuan studi Günther (2007) atau Tang (2018).
2. **DILARANG** mengatribusikan pemisahan *dairy* vs daging ke paper Günther **Juni 2007** (`PMID 17556702`) — itu berasal dari paper kedua **Desember 2007** (`PMID 18065597`).
3. **DILARANG** menulis jurnal `PMC6121580` (Tang, 2018) sebagai *Nutrients* — nama jurnal resminya adalah ***International Journal of Environmental Research and Public Health*** (`IJERPH`), dan RCT primernya terbit di ***Am J Clin Nutr*** (`PMC6128676`).
4. **DILARANG** melarang protein hewani harian atau mengatakan semua *double protein* berbahaya — tegaskan protein hewani wajib harian sejak 6 bulan dalam proporsi seimbang `10–15%`.
5. **DILARANG** menganjurkan menaikkan protein ekstrem atau memakai suplemen tinggi kalori tanpa resep dokter anak & ahli gizi saat BB seret.
6. **DILARANG** menyebut merek komersial (merek minyak zaitun, mentega tawar, keju, santan kemasan, atau susu formula).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-3.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Star Yellow `#FCBF10` di tengah-kanan dan Teal `#12977A` di kiri-bawah, plus angka hantu `9:4` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · LESSON 3.3` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris):
    - Baris 1: **`KEPADATAN ENERGI`** (`#FCBF10`)
    - Baris 2: **`& PROPORSI MENU`** (`#FFFFFF`)
    - Baris 3: **`MPASI SEIMBANG`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `Lemak 30–45% (9 kkal/g) · Bedah Tren Double Protein`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero gabungan `idai-macro-donut.svg` (`35–60% · 30–45% · 10–15%`) berpasangan dengan batang `9 kkal/g vs 4 kkal/g`.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-03-kepadatan-energi-komposisi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Proporsi Makronutrien Resmi IDAI (2020): Keseimbangan yang Sering Terbalik` | `<Timestamp t="0:24" label="Proporsi Tabel 2 IDAI (35–60% / 30–45% / 10–15%) & 9 vs 4 kkal/g" />` | Sebelum diagram donut makronutrien & tabel kalori per usia |
| `### Mekanisme 1: Risiko Cepat Kenyang & Berat Badan Mandek (Fisiologi Kepadatan Energi)` | `<Timestamp t="1:25" label="Mekanisme 1: Densitas Energi & Early Satiety (Terpisah dari Günther/Tang)" />` | Sebelum perbandingan 3 mangkuk kepadatan energi |
| `### Mekanisme 2: Kelebihan Protein Kronis (> 15%, Terutama Produk Susu/Dairy)...` | `<Timestamp t="2:10" label="Mekanisme 2: Dua Paper DONALD Günther (2007) & RCT Tang (2018)" />` | Sebelum bedah bukti kohort & RCT daging vs *dairy* |
| `## Simulasi Dapur: Merancang Menu Padat Energi untuk Small Eater` | `<Timestamp t="4:00" label="Simulasi Porsi Mungil 6–8 Sendok Padat Kalori & Zat Besi" />` | Sebelum komponen `<CaseStudy>` bayi 10 bulan *small eater* |
| `<Callout type="doctor" title="Kapan Harus Konsultasi ke Dokter & Ahli Gizi...">` | `<Timestamp t="4:18" label="Peringatan Sp.A & Ahli Gizi Saat Berat Badan Mendatar" />` | Blok Alert Crimson larangan eksperimen protein/suplemen tanpa resep |
