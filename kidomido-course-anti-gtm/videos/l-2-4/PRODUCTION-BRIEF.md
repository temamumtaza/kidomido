# Production Brief — Lesson 2.4: ISK/Fimosis & Laringomalasia (`videos/l-2-4/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.4 — ISK/Fimosis & Laringomalasia** untuk Kursus Anti-GTM KidoMido.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-4` · `videos/l-2-4/` (Output: `public/videos/l-2-4.mp4`, `l-2-4.jpg`, `l-2-4.vtt`) |
| **Judul & Subjudul** | **ISK/Fimosis & Laringomalasia** — *Penyebab medis yang gejalanya samar dan sering terlewat* |
| **Sumber MDX & Evidence** | `content/modul-02/02-04-isk-fimosis-laringomalasia.mdx` · `research/modul-02-evidence.md` (`M2-C07`, `M2-C08`) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:47** (`287 detik` termasuk jeda transisi morfik ~1s/scene; kisaran bicara efektif `4:33–4:47`, dalam rentang `3:30–5:00`) |
| **Jumlah Kata VO & Ritme** | **601 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **11 Scene** (`s01` s.d. `s11`, 4 Act) |
| **Arc Emosi** | Kepekaan detektif terhadap gejala di luar perut (demam samar & napas berbunyi) → Terbuka wawasan (ISK bayi tanpa nyeri pipis) → Sangat menenangkan & anti-panik (fimosis bayi itu fisiologis! Jangan tarik paksa!) → Rasional & proporsional membaca laringomalasia + *silent aspiration* (`35,9%` subkelompok tersier) → Tegas & jelas (Sp.A vs IGD) → Lega menutup Modul 2 Bagian A & antusias menuju Bagian B (Lesson 2.5) |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy:** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal:** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral:** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow:** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate:** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s09` Kapan Harus ke Dokter / IGD):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD`

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `tabular-nums` pada seluruh persentase & angka klinis (`60–80%`, `1 bln–1 thn`, `50%`, `89%`, `> 80%`, `35,9%`, `142 / 395`, `90,1%`, `42,3%`, `98,3%`, `15–30 detik`).
- **Body / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`), sitasi mikro `24px–26px` WCAG AA di pojok bawah.
- **ATURAN VISUAL KERAS:**
  1. **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji.**
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu — gunakan chip ikon lingkaran tint-100 (`64×64px`) atau pill badge miring (`-2deg` s.d. `-3deg`).
  3. **NOL anatomi genital realistis maupun laring/paru menyeramkan!** Untuk **fimosis** (`s04`–`s05`), gunakan **100% grafik kurva maturasi usia (`50% → 89%`), kartu alur keputusan klinis, dan ikon perisai/tangan berpalang (jangan tarik paksa)** — nol gambar organ genital! Untuk **laringomalasia** (`s06`–`s07`), gunakan **gelombang audio *stridor*, 3 roda gigi sinkron `Hisap–Telan–Napas`, dan diagram corong populasi `395 → 142 (35,9%)` + 3 grafik batang data**.

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (`s01`, `s11`)
  - `public/brand/illo-journal.svg` (catatan observasi & Buku KIA di `s08`)
  - `public/brand/illo-puzzle.svg` (simbol rekap 4 kepingan medis Bagian A di `s10`)
- **Instrumen & Objek Flat-Vector SVG Custom:**
  1. `svg-radar-outside-gut`: Radar detektif 3 sektor menyala halus (`Saluran Kemih · ISK`, `Perkembangan Alami · Fimosis`, `Jalan Napas · Laringomalasia`) mengelilingi ikon mangkuk di luar zona lambung (`s01`).
  2. `svg-uti-age-split`: Dua kartu kontras ISK — Kiri Coral (`Bayi 1 Bln–1 Thn · Gejala Samar Tanpa Nyeri Pipis`) vs Kanan Slate (`Anak Lebih Besar · Gejala Lokal Jelas`) + pita bawah Teal (`E. coli 60–80% · Urinalisis & Kultur Urine Steril · Cek Anatomi & BBD`) (`s03`).
  3. `svg-phimosis-maturation-curve`: Grafik kurva naik bertahap warna Teal menunjukkan retraksi alami kulup berdasarkan usia (`1 thn: ~50%` → `3 thn: ~89%`; sub-catatan `6–7 thn: 8% fimosis · 16–18 thn: 1%`) + badge larangan tegas Coral `"JANGAN Ditarik Paksa → Risiko Skar & Parafimosis"` — **100% diagram data, nol anatomi** (`s04`).
  4. `svg-iaui-phimosis-ladder`: Tangga keputusan klinis IAUI 2022 — Langkah 1 Teal (`Salep Kortikosteroid Resep · > 80% Berhasil`) → Langkah 2 Navy/Yellow (`Sirkumsisi: Bila ISK Berulang / Kelainan Saluran Kemih / Ballooning / Gagal Salep / Skar`) + kotak catatan `"Kontraindikasi: Infeksi Akut · Hipospadia · Buried Penis"` (`s05`).
  5. `svg-stridor-gears`: Gelombang suara *stridor* (kurva sinus lembut Star Yellow) di atas 3 roda gigi geometris saling bertaut (`HISAP` · `TELAN` · `NAPAS`) yang melambat pada kasus berat + badge hijau lega `"Mayoritas Kasus Ringan → Cukup Observasi Berkala"` (`s06`).
  6. `svg-irace-funnel-bars`: Diagram dua panel krusial — Kiri corong populasi (`395 Pasien Laringomalasia` → sorotan `142 Pasien = 35,9%` rujukan tersier bergejala berulang → label `"BUKAN Semua Laringomalasia Ringan!"`); Kanan kartu Navy 3 batang progres (`90,1% Disfungsi Menelan`, `42,3% Aspirasi`, `98,3% Silent Aspiration Tanpa Batuk`) + 3 chip faktor risiko (`Prematur`, `Kejang`, `Celah Laring`) (`s07`).
  7. `svg-modul2a-quad-recap`: 4 kartu kepingan rapi merangkum Lesson `2.1`, `2.2`, `2.3`, dan `2.4` menyatu ke lencana `"Modul 2 Bagian A · Selesai"` dengan ikon Lucide `CheckCircle2` (`s10`).
- **Ikon UI (Lucide 2px dalam chip tint-100):** `Radar`, `ShieldCheck`, `Thermometer`, `TrendingUp`, `Hand`, `FileCheck2`, `Wind`, `BarChart3`, `Video`, `Siren`, `Stethoscope`, `CheckCircle2`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **ISK** | *i-es-ka* | Dieja tegas setelah "Infeksi Saluran Kemih" |
| **Escherichia coli** | *e-sye-ri-ki-a ko-li* (atau *es-ke-ri-si-a ko-li*) | Mengalir halus, tidak patah |
| **Urinalisis** | *u-ri-na-li-sis* | Jelas, santai |
| **IAUI** | *i-a-u-i* | Singkatan Ikatan Ahli Urologi Indonesia |
| **Fimosis / Parafimosis** | *fi-mo-sis* / *pa-ra-fi-mo-sis* | Artikulasi jernih membedakan keduanya |
| **Fisiologis** | *fi-si-o-lo-gis* | Nada menenangkan ("fisiologis alias normal") |
| **Kortikosteroid** | *kor-ti-ko-ste-ro-id* | Pelan dan rapi |
| **Sirkumsisi** | *sir-kum-si-si* | Tenang, objektif |
| **Hipospadia** | *hi-pos-pa-di-a* | Jelas |
| **Buried penis** | *be-rid pe-nis* | Ringan, klinis |
| **Laringomalasia** | *la-ri-ngo-ma-la-si-a* | Teratur tiap suku kata |
| **Stridor** | *stri-dor* | Tegas lembut, langsung diikuti "bunyi napas bernada tinggi" |
| **StatPearls** | *stat-perls* | Ringan |
| **Irace** | *i-ra-ce* (atau *ai-reis* — rekomendasi konsisten *i-ra-se*) | Halus |
| **Silent aspiration** | *sai-lent as-pi-rei-syen* | Sedikit penekanan, langsung diikuti "tanpa batuk" |
| **THT** | *te-ha-te* | Baku Indonesia |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Sangat tenang, hangat, detektif yang membawa kelegaan — khususnya pada dua momen paling rentan memicu panik orang tua: **fimosis bayi** (`s04`–`s05`, tegaskan "Tenang dulu, Bunda dan Ayah — ini normal!") dan **angka 90,1% / 98,3% laringomalasia** (`s07`, tekankan penuh empati bahwa itu khusus 35,9% subkelompok rujukan tersier bergejala berulang!).
- **Sapaan Wajib:** **"Bunda, Ayah"** / **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo:** **`~130 WPM`** (`~2,18 kata/detik`), melambat tipis pada `s07` (angka corong populasi `395 → 142 = 35,9%` sebelum `90,1% / 42,3% / 98,3%`) dan `s09` (pemisahan tegas Sp.A vs IGD).

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-4/vo-script.txt \
  --out videos/l-2-4/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, sangat menenangkan, dan berwibawa seperti dokter anak ramah. Ritme sedang ~130 kata per menit, melambat tipis saat menyebut angka statistik laringomalasia agar proporsional dan tidak memicu panik. Artikulasi jernih pada istilah medis (ISK, Escherichia coli, urinalisis, fimosis, fisiologis, parafimosis, kortikosteroid, sirkumsisi, hipospadia, buried penis, laringomalasia, stridor, silent aspiration, THT). Jeda halus antar paragraf."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav`):** *Warm Acoustic Marimba, Felt Piano & Soft Ambient Strings* (`90 BPM`, `G Major`) — memberi rasa luas dan menenangkan saat menutup babak medis Modul 2 Bagian A.
- **Ducking:** Intro `-11 dB` → **`-17` s.d. `-18 dB`** (`data-volume="0.18"`) selama VO; *swell* hangat +3 dB pada peralihan Bagian Urologi (`s05`) ke Bagian Jalan Napas (`s06`) di `2:22`; di `s09` (Alert Crimson Sp.A vs IGD) turun ke *warm steady low piano pad* `-19 dB` (`data-volume="0.14"`); kembali penuh dan hangat bersemangat di `s10–s11` lalu *fade out*.
- **SFX Mikro (`-20` s.d. `-24 dB`):** `sfx-radar-ping-soft` (`s01`), `sfx-wood-tick`, `sfx-curve-rise-chime` (kurva alami 50%→89% di `s04`), `sfx-gentle-breath-wave` (gelombang *stridor* sangat halus di `s06`), `sfx-crimson-pulse` (`s09`), `sfx-warm-chime` (`s10`, `s11`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** 100% identik kata-per-kata dengan `videos/l-2-4/vo-script.txt` (`601 kata`, `~4:47`).

### [s01 · 0:00–0:26] Pembuka — Saat Masalahnya di Luar Saluran Makan
[hangat, mengajak menyimak dua potret nyata]
Bunda, Ayah, ada bayi delapan bulan menolak makan dua minggu, rewel, dan **demam naik turun** tanpa batuk pilek. [jeda 0.35s] Ada pula bayi enam bulan mau membuka mulut dua teguk lalu berhenti terengah dengan **napas berbunyi halus** tanpa batuk. [jeda 0.4s] Di **Lesson 2.4** ini kita menelusuri tiga kondisi medis samar di luar saluran cerna: **ISK**, **fimosis**, dan **laringomalasia**.

### [s02 · 0:26–0:47] Catatan Medis Penting
[tenang, jernih, penuh tanggung jawab]
**Catatan medis penting** dulu. Materi ini **edukatif** agar Bunda dan Ayah lebih peka pada petunjuk samar, **bukan pengganti** Dokter Spesialis Anak, urologi, maupun THT. [jeda 0.35s] [tegas lembut] Jangan **menarik paksa kulup** bayi, jangan menunda evaluasi **demam tanpa sebab jelas**, dan jangan memberi **antibiotik** tanpa resep dokter.

### [s03 · 0:47–1:25] ISK Samar pada Bayi 1 Bulan–1 Tahun (IDAI 2015 & IAUI 2022)
[informatif, teliti, jernih]
Pertama, **Infeksi Saluran Kemih** atau **ISK**, dengan bakteri tersering **Escherichia coli** sekitar **60 sampai 80 persen** menurut IDAI 2015. [jeda 0.35s] Berbeda dengan anak lebih besar yang mengeluh nyeri pipis, pada bayi **1 bulan sampai 1 tahun** gejalanya **samar**: demam tanpa batuk pilek, nafsu makan turun, cengeng, lesu, kolik, muntah, diare, kuning, hingga berat badan turun atau gagal tumbuh. [jeda 0.4s] Diagnosis dipastikan lewat **urinalisis dan kultur urine steril** sesuai arahan dokter, bukan asal kantong urine tempel, sambil mengevaluasi anatomi saluran kemih dan konstipasi.

### [s04 · 1:25–1:57] Fimosis Primer Itu Fisiologis — Jangan Ditarik Paksa! (IAUI 2022)
[sangat menenangkan, meredakan kecemasan orang tua]
Kedua, **fimosis** pada bayi laki-laki. **Tenang dulu**, Bunda dan Ayah. Menurut Panduan Urologi Pediatrik **IAUI 2022**, fimosis primer tanpa bekas luka pada bayi bersifat **fisiologis alias normal**: kulup baru dapat ditarik pada sekitar **50 persen** anak usia 1 tahun dan naik alami menjadi **89 persen** di usia 3 tahun. [jeda 0.4s] [penekanan tegas namun lembut] **Jangan pernah menarik paksa kulup** yang tidak bergejala, karena berisiko merobek jaringan, menimbulkan bekas luka, hingga kegawatan **parafimosis**.

### [s05 · 1:57–2:23] Kapan Salep Steroid & Kapan Sirkumsisi? (IAUI 2022)
[terstruktur, objektif, menenangkan]
Bila fimosis primer menimbulkan keluhan, lini pertama menurut IAUI 2022 **bukanlah operasi**, melainkan **salep kortikosteroid** resep dokter dengan keberhasilan **lebih dari 80 persen**. [jeda 0.35s] **Sirkumsisi direkomendasikan kuat** jika disertai komplikasi **ISK berulang** atau kelainan saluran kemih, penggelembungan kulup saat pipis, gagal salep, atau bekas luka, kecuali ada kontraindikasi seperti infeksi akut, hipospadia, atau buried penis.

### [s06 · 2:23–2:54] Laringomalasia & Koordinasi Hisap–Telan–Napas (StatPearls 2024)
[hangat, menjelaskan mekanisme jalan napas secara tenang]
Ketiga, **laringomalasia** di jalan napas atas, penyebab tersering **stridor** atau bunyi napas bernada tinggi pada bayi akibat jaringan di atas pita suara yang masih lunak. [jeda 0.35s] [melegakan] Menurut **StatPearls 2024**, **mayoritas kasus ringan terisolasi cukup observasi berkala** dan membaik seiring tumbuh. [jeda 0.35s] Namun pada kasus berat, kerja napas naik tajam, kalori terkuras, dan koordinasi **hisap, telan, dan napas** terganggu sehingga bayi cepat lelah lalu memilih bernapas dibanding makan.

### [s07 · 2:54–3:31] Membaca Studi *Silent Aspiration* (Irace 2019) Secara Proporsional
[ritme sedikit melambat, sangat jernih dan anti-panik]
Mari baca studi **Irace 2019** secara **proporsional** agar tidak panik. Di rumah sakit rujukan tersier, dari **395 pasien** laringomalasia, hanya **35,9 persen** atau **142 pasien** yang punya keluhan napas dan makan berulang hingga dirujuk uji menelan. [jeda 0.4s] **Khusus di subkelompok bergejala berulang itu** ditemukan **90,1 persen** disfungsi menelan, **42,3 persen** aspirasi, dan **98,3 persen** di antaranya bersifat **silent aspiration** tanpa batuk, dengan risiko lebih tinggi bila prematur, kejang, atau celah laring. [jeda 0.4s] [penekanan menenangkan] Ingat, itu **bukan angka semua bayi laringomalasia ringan**.

### [s08 · 3:31–3:50] Observasi Tenang di Rumah & Bekal Kontrol
[praktis, suportif, membumi]
Di rumah, catat **demam tanpa batuk pilek** dan popok basah, bersihkan area genital lembut dari luar tanpa menarik kulup, rekam **video 15 sampai 30 detik** bunyi stridor atau saat bayi cepat lelah menyusu, dan selalu bawa **Buku KIA** saat kontrol.

### [s09 · 3:50–4:21] Kapan Harus ke Dokter / IGD? (Alert Crimson)
[waspada tegas, terbagi jelas antara Sp.A dan IGD]
Segera ke **Dokter Spesialis Anak** bila bayi di bawah 1 tahun demam tanpa sebab jelas disertai GTM, cengeng, muntah, diare, atau berat badan turun; kulup menggelembung, bengkak merah, nyeri pipis, atau ISK berulang; atau stridor disertai cepat lelah makan, napas basah, atau berat badan seret. [jeda 0.45s] **Segera ke IGD** jika kulup terjepit tak bisa kembali alias **parafimosis**, atau tampak **tarikan cekungan dada**, napas cepat, dan bibir kebiruan.

### [s10 · 4:21–4:33] Rekap Babak Medis Modul 2 Bagian A (`2.1–2.4`)
[hangat, lega, penuh rasa pencapaian]
Selesai sudah babak medis **Modul 2 Bagian A**: **anemia dan ghrelin**, **alergi susu dan konstipasi**, **GERD dan overfeeding susu**, serta **ISK, fimosis, dan laringomalasia**.

### [s11 · 4:33–4:47] Penutup & Jembatan ke Lesson 2.5 (Matriks Pemicu Non-Medis)
[antusias hangat, mengajak melangkah]
Bila pemeriksaan medis bersih, apa pemicu GTM sehari-hari di rumah? Di **Lesson 2.5** kita masuk Bagian B: membedah **11 pemicu non-medis**. Yuk lengkapi ceklis observasi dan kuis di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

### `s01` — Pembuka: Saat Masalahnya di Luar Saluran Makan
- **Timing & Durasi + Act/Beat:** `0:00–0:26` (`26s`) · Act 1: Memperluas Radar Detektif · Beat: Dua skenario samar (demam tanpa batuk pilek & napas berbunyi halus) → 3 topik di luar saluran cerna.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 lingkaran radar halus Teal `#12977A` (`opacity: 0.14`) & Star Yellow `#FCBF10` (`opacity: 0.12`) + Lapis 3 dot-grid `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"02.4 · SAMAR"` (`Fredoka 700 250px`, `opacity: 0.06`). Logo mark kanan-atas. Tengah: `svg-radar-outside-gut` — dua kartu skenario melayang di atas, lalu 3 chip sektor (`ISK`, `Fimosis`, `Laringomalasia`) terkunci di bawah *slab pill* miring `-2deg` Teal `"LESSON 2.4 · DI LUAR SALURAN CERNA"`.
- **Visual Hero:** Objek flat-vector termometer naik-turun (`Demam Tanpa Batuk/Pilek`) + gelombang suara lembut (`Napas Berbunyi Halus`) + radar menyapu 3 titik sektor. **Nol wajah manusia/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"...bayi delapan bulan... demam naik turun tanpa batuk pilek."* → Kartu skenario 1 (chip Coral `Thermometer`) muncul kiri.
  - `0:09` Saat VO: *"...bayi enam bulan... napas berbunyi halus tanpa batuk."* → Kartu skenario 2 (chip Yellow `Wind`) muncul kanan.
  - `0:18` Saat VO: *"Di Lesson 2.4... ISK, fimosis, dan laringomalasia."* → Garis radar memindai dan menyalakan 3 pill besar putih di bagian bawah.
- **Sitasi Mikro di Layar:** `—` (Pembuka Lesson 2.4).
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.0 → 1.03`. **Transisi keluar (`0:25.2`):** Lingkaran radar luar meluas cepat (*radial radar iris wipe*) menjadi panggung terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM `-11 dB` → *duck* `-17 dB`; `sfx-radar-ping-soft` saat 3 sektor terkunci; `sfx-soft-whoosh` keluar.

### `s02` — Catatan Medis Penting
- **Timing & Durasi + Act/Beat:** `0:26–0:47` (`21s`) · Act 1 · Beat: Disclaimer edukatif & 3 batas aman keras (jangan tarik paksa kulup, jangan tunda demam tanpa sebab, jangan antibiotik mandiri).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` + Lapis 3 halo Teal-100 `#D5F1E8`.
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `opacity: 0.05`). Kartu putih tunggal (`1480px`, `rx: 28px`, **tanpa left-border stripe**) berisi chip `ShieldCheck` Teal + 3 pill batas aman Coral-100 di baris bawah (`Jangan Tarik Paksa Kulup`, `Jangan Tunda Demam Tanpa Sebab`, `Jangan Antibiotik Tanpa Resep`).
- **Visual Hero:** Perisai medis datar + 3 chip ikon silang rapi Lucide 2px.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:26` Saat VO: *"Catatan medis penting dulu."* → *Slab pill* Navy miring `-2deg` `"CATATAN MEDIS PENTING"` + chip `"Sp.A · Urologi · THT-KL"`.
  - `0:35` Saat VO: *"Jangan menarik paksa kulup... demam tanpa sebab jelas... antibiotik..."* → Ketiga pill Coral-100 masuk beruntun (`stagger 0.4s`).
- **Sitasi Mikro di Layar:** `Catatan Edukasi Klinis · Pemeriksaan langsung oleh Sp.A, Urologi, atau THT-KL` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus `y: 0 → -12px`. **Transisi keluar (`0:46.2`):** Kartu terbelah vertikal membuka dua kolom perbandingan gelap (*split curtain morph*) **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM `-18 dB`; `sfx-glass-ping`; `sfx-soft-whoosh` keluar.

### `s03` — ISK Samar pada Bayi 1 Bulan–1 Tahun (IDAI 2015 & IAUI 2022)
- **Timing & Durasi + Act/Beat:** `0:47–1:25` (`38s`) · Act 2: Saluran Kemih & Fimosis · Beat: *E. coli* `60–80%`, beda gejala bayi `1 bln–1 thn` (samar) vs anak lebih besar, & konfirmasi kultur urine steril + evaluasi anatomi/BBD.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 split aura kiri Coral `#FF5757` (`opacity: 0.16`) & kanan Slate `#5B6B8F` (`opacity: 0.18`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"ISK BAYI"` (`Fredoka 700 260px`, `opacity: 0.06`). Atas: badge pill `E. coli · 60–80% Kasus ISK Anak (IDAI 2015)`. Tengah 2 kolom (`width: 790px` per kolom, `rx: 22px`, tanpa left-border stripe): Kiri (`Bayi 1 Bln–1 Thn · Gejala Samar`), Kanan (`Anak Lebih Besar · Gejala Lokal Jelas`). Bawah penuh: pita Teal-100/Putih `"Konfirmasi: Urinalisis & Kultur Urine Steril (Bukan Asal Kantong Tempel) + Cek Anatomi & Konstipasi/BBD"`.
- **Visual Hero:** `svg-uti-age-split` — di Kartu Kiri 6 pill gejala samar (`Demam Tanpa Batuk/Pilek`, `Nafsu Makan Turun / GTM`, `Cengeng & Lesu`, `Kolik · Muntah · Diare`, `Tampak Kuning`, `BB Turun / Gagal Tumbuh`) dengan tag `"Tanpa Nyeri Pipis Khas"`; di Kartu Kanan chip redup `"Nyeri Pipis · Sering BAK · Nyeri Pinggang"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:49` Saat VO: *"...Escherichia coli sekitar 60 sampai 80 persen..."* → Badge atas `60–80%` *pop* (`tabular-nums`).
  - `0:57` Saat VO: *"...pada bayi 1 bulan sampai 1 tahun gejalanya samar..."* → Kartu Kiri menyala terang, 6 pill gejala muncul berurutan saat disebut VO.
  - `1:13` Saat VO: *"Diagnosis dipastikan lewat urinalisis dan kultur urine steril... bukan asal kantong urine tempel..."* → Pita bawah menyala Teal dengan ikon tabung steril tercentang vs kantong tempel dicoret halus + chip `"Cek Anatomi & BBD"`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI — Pardede (2015) · Panduan Urologi Pediatrik IAUI Edisi 4 (2022, Bab 7)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke pita bawah. **Transisi keluar (`1:24.0`):** Chip `"Cek Anatomi"` membesar menjadi halo terang Teal (*circle bloom wipe*) membuka **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` pada pill gejala; `sfx-glass-ping` pada pita kultur steril.

### `s04` — Fimosis Primer Itu Fisiologis: Jangan Ditarik Paksa! (IAUI 2022)
- **Timing & Durasi + Act/Beat:** `1:25–1:57` (`32s`) · Act 2 · Beat: Meredakan kepanikan orang tua lewat data retraksi alami (`50% → 89%`) & larangan keras menarik paksa kulup (risiko skar & parafimosis).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo lembut Teal-100 `#D5F1E8` (`opacity: 0.6`, kiri) + Lapis 3 garis grafik bersih `#E7E5DD`.
- **Komposisi Layar:** Teks hantu `"FISIOLOGIS"` (`Fredoka 700 220px`, `#1A2744`, `opacity: 0.05`). Kiri (`56%`): grafik kurva maturasi alami `svg-phimosis-maturation-curve` (100% data geometris, nol gambar genital!). Kanan (`40%`): kartu peringatan rapi putih-coral (tanpa left-border stripe) dengan ikon `Hand` disilang Coral.
- **Visual Hero:**
  - Kiri: *Slab pill* miring `-2deg` Teal `"FIMOSIS PRIMER = FISIOLOGIS (NORMAL)"` di atas grafik kurva mulus Teal naik: titik **`Usia 1 Thn ≈ 50%`** → titik **`Usia 3 Thn ≈ 89%`** dapat ditarik alami (catatan mikro: `6–7 thn tinggal 8% · 16–18 thn tinggal 1%`).
  - Kanan: Kartu `"JANGAN DITARIK PAKSA!"` (chip Coral `Ban` + 3 risiko bertingkat: `Luka / Robek` → `Bekas Luka (Fimosis Sekunder)` → `Kegawatan Parafimosis`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:28` Saat VO: *"Tenang dulu... fimosis primer tanpa bekas luka pada bayi bersifat fisiologis alias normal..."* → *Slab pill* Teal jatuh menenangkan.
  - `1:36` Saat VO: *"...sekitar 50 persen anak usia 1 tahun dan naik alami menjadi 89 persen di usia 3 tahun."* → Garis kurva SVG menggambar naik (`strokeDashoffset → 0`), angka `50%` lalu `89%` (`tabular-nums`) menyala.
  - `1:44` Saat VO: *"Jangan pernah menarik paksa kulup... bekas luka, hingga kegawatan parafimosis."* → Kartu kanan masuk mantap dengan 3 anak panah risiko berurutan.
- **Sitasi Mikro di Layar:** `Sumber: Panduan Tatalaksana Urologi Pediatrik IAUI Edisi 4 (2022, Bab 16 hal. 178–179)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut mengikuti kurva naik lalu ke kartu kanan. **Transisi keluar (`1:56.0`):** Garis kurva datar memanjang menjadi anak tangga horizontal (*staircase wipe*) masuk ke panggung **Slate `#45557A`** untuk `s05`.
- **Cue Musik & SFX:** BGM `-17 dB` hangat; `sfx-curve-rise-chime` lembut saat kurva `50% → 89%` naik; `sfx-wood-tick` pada kartu peringatan.

### `s05` — Kapan Salep Steroid & Kapan Sirkumsisi? (IAUI 2022)
- **Timing & Durasi + Act/Beat:** `1:57–2:23` (`26s`) · Act 2 · Beat: Urutan terapi resmi IAUI 2022 (lini pertama salep kortikosteroid `> 80%` → indikasi kuat sirkumsisi → kontraindikasi).
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 grid klinis putih tipis (`opacity: 0.07`) + Lapis 3 aura Teal di kiri.
- **Komposisi Layar:** Teks hantu `"IAUI 2022"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Dua kartu langkah utama berdampingan di atas (`width: 780px`, `rx: 22px`, putih `#FFFFFF`, tanpa left-border stripe) + 1 strip kontraindikasi Navy di bawah penuh.
- **Visual Hero:** `svg-iaui-phimosis-ladder`:
  - **Kartu Kiri (Chip Teal `LINI PERTAMA · BILA BERKELUHAN`):** `"Salep / Krim Kortikosteroid Resep Dokter"` + angka besar Teal **`> 80% Berhasil`** (`LE 1b · Kuat`, `4–8 minggu`). Tag kecil: `"Bukan Langsung Operasi"`.
  - **Kartu Kanan (Chip Star Yellow `INDIKASI KUAT SIRKUMSISI`):** 4 pill rapi: `Komplikasi ISK Berulang`, `Kelainan Saluran Kemih`, `Ballooning Saat Pipis`, `Gagal Salep / Bekas Luka (Skar)` (`LE 2b · Kuat`).
  - **Strip Bawah (Navy `#1A2744`, ikon `ShieldAlert` kuning):** `"Kontraindikasi Sirkumsisi: Infeksi Lokal Akut · Hipospadia · Buried Penis"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:59` Saat VO: *"...lini pertama bukanlah operasi, melainkan salep kortikosteroid... lebih dari 80 persen."* → Kartu Kiri menyala, bar `> 80%` terisi Teal penuh.
  - `2:08` Saat VO: *"Sirkumsisi direkomendasikan kuat jika disertai komplikasi ISK berulang..."* → Panah menghubungkan ke Kartu Kanan; 4 pill indikasi muncul beruntun.
  - `2:17` Saat VO: *"...kecuali ada kontraindikasi seperti infeksi akut, hipospadia, atau buried penis."* → Strip Navy bawah meluncur masuk rapi.
- **Sitasi Mikro di Layar:** `Sumber: Panduan Tatalaksana Urologi Pediatrik IAUI Edisi 4 (2022, Bab 16 hal. 181–182)` (`Poppins 500 24px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`2:22.0`):** Gelombang bunyi lembut menyapu dari tepi kanan (*soundwave curtain wipe*) membuka panggung gelap **Navy-900 `#0F1A30`** untuk Bagian 3 (`s06`).
- **Cue Musik & SFX:** BGM *swell* tipis di `2:22` menandai pindah bab Urologi → Jalan Napas; `sfx-wood-tick` pada 4 pill indikasi.

### `s06` — Laringomalasia & Koordinasi Hisap–Telan–Napas (StatPearls 2024)
- **Timing & Durasi + Act/Beat:** `2:23–2:54` (`31s`) · Act 3: Jalan Napas & Menelan · Beat: Definisi *stridor* & laringomalasia, penenangan kasus ringan (*watchful waiting*), dan mekanisme kelelahan makan pada kasus berat.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 gelombang konsentris Star Yellow `#FCBF10` (`opacity: 0.14`) & Teal `#12977A` (`opacity: 0.16`) + Lapis 3 dot-grid tipis.
- **Komposisi Layar:** Teks hantu `"STRIDOR"` (`Fredoka 700 260px`, `opacity: 0.06`). Atas: pita gelombang audio *stridor* + *slab pill* miring `-2deg` Yellow `"LARINGOMALASIA · Penyebab Tersering Stridor Bayi"`. Bawah 2 kolom: Kiri kartu hijau lega (`Mayoritas Kasus Ringan → Cukup Observasi Berkala`); Kanan diagram 3 roda gigi `svg-stridor-gears` (`HISAP` · `TELAN` · `NAPAS`).
- **Visual Hero:**
  - Gelombang sinus lembut Kuning berdenyut pelan mengikuti irama napas.
  - Kartu Kiri (Teal-100 `#D5F1E8`, teks Navy): `"Mayoritas Ringan Terisolasi"` → `"BB naik baik · Cukup observasi berkala (watchful waiting) & membaik seiring tumbuh"`.
  - Kartu Kanan (Coral-tint gelap): 3 roda gigi geometris `HISAP`, `TELAN`, `NAPAS` berputar serasi, lalu saat VO menyebut *"kasus berat"*, roda `NAPAS` membesar menyala Coral (`Kerja Napas ↑ · Kalori Terkuras`) sehingga `HISAP & TELAN` melambat → pill `"Bayi Memilih Bernapas Dibanding Makan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:24` Saat VO: *"Ketiga, laringomalasia... penyebab tersering stridor..."* → Gelombang *stridor* & *slab pill* kuning masuk.
  - `2:33` Saat VO: *"Menurut StatPearls 2024, mayoritas kasus ringan terisolasi cukup observasi berkala..."* → Kartu Kiri Teal menyala terang & menenangkan.
  - `2:42` Saat VO: *"Namun pada kasus berat, kerja napas naik tajam... koordinasi hisap, telan, dan napas terganggu..."* → Roda gigi kanan membesar pada `NAPAS` dan menampilkan pesan prioritas bernapas.
- **Sitasi Mikro di Layar:** `Sumber: Klinginsmith, Winters & Goldman — StatPearls (2024, NBK544266)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift melayang mengikuti roda gigi. **Transisi keluar (`2:53.0`):** Gelombang *stridor* memanjang dan melengkung ke bawah membentuk tepi corong populasi (*funnel morph*) di atas panggung terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-gentle-breath-wave` sangat halus di `2:25`; `sfx-glass-ping` pada kartu ringan lega.

### `s07` — Membaca Studi *Silent Aspiration* (Irace 2019) Secara Proporsional
- **Timing & Durasi + Act/Beat:** `2:54–3:31` (`37s`) · Act 3 · Beat: Kalibrasi wajib proporsional — `35,9%` (`142 / 395`) subkelompok rujukan tersier bergejala berulang → `90,1%`, `42,3%`, `98,3%` *silent aspiration* (tanpa batuk) + faktor risiko.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Star Yellow `#FFF2C7` (kiri) + Lapis 3 dot-grid Slate halus.
- **Komposisi Layar:** Teks hantu `"35,9% · n=142"` (`Fredoka 700 210px`, `tabular-nums`, `#1A2744`, `opacity: 0.05`). Layout 2 panel persis adaptasi crisp dari `<Diagram>` MDX 2.4 (tanpa left-border stripe):
  - **Panel Kiri (`42%`, Kartu Putih + Chip Kuning):** Corong Populasi `395 Pasien Laringomalasia (RS Rujukan Tersier)` → menyempit ke **`142 Pasien (35,9%)`** berlabel `"Keluhan Napas & Makan Berulang → Dirujuk Uji Menelan (MBS)"` + stempel tegas Teal-Navy **`"BUKAN Semua Bayi Laringomalasia Ringan!"`**.
  - **Panel Kanan (`54%`, Kartu Gelap Navy `#1A2744`):** 3 Grafik Batang Horizontal `tabular-nums` + 3 chip faktor risiko bawah (`Prematur +15%`, `Kejang +11%`, `Celah Laring +8%`):
    - Batang 1 (Star Yellow `#FCBF10`): **`90,1%`** — `Disfungsi Menelan (128 / 142)`
    - Batang 2 (Coral `#FF5757`): **`42,3%`** — `Aspirasi Teridentifikasi (60 / 142)`
    - Batang 3 (Alert Crimson `#D93B3B`): **`98,3%`** — `Silent Aspiration dari yg Aspirasi (59 / 60 · TANPA Batuk!)`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:56` Saat VO: *"dari 395 pasien laringomalasia, hanya 35,9 persen atau 142 pasien..."* → Panel Kiri terbuka penuh terlebih dahulu; corong menyaring `395 → 142 (35,9%)` sebelum grafik batang kanan menyala!
  - `3:08` Saat VO: *"Khusus di subkelompok bergejala berulang itu ditemukan 90,1 persen... 42,3 persen... 98,3 persen... silent aspiration tanpa batuk..."* → Tiga batang grafik di Panel Kanan terisi satu per satu (`stagger 0.45s`, `power3.out`), badge `"TANPA Batuk Tampak"` menyala jelas.
  - `3:21` Saat VO: *"...risiko lebih tinggi bila prematur, kejang, atau celah laring."* → 3 chip faktor risiko meluncur di bawah batang.
  - `3:26` Saat VO: *"Ingat, itu bukan angka semua bayi laringomalasia ringan."* → Stempel miring `-2deg` Teal `"≠ Semua Laringomalasia Ringan"` di kiri membesar tegas (`scale 1.0 → 1.06 → 1.0`).
- **Sitasi Mikro di Layar:** `Sumber: Irace et al., JAMA Otolaryngol Head Neck Surg (2019, n=142/395 rujukan tersier) · StatPearls (2024)` (`Poppins 500 23px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan → kembali ke penegasan kiri. **Transisi keluar (`3:30.0`):** Panel Navy kanan terbelah ke tepi (*sideways curtain split*) membuka panggung **Deep Teal `#0E7C64`** untuk `s08`.
- **Cue Musik & SFX:** BGM `-18 dB` jernih; `sfx-wood-tick` 3 kali pada 3 batang; `sfx-glass-ping` pada stempel anti-panik.

### `s08` — Observasi Tenang di Rumah & Bekal Kontrol
- **Timing & Durasi + Act/Beat:** `3:31–3:50` (`19s`) · Act 4: Observasi Aman & Penutup Bagian A · Beat: 4 langkah praktis di rumah sebelum bertemu dokter.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint dot-grid putih (`opacity: 0.08`) + Lapis 3 halo `#12977A`.
- **Komposisi Layar:** Teks hantu `"OBSERVASI"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Grid 2×2 kartu putih bersih (`rx: 20px`, tanpa left-border stripe) dengan chip lingkaran Teal-100 (`Thermometer`, `HeartHandshake`, `Video`, `BookOpen`) + `illo-journal.svg` kecil di header.
- **Visual Hero:** 4 kartu langkah konkret:
  1. `"Catat Demam Tanpa Batuk/Pilek & Popok Basah"`
  2. `"Bersihkan Genital Lembut dari Luar · Tanpa Tarik Kulup"`
  3. `"Rekam Video 15–30 Detik Stridor / Cepat Lelah Makan"`
  4. `"Bawa Buku KIA & Grafik Pertumbuhan Saat Kontrol"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:31`–`3:48`: Keempat kartu menyala beruntun searah baca (`1 → 2 → 3 → 4`) tepat mengikuti ritme VO.
- **Sitasi Mikro di Layar:** `Adaptasi Edukasi Klinis IDAI (2015) · IAUI (2022) · StatPearls (2024)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`3:49.0`):** Tirai Alert Crimson `#B82B2B` menyapu naik dari dasar layar (*bottom-up curtain sweep*) ke `s09`.
- **Cue Musik & SFX:** BGM `-17 dB` → *crossfade* ke *low pad* di `3:49`; `sfx-wood-tick` 4 kali.

### `s09` — Kapan Harus ke Dokter / IGD? (Alert Crimson)
- **Timing & Durasi + Act/Beat:** `3:50–4:21` (`31s`) · Act 4 · Beat: Pemisahan sangat jelas antara **Jadwalkan Segera ke Sp.A** (3 klaster: ISK, Fimosis, Stridor) vs **SEGERA KE IGD** (Parafimosis & Gawat Napas).
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette `#8E1F1F` + Lapis 3 dot-grid putih `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"CEK SEGERA"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Atas (`54%`): 3 kartu putih sejajar berheader `"SEGERA KE DOKTER SPESIALIS ANAK"` (`ISK < 1 Thn`, `Keluhan Fimosis`, `Stridor + Makan Terganggu`). Bawah (`36%`): 1 blok tegas `#FDECEC` berchip `Siren` Crimson **`"SEGERA KE IGD · GAWAT DARURAT"`** dengan 2 pilar besar (`Parafimosis · Kulup Terjepit Tak Bisa Kembali` & `Sesak Berat · Tarikan Dada/Leher · Napas Cepat · Bibir Kebiruan`). Zero left-border stripe!
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:51`–`4:08`: 3 kartu Sp.A atas masuk berurutan (`stagger 0.45s`) saat masing-masing kondisi (ISK, fimosis, stridor) disebut VO.
  - `4:10` Saat VO: *"Segera ke IGD jika kulup terjepit... parafimosis, atau tampak tarikan cekungan dada..."* → Blok IGD bawah terbuka tegas dengan dua pill gawat darurat menyala.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2015) · IAUI (2022) · StatPearls (2024) · Irace et al. (2019)` (`Poppins 500 24px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil berwibawa (`scale 1.0 → 1.015`). **Transisi keluar (`4:20.0`):** Blok atas-bawah melipat horizontal (*book-close wipe*) membuka panggung terang hangat **Off-white `#F6F7F4`** untuk rekap Bagian A `s10`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` saat masuk `3:50`; *warm low piano pad* `-19 dB`.

### `s10` — Rekap Babak Medis Modul 2 Bagian A (`2.1–2.4`)
- **Timing & Durasi + Act/Beat:** `4:21–4:33` (`12s`) · Act 4 · Beat: Memberi rasa tuntas & lega bahwa seluruh penyaringan medis Bagian A telah selesai dipelajari.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Teal-100 `#D5F1E8` & Yellow-100 `#FFF2C7` + Lapis 3 3 aksen confetti geometris KidoMido.
- **Komposisi Layar:** Teks hantu `"BAGIAN A"` (`Fredoka 700 260px`, `#1A2744`, `opacity: 0.05`). Tengah: `svg-modul2a-quad-recap` — 4 kartu bersih sejajar dengan chip centang Teal (`CheckCircle2` Lucide 2px: `2.1 ADB & Ghrelin`, `2.2 APSS & Konstipasi`, `2.3 GERD & Susu`, `2.4 ISK, Fimosis & Laringomalasia`) di bawah *slab pill* miring `-2deg` Teal `"BABAK MEDIS MODUL 2 BAGIAN A · TUNTAS"`.
- **Visual Hero:** 4 kartu rekap + ikon `illo-puzzle.svg` menyatu rapi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:22`–`4:31`: Keempat kartu centang menyala cepat berurutan tepat saat masing-masing pasangan topik diucapkan VO!
- **Sitasi Mikro di Layar:** `Rekap Modul 2 Bagian A (Lesson 2.1–2.4) · KidoMido Course Anti-GTM` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Zoom meluas lembut. **Transisi keluar (`4:32.0`):** Keempat kartu berputar **3D flip (`rotateY 0 → 180deg`)** menyatu membuka panggung gelap **Navy `#1A2744`** untuk `s11`.
- **Cue Musik & SFX:** BGM penuh kembali hangat `-16 dB`; 4 klik lembut + `sfx-warm-chime` di `4:31`.

### `s11` — Penutup & Jembatan ke Lesson 2.5 (Bagian B: 11 Pemicu Non-Medis)
- **Timing & Durasi + Act/Beat:** `4:33–4:47` (`14s`) · Act 4 · Beat: Transisi mulus ke Modul 2 Bagian B (`Lesson 2.5`) + CTA ceklis & kuis.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow Teal `#12977A` & Star Yellow `#FCBF10` + Lapis 3 aksen confetti tipis.
- **Komposisi Layar:** Teks hantu `"2.5 NEXT"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah atas: `logo-mark.svg` + pertanyaan kinetik `"Medis Bersih? Saatnya Cek Pemicu Harian di Rumah!"`. Bawah: kartu preview **`Lesson 2.5 · Matriks 11 Pemicu Non-Medis`** (4 chip klaster: `Menu`, `Oral`, `Jadwal`, `Emosi`) + satu tombol CTA primer Teal `"Lengkapi Ceklis Observasi & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:34` Saat VO: *"Bila pemeriksaan medis bersih..."* → Pertanyaan kinetik muncul cerah.
  - `4:38` Saat VO: *"Di Lesson 2.5 kita masuk Bagian B: membedah 11 pemicu non-medis."* → Kartu preview dengan angka besar `11` Star Yellow *pop*.
  - `4:43` Saat VO: *"Yuk lengkapi ceklis observasi dan kuis di bawah!"* → Tombol CTA Teal berdenyut halus sekali.
- **Sitasi Mikro di Layar:** `—` (Penutup & jembatan ke Lesson 2.5).
- **Gerak Kamera & Transisi Morfik:** Drift melayang tenang; tahan frame bersih 1,5 detik.
- **Cue Musik & SFX:** BGM *swell* `-10 dB` dan *fade out* halus di `4:46`; `sfx-warm-chime` di `4:38`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-04`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Bakteri tersering ISK anak: *Escherichia coli* (**`60–80%`**); gejala samar bayi **`1 bulan–1 tahun`**: demam tanpa batuk-pilek, nafsu makan turun, cengeng, kolik, muntah, diare, kuning, BB turun/gagal tumbuh | 100% cocok | Pardede / **IDAI (2015)** — `edukasi_klinis`; **IAUI Edisi 4 (2022, Bab 7 hal. 71)** — `pedoman` |
| Konfirmasi ISK via **urinalisis & kultur urine steril** (bukan asal kantong tempel karena positif palsu tinggi) + eksklusi konstipasi/BBD (Rekomendasi Kuat LE 3) | 100% cocok | **IDAI (2015)**; **IAUI Edisi 4 (2022, Bab 7 hal. 79 & 81)** — `pedoman` |
| **Fimosis primer bersifat fisiologis**: retraksi kulup terjadi pada **`~50%`** usia 1 tahun → **`~89%`** usia 3 tahun (`8%` fimosis usia 6–7 thn; `1%` usia 16–18 thn); **DILARANG menarik paksa** adhesi asimtomatik (risiko skar & parafimosis) | 100% cocok | **IAUI Edisi 4 (2022, Bab 16 hal. 178–179 & 182)** — `pedoman` |
| Terapi lini pertama fimosis primer simtomatik: **salep/krim kortikosteroid** (keberhasilan **`> 80%`**, LE 1b Kuat); **sirkumsisi direkomendasikan kuat (LE 2b)** bila disertai ISK berulang &/atau kelainan saluran kemih, *ballooning*, gagal steroid, atau skar; kontraindikasi: infeksi akut, hipospadia, *buried penis* | 100% cocok | **IAUI Edisi 4 (2022, Bab 16 hal. 181–182)** — `pedoman` |
| Laringomalasia = penyebab tersering *stridor* pada bayi; **mayoritas kasus ringan terisolasi cukup observasi (*watchful waiting*)**; kasus berat naikkan kerja napas, kuras kalori, ganggu koordinasi hisap–telan–napas | 100% cocok | Klinginsmith, Winters & Goldman, **StatPearls (2024, `NBK544266`)** — `edukasi_klinis` |
| **Irace et al. (2019)**: hanya **`35,9%` (`142 / 395`)** pasien laringomalasia di RS rujukan tersier dengan keluhan napas/makan berulang yang dirujuk MBS → di subkelompok inilah ditemukan **`90,1%`** disfungsi menelan (`128/142`), **`42,3%`** aspirasi (`60/142`), dan **`98,3%`** *silent aspiration* (`59/60`, tanpa batuk); faktor risiko tambahan: prematur (`+15%`), kejang (`+11%`), *laryngeal cleft* (`+8%`) | 100% cocok | **Irace et al., *JAMA Otolaryngol Head Neck Surg* (2019, PMID `30589926`)** — `observasional` |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-4`)
1. **DILARANG menggeneralisasi angka `90,1%` / `42,3%` / `98,3%` (Irace et al., 2019) ke semua bayi dengan laringomalasia ringan:** Wajib selalu mendahulukan konteks **`35,9%` (`142 / 395`) subkelompok rujukan tersier dengan keluhan napas dan/atau makan berulang**, dan wajib menegaskan mayoritas laringomalasia ringan terisolasi cukup observasi berkala (StatPearls 2024).
2. **DILARANG menyarankan menarik paksa kulup bayi atau memicu kepanikan sirkumsisi dini tanpa indikasi:** Wajib tegaskan fimosis primer bayi itu **fisiologis (`~50%` di 1 thn, `~89%` di 3 thn)**, terapi lini pertama bila bergejala adalah **salep kortikosteroid (`> 80%`)**, dan sirkumsisi hanya bila ada indikasi medis seperti **ISK berulang / kelainan saluran kemih** (IAUI 2022).
3. **DILARANG menampilkan gambar anatomi genital atau organ dalam menakutkan/gore** — seluruh penjelasan fimosis dan laringomalasia wajib memakai grafik data, kurva usia, gelombang *stridor*, dan roda gigi geometris.
4. **DILARANG menyarankan orang tua memberi antibiotik atau salep kortikosteroid bebas tanpa pemeriksaan dan resep dokter**, serta jangan menunda evaluasi demam tanpa sebab jelas pada bayi `< 1 tahun`.
5. **DILARANG menyebut merek komersial** (merek antibiotik/salep/popok/susu) dan **DILARANG menampilkan wajah manusia, maskot, emoji, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-4.jpg`)
- **Stage:** Navy `#0F1A30` dengan radial glow Teal `#12977A` (kanan) & Star Yellow `#FCBF10` (kiri) + dot-grid halus.
- **Komposisi:**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `"MODUL 2 · LESSON 2.4"` + `logo-mark.svg` kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 78px`, putih): **"Gejala Medis Samar"** / **"Di Luar Saluran Cerna"** (3 pill kecil di bawahnya: `"ISK Bayi"`, `"Fimosis"`, `"Laringomalasia"`).
  - Kanan: Komposisi flat-vector bersih — radar detektif Teal melingkari 3 ikon Lucide (`Thermometer`, `TrendingUp`, `Wind`) + badge putih `"IDAI · IAUI 2022 · StatPearls"`.
  - **Aturan Keras:** Nol wajah manusia, nol anatomi genital, nol maskot/emoji, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-04-isk-fimosis-laringomalasia.mdx`

| Lokasi di `02-04-isk-fimosis-laringomalasia.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Bagian 1: Infeksi Saluran Kemih (ISK) Samar...` | `<Timestamp t="0:47" label="Lihat beda gejala ISK samar bayi vs anak lebih besar" />` | `s03` — Komparasi gejala ISK & kultur urine steril |
| Di bawah heading `## Bagian 2: Fimosis Primer — Fisiologis pada Bayi...` | `<Timestamp t="1:25" label="Lihat kurva retraksi alami 50%→89% & larangan tarik paksa" />` | `s04` — Kurva fisiologis IAUI 2022 & risiko parafimosis |
| Di dekat poin 3 & 4 (Salep Kortikosteroid & Sirkumsisi) | `<Timestamp t="1:57" label="Alur lini pertama salep steroid (>80%) & indikasi sirkumsisi" />` | `s05` — Tangga keputusan IAUI 2022 + kontraindikasi |
| Di bawah heading `## Bagian 3: Laringomalasia, Kerja Napas & Silent Aspiration` | `<Timestamp t="2:23" label="Mekanisme stridor & koordinasi hisap–telan–napas" />` | `s06` — Roda gigi *hisap–telan–napas* & kasus ringan |
| Di bawah heading `### Membaca Data Studi Silent Aspiration (Irace et al., 2019)...` | `<Timestamp t="2:54" label="Lihat corong populasi 35,9% (142/395) agar tidak salah paham" />` | `s07` — Corong populasi & 3 batang *silent aspiration* |
| Di dalam / tepat sebelum `<Callout type="doctor">` | `<Timestamp t="3:50" label="Beda tanda kontrol Sp.A vs segera ke IGD" />` | `s09` — Layar Alert Crimson Sp.A vs IGD |
