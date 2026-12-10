# Production Brief — Lesson 2.3: GERD/Refluks & Overfeeding Susu (`videos/l-2-3/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.3 — GERD/Refluks & Overfeeding Susu** untuk Kursus Anti-GTM KidoMido.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-3` · `videos/l-2-3/` (Output: `public/videos/l-2-3.mp4`, `l-2-3.jpg`, `l-2-3.vtt`) |
| **Judul & Subjudul** | **GERD/Refluks & Overfeeding Susu** — *Membedakan gumoh normal vs nyeri refluks serta bahaya susu berlebih* |
| **Sumber MDX & Evidence** | `content/modul-02/02-03-gerd-refluks-overfeeding-susu.mdx` · `research/modul-02-evidence.md` (`M2-C05`, `M2-C06`) & matriks susu Modul 1 (`NBK561318`, `WHO 2023`) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:41** (`281 detik` termasuk jeda transisi morfik ~1s/scene; kisaran bicara efektif `4:27–4:41`, dalam rentang `3:30–5:00`) |
| **Jumlah Kata VO & Ritme** | **589 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01` s.d. `s10`, 4 Act) |
| **Arc Emosi** | Empati dua kontras di rumah (nyeri refluks vs 4–5 botol susu) → Kelegaan membedakan *happy spitter* vs GERD → Rasional & tenang (non-farmakologi dulu sebelum obat asam) → "Aha!" fisiologi lambung batita & aturan `< 12 bln` vs `≥ 12 bln` + klarifikasi WHO → Praktis & tegas anti-panik (*Red Flags* Tabel 2) → Siap lanjut Lesson 2.4 |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy:** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal:** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral:** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow:** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate:** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s09` Kapan Harus ke Dokter / IGD):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD`

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `tabular-nums` pada seluruh takaran (`500–600 mL`, `< 500 mL`, `473–710 mL`, `200–500 mL`, `12 mg/L`, `12 bulan`, `2–4 minggu`, `50–100 mL`, `15–30 detik`).
- **Body / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`), sitasi mikro `24px–26px` WCAG AA di pojok bawah.
- **ATURAN VISUAL KERAS:**
  1. **TANPA maskot, TANPA wajah atau karakter manusia** (termasuk saat menggambarkan *happy spitter* atau *Sandifer syndrome* — gunakan kartu indikator ikon geometris + lengkungan postur abstrak minimalis / panah gerak, **bukan** gambar bayi muntah atau anak kesakitan!), **TANPA emoji**.
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu — gunakan chip ikon lingkaran tint-100 (`64×64px`) atau pill badge miring (`-2deg` s.d. `-3deg`).
  3. **NOL gambar anatomi lambung realistis/asam terbakar mengerikan** — representasikan lambung batita dengan bejana/kapsul ukur kaca geometris bersih (sejalan dengan `<Diagram>` MDX 2.3) dan botol susu generik tanpa merek!

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (`s01`, `s10`)
  - `public/brand/illo-bowl.svg` (ikon mangkuk padat di `s01`, `s07`)
  - `public/brand/illo-abacus.svg` (aksen takaran / audit volume di `s08`)
- **Instrumen & Objek Flat-Vector SVG Custom:**
  1. `svg-two-tummy-worlds`: Split visual bersih — kiri ikon sendok + gelombang naik Coral; kanan 5 siluet botol susu generik putih-slate + mangkuk nasi utuh (`s01`).
  2. `svg-ger-vs-gerd-cards`: Dua kartu perbandingan besar — Kiri (`GER · Happy Spitter`, chip Teal, kurva naik stabil); Kanan (`GERD · Perlu Evaluasi`, chip Coral, 6 pill manifestasi termasuk penanda usia `"Anak Lebih Besar: Heartburn / Ulu Hati"` & pita `"Iritabilitas Tunggal ≠ Otomatis GERD"`) (`s03`).
  3. `svg-naspghan-ladder`: Tangga 3 langkah horizontal dari kiri ke kanan: `1. Koreksi Overfeeding` (Yellow) → `2. Uji Eliminasi Susu 2–4 Mgg` (Slate) → `3. Evaluasi Obat Asam oleh Sp.A` (Coral — diberi tag `"Bukan Lini Pertama"`) (`s04`).
  4. `svg-stomach-capacity-vessels`: Dua bejana ukur geometris lambung batita (`Susu Berlebih` penuh cairan biru-abu menekan slot kuning sempit makanan padat + rantai blok absorpsi besi → ADB, vs `Seimbang`) (`s05`).
  5. `svg-age-gate-12m`: Gerbang batas usia `< 12 BULAN` — ikon gelas susu sapi utuh disilang tegas Coral (2 chip risiko: `Perdarahan Usus` & `Beban Ginjal`) vs chip Teal `ASI / Formula Besi 12 mg/L + Skrining ~12 Bln` (`s06`).
  6. `svg-milk-limit-ruler`: Penggaris pengukur mililiter horizontal terkalibrasi (`0` → `1.000 mL`) dengan penanda sejajar: `RWJF-HER 2017 (≤473 mL)`, `ESPGHAN (<500 mL)`, `IDAI (500–600 mL)`, `RWJF-HER/AAP (473–710 mL)` + kotak klarifikasi tersendiri **`WHO 2023 vs WHO 2005`** (`s07`).
- **Ikon UI (Lucide 2px dalam chip tint-100):** `ShieldCheck`, `Smile`, `AlertTriangle`, `SlidersHorizontal`, `CupSoda`, `Ban`, `Ruler`, `Video`, `Siren`, `Stethoscope`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **GER** | *ger* (atau *je-e-er* — pilih konsisten **`ger`**) | Jelas beda akhiran dari *GERD* |
| **GERD** | *gerd* (dengan bunyi *d* halus di akhir) | Jernih, jangan tertelan |
| **NASPGHAN** | *nas-pe-gan* | Ringan, selaras dengan *es-pe-gan* |
| **ESPGHAN** | *es-pe-gan* | Konsisten dari Lesson 2.2 |
| **Happy spitter** | *he-pi spi-ter* | Hangat, terdengar melegakan |
| **Sandifer syndrome** | *san-di-fer sin-drom* | Tenang, jelas |
| **Heartburn** | *hart-bern* | Disertai langsung "atau nyeri ulu hati" |
| **Non-farmakologi** | *non-far-ma-ko-lo-gi* | Teratur tiap suku kata |
| **Overfeeding** | *o-ver-fi-ding* | Jelas, akrab |
| **CDC / NASEM** | *se-de-se* / *na-sem* | Ringan |
| **RWJF HER / AAP** | *er-we-je-ef her* / *a-a-pe* | Tenang dan jernih |
| **WHO** | *we-ha-o* | Baku Indonesia |
| **Letargi** | *le-tar-gi* | Jelas, tenang |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Hangat, terukur, melegakan — meredakan kekhawatiran orang tua yang mengira semua gumoh adalah GERD, sekaligus tegas-empatik membantu orang tua melepas ketergantungan "yang penting anak minum 4–5 botol susu".
- **Sapaan Wajib:** **"Bunda, Ayah"** dan **"si kecil"**.
- **Tempo:** **`~130 WPM`** (`~2,18 kata/detik`), ritme melambat sedikit pada `s07` (angka-angka batas mililiter pedoman & klarifikasi WHO 2023 vs 2005) agar pendengar dapat mencerna tiap batas dengan tenang.

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-3/vo-script.txt \
  --out videos/l-2-3/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, tenang, dan berwibawa seperti edukator kesehatan anak terpercaya. Ritme sedang ~130 kata per menit, melambat tipis saat menyebut angka mililiter batas susu dan klarifikasi WHO 2023. Artikulasi jelas pada istilah medis (GER, GERD, NASPGHAN dibaca nas-pe-gan, ESPGHAN dibaca es-pe-gan, happy spitter, Sandifer syndrome, heartburn, overfeeding, NASEM, RWJF HER, letargi). Nada anti-panik dan menenangkan."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav`):** *Warm Minimalist Felt Piano & Gentle Acoustic Plucks* (`94 BPM`, `D Major`).
- **Ducking:** Intro `-11 dB` → **`-17` s.d. `-18 dB`** (`data-volume="0.18"`) selama VO; *swell* tipis +3 dB pada peralihan Bagian 1 (GERD) ke Bagian 2 (*Overfeeding* Susu) di `1:43`; pada `s09` (Alert Crimson Red Flags) turun ke *warm low piano pad* `-19 dB` (`data-volume="0.14"`); kembali hangat penuh di `s10` lalu *fade out*.
- **SFX Mikro (`-20` s.d. `-24 dB`):** `sfx-soft-whoosh`, `sfx-wood-tick`, `sfx-liquid-fill-soft` (sangat halus saat bejana lambung terisi di `s05`), `sfx-ruler-snap` (penanda batas mL di `s07`), `sfx-crimson-pulse` (`s09`), `sfx-warm-chime` (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** 100% identik kata-per-kata dengan `videos/l-2-3/vo-script.txt` (`589 kata`, `~4:41`).

### [s01 · 0:00–0:25] Pembuka — Dua Wajah Ketidaknyamanan Lambung
[hangat, bercerita kontras dengan lembut]
Bunda, Ayah, ada bayi yang baru melihat sendok sudah melengkungkan punggung dan menangis kesakitan. [jeda 0.35s] Di rumah lain, ada batita 15 bulan yang tak menyentuh nasi tapi sudah habis **empat sampai lima botol susu** sejak pagi. [jeda 0.4s] Benang merahnya sering sama: **ketidaknyamanan lambung** pemicu GTM. Di **Lesson 2.3** kita bedah **GERD** dan **overfeeding susu**.

### [s02 · 0:25–0:43] Catatan Medis Penting
[tenang, jernih, penuh tanggung jawab]
**Catatan medis penting** lebih dulu. Materi ini bersifat **edukatif** untuk membantu mencatat gejala objektif, **bukan pengganti** pemeriksaan Dokter Spesialis Anak. [jeda 0.35s] Jangan memberikan **obat penekan asam lambung**, mengganti formula khusus, atau mengubah diet drastis tanpa arahan dokter.

### [s03 · 0:43–1:19] Gumoh Normal (GER / *Happy Spitter*) vs Penyakit Refluks (GERD)
[melegakan di awal, lalu terstruktur jelas]
Pedoman **NASPGHAN dan ESPGHAN** tahun **2018** memisahkan tegas gumoh biasa dari GERD. Gumoh ringan pada bayi ceria yang berat badannya naik baik adalah **GER fisiologis** alias **happy spitter**. [jeda 0.4s] Sebaliknya, **GERD** terjadi saat refluks menimbulkan gejala mengganggu atau komplikasi: penolakan makan, melengkungkan leher dan punggung atau **Sandifer syndrome**, gagal tumbuh, erosi gigi, anemia, serta **heartburn** atau nyeri ulu hati yang khas pada **anak lebih besar**, bukan bayi. [jeda 0.4s] [penekanan lembut] Ingat catatan pentingnya: **rewel atau tangisan sendirian jarang disebabkan oleh GERD**.

### [s04 · 1:19–1:44] Prioritas NASPGHAN & ESPGHAN 2018 — Non-Farmakologi Dulu!
[tenang, rasional, berurutan]
Karena itu, NASPGHAN dan ESPGHAN menekankan **langkah non-farmakologi dulu** sebelum obat penekan asam lambung. [jeda 0.35s] Pertama, **hindari overfeeding** dengan menata ulang volume dan frekuensi menyusu atau makan. Kedua, bila belum membaik, dokter mempertimbangkan **uji eliminasi protein susu sapi** selama **2 sampai 4 minggu** untuk menyingkirkan alergi, barulah mengevaluasi perlu tidaknya obat asam lambung.

### [s05 · 1:44–2:16] Tiga Dampak Berantai *Overfeeding* Susu pada Batita
[mencerahkan, ritme mengalir tegas]
Kini lihat sisi kedua pada batita: **overfeeding susu** memicu **tiga dampak berantai**. Pertama, lambung kecil penuh cairan membuat perut begah, kembung, **cepat kenyang**, dan menekan lapar makanan padat. [jeda 0.35s] Kedua, **CDC 2026** dan **IDAI** mengingatkan susu sapi miskin zat besi sekaligus **menyulitkan penyerapan zat besi** dari makanan. Ketiga, kelebihan susu menjadi faktor risiko utama **Anemia Defisiensi Besi** di usia 1 sampai 5 tahun, yang membuat nafsu makan makin merosot.

### [s06 · 2:16–2:44] Aturan Keras Usia < 12 Bulan (Larangan Susu Sapi Utuh)
[tegas namun menenangkan]
Perhatikan aturan keras usia **di bawah 12 bulan**. **CDC 2026** dan **NASEM 2020** menegaskan **susu sapi utuh tidak boleh diberikan** sebagai minuman utama di bawah 12 bulan karena berisiko memicu **perdarahan usus** dan **membebani ginjal** bayi. [jeda 0.4s] Utamakan **ASI**, atau formula bayi standar terfortifikasi **12 miligram besi per liter** sesuai indikasi dokter, lalu jadwalkan skrining anemia sekitar usia 12 bulan.

### [s07 · 2:44–3:31] Batas Volume Susu Batita ≥ 12 Bulan & Klarifikasi WHO 2023 vs 2005
[ritme sedikit melambat, jernih pada setiap angka dan sumber]
Mulai usia **12 bulan**, makanan padat menjadi sumber energi utama, sedangkan susu polos adalah pelengkap sekitar **dua porsi** produk susu per hari menurut CDC. [jeda 0.35s] Batas harian batita menurut **IDAI 2015** adalah **500 sampai 600 mililiter per hari** dalam dua sampai tiga kali di luar makan utama; **ESPGHAN** di bawah **500 mililiter**; serta **RWJF HER dan AAP** sekitar **473 sampai 710 mililiter** disesuaikan asupan padat. [jeda 0.45s] [nada klarifikasi jernih] Klarifikasi penting: **WHO 2023 tidak menetapkan batas mililiter baku per hari** dan melarang susu berpemanis; angka **200 sampai 500 mililiter** yang sering beredar berasal dari panduan lama **WHO 2005** khusus anak non-ASI usia 6 sampai 24 bulan.

### [s08 · 3:31–3:53] Coba di Rumah — Audit 24 Jam & Video Refluks
[praktis, suportif, membumi]
Di rumah, hitung **total susu 24 jam** penuh, lalu turunkan perlahan **50 sampai 100 mililiter** bila berlebih. Terapkan **makanan padat dulu**, jeda susu minimal **dua jam** dengan air putih di sela makan, dan rekam **video 15 sampai 30 detik** bila bayi tampak melengkung saat makan.

### [s09 · 3:53–4:22] Kapan Harus ke Dokter / IGD? (Alert Crimson — Red Flags Tabel 2)
[waspada tegas namun anti-panik]
Segera ke **Dokter Spesialis Anak atau IGD** bila muncul tanda bahaya: **muntah hijau empedu**, **muntah menyemprot kuat** berulang terutama bayi di bawah 2 bulan, **muntah darah**, demam, letargi, nyeri berkemih, atau tinja berdarah; [jeda 0.35s] juga bila gumoh baru muncul lewat usia **6 bulan** atau menetap lewat **12 sampai 18 bulan**, penolakan makan, **Sandifer syndrome**, erosi gigi, **heartburn**, atau berat badan turun.

### [s10 · 4:22–4:41] Penutup & Jembatan ke Lesson 2.4
[hangat, lega, menyemangati]
**Lambung nyaman dan porsi susu seimbang** mengembalikan sinyal lapar makanan padat. [jeda 0.35s] Di **Lesson 2.4** kita telusuri penyebab medis samar di luar saluran cerna: **ISK**, **fimosis**, dan **laringomalasia**. Yuk cek takaran susu di kalkulator interaktif dan kerjakan kuis di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### `s01` — Pembuka: Dua Wajah Ketidaknyamanan Lambung
- **Timing & Durasi + Act/Beat:** `0:00–0:25` (`25s`) · Act 1: Membuka Investigasi Lambung · Beat: Kontras 2 skenario (nyeri menelan vs 4–5 botol susu) → topik Lesson 2.3.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 split mesh glow kiri Coral `#FF5757` (`opacity: 0.16`) & kanan Teal `#12977A` (`opacity: 0.18`) + Lapis 3 dot-grid tipis `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"02.3 · LAMBUNG"` (`Fredoka 700 230px`, `opacity: 0.06`). Logo mark kanan-atas. Dua kartu kontras berdampingan di tengah (`Sisi A: Sendok + Lengkungan Refluks` vs `Sisi B: 5 Botol Susu Generik + Mangkuk Nasi Utuh`), lalu disatukan di bawah oleh *slab pill* miring `-2deg` Teal `"LESSON 2.3 · GERD & OVERFEEDING SUSU"`.
- **Visual Hero:** `svg-two-tummy-worlds` — 100% flat-vector objek (sendok, gelombang naik Coral, 5 botol susu polos tanpa merek, mangkuk `illo-bowl.svg`). **Nol wajah manusia/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"...baru melihat sendok sudah melengkungkan punggung..."* → Kartu kiri menyala dengan panah lengkung Coral.
  - `0:08` Saat VO: *"...batita 15 bulan... empat sampai lima botol susu..."* → Kartu kanan menyala, 5 botol berbaris masuk (`stagger 0.15s`), mangkuk nasi tetap utuh.
  - `0:17` Saat VO: *"Benang merahnya... GERD dan overfeeding susu."* → Garis penghubung kuning mempertemukan keduanya di pill judul besar.
- **Sitasi Mikro di Layar:** `—` (Pembuka Lesson 2.3).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.03`. **Transisi keluar (`0:24.2`):** Garis penghubung tengah meluas menjadi jendela putih (*center expand wipe*) membuka **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM `-11 dB` → *duck* `-17 dB`; 5 soft ticks untuk 5 botol; `sfx-soft-whoosh` keluar.

### `s02` — Catatan Medis Penting
- **Timing & Durasi + Act/Beat:** `0:25–0:43` (`18s`) · Act 1 · Beat: Disclaimer edukatif — jangan beri obat penekan asam / ganti formula / ubah diet drastis tanpa dokter.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` + Lapis 3 halo Teal-100 `#D5F1E8`.
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `opacity: 0.05`). Kartu putih tunggal (`1480px`, `rx: 28px`, **tanpa left-border stripe**) dengan chip lingkaran `ShieldCheck` Teal + 3 pill larangan aman Coral-100 di baris bawah (`Obat Asam Lambung Mandiri`, `Ganti Formula Khusus Sendiri`, `Diet Drastis Tanpa Sp.A`).
- **Visual Hero:** Perisai medis SVG + ikon kapsul berpalang rapi Coral.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:25` Saat VO: *"Catatan medis penting lebih dulu."* → *Slab pill* Navy miring `-2deg` `"CATATAN MEDIS PENTING"`.
  - `0:33` Saat VO: *"Jangan memberikan obat penekan asam lambung, mengganti formula khusus..."* → 3 pill Coral-100 muncul beruntun (`stagger 0.35s`).
- **Sitasi Mikro di Layar:** `Catatan Edukasi Klinis · Evaluasi & peresepan oleh Dokter Spesialis Anak (Sp.A)` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift halus `y: 0 → -12px`. **Transisi keluar (`0:42.2`):** Kartu terbelah dua secara vertikal menjadi dua panel gelap komparasi (*vertical split morph*) masuk ke **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM `-18 dB`; `sfx-glass-ping` perisai; `sfx-soft-whoosh` keluar.

### `s03` — Gumoh Normal (GER / *Happy Spitter*) vs Penyakit Refluks (GERD)
- **Timing & Durasi + Act/Beat:** `0:43–1:19` (`36s`) · Act 2: Membedah GER vs GERD · Beat: Definisi resmi NASPGHAN & ESPGHAN (2018), 6 manifestasi klinis GERD, catatan usia *heartburn*, & peringatan iritabilitas tunggal.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 split aura kiri Teal `#12977A` (`opacity: 0.16`) & kanan Coral `#FF5757` (`opacity: 0.16`) + Lapis 3 grid halus.
- **Komposisi Layar:** Teks hantu `"GER ≠ GERD"` (`Fredoka 700 240px`, `opacity: 0.06`). Dua kolom kartu besar (`width: 790px` per kolom, `rx: 24px`, tanpa left-border stripe) + pita peringatan Star Yellow di bawah penuh (`1620px`).
- **Visual Hero:** `svg-ger-vs-gerd-cards`:
  - **Kartu Kiri (Permukaan Teal-100 `#D5F1E8`):** Chip `CheckCircle2` Teal + judul `"GER Fisiologis · Happy Spitter"` → 3 poin ikon: `"Gumoh ringan pascamakan"`, `"Bayi tetap ceria · tak nyeri"`, `"Kurva BB naik baik"`.
  - **Kartu Kanan (Permukaan `#FFFFFF` dengan badge Coral):** Chip `AlertCircle` Coral + judul `"GERD · Perlu Evaluasi Sp.A"` → 6 chip gejala: `Feeding Refusal`, `Sandifer Syndrome`, `Gagal Tumbuh`, `Erosi Gigi`, `Anemia`, dan chip khusus berlabel Slate **`Anak Lebih Besar: Heartburn / Nyeri Ulu Hati`**.
  - **Pita Bawah (Star Yellow `#FFF2C7`, teks Navy):** `"Catatan Kritis NASPGHAN/ESPGHAN: Iritabilitas / Rewel Tunggal Jarang Disebabkan GERD"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:46` Saat VO: *"Gumoh ringan pada bayi ceria... GER fisiologis alias happy spitter."* → Kartu Kiri menyala hangat dengan kurva pertumbuhan naik Teal.
  - `0:54` Saat VO: *"Sebaliknya, GERD terjadi saat refluks..."* → Kartu Kanan terbuka; 6 chip gejala menyala beruntun saat disebut VO.
  - `1:06` Saat VO: *"...heartburn atau nyeri ulu hati yang khas pada anak lebih besar, bukan bayi."* → Badge `"Khusus Anak Lebih Besar"` berkedip lembut di samping `Heartburn`.
  - `1:12` Saat VO: *"rewel atau tangisan sendirian jarang disebabkan oleh GERD."* → Pita Star Yellow bawah *pop* tegas (`back.out(1.5)`).
- **Sitasi Mikro di Layar:** `Sumber: NASPGHAN & ESPGHAN Pediatric GER Guidelines (Rosen et al., 2018, Tabel 1)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan → bawah. **Transisi keluar (`1:18.0`):** Pita kuning bawah meluas penuh layar (*bottom yellow expansion*) menyingkap kanvas terang **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` pada chip gejala; `sfx-glass-ping` saat pita catatan kritis muncul.

### `s04` — Prioritas NASPGHAN & ESPGHAN 2018: Non-Farmakologi Dulu!
- **Timing & Durasi + Act/Beat:** `1:19–1:44` (`25s`) · Act 2 · Beat: Urutan 3 langkah penanganan bertahap sebelum obat penekan asam.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Star Yellow `#FFF2C7` (`opacity: 0.6`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"NON-OBAT"` (`Fredoka 700 260px`, `#1A2744`, `opacity: 0.05`). *Slab pill* miring `-2deg` Teal di atas: `"Prioritas: Non-Farmakologi Dulu!"`. Tengah: 3 kartu anak tangga menaik lembut (`svg-naspghan-ladder`, zero left-border stripe) dihubungkan panah tebal.
- **Visual Hero:**
  - **Langkah 1 (Yellow-100 `#FFF2C7`, chip `1`):** `"Koreksi Overfeeding"` — ikon slider volume + `"Sesuaikan volume & frekuensi makan/menyusu"`.
  - **Langkah 2 (Slate-100 `#E8EBF2`, chip `2`):** `"Uji Eliminasi Protein Susu Sapi 2–4 Minggu"` — ikon kalender + `"Bila belum membaik · Singkirkan APSS bersama dokter"`.
  - **Langkah 3 (Coral-100 `#FFE4E0`, chip `3`):** `"Evaluasi Obat Penekan Asam (PPI / H2RA)"` — badge kecil `"Bukan Lini Pertama · Atas Resep Sp.A"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:21` Saat VO: *"...langkah non-farmakologi dulu sebelum obat penekan asam lambung."* → *Slab pill* Teal jatuh mantap; Langkah 3 tampak redup terkunci di kanan.
  - `1:26` Saat VO: *"Pertama, hindari overfeeding..."* → Langkah 1 menyala terang (`scale 1.04`).
  - `1:32` Saat VO: *"Kedua, bila belum membaik... 2 sampai 4 minggu..."* → Panah mengalir ke Langkah 2, pill `2–4 Minggu` menyala.
  - `1:39` Saat VO: *"...barulah mengevaluasi perlu tidaknya obat asam lambung."* → Langkah 3 terbuka dengan lencana `"Evaluasi Sp.A"`.
- **Sitasi Mikro di Layar:** `Sumber: NASPGHAN & ESPGHAN (Rosen et al., 2018 — Pertanyaan 4)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan mengikuti tangga. **Transisi keluar (`1:43.0`):** Ikon botol di Langkah 1 membesar cepat (*zoom-in object dive*) mengisi layar menjadi panggung **Slate `#45557A`** untuk Bagian 2 (`s05`).
- **Cue Musik & SFX:** BGM *swell* +3 dB di `1:43` untuk pindah ke bab *Overfeeding*; `sfx-wood-tick` pada 3 langkah.

### `s05` — Tiga Dampak Berantai *Overfeeding* Susu pada Batita
- **Timing & Durasi + Act/Beat:** `1:44–2:16` (`32s`) · Act 3: Membedah *Overfeeding* Susu & Batas Usia · Beat: Mekanisme fisiologis lambung kecil → hambatan serapan besi → risiko ADB usia 1–5 thn.
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 lingkaran volumetrik halus (`opacity: 0.07`) + Lapis 3 aura Coral tipis di kiri.
- **Komposisi Layar:** Teks hantu `"OVERFEEDING"` (`Fredoka 700 205px`, putih, `opacity: 0.06`). Kiri (`42%`): Bejana ukur lambung batita `svg-stomach-capacity-vessels` (cairan susu mengisi `78%` ruang, menyisakan strip sempit `22%` `"Ruang Padat Sempit"`). Kanan (`54%`): 3 kartu rantai domino vertikal putih `#FFFFFF` (tanpa left-border stripe) terhubung panah turun.
- **Visual Hero:**
  - Bejana kiri: animasi tinggi cairan susu naik memenuhi bejana saat dampak 1 dijelaskan, mengimpit blok makanan padat di dasar bejana!
  - 3 Kartu Rantai Kanan:
    1. Chip Coral `01`: `"Lambung Kecil Penuh Cairan"` → `"Begah, kembung, cepat kenyang, tekan lapar padat"`
    2. Chip Yellow `02`: `"Zat Besi Rendah & Serapan Terhambat"` → `"Kalsium & protein susu berkompetisi dengan besi"`
    3. Chip Crimson-100 `03`: `"Risiko Utama ADB (Usia 1–5 Tahun)"` → `"Nafsu makan makin turun (ingat Lesson 2.1!)"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:47` Saat VO: *"Pertama, lambung kecil penuh cairan..."* → Cairan pada bejana naik ke `78%`; Kartu `01` menyala.
  - `1:56` Saat VO: *"Kedua, CDC 2026 dan IDAI mengingatkan..."* → Kartu `02` muncul dengan ikon perisai penghambat besi.
  - `2:05` Saat VO: *"Ketiga, kelebihan susu menjadi faktor risiko utama Anemia Defisiensi Besi..."* → Kartu `03` menyala dengan tag rujukan balik `"↔ Lesson 2.1"`.
- **Sitasi Mikro di Layar:** `Sumber: CDC Cow's Milk (2026) · IDAI (2013, 2016) · AAP (2010) · NASEM (2020)` (`Poppins 500 24px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.025`. **Transisi keluar (`2:15.0`):** Bejana kiri membelah horizontal menjadi gerbang usia `< 12 BULAN` (*gate shutter wipe*) di atas panggung gelap **Navy-900 `#0F1A30`** untuk `s06`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-liquid-fill-soft` saat bejana terisi; `sfx-wood-tick` pada 3 kartu.

### `s06` — Aturan Keras Usia < 12 Bulan (Larangan Susu Sapi Utuh)
- **Timing & Durasi + Act/Beat:** `2:16–2:44` (`28s`) · Act 3 · Beat: Larangan susu sapi utuh `< 12 bln` (CDC 2026) + alternatif aman (ASI / formula besi `12 mg/L`) + skrining 12 bulan.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 glow cincin Coral `#FF5757` (kiri) & cincin Teal `#12977A` (kanan) + Lapis 3 dot-grid tipis.
- **Komposisi Layar:** Angka hantu `"< 12 BLN"` (`Fredoka 700 270px`, `tabular-nums`, `opacity: 0.06`). Atas: *slab pill* miring `-2deg` Coral `"ATURAN KERAS · USIA < 12 BULAN"`. Tengah 2 kolom: Kiri = Gelas susu sapi utuh disilang tegas + 2 chip risiko; Kanan = Kartu Teal `"Yang Dianjurkan < 12 Bulan"` + lencana skrining `12 BLN`.
- **Visual Hero:** `svg-age-gate-12m`:
  - Kiri: Gelas putih polos dengan garis silang diagonal Coral `#FF5757` (`strokeDashoffset` animasi mencoret) + `"Dilarang Susu Sapi Utuh / UHT sebagai Minuman Utama"` + 2 pill risiko: `"Risiko Perdarahan Usus"` & `"Membebani Ginjal Bayi"`.
  - Kanan: Kartu Teal-100/Putih — `"Utamakan ASI"` + `"Atau Formula Bayi Standar Terfortifikasi 12 mg/L (atas indikasi medis Sp.A)"` + pill kuning `"Skrining Anemia ~Usia 12 Bulan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:19` Saat VO: *"...susu sapi utuh tidak boleh diberikan sebagai minuman utama di bawah 12 bulan..."* → Garis silang Coral mencoret gelas susu sapi dengan mantap.
  - `2:25` Saat VO: *"...risiko memicu perdarahan usus dan membebani ginjal bayi."* → Kedua pill risiko muncul beruntun (`stagger 0.35s`).
  - `2:31` Saat VO: *"Utamakan ASI, atau formula bayi standar terfortifikasi 12 miligram..."* → Kartu kanan menyala Teal dengan `tabular-nums` `12 mg/L` dan badge `12 Bulan`.
- **Sitasi Mikro di Layar:** `Sumber: CDC Cow's Milk & Iron (2026) · NASEM Appendix B (2020)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Pan perlahan kiri → kanan. **Transisi keluar (`2:43.0`):** Badge `"12 Bulan"` meluas menjadi garis batas skala penggaris horizontal (*sliding ruler wipe*) membuka panggung terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` saat garis silang terkunci; `sfx-glass-ping` pada kartu ASI/formula.

### `s07` — Batas Volume Susu Batita ≥ 12 Bulan & Klarifikasi WHO 2023 vs 2005
- **Timing & Durasi + Act/Beat:** `2:44–3:31` (`47s`) · Act 3 · Beat: Matriks batas harian konsisten (IDAI, ESPGHAN, RWJF-HER/AAP, CDC) + pelurusan mitos angka WHO 2023 vs WHO 2005.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 garis skala penggaris vertikal halus `#E7E5DD` + Lapis 3 halo lembut Teal-100 di kiri-atas.
- **Komposisi Layar:** Teks hantu `"500–600 mL"` (`Fredoka 700 230px`, `tabular-nums`, `#1A2744`, `opacity: 0.05`).
  - **Panel Atas (`54%`):** Penggaris horizontal `svg-milk-limit-ruler` (`0` → `800 mL`) dengan 3 bilah penanda bertumpuk rapi + badge kiri `"≥ 12 Bln: Padat ~70% · Susu Pelengkap (~2 porsi dairy polos/hari, CDC)"`.
  - **Panel Bawah (`36%`):** Kartu Klarifikasi Navy `#1A2744` (`rx: 22px`, teks terang, tanpa left-border stripe) memisahkan tegas **`WHO 2023`** vs **`WHO 2005`**!
- **Visual Hero:**
  - Penggaris Batas Harian (`tabular-nums`):
    - Bilah 1 (Teal `#12977A`): **`ESPGHAN (2014)`** `< 500 mL/hari` *(RWJF-HER 2017: maks ~473 mL)*
    - Bilah 2 (Teal-700 `#0E7C64`, disorot bintang Star Yellow): **`IDAI (2015)`** **`500–600 mL/hari`** `(2–3×/hari di luar makan utama)`
    - Bilah 3 (Slate `#5B6B8F`): **`RWJF-HER / AAP (2019)`** `~473–710 mL/hari` `(16–24 fl oz, sesuai asupan padat)`
  - Kartu Klarifikasi Bawah (`KLARIFIKASI WHO`):
    - Kiri (badge Star Yellow): **`WHO (2023)`** → `"TIDAK menetapkan batas mL/hari baku (research gap, hal. 49) · Melarang susu berpemanis/berperisa"`
    - Kanan (badge Slate): **`WHO (2005, lama)`** → `"Angka 200–500 mL berasal dari sini — khusus anak non-ASI usia 6–24 bulan"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:46` Saat VO: *"Mulai usia 12 bulan, makanan padat menjadi sumber energi utama... dua porsi..."* → Badge `Padat Utama · ~2 Porsi Dairy Polos` muncul di atas.
  - `2:55` Saat VO: *"IDAI 2015 adalah 500 sampai 600 mililiter... ESPGHAN di bawah 500... RWJF HER dan AAP sekitar 473 sampai 710..."* → Ketiga bilah penggaris meluncur tumbuh dari `0` ke target mL masing-masing (`stagger 0.45s`, `power3.out`).
  - `3:12` Saat VO: *"Klarifikasi penting: WHO 2023 tidak menetapkan batas mililiter baku..."* → Kartu Navy bawah naik jelas, sisi `WHO 2023` menyala kuning, lalu `WHO 2005 (non-ASI 6–24 bln)` menyala di kanan.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2015) · NASEM Appendix B (2020: ESPGHAN 2014, RWJF-HER 2017/2019) · CDC (2026) · WHO (2023)` (`Poppins 500 22px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke bawah menuju kartu klarifikasi. **Transisi keluar (`3:30.0`):** Penggaris mililiter menyapu penuh ke kanan (*ruler sweep wipe*) membuka panggung **Deep Teal `#0E7C64`** untuk `s08`.
- **Cue Musik & SFX:** BGM `-18 dB` tenang; `sfx-ruler-snap` pada tiap bilah batas; `sfx-glass-ping` saat kartu klarifikasi WHO masuk.

### `s08` — Coba di Rumah: Audit 24 Jam & Video Refluks
- **Timing & Durasi + Act/Beat:** `3:31–3:53` (`22s`) · Act 4: Aksi Harian & Rujukan Aman · Beat: 3 langkah konkret di rumah yang tenang & mudah dicoba hari ini.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint dot-grid putih (`opacity: 0.08`) + Lapis 3 halo lembut `#12977A`.
- **Komposisi Layar:** Teks hantu `"AUDIT 24J"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Tiga kartu putih besar sejajar (`width: 510px`, `rx: 22px`, tanpa left-border stripe) dengan chip lingkaran Teal-100 (`Ruler`, `Clock`, `Video`) + aksen `illo-abacus.svg` kecil di sudut header.
- **Visual Hero:**
  1. `"1. Hitung Total 24 Jam"` → `"Bila > batas, turunkan perlahan 50–100 mL tiap beberapa hari"`
  2. `"2. Padat Dulu, Jeda ≥ 2 Jam"` → `"Susu di luar makan utama · Air putih di sela jadwal"`
  3. `"3. Rekam Video 15–30 Detik"` → `"Jika bayi melengkung/nyeri saat makan — bekal akurat ke Sp.A"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:31`–`3:51`: Ketiga kartu masuk beruntun dengan animasi centang Teal; angka `24 jam`, `50–100 mL`, `2 jam`, dan `15–30 detik` tampil dalam `Fredoka 700 tabular-nums`.
- **Sitasi Mikro di Layar:** `Adaptasi Edukasi Klinis IDAI (2015) · CDC (2026) · NASPGHAN/ESPGHAN (2018)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`3:52.0`):** Tirai Alert Crimson `#B82B2B` naik menyapu layar (*bottom-up curtain sweep*) masuk ke `s09`.
- **Cue Musik & SFX:** BGM `-17 dB` → *crossfade* ke *low pad* di `3:52`; `sfx-wood-tick` 3 kali.

### `s09` — Kapan Harus ke Dokter / IGD? (Alert Crimson — Red Flags Tabel 2)
- **Timing & Durasi + Act/Beat:** `3:53–4:22` (`29s`) · Act 4 · Beat: Tanda bahaya selain GERD biasa (Tabel 2 NASPGHAN/ESPGHAN 2018) & tanda GERD yang perlu evaluasi Sp.A.
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette `#8E1F1F` + Lapis 3 dot-grid putih `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"RED FLAGS"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Dua kolom kartu besar (tanpa left-border stripe):
  - **Kiri (`Tanda Bahaya Akut / Selain GERD · Segera Sp.A / IGD`):** Kartu putih `#FFFFFF` dengan chip `Siren` Crimson: `Muntah hijau / empedu (bilious)`, `Muntah menyemprot kuat (< 2 bln)`, `Muntah darah`, `Demam · Letargi · Nyeri berkemih · Tinja berdarah`.
  - **Kanan (`Pola Refluks Mengganggu · Evaluasi Sp.A`):** Kartu `#FDECEC` dengan chip `Stethoscope` Crimson: `Gumoh baru muncul > 6 bln`, `Menetap / memburuk > 12–18 bln`, `Feeding refusal & Sandifer syndrome`, `Erosi gigi · Heartburn · BB turun`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:53`–`4:08`: Baris-baris di Kartu Kiri menyala berurutan saat disebut VO (`muntah hijau`, `proyektil < 2 bln`, `muntah darah`, `demam/letargi`).
  - `4:09`–`4:20`: Baris-baris di Kartu Kanan menyala (`> 6 bulan`, `> 12–18 bulan`, `Sandifer syndrome`, `erosi gigi`, `heartburn`, `BB turun`).
- **Sitasi Mikro di Layar:** `Sumber: NASPGHAN & ESPGHAN (Rosen et al., 2018 — Tabel 1 & Tabel 2 Red Flags)` (`Poppins 500 24px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil berwibawa (`scale 1.0 → 1.015`). **Transisi keluar (`4:21.0`):** Kedua kartu menyatu melakukan **3D flip (`rotateY 0 → 180deg`)** ke panggung **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` saat masuk `3:53`; *warm low piano pad* `-19 dB`.

### `s10` — Penutup & Jembatan ke Lesson 2.4
- **Timing & Durasi + Act/Beat:** `4:22–4:41` (`19s`) · Act 4 · Beat: Ringkasan kunci + preview Lesson 2.4 + CTA Kalkulator Batas Susu & Kuis.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow Teal `#12977A` & Star Yellow `#FCBF10` + Lapis 3 aksen 3 confetti geometris.
- **Komposisi Layar:** Teks hantu `"2.4 NEXT"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah atas: `logo-mark.svg` + kalimat inti `"Lambung Nyaman + Susu Seimbang = Sinyal Lapar Kembali"`. Bawah: kartu preview `Lesson 2.4 · ISK/Fimosis & Laringomalasia` + satu CTA primer Teal `"Coba Kalkulator Takaran Susu & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:23` Saat VO: *"Lambung nyaman dan porsi susu seimbang..."* → Kalimat inti masuk kata-per-kata dengan aksen Teal & Star Yellow.
  - `4:29` Saat VO: *"Di Lesson 2.4 kita telusuri... ISK, fimosis, dan laringomalasia."* → Kartu preview `Lesson 2.4` meluncur masuk dengan 3 chip mini.
  - `4:35` Saat VO: *"Yuk cek takaran susu di kalkulator interaktif..."* → Tombol CTA Teal berdenyut halus sekali.
- **Sitasi Mikro di Layar:** `—` (Penutup & jembatan ke Lesson 2.4).
- **Gerak Kamera & Transisi Morfik:** Drift melayang tenang; tahan frame 1,5 detik.
- **Cue Musik & SFX:** BGM penuh `-16 dB`; `sfx-warm-chime` di `4:23`; *swell* `-10 dB` dan *fade out* di `4:40`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-03`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Pemisahan GER fisiologis (*happy spitter*) vs GERD (*troublesome symptoms*/komplikasi: *feeding refusal*, *Sandifer syndrome*, gagal tumbuh, erosi gigi, anemia; *heartburn*/nyeri ulu hati khas **anak lebih besar**; iritabilitas tunggal jarang berarti GERD) | 100% cocok | Rosen et al., **NASPGHAN & ESPGHAN (2018, `PMC5958910`, Tabel 1)** — `pedoman` |
| Prioritas non-farmakologi sebelum obat penekan asam: (1) koreksi *overfeeding*, (2) uji eliminasi protein susu sapi `2–4 minggu` bila tidak membaik | 100% cocok | Rosen et al., **NASPGHAN & ESPGHAN (2018, Pertanyaan 4)** — `pedoman` |
| Red Flags Tabel 2 selain GERD: muntah hijau (*bilious*), proyektil (`< 2 bln`), muntah darah, demam, letargi, disuria, darah tinja, onset `> 6 bln` atau menetap `> 12–18 bln` | 100% cocok | Rosen et al., **NASPGHAN & ESPGHAN (2018, Tabel 2)** — `pedoman` |
| Susu sapi utuh **tidak boleh `< 12 bulan`** (risiko perdarahan usus & beban ginjal); `< 12 bln` ASI / formula bayi terfortifikasi `12 mg/L`; skrining anemia `~12 bulan` | 100% cocok | **CDC `cows-milk-and-milk-alternatives.html` (2026)** & **CDC `iron.html` (2026)** — `edukasi_klinis`; **NASEM (2020)** — `pedoman` |
| Batita `12–23 bln`: ~2 porsi *dairy* polos/hari; susu sapi berlebih menekan rasa lapar padat & menyulitkan serapan zat besi → risiko ADB | 100% cocok | **CDC `cows-milk` (2026)**; **IDAI (2013, 2016)** — `edukasi_klinis`; **AAP (2010)** — `pedoman` |
| Batas harian batita `≥ 12 bln`: **IDAI `500–600 mL/hari`** (`2–3×/hari`), **ESPGHAN `< 500 mL/hari`**, **RWJF-HER 2017 maks `~473 mL`**, **RWJF-HER/AAP 2019 `~473–710 mL/hari`** | 100% cocok | **IDAI (2015)** — `edukasi_klinis`; **NASEM Appendix B (`NBK561318`, 2020)** — `pedoman` |
| **WHO (2023) TIDAK menetapkan batas mL/hari baku** (*research gap*, hal. 49; melarang susu berpemanis); angka `200–500 mL` (`200–400`/`300–500 mL`) berasal dari **WHO (2005)** khusus non-ASI `6–24 bln` | 100% cocok | **WHO Complementary Feeding Guideline (2023, `NBK596427`)** — `pedoman`; **NASEM (2020)** |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-3`)
1. **DILARANG mengklaim "WHO 2023 membatasi susu maksimal 200–500 mL/hari":** Wajib klarifikasi jujur bahwa **WHO (2023) tidak menetapkan batas mL/hari baku** (dan melarang susu berpemanis), sementara angka `200–500 mL` berasal dari panduan lama **WHO (2005)** khusus anak **non-ASI usia 6–24 bulan**.
2. **DILARANG menyamakan semua gumoh atau bayi rewel tunggal dengan GERD**, dan **DILARANG mempromosikan pemberian obat asam lambung (PPI/H2RA) tanpa langkah non-farmakologi dan evaluasi Sp.A**.
3. **DILARANG menyalahkan atribusi halaman CDC:** Fakta larangan susu sapi `< 12 bulan` & penghambatan serapan besi berasal dari CDC `cows-milk-and-milk-alternatives.html` (2026), sementara formula `12 mg/L` & skrining `12 bulan` dari CDC `iron.html` (2026).
4. **DILARANG menyamaratakan aturan usia `< 12 bulan` dan `≥ 12 bulan`** — di bawah 12 bulan susu sapi utuh/UHT dilarang sebagai minuman utama.
5. **DILARANG menyebut merek komersial** (merek susu UHT/formula/obat refluks) dan **DILARANG menampilkan wajah manusia, gambar bayi muntah realistis, maskot, emoji, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-3.jpg`)
- **Stage:** Navy `#0F1A30` dengan split radial glow Teal `#12977A` (kanan) & Coral `#FF5757` (kiri) + dot-grid halus.
- **Komposisi:**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `"MODUL 2 · LESSON 2.3"` + `logo-mark.svg` kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 80px`, putih): **"Gumoh Normal vs GERD"** / **"& Batas Aman Susu"** (chip Star Yellow `"500–600 mL · IDAI"`).
  - Kanan: Hero flat-vector **bejana ukur lambung batita** (menunjukkan cairan susu berlebih vs porsi padat seimbang) + badge kecil `"NASPGHAN/ESPGHAN 2018 · CDC 2026"`.
  - **Aturan Keras:** Nol wajah manusia, nol merek botol susu, nol maskot/emoji, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-03-gerd-refluks-overfeeding-susu.mdx`

| Lokasi di `02-03-gerd-refluks-overfeeding-susu.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Bagian 1: Gumoh Fisiologis (GER) vs Penyakit Refluks (GERD)` | `<Timestamp t="0:43" label="Bedakan happy spitter vs gejala GERD di video" />` | `s03` — Komparasi GER vs GERD & catatan iritabilitas |
| Di bawah heading `### Prioritas Penanganan: Non-Farmakologi Dulu...` | `<Timestamp t="1:19" label="Lihat alur 3 langkah NASPGHAN & ESPGHAN 2018" />` | `s04` — Tangga non-farmakologi sebelum obat asam |
| Di bawah heading `## Bagian 2: Begah, Kembung & Overfeeding Susu pada Batita` | `<Timestamp t="1:44" label="Lihat simulasi bejana lambung penuh cairan susu" />` | `s05` — 3 dampak berantai *overfeeding* susu |
| Di bawah heading `### Aturan Keras Usia < 12 Bulan vs ≥ 12 Bulan` | `<Timestamp t="2:16" label="Mengapa susu sapi utuh dilarang di bawah 12 bulan" />` | `s06` — Gerbang `< 12 bulan` CDC 2026 |
| Tepat di atas `<Calculator mode="milk-limit" />` | `<Timestamp t="2:44" label="Peta batas mL/hari (IDAI, ESPGHAN, AAP) & klarifikasi WHO" />` | `s07` — Penggaris batas mL & klarifikasi WHO 2023 vs 2005 |
| Di dalam / tepat sebelum `<Callout type="doctor">` | `<Timestamp t="3:53" label="Ringkasan tanda bahaya muntah & refluks (Red Flags)" />` | `s09` — Layar Alert Crimson Tabel 2 |
