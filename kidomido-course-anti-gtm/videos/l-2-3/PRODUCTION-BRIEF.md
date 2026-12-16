# Production Brief — Lesson 2.3: Sinyal Lapar–Kenyang yang Rusak — Grazing, Kontrol Berlebih & Overfeeding Susu

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.3** Kursus Anti-GTM KidoMido (struktur Modul 2: **5 Non-Medis `2.1`–`2.5` → 2 Medis `2.6`–`2.7`**). Seluruh klaim, batas volume susu antar-pedoman, klarifikasi WHO 2023 vs 2005, serta ke-4 luaran RCT *Recipe 4 Success* telah disinkronkan 100% dengan `content/modul-02/02-03-sinyal-lapar-kenyang-overfeeding-susu.mdx` dan `research/modul-02-evidence.md`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.3` · `videos/l-2-3/` (HTML: `/videos/l-2-3/index.html`, MP4: `/videos/l-2-3.mp4`, Poster: `/videos/l-2-3.jpg`, Captions: `/videos/l-2-3.vtt`) |
| **Judul & Subjudul** | **Sinyal Lapar–Kenyang yang Rusak: Grazing, Kontrol Berlebih & Overfeeding Susu** — *Mengapa ngemil sela dan susu berlebih mematikan rasa lapar, serta bukti self-regulation bisa dilatih ulang* |
| **Sumber MDX & Evidence** | `content/modul-02/02-03-sinyal-lapar-kenyang-overfeeding-susu.mdx` · `research/modul-02-evidence.md` · 13 sumber terverifikasi (`goday-2019-pfd-consensus`, `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success`, `satter-sdor`, `idai-2015-gtm`, `kerzner-2015-feeding-difficulties`, `cdc-2026-cows-milk`, `cdc-2026-iron`, `nasem-2020-feeding`, `who-2023-cf`, `idai-2013-adb`, `idai-2016-adb`, `aap-2010-iron-deficiency`) |
| **Target Durasi & Frame** | **4:40** (`280 detik`, `8.400 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **605 kata** (plain text eksak di `videos/l-2-3/vo-script.txt`), ritme hangat **~129,6 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **11 Scene** (`s01`–`s11`), 4 Act terstruktur |
| **Arc Emosi** | "Aha!" instan yang hangat (rekaman mundur pukul 12.00 siang: 2 botol susu, biskuit, susu kotak) → Pencerahan mekanisme tanpa rasa bersalah (*grazing*, *overfeeding* susu + batas mL & klarifikasi WHO 2023, serta *over-control*) → Harapan ilmiah yang sangat jujur (RCT *Recipe 4 Success* `n = 73/66`, `d = 0,95` komposit perilaku + 3 luaran lain + batas studi) → Aksi pemulihan terstruktur (Detoks *Grazing* & Tata Ulang Susu 5 Hari) → Kesiapsiagaan klinis (Alert Crimson + rujukan ADB ke Lesson 2.6) → Antusias menuju Lesson 2.4 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#C99300` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka volume mL, jam, nilai Cohen's `d`, judul, & slab pill · **Poppins** (`400`–`600`) untuk label grafik, tabel pedoman, & sitasi mikro (`24–26px`, kontras ≥ 4.5:1) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang. Seluruh botol/kotak susu dan camilan wajib **polos geometris tanpa merek komersial**.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas di `s01`, `s11`, & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg` — basis mangkuk nasi tim pukul 12.00 (`s01`) & porsi makan ramah (`s09`).
  - `illo-journal.svg` — ikon pendukung untuk catatan 24 jam & Checklist 5 Hari (`s09`).
  - `illo-abacus.svg` — aksen pengukur volume harian (`s04`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `rewind-noon-compass.svg` — garis waktu mundur `12.00 ← 11.15 (½ Kotak Susu) ← 09.45 (2 Biskuit) ← Pagi (2 Botol Susu)` dengan ikon polos tanpa merek + kompas biologis mini *Self-Regulation* dikelilingi 3 magnet jebakan (`Grazing`, `Overfeeding Susu`, `Over-Control`) (`s01`).
  2. `hunger-satiety-waves.svg` — grafik 3 zona horizontal (`Zona Lapar Sehat` `#D5F1E8`, `Zona Kenyang Semu` `#FFF2C7`, `Zona Kenyang Puas` `#E8EBF2`) dengan 2 kurva hidup `stroke-dashoffset`: kurva sinus sehat Teal (`07.00 · 09.30 · 12.00 · 15.00 · 18.00` + tetes air putih) vs kurva zig-zag Coral *grazing* yang terjebak datar di zona kenyang semu (`s02`).
  3. `stomach-vessels-adb.svg` — bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu naik mengisi `78%` ruang hingga mengimpit strip sempit makanan padat `22%`) berpasangan dengan 3 kartu rantai domino (`Early Satiety` → `Serapan Besi Terhambat` → `Risiko ADB ↔ Lesson 2.6`) (`s03`).
  4. `milk-age-gate-and-ruler.svg` — instrumen 2-beat presisi: Beat 4A gerbang `< 12 Bulan` (gelas susu sapi utuh dicoret Coral + `Perdarahan Usus & Beban Ginjal` vs kartu Teal `ASI / Formula 12 mg/L`); Beat 4B penggaris batas `≥ 12 Bulan` (`0 → 800 mL` dengan 4 bilah pedoman: **RWJF-HER 2017 `≤ 473 mL`**, **ESPGHAN `< 500 mL`**, **IDAI `500–600 mL`**, **RWJF-HER/AAP 2019 `~473–710 mL`**) + kartu gelap Navy **`Klarifikasi WHO (2023) ≠ WHO (2005)`** (`s04`).
  5. `override-signal-meter.svg` — gelombang sinyal internal Teal lembut (`"Aku sudah cukup"`) yang ditekan mendatar oleh blok eksternal Coral berstempel **`OVERRIDE · "2 Suap Lagi!"`** (`s05`).
  6. `rct-study-badge.svg` — kartu desain ilmiah bersih RCT *Recipe 4 Success* (`n = 73 / 66`, `18–36 bln`, `Early Head Start`, `10 Minggu`, `Blinded Assessment`, `Masak 3–6 Bahan`) (`s06`).
  7. `cohen-d-bars-r4s.svg` — grafik batang horizontal 4 luaran primer Nix et al. (2021) dengan garis vertikal referensi `d = 0,50 (Sedang)` & `d = 0,80 (Besar)` + panel kalibrasi pop-out di bawah Bar 1 (`Snack Delay`, `Task Orientation`, `ITSEA` · `Komposit Perilaku ≠ Hormon Lambung`) (`s07`).
  8. `proof-balance-card.svg` — neraca metodologi jujur kiri Slate (`Batas Studi`) vs kanan Teal (`Proof of Principle · Bisa Dilatih Ulang`) (`s08`).
  9. `detox-5-day-stepper.svg` — jalur 5 langkah pemulihan jeda lapar & audit susu (`5 Titik Makan`, `Air Putih Saja`, `Audit & Turunkan Susu`, `Stop 2 Suap Lagi + Dapur`, `Evaluasi Hari 5`) (`s09`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip bulat/squircle tint-100): `Clock`, `Compass`, `Droplets`, `Waves`, `Ruler`, `ShieldOff`, `FlaskConical`, `BarChart3`, `Scale`, `CalendarCheck`, `Stethoscope`, `AlertTriangle`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *self-regulation* | **self re-gyu-LEI-syen** | Jernih dan hangat |
| *grazing* | **GREI-zing** | Konsisten di seluruh video |
| *overfeeding* | **o-ver-FI-ding** | Jelas, tanpa nada menyalahkan |
| *false sense of satiety* | **fols sens of sa-TAI-e-ti** | Jeda mikro sebelum padanan "rasa kenyang semu" |
| *IDAI / CDC / AAP / WHO* | **i-de-a-i** / **se-de-se** / **a-a-pe** / **we-ha-o** | Eja huruf konsisten |
| *ESPGHAN* | **es-pe-GAN** | Mantap, tidak terburu |
| *RWJF HER* | **er-we-je-ef ha-e-er** | Rapi, tenang |
| *over-control* | **O-ver kon-TROL** | Datar, empatik |
| *override* | **o-ver-RAID** | Tegas, jelas |
| *Pérez-Escamilla* | **PE-res es-ka-MI-ya** | Pelafalan Spanyol lembut pada *ll* |
| *Recipe Four Success* | **RE-si-pi for sak-SES** | Ditulis *Four* di `vo-script.txt` agar TTS 100% akurat |
| *Pediatrics* | **pe-di-A-triks** | Nama jurnal ilmiah |
| *Early Head Start* | **ER-li hed start** | Rapi dan informatif |
| *responsive feeding* | **ri-SPON-sif FI-ding** | Hangat |
| *sensitive scaffolding* | **SEN-si-tif SKA-fol-ding** | Jelas pada kata kedua |
| *nilai d / p* | **nilai de** / **pe kurang dari** | Eja konsisten huruf Indonesia yang halus |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Mentor parenting medis yang **hangat, jernih, penuh harapan, dan 100% bebas rasa bersalah** — membuat **Bunda dan Ayah** tersenyum lega saat menyadari pola ngemil/susu harian ("oh, pantas perutnya belum sempat kosong!"), tegas namun ramah pada aturan susu `< 12 bulan` vs `≥ 12 bulan`, serta tenang-kredibel ketika membacakan keempat angka statistik RCT *Recipe 4 Success*.
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* `80 Hz`, *de-esser* lembut `6–8 kHz`.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-3/vo-script.txt \
  --out videos/l-2-3/assets/vo.wav \
  --instructions "Speak in warm, reassuring, clear Indonesian like a friendly pediatrician guiding parents (Bunda dan Ayah) without blame. Keep a steady conversational rhythm around 130 words per minute with clear natural pauses between paragraphs. Pronounce acronyms and scientific/English terms cleanly: self-regulation (self re-gyu-LEI-syen), grazing (GREI-zing), overfeeding (o-ver-FI-ding), false sense of satiety (fols sens of sa-TAI-e-ti), CDC (se-de-se), IDAI (i-de-a-i), ESPGHAN (es-pe-GAN), RWJF HER (er-we-je-ef ha-e-er), AAP (a-a-pe), WHO (we-ha-o), over-control, override (o-ver-RAID), Perez-Escamilla (PE-res es-ka-MI-ya), Recipe Four Success (RE-si-pi for sak-SES), Pediatrics (pe-di-A-triks), Early Head Start, responsive feeding, sensitive scaffolding. Pronounce single letters d and p as Indonesian 'de' and 'pe', and slow down subtly when reading milk limits and the four Cohen's d statistics so parents absorb every figure easily."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **F Mayor** (*curious-warm editorial*), instrumen *soft marimba*, *felt piano*, petikan *acoustic guitar*, *warm strings pad* untuk babak RCT, dan *subtle shaker* pada babak aksi 5 hari.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-31 LUFS` saat bicara), naik halus `+3,5 dB` di jeda transisi morfik `0.6–0.8s`.
  - **Modulasi Babak:**
    - `s01`–`s02`: muted pluck + felt piano ritmis (mengikuti mundurnya jam dan kurva gelombang lapar).
    - `s03`–`s05`: bass hangat + marimba terukur (bedah data batas susu & *over-control*).
    - `s06`–`s08`: *warm strings pad* melapisi piano (nuansa optimis dan kredibel ilmiah RCT *Recipe 4 Success*).
    - `s09`: ritme segar teratur + shaker lembut (aksi pemulihan 5 hari).
    - `s10` (Alert Crimson): perkusi berhenti total, menyisakan *calm low pad* protektif (`-19 dB`).
    - `s11`: akor resolusi F Mayor penuh optimisme menuju Lesson 2.4.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun):**
  - `sfx_clock_rewind.wav` — 3 klik lembut jam mundur (`s01`).
  - `sfx_water_drop.wav` — satu tetes air jernih saat pesan "air putih saja" (`s02`, `s09`).
  - `sfx_liquid_fill.wav` — suara aliran lembut sangat pelan saat bejana lambung terisi (`s03`).
  - `sfx_ruler_snap.wav` — klik presisi lembut pada 4 bilah penggaris mL (`s04`).
  - `sfx_bar_rise.wav` — 4 nada naik bertingkat (F–G–A–C) untuk 4 bar Cohen's `d` (`s07`).
  - `sfx_caution_pulse.wav` — dua denyut bass lembut (bukan sirine) saat masuk Alert Crimson (`s10`).
  - `sfx_chime_clear.wav` — denting hangat pada *Proof of Principle* (`s08`) & penutup (`s11`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini **100% identik kata-per-kata (605 kata)** dengan plain text di `videos/l-2-3/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:29] Hook 12.00 Siang, Kompas 3 Jebakan & Disclaimer Medis *(62 kata)*
[hangat, bercerita akrab] Bunda dan Ayah, jam **dua belas siang** nasi tim sudah siap, tapi baru **tiga sendok** si kecil mendorong mangkuknya. [penasaran lembut] Ternyata sejak pagi ia sudah minum **dua botol susu**, makan **biskuit**, lalu menyeruput **susu kotak** lagi. [membuka wawasan] Kompas biologis **self-regulation** mudah terganggu **tiga kebiasaan** dari niat baik: **grazing**, **overfeeding susu**, dan **kontrol berlebih**. [jeda 0.35s] [jernih] Ingat, materi ini **edukasi orang tua**, bukan pengganti dokter spesialis anak.

### [s02 · 0:29–0:55] Jebakan #1 — *Grazing* & Rasa Kenyang Semu (Goday 2019) *(56 kata)*
[informatif, jernih] Jebakan pertama, **grazing**. Konsensus **Goday** mendefinisikan grazing sebagai konsumsi makanan atau minuman berkalori **sedikit-sedikit sepanjang hari**. Sepotong biskuit atau beberapa teguk susu menaikkan gula darah sesaat dan memicu **rasa kenyang semu**, atau **false sense of satiety**, sehingga radar lapar tak menyala di jam makan. [tenang, mantap] **IDAI dan Ellyn Satter** sepakat: di sela jadwal, berikan **air putih saja**.

### [s03 · 0:55–1:22] Jebakan #2a — *Overfeeding* Susu: 3 Dampak Berantai & Risiko ADB (→ Lesson 2.6) *(59 kata)*
[terstruktur, penuh perhatian] Jebakan kedua adalah **grazing cair tersering**: **overfeeding susu**. Pertama, **lambung mungil batita** cepat penuh cairan sehingga menekan lapar padat. Kedua, **CDC dan IDAI** mengingatkan susu sapi miskin zat besi dan **menghambat serapan besi** dari makanan. Ketiga, susu berlebih memicu **Anemia Defisiensi Besi** yang menurunkan nafsu makan dan berisiko mengganggu belajar, **jembatan menuju akar medis di Lesson dua titik enam**.

### [s04 · 1:22–2:18] Jebakan #2b — Larangan `< 12 Bln` (CDC 2026), Batas `≥ 12 Bln` & Klarifikasi WHO 2023 vs 2005 *(122 kata)*
[tegas, jernih, tempo terjaga agar angka mudah dicerna] Perhatikan tegas **batas usianya**. Di **bawah dua belas bulan**, **CDC melarang susu sapi utuh** karena risiko **perdarahan usus** dan **beban ginjal**; utamakan **ASI** atau formula terfortifikasi **dua belas miligram besi per liter** sesuai dokter. [jeda 0.4s] Mulai **dua belas bulan**, susu cukup pelengkap sekitar **dua porsi produk susu polos per hari**: batas **IDAI lima ratus sampai enam ratus mililiter**, **ESPGHAN di bawah lima ratus mililiter**, **RWJF HER dua ribu tujuh belas maksimal empat ratus tujuh puluh tiga mililiter**, dan **AAP sekitar empat ratus tujuh puluh tiga sampai tujuh ratus sepuluh mililiter**. [jeda 0.4s] [penekanan klarifikasi jernih] **Klarifikasi tegas**: **WHO dua ribu dua puluh tiga tidak menetapkan batas mililiter baku** dan melarang susu berpemanis; angka **dua ratus sampai lima ratus mililiter** berasal dari **WHO dua ribu lima** khusus anak **non-ASI**.

### [s05 · 2:18–2:34] Jebakan #3 — Kontrol Berlebih (*Over-Control*) Menimpa Radar Tubuh *(34 kata)*
[empatik, tanpa menghakimi] Jebakan ketiga, **kontrol berlebih** atau **over-control**, seperti mendesak **dua suap terakhir** demi piring licin saat anak sudah kenyang. Sintesis **Perez-Escamilla** mengingatkan tekanan ini berpotensi **menimpa, atau override**, sinyal lapar-kenyang internal dan menghambat kemandirian makan.

### [s06 · 2:34–2:58] Kabar Baik Sains — Desain RCT *Recipe 4 Success* (Nix 2021) *(52 kata)*
[bertanya lembut, lalu langsung melegakan] Apakah sinyal itu rusak permanen? [jeda 0.3s] **Tidak, Bunda dan Ayah.** Uji acak terkontrol **Recipe Four Success** oleh **Nix** di **Pediatrics** melibatkan **tujuh puluh tiga** pasangan orang tua dan batita **delapan belas sampai tiga puluh enam bulan** peserta **Early Head Start**, dengan **enam puluh enam** menyelesaikan **sepuluh minggu** memasak sederhana bersama dan **penilai tersamar**.

### [s07 · 2:58–3:34] Empat Luaran Primer RCT *Recipe 4 Success* (Presisi `d = 0,95`) *(77 kata)*
[tempo tenang, artikulasi presisi pada tiap angka] **Empat luaran primernya** jelas. Pertama, **komposit regulasi diri perilaku batita** meningkat besar dengan nilai **d nol koma sembilan lima** dan **p kurang dari nol koma nol nol satu**; [penekanan jujur] ingat, ini **komposit perilaku** menunggu camilan, fokus tugas, dan regulasi emosi, **bukan hormon lambung langsung**. [jeda 0.35s] Kedua, **responsive feeding** naik besar dengan **d nol koma delapan tujuh**. Ketiga, **sensitive scaffolding** naik sedang dengan **d nol koma lima delapan**. Keempat, **kebiasaan makan sehat** naik sedang dengan **d nol koma lima tujuh**.

### [s08 · 3:34–3:48] Transparansi Batas Studi & Makna *Proof of Principle* *(31 kata)*
[rendah hati, kredibel] Secara jujur, sampelnya kecil, evaluasinya **jangka pendek sepuluh minggu**, dan berfokus **pencegahan obesitas dini**, bukan GTM gagal tumbuh. [hangat, optimis] Namun sebagai **bukti prinsip**, regulasi diri batita dan pengasuhan **sangat bisa dilatih ulang**.

### [s09 · 3:48–4:10] Pemulihan Jeda Lapar — Detoks *Grazing* & Audit Susu 5 Hari *(47 kata)*
[praktis, menyemangati] Di rumah, pulihkan **jeda lapar lima hari**: tetapkan **lima titik makan** berjeda **dua sampai tiga jam** dengan **air putih** di sela jadwal, ukur dan turunkan bertahap susu berlebih serta **pisahkan dari lauk hewani**, hentikan desakan dua suap lagi, libatkan batita di dapur, lalu amati di **hari kelima**.

### [s10 · 4:10–4:29] Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson) *(42 kata)*
[serius, tenang, protektif] **Segera ke dokter anak** bila **satu sampai dua minggu** tertata anak tetap tak lapar atau selalu berhenti **dua sampai tiga suap**, susu berlebih disertai tampak **pucat** atau belum **skrining anemia sekitar dua belas bulan**, maupun **berat badan mendatar, turun**, atau anak **lesu**.

### [s11 · 4:29–4:40] Penutup, 2 Kalkulator Interaktif & Jembatan ke Lesson 2.4 *(23 kata)*
[hangat, ceria] Uji **kalkulator jarak makan dan batas susu** di bacaan, lalu lanjut ke **Lesson dua titik empat** tentang **oromotor, jendela tekstur, dan kesehatan gigi**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Off-white `#F6F7F4` → `s05` Navy `#1A2744` → `s06` Color-block Warm Yellow `#FFF2C7` → `s07` Deep Navy `#0F1A30` → `s08` Off-white `#F6F7F4` → `s09` Color-block Deep Teal `#0E7C64` → `s10` Alert Crimson Deep `#B82B2B` → `s11` Navy `#1A2744`. *(0 pengulangan permukaan berturut-turut, ≥2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Hook 12.00 Siang, Kompas 3 Jebakan & Disclaimer Medis
- **Timing & Act:** `0:00–0:29` (`29s`) · Act 1: Misteri "Kenapa Tak Pernah Lapar?"
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow (**Coral** `#FF5757` opacity `0.14` kiri-atas; **Teal** `#12977A` opacity `0.18` kanan-bawah) + garis rel waktu horizontal halus `#5B6B8F` (`opacity 0.3`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `12:00` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`52×52px`).
  - Atas (`y: 120`): pill `MODUL 2 · LESSON 2.3` + slab judul miring `-2deg` Star Yellow `#FCBF10`: **`Sinyal Lapar–Kenyang & Susu`**.
  - Tengah (`y: 315–720`): `rewind-noon-compass.svg` — 2 micro-zone berurutan:
    - *Zone 1A (`0:00–0:13`):* Rewind timeline `12.00` (mangkuk didorong `3 Sendok · Stop`) ← `11.15` (½ Kotak Susu polos) ← `09.45` (2 Biskuit polos) ← `Pagi` (2 Botol Susu polos).
    - *Zone 1B (`0:13–0:23`):* Kompas biologis **`Self-Regulation`** menyala di tengah, lalu 3 magnet pengganggu Coral/Yellow mendekat: **`#1 Grazing`**, **`#2 Overfeeding Susu`**, **`#3 Over-Control`**.
  - Bawah (`y: 855`): strip disclaimer horizontal `#1A2744` (`rx: 18px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip `Stethoscope`: `"Edukasi orang tua — bukan pengganti pemeriksaan langsung Sp.A"`.
- **Visual Hero:** `rewind-noon-compass.svg` — semua wadah susu & biskuit 100% polos geometris tanpa merek; nol wajah/maskot.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"jam dua belas siang... baru tiga sendok si kecil mendorong mangkuknya"* → Mangkuk tergeser menjauh dengan badge `3 Sendok · Stop`.
  - `0:06` Saat VO: *"dua botol susu, makan biskuit, lalu menyeruput susu kotak lagi"* → 3 node rewind menyala Coral berurutan.
  - `0:13` Saat VO: *"Kompas biologis self-regulation mudah terganggu tiga kebiasaan... grazing, overfeeding susu, dan kontrol berlebih"* → Timeline memusat jadi kompas + 3 chip jebakan muncul mengelilingi jarum yang oleng.
  - `0:23` Saat VO: *"materi ini edukasi orang tua, bukan pengganti..."* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(skenario ilustratif & disclaimer Lesson 2.3)*
- **Gerak Kamera & Transisi Morfik:** Drift mengikuti timeline lalu zoom-in ke kompas. **Transisi keluar (`0:28.2–0:29.0`):** garis horizontal kompas memanjang melintasi layar (*horizontal axis wipe*) membuka grafik gelombang di kanvas terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** Muted pluck + felt piano `90 BPM`; 3× `sfx_clock_rewind`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Jebakan #1: *Grazing* & Rasa Kenyang Semu (Goday 2019)
- **Timing & Act:** `0:29–0:55` (`26s`) · Act 2: Tiga Pengganggu Kompas Lapar
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: 3 pita zona horizontal tipis di area plot (`Zona Lapar Sehat` `#D5F1E8` 55%, `Zona Kenyang Semu` `#FFF2C7` 55%, `Zona Kenyang Puas` `#E8EBF2` 55%) + garis sumbu Navy bersih.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `GRAZING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`JEBAKAN #1 · GRAZING → RASA KENYANG SEMU`**.
  - Hero grafik tengah (`1560×520px`, `y: 225–745`): `hunger-satiety-waves.svg` (sinkron 100% dengan Diagram MDX `02-03`) — sumbu `07.00 Sarapan · 09.30 Camilan · 12.00 Siang · 15.00 Camilan · 18.00 Malam`:
    - **Kurva Coral putus-putus (`#FF5757`):** zig-zag pendek terjebak di tengah **Zona Kenyang Semu (*False Sense of Satiety*)**.
    - **Kurva Teal solid (`#12977A`):** naik tinggi ke puncak Zona Lapar Sehat lalu turun puas pascamakan + 4 tetes air putih di sela jadwal.
  - Bawah (`y: 805`): pill Teal `#0E7C64` teks putih + chip Lucide `Droplets`: **`IDAI & Ellyn Satter: Di Sela Jadwal Makan, Berikan AIR PUTIH SAJA`**.
- **Visual Hero:** `hunger-satiety-waves.svg` dianimasikan `stroke-dashoffset` hidup sehingga penonton melihat kontras tegas kedua gelombang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:31` Saat VO: *"konsumsi makanan atau minuman berkalori sedikit-sedikit sepanjang hari"* → Kurva zig-zag Coral mulai tergambar melintasi sumbu X.
  - `0:39` Saat VO: *"memicu rasa kenyang semu, atau false sense of satiety"* → Zona tengah kuning berdenyut lembut + badge **`False Sense of Satiety`** terkunci.
  - `0:48` Saat VO: *"di sela jadwal, berikan air putih saja"* → Kurva sehat Teal tergambar mulus mencapai puncak lapar + 4 ikon tetes air menyala + pill bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510, Konsensus PFD); IDAI (2015); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan mengikuti kurva (`translateX +14px→-14px`). **Transisi keluar (`0:54.2–0:55.0`):** tetes cairan di kanan membesar vertikal (*vertical liquid curtain*) menyapu layar menjadi Color-block **Deep Slate `#45557A`** untuk `s03`.
- **Cue Musik & SFX:** `sfx_water_drop` saat tetes air putih menyala; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Jebakan #2a: *Overfeeding* Susu — 3 Dampak Berantai & Risiko ADB (→ Lesson 2.6)
- **Timing & Act:** `0:55–1:22` (`27s`) · Act 2: *Grazing* Cair Tersering & Jembatan ke Akar Medis
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Lingkaran volumetrik geometris halus (`opacity 0.07`) + aura Coral lembut di kiri di belakang bejana ukur.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SUSU BERLEBIH` (`Fredoka 700`, `195px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`JEBAKAN #2 · OVERFEEDING SUSU (3 DAMPAK BERANTAI)`**.
  - **Sisi Kiri (`42%`):** `stomach-vessels-adb.svg` — bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu naik mengisi `78%` ruang, mengimpit blok padat `22%` `"Ruang Padat Sempit"`).
  - **Sisi Kanan (`54%`):** 3 kartu domino vertikal putih bersih (`#FFFFFF`, `rx: 20px`, nol *left-border stripe*) terhubung panah turun:
    1. Chip Coral `01`: **`Lambung Mungil Penuh Cairan`** — *"Cepat kenyang (early satiety) → menekan lapar makanan padat"*.
    2. Chip Yellow `02`: **`Zat Besi Rendah & Serapan Terhambat`** — *"CDC (2026) & IDAI (2016): kalsium & protein susu menghambat serapan besi"*.
    3. Chip Crimson `03`: **`Pemicu Tersering ADB (Usia 1–5 Thn)`** — *"Nafsu makan makin turun & berisiko ganggu belajar (AAP 2010)"* + pill rujukan Navy **`Jembatan Akar Medis → Lesson 2.6`**.
- **Visual Hero:** Animasi level cairan susu pada `stomach-vessels-adb.svg` naik perlahan memenuhi bejana tepat saat dampak pertama dibacakan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:58` Saat VO: *"lambung mungil batita cepat penuh cairan sehingga menekan lapar padat"* → Cairan naik ke `78%`, Kartu `01` menyala.
  - `1:04` Saat VO: *"CDC dan IDAI mengingatkan susu sapi miskin zat besi dan menghambat serapan besi"* → Kartu `02` menyala dengan ikon perisai penghambat besi.
  - `1:11` Saat VO: *"Anemia Defisiensi Besi... jembatan menuju akar medis di Lesson dua titik enam"* → Kartu `03` menyala + badge **`→ Lesson 2.6`** berkilau kuning.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC Cow's Milk & Iron (2026); IDAI (2013, 2016); AAP (Baker & Greer, 2010)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.00→1.025`. **Transisi keluar (`1:21.2–1:22.0`):** garis takaran mililiter di sisi bejana memanjang mendatar (*sliding ruler wipe*) membuka kanvas terang **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** `sfx_liquid_fill` lembut di `0:59`; 3× `sfx_wood_tick` pada kartu domino; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Jebakan #2b: Aturan Tegas `< 12 Bulan` (CDC 2026) vs Batas `≥ 12 Bulan` & Klarifikasi WHO (2023)
- **Timing & Act:** `1:22–2:18` (`56s`) · Act 2: Peta Presisi Volume Susu Harian *(2 Micro-Beat Dinamis)*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Garis skala penggaris vertikal halus `#E7E5DD` + halo lembut Teal Tint `#D5F1E8` di kiri-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `500–600 mL` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - **Micro-Beat 4A (`1:22–1:39`) — Gerbang Usia `< 12 Bulan` (`CDC 2026 · NASEM 2020`):**
    - Split 2 kartu besar (`milk-age-gate-and-ruler.svg`, `rx: 24px`, nol *left-border stripe*):
      - Kiri (`#FDECEC` / border `#D93B3B`): Gelas susu sapi utuh dicoret tegas **`DILARANG SUSU SAPI UTUH < 12 BLN`** + 2 pill risiko: **`Perdarahan Usus`** & **`Beban Ginjal Bayi`**.
      - Kanan (`#D5F1E8` / border `#12977A`): **`Utamakan ASI`** atau **`Formula Bayi Standar Terfortifikasi 12 mg/L Besi`** *(sesuai indikasi dokter)*.
  - **Micro-Beat 4B (`1:39–2:18`) — Transisi Internal Bersih (*Vertical Wipe-Replace* ke `opacity: 0` pada Beat 4A) menuju Batas `≥ 12 Bulan` & Klarifikasi WHO:**
    - **Panel Atas (`54%`):** Penggaris horizontal `0 → 800 mL` + badge `"≥ 12 Bln: ~2 Porsi Dairy Polos/Hari (CDC 2026) · Pelengkap Padat"` + 4 bilah tumbuh presisi (`tabular-nums`):
      - Bilah 1 (Slate `#5B6B8F`): **`RWJF-HER (2017)`** **`≤ 473 mL/hari`** *(16 fl oz)*
      - Bilah 2 (Teal `#12977A`): **`ESPGHAN (2014)`** **`< 500 mL/hari`**
      - Bilah 3 (Teal-700 `#0E7C64`, aksen bintang Star Yellow): **`IDAI (2015)`** **`500–600 mL/hari`** *(2–3× di luar makan utama)*
      - Bilah 4 (Navy `#1A2744`): **`RWJF-HER / AAP (2019)`** **`~473–710 mL/hari`** *(16–24 fl oz sesuai asupan padat)*
    - **Panel Bawah (`35%`):** Kartu Klarifikasi **Navy `#1A2744`** (`rx: 22px`, teks kontras tinggi, nol *left-border stripe*) **`KLARIFIKASI TEGAS: WHO (2023) vs WHO (2005)`**:
      - Kiri (badge Star Yellow): **`WHO (2023)`** → **`TIDAK menetapkan batas mL/hari baku`** *(research gap, hal. 49) · Melarang susu berpemanis/berperisa*.
      - Kanan (badge Slate): **`WHO (2005, lama)`** → **`200–400 / 300–500 mL/hari`** *berasal dari pedoman lama khusus anak **non-ASI 6–24 bulan***.
- **Visual Hero:** `milk-age-gate-and-ruler.svg` — memisahkan keras `< 12 bulan` dan `≥ 12 bulan`, serta menumpas mitos angka WHO 2023 di satu layar paling informatif dalam modul.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:24` Saat VO: *"Di bawah dua belas bulan, CDC melarang susu sapi utuh... perdarahan usus dan beban ginjal"* → Garis silang Coral mencoret gelas susu sapi, 2 pill risiko menyala.
  - `1:32` Saat VO: *"utamakan ASI atau formula terfortifikasi dua belas miligram besi per liter"* → Kartu kanan Teal + `12 mg/L` menyala.
  - `1:39` Saat VO: *"Mulai dua belas bulan, susu cukup pelengkap sekitar dua porsi produk susu polos per hari"* → Beat 4A terlipat bersih (`opacity: 0`), penggaris Beat 4B terbentang + badge `~2 Porsi Dairy Polos`.
  - `1:45`–`2:01` Saat VO membacakan batas IDAI `500–600`, ESPGHAN `<500`, RWJF-HER 2017 `≤473`, AAP `~473–710` → Keempat bilah penggaris tumbuh mulus (`scaleX 0→1`, `power3.out`) sinkron tiap lembaga!
  - `2:03`–`2:17` Saat VO: *"Klarifikasi tegas: WHO dua ribu dua puluh tiga tidak menetapkan batas mililiter baku... dua ratus sampai lima ratus mililiter berasal dari WHO dua ribu lima khusus anak non-ASI"* → Kartu Navy bawah naik jelas, sisi `WHO 2023` bersinar kuning, lalu sisi `WHO 2005 (non-ASI)` menyala di kanan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC (2026); IDAI (2015); NASEM Appendix B (2020: ESPGHAN 2014, RWJF-HER 2017/2019, WHO 2005); WHO (2023)` (`Poppins 22px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah mengikuti fokus Beat 4A → Penggaris → Kartu WHO. **Transisi keluar (`2:17.2–2:18.0`):** Kartu gelap Navy `Klarifikasi WHO` membesar ke atas (*upward navy expansion*) mengisi penuh kanvas untuk `s05`.
- **Cue Musik & SFX:** 4× `sfx_ruler_snap` sinkron 4 bilah pedoman; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Jebakan #3: Kontrol Berlebih (*Over-Control*) Menimpa Radar Tubuh
- **Timing & Act:** `2:18–2:34` (`16s`) · Act 2: Tekanan Eksternal di Meja Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Garis sinyal horizontal tipis `#5B6B8F` (`opacity 0.25`) + radial aura Coral `#FF5757` (`opacity 0.16`) di sisi atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `OVERRIDE` (`Fredoka 700`, `235px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`JEBAKAN #3 · KONTROL BERLEBIH (OVER-CONTROL)`**.
  - Tengah (`1460×470px`): `override-signal-meter.svg`:
    - Gelombang sinus lembut Teal `#D5F1E8` (`Sinyal Internal Anak: "Aku sudah kenyang"`).
    - Blok Coral `#FF5757` miring `-2deg` turun menekan dari atas berstempel **`OVERRIDE · "Habiskan 2 Suap Lagi!"`** hingga gelombang mendatar.
  - Bawah: 2 chip konsekuensi putih bersih (`rx: 18px`, nol *left-border stripe*): `1. Menimpa sinyal lapar–kenyang internal` · `2. Menghambat otonomi & kompetensi makan mandiri`.
- **Visual Hero:** `override-signal-meter.svg` — metafora visual bersih antara sinyal biologis anak vs desakan eksternal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:19` Saat VO: *"mendesak dua suap terakhir demi piring licin saat anak sudah kenyang"* → Blok Coral turun menutup gelombang Teal.
  - `2:25` Saat VO: *"berpotensi menimpa, atau override, sinyal lapar-kenyang internal dan menghambat kemandirian makan"* → Stempel **`OVERRIDE`** mengunci + 2 chip bawah menyala berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla, Jimenez & Dewey, Curr Dev Nutr 2021 (PMC8178105; sintesis NASEM 2020)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke stempel `OVERRIDE`. **Transisi keluar (`2:33.2–2:34.0`):** gelombang Teal yang mendatar melenting cerah menjadi gelombang cahaya Star Yellow `#FFF2C7` (*bright wave bloom*) membuka panggung **Warm Yellow Cream** `s06`.
- **Cue Musik & SFX:** Piano menahan sejenak pada `OVERRIDE`, lalu chord cerah masuk *warm strings* menuju `s06`.

---

### Scene `s06` — Kabar Baik Sains: Desain RCT *Recipe 4 Success* (Nix 2021)
- **Timing & Act:** `2:34–2:58` (`24s`) · Act 3: Bukti Plastisitas dari Uji Acak Terkontrol
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow Cream** `#FFF2C7`.
  - Lapis 2: Pola dot-grid halus Star Yellow `#FCBF10` (`opacity 0.25`) + lengkung aura putih lembut di pusat.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RCT · 2021` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`TIDAK RUSAK PERMANEN! · RCT RECIPE 4 SUCCESS`**.
  - Tengah (`1560×580px`): `rct-study-badge.svg` — kartu putih bersih (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#1A2744`, nol *left-border stripe*):
    - Judul: **`Recipe 4 Success` · *Pediatrics* (Nix et al., 2021 · `PMC7780956`)**
    - 4 modul angka `tabular-nums` sejajar dalam chip tint-100:
      - **`n = 73 / 66`** *(73 daftar · 66 selesai: 36 vs 30)* — chip `#D5F1E8`
      - **`18–36 bln`** *(rerata 30,72 bln · Early Head Start)* — chip `#FFF2C7`
      - **`10 Minggu`** *(masak sederhana 3–6 bahan bersama)* — chip `#E8EBF2`
      - **`Blinded`** *(penilai wawancara & pengode video tersamar)* — chip `#FFE4E0`
    - Pita bawah kartu: `Responsive Feeding` · `Sensitive Scaffolding` · `Paparan Berulang 10–20×`.
- **Visual Hero:** `rct-study-badge.svg` dengan ikon pembagian acak 1:1 dan 4 bahan dapur geometris (tomat, daun, telur, mangkuk).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:36` Saat VO: *"Tidak, Bunda dan Ayah."* → Slab pill Teal memantul masuk penuh semangat.
  - `2:40`–`2:56` Saat VO membacakan `tujuh puluh tiga`, `delapan belas sampai tiga puluh enam bulan`, `Early Head Start`, `enam puluh enam`, `sepuluh minggu`, `penilai tersamar` → Keempat modul angka menyala berurutan (`stagger 0.35s`) + badge `Blinded` berkilau.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Nix et al., Pediatrics 2021; 147(1):e20193326 (PMC7780956; RCT Early Head Start)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan ke kanan. **Transisi keluar (`2:57.2–2:58.0`):** modul `10 Minggu` memanjang mendatar berubah menjadi sumbu dasar grafik di atas panggung data gelap **Deep Navy `#0F1A30`** untuk `s07`.
- **Cue Musik & SFX:** *Warm strings pad* masuk penuh optimisme; 4× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Empat Luaran Primer RCT *Recipe 4 Success* (Presisi `d = 0,95`)
- **Timing & Act:** `2:58–3:34` (`36s`) · Act 3: Membaca 4 Angka Cohen's `d` Secara Presisi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Grid data vertikal tipis `#5B6B8F` (`opacity 0.2`) + 2 garis batas referensi putus-putus vertikal bercahaya: **`d = 0,50 (Sedang)`** (`#FCBF10`) & **`d = 0,80 (Besar)`** (`#12977A`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `d = 0,95` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`4 LUARAN PRIMER RCT RECIPE 4 SUCCESS (COHEN'S d)`**.
  - `cohen-d-bars-r4s.svg` — 4 batang horizontal animasi (`rx: 14px`, tinggi `76px`, angka `tabular-nums` besar di ujung kanan tiap bar):
    1. **Bar 1 (Teal `#12977A`) — `Komposit Self-Regulation Perilaku Batita`:** **`d = 0,95`** (`P < 0,001 · IK 95%: 0,43–1,45 · EFEK BESAR`).
       - **Panel Kalibrasi Pop-Out tepat di bawah Bar 1 (`#1A2744`, border keliling `1.5px` `#FCBF10`, `rx: 14px`):** 3 chip komponen (`Snack Delay 5–60 dtk`, `Task Orientation`, `ITSEA Emosi-Perilaku`) + stempel tegas **`Komposit Perilaku ≠ Hormon Lambung`**.
    2. **Bar 2 (Star Yellow `#FCBF10`, teks gelap) — `Responsive Feeding Orang Tua`:** **`d = 0,87`** (`P < 0,002 · IK 95%: 0,34–1,40 · EFEK BESAR`).
    3. **Bar 3 (Slate terang `#5B6B8F`) — `Sensitive Scaffolding Orang Tua`:** **`d = 0,58`** (`P < 0,04 · EFEK SEDANG`).
    4. **Bar 4 (Teal tint `#D5F1E8`, teks gelap) — `Kebiasaan Makan Sehat Batita`:** **`d = 0,57`** (`P < 0,03 · EFEK SEDANG`).
- **Visual Hero:** `cohen-d-bars-r4s.svg` — grafik data hero utama video Lesson 2.3 dengan bar memanjang mulus `scaleX 0→1` (`power3.out`) melampaui garis batas `0,50` dan `0,80`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:00` Saat VO: *"komposit regulasi diri perilaku batita meningkat besar dengan nilai d nol koma sembilan lima dan p kurang dari nol koma nol nol satu"* → Bar 1 melesat melewati `0,80`, counter `0,00 → 0,95`.
  - `3:09` Saat VO: *"komposit perilaku menunggu camilan, fokus tugas, dan regulasi emosi, bukan hormon lambung langsung"* → Panel kalibrasi pop-out membuka 3 chip komponen + stempel **`≠ Hormon Lambung`** berkedip lembut.
  - `3:18` Saat VO: *"responsive feeding naik besar dengan d nol koma delapan tujuh"* → Bar 2 melesat melewati `0,80`, angka `0,87`.
  - `3:24` Saat VO: *"sensitive scaffolding naik sedang dengan d nol koma lima delapan"* → Bar 3 melesat melewati `0,50`, angka `0,58`.
  - `3:29` Saat VO: *"kebiasaan makan sehat naik sedang dengan d nol koma lima tujuh"* → Bar 4 melesat melewati `0,50`, angka `0,57`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Nix et al., Pediatrics 2021 (PMC7780956; n = 73 terdaftar / 66 selesai, 18–36 bln, 10 minggu)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Push-in lembut saat panel kalibrasi Bar 1 terbuka, lalu pull-back menampilkan keempat bar utuh. **Transisi keluar (`3:33.2–3:34.0`):** keempat bar mengerucut ke pusat membentuk lengan timbangan di atas kanvas terang **Off-white `#F6F7F4`** untuk `s08`.
- **Cue Musik & SFX:** `sfx_bar_rise` 4 nada bertingkat (F–G–A–C) pada 4 bar; *warm strings* lembut; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Transparansi Batas Studi & Makna *Proof of Principle*
- **Timing & Act:** `3:34–3:48` (`14s`) · Act 3: Kejujuran Ilmiah yang Menenangkan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Blueprint grid ringan Slate `#E8EBF2` + halo **Teal Tint** `#D5F1E8` (`opacity 0.55`) di sisi kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `JUJUR` (`Fredoka 700`, `260px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Navy `#1A2744` teks putih: **`MEMBACA RCT SECARA JUJUR & PROPORSIONAL`**.
  - `proof-balance-card.svg` — 2 kartu sejajar (`770×540px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*) dihubungkan ikon Lucide `Scale`:
    - **Kiri (Border `#5B6B8F`, fill `#FFFFFF`) — `Batas Studi yang Perlu Diketahui`:** 3 chip `#E8EBF2`: `Sampel relatif kecil (n = 73)`, `Evaluasi jangka pendek pasca-10 minggu`, `Konteks pencegahan obesitas dini (bukan uji GTM gagal tumbuh)`.
    - **Kanan (Border `#12977A`, fill `#D5F1E8`) — `Bukti Prinsip (Proof of Principle)`:** Badge besar Teal **`Plastis & Sangat Bisa Dilatih Ulang!`** — gaya pengasuhan & regulasi diri batita berubah nyata dalam hitungan minggu.
- **Visual Hero:** `proof-balance-card.svg` yang memperlihatkan keseimbangan kredibel antara keterbatasan studi dan harapan nyata bagi Bunda/Ayah.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:35` Saat VO: *"sampelnya kecil, evaluasinya jangka pendek sepuluh minggu, dan berfokus pencegahan obesitas dini"* → 3 chip kartu kiri menyala berurutan (`stagger 0.25s`).
  - `3:42` Saat VO: *"sebagai bukti prinsip, regulasi diri batita dan pengasuhan sangat bisa dilatih ulang"* → Kartu kanan bersinar dengan badge **`Bisa Dilatih Ulang!`**.
- **Sitasi Mikro (`source_on_screen`):** `Keterbatasan eksplisit penulis: Nix et al., Pediatrics 2021 (PMC7780956)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ke kartu kanan. **Transisi keluar (`3:47.2–3:48.0`):** kartu kanan `#D5F1E8` meluas penuh (*color-tile zoom*) dan mengental menjadi Color-block **Deep Teal `#0E7C64`** untuk `s09`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat badge kanan menyala; `sfx_soft_whoosh` ke `s09`.

---

### Scene `s09` — Pemulihan Jeda Lapar: Detoks *Grazing* & Tata Ulang Susu 5 Hari
- **Timing & Act:** `3:48–4:10` (`22s`) · Act 3: Aksi Terstruktur di Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Dot-grid halus `#12977A` (`opacity 0.35`) + garis lintasan horizontal putih tipis menghubungkan 5 kartu langkah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `5 HARI` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`COBA DI RUMAH · PEMULIHAN JEDA LAPAR 5 HARI`**.
  - `detox-5-day-stepper.svg` — 5 kartu putih vertikal bersih sejajar (`295×475px`, gap `28px`, `rx: 22px`, nol *left-border stripe*, aksen `illo-journal.svg` kecil), masing-masing berchip angka `01–05` + Lucide 2px:
    1. **`01` (`Clock`)**: `5 Titik Makan` — *3 utama + 2 selingan · jeda 2–3 jam*.
    2. **`02` (`Droplets`)**: `Air Putih Saja` — *Di sela jadwal · tanpa jajan/susu/jus*.
    3. **`03` (`Ruler`)**: `Audit Susu 24 Jam` — *Turunkan bertahap 50–100 mL & pisahkan dari lauk hewani*.
    4. **`04` (`Sparkles`)**: `Stop "2 Suap Lagi"` — *Libatkan batita ≥18 bln 1 langkah dapur*.
    5. **`05` (`CalendarCheck`)**: `Evaluasi Hari 5` — *Amati kembalinya sinyal lapar alami*.
- **Visual Hero:** `detox-5-day-stepper.svg` dengan garis penghubung menyala satu per satu seperti progres check-in harian.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:50`–`4:08` Saat VO menyebut 5 langkah berurutan (`lima titik makan`, `air putih`, `ukur dan turunkan bertahap susu`, `hentikan desakan dua suap lagi, libatkan batita`, `amati di hari kelima`) → Kartu `01`–`05` memantul masuk sinkron satu per satu + centang kuning pada Kartu `05`.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi klinis praktis: IDAI (2015), CDC (2026), Ellyn Satter (2026), & prinsip RCT Nix et al. (2021)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan (`translateX +12px→-12px`). **Transisi keluar (`4:09.2–4:10.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik mulus (*bottom-up curtain sweep*) untuk `s10`.
- **Cue Musik & SFX:** Shaker lembut + marimba ceria; `sfx_water_drop` di kartu `02`; `sfx_wood_tick` 5×; `sfx_caution_pulse` masuk `s10`.

---

### Scene `s10` — Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson)
- **Timing & Act:** `4:10–4:29` (`19s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Pola garis geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK Sp.A` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`KAPAN HARUS KE DOKTER SPESIALIS ANAK (Sp.A)?`**.
  - 3 kartu kolom vertikal lega (`510×490px`, gap `36px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    - **Kartu 1 (`Clock`):** **`1–2 Minggu Tertata Tetap Tak Lapar`** — *"Atau selalu berhenti setelah 2–3 suap (early satiety persisten → saring ADB, konstipasi, refluks di Lesson 2.6)"*.
    - **Kartu 2 (`AlertTriangle`):** **`Susu Berlebih + Pucat / Belum Skrining ~12 Bln`** — *"Waspada risiko Anemia Defisiensi Besi (ADB) → jadwal skrining anemia sekitar usia 12 bulan"*.
    - **Kartu 3 (`TrendingDown`):** **`Berat Badan Mendatar / Turun / Lesu`** — *"Pada kurva buku KIA/WHO, atau tipe small eater dengan energi tampak lemah (Kerzner 2015)"*.
- **Visual Hero:** 3 pilar alarm klinis bersih dan tegas yang mudah dipindai dalam satu lirikan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:12` Saat VO: *"satu sampai dua minggu tertata anak tetap tak lapar atau selalu berhenti dua sampai tiga suap"* → Kartu 1 pop-in, **`1–2 Minggu`** & **`2–3 Suap`** bold.
  - `4:18` Saat VO: *"susu berlebih disertai tampak pucat atau belum skrining anemia sekitar dua belas bulan"* → Kartu 2 pop-in, **`~12 Bulan`** bold.
  - `4:24` Saat VO: *"berat badan mendatar, turun, atau anak lesu"* → Kartu 3 pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: CDC (2026); AAP (2010); Kerzner et al. (2015); Goday et al. (2019); konsultasi Sp.A` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap (`scale 1.00→1.015`). **Transisi keluar (`4:28.2–4:29.0`):** tiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s11`.
- **Cue Musik & SFX:** Perkusi off; *calm low pad* `-19 dB`; 3 ketukan lembut; chord resolusi saat 3D flip ke `s11`.

---

### Scene `s11` — Penutup, 2 Kalkulator Interaktif & Jembatan ke Lesson 2.4
- **Timing & Act:** `4:29–4:40` (`11s`) · Act 4: Penutup & Langkah Berikutnya
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`) & **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.4` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 235`): ikon kompas mini menyala Star Yellow + headline `Fredoka 700`, `62px`, `#FFFFFF`: **`Ritme + Porsi Susu Seimbang = Radar Lapar Kembali`**.
  - Tengah-bawah (`y: 470`): 2 kartu aksi sejajar (`rx: 22px`, border keliling `1.5px`, nol *left-border stripe*):
    - Kiri (`#0E7C64` fill): **`Coba Kalkulator Jarak Makan & Kalkulator Batas Susu`** (`+ Checklist 5 Hari & Kuis 2.3 di bacaan`).
    - Kanan (`#0F1A30` fill, border `#12977A`): **`Lanjut: Lesson 2.4 →`** — *Oromotor, Keterlambatan Tekstur & Kesehatan Gigi-Mulut*.
- **Visual Hero:** Jarum kompas biologis berhenti presisi di zona Teal penuh cahaya di atas dua kartu langkah berikutnya.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:30` Saat VO: *"Uji kalkulator jarak makan dan batas susu di bacaan"* → Kompas menyala + Kartu kiri pop-in.
  - `4:34` Saat VO: *"lanjut ke Lesson dua titik empat tentang oromotor, jendela tekstur, dan kesehatan gigi"* → Kartu kanan `Lesson 2.4` menyala Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `—` *(penutup & jembatan ke Lesson 2.4)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `0.8s` hingga audio selesai di `4:40`.
- **Cue Musik & SFX:** *Warm F-Major chord resolve* + `sfx_chime_clear` di `4:36`; musik tail berakhir halus di `4:40`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-3`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-03`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| *Grazing* = konsumsi makanan/cairan berkalori sedikit-sedikit sepanjang hari → ***false sense of satiety*** (kenyang semu) & asupan makan utama turun | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Berlaku untuk camilan padat maupun minuman berkalori (susu, jus) |
| Di sela jadwal makan & camilan berikan **air putih saja** | Ya | `idai-2015-gtm` & `satter-sdor` (`edukasi_klinis`) | Memulihkan puncak lapar sehat di 5 titik makan harian |
| Susu sapi utuh **DILARANG di bawah 12 bulan** (risiko perdarahan usus & beban ginjal); `< 12 bln` utamakan ASI atau formula standar terfortifikasi **`12 mg/L`** besi sesuai dokter; skrining anemia ~`12 bulan` | Ya | `cdc-2026-cows-milk` & `cdc-2026-iron` (`edukasi_klinis`); `nasem-2020-feeding` (`pedoman`) | Pisahkan atribusi halaman CDC (`cows-milk` untuk larangan `<12 bln` & hambatan besi; `iron` untuk formula `12 mg/L` & skrining `12 bln`) |
| *Overfeeding* susu batita `≥ 12 bln`: penuh lambung (*early satiety*), menghambat serapan besi, pemicu tersering **ADB** (usia 1–5 thn; risiko perkembangan saraf/belajar usia 0–3 thn) → jembatan ke **Lesson 2.6** | Ya | `cdc-2026-cows-milk`, `cdc-2026-iron`, `idai-2013-adb`, `idai-2016-adb` (`edukasi_klinis`); `aap-2010-iron-deficiency` (`pedoman`) | Hubungkan eksplisit kebiasaan non-medis ini dengan akar medis ADB di Lesson 2.6 |
| Batas harian susu batita **`≥ 12 bulan`**: **IDAI `500–600 mL/hari`** (2–3×/hari), **ESPGHAN `< 500 mL/hari`**, **RWJF-HER 2017 `≤ 473 mL/hari`** (16 fl oz), **RWJF-HER/AAP 2019 `~473–710 mL/hari`** (16–24 fl oz); **CDC 2026** ~2 porsi *dairy* polos/hari (12–23 bln) | Ya | `idai-2015-gtm` (`edukasi_klinis`); `nasem-2020-feeding` (`NBK561318`, `pedoman`); `cdc-2026-cows-milk` (`edukasi_klinis`) | Konsisten 100% dengan Modul 1 dan `<Calculator mode="milk-limit" />` |
| **KLARIFIKASI TEGAS WHO (2023) vs WHO (2005):** **WHO (2023) TIDAK menetapkan batas mL/hari baku** (*research gap*, hal. 49) dan melarang susu berpemanis/berperisa; angka **200–400 / 300–500 mL (`200–500 mL`)** berasal dari pedoman lama **WHO (2005)** khusus anak **non-ASI usia 6–24 bulan** | Ya | `who-2023-cf` (`NBK596427`, `pedoman`); `nasem-2020-feeding` (`pedoman`) | Wajib tampil tegas baik di VO maupun di kartu Navy `s04` |
| *Over-control* berpotensi **menimpa (*override*)** sinyal lapar–kenyang internal & menghambat otonomi/kompetensi makan | Ya | `perez-escamilla-2021-rf-guidelines` (`PMC8178105`, `edukasi_klinis` / sintesis NASEM 2020) | Tanpa menyalahkan orang tua; lahir dari niat baik |
| RCT ***Recipe 4 Success***: **`n = 73` terdaftar / `66` selesai** (36 vs 30), batita **18–36 bulan** (*Early Head Start*), **10 minggu**, *blinded* | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct` — *Pediatrics* 2021) | Sebut desain, durasi, & konteks populasi secara transparan |
| **4 Luaran Primer RCT *Recipe 4 Success*:** (1) Komposit *self-regulation* perilaku batita **`d = 0,95; P < 0,001`** (`IK 95%: 0,43–1,45`); (2) *Responsive feeding* **`d = 0,87; P < 0,002`**; (3) *Sensitive scaffolding* **`d = 0,58; P < 0,04`**; (4) Kebiasaan makan sehat **`d = 0,57; P < 0,03`** | Ya | `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | **WAJIB KALIBRASI:** `d = 0,95` adalah **komposit perilaku** (*snack delay*, *task orientation*, *ITSEA*), **BUKAN** pengukuran langsung hormon lapar–kenyang di lambung! |

### Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-3`)
1. **DILARANG** mengklaim *"WHO 2023 membatasi susu maksimal 200–500 mL/hari"* — wajib klarifikasi tegas bahwa **WHO (2023) TIDAK menetapkan batas mL/hari baku** (*research gap*, hal. 49) dan angka `200–500 mL` berasal dari **WHO (2005)** khusus anak **non-ASI 6–24 bulan**.
2. **DILARANG** menyamaratakan aturan usia `< 12 bulan` dan `≥ 12 bulan` — di bawah 12 bulan, susu sapi utuh/UHT dilarang sebagai minuman utama (**CDC 2026**).
3. **DILARANG** menyebut `d = 0,95` dari *Recipe 4 Success* sebagai pengukuran langsung "hormon lapar–kenyang" atau "skor makan tunggal" — wajib sebut **komposit regulasi diri perilaku batita** (*snack delay*, *task orientation*, *ITSEA*) serta tampilkan ketiga luaran pendampingnya (`d = 0,87`, `d = 0,58`, `d = 0,57`).
4. **DILARANG** membingkai *Recipe 4 Success* sebagai uji klinis penyembuhan GTM gagal tumbuh atau bukti jangka panjang — sebut jujur evaluasi 10 minggu pencegahan obesitas *Early Head Start* (*proof of principle*).
5. **DILARANG** menyalahkan Bunda/Ayah atau menampilkan **merek komersial apa pun** (merek susu UHT, susu formula, biskuit, jus, atau camilan), **maskot**, **wajah/karakter manusia**, **emoji**, atau ***left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-3.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` tipis di kiri-bawah, dan angka hantu `500–600` (`opacity 0.07`).
- **Zona Kiri (`x: 110–980`):**
  - Pill atas miring `-2deg`: `MODUL 2 · LESSON 2.3` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `90px`, 3 baris, terbaca jelas pada skala kecil `320×180`):
    - Baris 1: **`SINYAL LAPAR`** (`#FFFFFF`)
    - Baris 2: **`& BATAS SUSU`** (`#FCBF10`)
    - Baris 3: **`STOP GRAZING`** (`#D5F1E8`)
  - Sub-pill bawah (`#D5F1E8` fill, `#0E7C64` teks, `Poppins 600 27px`): `Batas mL IDAI–AAP · RCT d = 0,95`.
- **Zona Kanan (`x: 1020–1810`):** Komposisi flat-vector kontras tinggi: grafik mini gelombang lapar Teal vs zig-zag Coral + bejana kapasitas lambung susu berlebih vs seimbang + chip `WHO 2023 ≠ 2005`.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol merek susu, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-03-sinyal-lapar-kenyang-overfeeding-susu.mdx`
*(Saran penempatan setelah video dirender — jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Jebakan #1: Grazing dan Rasa Kenyang Semu (False Sense of Satiety)` | `<Timestamp t="0:29" label="Lihat animasi gelombang lapar vs pola grazing di video" />` | `s02` — Kurva sinus sehat vs zig-zag kenyang semu |
| `## Jebakan #2: Overfeeding Susu pada Batita (Bentuk Grazing Cair Tersering)` | `<Timestamp t="0:55" label="3 dampak berantai susu berlebih & kaitannya ke ADB" />` | `s03` — Simulasi bejana lambung & jembatan ke Lesson 2.6 |
| `### Aturan Tegas Usia < 12 Bulan vs ≥ 12 Bulan & Klarifikasi WHO (2023)` | `<Timestamp t="1:22" label="Aturan <12 bln, penggaris batas mL, & klarifikasi WHO 2023 vs 2005" />` | `s04` — Gerbang `<12 bln` CDC 2026 + penggaris IDAI/ESPGHAN/AAP + WHO |
| `## Jebakan #3: Kontrol Berlebih (Over-Control) yang Menimpa Radar Tubuh` | `<Timestamp t="2:18" label="Bagaimana '2 suap lagi' menimpa sinyal kenyang anak" />` | `s05` — Meter sinyal *override* (Pérez-Escamilla 2021) |
| `## Kabar Baik dari Sains: Self-Regulation Bisa Dilatih Ulang!` | `<Timestamp t="2:34" label="Desain & 4 luaran primer RCT Recipe 4 Success (d = 0,95)" />` | `s06`–`s08` — Spesifikasi studi, 4 bar Cohen's `d`, & *proof of principle* |
| `## Coba di Rumah: Detoks Grazing & Tata Ulang Susu 5 Hari` | `<Timestamp t="3:48" label="Ringkasan 5 langkah pemulihan jeda lapar & audit susu" />` | `s09` — Stepper 5 hari di rumah |
| Tepat di atas `<Callout type="doctor">` | `<Timestamp t="4:10" label="3 tanda wajib konsultasi ke Sp.A" />` | `s10` — Layar Alert Crimson keselamatan klinis |
