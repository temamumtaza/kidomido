# Production Brief — Lesson 2.7: Akar Medis Samar di Luar Pencernaan — ISK/Fimosis & Laringomalasia (`videos/l-2-7/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.7 — Akar Medis Samar di Luar Pencernaan: ISK/Fimosis & Laringomalasia** sebagai penutup **Modul 2** Kursus Anti-GTM KidoMido (jembatan menuju **Modul 3 — Lesson 3.1: Empat Pilar MPASI WHO & IDAI**).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-7` · `videos/l-2-7/` (Output: `public/videos/l-2-7.mp4`, `l-2-7.jpg`, `l-2-7.vtt`) |
| **Judul & Subjudul** | **Akar Medis Samar di Luar Pencernaan: ISK/Fimosis & Laringomalasia** — *Tiga penyebab medis di luar lambung yang gejalanya kerap menyamar sebagai GTM biasa* |
| **Sumber MDX & Evidence** | `content/modul-02/02-07-akar-medis-samar-isk-laringomalasia.mdx` · `research/modul-02-evidence.md` (`M2-C07`, `M2-C08`, rujukan silang BBD/konstipasi Lesson 2.6) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:24** (`264 detik` termasuk jeda transisi morfik ~0,6–0,9s/scene; kisaran bicara efektif `4:15–4:24`, tepat dalam target `4:15–4:30` & frontmatter `4:15`) |
| **Jumlah Kata VO & Ritme** | **561 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01` s.d. `s10`, 4 Act) |
| **Arc Emosi** | Kepekaan detektif terhadap sinyal di luar pencernaan (demam tanpa batuk-pilek & napas berbunyi halus) → Terbuka wawasan (ISK bayi `1 bln–1 thn` tanpa nyeri pipis khas) → Sangat menenangkan & anti-panik (fimosis bayi itu fisiologis! Jangan tarik paksa! Lini pertama salep steroid `> 80%`) → Rasional & proporsional membaca laringomalasia + *silent aspiration* (`35,9%` subkelompok tersier `142/395`) → Tegas & jelas (IGD vs Sp.A) → Lega & bangga menuntaskan seluruh Modul 2 (5 Non-Medis + 2 Medis) → Antusias melangkah ke Modul 3 (Lesson 3.1) |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy (Panggung Gelap & Teks Utama):** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal (Solusi, Fisiologis/Aman, CTA Tunggal):** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral (Sorotan Masalah Dosis Terkontrol):** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow (Sorotan Data, *Stridor*, Corong `35,9%`):** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate (Data Ilmiah, Sitasi, Sekunder):** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s09` Kapan Harus ke IGD / Dokter):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD` (garis halus)

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka Statistik:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `font-variant-numeric: tabular-nums` pada seluruh persentase & angka klinis (`60–80%`, `1 bln–1 thn`, `~50%`, `~89%`, `> 80%`, `35,9%`, `142 / 395`, `90,1%`, `42,3%`, `98,3%`, `15–30 detik`).
- **Body / Label Instrumen / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`). Sitasi mikro (`source_on_screen`) berukuran `23px–26px` dengan rasio kontras ≥ 4.5:1 (WCAG AA).
- **ATURAN VISUAL KERAS (TIDAK BOLEH DILANGGAR):**
  1. **TANPA maskot**, **TANPA wajah atau karakter manusia**, **TANPA emoji** di teks maupun ikon.
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu — gunakan kartu membulat `18–28px`, chip ikon lingkaran tint-100 (`64×64px`), atau *slab pill* miring (`-2deg` s.d. `-3deg`).
  3. **NOL anatomi genital realistis maupun laring/paru menyeramkan!** Untuk **fimosis** (`s04`–`s05`), gunakan **100% grafik kurva maturasi usia (`~50% → ~89%`), tangga keputusan klinis, dan ikon tangan berpalang larangan tarik paksa** — nol gambar organ genital! Untuk **laringomalasia** (`s06`–`s07`), gunakan **gelombang audio *stridor*, 3 roda gigi sinkron `Hisap–Telan–Napas`, serta corong populasi `395 → 142 (35,9%)` + 3 grafik batang data**.

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (`s01`, `s10`)
  - `public/brand/illo-journal.svg` (catatan observasi & Buku KIA di `s08`)
  - `public/brand/illo-puzzle.svg` & `public/brand/illo-sprout.svg` (rekap tuntas Modul 2 & jembatan Modul 3 Empat Pilar MPASI di `s10`)
- **Instrumen & Objek Flat-Vector SVG Custom (100% Geometris, `stroke-linecap: round`):**
  1. `svg-radar-outside-gut`: Radar detektif 3 sektor menyala halus (`Saluran Kemih · ISK`, `Maturasi Alami · Fimosis`, `Jalan Napas · Laringomalasia`) mengelilingi ikon termometer & gelombang napas halus (`s01`).
  2. `svg-medical-shield`: Perisai medis datar + 3 pill larangan/batas aman Coral-100 (`Jangan Tarik Paksa Kulup`, `Jangan Tunda Demam Tanpa Sebab`, `Jangan Antibiotik Tanpa Resep`) (`s02`).
  3. `svg-uti-age-split`: Dua kartu kontras ISK — Kiri Coral (`Bayi 1 Bln–1 Thn · Gejala Samar Tanpa Nyeri Pipis`) vs Kanan Slate (`Anak Lebih Besar · Gejala Lokal Jelas`) + pita bawah Teal (`E. coli 60–80% · Urinalisis & Kultur Urine Steril · Cek Anatomi & Konstipasi/BBD ↔ Lesson 2.6`) (`s03`).
  4. `svg-phimosis-maturation-curve`: Grafik kurva naik bertahap warna Teal menunjukkan retraksi alami kulup berdasarkan usia (`1 thn: ~50%` → `3 thn: ~89%`; sub-catatan `6–7 thn: 8% · 16–18 thn: 1%`) + kartu peringatan larangan tegas Coral `"JANGAN Ditarik Paksa → Robekan · Skar · Parafimosis"` — **100% diagram data, nol anatomi** (`s04`).
  5. `svg-iaui-phimosis-ladder`: Tangga keputusan klinis IAUI 2022 — Langkah 1 Teal (`Salep Kortikosteroid Resep · > 80% Berhasil`, bukan langsung operasi) → Langkah 2 Yellow/Navy (`Sirkumsisi Kuat: ISK Berulang / Kelainan Saluran Kemih / Gagal Salep / Skar`) + strip Navy kontraindikasi (`Infeksi Lokal Akut · Hipospadia · Buried Penis`) (`s05`).
  6. `svg-stridor-gears`: Gelombang suara *stridor* (kurva sinus lembut Star Yellow) di atas 3 roda gigi geometris bertaut (`HISAP` · `TELAN` · `NAPAS`) yang melambat pada kasus berat + kartu hijau lega `"Mayoritas Kasus Ringan → Cukup Observasi Berkala"` (`s06`).
  7. `svg-irace-funnel-bars`: Diagram dua panel adaptasi crisp `<Diagram>` MDX `02-07` — Kiri corong populasi (`395 Pasien Laringomalasia` → sorotan `142 Pasien = 35,9%` rujukan tersier bergejala berulang + stempel tegas `"BUKAN Semua Laringomalasia Ringan!"`); Kanan kartu Navy 3 batang progres (`90,1% Disfungsi Menelan`, `42,3% Aspirasi`, `98,3% Silent Aspiration Tanpa Batuk`) + 3 chip faktor risiko (`Prematur`, `Kejang`, `Celah Laring`) (`s07`).
  8. `svg-modul2-complete-bridge`: Lencana tuntas Modul 2 (`5 Non-Medis 2.1–2.5` + `2 Medis 2.6–2.7` = `7 Lesson Tuntas`) berpanah menuju kartu preview **Modul 3 · Lesson 3.1: Empat Pilar MPASI WHO & IDAI** (`Timely · Adequate · Safe · Properly Fed`) (`s10`).
- **Ikon UI (Lucide 2px dalam chip tint-100):** `Radar`, `ShieldCheck`, `Thermometer`, `TrendingUp`, `Ban`, `FileCheck2`, `Wind`, `BarChart3`, `Video`, `Siren`, `Stethoscope`, `CheckCircle2`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris (Voice Talent / TTS)

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **ISK** | *i-es-ka* | Dieja tegas setelah "Infeksi Saluran Kemih" |
| **Escherichia coli** | *e-sye-ri-ki-a ko-li* | Mengalir halus, tidak patah |
| **Urinalisis** | *u-ri-na-li-sis* | Jelas, santai |
| **IDAI / IAUI** | *i-de-a-i* / *i-a-u-i* | Singkatan baku nasional |
| **Fimosis / Parafimosis** | *fi-mo-sis* / *pa-ra-fi-mo-sis* | Artikulasi jernih membedakan keduanya |
| **Fisiologis** | *fi-si-o-lo-gis* | Nada sangat menenangkan ("fisiologis alias normal") |
| **Kortikosteroid** | *kor-ti-ko-ste-ro-id* | Pelan dan rapi |
| **Sirkumsisi** | *sir-kum-si-si* | Tenang, objektif |
| **Hipospadia** | *hi-pos-pa-di-a* | Jelas |
| **Buried penis** | *be-rid pe-nis* | Ringan, klinis |
| **Laringomalasia** | *la-ri-ngo-ma-la-si-a* | Teratur tiap suku kata |
| **Stridor** | *stri-dor* | Tegas lembut, diikuti "bunyi napas bernada tinggi" |
| **StatPearls** | *stat-perls* | Ringan |
| **Irace** | *i-ra-se* (konsisten) | Halus |
| **Silent aspiration** | *sai-lent as-pi-rei-syen* | Sedikit penekanan, langsung diikuti "tanpa batuk" |
| **THT / IGD / WHO / MPASI** | *te-ha-te* / *i-ge-de* / *we-ha-o* / *em-pe-a-si* | Baku Indonesia |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Sangat tenang, hangat, detektif yang membawa kelegaan — terutama pada dua momen yang paling rawan memicu kepanikan orang tua: **fimosis bayi** (`s04`–`s05`, tegaskan penuh ketenangan "Tenang dulu, Bunda dan Ayah — ini fisiologis alias normal!") dan **angka `90,1% / 98,3%` laringomalasia** (`s07`, tekankan penuh empati bahwa angka itu khusus `35,9%` subkelompok rujukan tersier bergejala berulang).
- **Sapaan Wajib:** **"Bunda dan Ayah"** di audio (`vo-script.txt`) dan **"Bunda/Ayah"** / **"Bunda dan Ayah"** di teks visual; menyebut anak sebagai **"si kecil"**. *(Dilarang keras memakai bentuk "Bun/Ayah", "Bun & Ayah", "Bun dan Ayah", atau "Bun, Ayah".)*
- **Tempo & Intonasi:** Rata-rata **`~130 WPM`** (`~2,18 kata/detik`), melambat tipis pada `s07` (corong populasi `395 → 142 = 35,9%` sebelum `90,1% / 42,3% / 98,3%`) dan `s09` (pemisahan tegas IGD vs Dokter Spesialis Anak).

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)
Pastikan Homebrew PATH aktif sebelum menjalankan perintah di root repo `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm`:

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-7/vo-script.txt \
  --out videos/l-2-7/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, sangat menenangkan, dan berwibawa seperti dokter anak ramah berbicara kepada Bunda dan Ayah. Ritme sedang sekitar 130 kata per menit, melambat tipis saat menyebut angka statistik laringomalasia agar proporsional dan anti-panik. Artikulasi jernih pada istilah medis (ISK, Escherichia coli, urinalisis, IAUI, fimosis, fisiologis, parafimosis, kortikosteroid, sirkumsisi, hipospadia, buried penis, laringomalasia, stridor, StatPearls, Irace dibaca i-ra-se, silent aspiration dibaca sai-lent as-pi-rei-syen, THT, MPASI). Jeda halus antar paragraf; nada optimis hangat di penutup Modul 2 menuju Modul 3."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav` / `.mp3`):** *Warm Acoustic Marimba, Felt Piano & Soft Ambient Strings* (`90 BPM`, `G Major`) — memberi rasa luas, melegakan, dan rasa pencapaian saat menutup seluruh Modul 2.
- **Ducking & Dinamika:**
  - `s01` (`0:00–0:03`): Intro `-11 dB` → *duck* ke **`-17` s.d. `-18 dB`** (`data-volume="0.18"`) selama VO.
  - `s05→s06` (`2:13`): *Swell* hangat `+2,5 dB` menandai peralihan Bagian Urologi (ISK/Fimosis) ke Bagian Jalan Napas (Laringomalasia).
  - `s09` (Alert Crimson IGD vs Sp.A): Turun ke *warm steady low piano pad* `-19 dB` (`data-volume="0.14"`) — tegas tanpa horor.
  - `s10` (Penutup Modul 2 → Modul 3): Instrumen penuh kembali hangat bersemangat di `-15 dB`, lalu *swell* `-10 dB` dan *fade out* bersih pada `1,5` detik terakhir.
- **Palet SFX Mikro Halus (`-20` s.d. `-24 dB`):** `sfx-radar-ping-soft` (`s01`), `sfx-wood-tick`, `sfx-glass-ping`, `sfx-curve-rise-chime` (kurva alami `50% → 89%` di `s04`), `sfx-gentle-breath-wave` (gelombang *stridor* sangat lembut di `s06`), `sfx-crimson-pulse` (`s09`), `sfx-warm-chime` (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** Teks narasi di bawah ini 100% identik kata-per-kata dengan `videos/l-2-7/vo-script.txt` (**561 kata**, `~4:24`; anotasi `[...]` dan bold `**...**` hanya untuk arahan sutradara & *kinetic word-sync*).

### [s01 · 0:00–0:26] Pembuka — Saat Masalahnya di Luar Pencernaan
[hangat, mengajak menyimak dua potret nyata dengan tenang]
Bunda dan Ayah, bayangkan bayi delapan bulan menolak makan dua minggu, rewel, dan **demam naik turun** tanpa batuk pilek. [jeda 0.35s] Ada pula bayi enam bulan hanya mau dua teguk lalu terengah dengan **napas berbunyi halus** tanpa batuk. [jeda 0.4s] Di **Lesson 2.7** sebagai penutup **Modul 2**, kita bedah tiga kondisi samar di luar pencernaan: **ISK**, **fimosis**, dan **laringomalasia**.

### [s02 · 0:26–0:46] Catatan Medis Penting
[tenang, jernih, penuh tanggung jawab]
**Catatan medis penting** dulu. Materi ini **edukatif** agar Bunda dan Ayah peka pada petunjuk samar, **bukan pengganti** Dokter Spesialis Anak, urologi, maupun THT. [jeda 0.35s] [tegas lembut] Jangan **menarik paksa kulup** bayi, jangan menunda evaluasi **demam tanpa sebab jelas**, dan jangan memberi **antibiotik** tanpa resep dokter.

### [s03 · 0:46–1:21] Bagian 1: ISK Samar pada Bayi 1 Bulan–1 Tahun (IDAI 2015 & IAUI 2022)
[informatif, teliti, jernih]
Pertama, **Infeksi Saluran Kemih** atau **ISK**, dengan bakteri tersering **Escherichia coli** **60 sampai 80 persen** menurut **IDAI 2015**. [jeda 0.35s] Berbeda dari anak lebih besar yang mengeluh nyeri pipis, pada bayi **1 bulan sampai 1 tahun** gejalanya **samar**: demam tanpa batuk pilek, nafsu makan turun, cengeng, muntah, diare, kuning, hingga **gagal tumbuh**. [jeda 0.4s] Menurut **IAUI 2022**, diagnosis wajib lewat **urinalisis dan kultur urine steril**, bukan asal kantong tempel, sambil mengevaluasi anatomi saluran kemih dan **konstipasi** seperti di **Lesson 2.6**.

### [s04 · 1:21–1:50] Bagian 2A: Fimosis Primer Itu Fisiologis — Larangan Keras Tarik Paksa! (IAUI 2022)
[sangat menenangkan, meredakan kecemasan orang tua]
Kedua, **fimosis** pada bayi laki-laki. **Tenang dulu**, Bunda dan Ayah. Menurut Panduan **IAUI 2022**, fimosis primer tanpa bekas luka pada bayi bersifat **fisiologis alias normal**: retraksi alami baru terjadi sekitar **50 persen** di usia **1 tahun** dan naik menjadi **89 persen** di usia **3 tahun**. [jeda 0.4s] [penekanan tegas namun lembut] **Jangan pernah menarik paksa kulup** tanpa keluhan, karena berisiko merobek jaringan, memicu bekas luka, hingga kegawatan **parafimosis**.

### [s05 · 1:50–2:14] Bagian 2B: Salep Steroid Lini Pertama (`> 80%`) & Kapan Sirkumsisi? (IAUI 2022)
[terstruktur, objektif, menenangkan]
Bila fimosis primer berkeluhan, lini pertama menurut **IAUI 2022** **bukan langsung operasi**, melainkan **salep kortikosteroid** resep dokter dengan keberhasilan **lebih dari 80 persen**. [jeda 0.35s] **Sirkumsisi direkomendasikan kuat** jika disertai **ISK berulang** atau kelainan saluran kemih, gagal salep, atau bekas luka, kecuali ada kontraindikasi seperti **infeksi lokal akut**, **hipospadia**, atau **buried penis**.

### [s06 · 2:14–2:42] Bagian 3A: Laringomalasia & Koordinasi Hisap–Telan–Napas (StatPearls 2024)
[hangat, menjelaskan mekanisme jalan napas secara tenang]
Ketiga, **laringomalasia** di jalan napas atas, penyebab tersering **stridor** atau bunyi napas bernada tinggi pada bayi akibat jaringan di atas pita suara masih lunak. [jeda 0.35s] [melegakan] Menurut **StatPearls 2024**, **mayoritas kasus ringan terisolasi cukup observasi berkala**. [jeda 0.35s] Namun pada kasus berat, kerja napas naik tajam, kalori terkuras, dan koordinasi **hisap, telan, serta napas** terganggu sehingga bayi cepat lelah lalu memilih bernapas dibanding makan.

### [s07 · 2:42–3:17] Bagian 3B: Kalibrasi Proporsional Studi Irace 2019 (`35,9%` Subkelompok Tersier)
[ritme sedikit melambat, sangat jernih dan anti-panik]
Mari baca studi **Irace 2019** secara **proporsional** agar tidak panik. Di rumah sakit rujukan tersier, dari **395 pasien** laringomalasia, hanya **35,9 persen** atau **142 pasien** yang punya keluhan napas dan makan berulang hingga dirujuk uji menelan. [jeda 0.4s] **Khusus di subkelompok itulah** ditemukan **90,1 persen** disfungsi menelan, **42,3 persen** aspirasi, dan **98,3 persen** di antaranya **silent aspiration** tanpa batuk, dengan risiko lebih tinggi bila **prematur**, **kejang**, atau **celah laring**. [jeda 0.4s] [penekanan menenangkan] Ingat, itu **bukan angka semua bayi laringomalasia ringan**.

### [s08 · 3:17–3:34] Observasi Tenang di Rumah & Bekal Kontrol
[praktis, suportif, membumi]
Di rumah, catat **demam tanpa batuk pilek** dan popok basah, bersihkan genital lembut dari luar **tanpa menarik kulup**, rekam **video 15 sampai 30 detik** stridor atau saat bayi cepat lelah makan, dan bawa **Buku KIA**.

### [s09 · 3:34–4:04] Kapan Harus ke IGD / Dokter Spesialis Anak? (Alert Crimson)
[waspada tegas namun anti-panik, bedakan jelas IGD vs jadwal Sp.A]
**Segera ke IGD** jika kulup terjepit tak bisa kembali alias **parafimosis**, atau tampak **tarikan cekungan dada dan leher**, napas cepat berat, serta **bibir kebiruan**. [jeda 0.4s] Ke **Dokter Spesialis Anak** bila bayi di bawah 1 tahun demam tanpa sebab jelas disertai GTM, cengeng hebat, muntah, diare, atau berat badan turun; kulup menggelembung, bengkak merah, atau **ISK berulang**; maupun stridor disertai **cepat lelah makan** dan **napas basah**.

### [s10 · 4:04–4:24] Modul 2 Tuntas → Jembatan ke Modul 3 (Lesson 3.1)
[hangat, bangga, menyemangati melangkah ke Modul 3]
**Selamat, Bunda dan Ayah!** **Modul 2 telah tuntas**: lima akar non-medis ditambah dua skrining medis anti-panik. [jeda 0.35s] Kini kita siap membangun fondasi pencegahannya di **Modul 3, Lesson 3.1: Empat Pilar MPASI WHO dan IDAI**. Yuk lengkapi ceklis observasi dan kuis penutup di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### `s01` — Pembuka: Saat Masalahnya di Luar Pencernaan
- **Timing & Durasi + Act/Beat:** `0:00–0:26` (`26s`) · Act 1: Memperluas Radar Detektif · Beat: Dua skenario samar di luar lambung → 3 topik penutup Modul 2 (`ISK`, `Fimosis`, `Laringomalasia`).
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 lingkaran radar halus Teal `#12977A` (`opacity: 0.14`) & Star Yellow `#FCBF10` (`opacity: 0.12`) + Lapis 3 dot-grid `opacity: 0.06`.
- **Komposisi Layar (`1920×1080`, safe area `120px/88px`):** Teks hantu `"02.7 · SAMAR"` (`Fredoka 700 250px`, `opacity: 0.06`). Logo mark KidoMido (`44×44px`) di pojok kanan-atas. Tengah: `svg-radar-outside-gut` — dua kartu skenario melayang di atas, lalu 3 chip sektor (`ISK`, `Fimosis`, `Laringomalasia`) terkunci di bawah *slab pill* miring `-2deg` Teal `"LESSON 2.7 · PENUTUP MODUL 2"`.
- **Visual Hero:** Objek flat-vector termometer naik-turun (`Demam Tanpa Batuk/Pilek`) + gelombang suara lembut (`Napas Berbunyi Halus`) + radar menyapu 3 titik sektor. **Nol wajah manusia/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"...bayi delapan bulan... demam naik turun tanpa batuk pilek."* → Kartu skenario 1 (chip Coral `Thermometer`) muncul kiri.
  - `0:09` Saat VO: *"...bayi enam bulan... napas berbunyi halus tanpa batuk."* → Kartu skenario 2 (chip Yellow `Wind`) muncul kanan.
  - `0:17` Saat VO: *"Di Lesson 2.7 sebagai penutup Modul 2... ISK, fimosis, dan laringomalasia."* → Garis radar memindai dan menyalakan 3 pill besar putih di bagian bawah.
- **Sitasi Mikro di Layar (`source_on_screen`):** `—` (Pembuka Lesson 2.7 · Penutup Modul 2).
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.0 → 1.03`. **Transisi keluar (`0:25.2`):** Lingkaran radar luar meluas cepat (*radial radar iris wipe*) menjadi panggung terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM `-11 dB` → *duck* `-17 dB`; `sfx-radar-ping-soft` saat 3 sektor terkunci; `sfx-soft-whoosh` keluar.

### `s02` — Catatan Medis Penting
- **Timing & Durasi + Act/Beat:** `0:26–0:46` (`20s`) · Act 1 · Beat: Disclaimer edukatif + 3 larangan/batas aman keras (jangan tarik paksa kulup, jangan tunda demam tanpa sebab, jangan antibiotik mandiri).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` + Lapis 3 halo Teal-100 `#D5F1E8`.
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `#1A2744`, `opacity: 0.05`). Kartu putih tunggal (`1480px`, `rx: 28px`, **TANPA left-border stripe**) berisi chip `ShieldCheck` Teal + 3 pill batas aman Coral-100 di baris bawah (`Jangan Tarik Paksa Kulup`, `Jangan Tunda Demam Tanpa Sebab`, `Jangan Antibiotik Tanpa Resep`).
- **Visual Hero:** `svg-medical-shield` — perisai medis datar + 3 chip ikon `Ban` Coral rapi Lucide 2px.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:26` Saat VO: *"Catatan medis penting dulu."* → *Slab pill* Navy miring `-2deg` `"CATATAN MEDIS PENTING"` + chip `"Sp.A · Urologi · THT-KL"`.
  - `0:35` Saat VO: *"Jangan menarik paksa kulup bayi, jangan menunda evaluasi demam tanpa sebab jelas, dan jangan memberi antibiotik..."* → Ketiga pill Coral-100 masuk beruntun (`stagger 0.4s`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `Catatan Edukasi Klinis · Pemeriksaan langsung oleh Sp.A, Urologi, atau THT-KL` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus `y: 0 → -12px`. **Transisi keluar (`0:45.2`):** Kartu terbelah vertikal membuka dua kolom perbandingan gelap (*split curtain morph*) **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM `-18 dB`; `sfx-glass-ping` perisai; `sfx-soft-whoosh` keluar.

### `s03` — Bagian 1: ISK Samar pada Bayi 1 Bulan–1 Tahun (IDAI 2015 & IAUI 2022)
- **Timing & Durasi + Act/Beat:** `0:46–1:21` (`35s`) · Act 2: Saluran Kemih & Fimosis · Beat: *E. coli* `60–80%`, beda gejala bayi `1 bln–1 thn` (samar) vs anak lebih besar, & konfirmasi urinalisis/kultur urine steril + cek anatomi & konstipasi/BBD (rujuk balik Lesson 2.6).
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 split aura kiri Coral `#FF5757` (`opacity: 0.16`) & kanan Slate `#5B6B8F` (`opacity: 0.18`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"ISK BAYI"` (`Fredoka 700 260px`, `opacity: 0.06`). Atas: badge pill `E. coli · 60–80% Kasus ISK Anak (IDAI 2015)`. Tengah 2 kolom (`790px` per kolom, `rx: 22px`, zero left-border stripe): Kiri (`Bayi 1 Bln–1 Thn · Gejala Samar`), Kanan (`Anak Lebih Besar · Gejala Lokal Jelas`). Bawah penuh: pita Teal-100/Putih `"Konfirmasi: Urinalisis & Kultur Urine Steril (Bukan Kantong Tempel) · Cek Anatomi & Konstipasi/BBD ↔ Lesson 2.6"`.
- **Visual Hero:** `svg-uti-age-split` — di Kartu Kiri 6 pill gejala samar (`Demam Tanpa Batuk/Pilek`, `Nafsu Makan Turun / GTM`, `Cengeng`, `Muntah & Diare`, `Tampak Kuning`, `BB Turun / Gagal Tumbuh`) + label `"Tanpa Nyeri Pipis Khas"`; di Kartu Kanan chip redup `"Nyeri Pipis · Sering BAK · Nyeri Pinggang"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:48` Saat VO: *"...Escherichia coli 60 sampai 80 persen menurut IDAI 2015."* → Badge atas `60–80%` *pop* (`tabular-nums`).
  - `0:55` Saat VO: *"...pada bayi 1 bulan sampai 1 tahun gejalanya samar..."* → Kartu Kiri menyala terang, 6 pill gejala muncul berurutan tepat saat disebut VO.
  - `1:09` Saat VO: *"Menurut IAUI 2022, diagnosis wajib lewat urinalisis dan kultur urine steril, bukan asal kantong tempel... konstipasi seperti di Lesson 2.6."* → Pita bawah menyala Teal dengan tabung steril tercentang vs kantong tempel dicoret halus + badge `"↔ Lesson 2.6"`.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: IDAI — Pardede (2015) · Panduan Urologi Pediatrik IAUI Edisi 4 (2022, Bab 7)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke pita bawah. **Transisi keluar (`1:20.0`):** Chip `"Cek Anatomi"` membesar menjadi halo terang Teal (*circle bloom wipe*) membuka **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` pada pill gejala; `sfx-glass-ping` pada pita kultur steril.

### `s04` — Bagian 2A: Fimosis Primer Itu Fisiologis — Larangan Keras Tarik Paksa! (IAUI 2022)
- **Timing & Durasi + Act/Beat:** `1:21–1:50` (`29s`) · Act 2 · Beat: Meredakan kepanikan orang tua lewat kurva retraksi alami (`~50% → ~89%`) & larangan keras menarik paksa kulup (risiko robekan, skar & parafimosis).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo lembut Teal-100 `#D5F1E8` (`opacity: 0.6`, kiri) + Lapis 3 garis grafik bersih `#E7E5DD`.
- **Komposisi Layar:** Teks hantu `"FISIOLOGIS"` (`Fredoka 700 220px`, `#1A2744`, `opacity: 0.05`). Kiri (`56%`): grafik kurva maturasi alami `svg-phimosis-maturation-curve` (**100% data geometris, nol gambar organ genital!**). Kanan (`40%`): kartu peringatan rapi putih-coral (zero left-border stripe) dengan chip `Ban` Coral.
- **Visual Hero:**
  - Kiri: *Slab pill* miring `-2deg` Teal `"FIMOSIS PRIMER = FISIOLOGIS (NORMAL)"` di atas grafik kurva mulus Teal naik: titik **`Usia 1 Thn ≈ 50%`** → titik **`Usia 3 Thn ≈ 89%`** dapat ditarik alami (catatan mikro: `6–7 thn: 8% · 16–18 thn: 1%`).
  - Kanan: Kartu `"JANGAN DITARIK PAKSA!"` + 3 anak panah risiko bertingkat: `Robekan Jaringan` → `Bekas Luka (Fimosis Sekunder)` → `Kegawatan Parafimosis`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:23` Saat VO: *"Tenang dulu, Bunda dan Ayah. Menurut Panduan IAUI 2022, fimosis primer... bersifat fisiologis alias normal..."* → *Slab pill* Teal jatuh menenangkan.
  - `1:31` Saat VO: *"...sekitar 50 persen di usia 1 tahun dan naik menjadi 89 persen di usia 3 tahun."* → Garis kurva SVG menggambar naik (`strokeDashoffset → 0`), angka `50%` lalu `89%` (`tabular-nums`) menyala.
  - `1:39` Saat VO: *"Jangan pernah menarik paksa kulup tanpa keluhan... bekas luka, hingga kegawatan parafimosis."* → Kartu kanan masuk mantap dengan 3 risiko berurutan.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Panduan Tatalaksana Urologi Pediatrik IAUI Edisi 4 (2022, Bab 16)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut mengikuti kurva naik lalu ke kartu kanan. **Transisi keluar (`1:49.0`):** Garis kurva datar memanjang menjadi anak tangga horizontal (*staircase wipe*) masuk ke panggung **Slate `#45557A`** untuk `s05`.
- **Cue Musik & SFX:** BGM `-17 dB` hangat; `sfx-curve-rise-chime` saat kurva `50% → 89%` naik; `sfx-wood-tick` pada kartu peringatan.

### `s05` — Bagian 2B: Salep Steroid Lini Pertama (`> 80%`) & Kapan Sirkumsisi? (IAUI 2022)
- **Timing & Durasi + Act/Beat:** `1:50–2:14` (`24s`) · Act 2 · Beat: Urutan terapi resmi IAUI 2022 (lini pertama salep kortikosteroid `> 80%` → indikasi kuat sirkumsisi → kontraindikasi).
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 grid klinis putih tipis (`opacity: 0.07`) + Lapis 3 aura Teal di kiri.
- **Komposisi Layar:** Teks hantu `"IAUI 2022"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Dua kartu langkah utama berdampingan di atas (`780px`, `rx: 22px`, putih `#FFFFFF`, zero left-border stripe) + 1 strip kontraindikasi Navy di bawah penuh.
- **Visual Hero:** `svg-iaui-phimosis-ladder`:
  - **Kartu Kiri (Chip Teal `LINI PERTAMA · BILA BERKELUHAN`):** `"Salep Kortikosteroid Resep Dokter"` + angka besar Teal **`> 80% Berhasil`** (`LE 1b · Kuat`, `4–8 minggu`). Tag kecil: `"Bukan Langsung Operasi"`.
  - **Kartu Kanan (Chip Star Yellow `INDIKASI KUAT SIRKUMSISI`):** 4 pill rapi: `Komplikasi ISK Berulang`, `Kelainan Saluran Kemih`, `Gagal Salep Steroid`, `Bekas Luka (Fimosis Sekunder)` (`LE 2b · Kuat`).
  - **Strip Bawah (Navy `#1A2744`, ikon `ShieldAlert` kuning):** `"Kontraindikasi Sirkumsisi: Infeksi Lokal Akut · Hipospadia · Buried Penis"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:51` Saat VO: *"...lini pertama menurut IAUI 2022 bukan langsung operasi, melainkan salep kortikosteroid... lebih dari 80 persen."* → Kartu Kiri menyala, bar `> 80%` terisi Teal penuh.
  - `2:00` Saat VO: *"Sirkumsisi direkomendasikan kuat jika disertai ISK berulang atau kelainan saluran kemih..."* → Panah mengalir ke Kartu Kanan; 4 pill indikasi muncul beruntun.
  - `2:08` Saat VO: *"...kecuali ada kontraindikasi seperti infeksi lokal akut, hipospadia, atau buried penis."* → Strip Navy bawah meluncur masuk rapi.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Panduan Tatalaksana Urologi Pediatrik IAUI Edisi 4 (2022, Bab 16)` (`Poppins 500 24px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`2:13.0`):** Gelombang bunyi lembut menyapu dari tepi kanan (*soundwave curtain wipe*) membuka panggung gelap **Navy-900 `#0F1A30`** untuk Bagian 3 (`s06`).
- **Cue Musik & SFX:** BGM *swell* tipis di `2:13` menandai pindah bab Urologi → Jalan Napas; `sfx-wood-tick` pada 4 pill indikasi.

### `s06` — Bagian 3A: Laringomalasia & Koordinasi Hisap–Telan–Napas (StatPearls 2024)
- **Timing & Durasi + Act/Beat:** `2:14–2:42` (`28s`) · Act 3: Jalan Napas & Menelan · Beat: Definisi *stridor* & laringomalasia, penenangan kasus ringan (*watchful waiting*), dan mekanisme kelelahan makan pada kasus berat.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 gelombang konsentris Star Yellow `#FCBF10` (`opacity: 0.14`) & Teal `#12977A` (`opacity: 0.16`) + Lapis 3 dot-grid tipis.
- **Komposisi Layar:** Teks hantu `"STRIDOR"` (`Fredoka 700 260px`, `opacity: 0.06`). Atas: pita gelombang audio *stridor* + *slab pill* miring `-2deg` Yellow `"LARINGOMALASIA · Penyebab Tersering Stridor Bayi"`. Bawah 2 kolom (zero left-border stripe): Kiri kartu hijau lega (`Mayoritas Ringan Terisolasi → Cukup Observasi Berkala`); Kanan diagram 3 roda gigi `svg-stridor-gears` (`HISAP` · `TELAN` · `NAPAS`).
- **Visual Hero:** Gelombang sinus lembut Kuning berdenyut pelan mengikuti irama napas + Kartu Kiri Teal-100 (`Watchful Waiting`) + Kartu Kanan 3 roda gigi geometris di mana roda `NAPAS` membesar menyala Coral pada kasus berat (`Kerja Napas ↑ · Kalori Terkuras`) → pill `"Bayi Memilih Bernapas Dibanding Makan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:15` Saat VO: *"Ketiga, laringomalasia... penyebab tersering stridor..."* → Gelombang *stridor* & *slab pill* kuning masuk.
  - `2:24` Saat VO: *"Menurut StatPearls 2024, mayoritas kasus ringan terisolasi cukup observasi berkala."* → Kartu Kiri Teal menyala terang & menenangkan.
  - `2:30` Saat VO: *"Namun pada kasus berat, kerja napas naik tajam... koordinasi hisap, telan, serta napas terganggu..."* → Roda gigi kanan membesar pada `NAPAS` dan menampilkan pesan prioritas bernapas.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Klinginsmith, Winters & Goldman — StatPearls (2024, NBK544266)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift melayang mengikuti roda gigi. **Transisi keluar (`2:41.0`):** Gelombang *stridor* memanjang dan melengkung ke bawah membentuk tepi corong populasi (*funnel morph*) di atas panggung terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-gentle-breath-wave` sangat halus di `2:16`; `sfx-glass-ping` pada kartu ringan lega.

### `s07` — Bagian 3B: Kalibrasi Proporsional Studi Irace 2019 (`35,9%` Subkelompok Tersier)
- **Timing & Durasi + Act/Beat:** `2:42–3:17` (`35s`) · Act 3 · Beat: Kalibrasi wajib proporsional — `35,9%` (`142 / 395`) subkelompok rujukan tersier bergejala berulang → `90,1%`, `42,3%`, `98,3%` *silent aspiration* (tanpa batuk) + faktor risiko.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Star Yellow `#FFF2C7` (kiri) + Lapis 3 dot-grid Slate halus.
- **Komposisi Layar:** Teks hantu `"35,9% · n=142"` (`Fredoka 700 210px`, `tabular-nums`, `#1A2744`, `opacity: 0.05`). Dua panel adaptasi crisp `<Diagram>` MDX `02-07` (zero left-border stripe):
  - **Panel Kiri (`42%`, Kartu Putih + Chip Kuning):** Corong Populasi `395 Pasien Laringomalasia (RS Rujukan Tersier)` → menyempit ke **`142 Pasien (35,9%)`** (`Keluhan Napas & Makan Berulang → Dirujuk MBS`) + stempel tegas Teal-Navy **`"BUKAN Semua Bayi Laringomalasia Ringan!"`**.
  - **Panel Kanan (`54%`, Kartu Gelap Navy `#1A2744`):** 3 Grafik Batang Horizontal `tabular-nums` + 3 chip faktor risiko bawah (`Prematur`, `Kejang`, `Celah Laring`):
    - Batang 1 (Star Yellow `#FCBF10`): **`90,1%`** — `Disfungsi Menelan (128 / 142)`
    - Batang 2 (Coral `#FF5757`): **`42,3%`** — `Aspirasi Teridentifikasi (60 / 142)`
    - Batang 3 (Alert Crimson `#D93B3B`): **`98,3%`** — `Silent Aspiration dari yg Aspirasi (59 / 60 · TANPA Batuk!)`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:44` Saat VO: *"dari 395 pasien laringomalasia, hanya 35,9 persen atau 142 pasien..."* → Panel Kiri terbuka penuh dulu; corong menyaring `395 → 142 (35,9%)` sebelum batang kanan menyala!
  - `2:55` Saat VO: *"Khusus di subkelompok itulah ditemukan 90,1 persen... 42,3 persen... 98,3 persen... silent aspiration tanpa batuk..."* → Tiga batang grafik di Panel Kanan terisi berurutan (`stagger 0.45s`, `power3.out`), badge `"TANPA Batuk Tampak"` menyala.
  - `3:07` Saat VO: *"...risiko lebih tinggi bila prematur, kejang, atau celah laring."* → 3 chip faktor risiko meluncur di dasar Panel Kanan.
  - `3:12` Saat VO: *"Ingat, itu bukan angka semua bayi laringomalasia ringan."* → Stempel miring `-2deg` Teal `"≠ Semua Laringomalasia Ringan"` di Panel Kiri membesar tegas (`scale 1.0 → 1.06 → 1.0`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Irace et al., JAMA Otolaryngol Head Neck Surg (2019, n=142/395 rujukan tersier) · StatPearls (2024)` (`Poppins 500 23px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan → kembali ke penegasan kiri. **Transisi keluar (`3:16.0`):** Panel Navy kanan terbelah ke tepi (*sideways curtain split*) membuka panggung **Deep Teal `#0E7C64`** untuk `s08`.
- **Cue Musik & SFX:** BGM `-18 dB` jernih; `sfx-wood-tick` 3 kali pada 3 batang; `sfx-glass-ping` pada stempel anti-panik.

### `s08` — Observasi Tenang di Rumah & Bekal Kontrol
- **Timing & Durasi + Act/Beat:** `3:17–3:34` (`17s`) · Act 4: Observasi Aman, Rujukan & Penutup Modul 2 · Beat: 4 langkah praktis di rumah sebelum konsultasi.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint dot-grid putih (`opacity: 0.08`) + Lapis 3 halo `#12977A`.
- **Komposisi Layar:** Teks hantu `"OBSERVASI"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Grid 2×2 kartu putih bersih (`rx: 20px`, zero left-border stripe) dengan chip lingkaran Teal-100 (`Thermometer`, `HeartHandshake`, `Video`, `BookOpen`) + `illo-journal.svg` mini di header.
- **Visual Hero:** 4 kartu langkah konkret:
  1. `"Catat Demam Tanpa Batuk/Pilek & Popok Basah"`
  2. `"Bersihkan Genital Lembut dari Luar · Tanpa Tarik Kulup"`
  3. `"Rekam Video 15–30 Detik Stridor / Cepat Lelah Makan"`
  4. `"Bawa Buku KIA & Grafik Pertumbuhan Saat Kontrol"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:17`–`3:33`: Keempat kartu menyala beruntun searah baca (`1 → 2 → 3 → 4`) tepat mengikuti ritme VO.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Adaptasi Edukasi Klinis IDAI (2015) · IAUI (2022) · StatPearls (2024)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`3:33.0`):** Tirai Alert Crimson `#B82B2B` menyapu naik dari dasar layar (*bottom-up curtain sweep*) ke `s09`.
- **Cue Musik & SFX:** BGM `-17 dB` → *crossfade* ke *low pad* di `3:33`; `sfx-wood-tick` 4 kali.

### `s09` — Kapan Harus ke IGD / Dokter Spesialis Anak? (Alert Crimson)
- **Timing & Durasi + Act/Beat:** `3:34–4:04` (`30s`) · Act 4 · Beat: Pemisahan tegas **SEGERA KE IGD** (Parafimosis & Gawat Napas) vs **Jadwalkan Segera ke Sp.A** (3 klaster: ISK, Fimosis, Stridor).
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette `#8E1F1F` + Lapis 3 dot-grid putih `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"CEK SEGERA"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Dua blok bertumpuk (zero left-border stripe):
  - **Blok Atas (`38%`, Kartu Putih `#FFFFFF` berchip `Siren` Crimson):** **`"SEGERA KE IGD · GAWAT DARURAT"`** dengan 2 pilar besar (`Parafimosis · Kulup Terjepit Tak Bisa Kembali` & `Distres Napas · Tarikan Dada/Leher · Napas Cepat Berat · Bibir Kebiruan`).
  - **Blok Bawah (`52%`, 3 Kartu `#FDECEC` sejajar berchip `Stethoscope` Crimson `"SEGERA KE DOKTER SPESIALIS ANAK"`):** `ISK Bayi < 1 Thn` (`Demam tanpa sebab jelas + GTM, cengeng, muntah/diare, BB turun`), `Keluhan Fimosis` (`Ballooning, bengkak merah, ISK berulang`), `Stridor + Makan` (`Cepat lelah makan, napas basah, BB seret`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:34` Saat VO: *"Segera ke IGD jika kulup terjepit tak bisa kembali alias parafimosis, atau tampak tarikan cekungan dada dan leher..."* → Blok Atas IGD terbuka tegas dengan dua pilar menyala.
  - `3:45`–`4:03`: 3 kartu Sp.A bawah masuk berurutan (`stagger 0.45s`) tepat saat masing-masing kondisi (ISK, fimosis, stridor) disebut VO.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: IDAI (2015) · IAUI (2022) · StatPearls (2024) · Irace et al. (2019)` (`Poppins 500 24px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil berwibawa (`scale 1.0 → 1.015`). **Transisi keluar (`4:03.0`):** Kedua blok menyatu dan melakukan **3D flip (`rotateY 0 → 180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk penutup Modul 2 `s10`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` saat masuk `3:34`; *warm low piano pad* `-19 dB`.

### `s10` — Modul 2 Tuntas → Jembatan ke Modul 3 (Lesson 3.1: Empat Pilar MPASI WHO & IDAI)
- **Timing & Durasi + Act/Beat:** `4:04–4:24` (`20s`) · Act 4 · Beat: Selebrasi tenang menuntaskan seluruh 7 lesson Modul 2 (`5 Non-Medis 2.1–2.5` + `2 Medis 2.6–2.7`) → jembatan ke **Modul 3 (Lesson 3.1: Empat Pilar MPASI WHO & IDAI)** + CTA ceklis & kuis.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow hangat Teal `#12977A` (kiri) & Star Yellow `#FCBF10` (kanan) + Lapis 3 aksen 3 confetti geometris tipis bergaya KidoMido.
- **Komposisi Layar:** Teks hantu `"MODUL 3"` (`Fredoka 700 280px`, `opacity: 0.05`). Atas: `logo-mark.svg` + `svg-modul2-complete-bridge` (2 lencana tercentang Teal: `"5 Non-Medis (2.1–2.5)"` + `"2 Medis Anti-Panik (2.6–2.7)"` + *slab pill* miring `-2deg` Yellow `"MODUL 2 TUNTAS!"` & `illo-puzzle.svg`). Bawah: kartu preview **`Berikutnya · Modul 3 · Lesson 3.1: Empat Pilar MPASI WHO & IDAI`** (`illo-sprout.svg` + 4 chip mini: `Timely`, `Adequate`, `Safe`, `Properly Fed`) + satu tombol CTA primer **Teal `#12977A`** `"Lengkapi Ceklis Observasi & Kuis Penutup →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:04` Saat VO: *"Selamat, Bunda dan Ayah! Modul 2 telah tuntas: lima akar non-medis ditambah dua skrining medis anti-panik."* → Kedua lencana centang menyala bersama pill `"MODUL 2 TUNTAS!"`.
  - `4:12` Saat VO: *"Kini kita siap membangun fondasi pencegahannya di Modul 3, Lesson 3.1: Empat Pilar MPASI WHO dan IDAI."* → Kartu preview Modul 3 meluncur dari kanan dengan 4 chip pilar muncul beruntun.
  - `4:19` Saat VO: *"Yuk lengkapi ceklis observasi dan kuis penutup di bawah!"* → Tombol CTA Teal berdenyut halus sekali (`scale 1.0 → 1.04 → 1.0`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `—` (Penutup Modul 2 & jembatan ke Modul 3 · Lesson 3.1).
- **Gerak Kamera & Transisi Morfik:** Drift melayang tenang; tahan frame bersih `1,5` detik untuk *end-card* web player.
- **Cue Musik & SFX:** BGM penuh hangat `-15 dB`; `sfx-warm-chime` di `4:05` & `4:13`; *swell* `-10 dB` dan *fade out* halus di `4:23`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-07`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Bakteri tersering ISK anak: *Escherichia coli* (**`60–80%`**); gejala samar bayi **`1 bulan–1 tahun`**: demam tanpa batuk-pilek, nafsu makan turun, cengeng, muntah, diare, kuning, BB turun/gagal tumbuh | 100% cocok | Pardede / **IDAI (2015)** — `edukasi_klinis`; **IAUI Edisi 4 (2022, Bab 7)** — `pedoman` |
| Konfirmasi ISK wajib lewat **urinalisis & kultur urine steril** (bukan asal kantong urine tempel karena positif palsu tinggi) + evaluasi kelainan anatomi & konstipasi kronis/BBD (rujuk balik **Lesson 2.6**) | 100% cocok | **IDAI (2015)**; **IAUI Edisi 4 (2022, Bab 7)** — `pedoman` |
| **Fimosis primer bayi bersifat fisiologis**: retraksi alami terjadi pada **`~50%`** usia 1 tahun → **`~89%`** usia 3 tahun (`8%` usia 6–7 thn; `1%` usia 16–18 thn); **DILARANG menarik paksa** kulup tanpa keluhan (risiko robekan, bekas luka/fimosis sekunder, & kegawatan **parafimosis**) | 100% cocok | **IAUI Edisi 4 (2022, Bab 16)** — `pedoman` |
| Terapi lini pertama fimosis primer berkeluhan: **salep kortikosteroid resep dokter** (**`> 80%`** berhasil, LE 1b Kuat); **sirkumsisi direkomendasikan kuat** bila ISK berulang / kelainan saluran kemih, gagal salep, atau bekas luka; kontraindikasi: **infeksi lokal akut**, **hipospadia**, ***buried penis*** | 100% cocok | **IAUI Edisi 4 (2022, Bab 16)** — `pedoman` |
| Laringomalasia = penyebab tersering *stridor* pada bayi; **mayoritas kasus ringan terisolasi cukup observasi berkala (*watchful waiting*)**; kasus berat naikkan kerja napas, kuras kalori, ganggu koordinasi hisap–telan–napas | 100% cocok | Klinginsmith, Winters & Goldman, **StatPearls (2024, `NBK544266`)** — `edukasi_klinis` |
| **Irace et al. (2019)**: hanya **`35,9%` (`142 / 395`)** pasien laringomalasia di RS rujukan tersier dengan keluhan napas/makan berulang yang dirujuk uji menelan MBS → khusus di subkelompok inilah ditemukan **`90,1%`** disfungsi menelan (`128/142`), **`42,3%`** aspirasi (`60/142`), dan **`98,3%`** *silent aspiration* (`59/60`, tanpa batuk); faktor risiko tambahan: prematur, kejang, celah laring | 100% cocok | **Irace et al., *JAMA Otolaryngol Head Neck Surg* (2019, PMID `30589926`)** — `observasional` |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-7`)
1. **DILARANG menggeneralisasi angka `90,1%` / `42,3%` / `98,3%` (Irace et al., 2019) ke semua bayi laringomalasia ringan:** Wajib selalu mendahulukan konteks **`35,9%` (`142 / 395`) subkelompok rujukan tersier dengan keluhan napas/makan berulang**, dan wajib menegaskan mayoritas laringomalasia ringan terisolasi cukup observasi berkala (StatPearls 2024).
2. **DILARANG menyarankan menarik paksa kulup bayi atau memicu kepanikan sirkumsisi tanpa indikasi:** Wajib tegaskan fimosis primer bayi itu **fisiologis (`~50%` di 1 thn → `~89%` di 3 thn)**, terapi lini pertama bila berkeluhan adalah **salep kortikosteroid (`> 80%`)**, dan sirkumsisi hanya bila ada indikasi medis seperti **ISK berulang / kelainan saluran kemih** (IAUI 2022).
3. **DILARANG menampilkan gambar anatomi genital realistis atau organ jalan napas menyeramkan/gore** — seluruh penjelasan fimosis dan laringomalasia wajib memakai kurva data usia, tangga keputusan, gelombang *stridor*, roda gigi geometris, dan corong populasi.
4. **DILARANG menyarankan orang tua memberi antibiotik atau salep kortikosteroid bebas tanpa resep dokter**, serta jangan menunda evaluasi demam tanpa sebab jelas pada bayi `< 1 tahun`.
5. **DILARANG menggunakan sapaan "Bun/Ayah", "Bun & Ayah", "Bun dan Ayah", atau "Bun, Ayah"** — wajib `"Bunda/Ayah"`, `"Bunda & Ayah"`, atau `"Bunda dan Ayah"`. **DILARANG menyebut merek komersial dan DILARANG menampilkan wajah manusia, maskot, emoji, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-7.jpg`)
- **Stage:** Navy `#0F1A30` dengan *radial glow* Teal `#12977A` (kanan) & Star Yellow `#FCBF10` (kiri) + dot-grid halus.
- **Komposisi (Rule of Thirds, terbaca jelas pada ukuran kartu `320px`):**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `#12977A` `"MODUL 2 · LESSON 2.7"` + `logo-mark.svg` kecil di kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 76px`, putih): **"Akar Medis Samar"** / **"Di Luar Pencernaan"** (3 pill kecil di bawahnya: `"ISK Bayi"`, `"Fimosis"`, `"Laringomalasia"`).
  - Kanan: Komposisi flat-vector bersih — radar detektif Teal melingkari 3 ikon Lucide (`Thermometer`, `TrendingUp`, `Wind`) + badge putih `"IDAI · IAUI 2022 · StatPearls"`.
  - **Aturan Keras:** Nol wajah manusia, nol anatomi genital, nol maskot/emoji, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-07-akar-medis-samar-isk-laringomalasia.mdx`
*(Disarankan saat video selesai dirender — jangan edit file MDX pada tahap brief ini)*

| Lokasi di `02-07-akar-medis-samar-isk-laringomalasia.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Bagian 1: Infeksi Saluran Kemih (ISK) Samar pada Bayi 1 Bulan–1 Tahun` | `<Timestamp t="0:46" label="Lihat beda gejala ISK samar bayi vs anak lebih besar" />` | `s03` — Komparasi gejala ISK & kultur urine steril |
| Di bawah heading `## Bagian 2: Fimosis Primer — Fisiologis pada Bayi & Larangan Menarik Paksa` | `<Timestamp t="1:21" label="Lihat kurva retraksi alami 50%→89% & larangan tarik paksa" />` | `s04` — Kurva fisiologis IAUI 2022 & risiko parafimosis |
| Di dekat poin 3 & 4 (Salep Kortikosteroid & Sirkumsisi) | `<Timestamp t="1:50" label="Alur lini pertama salep steroid (>80%) & indikasi sirkumsisi" />` | `s05` — Tangga keputusan IAUI 2022 + kontraindikasi |
| Di bawah heading `## Bagian 3: Laringomalasia & Pembacaan Proporsional *Silent Aspiration*` | `<Timestamp t="2:14" label="Mekanisme stridor & koordinasi hisap–telan–napas" />` | `s06` — Roda gigi *hisap–telan–napas* & kasus ringan |
| Di bawah heading `### Membaca Studi Irace et al. (2019) Secara Proporsional Tanpa Panik` | `<Timestamp t="2:42" label="Lihat corong populasi 35,9% (142/395) agar tidak panik" />` | `s07` — Corong populasi & 3 batang *silent aspiration* |
| Di bawah heading `## Coba di Rumah: Catatan Observasi Tenang Sebelum Kontrol` | `<Timestamp t="3:17" label="4 langkah observasi tenang di rumah sebelum kontrol" />` | `s08` — 4 kartu persiapan kontrol Sp.A |
| Di dalam / tepat sebelum `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:34" label="Beda tanda segera ke IGD vs evaluasi ke Sp.A" />` | `s09` — Layar Alert Crimson IGD vs Sp.A |
