# Production Brief — Lesson 2.1: Pemicu Non-Medis 1 — Rasa, Tekstur, Sensori & Tumbuh Gigi

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.1** Kursus Anti-GTM KidoMido (struktur baru Modul 2: **5 Non-Medis `2.1`–`2.5` → 2 Medis `2.6`–`2.7`**). Seluruh klaim, data, dan nuansa ilmiah telah disinkronkan 100% dengan `content/modul-02/02-01-pemicu-non-medis-sensori-gigi.mdx` dan `research/modul-02-evidence.md`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.1` · `videos/l-2-1/` (HTML: `/videos/l-2-1/index.html`, MP4: `/videos/l-2-1.mp4`, Poster: `/videos/l-2-1.jpg`, Captions: `/videos/l-2-1.vtt`) |
| **Judul & Subjudul** | **Pemicu Non-Medis 1: Rasa, Tekstur, Sensori & Tumbuh Gigi** — *Membedah kebosanan menu, mengemut (pocketing), kepekaan sensori, dan tumbuh gigi secara aman* |
| **Sumber MDX & Evidence** | `content/modul-02/02-01-pemicu-non-medis-sensori-gigi.mdx` · `research/modul-02-evidence.md` · 8 sumber terverifikasi (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `idai-2020-nutrisi-bayi-batita`, `wilson-2021-oral-sensorimotor`, `coulthard-2018-sensory-play`, `aap-healthychildren-2025-teething`, `fda-2024-teething-benzocaine`, `aapd-2025-ecc-policy`) |
| **Target Durasi & Frame** | **4:23** (`263 detik`, `7.890 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **570 kata** (plain text eksak di `videos/l-2-1/vo-script.txt`), ritme hangat **~130,0 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Arc Emosi** | Empati menenangkan (pembuka Modul 2 anti-panik: mulai dari 5 fondasi non-medis tersering sesuai IDAI 2015) → Keteraturan detektif (peta 4 area dekat piring & mulut) → Praktis & jujur sains (lemak 30–45% IDAI vs rempah kuliner, audit Wilson 2021 `52%` CP, pilot RCT Coulthard 2018 khusus buah) → Kewaspadaan tegas protektif (Alert Crimson AAP 2025 & FDA 2024 larangan benzokain/lidokain & tumbuh gigi ≠ demam tinggi/diare) → Berdaya (Audit 3 Hari & tanda jelas ke dokter) → Antusias menuju Lesson 2.2 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#C99300` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka, & slab pill · **Poppins** (`400`–`600`) untuk label kartu, instrumen data, & sitasi mikro (`24–26px`, rasio kontras ≥ 4.5:1) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang. Nol merek komersial di seluruh visual.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas di pembuka (`s01`), penutup (`s10`), & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg` — referensi geometri mangkuk MPASI hangat (`s01`, `s03`).
  - `illo-journal.svg` — referensi ikon buku catatan untuk Audit 3 Hari (`s09`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `modul2-roadmap-bar.svg` — pita arsitektur Modul 2 menampilkan proporsi visual **5 Non-Medis (`2.1–2.5` · 71%)** berwarna Teal → **2 Medis (`2.6–2.7` · 29%)** berwarna Slate, dengan simpul `2.1` menyala Star Yellow (`s01`).
  2. `four-plate-zones.svg` — peta 4 kartu kuadran simetris mengelilingi piring & lengkung mulut geometris abstrak (`s02`).
  3. `pie-makronutrien-idai.svg` — donat makronutrien terukur IDAI 2020 (`35–60%` Karbo Slate, `10–15%` Protein Coral, **`30–45%` Lemak Sehat** Star Yellow menonjol) + ikon sendok takar & mangkuk santan + 3 rempah dapur geometris minimalis (bawang, daun salam, batang serai) dalam blok terpisah `Kiat Kuliner Nusantara` (`s03`).
  4. `gauge-wilson-52.svg` — cincin data `52% (11/21)` Cerebral Palsy (Star Yellow) vs `1 studi kasus` anak tipikal (`n = 1`, Teal) + stempel silang `"0 uji pocketing · Belum ada konsensus"` (`s04`).
  5. `triage-diemut-dilepeh.svg` — diagram alur cepat 2 jalur paralel (Jalur A Navy `Diemut / Pocketing` vs Jalur B Teal `Dilepeh`) dengan 3 simpul cek per jalur (`s05`).
  6. `sensory-fruit-tray.svg` — nampan eksplorasi sensori bundar dengan 4 siluet buah geometris (pisang, stroberi, jeruk, alpukat) + riak gelombang taktil konsentris + lencana `n = 83 · 5 Minggu · Khusus Buah` (`s06`).
  7. `teething-aapd-kit.svg` — garis waktu lengkung gusi abstrak (`6–10 bln` → `3 thn · 20 gigi sulung`), ikon kain lipat lembap dingin (biru-teal sejuk, BUKAN es batu beku), *teether* cincin karet padat, serta perbandingan skala takaran pasta fluoride `1.000 ppm` (sebutir beras `< 3 thn` vs kacang polong `3–6 thn`) + ikon perisai kalender `≤ 12 bln` (`s07`).
  8. `crimson-ban-benzocaine.svg` — siluet tube gel polos & kalung manik bertanda silang Alert Crimson tegas (`Benzokain → Methemoglobinemia`, `Lidokain`, `Belladonna / Alkohol`, `Kalung Amber`) + banner kontras **`Tumbuh Gigi ≠ Demam Tinggi / Diare`** (`s08`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, ditempatkan dalam chip lingkaran/squircle tint-100 `#D5F1E8`, `#FFF2C7`, `#FFE4E0`, `#E8EBF2`, `#FDECEC`): `Search`, `Utensils`, `Thermometer`, `Sparkles`, `ShieldAlert`, `Ban`, `Check`, `Clock`, `Calendar`, `Stethoscope`, `AlertTriangle`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *GTM* | **ge-te-em** | Jeda mikro natural sebelum/sesudah |
| *MPASI* | **em-pe-a-si** | Jelas per huruf, tidak tergesa |
| *IDAI / RSA UGM* | **i-de-a-i** / **er-es-a u-ge-em** | Pelafalan baku nasional |
| *finger food* | **FING-ger fud** | Ringan dan akrab |
| *pocketing* | **PO-ke-ting** | Tekankan suku kata pertama |
| *scoping review* | **SKO-ping ri-VYU** | Tenang dan jelas |
| *cerebral palsy* | **se-RE-bral POL-si** | Jelas dan berwibawa |
| *messy play* | **ME-si plei** | Ceria dan hangat |
| *teether* | **TI-ther** | Lembut pada bunyi *th* |
| *ppm* | **pe-pe-em** | Diikuti konteks "berfluoride seribu pe-pe-em" |
| *benzokain* | **ben-zo-KA-in** | Tegas saat peringatan keras |
| *lidokain* | **li-do-KA-in** | Jelas dan protektif |
| *methemoglobinemia* | **met-he-mo-glo-bi-NE-mi-a** | Pecah ritme perlahan agar jernih di telinga Bunda/Ayah |
| *belladonna* | **be-la-DO-na** | Datar, jelas |
| *amber* | **AM-ber** | Natural |
| *AAP / FDA / AAPD* | **a-a-pe** / **ef-de-a** / **a-a-pe-de** | Eja huruf konsisten |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Mentor parenting medis yang **hangat, tenang, empatik, dan meyakinkan** — seperti Dokter Spesialis Anak yang menyapa akrab **Bunda dan Ayah** dari hati ke hati, menghilangkan kepanikan awal, jujur membaca sains, dan tegas-protektif saat menyampaikan larangan gel benzokain/lidokain.
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO pada **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* lembut `80 Hz`, *presence boost* `+1,5 dB` di `3,2 kHz` agar artikulasi *methemoglobinemia*, *cerebral palsy*, dan *pocketing* terdengar jernih.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-1/vo-script.txt \
  --out videos/l-2-1/assets/vo.wav \
  --instructions "Speak in warm, calm, empathetic Indonesian like a trusted pediatrician mentoring parents (Bunda dan Ayah). Keep a steady conversational rhythm around 130 words per minute with clear natural pauses between paragraphs. Pronounce acronyms and medical/English terms clearly and unhurriedly: GTM (ge-te-em), IDAI (i-de-a-i), RSA UGM (er-es-a u-ge-em), finger food (FING-ger fud), pocketing (PO-ke-ting), scoping review (SKO-ping ri-VYU), cerebral palsy (se-RE-bral POL-si), messy play (ME-si plei), teether (TI-ther), ppm (pe-pe-em), AAP (a-a-pe), FDA (ef-de-a), AAPD (a-a-pe-de), benzokain (ben-zo-KA-in), lidokain (li-do-KA-in), methemoglobinemia (met-he-mo-glo-bi-NE-mi-a), belladonna (be-la-DO-na). Use a firmer, calm protective tone during the benzocaine warning and doctor red flags without sounding scary."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `88 BPM`, kunci **G Mayor** (*warm acoustic-editorial*), instrumen *felt piano*, *muted marimba*, petikan *nylon guitar* ringan, dan *soft upright bass*.
  - **Dinamika & Ducking:** Ducking otomatis **`-17 dB`** di bawah VO (`-31 LUFS` saat bicara), *swell* halus `+3,5 dB` pada jeda transisi morfik `0.6–0.8s`.
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + marimba hangat (menurunkan cemas, membuka peta detektif Modul 2).
    - `s03`–`s07`: gitar nylon masuk teratur (eksplorasi 4 area secara ceria-ilmiah).
    - `s08` (Alert Crimson — Peringatan Keras AAP/FDA): perkusi dan marimba berhenti total; tersisa *calm low pad/cello* protektif (`-19 dB`, bukan horor).
    - `s09`: felt piano hangat kembali mengiringi Audit 3 Hari dengan aksen terukur saat masuk kriteria ke dokter.
    - `s10`: akor G Mayor penuh resolusi menuju jembatan Lesson 2.2.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun):**
  - `sfx_radar_ping.wav` — ping kaca lembut saat 4 area menyala (`s01`→`s02`).
  - `sfx_wood_tick.wav` — ketukan kayu marimba halus untuk chip angka, langkah, dan bagan cepat.
  - `sfx_soft_whoosh.wav` — sapuan udara halus untuk transisi morfik.
  - `sfx_caution_pulse.wav` — dua denyut bass lembut (bukan sirine) saat masuk layar Alert Crimson `s08`.
  - `sfx_chime_clear.wav` — denting hangat saat *messy play* (`s06`) & jembatan penutup (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini **100% identik kata-per-kata (570 kata)** dengan plain text di `videos/l-2-1/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:29] Pembuka Modul 2 (5 Non-Medis → 2 Medis) & Catatan Medis *(63 kata)*
[hangat, empatik, menenangkan] Bunda dan Ayah, saat si kecil **mengemut** atau **menutup mulut**, pikiran kita kerap langsung takut pada penyakit berat. [jeda 0.4s] [lembut melegakan] Tarik napas pelan dulu. Menurut catatan **IDAI**, penyebab tersering GTM batita justru **faktor non-medis sehari-hari**. [cerah, terstruktur] Maka **Modul Dua** dimulai dari **lima fondasi non-medis** dulu sebelum **dua pelajaran akar medis**. [jeda 0.35s] [jernih, bertanggung jawab] Ingat ya, materi ini **edukasi orang tua**, bukan pengganti pemeriksaan dokter anak maupun dokter gigi anak.

### [s02 · 0:29–0:44] Peta 4 Area Dekat Piring & Rongga Mulut *(33 kata)*
[antusias hangat, rapi] Di **Lesson dua titik satu** ini, kita audit **empat area** paling dekat dengan piring dan mulut si kecil: **rasa dan kebosanan menu**, **diemut atau dilepeh**, **kepekaan sensori**, serta **tumbuh gigi dan kesehatan mulut**.

### [s03 · 0:44–1:24] Area 1 — Bosan Menu, Suhu & Lemak Sehat 30–45% vs Rempah Kuliner *(87 kata)*
[informatif, akrab di dapur] Pertama, **bosan menu**, **suhu**, dan **rasa hambar**. Edukasi **RSA UGM** mencatat menu monoton memicu bosan. Variasikan karbohidrat, lauk hewani, warna sayur, sajikan **hangat kuku**, dan beri **finger food aman** mulai **sembilan sampai sebelas bulan** sesuai anjuran IDAI. [jeda 0.35s] Panduan **IDAI** juga menekankan variasi rasa serta **lemak sehat tiga puluh sampai empat puluh lima persen kalori**, seperti **lima puluh gram santan** atau **satu sendok teh minyak maupun mentega**. [penekanan transparan, ramah] Sebagai **kiat kuliner dapur Nusantara** tanpa gula garam berlebih, Bunda dan Ayah bisa menambahkan bawang, daun salam, serai, atau kaldu rumahan.

### [s04 · 1:24–1:52] Area 2a — Mengemut (*Pocketing*) & Kejujuran Bukti Wilson 2021 *(60 kata)*
[rasa ingin tahu, lalu tegas meluruskan] Kedua, makanan **diemut atau pocketing**. Hati-hati klaim bahwa tekstur renyah terbukti klinis menyembuhkan pocketing. [jeda 0.3s] Scoping review **Wilson** atas **dua puluh satu studi** mencatat **lima puluh dua persen** risetnya khusus pada anak **cerebral palsy**, hanya **satu studi kasus** anak tipikal, dan **belum ada pedoman konsensus baku**. [praktis, menenangkan] Jadi mengecek lapar, menyesuaikan tekstur, dan memperkecil suapan adalah **strategi praktis harian**, bukan terapi ajaib.

### [s05 · 1:52–2:15] Area 2b — Bagan Cepat Detektif: Diemut vs Dilepeh *(49 kata)*
[ritme teratur, membantu langsung] Pakai **bagan cepat** di meja makan. Jika **diemut**, cek **jeda lapar dua sampai tiga jam**, tekstur, dan ukuran suapan. [jeda 0.3s] Jika langsung **dilepeh di suapan pertama**, cek suhu, rasa, atau bahan baru. Bila dilepeh sambil **meringis**, intip mulutnya. Bila dilepeh setelah makan banyak, hormati sebagai **sinyal kenyang alami** dengan tenang.

### [s06 · 2:15–2:44] Area 3 — Kepekaan Sensori & Pilot RCT *Messy Play* Coulthard 2018 *(63 kata)*
[hangat, ceria] Ketiga, **kepekaan sensori**. Sebagian anak menutup mulut karena geli terhadap tekstur basah, licin, atau lengket. Latih dengan **messy play di luar jam makan** tanpa target harus dimakan. [jeda 0.35s] Pada pilot uji acak **Coulthard** selama **lima minggu** terhadap **delapan puluh tiga anak** usia **delapan belas bulan sampai empat tahun**, permainan sensori meningkatkan penerimaan dan kesenangan terhadap **buah**. [jujur, presisi] Catatan jujurnya, studi ini memang **khusus menguji buah**.

### [s07 · 2:44–3:22] Area 4a — Tumbuh Gigi Aman & Kebersihan Mulut (AAPD 2025) *(83 kata)*
[lembut, teliti] Keempat, **tumbuh gigi** dan **kebersihan mulut**. Gigi pertama muncul sekitar **enam sampai sepuluh bulan** dan lengkap **dua puluh gigi** di usia **tiga tahun**. Cara aman **AAP dan FDA** adalah **kain lembap dingin bukan beku keras**, **teether karet padat**, dan **pijat gusi bersih**. [jeda 0.4s] Cegah pula **karies dini** sesuai pedoman **AAPD**: sikat gigi **dua kali sehari** memakai pasta berfluoride **seribu ppm**, takaran **sebutir beras** di bawah tiga tahun dan **kacang polong** usia tiga sampai enam tahun, serta kunjungan dokter gigi maksimal usia **dua belas bulan**.

### [s08 · 3:22–3:43] Area 4b — Peringatan Keras AAP 2025 & FDA 2024 (Alert Crimson) *(46 kata)*
[tegas, protektif, tempo melambat sedikit tanpa menakuti] **Peringatan keras AAP dan FDA**: jangan pernah oleskan gel tumbuh gigi berbahan **benzokain** karena berisiko memicu **methemoglobinemia fatal**, serta hindari **lidokain topikal**, produk **belladonna**, alkohol, dan **kalung amber**. [jeda 0.35s] Ingat juga, tumbuh gigi **tidak menyebabkan demam tinggi maupun diare**; bila muncul, segera periksa dokter untuk menyaring infeksi.

### [s09 · 3:43–4:11] Audit 3 Hari di Rumah & Kapan Harus ke Dokter *(60 kata)*
[praktis, berdaya] Minggu ini, lakukan **audit tiga hari**: cek lemak sehat dan suhu menu, catat pola diemut atau dilepeh, jadwalkan **messy play** singkat, dan intip mulut si kecil. [jeda 0.35s] [jernih, siaga] **Segera ke dokter anak atau dokter gigi anak** bila muncul **demam tinggi, diare**, **bercak putih kapur atau lubang gigi**, mengemut persisten dengan **tersedak** atau makan **lebih dari tiga puluh menit**, maupun **berat badan mendatar**.

### [s10 · 4:11–4:23] Penutup & Jembatan ke Lesson 2.2 *(26 kata)*
[hangat, menyemangati] Jika menu sudah gurih dan gusi nyaman tapi kursi makan tetap ditolak, lanjut ke **Lesson dua titik dua** tentang **suasana meja makan, emosi, dan kesepakatan pengasuh**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Warm Yellow `#FFF2C7` → `s04` Navy `#1A2744` → `s05` Off-white `#F6F7F4` → `s06` Color-block Deep Teal `#0E7C64` → `s07` Navy `#1A2744` → `s08` Alert Crimson Deep `#B82B2B` → `s09` Off-white `#F6F7F4` → `s10` Deep Navy `#0F1A30`. *(0 pengulangan permukaan berturut-turut, ≥2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Pembuka Modul 2 (5 Non-Medis → 2 Medis) & Catatan Medis
- **Timing & Act:** `0:00–0:29` (`29s`) · Act 1: Membuka Investigasi Modul 2 Tanpa Panik
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial mesh bloom (**Teal** `#12977A` opacity `0.18` kanan-atas; **Star Yellow** `#FCBF10` opacity `0.12` kiri-bawah) + dot-grid Slate halus `rgba(232,235,242,0.06)` (`36px`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `MODUL 02` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`52×52px`).
  - Atas (`y: 130`): pill modul `MODUL 2 · LESSON 2.1` + slab judul miring `-2deg` Star Yellow `#FCBF10`: **`Pemicu Non-Medis 1`**.
  - Tengah (`y: 350–690`): Visual Hero mangkuk hangat + `modul2-roadmap-bar.svg` (pita arsitektur `5 Non-Medis [2.1–2.5 · 71%]` Teal → `2 Medis [2.6–2.7 · 29%]` Slate, simpul `2.1` bersinar kuning).
  - Bawah (`y: 850`): kartu disclaimer horizontal (`1380px`, `rx: 20px`, fill `#1A2744`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip bundar Lucide `Stethoscope`: `"Edukasi orang tua — bukan pengganti pemeriksaan Sp.A / Sp.KGA"`.
- **Visual Hero:** `modul2-roadmap-bar.svg` mendampingi mangkuk geometris bersih (`illo-bowl.svg`) dan 2 chip perilaku Coral miring (`Mengemut`, `Tutup Mulut`). Nol wajah/maskot/emoji.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:00` Saat VO: *"saat si kecil mengemut atau menutup mulut"* → Mangkuk muncul dengan *spring scale* (`0.85→1.0`), 2 chip Coral pop-in.
  - `0:08` Saat VO: *"penyebab tersering GTM batita justru faktor non-medis sehari-hari"* → Badge Teal **`IDAI (2015) · Non-Medis Tersering`** terkunci mantap.
  - `0:14` Saat VO: *"lima fondasi non-medis dulu sebelum dua pelajaran akar medis"* → Pita `modul2-roadmap-bar.svg` tergambar kiri ke kanan (`2.1–2.5` Teal lalu `2.6–2.7` Slate), node `2.1` berpendar.
  - `0:22` Saat VO: *"materi ini edukasi orang tua, bukan pengganti..."* → Bar disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (Hanindita et al., 2015) · Edukasi klinis non-pengganti pemeriksaan Sp.A / Sp.KGA` (`Poppins 24px`, `#D5F1E8`, `x: 120, y: 1018`).
- **Gerak Kamera & Transisi Morfik:** `#world` drift lembut `scale 1.00→1.03`. **Transisi keluar (`0:28.2–0:29.0`):** simpul `2.1` pada roadmap memancarkan *radial dome bloom* Off-white `#F6F7F4` (`clip-path: circle`) yang langsung terbelah menjadi 4 kuadran `s02`.
- **Cue Musik & SFX:** Felt piano + marimba `88 BPM` masuk hangat di `0:00`, duck `-17 dB` di `0:01`; `sfx_wood_tick` pada node `2.1–2.7`; `sfx_radar_ping` mengiringi transisi radial ke `s02`.

---

### Scene `s02` — Peta 4 Area Dekat Piring & Rongga Mulut (`Lesson 2.1`)
- **Timing & Act:** `0:29–0:44` (`15s`) · Act 1: Peta Investigasi Dekat Piring
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid Slate Tint `#E8EBF2` (`36px`) + 4 garis radial tipis dari poros tengah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 AREA` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.05`).
  - Poros tengah (`x: 960, y: 515`): hub lingkaran Navy `#1A2744` (`r: 105px`) bertuliskan **`2.1`** Star Yellow + `"Cek Piring & Mulut"`.
  - 4 kartu kuadran simetris (`580×240px`, `rx: 22px`, border keliling `2px`, nol *left-border stripe*):
    - Kiri-atas (`#FFF2C7` / stroke `#FCBF10`): **`01 · Rasa, Suhu & Bosan Menu`**
    - Kanan-atas (`#E8EBF2` / stroke `#5B6B8F`): **`02 · Diemut (Pocketing) vs Dilepeh`**
    - Kiri-bawah (`#D5F1E8` / stroke `#12977A`): **`03 · Kepekaan Sensori & Messy Play`**
    - Kanan-bawah (`#FFE4E0` / stroke `#FF5757`): **`04 · Tumbuh Gigi & Kesehatan Mulut`**
- **Visual Hero:** `four-plate-zones.svg` dengan 4 garis konektor SVG tergambar dinamis (`stroke-dashoffset`) ke tiap kuadran.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:30` Saat VO: *"empat area paling dekat dengan piring dan mulut"* → Hub tengah `2.1` memantul masuk.
  - `0:35`–`0:43` Saat VO menyebut keempat area secara berurutan → Kartu `01`, `02`, `03`, `04` pop-in (`scale 0.92→1.0`) sinkron tiap frasa.
- **Sitasi Mikro (`source_on_screen`):** `Cakupan Lesson 2.1: RSA UGM (2025), IDAI (2020), Wilson (2021), Coulthard (2018), AAP (2025), FDA (2024), AAPD (2025)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus ke kuadran kiri-atas. **Transisi keluar (`0:43.2–0:44.0`):** Kartu `01` (`#FFF2C7`) melakukan *card zoom-expand* mengisi seluruh layar menjadi panggung Warm Yellow `s03`.
- **Cue Musik & SFX:** Gitar nylon ringan mulai masuk; 4× `sfx_wood_tick` sinkron 4 kartu; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Area 1: Bosan Menu, Suhu & Lemak Sehat 30–45% vs Rempah Kuliner
- **Timing & Act:** `0:44–1:24` (`40s`) · Act 2: Membedah Piring & Rasa
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow Cream** `#FFF2C7`.
  - Lapis 2: Grid arsitektur halus **Star Yellow** `#FCBF10` (`opacity 0.22`) + lengkung pita aksen Navy `#1A2744` di kanan-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `30–45%` (`Fredoka 700 tabular-nums`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`AREA 01 · BOSAN MENU, SUHU & RASA HAMBAR`**.
  - Split 2 panel putih bersih (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#FCBF10`, nol *left-border stripe*):
    - **Panel Kiri (`760×640px`) — Variasi & Suhu (`RSA UGM 2025 · IDAI 2020`):** 4 chip (`Karbohidrat`, `Protein Hewani`, `Warna Sayur`, `Suhu Hangat Kuku`) + lencana Teal **`Finger Food Aman · 9–11 bln (IDAI)`**.
    - **Panel Kanan (`860×640px`) — Lemak Sehat IDAI vs Kiat Rempah:** `pie-makronutrien-idai.svg` (`35–60%` Karbo, `10–15%` Protein, **`30–45%` Lemak Sehat** membesar `14px` keluar) + chip `"50 g santan / 1 sdt minyak atau mentega"` + kotak tint Teal `#D5F1E8` terpisah berlabel eksplisit **`KIAT KULINER DAPUR NUSANTARA (Bukan Kutipan Verbatim IDAI)`**: bawang, daun salam, serai, kaldu hewani rumahan — tanpa gula-garam berlebih.
- **Visual Hero:** `pie-makronutrien-idai.svg` dengan animasi segmen lemak `30–45%` mengembang saat VO menyebutnya, didampingi 3 ikon rempah geometris minimalis.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:47` Saat VO: *"menu monoton memicu bosan. Variasikan karbohidrat..."* → 4 chip panel kiri berotasi masuk (`stagger 0.2s`), termometer kecil mengunci di `"Hangat Kuku"`.
  - `0:56` Saat VO: *"finger food aman mulai sembilan sampai sebelas bulan"* → Badge Teal `9–11 bln` memantul.
  - `1:03` Saat VO: *"lemak sehat tiga puluh sampai empat puluh lima persen kalori, seperti lima puluh gram santan..."* → Segmen donat `30–45%` membesar + counter `tabular-nums` berkilau + chip takaran muncul.
  - `1:14` Saat VO: *"Sebagai kiat kuliner dapur Nusantara tanpa gula garam berlebih..."* → Blok `#D5F1E8` bertag **`Kiat Kuliner Praktis`** menyala terpisah dengan 3 ikon rempah.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: RSA UGM (2025); IDAI (2020) — lemak 30–45% kalori & variasi tampilan/rasa; rempah = kiat kuliner Nusantara` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift horizontal tenang kiri ke kanan (`translateX +14px→-16px`). **Transisi keluar (`1:23.2–1:24.0`):** cincin donat `30–45%` berputar 180° menjadi cincin lensa Navy `#1A2744` yang membesar penuh menutupi kanvas untuk `s04`.
- **Cue Musik & SFX:** Musik bed mengalir ceria-rapi; `sfx_wood_tick` pada chip variasi & rempah; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Area 2a: Mengemut (*Pocketing*) & Kejujuran Bukti Wilson 2021
- **Timing & Act:** `1:24–1:52` (`28s`) · Act 2: Kejujuran Sains di Balik Mengemut
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Blueprint grid halus **Teal** `#12977A` (`opacity 0.12`) + radial vignette `#0F1A30`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `52% CP` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`AREA 02 · MAKANAN DIEMUT (POCKETING)`**.
  - **Sisi Kiri (`840px`) — Audit Bukti `Wilson et al. (2021)`:**
    - Stempel Coral `#FFE4E0` dicoret garis tegas: `"Mitos: Tekstur renyah terbukti klinis sembuhkan pocketing"`.
    - `gauge-wilson-52.svg`: cincin arc **`52%`** (`11/21 studi`) khusus **Cerebral Palsy** + chip `1 studi kasus anak tipikal (n = 1)` + chip Slate `"0 uji pocketing · Belum ada konsensus baku"`.
  - **Sisi Kanan (`760px`) — Strategi Praktis Harian (Bukan Terapi Ajaib):**
    - 3 kartu langkah `#233356` (border keliling `1.5px` `#12977A`, `rx: 20px`, nol *left-border stripe*): `01 Cek Rasa Lapar`, `02 Sesuaikan Tekstur`, `03 Perkecil Ukuran Suapan`.
- **Visual Hero:** `gauge-wilson-52.svg` dengan animasi `stroke-dasharray` mengisi `0% → 52%` warna Star Yellow `#FCBF10` + segmen tipis `4,7%` Teal untuk `1/21` studi tipikal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:26` Saat VO: *"Hati-hati klaim bahwa tekstur renyah terbukti klinis menyembuhkan pocketing."* → Stempel Coral muncul lalu garis coret rapi menyapu di atasnya.
  - `1:32` Saat VO: *"Wilson atas dua puluh satu studi mencatat lima puluh dua persen... cerebral palsy"* → Arc gauge berputar mengisi `52%`, label `11/21 studi` terkunci.
  - `1:39` Saat VO: *"hanya satu studi kasus anak tipikal, dan belum ada pedoman konsensus baku"* → 2 chip fakta terkunci di dasar gauge.
  - `1:44` Saat VO: *"mengecek lapar, menyesuaikan tekstur, dan memperkecil suapan adalah strategi praktis harian"* → 3 kartu kanan menyala berurutan + pill Teal **`Strategi Praktis ≠ Terapi Ajaib`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Wilson, Simione & Polley, Int J Lang Commun Disord 2021 (PMC8585681; scoping review 21 studi)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke gauge `52%` lalu pan ke 3 strategi kanan. **Transisi keluar (`1:51.2–1:52.0`):** kedua sisi layar membelah secara vertikal (*center vertical split wipe*) membuka 2 jalur triase di kanvas terang Off-white `s05`.
- **Cue Musik & SFX:** Ritme sedikit menahan pada audit `52%`, kembali ringan di 3 langkah praktis; `sfx_wood_tick` 3×; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Area 2b: Bagan Cepat Detektif — Diemut vs Dilepeh
- **Timing & Act:** `1:52–2:15` (`23s`) · Act 2: Triase Tenang di Meja Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split halo lembut kiri **Slate Tint** `#E8EBF2` (`opacity 0.55`) vs kanan **Teal Tint** `#D5F1E8` (`opacity 0.55`) + garis vertikal putus-putus di tengah (`x: 960`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TRIASE` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.05`).
  - `triage-diemut-dilepeh.svg` — 2 kolom kartu simetris (`770×700px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kolom Kiri — `JALUR A · DIEMUT (POCKETING)` (Header pill Navy `#1A2744` teks `#FCBF10`):** 3 blok alur: `1. Cek Jeda Lapar (2–3 jam)`, `2. Cek Tekstur & Kelelahan Rahang`, `3. Perkecil Suapan (+ cek oromotor bila persisten)`.
    - **Kolom Kanan — `JALUR B · DILEPEH` (Header pill Teal `#12977A` teks `#FFFFFF`):** 3 blok alur: `1. Suapan ke-1 → Cek Suhu / Rasa / Bahan Baru`, `2. Sambil Meringis → Intip Rongga Mulut`, `3. Setelah Makan Banyak → Sinyal Kenyang Alami (Hormati & Netral)`.
- **Visual Hero:** `triage-diemut-dilepeh.svg` dengan panah vertikal mengalir satu per satu menyalakan setiap cabang keputusan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:54` Saat VO: *"Jika diemut, cek jeda lapar dua sampai tiga jam, tekstur, dan ukuran suapan."* → 3 blok Kolom Kiri menyala berurutan (`stagger 0.3s`), angka **`2–3 jam`** bold.
  - `2:01` Saat VO: *"Jika langsung dilepeh di suapan pertama, cek suhu, rasa, atau bahan baru."* → Blok 1 Kolom Kanan menyala.
  - `2:06` Saat VO: *"Bila dilepeh sambil meringis, intip mulutnya."* → Blok 2 kuning lembut menyala dengan ikon `Search`.
  - `2:10` Saat VO: *"Bila dilepeh setelah makan banyak, hormati sebagai sinyal kenyang alami dengan tenang."* → Blok 3 Teal menyala + lencana `Check` `"Akhiri Sesi Secara Netral"`.
- **Sitasi Mikro (`source_on_screen`):** `Bagan triase praktis Lesson 2.1 · Evaluasi klinis bila persisten/disertai nyeri atau tersedak` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`2:14.2–2:15.0`):** kolom kanan warna Teal `#12977A` melebar ke kiri (*color-column expansion*) mengisi seluruh layar menjadi Color-block Deep Teal `#0E7C64` untuk `s06`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada setiap simpul triase; `sfx_soft_whoosh` saat ekspansi kolom Teal ke `s06`.

---

### Scene `s06` — Area 3: Kepekaan Sensori & Pilot RCT *Messy Play* (Coulthard 2018)
- **Timing & Act:** `2:15–2:44` (`29s`) · Act 2: Membangun Akrab Sensori di Luar Jam Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola gelombang konsentris taktil tipis `#12977A` (`opacity 0.35`) + glow lembut `#D5F1E8` (`opacity 0.10`) di belakang nampan buah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SENSORI` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`AREA 03 · KEPEKAAN SENSORI & MESSY PLAY`**.
  - **Sisi Kiri (`760px`):** `sensory-fruit-tray.svg` — nampan bundar putih bersih berisi 4 siluet buah geometris (pisang, stroberi, jeruk, alpukat) + 3 chip sensasi taktil (`Basah`, `Licin`, `Lengket`) + pill Navy **`Di Luar Jam Makan · Tanpa Target Dimakan`**.
  - **Sisi Kanan (`820px`):** Kartu data putih (`#FFFFFF`, `rx: 24px`, nol *left-border stripe*) **`Pilot RCT · Coulthard et al. (2018)`**:
    - 3 chip `tabular-nums`: **`n = 83 selesai`** *(100 direkrut)* · **`18 bln–4 thn`** · **`5 Minggu`**.
    - Highlight hasil Teal-100 `#D5F1E8`: **`Penerimaan & Kesenangan BUAH Meningkat ↑`** *(combined & non-food sensory play vs kontrol)*.
    - Tag transparansi Slate `#E8EBF2` (wajib tampil jelas): **`Catatan Jujur: Studi ini khusus menguji BUAH (bukan sayur / skor neofobia langsung)`**.
- **Visual Hero:** `sensory-fruit-tray.svg` dengan 4 buah geometris memantul ceria disertai riak lingkaran taktil saat kata *messy play* diucapkan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:17` Saat VO: *"geli terhadap tekstur basah, licin, atau lengket"* → 3 chip sensasi muncul bergantian.
  - `2:22` Saat VO: *"messy play di luar jam makan tanpa target harus dimakan"* → Pill Navy terkunci + 4 buah di nampan memantul lembut.
  - `2:28` Saat VO: *"Coulthard selama lima minggu terhadap delapan puluh tiga anak usia delapan belas bulan sampai empat tahun"* → 3 chip angka `5 Minggu`, `n = 83`, `18 bln–4 thn` menyala berurutan.
  - `2:36` Saat VO: *"penerimaan dan kesenangan terhadap buah. Catatan jujurnya, studi ini memang khusus menguji buah."* → Banner **`BUAH ↑`** + tag transparansi Slate terkunci bersamaan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Coulthard et al., Appetite 2018; 120:609–615 (PMID 29017905; pilot RCT 4 lengan, n = 83)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang dari nampan kiri ke kartu RCT kanan. **Transisi keluar (`2:43.2–2:44.0`):** lengkung tepi nampan bundar meluas menjadi busur lengkung gusi putih-teal sambil layar menyapu gelap ke **Navy `#1A2744`** untuk `s07`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat hasil buah & `n = 83` menyala; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Area 4a: Tumbuh Gigi Aman (AAP/FDA) & Kebersihan Mulut (AAPD 2025)
- **Timing & Act:** `2:44–3:22` (`38s`) · Act 2: Kenyamanan Gusi & Pencegahan Karies Dini
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Glow halus **Teal** `#12977A` (`opacity 0.16`, kiri) + **Star Yellow** `#FCBF10` (`opacity 0.12`, kanan) + garis skala mikro halus.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `1000 PPM` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header bar timeline atas (`y: 120`): pill **`AREA 04 · TUMBUH GIGI AMAN & KARIES DINI (ECC)`** + milestone `6–10 bln (AAP; 4–7 bln FDA)` → `3 thn (20 Gigi Sulung)`.
  - Split 2 kartu putih bersih (`780×630px`, `rx: 24px`, nol *left-border stripe*):
    - **Kartu Kiri — Redakan *Teething* Secara Aman (`AAP 2025 · FDA 2024`):**
      - Ilustrasi kain lipat lembap dingin (biru-teal sejuk + tag tegas `"Bukan Beku Keras!"`) + cincin *teether* karet padat + chip `Check` pijat gusi jari bersih.
    - **Kartu Kanan — Protokol Cegah Karies Dini (`AAPD Revisi 2025`):**
      - Badge Navy **`2×/Hari · Pasta Fluoride 1.000 ppm`** (sejak gigi pertama tumbuh).
      - Perbandingan skala visual akurat (`teething-aapd-kit.svg`): titik **Sebutir Beras (`< 3 thn`)** vs bulatan **Kacang Polong (`3–6 thn`)**.
      - Chip Star Yellow `#FFF2C7`: **`Dental Home ≤ 12 Bulan`** *(maks 6 bln pasca gigi pertama · hindari gula `< 2 thn` & botol malam `> 12 bln`)*.
- **Visual Hero:** `teething-aapd-kit.svg` menampilkan kain lembap dingin + perbandingan takaran pasta `1.000 ppm` yang sangat mudah ditiru di rumah.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:47` Saat VO: *"enam sampai sepuluh bulan dan lengkap dua puluh gigi di usia tiga tahun"* → Garis timeline atas tergambar mulus, angka `6–10 bln` dan `20 gigi` menyala kuning.
  - `2:53` Saat VO: *"kain lembap dingin bukan beku keras, teether karet padat, dan pijat gusi bersih"* → 3 ikon aman di Kartu Kiri tercentang berurutan (`stagger 0.35s`).
  - `3:03` Saat VO: *"sikat gigi dua kali sehari memakai pasta berfluoride seribu ppm, takaran sebutir beras... kacang polong..."* → Badge `2×/Hari · 1.000 ppm` pop-in, lalu kedua skala takaran pasta membesar mikro secara bergantian.
  - `3:16` Saat VO: *"kunjungan dokter gigi maksimal usia dua belas bulan"* → Chip kalender **`≤ 12 Bulan`** menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP (2025); FDA (2024); AAPD Policy on Early Childhood Caries (revisi 2025)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang kiri → kanan. **Transisi keluar (`3:21.2–3:22.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik secara diagonal (*diagonal alert sweep*) langsung mengunci perhatian untuk `s08`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada tiap protokol; marimba & gitar berhenti tepat di `3:21`, masuk `sfx_caution_pulse` lembut membuka `s08`.

---

### Scene `s08` — Area 4b: Peringatan Keras AAP 2025 & FDA 2024 (Alert Crimson)
- **Timing & Act:** `3:22–3:43` (`21s`) · Act 3: Keselamatan Keras Tumbuh Gigi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B` (panggung peringatan resmi, kontras terukur dan berwibawa).
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + bingkai kartu putih bersih `#FFFFFF` untuk keterbacaan maksimum.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `LARANGAN` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `ShieldAlert`: **`PERINGATAN KERAS · AAP (2025) & FDA (2024)`**.
  - Baris atas (`y: 250–670`): 2 kartu bahaya putih bersih berdampingan (`770×380px`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*) dengan `crimson-ban-benzocaine.svg`:
    - **Kartu Kiri (`Ban` Merah):** **`DILARANG: Gel Benzokain`** → sorotan tegas **`Risiko Methemoglobinemia Fatal`** *(oksigen darah turun berbahaya; gel juga cepat tersapu air liur)*.
    - **Kartu Kanan (`Ban` Merah):** **`DILARANG: Lidokain Topikal & Lainnya`** → 3 chip bahaya `#FDECEC`: `Lidokain (kejang / jantung / cedera otak)`, `Produk Homeopati Belladonna & Alkohol`, `Kalung Amber / Manik (risiko tercekik)`.
  - Banner bawah penuh (`1580×140px`, `rx: 22px`, fill `#1A2744`, border keliling `2px` `#FCBF10`): **`Tumbuh Gigi ≠ Demam Tinggi / Diare`** — sublabel putih `"Bila muncul, segera periksa dokter untuk menyaring infeksi!"`.
- **Visual Hero:** `crimson-ban-benzocaine.svg` — tube gel polos dan kalung manik dicoret palang Crimson rapi (nol merek obat, nol gambar mengerikan).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:23` Saat VO: *"jangan pernah oleskan gel tumbuh gigi berbahan benzokain... methemoglobinemia fatal"* → Kartu Kiri pop-in, palang `Ban` mengunci, kata **`Methemoglobinemia`** menyala Crimson tegas.
  - `3:31` Saat VO: *"hindari lidokain topikal, produk belladonna, alkohol, dan kalung amber"* → Kartu Kanan pop-in, 3 chip bahaya muncul berurutan (`stagger 0.25s`).
  - `3:36` Saat VO: *"tumbuh gigi tidak menyebabkan demam tinggi maupun diare; bila muncul, segera periksa dokter"* → Banner Navy bawah melesat masuk dengan simbol **`≠`** besar Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: U.S. FDA Consumer Updates (26 Juni 2024) & AAP Section on Oral Health (HealthyChildren.org, 9 Juli 2025)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil terkendali (`scale 1.00→1.015`). **Transisi keluar (`3:42.2–3:43.0`):** kedua kartu bahaya melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung tenang **Off-white `#F6F7F4`** untuk `s09`.
- **Cue Musik & SFX:** Perkusi off sepanjang `s08`, hanya *calm low cello/pad* `-19 dB`; 2 ketukan lembut teredam pada Kartu Kiri & Banner Bawah; musik felt piano hangat kembali saat flip ke `s09`.

---

### Scene `s09` — Audit 3 Hari di Rumah & 4 Tanda Kapan Harus ke Dokter
- **Timing & Act:** `3:43–4:11` (`28s`) · Act 4: Langkah Praktis & Kesiapsiagaan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split aura kiri **Teal Tint** `#D5F1E8` (`opacity 0.5`) & kanan **Crimson Tint** `#FDECEC` (`opacity 0.55`) + dot-grid halus `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `AUDIT 3H` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.05`).
  - **Kolom Kiri (`780×730px`, fill `#FFFFFF`, border keliling `2px` `#12977A`, `rx: 24px`, nol *left-border stripe*) — `AUDIT 3 HARI DI RUMAH` (`illo-journal.svg`):**
    - 4 baris checklist chip Teal: `01 Cek lemak sehat 30–45% & suhu hangat kuku`, `02 Catat kapan diemut vs dilepeh`, `03 Jadwalkan 1 sesi messy play (10–15 mnt)`, `04 Intip mulut & singkirkan gel benzokain/lidokain`.
  - **Kolom Kanan (`780×730px`, fill `#FDECEC`, border keliling `2px` `#D93B3B`, `rx: 24px`, nol *left-border stripe*) — `KAPAN KE Sp.A / Sp.KGA?` (`AlertTriangle`):**
    - 4 kartu putih mini: (1) `Demam tinggi / diare / lemas saat tumbuh gigi`, (2) `Bercak putih kapur, lubang, gusi bernanah, atau meringis`, (3) `Mengemut persisten + tersedak / muntah / > 30 menit`, (4) `Menetap > 2 minggu atau BB KIA mendatar/turun`.
- **Visual Hero:** Split dua papan berdampingan (papan jurnal Teal `Audit 3 Hari` vs papan perisai Alert Crimson `Kapan ke Dokter`) agar Bunda/Ayah tahu persis batas aksi rumah dan batas rujukan medis.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:44`–`3:55` Saat VO membacakan 4 langkah Audit 3 Hari → 4 baris Kolom Kiri tercentang satu per satu (`stagger 0.3s`).
  - `3:56`–`4:10` Saat VO membacakan 4 kriteria ke dokter → Kolom Kanan menyala terukur, 4 kartu alarm muncul sinkron dengan angka **`> 30 mnt`** dan **`> 2 minggu`** ditebalkan.
- **Sitasi Mikro (`source_on_screen`):** `Checklist & rujukan keselamatan klinis Lesson 2.1 · AAP (2025), AAPD (2025), & evaluasi Sp.A / Sp.KGA` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan perlahan dari kolom kiri ke kanan. **Transisi keluar (`4:10.2–4:11.0`):** kedua papan menyatu dan menyusut masuk ke kartu jembatan saat latar menyapu gelap (*horizontal whip-wipe*) menjadi **Deep Navy `#0F1A30`** untuk `s10`.
- **Cue Musik & SFX:** `sfx_wood_tick` 4× di checklist kiri; *low bass pulse* sangat lembut di `3:56`; `sfx_soft_whoosh` ke `s10`.

---

### Scene `s10` — Penutup & Jembatan ke Lesson 2.2
- **Timing & Act:** `4:11–4:23` (`12s`) · Act 4: Penutup & Langkah Lanjut
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`, kiri-bawah) & **Star Yellow** `#FCBF10` (`opacity 0.14`, kanan-atas).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.2` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 235`): Headline kinetik besar `Fredoka 700`, `64px`, `#FFFFFF`: **`Piring & Mulut Tercek — Kini Cek Suasana Meja Makan`**.
  - Tengah-bawah (`y: 470`): 2 kartu aksi sejajar (`rx: 22px`, border keliling `1.5px`, nol *left-border stripe*):
    - Kiri (`#0E7C64` fill): **`Coba Simulasi Detektif, Mitos vs Fakta & Kuis 2.1`** (`di halaman bacaan`).
    - Kanan (`#1A2744` fill, border `#12977A`): **`Lanjut: Lesson 2.2 →`** — *Suasana Meja Makan, Emosi, Konsistensi Pengasuh & Matriks 11 Pemicu*.
- **Visual Hero:** 4 titik centang mini (Area 1–4) berbaris menyala Teal di atas judul, terhubung panah halus ke kartu jembatan `Lesson 2.2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:12` Saat VO: *"menu sudah gurih dan gusi nyaman tapi kursi makan tetap ditolak"* → 4 titik centang + headline pop-in.
  - `4:17` Saat VO: *"lanjut ke Lesson dua titik dua tentang suasana meja makan, emosi, dan kesepakatan pengasuh"* → Kartu kanan `Lesson 2.2` menyala Star Yellow pada tombol panah.
- **Sitasi Mikro (`source_on_screen`):** `—` *(penutup & jembatan ke Lesson 2.2)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `0.8s` di akhir sebelum fade audio rapi.
- **Cue Musik & SFX:** *Warm G-Major chord resolve* + `sfx_chime_clear` di `4:18`; musik tail berakhir halus di `4:23`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-1`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-01`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Penyebab tersering GTM batita adalah faktor non-medis & *inappropriate feeding practice* → Modul 2 mulai dari 5 fondasi non-medis (`2.1–2.5`) sebelum 2 akar medis (`2.6–2.7`) | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`) | Tetap sertakan disclaimer bahwa gejala berat/menetap memerlukan evaluasi Sp.A / Sp.KGA |
| Bosan menu monoton, variasi karbo/lauk/warna, suhu hangat kuku; *finger food* aman usia **9–11 bulan** | Ya | `rsa-ugm-2025-gtm` & `idai-2020-nutrisi-bayi-batita` (`edukasi_klinis`) | Suhu nyaman: hangat kuku (tidak terlalu panas menyengat / dingin menggumpal) |
| Makronutrien MPASI: karbohidrat **35–60%**, protein **10–15%**, **lemak sehat 30–45% total kalori** (`50 g` santan atau `1 sdt` mentega/margarin/minyak per makan); variasi penampilan & rasa | Ya | `idai-2020-nutrisi-bayi-batita` (`edukasi_klinis`) | **WAJIB PISAHKAN:** rempah dapur Nusantara (bawang, daun salam, serai, kaldu rumahan) dibingkai sebagai **kiat kuliner praktis**, BUKAN kutipan verbatim IDAI (2020) |
| *Scoping review* **21 studi** (dari 1.410 artikel): **52% (11/21)** berfokus pada anak *cerebral palsy*, hanya **1 studi kasus (`n = 1`, 2,5 thn)** anak tipikal, tidak menguji *pocketing*/renyah khusus, **belum ada konsensus baku** | Ya | `wilson-2021-oral-sensorimotor` (`PMC8585681`, `systematic_review`) | Tegaskan cek lapar, tekstur, & suap kecil adalah **strategi praktis harian**, bukan klaim terapi klinis ajaib; *pocketing* persisten butuh evaluasi oromotor |
| Pilot RCT *messy play* 4 lengan: **100 direkrut, `n = 83` selesai**, usia **18 bln–4 thn**, **5 minggu** di Inggris → meningkatkan penerimaan & kesenangan terhadap **buah** | Ya | `coulthard-2018-sensory-play` (`PMID 29017905`, `rct` pilot) | **WAJIB JUJUR:** studi khusus menguji penerimaan **buah** (bukan sayur, bukan penurunan skor *food neophobia* langsung); dilakukan di luar jam makan |
| Gigi susu pertama usia **6–10 bulan** (AAP; rata-rata 4–7 bln FDA), lengkap **20 gigi sulung** di usia **3 tahun** | Ya | `aap-healthychildren-2025-teething` (`edukasi_klinis`) & `fda-2024-teething-benzocaine` (`pedoman`) | Solusi aman: **kain lembap dingin (bukan beku keras)**, *teether* karet padat (bukan cairan/kalung *amber*), pijat gusi jari bersih |
| Larangan keras gel **benzokain** (risiko ***methemoglobinemia* fatal**; tidak efektif karena tersapu air liur) & **lidokain topikal** (kejang, jantung, cedera otak, kematian), *belladonna*, alkohol; **tumbuh gigi TIDAK menyebabkan demam tinggi atau diare** | Ya | `aap-healthychildren-2025-teething` & `fda-2024-teething-benzocaine` (`pedoman`) | Mendapat layar khusus **Alert Crimson Deep (`s08`)** yang tegas dan mudah diingat |
| Pencegahan karies dini (**ECC**): sikat gigi **2×/hari** pasta fluoride **1.000 ppm** sejak gigi pertama (**sebutir beras `< 3 thn`**, **kacang polong `3–6 thn`**), ***dental home* ≤ 12 bulan** (maks 6 bln pasca erupsi), hindari gula `< 2 thn` & botol malam `> 12 bln` | Ya | `aapd-2025-ecc-policy` (`pedoman`, revisi 2025) | Rujukan lanjutan oromotor & rahang di Lesson 2.4 |

### Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-1`)
1. **DILARANG** menyebut rempah dapur Nusantara / *"bumbu aromatik"* sebagai kutipan resmi atau verbatim **IDAI (2020)** — selalu pisahkan tegas antara anjuran IDAI (`lemak 30–45% kalori` + variasi tampilan/rasa) dan kiat kuliner praktis.
2. **DILARANG** mengklaim makanan renyah "terbukti klinis menyembuhkan *pocketing*" merujuk Wilson et al. (2021; `PMC8585681`).
3. **DILARANG** mengklaim pilot RCT Coulthard et al. (2018; `n = 83`) membuktikan *messy play* meningkatkan makan **sayur** atau menurunkan skor *food neophobia* secara langsung — khusus menguji **buah**.
4. **DILARANG** menampilkan benda beku keras (es batu / *teether* beku padat), *teether* cair, kalung *amber*/manik, gel benzokain, lidokain, *belladonna*, atau alkohol sebagai anjuran tumbuh gigi; dan **DILARANG** menyebut demam tinggi atau diare sebagai gejala normal tumbuh gigi.
5. **DILARANG** menyarankan pasta gigi tanpa fluoride hingga usia 3–4 tahun (bertentangan dengan AAPD 2025 `1.000 ppm` sejak gigi pertama).
6. **DILARANG** menyebut/menampilkan **merek komersial apa pun**, **maskot**, **wajah/karakter manusia**, **emoji**, atau ***left-border stripe*** pada kartu UI.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` tipis di kiri-bawah, dan angka hantu `2.1` (`opacity 0.08`).
- **Zona Kiri (`x: 110–980`):**
  - Pill atas miring `-2deg`: `MODUL 2 · LESSON 2.1` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `96px`, 3 baris, terbaca jelas pada skala kecil `320×180`):
    - Baris 1: **`RASA, SENSORI`** (`#FCBF10`)
    - Baris 2: **`& TUMBUH GIGI`** (`#FFFFFF`)
    - Baris 3: **`PEMICU GTM #1`** (`#D5F1E8`)
  - Sub-pill bawah (`#FDECEC` fill, `#B82B2B` teks, `Poppins 600 28px`): `Pocketing · Messy Play · Larangan Benzokain`.
- **Zona Kanan (`x: 1020–1810`):** Komposisi flat-vector kontras tinggi: donat lemak sehat `30–45%` + nampan buah sensori + ikon kain dingin vs siluet gel dicoret Alert Crimson (100% geometris bersih).
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-01-pemicu-non-medis-sensori-gigi.mdx`
*(Saran penempatan setelah video dirender — jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| Tepat di atas `<Diagram title="Peta Investigasi Lesson 2.1...">` | `<Timestamp t="0:29" label="Lihat peta 4 area dekat piring & mulut di video" />` | `s02` — Peta 4 kuadran pembuka Lesson 2.1 |
| `## 1. Bosan Menu, Suhu Makanan & Rasa MPASI Terlalu Hambar` | `<Timestamp t="0:44" label="Simak porsi lemak 30–45% IDAI & kiat rempah Nusantara" />` | `s03` — Donat makronutrien IDAI 2020 vs kiat kuliner |
| `## 2. Makanan Diemut (Pocketing) vs Dilepeh` | `<Timestamp t="1:24" label="Audit bukti Wilson (2021) & bagan cepat diemut vs dilepeh" />` | `s04`–`s05` — Kejujuran `52%` CP & triase cepat meja makan |
| `## 3. Kepekaan Sensori & Messy Play di Luar Jam Makan` | `<Timestamp t="2:15" label="Hasil pilot RCT messy play Coulthard (2018; n = 83)" />` | `s06` — Eksplorasi buah tanpa tekanan di luar jam makan |
| `## 4. Tumbuh Gigi (Teething) yang Aman & Kenyamanan Rongga Mulut` | `<Timestamp t="2:44" label="Cara aman teething & protokol gigi AAPD 2025" />` | `s07` — Kain lembap dingin & pasta 1.000 ppm |
| Tepat di atas `<Callout type="warning" title="Peringatan Keras AAP (2025) & FDA (2024)...">` | `<Timestamp t="3:22" label="Peringatan keras larangan gel benzokain & lidokain" />` | `s08` — Layar Alert Crimson risiko *methemoglobinemia* |
| `## Coba di Rumah: Audit 3 Hari Piring, Sensori & Mulut` | `<Timestamp t="3:43" label="Ringkasan Audit 3 Hari & 4 tanda wajib ke dokter" />` | `s09` — Checklist rumah + rujukan Sp.A / Sp.KGA |
