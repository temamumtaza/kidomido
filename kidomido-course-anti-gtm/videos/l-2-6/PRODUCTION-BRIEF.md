# Production Brief — Lesson 2.6: Akar Medis Tersering — Anemia Defisiensi Besi (ADB) & Saluran Cerna (APSS, Konstipasi, GERD) (`videos/l-2-6/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.6 — Akar Medis Tersering: Anemia Defisiensi Besi (ADB) & Saluran Cerna (APSS, Konstipasi, GERD)** untuk Kursus Anti-GTM KidoMido (babak skrining medis ringkas anti-panik Modul 2 setelah 5 lesson non-medis `2.1`–`2.5`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-6` · `videos/l-2-6/` (Output: `public/videos/l-2-6.mp4`, `l-2-6.jpg`, `l-2-6.vtt`) |
| **Judul & Subjudul** | **Akar Medis Tersering: Anemia Defisiensi Besi (ADB) & Saluran Cerna (APSS, Konstipasi, GERD)** — *Skrining tenang 4 kondisi medis tersering yang menyamar sebagai GTM: petunjuk di rumah dan kapan ke Sp.A* |
| **Sumber MDX & Evidence** | `content/modul-02/02-06-akar-medis-adb-saluran-cerna.mdx` · `research/modul-02-evidence.md` (`M2-C01`–`M2-C05`, rujukan silang `M2-C06` / Lesson 2.3 & `M4-C03` mBSFS-C) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:54** (`294 detik` termasuk jeda transisi morfik ~0,6–0,9s/scene; kisaran bicara efektif `4:44–4:54`, sesuai target `4:40–4:55` & frontmatter `4:45`) |
| **Jumlah Kata VO & Ritme** | **629 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **11 Scene** (`s01` s.d. `s11`, 4 Act) |
| **Arc Emosi** | Hangat empatik menyambung 5 lesson non-medis (jadwal rapi tapi tetap lesu? Jangan panik!) → Skrining medis tenang & jujur membaca data (ADB 3 survei + *ghrelin* pediatrik) → Rem anti-overdiagnosis (APSS `48–72 jam` vs ESPGHAN 2024) → Momen "aha!" saluran cerna (Rome IV `≥ 1 bln`, *stool withholding*, mBSFS-C 5 tipe) → Melegakan (*happy spitter* vs GERD + rujuk balik Lesson 2.3) → Praktis & tegas anti-panik (Bekal 7 hari + Alert Crimson IGD/Sp.A) → Tenang lanjut ke Lesson 2.7 |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy (Panggung Gelap & Teks Utama):** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal (Solusi, Besi Heme, Skrining Tenang, CTA Tunggal):** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral (Sorotan Masalah Dosis Terkontrol):** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow (Sorotan Data, *Ghrelin*, Timeline `48–72 jam`, Catatan Kritis):** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate (Data Ilmiah, Sitasi, Sekunder):** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s10` Kapan Harus ke IGD / Dokter):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD` (garis halus)

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka Statistik:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `font-variant-numeric: tabular-nums` pada seluruh persentase, kadar Hb, jam, durasi, tipe feses, dan `n` (`48,1%`, `64,8%`, `38,5%`, `23,8%`, `< 10,5`, `< 11,0 g/dL`, `n = 19`, `30 vs 28`, `48–72 jam`, `~25%`, `2–4 minggu`, `90–95%`, `≥ 1 bulan`, `≤ 2×/mgg`, `Tipe 1–5`, `< 6 tahun`, `15–30 detik`).
- **Body / Label Instrumen / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`). Sitasi mikro di pojok bawah (`source_on_screen`) berukuran `23px–26px` dengan rasio kontras ≥ 4.5:1 (WCAG AA).
- **ATURAN VISUAL KERAS (TIDAK BOLEH DILANGGAR):**
  1. **TANPA maskot**, **TANPA wajah atau karakter manusia** (termasuk siluet wajah bayi/anak/dokter — jangan menggambar wajah pucat, anak mengejan, atau bayi muntah!), **TANPA emoji** di teks maupun ikon.
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu atau kotak peringatan — gunakan kartu membulat `18–28px`, chip ikon lingkaran tint-100 (`64×64px`), atau *slab pill* miring (`-2deg` s.d. `-3deg`).
  3. **NOL ilustrasi medis menyeramkan atau jorok** (tidak ada jarum suntik realistis, darah menetes, lambung terbakar gore, atau ilustrasi tinja realistis — gunakan tabung ukur geometris bersih, kapsul vektor hormon, bentuk geometris mBSFS-C persis `StoolScale.tsx`, dan ikon datar geometris!).

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (watermark halus pojok kanan-atas `opacity: 0.85` di `s01` & `s11`)
  - `public/brand/illo-bowl.svg` (ikon mangkuk MPASI di pusat kaca pembesar 4 pilar `s01`)
  - `public/brand/illo-potty.svg` (ikon aksen *toilet training* lembut di `s06`)
  - `public/brand/illo-journal.svg` (ikon catatan observasi 7 hari di `s09`)
- **Instrumen & Objek Flat-Vector SVG Custom (100% Geometris, `stroke-linecap: round`):**
  1. `svg-four-pillar-lens`: Mangkuk MPASI (`illo-bowl.svg`) di pusat dengan lensa detektif Teal `#12977A` memunculkan 4 sektor kondisi medis tersering (`1. ADB`, `2. APSS`, `3. Konstipasi`, `4. GERD`) (`s01`).
  2. `svg-medical-shield`: Perisai kesehatan datar Teal & Navy + simbol stetoskop minimalis Lucide 2px + 3 pill larangan mandiri Coral-100 (`s02`).
  3. `svg-adb-trend-and-stages`: Diagram dua panel adaptasi crisp dari `<Diagram>` MDX `02-06` — Panel Kiri grafik 3 survei nasional (`SKRT 2001 historis: 64,8% & 48,1%` → `Riskesdas 2018: 38,5%` → `SKI 2023: 23,8%` + pill batas Hb WHO 2024 + piktogram `≈ 1 dari 4 Balita`); Panel Kanan 3 tangki ringkas Stadium I–II–III (`Feritin` vs `Hb`) menunjukkan pucat baru muncul di Stadium III (`s03`).
  4. `svg-ghrelin-and-heme`: Neraca hormon datar (kapsul Star Yellow *Ghrelin* ↑ vs Slate *Leptin* ↓) + 2 mini kartu studi anak (`Kucuk 2019 · n=19` & `Dogan 2013 · 30 vs 28`) + pita Navy kejujuran bukti + strip bawah besi heme hewani, `+ Vit C`, palang teh/susu, & badge `Skrining ~12 Bln` (`s04`).
  5. `svg-apss-timeline-espghan`: Atas = garis waktu `0 Jam → 48–72 Jam (Lambat Non-IgE)` + chip gejala & `~16% GER`; Bawah = timbangan `OVERDIAGNOSIS > Underdiagnosis` (ESPGHAN 2024) + 3 kartu baku emas (`Lab ~25%` → `Eliminasi 2–4 Mgg` → `Wajib Provokasi Oral`) (`s05`).
  6. `svg-rome4-withholding-cycle`: Kiri = kalender `≥ 1 BULAN` (`90–95% Fungsional` · Rome IV) & siklus 4 simpul *Nyeri BAB → Stool Withholding → Early Satiety → GTM*; Kanan = kartu bongkar salah paham postur `"Bukan Mengejan → Sedang MENAHAN BAB!"` + chip bawah `"Jebakan Soiling & Risiko ISK (IAUI 2022)"` (`s06`).
  7. `svg-mbsfs-c-5types`: 5 kartu geometris bersih persis bahasa vektor `app/components/course/StoolScale.tsx` (`Tipe 1` s.d. `Tipe 5`, atribusi Lane et al., 2011) + banner putih tegas `"< 6 Tahun: Bunda/Ayah yang Mengamati & Mencatat (ICC = 0,85)"` (`s07`).
  8. `svg-ger-vs-gerd-nonpharm`: Atas = 2 kartu komparasi `GER Fisiologis (Happy Spitter)` (Teal-100) vs `GERD Pediatrik` (Coral + *Sandifer syndrome*) + pita Star Yellow `"Iritabilitas Tunggal ≠ GERD"`; Bawah = 3 anak tangga prioritas NASPGHAN/ESPGHAN 2018 (`1. Cegah Overfeeding ↔ Lesson 2.3` → `2. Uji Eliminasi Susu 2–4 Mgg` → `3. Obat Asam Bukan Lini 1`) (`s08`).
- **Ikon UI:** Lucide (`stroke-width: 2px`, bulat) di dalam chip lingkaran tint-100: `Search`, `ShieldCheck`, `BarChart3`, `Scale`, `Clock`, `CalendarDays`, `RotateCw`, `Eye`, `ClipboardList`, `SlidersHorizontal`, `Video`, `Siren`, `Stethoscope`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris (Voice Talent / TTS)

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **GTM / ADB / APSS** | *ge-te-em* / *a-de-be* / *a-pe-es-es* | Jelas tiap huruf, tidak terburu-buru |
| **SKRT / Riskesdas / SKI** | *es-ka-er-te* / *ris-kes-das* / *es-ka-i* | Natural, akrab untuk telinga Indonesia |
| **WHO / IDAI** | *we-ha-o* / *i-de-a-i* | Baku nasional |
| **Hemoglobin / Feritin** | *he-mo-glo-bin* / *fe-ri-tin* | Lembut, artikulasi jernih |
| **Ghrelin / Leptin** | *gre-lin* / *lep-tin* | Huruf *h* pada *ghrelin* tidak dibaca (*GRE-lin*) |
| **Kucuk / Dogan** | *ku-cuk* / *do-gan* | Halus, tidak kaku |
| **Heme** | *he-me* (konsisten sepanjang video) | Rekomendasi TTS Indonesia agar tidak tertukar kata "him" |
| **ESPGHAN / NASPGHAN** | *es-pe-gan* / *nas-pe-gan* | Konsisten sepanjang seri Modul 2 |
| **Overdiagnosis / Underdiagnosis** | *o-ver-di-ag-no-sis* / *an-der-di-ag-no-sis* | Artikulasi jelas di dua kata kontras |
| **Rome Empat (Rome IV)** | *rom em-pat* | Di `vo-script.txt` ditulis "Rome Empat" agar TTS tidak membaca "I-V" |
| **BAB** | *be-a-be* | Natural Indonesia |
| **Stool withholding** | *stul wit-hol-ding* | Jelas lalu langsung diikuti "alias menahan tinja" |
| **Soiling** | *soi-ling* | Jelas, disambung "mirip diare" |
| **ISK** | *i-es-ka* | Singkat, tegas |
| **mBSFS-C** | *em-be-es-ef-es-se* | Dieja tenang dan rata |
| **Lane** | *lein* | Halus |
| **GERD / Happy spitter** | *gerd* (bunyi *d* halus) / *he-pi spi-ter* | Hangat, terdengar melegakan pada *happy spitter* |
| **Sandifer syndrome** | *san-di-fer sin-drom* | Tenang, jelas |
| **Non-farmakologi** | *non-far-ma-ko-lo-gi* | Teratur tiap suku kata |
| **Overfeeding** | *o-ver-fi-ding* | Jelas, konsisten dengan Lesson 2.3 |
| **IGD** | *i-ge-de* | Tegas namun anti-panik |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Narator edukasi kesehatan anak yang hangat, tenang, berwibawa namun sangat empatik — terasa seperti dokter anak yang mengajak Bunda dan Ayah melakukan skrining terarah tanpa membuat cemas.
- **Sapaan Wajib:** **"Bunda dan Ayah"** di audio (`vo-script.txt`) dan **"Bunda/Ayah"** / **"Bunda dan Ayah"** di teks visual; menyebut anak sebagai **"si kecil"**. *(Dilarang keras memakai bentuk "Bun/Ayah", "Bun & Ayah", "Bun dan Ayah", atau "Bun, Ayah".)*
- **Tempo & Intonasi:** Rata-rata **`~130 WPM`** (`~2,18 kata/detik`), jeda napas `0,35–0,45 detik` antar-kalimat kunci dan `0,6–0,85 detik` antar-scene agar perpindahan 4 pilar medis terasa lega dan tidak padat-terburu.
- **Kunci Emosi Anti-Panik:** Saat menyebut `23,8%`, peringatan *overdiagnosis* ESPGHAN 2024, dan adegan Alert Crimson `s10`, turunkan pitch sedikit untuk ketegasan dan kejelasan, namun pertahankan warna suara hangat menenangkan.

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)
Pastikan Homebrew PATH aktif sebelum menjalankan perintah di root repo `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm`:

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-6/vo-script.txt \
  --out videos/l-2-6/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, tenang, empatik, dan berwibawa seperti edukator kesehatan anak terpercaya berbicara kepada Bunda dan Ayah. Ritme sedang sekitar 130 kata per menit, artikulasi jernih pada istilah medis (hemoglobin, ghrelin diucapkan gre-lin, leptin, heme diucapkan he-me, APSS, ESPGHAN dibaca es-pe-gan, NASPGHAN dibaca nas-pe-gan, overdiagnosis, underdiagnosis, Rome Empat, stool withholding dibaca stul wit-hol-ding, soiling, mBSFS-C dibaca em-be-es-ef-es-se, GERD, happy spitter, Sandifer syndrome, non-farmakologi, overfeeding). Beri jeda halus antar paragraf; nada menenangkan dan anti-panik termasuk pada bagian IGD dan Dokter Spesialis Anak."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav` / `.mp3`):**
  - **Genre & Mood:** *Warm Acoustic Minimalist Explainer* — *felt piano* lembut, petikan *marimba* kayu hangat, *pizzicato strings* tipis, dan bass bulat lembut (nuansa "skrining medis tenang & terarah").
  - **Tempo:** `92 BPM`, tangga nada mayor hangat (`C Major` / `G Major`), tanpa vokal, tanpa perkusi agresif.
  - **Ducking & Dinamika:**
    - `s01` (`0:00–0:03`): Intro di `-11 dB` lalu *duck* mulus ke **`-17 dB`** (`data-volume="0.19"`) saat VO masuk.
    - `s02–s09`: Stabil di **`-17` s.d. `-18 dB`** (`data-volume="0.18"`), *swell* tipis `+2,5 dB` selama `0,7s` pada pergantian pilar (`s04→s05`, `s05→s06`, `s07→s08`) agar 4 pilar terasa jelas batasnya.
    - `s10` (Alert Crimson — Kapan ke IGD / Sp.A): *Marimba* berhenti sejenak, menyisakan *warm low piano pad* & detak lembut stabil di `-19 dB` (`data-volume="0.14"`) — serius namun TIDAK horor.
    - `s11` (Penutup): Instrumen lengkap kembali hangat di `-16 dB`, lalu *swell* ke `-10 dB` dan *fade out* bersih pada `1,5` detik terakhir.
- **Palet SFX Mikro Halus (`-20` s.d. `-24 dB`, zero SFX kartun):**
  - `sfx-soft-whoosh`: sapuan udara halus untuk transisi morfik.
  - `sfx-wood-tick`: klik kayu marimba lembut setiap angka survei, kartu pilar, atau tipe mBSFS-C muncul.
  - `sfx-glass-ping`: denting kaca lembut saat kaca pembesar, stempel `"MENAHAN BAB"`, atau badge rujuk balik `Lesson 2.3` terkunci.
  - `sfx-scale-shift`: pergeseran lembut untuk neraca *ghrelin–leptin* (`s04`) dan timbangan *overdiagnosis* (`s05`).
  - `sfx-crimson-pulse`: dua ketukan bass hangat rendah (*double low thump*, bukan sirene) saat masuk `s10`.
  - `sfx-warm-chime`: akor lembut penutup `s11`.

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** Teks narasi di bawah ini 100% identik kata-per-kata dengan `videos/l-2-6/vo-script.txt` (**629 kata**, `~4:54`; anotasi `[...]` dan bold `**...**` hanya untuk arahan sutradara & *kinetic word-sync*).

### [s01 · 0:00–0:22] Pembuka — Dari Meja Makan Rapi ke Skrining Medis Tenang
[hangat, empatik, menyambung perjalanan 5 lesson non-medis]
Bunda dan Ayah, di **Lesson 2.1 sampai 2.5** kita sudah menata jadwal, susu, suasana, tekstur, dan gigi. [jeda 0.35s] Bila semua rapi namun si kecil tetap **lesu** atau tak berselera, mari skrining tenang **empat kondisi medis tersering**: **Anemia Defisiensi Besi**, **Alergi Protein Susu Sapi**, **konstipasi fungsional**, dan **GERD**.

### [s02 · 0:22–0:39] Catatan Medis Penting (Anti-Self-Medication)
[tenang, jernih, penuh tanggung jawab]
**Catatan medis penting** dulu. Materi ini **edukatif** untuk observasi terarah, **bukan pengganti** Dokter Spesialis Anak. [jeda 0.35s] [tegas lembut] Jangan memberi **suplemen zat besi dosis terapi**, **pantang susu berkepanjangan**, atau memberi **obat pencahar** maupun **penekan asam lambung** tanpa resep dokter.

### [s03 · 0:39–1:20] Pilar 1A: ADB — Tren Jujur Data Nasional & Gejala Samar Sebelum Pucat
[informatif, jernih, teliti membaca angka survei]
Pilar pertama, **Anemia Defisiensi Besi**. Angka **48,1 persen** balita dan **64,8 persen** bayi 6 sampai 12 bulan adalah **data historis SKRT 2001**. [jeda 0.35s] Survei Kemenkes terbaru mencatat **anemia semua penyebab** **38,5 persen** di **Riskesdas 2018** dan **23,8 persen**, **hampir satu dari empat balita**, di **SKI 2023** memakai batas hemoglobin **WHO 2024** di bawah **10,5 gram per desiliter** usia 6 sampai 23 bulan dan **11,0** usia 24 sampai 59 bulan. [jeda 0.4s] Menurut **IDAI 2016**, **pucat baru tampak di Stadium Tiga**; gejala awalnya samar: **rewel**, **lesu**, **cepat lelah**, dan **nafsu makan turun**.

### [s04 · 1:20–1:55] Pilar 1B: Hormon Lapar *Ghrelin* Anak & Pencegahan Besi Heme
[penasaran ilmiah ramah, lalu jujur transparan & praktis di dapur]
Dua studi anak, **Kucuk 2019** pada **19 batita** dan **Dogan 2013** pada **30 anak anemia** versus **28 kontrol**, menemukan terapi besi oral tiga bulan berkaitan dengan naiknya hormon lapar **ghrelin**, plus **leptin** turun dan kalori naik pada Kucuk. [jeda 0.35s] [jujur, tenang] **Sampelnya kecil** dan bukan uji acak besar, namun menangani anemia bersama dokter membantu **memulihkan nafsu makan** dan **kejar tumbuh**. [jeda 0.35s] [praktis, hangat] Di dapur, rutinkan **besi heme hewani** plus **vitamin C**, hindari **teh**, pisahkan **susu**, dan diskusikan **skrining usia 12 bulan**.

### [s05 · 1:55–2:31] Pilar 2: APSS Saluran Cerna (`48–72 Jam`) & Peringatan *Overdiagnosis* ESPGHAN 2024
[runtut jelas pada jeda waktu, lalu mengerem kepanikan secara bijak]
Pilar kedua, **Alergi Protein Susu Sapi** atau **APSS**. Menurut **IDAI 2013**, gejala saluran cernanya kerap **lambat 48 sampai 72 jam**: kolik berat, muntah, tinja berlendir darah, diare lebih dari **14 hari**, sembelit, atau mirip refluks. [jeda 0.35s] [bijak, menenangkan] Namun **ESPGHAN 2024** memperingatkan **overdiagnosis** jauh lebih sering daripada **underdiagnosis**. Rewel tunggal bukan bukti alergi, dan pantang mandiri merugikan gizi. [jeda 0.35s] Karena tes lab hanya positif sekitar **25 persen** kasus, baku emasnya adalah **eliminasi 2 sampai 4 minggu** diikuti **provokasi oral** bersama dokter.

### [s06 · 2:31–3:01] Pilar 3A: Konstipasi Fungsional (Rome IV `≥ 1 Bulan`) & Siklus *Stool Withholding*
[segar terstruktur, lalu momen "aha!" yang hangat]
Pilar ketiga, **konstipasi fungsional**, mencakup **90 sampai 95 persen** sembelit anak. Kriteria **Rome Empat** mengevaluasi mulai durasi **minimal satu bulan**, seperti **BAB dua kali seminggu atau kurang** dan tinja keras nyeri. [jeda 0.35s] [penekanan "aha!"] Hati-hati: saat batita **berjinjit**, **menyilangkan kaki**, atau **sembunyi di pojok**, ia **bukan mengejan**, melainkan **stool withholding** alias **menahan tinja** karena takut sakit. [jeda 0.35s] Akibatnya perut **cepat kenyang**, muncul rembesan **soiling** mirip diare, serta **risiko ISK**.

### [s07 · 3:01–3:21] Pilar 3B: Skala mBSFS-C (5 Tipe Anak) & Pengamatan Orang Tua (`< 6 Tahun`)
[praktis, membimbing dengan jelas]
Catat konsistensi feses memakai skala **lima tipe** anak **mBSFS-C** dari **Lane 2011**: **Tipe Satu dan Dua** keras konstipasi, **Tipe Tiga** ideal, **Tipe Empat** sangat lunak, **Tipe Lima** cair. [jeda 0.35s] [penekanan lembut] Untuk anak **di bawah 6 tahun**, **Bunda dan Ayah** yang mengamati langsung lalu mencatat tipenya.

### [s08 · 3:21–3:54] Pilar 4: Gumoh Normal (*Happy Spitter*) vs GERD & Rujuk Balik Lesson 2.3
[melegakan, lalu terstruktur menghubungkan Lesson 2.3]
Pilar keempat, bedakan **gumoh normal** dari **GERD** menurut **NASPGHAN dan ESPGHAN 2018**. Bayi gumoh yang ceria dengan berat badan baik adalah **happy spitter** fisiologis. [jeda 0.35s] **GERD** dicurigai bila ada penolakan makan, **Sandifer syndrome** atau melengkungkan punggung kaku akibat nyeri, nyeri menelan, anemia, atau gagal tumbuh; **rewel tunggal jarang berarti GERD**. [jeda 0.35s] Utamakan **non-farmakologi dulu** sebelum obat asam: cegah **overfeeding susu** sesuai **Lesson 2.3**, lalu pertimbangkan **eliminasi susu 2 sampai 4 minggu** bersama dokter.

### [s09 · 3:54–4:08] Bekal Observasi Tenang 7 Hari Sebelum Konsultasi
[ringan, membumi, memberdayakan]
Siapkan **bekal konsultasi 7 hari**: **lauk hewani**, **log susu 0 sampai 72 jam** tanpa pantang ekstrem sendiri, **skor mBSFS-C**, **video 15 sampai 30 detik** saat melengkung menelan, dan **Buku KIA**.

### [s10 · 4:08–4:35] Kapan Harus ke IGD / Dokter Spesialis Anak? (Alert Crimson)
[waspada tegas namun anti-panik, bedakan jelas IGD vs jadwal Sp.A]
**Segera ke IGD** bila muncul **alergi berat akut** seperti bengkak bibir, biduran menyeluruh, mengi, sesak, atau lemas mendadak, serta **muntah hijau empedu**, **muntah menyemprot kuat** di bawah dua bulan, atau **muntah darah**. [jeda 0.4s] Ke **Dokter Spesialis Anak** bila **lesu**, **berat badan turun**, **pucat**, diare lebih dari **14 hari** atau berdarah, sembelit **minimal satu bulan**, **soiling**, atau **Sandifer syndrome**.

### [s11 · 4:35–4:54] Penutup & Jembatan ke Lesson 2.7
[hangat, lega, menyemangati menuju penutup Modul 2]
**Empat kondisi darah dan saluran cerna** sudah tuntas dipetakan. [jeda 0.35s] Jika pencernaan aman namun muncul **demam tanpa batuk pilek** atau **napas berbunyi halus**, mari lanjut ke **Lesson 2.7** membahas **ISK**, **fimosis**, dan **laringomalasia**. Yuk coba skala **mBSFS-C** dan kuis di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

### `s01` — Pembuka: Dari Meja Makan Rapi ke Skrining Medis Tenang
- **Timing & Durasi + Act/Beat:** `0:00–0:22` (`22s`) · Act 1: Kacamata Skrining Medis Tenang · Beat: Jembatan dari 5 lesson non-medis (`2.1`–`2.5`) ke 4 kondisi medis tersering.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 *radial mesh bloom* Teal `#12977A` (`opacity: 0.22`, kiri-atas) & Coral `#FF5757` (`opacity: 0.14`, kanan-bawah) + Lapis 3 dot-grid Slate `rgba(232,235,242,0.06)` (spacing `36px`).
- **Komposisi Layar (`1920×1080`, safe area `120px/88px`):** Teks hantu `"02.6 · MEDIS"` (`Fredoka 700 250px`, `opacity: 0.06`, tengah-atas). Logo mark KidoMido (`44×44px`) di pojok kanan-atas. Kiri (`x: 160–820`): hero `svg-four-pillar-lens`. Kanan (`x: 900–1780`): *slab pill* miring `-2deg` Teal `"MODUL 2 · SKRINING MEDIS TENANG"` + 4 pill besar bernomor (`1. ADB`, `2. APSS`, `3. Konstipasi`, `4. GERD`).
- **Visual Hero:** `svg-four-pillar-lens` — mangkuk MPASI datar (`illo-bowl.svg`) dikelilingi 5 centang kecil redup (`2.1–2.5 Rapi`), lalu lensa kaca pembesar berbingkai Teal `#12977A` meluncur mengunci dan memancarkan 4 sektor warna lembut (`Coral-100`, `Yellow-100`, `Slate-100`, `Teal-100`). **Nol wajah manusia/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:00` Saat VO: *"...di Lesson 2.1 sampai 2.5 kita sudah menata jadwal, susu..."* → 5 chip centang `2.1–2.5` melingkar menyala lembut di sekitar mangkuk.
  - `0:08` Saat VO: *"...namun si kecil tetap lesu atau tak berselera..."* → Kaca pembesar Teal meluncur mengunci di atas mangkuk (`back.out(1.4)`).
  - `0:13` Saat VO: *"...empat kondisi medis tersering: Anemia Defisiensi Besi, Alergi Protein Susu Sapi, konstipasi fungsional, dan GERD."* → 4 kartu pilar di kanan muncul berurutan tepat per frasa (`stagger 0.45s`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `—` (Pembuka Lesson 2.6 · Babak Medis Modul 2).
- **Gerak Kamera & Transisi Morfik:** `#world` perlahan *drift* `scale 1.0 → 1.03`. **Transisi keluar (`0:21.2`):** Lensa lingkaran kaca pembesar Teal membesar cepat (*iris zoom wipe*) mengisi seluruh frame menjadi panggung terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM masuk `-11 dB` lalu *duck* `-17 dB` di `0:02`; `sfx-glass-ping` saat lensa mengunci; `sfx-wood-tick` pada 4 pilar; `sfx-soft-whoosh` keluar.

### `s02` — Catatan Medis Penting (Anti-Self-Medication)
- **Timing & Durasi + Act/Beat:** `0:22–0:39` (`17s`) · Act 1 · Beat: Disclaimer edukatif + 3 larangan pengobatan/pantang mandiri tanpa resep Sp.A.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` (`opacity: 0.65`) + Lapis 3 halo lingkaran Teal-100 `#D5F1E8` (`r=420px`, `opacity: 0.55`, sisi kiri).
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `#1A2744`, `opacity: 0.05`). Kartu utama putih `#FFFFFF` (`1480px`, `rx: 28px`, **TANPA left-border stripe**) berisi chip lingkaran Teal-100 (`ShieldCheck` Lucide 2px) + 3 kartu pill larangan Coral-100 sejajar di baris bawah.
- **Visual Hero:** `svg-medical-shield` — perisai datar Teal & Navy + 3 pill rapi berikon `Ban` Coral: `"Jangan Suplemen Besi Dosis Terapi Mandiri"`, `"Jangan Pantang Susu Berkepanjangan"`, `"Jangan Obat Pencahar / Asam Lambung Tanpa Resep"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:22` Saat VO: *"Catatan medis penting dulu."* → Perisai menggambar garis (`strokeDashoffset → 0`), *slab pill* Navy miring `-2deg` `"CATATAN MEDIS PENTING"`.
  - `0:28` Saat VO: *"Jangan memberi suplemen zat besi dosis terapi, pantang susu berkepanjangan, atau memberi obat pencahar..."* → 3 pill Coral-100 meluncur masuk beruntun (`stagger 0.45s`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `Catatan Edukasi Klinis · Evaluasi & peresepan langsung oleh Dokter Spesialis Anak (Sp.A)` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus `y: 0 → -12px`. **Transisi keluar (`0:38.2`):** Garis dasar kartu menebal menjadi sumbu X grafik batang lalu menyapu naik (*vertical shutter wipe*) membuka panggung gelap **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM `-18 dB`; `sfx-glass-ping` perisai; `sfx-wood-tick` pada 3 pill; `sfx-soft-whoosh` keluar.

### `s03` — Pilar 1A: ADB — Tren Jujur Data Nasional & Gejala Samar Sebelum Pucat
- **Timing & Durasi + Act/Beat:** `0:39–1:20` (`41s`) · Act 2: Pilar 1 (Darah & Hormon Lapar) · Beat: Kalibrasi SKRT 2001 historis vs Riskesdas 2018 vs SKI 2023 + cutoff WHO 2024 + 3 Stadium ADB IDAI 2016.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 garis grid grafik horizontal (`rgba(232,235,242,0.08)`) + Lapis 3 glow radial Star Yellow `#FCBF10` (`opacity: 0.14`) di belakang angka `23,8%`.
- **Komposisi Layar:** Angka hantu `"23,8%"` (`Fredoka 700 320px`, `tabular-nums`, `opacity: 0.06`, kanan-atas). Dua panel adaptasi crisp dari `<Diagram>` MDX `02-06` (zero left-border stripe):
  - **Panel Kiri (`54%`):** Grafik 3 survei berundak (`SKRT 2001 Historis: 64,8% bayi 6–12 bln & 48,1% balita` → `Riskesdas 2018: 38,5%` → `SKI 2023: 23,8% · ≈ 1 dari 4 Balita`) + chip bawah `Hb WHO 2024: < 10,5 g/dL (6–23 bln) · < 11,0 g/dL (24–59 bln)`.
  - **Panel Kanan (`42%`, Kartu Putih `#FFFFFF`):** 3 Stadium ADB (`svg-adb-trend-and-stages` — 3 baris tangki mini `Feritin` vs `Hb`): Stadium I (`Deplesi Feritin · Belum Pucat`), Stadium II (`Rewel · Lesu · Cepat Lelah · Nafsu Makan Turun`), Stadium III (`Hb Turun · Pucat Baru Jelas`).
- **Visual Hero:** `svg-adb-trend-and-stages` — 100% grafik batang & tabung ukur geometris bersih, **nol gambar wajah pucat/jarum/darah**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:41` Saat VO: *"Angka 48,1 persen balita dan 64,8 persen bayi... data historis SKRT 2001."* → Batang historis naik diikuti stempel miring `-3deg` Slate `"HISTORIS 2001"`.
  - `0:49` Saat VO: *"...anemia semua penyebab 38,5 persen di Riskesdas 2018 dan 23,8 persen, hampir satu dari empat balita, di SKI 2023..."* → Batang 2018 (kuning) dan 2023 (coral) tumbuh + piktogram 4 titik (`1 menyala Coral`).
  - `0:59` Saat VO: *"...batas hemoglobin WHO 2024 di bawah 10,5 gram per desiliter... dan 11,0..."* → Chip biru-muda `#E8EBF2` berisi cutoff `tabular-nums` meluncur di dasar Panel Kiri.
  - `1:09` Saat VO: *"Menurut IDAI 2016, pucat baru tampak di Stadium Tiga; gejala awalnya samar..."* → Panel Kanan menyala dari Stadium I → II (4 chip `Rewel`, `Lesu`, `Cepat Lelah`, `Nafsu Makan Turun`) → *slab pill* Coral `"Pucat = Stadium III"`.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: SKRT 2001 (via IDAI 2013/2016) · Riskesdas 2018 · SKI 2023 (cutoff WHO 2024) · IDAI (2016)` (`Poppins 500 23px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`1:19.0`):** Chip `"Nafsu Makan Turun"` di Stadium II melesat ke tengah dan membesar (*radial card expand*) menjadi panggung **Slate `#45557A`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` pada 3 batang survei & 3 stadium; `sfx-glass-ping` pada `≈ 1 dari 4`.

### `s04` — Pilar 1B: Hormon Lapar *Ghrelin* Anak & Pencegahan Besi Heme
- **Timing & Durasi + Act/Beat:** `1:20–1:55` (`35s`) · Act 2 · Beat: Bukti studi *ghrelin* pediatrik (`Kucuk 2019` & `Dogan 2013`) dengan kejujuran ilmiah + aksi dapur besi heme & skrining 12 bulan.
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 lingkaran konsentris radar halus (`rgba(255,255,255,0.06)`) + Lapis 3 glow lembut Teal `#12977A` di kanan-bawah.
- **Komposisi Layar:** Teks hantu `"GHRELIN"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Atas (`58%`): Kiri neraca *Ghrelin* ↑ vs *Leptin* ↓; Kanan dua kartu putih data pediatrik (`Kucuk 2019 · n=19, 12–24 bln: Ghrelin 936,7 → 1.284,7 pg/mL, Leptin 3,4 → 1,9 ng/mL, Kalori ↑` & `Dogan 2013 · n=30 vs 28, 6 bln–6 thn: Ghrelin ↑ p=0,019`) + pita Navy `"Sampel Kecil (Non-RCT) · Terapi Dokter Bantu Pulihkan Lapar & Kejar Tumbuh"`. Bawah (`30%`): strip putih dapur `"Besi Heme Hewani + Vit C · Nol Teh · Pisah Susu · Skrining ~12 Bln"`.
- **Visual Hero:** `svg-ghrelin-and-heme` — neraca geometris + mini bar + ikon flat-vector daging/hati/ikan/telur, jeruk/tomat, cangkir teh disilang, & kalender `12 BLN` *(hanya merujuk 2 studi pediatrik terverifikasi)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:20` Saat VO: *"Dua studi anak, Kucuk 2019 pada 19 batita dan Dogan 2013 pada 30 anak anemia versus 28 kontrol..."* → Kedua kartu studi masuk; neraca *ghrelin* Star Yellow terangkat naik saat terapi `3 bulan oral` menyala.
  - `1:34` Saat VO: *"Sampelnya kecil dan bukan uji acak besar, namun menangani anemia bersama dokter..."* → Pita kejujuran bukti Navy meluncur masuk dengan sorotan Teal `"Pulihkan Nafsu Makan & Kejar Tumbuh"`.
  - `1:44` Saat VO: *"Di dapur, rutinkan besi heme hewani plus vitamin C, hindari teh, pisahkan susu, dan diskusikan skrining usia 12 bulan."* → Strip dapur bawah terbuka dari kiri ke kanan dengan 4 chip aksi berurutan.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Kucuk et al. (2019, n=19) · Dogan et al. (2013, n=30 vs 28) — kohort pediatrik · CDC (2026) · IDAI (2016)` (`Poppins 500 23px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke strip bawah. **Transisi keluar (`1:54.0`):** Garis strip bawah memanjang menjadi sumbu timeline horizontal yang menyapu ke atas (*horizontal bar wipe*) membuka panggung terang **Off-white `#F6F7F4`** untuk Pilar 2 (`s05`).
- **Cue Musik & SFX:** BGM *swell* tipis di `1:54` menandai pindah ke Pilar 2; `sfx-scale-shift` pada neraca; `sfx-wood-tick` pada strip dapur.

### `s05` — Pilar 2: APSS Saluran Cerna (`48–72 Jam`) & Peringatan *Overdiagnosis* ESPGHAN 2024
- **Timing & Durasi + Act/Beat:** `1:55–2:31` (`36s`) · Act 3: Pilar 2–4 (Saluran Cerna) · Beat: Jeda lambat `48–72 jam` (IDAI/Hegar 2013), peringatan keras *overdiagnosis* ESPGHAN 2024, dan protokol baku emas `2–4 minggu` + provokasi oral.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Star Yellow `#FFF2C7` (`opacity: 0.65`, atas) + Lapis 3 dot-grid Slate halus `#E8EBF2`.
- **Komposisi Layar:** Teks hantu `"48–72 JAM"` (`Fredoka 700 240px`, `tabular-nums`, `#1A2744`, `opacity: 0.05`). Bagian atas (`42%`): sumbu timeline horizontal `0 Jam → 48–72 Jam (Lambat · IDAI 2013)` + chip `5–7,5% Bayi Susu Sapi` + deret chip gejala (`Kolik Berat`, `Muntah`, `Lendir/Darah`, `Diare > 14 Hari`, `Sembelit`, `~16% Mirip GER`). Bagian bawah (`48%`): Kiri timbangan miring `"OVERDIAGNOSIS > Underdiagnosis (ESPGHAN 2024)"` + pill dicoret `"Rewel Tunggal ≠ APSS"`; Kanan 3 kartu langkah baku emas (`Lab ~25%` → `Eliminasi 2–4 Mgg` → `Wajib Provokasi Oral via Sp.A`, zero left-border stripe).
- **Visual Hero:** `svg-apss-timeline-espghan` — timeline bercahaya kuning + timbangan datar Coral/Slate + 3 kartu langkah berpanah Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:57` Saat VO: *"...gejala saluran cernanya kerap lambat 48 sampai 72 jam..."* → Garis timeline merambat mulus dan simpul `48–72 JAM` mekar Star Yellow; chip gejala muncul ritmis.
  - `2:09` Saat VO: *"Namun ESPGHAN 2024 memperingatkan overdiagnosis jauh lebih sering daripada underdiagnosis."* → Timbangan berayun berat ke kiri, *slab pill* Coral miring `-2deg` `"OVERDIAGNOSIS > UNDERDIAGNOSIS"`.
  - `2:16` Saat VO: *"Rewel tunggal bukan bukti alergi, dan pantang mandiri merugikan gizi."* → Pill `"Rewel Tunggal"` dicoret halus; peringatan `"Jangan Pantang Mandiri"` menyala.
  - `2:21` Saat VO: *"Karena tes lab hanya positif sekitar 25 persen kasus, baku emasnya adalah eliminasi 2 sampai 4 minggu diikuti provokasi oral..."* → 3 kartu kanan menyala berurutan (`~25%` → `2–4 Minggu` → `WAJIB Provokasi Oral`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: IDAI — Hegar (2013) · ESPGHAN Position Paper (Vandenplas et al., 2024)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal atas → bawah. **Transisi keluar (`2:30.0`):** Kartu `Provokasi Oral` melipat secara vertikal (*card-fold wipe*) menyapu layar menjadi panggung gelap **Navy-900 `#0F1A30`** untuk Pilar 3 (`s06`).
- **Cue Musik & SFX:** BGM *swell* tipis di `2:30` pindah ke Pilar 3; `sfx-scale-shift` pada timbangan; `sfx-wood-tick` pada 3 langkah.

### `s06` — Pilar 3A: Konstipasi Fungsional (Rome IV `≥ 1 Bulan`) & Siklus *Stool Withholding*
- **Timing & Durasi + Act/Beat:** `2:31–3:01` (`30s`) · Act 3 · Beat: `90–95%` fungsional, kriteria cepat Rome IV (`≥ 1 bulan`), bongkar salah paham *stool withholding* (bukan mengejan!), *early satiety*, *soiling*, & risiko ISK (IAUI 2022).
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 glow Coral `#FF5757` (kiri) & Star Yellow `#FCBF10` (kanan) + Lapis 3 lingkaran orbit tipis.
- **Komposisi Layar:** Teks hantu `"ROME IV"` (`Fredoka 700 270px`, `opacity: 0.06`). Kiri (`50%`): badge `90–95% Fungsional` + kalender **`≥ 1 BULAN`** (`BAB ≤ 2×/mgg · Tinja Keras/Nyeri`) + siklus 4 simpul *Stool Withholding → Cepat Kenyang (Early Satiety) → GTM* (`illo-potty.svg` mini di simpul 1). Kanan (`46%`): Kartu Bongkar Salah Paham putih (zero left-border stripe) + chip bawah `"Jebakan: Soiling (Mirip Diare) & Risiko ISK (IAUI 2022)"`.
- **Visual Hero:** `svg-rome4-withholding-cycle` — tanpa gambar wajah anak! Postur ditampilkan sebagai 3 chip teks bersih (`Berjinjit`, `Silangkan Kaki`, `Sembunyi di Pojok`) → stempel Coral dicoret `"Bukan Mengejan"` → *slab pill* Star Yellow miring `-2.5deg` `"Sedang MENAHAN BAB (Takut Sakit)"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:31` Saat VO: *"...90 sampai 95 persen sembelit anak. Kriteria Rome Empat mengevaluasi mulai durasi minimal satu bulan..."* → Counter `90–95%` & kalender `≥ 1 BULAN` menyala bersama chip `≤ 2×/mgg`.
  - `2:42` Saat VO: *"Hati-hati: saat batita berjinjit, menyilangkan kaki, atau sembunyi di pojok, ia bukan mengejan, melainkan stool withholding..."* → Kartu kanan masuk; stempel `"Bukan Mengejan"` dicoret lalu `"MENAHAN TINJA"` menghantam mantap (`back.out(1.5)`).
  - `2:53` Saat VO: *"Akibatnya perut cepat kenyang, muncul rembesan soiling mirip diare, serta risiko ISK."* → Simpul `Early Satiety` & strip bawah `Soiling + Risiko ISK (IAUI 2022)` menyala beruntun.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Tran & Sintusek (2023, Rome IV) · Gibas-Dorna & Piątek (2014) · IAUI Edisi 4 (2022)` (`Poppins 500 23px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tipis `scale 1.0 → 1.025`. **Transisi keluar (`3:00.0`):** Kartu kanan terbagi menjadi 5 strip horizontal (*horizontal blinds morph*) yang bertransformasi menjadi panggung **Deep Teal `#0E7C64`** untuk `s07`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-glass-ping` saat stempel `"MENAHAN TINJA"` terkunci; `sfx-wood-tick` pada chip bawah.

### `s07` — Pilar 3B: Skala mBSFS-C (5 Tipe Anak) & Pengamatan Orang Tua (`< 6 Tahun`)
- **Timing & Durasi + Act/Beat:** `3:01–3:21` (`20s`) · Act 3 · Beat: Mengenal 5 tipe mBSFS-C (bukan 7 tipe dewasa) + aturan wajib usia `< 6 tahun` diamati langsung Bunda/Ayah.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint dot-grid putih (`opacity: 0.08`) + Lapis 3 glow Teal `#12977A`.
- **Komposisi Layar:** Teks hantu `"mBSFS-C"` (`Fredoka 700 260px`, putih, `opacity: 0.06`). Atas: *slab pill* miring `-2deg` putih `"Skala 5 Tipe Anak · mBSFS-C"` + chip silang `"Bukan 7 Tipe Dewasa"`. Tengah: 5 kartu kolom sejajar (`Tipe 1` s.d. `Tipe 5`, zero left-border stripe). Bawah: banner putih-kuning tegas `"Anak < 6 Tahun: Bunda/Ayah atau Pengasuh yang Mengamati & Mencatat (ICC = 0,85)"`.
- **Visual Hero:** `svg-mbsfs-c-5types` — rekreasi geometris bersih persis `StoolScale.tsx`:
  - `Tipe 1` (Crimson-100 `"Keras / Konstipasi"`): 6 lingkaran Slate terpisah.
  - `Tipe 2` (Yellow-100 `"Konstipasi Ringan"`): 5 lingkaran menyatu berbenjol.
  - `Tipe 3` (Teal-100 `"Ideal"`, disorot cincin Star Yellow): kurva halus lembut Teal.
  - `Tipe 4` (Slate-100 `"Sangat Lunak"`): 3 elips lunak.
  - `Tipe 5` (Crimson-100 `"Cair / Pantau"`): gelombang datar Crimson lembut.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:01` Saat VO: *"...skala lima tipe anak mBSFS-C dari Lane 2011..."* → Header & 5 kartu terbuka beruntun.
  - `3:06`–`3:13`: Tiap kartu `Tipe 1–2`, `Tipe 3`, `Tipe 4`, `Tipe 5` membesar singkat (`scale 1.06`) tepat saat disebut VO.
  - `3:14` Saat VO: *"Untuk anak di bawah 6 tahun, Bunda dan Ayah yang mengamati langsung..."* → Banner bawah dengan chip `Eye` + `ClipboardCheck` muncul mantap.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: Lane et al. (2011) & Chumpitazi et al. (2010, ICC = 0,85; self-report valid ≥ 6 thn)` (`Poppins 500 23px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift halus melintasi 5 tipe. **Transisi keluar (`3:20.0`):** Lima kartu mBSFS-C menyapu terbelah ke kiri-kanan (*horizontal split doors*) membuka panggung terang **Off-white `#F6F7F4`** untuk Pilar 4 (`s08`).
- **Cue Musik & SFX:** BGM *swell* tipis di `3:20` menuju Pilar 4; 5 klik halus `sfx-wood-tick` pada Tipe 1–5; `sfx-glass-ping` pada banner `< 6 tahun`.

### `s08` — Pilar 4: Gumoh Normal (*Happy Spitter*) vs GERD & Rujuk Balik Lesson 2.3
- **Timing & Durasi + Act/Beat:** `3:21–3:54` (`33s`) · Act 3 · Beat: Pemisahan *happy spitter* vs GERD (NASPGHAN/ESPGHAN 2018), *Sandifer syndrome*, iritabilitas tunggal jarang GERD, dan prioritas non-farmakologi + rujuk balik **Lesson 2.3**.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 split aura kiri Teal-100 `#D5F1E8` (`opacity: 0.45`) & kanan Coral-100 `#FFE4E0` (`opacity: 0.4`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"GER ≠ GERD"` (`Fredoka 700 240px`, `#1A2744`, `opacity: 0.05`). Atas (`52%`): 2 kartu berdampingan (`GER Fisiologis · Happy Spitter` vs `GERD Pediatrik`) + pita Star Yellow `"Rewel / Iritabilitas Tunggal Jarang Berarti GERD"`. Bawah (`36%`): 3 anak tangga horizontal prioritas non-farmakologi (`1. Cegah Overfeeding Susu ↔ Lesson 2.3` → `2. Uji Eliminasi Susu 2–4 Mgg` → `3. Obat Penekan Asam Bukan Lini 1`, zero left-border stripe).
- **Visual Hero:** `svg-ger-vs-gerd-nonpharm` — kurva pertumbuhan naik stabil di kartu *Happy Spitter*; chip `Penolakan Makan`, `Sandifer Syndrome`, `Nyeri Menelan`, `Anemia`, `Gagal Tumbuh` di kartu GERD (nol gambar bayi muntah!); badge Teal-Navy rujuk balik `"↔ Panduan Batas Susu di Lesson 2.3"` pada Langkah 1.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:24` Saat VO: *"Bayi gumoh yang ceria dengan berat badan baik adalah happy spitter fisiologis."* → Kartu Kiri Teal menyala hangat.
  - `3:30` Saat VO: *"GERD dicurigai bila ada penolakan makan, Sandifer syndrome... rewel tunggal jarang berarti GERD."* → Kartu Kanan terbuka dengan 5 chip, lalu pita kuning bawah *pop* (`back.out(1.5)`).
  - `3:42` Saat VO: *"Utamakan non-farmakologi dulu sebelum obat asam: cegah overfeeding susu sesuai Lesson 2.3, lalu pertimbangkan eliminasi susu 2 sampai 4 minggu..."* → Tangga 1 menyala bersama badge `"↔ Lesson 2.3"`, mengalir ke Tangga 2 (`2–4 Minggu`), sementara Tangga 3 tetap berlabel `"Evaluasi Sp.A · Bukan Lini 1"`.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: NASPGHAN & ESPGHAN Pediatric GER Guidelines (Rosen et al., 2018) · Rujuk Lesson 2.3` (`Poppins 500 23px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal atas → tangga bawah. **Transisi keluar (`3:53.0`):** Tangga bawah melipat menjadi halaman jurnal (*notebook fold wipe*) membuka panggung **Slate `#45557A`** untuk `s09`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-glass-ping` pada pita kuning & badge `Lesson 2.3`; `sfx-wood-tick` pada 3 langkah.

### `s09` — Bekal Observasi Tenang 7 Hari Sebelum Konsultasi
- **Timing & Durasi + Act/Beat:** `3:54–4:08` (`14s`) · Act 4: Bekal Konsultasi, Rujukan Aman & Penutup · Beat: 5 catatan konkret siap bawa ke Sp.A.
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 grid buku catatan halus putih (`opacity: 0.07`) + Lapis 3 glow Teal `#12977A`.
- **Komposisi Layar:** Teks hantu `"BEKAL 7H"` (`Fredoka 700 250px`, putih, `opacity: 0.06`). Kiri (`28%`): `illo-journal.svg` + *slab pill* miring `-2deg` Teal `"BEKAL KONSULTASI · 7 HARI"`. Kanan (`68%`): 5 chip kartu putih rapi (3 baris atas + 2 bawah, zero left-border stripe) dengan chip ikon lingkaran Teal-100 (`Utensils`, `Clock`, `ClipboardList`, `Video`, `BookOpen`).
- **Visual Hero:** 5 kartu bekal konkret: `Lauk Hewani Harian`, `Log Susu 0–72 Jam (Tanpa Pantang Ekstrem)`, `Skor mBSFS-C + Postur Menahan`, `Video 15–30 Detik Melengkung Menelan`, `Grafik Pertumbuhan Buku KIA`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:54`–`4:07`: Kelima kartu masuk cepat berirama (`stagger 0.35s`) tepat mengikuti urutan kalimat VO.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Adaptasi Edukasi Klinis IDAI · ESPGHAN (2024) · Rome IV · NASPGHAN/ESPGHAN (2018)` (`Poppins 500 23px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`4:07.0`):** Tirai Alert Crimson `#B82B2B` menyapu naik cepat dari dasar layar (*bottom-up curtain sweep*) ke `s10`.
- **Cue Musik & SFX:** BGM `-17 dB` → *crossfade* halus ke *low pad* di `4:07`; `sfx-wood-tick` 5 kali.

### `s10` — Kapan Harus ke IGD / Dokter Spesialis Anak? (Alert Crimson)
- **Timing & Durasi + Act/Beat:** `4:08–4:35` (`27s`) · Act 4 · Beat: Pemisahan tegas **Segera ke IGD** vs **Evaluasi ke Dokter Spesialis Anak** lintas 4 pilar.
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette lembut `#8E1F1F` + Lapis 3 dot-grid putih `opacity: 0.06`. *(Warna Crimson khusus adegan Red Flags sesuai kontrak Palette v1.1.)*
- **Komposisi Layar:** Teks hantu `"CEK SEGERA"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Dua blok horizontal besar bertumpuk (zero left-border stripe):
  - **Blok Atas (`SEGERA KE IGD · Gawat Darurat`):** Kartu putih `#FFFFFF` dengan chip lingkaran Crimson `#D93B3B` (`Siren` putih) + 2 baris pill: Baris 1 (`Alergi Berat Akut: Bengkak Bibir/Kelopak · Biduran Menyeluruh · Mengi · Sesak · Lemas Mendadak`); Baris 2 (`Muntah Hijau Empedu · Proyektil < 2 Bln · Muntah Darah`).
  - **Blok Bawah (`EVALUASI KE DOKTER SPESIALIS ANAK`):** Kartu `#FDECEC` dengan chip lingkaran `#B82B2B` (`Stethoscope` putih) + 4 kolom mini 4 pilar: `ADB (Lesu · BB Turun · Pucat)`, `APSS (Diare > 14 Hr · Berdarah)`, `Konstipasi (≥ 1 Bln · Soiling)`, `GERD (Sandifer · Nyeri Telan)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:08` Saat VO: *"Segera ke IGD bila muncul alergi berat akut... muntah hijau empedu, muntah menyemprot kuat di bawah dua bulan, atau muntah darah."* → Blok Atas masuk mantap; pill gawat darurat menyala beruntun.
  - `4:22` Saat VO: *"Ke Dokter Spesialis Anak bila lesu, berat badan turun, pucat, diare lebih dari 14 hari..."* → Blok Bawah terbuka dengan 4 kolom mini menyala kiri → kanan.
- **Sitasi Mikro di Layar (`source_on_screen`):** `Sumber: IDAI (2013, 2016) · ESPGHAN (2024) · Tran & Sintusek (2023) · NASPGHAN/ESPGHAN (2018)` (`Poppins 500 23px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil berwibawa (`scale 1.0 → 1.015`). **Transisi keluar (`4:34.0`):** Kedua blok menyatu dan melakukan **3D flip (`rotateY 0 → 180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s11`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` (dua ketukan rendah lembut) saat masuk `4:08`; *warm low piano pad* `-19 dB`.

### `s11` — Penutup & Jembatan ke Lesson 2.7
- **Timing & Durasi + Act/Beat:** `4:35–4:54` (`19s`) · Act 4 · Beat: Rasa lega menuntaskan 4 pilar darah/pencernaan + preview **Lesson 2.7** + CTA mBSFS-C & kuis.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow hangat Teal `#12977A` (kiri) & Star Yellow `#FCBF10` (kanan) + Lapis 3 aksen 3 confetti geometris tipis bergaya KidoMido.
- **Komposisi Layar:** Teks hantu `"2.7 NEXT"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah atas: `logo-mark.svg` + kalimat inti `"4 Pilar Darah & Saluran Cerna · Tuntas Dipetakan"`. Bawah: kartu preview **`Berikutnya · Lesson 2.7: Akar Medis Samar di Luar Pencernaan`** (3 chip: `ISK Bayi`, `Fimosis`, `Laringomalasia`) + satu tombol CTA primer **Teal `#12977A`** `"Coba Skala mBSFS-C, Bongkar Mitos & Kuis →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:35` Saat VO: *"Empat kondisi darah dan saluran cerna sudah tuntas dipetakan."* → Kalimat inti masuk kata-per-kata dengan 4 titik centang Teal.
  - `4:40` Saat VO: *"Jika pencernaan aman namun muncul demam tanpa batuk pilek... Lesson 2.7..."* → Kartu preview `Lesson 2.7` meluncur dari kanan dengan 3 chip samar.
  - `4:49` Saat VO: *"Yuk coba skala mBSFS-C dan kuis di bawah!"* → Tombol CTA Teal berdenyut halus sekali (`scale 1.0 → 1.04 → 1.0`).
- **Sitasi Mikro di Layar (`source_on_screen`):** `—` (Penutup & jembatan ke Lesson 2.7).
- **Gerak Kamera & Transisi Morfik:** Drift melayang tenang; tahan frame bersih `1,5` detik untuk *end-card* web player.
- **Cue Musik & SFX:** BGM penuh hangat `-16 dB`; `sfx-warm-chime` di `4:36`; *swell* `-10 dB` dan *fade out* halus di `4:53`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-06`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| SKRT **2001** (historis): `48,1%` balita & `64,8%` bayi 6–12 bln (`61,3%` 0–6 bln) | 100% cocok | Windiastuti (**IDAI, 2013**) & Purnamasari (**IDAI, 2016**) — `edukasi_klinis` |
| Riskesdas **2018**: `38,5%` anemia semua penyebab balita `0–59 bln` | 100% cocok | Kemenkes RI, *Laporan Nasional Riskesdas 2018* (2019) — `observasional` |
| SKI **2023**: `23,8%` anemia semua penyebab balita `0–4 thn` (≈ hampir 1 dari 4 balita) memakai batas Hb baru **WHO 2024**: `< 10,5 g/dL` (6–23 bln) & `< 11,0 g/dL` (24–59 bln) | 100% cocok | BKPK Kemenkes RI, *SKI 2023 dalam Angka* (2024) — `observasional` |
| 3 Stadium ADB: pucat baru jelas di Stadium III; gejala awal samar (rewel, lesu, cepat lelah, sulit fokus, nafsu makan turun); defisiensi besi 0–3 thn berisiko ke perkembangan saraf & belajar | 100% cocok | **IDAI (2016)** — `edukasi_klinis`; **AAP (2010, PMID `20923825`)** — `pedoman`; **CDC (2026)** |
| **Kucuk et al. (2019; `n = 19`, 12–24 bln)**: terapi besi oral 3 bln → *ghrelin* `936,7 → 1.284,7 pg/mL` (`p < 0,001`), *leptin* `3,4 → 1,9 ng/mL` (`p < 0,01`), kalori & protein ↑; **Dogan et al. (2013; `n = 30` ADB vs `28` kontrol, 6 bln–6 thn)**: *ghrelin* ↑ (`p = 0,019`); keduanya sampel kecil non-acak | 100% cocok | **Kucuk et al. (2019, PMID `30796846`)** & **Dogan et al. (2013, `PMC6807358`)** — `kohort` pediatrik |
| Besi heme hewani (daging, hati, ikan, unggas, telur) lebih mudah diserap dibanding non-heme; padukan vitamin C, hindari teh, pisahkan susu; skrining anemia rutin ~12 bulan | 100% cocok | **CDC Iron (2026)** & **IDAI (2016)** — `edukasi_klinis` |
| APSS mengenai `5–7,5%` bayi penerima susu sapi; gejala saluran cerna tipe lambat **`48–72 jam`** (kolik, muntah, lendir/darah, diare `> 14 hari`, sembelit, `~16%` mirip GER); tes lab hanya positif `~25%` kasus | 100% cocok | Hegar / **IDAI (2013)** — `edukasi_klinis` |
| ***Overdiagnosis* APSS jauh lebih sering daripada *underdiagnosis***; gejala tunggal bukan bukti APSS; baku emas **uji eliminasi singkat `2–4 minggu` + uji provokasi oral** bersama Sp.A | 100% cocok | Vandenplas et al., **ESPGHAN Position Paper (2024, PMID `38374567`)** — `pedoman` |
| `90–95%` sembelit anak fungsional (prevalensi Rome IV global `14,4%`, Asia `6,2%`); kriteria **Rome IV `≥ 1 bulan`** (`≥ 2` tanda `< 4 thn`: BAB `≤ 2×/mgg`, menahan BAB, keras/nyeri, dll.); *stool withholding* → *early satiety*, *soiling*, risiko ISK | 100% cocok | Gibas-Dorna & Piątek (2014); **Tran & Sintusek (2023, `PMC10011959`)**; StatPearls (2024); **IAUI (2022)** |
| **mBSFS-C** = **5 tipe** anak; untuk anak **`< 6 tahun`**, orang tua/pengasuh yang mengamati langsung dan mencatat (`ICC = 0,85`; *self-report* anak baru reliabel `≥ 6 thn` dibacakan / `≥ 8 thn` mandiri) | 100% cocok | **Lane et al. (2011, `PMC3741451`)** & **Chumpitazi et al. (2010, `PMC2937014`)** — `observasional` |
| Pemisahan GER fisiologis (*happy spitter*) vs GERD (*feeding refusal*, *Sandifer syndrome*, nyeri menelan, erosi gigi, anemia, gagal tumbuh; iritabilitas tunggal jarang GERD); **non-farmakologi dulu** (cegah *overfeeding* susu ↔ **Lesson 2.3** + pertimbangkan uji APSS `2–4 minggu`) sebelum obat penekan asam | 100% cocok | Rosen et al., **NASPGHAN & ESPGHAN (2018, `PMC5958910`)** — `pedoman` |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-6`)
1. **DILARANG KERAS mengutip `PMC7272047` (Ghrayeb et al., 2020):** Itu adalah studi pada **orang dewasa (18–98 tahun)** dengan terapi **besi intravena** yang arah *acylated ghrelin*-nya berlawanan dan secara eksplisit melarang ekstrapolasi ke anak. **0 penyebutan di VO, visual layar, maupun sitasi!**
2. **DILARANG menyajikan angka `48,1%` atau `64,8%` sebagai prevalensi terkini:** Wajib selalu dilabeli **SKRT 2001 (data historis)** dan disandingkan dengan **Riskesdas 2018 (`38,5%`)** serta **SKI 2023 (`23,8%` + batas Hb WHO 2024)** sebagai **anemia semua penyebab**.
3. **DILARANG mengklaim studi *ghrelin* pediatrik sebagai RCT besar:** Wajib sampaikan jujur bahwa `Kucuk (2019; n = 19)` dan `Dogan (2013; n = 30 vs 28)` bersampel kecil dan non-acak.
4. **DILARANG mendorong diagnosis mandiri atau pantang susu berkepanjangan tanpa Sp.A:** Wajib memuat peringatan *overdiagnosis* **ESPGHAN (2024)** dan keharusan **eliminasi `2–4 minggu` + provokasi oral**.
5. **DILARANG menyiratkan anak `< 6 tahun` menilai skala mBSFS-C sendiri** atau menampilkan 7 tipe Bristol dewasa — wajib **5 tipe mBSFS-C** yang diamati dan dicatat orang tua/pengasuh.
6. **DILARANG menyamakan semua gumoh atau rewel tunggal dengan GERD**, serta **DILARANG menganjurkan pemberian suplemen besi terapi, pencahar, atau obat asam lambung tanpa resep Sp.A**.
7. **DILARANG menggunakan sapaan "Bun/Ayah", "Bun & Ayah", "Bun dan Ayah", atau "Bun, Ayah"** — wajib `"Bunda/Ayah"`, `"Bunda & Ayah"`, atau `"Bunda dan Ayah"`. **DILARANG menampilkan wajah manusia, maskot, emoji, merek komersial, visual medis gore/feses realistis, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-6.jpg`)
- **Stage:** Navy `#0F1A30` dengan *radial glow* Teal `#12977A` di kanan dan Star Yellow `#FCBF10` tipis di kiri-bawah + dot-grid halus.
- **Komposisi (Rule of Thirds, terbaca jelas pada ukuran kartu `320px`):**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `#12977A` `"MODUL 2 · LESSON 2.6"` + `logo-mark.svg` kecil di kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 76px`, putih): **"4 Akar Medis"** / **"Tersering GTM"** (sub-pill Star Yellow `#FCBF10` teks Navy `"ADB · APSS · Konstipasi · GERD"`).
  - Kanan: Komposisi flat-vector bersih **4 kuadran kartu mikro** melingkari ikon kaca pembesar Teal (`23,8% SKI`, `48–72 Jam`, `Rome IV`, `Happy Spitter ≠ GERD`) + badge putih `"Skrining Tenang Anti-Panik"`.
  - **Aturan Keras:** Nol wajah/karakter manusia, nol visual jorok/gore, nol maskot/emoji, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-06-akar-medis-adb-saluran-cerna.mdx`
*(Disarankan saat video selesai dirender — jangan edit file MDX pada tahap brief ini)*

| Lokasi di `02-06-akar-medis-adb-saluran-cerna.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Pilar 1: Anemia Defisiensi Besi (ADB) & Hormon Lapar` | `<Timestamp t="0:39" label="Lihat tren SKRT 2001 vs Riskesdas 2018 vs SKI 2023 & 3 stadium ADB" />` | `s03` — Grafik 3 survei + cutoff WHO 2024 + 3 stadium |
| Di bawah heading `### Gejala Samar Sebelum Pucat & Kaitannya dengan *Ghrelin*` | `<Timestamp t="1:20" label="Penjelasan hormon ghrelin (Kucuk 2019 & Dogan 2013) & besi heme" />` | `s04` — Neraca *ghrelin–leptin*, kejujuran bukti & besi heme |
| Di bawah heading `## Pilar 2: Alergi Protein Susu Sapi (APSS) & Peringatan *Overdiagnosis*` | `<Timestamp t="1:55" label="Lihat timeline APSS 48–72 jam & peringatan overdiagnosis ESPGHAN 2024" />` | `s05` — Timeline lambat + protokol eliminasi & provokasi |
| Di bawah heading `## Pilar 3: Konstipasi Fungsional & Siklus *Stool Withholding*` | `<Timestamp t="2:31" label="Bongkar salah paham postur menahan BAB & kriteria Rome IV ≥ 1 bulan" />` | `s06` — Siklus *stool withholding*, *soiling* & risiko ISK |
| Tepat di atas `<StoolScale selectable={true} />` | `<Timestamp t="3:01" label="Cara Bunda/Ayah mencatat 5 tipe mBSFS-C untuk anak < 6 tahun" />` | `s07` — 5 tipe mBSFS-C & aturan pengamatan orang tua |
| Di bawah heading `## Pilar 4: Gumoh Normal (*Happy Spitter*) vs GERD` | `<Timestamp t="3:21" label="Bedakan happy spitter vs GERD & langkah non-farmakologi dulu" />` | `s08` — GER vs GERD, *Sandifer*, & rujuk balik Lesson 2.3 |
| Di bawah heading `## Panduan Praktis: Bekal Konsultasi ke Sp.A per Kondisi` | `<Timestamp t="3:54" label="Ringkasan bekal observasi 7 hari sebelum ke Sp.A" />` | `s09` — 5 catatan praktis sebelum kontrol |
| Di dalam / tepat sebelum `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="4:08" label="Beda tanda segera ke IGD vs evaluasi ke Sp.A" />` | `s10` — Layar Alert Crimson IGD vs Sp.A |
