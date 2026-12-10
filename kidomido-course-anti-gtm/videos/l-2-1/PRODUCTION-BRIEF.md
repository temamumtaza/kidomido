# Production Brief — Lesson 2.1: Anemia Defisiensi Besi & Hormon Lapar (`videos/l-2-1/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.1 — Anemia Defisiensi Besi & Hormon Lapar** untuk Kursus Anti-GTM KidoMido.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-1` · `videos/l-2-1/` (Output: `public/videos/l-2-1.mp4`, `l-2-1.jpg`, `l-2-1.vtt`) |
| **Judul & Subjudul** | **Anemia Defisiensi Besi & Hormon Lapar** — *Mengapa kekurangan zat besi membuat nafsu makan si kecil turun* |
| **Sumber MDX & Evidence** | `content/modul-02/02-01-anemia-defisiensi-besi.mdx` · `research/modul-02-evidence.md` (`M2-C01`, `M2-C02`, rujukan silang `M2-C06`) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:47** (`287 detik` termasuk jeda transisi morfik ~1s/scene; kisaran bicara efektif `4:34–4:47`, sesuai slot Modul 2 `3:30–5:00`) |
| **Jumlah Kata VO & Ritme** | **603 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01` s.d. `s10`, 4 Act) |
| **Arc Emosi** | Hangat empatik (validasi lelah ganti menu MPASI) → Detektif medis yang tenang & jujur membaca data nasional → Pencerahan mekanisme (3 stadium + sinyal *ghrelin–leptin*) → Praktis & melegakan (besi heme + tes lab tanpa cemas) → Tegas namun anti-panik (*Kapan ke Dokter*) → Percaya diri lanjut ke Lesson 2.2 |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy (Panggung Gelap & Teks Utama):** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal (Solusi, Besi Heme, CTA Tunggal):** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral (Sorotan Masalah Dosis Terkontrol):** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow (Sorotan Data, Stadium I, Hormon Lapar):** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate (Data Ilmiah, Besi Non-Heme, Sitasi):** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s09` Kapan Harus ke Dokter):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD` (garis halus)

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka Statistik:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `font-variant-numeric: tabular-nums` pada seluruh angka persen, rentang usia, kadar Hb, dan `n`.
- **Body / Label Instrumen / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`). Sitasi mikro di pojok bawah berukuran `24px–26px` dengan rasio kontras ≥ 4.5:1 (WCAG AA).
- **ATURAN VISUAL KERAS (TIDAK BOLEH DILANGGAR):**
  1. **TANPA maskot**, **TANPA wajah atau karakter manusia** (termasuk siluet wajah bayi/anak/dokter — jangan menggambar mata/mulut/wajah pucat!), **TANPA emoji** di teks maupun ikon.
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu atau kotak peringatan — gunakan kartu membulat `18–24px`, chip ikon lingkaran tint-100 (`64×64px`), atau *pill badge* miring (`-2deg` s.d. `-3deg`).
  3. **NOL ilustrasi medis menyeramkan** (tidak ada jarum suntik realistis, darah menetes, atau organ anatomis gore — representasikan darah/feritin/hemoglobin dengan tabung ukur geometris bersih, kapsul vektor, dan bola molekul flat-vector!).

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (watermark halus pojok kanan-atas `opacity: 0.85` di `s01` & `s10`)
  - `public/brand/illo-bowl.svg` (referensi proporsi mangkuk MPASI di `s01`)
  - `public/brand/illo-journal.svg` (ikon catatan 7 hari di `s08`)
- **Instrumen & Objek Flat-Vector SVG Custom (100% Geometris, Stroke Bulat `stroke-linecap: round`):**
  1. `svg-detective-bowl`: Mangkuk MPASI tertutup kubah kaca pembesar berbingkai Teal `#12977A` (`s01`).
  2. `svg-medical-shield`: Perisai kesehatan bulat + simbol stetoskop minimalis Lucide 2px (`s02`, `s09`).
  3. `svg-indonesia-anemia-bars`: Diagram 3 batang berundak dengan penanda jeda waktu `2001 (historis)` → `2018` → `2023` + chip batas ambang Hb WHO 2024 + piktogram 4 kotak (`1 dari 4`) (`s03`).
  4. `svg-three-iron-tanks`: Tiga tangki vertikal bergaya instrumen laboratorium menampilkan level **Feritin** (gudang) dan **Hb** (aliran) di Stadium I, II, III (`s04`).
  5. `svg-ghrelin-leptin-balance`: Neraca hormon geometris (kapsul Star Yellow *Ghrelin* vs kapsul Slate *Leptin*) + dua kartu studi bar pra-pasca (`Kucuk 2019` & `Dogan 2013`) (`s05`).
  6. `svg-vicious-cycle-adb`: Diagram orbit melingkar 4 simpul dengan pill pemutus siklus Teal di pusat (`s06`).
  7. `svg-heme-vs-nonheme-plate`: Komparasi dua piring datar geometris — piring besi heme (ikon kubus daging, hati, ikan, telur flat-vector) vs piring non-heme (daun hijau, tahu, gandum) + badge `+ Vitamin C` + ikon cangkir teh & botol susu berpalang pemisah waktu (`s07`).
  8. `svg-lab-vials-clean`: Ikon 3 tabung ukur abstrak bersih (Hb/MCV, Feritin, Profil Besi — tanpa jarum!) + lencana kalender `12 BLN` (`s08`).
- **Ikon UI:** Lucide (`stroke-width: 2px`, bulat) di dalam chip lingkaran tint-100 (`#D5F1E8`, `#FFF2C7`, `#FFE4E0`, `#E8EBF2`, `#FDECEC`): `Search`, `ShieldCheck`, `BarChart3`, `BatteryLow`, `Scale`, `RefreshCw`, `Utensils`, `FlaskConical`, `Stethoscope`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris (Voice Talent / TTS)

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **MPASI** | *em-pe-a-si* | Jelas tiap suku kata, tidak terlalu cepat |
| **GTM** | *ge-te-em* | Natural, akrab di telinga orang tua |
| **ADB** | *a-de-be* (di VO dieja penuh: *Anemia Defisiensi Besi*) | Hindari terlalu banyak singkatan beruntun |
| **IDAI** | *i-da-i* | Singkatan baku nasional |
| **Riskesdas** | *ris-kes-das* | Datar, natural |
| **SKI** | *es-ka-i* | Dieja pelan setelah "Survei Kesehatan Indonesia" |
| **WHO** | *we-ha-o* | Pelafalan baku Indonesia |
| **Hemoglobin** | *he-mo-glo-bin* | Suku kata *glo* sedikit tegas |
| **Feritin** | *fe-ri-tin* | Lembut, jelas |
| **Ghrelin** | *gre-lin* | Huruf *h* tidak dibaca (*GRE-lin*, bukan *geh-re-lin*) |
| **Leptin** | *lep-tin* | Datar, ringan |
| **Kucuk** | *ku-cuk* (Turki: *Küçük*) | Diucapkan *ku-cuk* halus, tidak kaku |
| **Dogan** | *do-gan* (Turki: *Doğan*) | Halus, natural |
| **Catch-up growth** | Di VO diucapkan padanan Indonesia: *kejar tumbuh* | Teks layar boleh tampilkan *catch-up growth* di sub-label |
| **Heme / Non-heme** | *him* / *non-him* (atau *he-me* / *non-he-me* konsisten) | **Pilih konsisten `him` / `non-him`** (standar medis) atau `he-me` sepanjang video; rekomendasi TTS Indonesia: `he-me` agar tidak tertukar kata bahasa Inggris "him" |
| **Pica** | *pai-ka* (di VO dijelaskan deskriptif: mengunyah kertas atau es batu) | Mudah dipahami tanpa bikin bingung |
| **Talasemia** | *ta-la-se-mi-a* | Tenang, tidak menakutkan |
| **AAP / CDC** | *a-a-pe* / *se-de-se* | Ringan, singkat |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Narator edukasi kesehatan anak yang hangat, tenang, berwibawa namun sangat empatik — terasa seperti dokter anak yang duduk santai mengobrol satu meja bersama orang tua, bukan penyiar berita kaku dan bukan nada menggurui.
- **Sapaan Wajib:** **"Bunda, Ayah"** / **"Bunda dan Ayah"** (di teks tertulis "Bunda/Ayah", tetapi di audio diucapkan natural tanpa "garis miring") serta **"si kecil"**.
- **Tempo & Intonasi:** Rata-rata **~128–132 kata/menit** (`~2,15 kata/detik`), jeda alami `0,35–0,55 detik` antar-poin penting dan `0,7–0,9 detik` antar-scene agar animasi transisi morfik bernapas.
- **Kunci Emosi Anti-Panik:** Saat menyebut `23,8%` (hampir 1 dari 4 balita) dan tanda *Kapan Harus ke Dokter*, turunkan pitch sedikit untuk ketegasan dan kejelasan, namun jaga warna suara tetap menenangkan ("kita cek lebih awal supaya tuntas").

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)
Pastikan Homebrew PATH aktif sebelum menjalankan perintah di root repo `/Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm`:

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-1/vo-script.txt \
  --out videos/l-2-1/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, tenang, empatik, dan berwibawa seperti edukator kesehatan anak terpercaya. Ritme sedang sekitar 130 kata per menit, artikulasi jernih pada istilah medis (feritin, hemoglobin, ghrelin diucapkan gre-lin, leptin, heme diucapkan he-me, talasemia). Beri jeda halus antar paragraf. Nada menenangkan dan anti-panik bahkan saat membacakan tanda kapan harus ke dokter."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav` / `.mp3`):**
  - **Genre & Mood:** *Warm Acoustic Minimalist Explainer* — *felt piano* lembut, petikan *marimba* kayu hangat, *pizzicato strings* ringan, dan bass bulat tipis (nuansa "detektif ilmiah ramah keluarga").
  - **Tempo:** `92 BPM`, tangga nada mayor hangat (`C Major` / `G Major`), tanpa vokal, tanpa perkusi agresif.
  - **Ducking & Dinamika:**
    - `s01` (0:00–0:03): Intro musik di `-11 dB` lalu *duck* mulus ke **`-17 dB`** (`data-volume="0.20"`) saat VO masuk.
    - `s02–s08`: Stabil di **`-17` s.d. `-18 dB`** (`data-volume="0.18"`), naik tipis (`swell` +3 dB selama `0,8s`) pada transisi antar-Act (`s03→s04` dan `s06→s07`).
    - `s09` (Alert Crimson — Kapan Harus ke Dokter): *Marimba* berhenti sejenak, menyisakan *warm low piano pad* & detak lembut stabil di `-19 dB` (`data-volume="0.14"`) — serius namun TIDAK horor!
    - `s10` (Penutup): Instrumen lengkap kembali masuk hangat di `-16 dB`, lalu *swell* ke `-10 dB` dan *fade out* bersih pada `2` detik terakhir.
- **Palet SFX Mikro Halus (`-20` s.d. `-24 dB`, zero SFX kartun norak):**
  - `sfx-soft-whoosh`: sapuan udara halus untuk transisi morfik.
  - `sfx-wood-tick`: klik kayu marimba lembut setiap angka statistik atau kartu stadium muncul.
  - `sfx-glass-ping`: denting kaca lembut saat kaca pembesar atau badge *Vitamin C* terkunci.
  - `sfx-scale-shift`: bunyi pergeseran lembut saat neraca *ghrelin–leptin* berayun.
  - `sfx-crimson-pulse`: dua ketukan bass hangat rendah (*double low thump*, bukan sirene!) saat masuk scene `s09`.
  - `sfx-warm-chime`: akor lembut saat jembatan penutup `s10`.

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** Teks narasi di bawah ini 100% identik kata-per-kata dengan `videos/l-2-1/vo-script.txt` (anotasi `[...]` dan bold `**...**` hanya untuk arahan sutradara & *kinetic word-sync*).

### [s01 · 0:00–0:23] Pembuka — Wajah Tak Pucat, Tapi Selera Hilang
[hangat, empatik, seperti mengajak ngobrol akrab]
Bunda, Ayah, sudah ganti menu **MPASI** tiap hari tapi si kecil tetap tutup mulut, **rewel**, dan **cepat lelah**? [jeda 0.4s] Refleks kita sering bilang, [nada menirukan lembut] "Wajahnya nggak **pucat** kok." [jeda 0.5s] [nada detektif ramah, mantap] Selamat datang di **Modul 2**. Mari kenakan kacamata detektif yang tenang dan periksa tersangka medis pertama di balik GTM, yaitu **Anemia Defisiensi Besi**.

### [s02 · 0:23–0:41] Catatan Medis Penting (Anti-Self-Medication)
[tenang, jernih, penuh tanggung jawab]
Satu **catatan medis penting** dulu. Materi Modul 2 bersifat **edukatif**, **bukan pengganti** pemeriksaan Dokter Spesialis Anak. [jeda 0.4s] [penekanan lembut tapi tegas] Jangan memberi **suplemen zat besi dosis terapi** sendiri tanpa tes dokter, karena anemia anak bisa pula disebabkan **talasemia** atau **infeksi**.

### [s03 · 0:41–1:29] Membaca Data Nasional dengan Jujur: SKRT 2001 vs Riskesdas 2018 vs SKI 2023
[informatif, jernih, ritme stabil]
Mari baca **data balita Indonesia** secara jujur. Angka **48,1 persen** balita dan **64,8 persen** bayi 6 sampai 12 bulan itu **data historis** SKRT tahun **2001**. [jeda 0.4s] Survei resmi terbaru Kemenkes mencatat anemia semua penyebab sebesar **38,5 persen** pada **Riskesdas 2018** usia 0 sampai 59 bulan, dan **23,8 persen** pada **SKI 2023** usia 0 sampai 4 tahun. [jeda 0.4s] [nada menjelaskan teliti] Penurunan ini sebagian dipengaruhi batas hemoglobin baru **WHO 2024** di SKI 2023, yaitu kurang dari **10,5 gram per desiliter** untuk 6 sampai 23 bulan dan **11,0** untuk 24 sampai 59 bulan. [jeda 0.45s] [penekanan lembut] Artinya, **hampir satu dari empat balita** kita masih anemia, dengan kekurangan zat besi sebagai penyebab tersering.

### [s04 · 1:29–2:06] 3 Stadium ADB — Pucat Adalah Gejala Lanjut
[mengalir terstruktur, mengajak menyimak]
Menurut IDAI 2016, **pucat adalah gejala lanjut**. [jeda 0.35s] Di **Stadium Satu**, cadangan **feritin** menipis namun hemoglobin normal. Di **Stadium Dua**, besi serum turun tapi belum anemia penuh. Barulah di **Stadium Tiga**, hemoglobin turun sehingga **pucat** tampak di kelopak mata bawah, bibir, dan telapak tangan. [jeda 0.45s] Tanda awalnya samar: **rewel**, **lesu**, **cepat lelah**, **nafsu makan turun**, hingga ingin mengunyah kertas atau es batu. Padahal AAP dan CDC mengingatkan, kurang besi usia 0 sampai 3 tahun berisiko mengganggu **perkembangan otak** dan belajar.

### [s05 · 2:06–2:48] Hormon Lapar *Ghrelin* & Kejujuran Bukti Ilmiah
[penasaran ilmiah yang ramah, lalu jujur & melegakan]
Mengapa kurang zat besi menurunkan selera makan? Rasa lapar diatur hormon lapar **ghrelin** versus hormon kenyang **leptin**. [jeda 0.4s] Studi anak **Kucuk 2019** pada 19 batita 12 sampai 24 bulan tanpa kontrol, serta **Dogan 2013** pada 30 anak anemia dibanding 28 kontrol usia 6 bulan sampai 6 tahun, menemukan **terapi besi oral 3 bulan** berkaitan dengan kenaikan **ghrelin**, dan pada Kucuk diikuti leptin turun serta kalori naik. [jeda 0.45s] [nada jujur transparan] Jujur saja, **sampelnya kecil**, bukan uji acak besar, dan mekanismenya kompleks. [jeda 0.35s] [hangat, melegakan] Namun pesan klinisnya konsisten: mengobati anemia bersama dokter **memulihkan nafsu makan** dan **kejar tumbuh**.

### [s06 · 2:48–3:05] Lingkaran Setan ADB → GTM & Cara Memutusnya
[ritme mengayun mengikuti siklus, lalu lega di kalimat akhir]
Bila dibiarkan, terjadilah **lingkaran setan**: cadangan besi menipis, sinyal lapar turun, anak **menolak lauk padat**, lalu asupan besi makin kurang akibat **susu berlebih**. [jeda 0.4s] [cerah, berdaya] Kita bisa **memutusnya** lewat evaluasi dokter, terapi terukur, dan menu harian.

### [s07 · 3:05–3:43] Zat Besi Heme vs Non-Heme & Penghambat Serapan
[praktis, jelas, ramah ibu & ayah di dapur]
Kenali **dua bentuk zat besi** menurut CDC 2026 dan IDAI. Pertama, **zat besi heme** dari daging merah, hati, ikan, unggas, dan telur yang **paling mudah diserap**, jadi bayam saja tak cukup. [jeda 0.4s] Kedua, **zat besi non-heme** dari tahu, tempe, kacang, bayam, dan sereal fortifikasi yang perlu **vitamin C** seperti tomat, brokoli, atau jeruk. [jeda 0.35s] [tegas lembut] Hindari **teh** untuk balita, pisahkan **susu** dari makan utama, dan pada bayi di bawah 12 bulan non-ASI berindikasi medis, gunakan formula standar terfortifikasi **12 miligram besi per liter**.

### [s08 · 3:43–4:09] Tes Lab Tanpa Cemas & Audit Harian di Rumah
[menenangkan, membangun rasa percaya diri saat konsultasi]
Soal tes darah, tak perlu cemas. Dokter menilai bertahap: **darah lengkap** untuk hemoglobin dan ukuran sel darah merah, **feritin serum** untuk cadangan sejak Stadium Satu, dan profil besi tambahan bila perlu, plus **skrining rutin sekitar usia 12 bulan**. [jeda 0.4s] Di rumah, sajikan minimal satu sumber **besi heme** harian, **vitamin C**, tanpa teh, dan catat **tujuh hari**.

### [s09 · 4:09–4:32] Kapan Harus ke Dokter? (Alert Crimson)
[waspada namun tidak menakut-nakuti, artikulasi tegas & teratur]
Segera konsultasi ke **Dokter Spesialis Anak** jika GTM lama disertai **lesu, cepat lelah, atau rewel**; [jeda 0.25s] berat badan Buku KIA **mendatar atau turun** satu sampai dua bulan; [jeda 0.25s] **susu berlebih** sambil menolak protein hewani; [jeda 0.25s] tampak **pucat** atau kebiasaan mengunyah benda bukan makanan; [jeda 0.25s] serta mendekati **usia 12 bulan** atau lahir prematur.

### [s10 · 4:32–4:47] Penutup & Jembatan ke Lesson 2.2
[hangat, lega, menyemangati]
**Wajah belum pucat belum tentu zat besi aman.** [jeda 0.4s] Di **Lesson 2.2**, kita bedah **Alergi Protein Susu Sapi tipe lambat** dan **Konstipasi Fungsional**. Yuk pelajari tabel, bongkar mitos, dan kuis di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

### `s01` — Pembuka: Wajah Tak Pucat, Tapi Selera Hilang
- **Timing & Durasi + Act/Beat:** `0:00–0:23` (`23s`) · Act 1: Membuka Kacamata Detektif Modul 2 · Beat: Validasi empatik + perkenalan tersangka medis #1.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 *radial mesh bloom* Teal `#12977A` (`opacity: 0.22`, kiri-atas) & Coral `#FF5757` (`opacity: 0.16`, kanan-bawah) + Lapis 3 dot-grid Slate `rgba(232,235,242,0.06)` (spacing `36px`).
- **Komposisi Layar (`1920×1080`, safe area `120px/88px`):** Teks hantu `"02.1 · ADB"` (`Fredoka 700 280px`, `opacity: 0.06`, tengah-atas). Logo mark KidoMido (`44×44px`) di pojok kanan-atas. Tengah-kiri (`x: 180–820`): hero ilustrasi mangkuk + kaca pembesar. Tengah-kanan (`x: 900–1780`): headline kinetik + dua *slab pill* miring.
- **Visual Hero:** Flat-vector SVG `svg-detective-bowl` — mangkuk MPASI hangat (putih & Teal `#12977A` mengikuti bahasa `illo-bowl.svg`) dengan sendok berhenti di atasnya; di sekelilingnya 3 chip gejala melayang lembut dalam chip lingkaran tint-100 (`BatteryLow` kuning "Cepat Lelah", `Activity` coral "Rewel", `UtensilsCrossed` slate "Tutup Mulut"); lalu kaca pembesar geometris berbingkai Teal `#12977A` meluncur mengunci di atas mangkuk. **Nol wajah/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:00` Saat VO: *"mengganti menu MPASI setiap hari..."* → Mangkuk masuk dengan *spring scale* (`0.85 → 1.0`, `back.out(1.4)`), 3 chip gejala muncul berurutan (`stagger 0.35s`).
  - `0:09` Saat VO: *"...sama sekali tidak pucat."* → Pill stempel miring `-2.5deg` Coral `#FFE4E0` bertuliskan `"Belum Pucat = Pasti Aman?"` (`Fredoka 700 40px`, `#B82B2B`) muncul lalu garis tanda tanya kuning `#FCBF10` berdenyut.
  - `0:14` Saat VO: *"Selamat datang di Modul 2... Anemia Defisiensi Besi."* → Kaca pembesar mengunci; *slab pill* miring `-2deg` Teal `#12977A` `"MODUL 2 · DETEKTIF MEDIS"` (`Poppins 600 24px`) + judul besar `"Anemia Defisiensi Besi"` (`Fredoka 700 76px`, putih) & sub-pill `"& Hormon Lapar"`.
- **Sitasi Mikro di Layar:** `—` (Pembuka Lesson 2.1).
- **Gerak Kamera & Transisi Morfik:** `#world` perlahan *drift* `scale 1.0 → 1.03` ke kanan-atas. **Transisi keluar (`0:22.2`):** Lensa lingkaran kaca pembesar Teal membesar cepat (*iris zoom wipe*) mengisi seluruh frame menjadi permukaan hangat **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM masuk `-11 dB` lalu *duck* ke `-17 dB` di `0:02`; `sfx-wood-tick` pada 3 chip gejala; `sfx-glass-ping` saat kaca pembesar mengunci; `sfx-soft-whoosh` saat *iris wipe*.

### `s02` — Catatan Medis Penting (Anti-Self-Medication)
- **Timing & Durasi + Act/Beat:** `0:23–0:41` (`18s`) · Act 1 · Beat: Disclaimer edukatif & larangan suplementasi mandiri tanpa tes.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` (`opacity: 0.65`) + Lapis 3 halo lingkaran besar Teal-100 `#D5F1E8` (`r=420px`, `opacity: 0.55`, sisi kiri).
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `#1A2744`, `opacity: 0.05`). Kartu utama putih `#FFFFFF` (`width: 1480px`, `rx: 28px`, `--shadow-md`, **TANPA left-border stripe**) dengan chip ikon lingkaran Teal-100 (`88×88px`, Lucide `ShieldCheck` `#0E7C64`) di kiri atas kartu + 2 sub-kartu perbandingan di bagian bawah.
- **Visual Hero:** `svg-medical-shield` — perisai datar Teal & Navy dengan simbol stetoskop minimalis; di bawahnya dua kartu pill sejajar tanpa garis tepi kiri: kiri (Teal-100 `#D5F1E8`, ikon `BookOpen`) `"Materi Edukatif · Peka Petunjuk Klinis"` dan kanan (Coral-100 `#FFE4E0`, ikon `ShieldAlert`) `"Jangan Suplemen Besi Dosis Terapi Mandiri"` dengan chip kecil `"Bisa Talasemia / Infeksi"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:23` Saat VO: *"catatan medis penting..."* → Perisai SVG menggambar garis tepi (`strokeDashoffset → 0`), *slab pill* miring `-2deg` Navy `"CATATAN MEDIS PENTING"` (`Fredoka 700 42px`, putih).
  - `0:27` Saat VO: *"...bukan pengganti pemeriksaan Dokter Spesialis Anak."* → Sub-kartu kiri muncul tegas (`scaleY`).
  - `0:31` Saat VO: *"Jangan memberi suplemen zat besi dosis terapi..."* → Sub-kartu kanan masuk dengan ikon palang Coral halus; pill `"Talasemia"` & `"Infeksi"` menyala `stagger 0.3s`.
- **Sitasi Mikro di Layar:** `Catatan Edukasi Klinis · Evaluasi & diagnosis oleh Dokter Spesialis Anak (Sp.A)` (`Poppins 500 24px`, `#5B6B8F`, pojok kiri-bawah).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus `y: 0 → -14px`. **Transisi keluar (`0:40.2`):** Garis horizontal dasar kartu menebal menjadi sumbu X grafik batang dan menyapu ke atas (*vertical shutter wipe*) membuka panggung gelap **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM stabil `-18 dB`; `sfx-glass-ping` pelan saat perisai selesai tergambar; `sfx-wood-tick` di dua sub-kartu; `sfx-soft-whoosh` keluar.

### `s03` — Peta Jujur Data Nasional: SKRT 2001 vs Riskesdas 2018 vs SKI 2023
- **Timing & Durasi + Act/Beat:** `0:41–1:29` (`48s`) · Act 1 · Beat: Kalibrasi data historis vs survei biomedis Kemenkes RI terbaru & perubahan *cutoff* WHO 2024.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 garis grid grafik horizontal (`rgba(232,235,242,0.08)`) + Lapis 3 glow radial Star Yellow `#FCBF10` (`opacity: 0.14`) di sisi kanan di belakang angka `23,8%`.
- **Komposisi Layar:** Angka hantu `"23,8%"` (`Fredoka 700 340px`, `tabular-nums`, `opacity: 0.06`, kanan-atas). Layout 2 kolom: Kiri (`62%` lebar) = grafik 3 batang berundak dengan pemisah garis putus vertikal `"Historis vs Survei Terbaru"`; Kanan (`34%` lebar) = kartu sorotan `"Hampir 1 dari 4 Balita"` (4 ikon lingkaran geometris, 1 menyala Coral `#FF5757`, 3 Teal-100) + kotak catatan *cutoff* WHO 2024.
- **Visual Hero:** `svg-indonesia-anemia-bars`:
  - Batang 1 (Slate `#5B6B8F`, berarsir tipis menandakan historis, badge `"HISTORIS · 2001"`): `SKRT 2001` — **`48,1%`** (balita) + sub-dot mengambang **`64,8%`** (bayi `6–12 bln`).
  - Batang 2 (Star Yellow `#FCBF10`): `Riskesdas 2018` — **`38,5%`** (balita `0–59 bln`, *N* = 2.513, anemia semua penyebab).
  - Batang 3 (Coral `#FF5757` berbingkai putih bercahaya): `SKI 2023` — **`23,8%`** (balita `0–4 thn`, *N* = 2.690, anemia semua penyebab).
  - Panel catatan *cutoff* WHO 2024 di bawah batang 3: `Hb < 10,5 g/dL (6–23 bln)` · `< 11,0 g/dL (24–59 bln)`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:44` Saat VO: *"...48,1 persen balita dan 64,8 persen bayi..."* → Batang 1 naik dengan *counter* `tabular-nums`; saat VO menyebut *"data historis SKRT tahun 2001"*, stempel miring `-3deg` Slate `"DATA HISTORIS 2001"` terpasang di puncaknya.
  - `0:54` Saat VO: *"38,5 persen pada Riskesdas 2018..."* → Batang 2 naik mulus (`power3.out`).
  - `1:01` Saat VO: *"23,8 persen pada SKI 2023..."* → Batang 3 menyala naik; label `0–4 tahun` terkunci.
  - `1:08` Saat VO: *"...batas hemoglobin baru WHO 2024..."* → Pill biru-muda `#E8EBF2` berisi `Hb < 10,5 g/dL (6–23 bln)` & `< 11,0 g/dL (24–59 bln)` meluncur dari bawah batang 3.
  - `1:21` Saat VO: *"...hampir satu dari empat balita kita..."* → Piktogram 4 kotak di panel kanan berkedip dan 1 kotak menyala Coral + label `"≈ 1 dari 4 Balita · ADB Tersering"`.
- **Sitasi Mikro di Layar:** `Sumber: SKRT 2001 (via IDAI 2013/2016) · Riskesdas 2018 (Tabel 16.4.7) · SKI 2023 (Tabel 14.138, cutoff WHO 2024)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut `x: 0 → -18px` mengikuti progres 2001 → 2023. **Transisi keluar (`1:28.0`):** Ketiga batang grafik merata dan bergeser menjadi 3 kolom tangki vertikal sambil latar berbalik terang (*column-split morph*) ke **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`, *swell* halus di akhir Act 1 (`1:27`); `sfx-wood-tick` naik tangga nada pada 3 batang (`C → D → E`); `sfx-glass-ping` pada `1 dari 4`.

### `s04` — 3 Stadium ADB: Pucat Adalah Gejala Lanjut
- **Timing & Durasi + Act/Beat:** `1:29–2:06` (`37s`) · Act 2: Membedah Mekanisme Biologis · Beat: Mematahkan mitos "tidak pucat = aman" lewat 3 stadium IDAI 2016.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo radial Star Yellow `#FFF2C7` (`opacity: 0.6`, kiri) memudar ke Coral-100 `#FFE4E0` (`opacity: 0.45`, kanan) + Lapis 3 garis pengukur halus `#E7E5DD`.
- **Komposisi Layar:** Teks hantu `"3 STADIUM"` (`Fredoka 700 250px`, `#1A2744`, `opacity: 0.05`). *Slab pill* miring `-2deg` Coral di kiri-atas: `"Pucat = Gejala Lanjut (Stadium III)"`. Tengah layar: 3 kartu tangki berurutan (`width: 510px` per kartu, gap `36px`, `rx: 22px`, putih `#FFFFFF`, **zero left-border stripe**). Bawah layar: pita gejala dini samar + badge dampak otak `0–3 tahun`.
- **Visual Hero:** `svg-three-iron-tanks` — di dalam tiap kartu terdapat dua tabung ukur mini berdampingan (`Feritin / Gudang` & `Hb / Darah`):
  - **Stadium I · Deplesi (chip Star Yellow `#FFF2C7`):** Tabung Feritin turun ke `30%`, tabung Hb tetap penuh `100%` Teal. Label: `"Belum tampak pucat"`.
  - **Stadium II · Defisiensi (chip Coral `#FFE4E0`):** Feritin `10%`, besi serum turun, Hb di ambang batas (`78%`). Label: `"Rewel · Lesu · Nafsu Makan Turun"`.
  - **Stadium III · ADB Nyata (chip Crimson `#FDECEC`):** Feritin kosong, Hb turun (`55%`). Label: `"Pucat Baru Jelas Terlihat"`.
  - **Pita Bawah:** 5 chip pill gejala samar (`Rewel`, `Lesu`, `Cepat Lelah`, `Sulit Fokus`, `Nafsu Makan Turun`, `Pica`) + ikon perisai otak (`Brain` Lucide) `"Usia 0–3 thn: Kognitif & Belajar"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:30` Saat VO: *"pucat adalah gejala lanjut."* → *Slab pill* Coral jatuh mantap (`back.out(1.6)`).
  - `1:34` Saat VO: *"Di Stadium Satu, cadangan feritin menipis..."* → Tangki Feritin Kartu 1 animasi turun dari `90% → 30%`, Hb tetap hijau stabil.
  - `1:39` Saat VO: *"Di Stadium Dua..."* → Kartu 2 menyala, indikator besi serum turun.
  - `1:44` Saat VO: *"Barulah di Stadium Tiga..."* → Kartu 3 menyala, Hb turun, label `"Kelopak Mata · Bibir · Telapak Tangan"` muncul (teks bersih tanpa gambar wajah!).
  - `1:51` Saat VO: *"Tanda awalnya samar: rewel, lesu, cepat lelah..."* → Baris chip gejala dini mekar beruntun (`stagger 0.2s`), diikuti badge otak `0–3 thn`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (Purnamasari, 2016; Windiastuti, 2013) · AAP (Baker & Greer, 2010) · CDC (2026)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Drift halus ke kanan mengikuti Stadium I → III (`x: 10px → -16px`). **Transisi keluar (`2:05.0`):** Chip `"Nafsu Makan Turun"` di Kartu 2 melesat ke tengah dan membesar (*radial card expand*) menjadi panggung **Slate `#45557A`** untuk `s05`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` saat tiap level tabung turun; `sfx-glass-ping` saat badge otak muncul.

### `s05` — Hormon Lapar *Ghrelin* & Kejujuran Bukti Ilmiah
- **Timing & Durasi + Act/Beat:** `2:06–2:48` (`42s`) · Act 2 · Beat: Penjelasan *ghrelin* vs *leptin*, dua studi pediatrik (Kucuk 2019 & Dogan 2013), dan kalibrasi kejujuran ilmiah (sampel kecil, bukan RCT).
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 lingkaran konsentris radar halus (`rgba(255,255,255,0.06)`) + Lapis 3 glow lembut Teal `#12977A` di kanan-bawah.
- **Komposisi Layar:** Teks hantu `"GHRELIN"` (`Fredoka 700 260px`, putih, `opacity: 0.06`). Kiri (`42%`): neraca hormon `svg-ghrelin-leptin-balance`. Kanan (`54%`): dua kartu data studi putih `#FFFFFF` bertumpuk (`Kucuk et al., 2019` & `Dogan et al., 2013`) + pita kejujuran bukti di bawah berlatar `#1A2744` teks terang.
- **Visual Hero:**
  - Kiri: `svg-ghrelin-leptin-balance` — batang neraca geometris dengan kapsul Star Yellow `#FCBF10` (`GHRELIN · Hormon Lapar`) naik ↑ dan kapsul Slate-100 `#E8EBF2` (`LEPTIN · Hormon Kenyang`) turun ↓ saat terapi besi berjalan `3 bulan`.
  - Kanan Atas (`Kucuk et al., 2019 · n = 19, 12–24 bln, pra-pasca`): Mini bar `Ghrelin`: `936,7` → **`1.284,7 pg/mL`** (`p < 0,001`) + `Leptin`: `3,4` → **`1,9 ng/mL`** (`p < 0,01`) + pill Teal `"Kalori ↑"`.
  - Kanan Tengah (`Dogan et al., 2013 · n = 30 vs 28 kontrol, 6 bln–6 thn`): Badge `"Ghrelin ↑ (p = 0,019)"` + `"Hepcidin ↑ (p = 0,038)"` + sub-catatan `"Biomarker serum · 3 bln besi oral"`.
  - Kanan Bawah (Kartu Navy `#1A2744`, chip ikon `Scale` kuning): `"Kejujuran Bukti: Sampel kecil (non-RCT) & mekanisme kompleks — namun terapi ADB bersama dokter konsisten memulihkan nafsu makan & kejar tumbuh."`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:09` Saat VO: *"...hormon lapar ghrelin versus hormon kenyang leptin."* → Kedua kapsul muncul pada neraca seimbang.
  - `2:15` Saat VO: *"Studi anak Kucuk 2019 pada 19 batita..."* → Kartu Kucuk masuk; batang `936,7 → 1.284,7` memanjang, neraca *ghrelin* terangkat ke atas!
  - `2:21` Saat VO: *"...serta Dogan 2013 pada 30 anak..."* → Kartu Dogan muncul di bawahnya, tag `"3 Bulan Besi Oral"` menyala.
  - `2:34` Saat VO: *"Jujur saja, sampelnya kecil, bukan uji acak besar..."* → Pita Navy kejujuran bukti meluncur masuk lembut tanpa mengecilkan optimisme.
  - `2:41` Saat VO: *"...memulihkan nafsu makan dan kejar tumbuh."* → Highlight Teal `#12977A` menyapu kata `"Pulihkan Nafsu Makan & Kejar Tumbuh"`.
- **Sitasi Mikro di Layar:** `Sumber: Kucuk et al. (2019, n=19, 12–24 bln) · Dogan et al. (2013, n=30 vs 28, 6 bln–6 thn) — studi kohort/prospektif non-acak` (`Poppins 500 23px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Zoom pelan `scale 1.0 → 1.025`. **Transisi keluar (`2:47.0`):** Poros bulat neraca berputar `90deg` dan memanjang menjadi cincin orbit 4 panah melingkar (*orbital spin morph*) membawa masuk panggung gelap **Navy-900 `#0F1A30`** untuk `s06`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-scale-shift` saat neraca *ghrelin* naik; `sfx-wood-tick` di dua kartu studi.

### `s06` — Lingkaran Setan ADB → GTM & Pemutus Siklus
- **Timing & Durasi + Act/Beat:** `2:48–3:05` (`17s`) · Act 2 · Beat: Merangkum siklus 2 arah ADB–GTM lalu memutusnya dengan harapan.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 *radial glow* Coral `#FF5757` (`opacity: 0.14`) bertransformasi menjadi Teal `#12977A` (`opacity: 0.24`) di detik `2:59` + Lapis 3 lingkaran grid halus.
- **Komposisi Layar:** Teks hantu `"SIKLUS"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah layar (`1320×740px`): diagram 4 kartu simpul melingkar (adaptasi langsung dari SVG MDX 2.1, diskalakan crisp `1920×1080`) + pill raksasa Teal di pusat.
- **Visual Hero:** `svg-vicious-cycle-adb` — 4 kartu simpul membulat tanpa left-border stripe:
  1. Kiri-Atas (Coral-100): `"1. Cadangan Besi Menipis"`
  2. Kanan-Atas (Yellow-100): `"2. Energi & Sinyal Lapar Turun"`
  3. Kanan-Bawah (Crimson-100): `"3. GTM · Tolak Lauk Padat"`
  4. Kiri-Bawah (Slate-100): `"4. Asupan Besi Kurang + Susu Berlebih"`
  Panah lengkung SVG (`strokeDashoffset`) mengalir searah jarum jam; lalu pada `2:59`, pill pusat miring `-2deg` Teal `#12977A` `"PUTUS SIKLUS DI SINI · Dokter · Terapi · Besi Heme"` menghantam pusat dan mengubah panah merah menjadi redup tenang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:49` Saat VO: *"lingkaran setan..."* → 4 simpul menyala bergantian searah jarum jam (`1 → 2 → 3 → 4`) tepat saat masing-masing disebut VO.
  - `2:59` Saat VO: *"Kita bisa memutusnya lewat evaluasi dokter..."* → Pill Teal pusat *pop* dengan *ripple ring* Teal, latar belakang bergeser dari aura Coral ke aura Teal hangat.
- **Sitasi Mikro di Layar:** `Disarikan dari IDAI (2013, 2016) · Kucuk et al. (2019) · Dogan et al. (2013)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift melingkar sangat tipis (`scale 1.0 → 1.03`). **Transisi keluar (`3:04.0`):** Pill Teal pusat memanjang vertikal menjadi pita pembelah tengah yang menyapu kiri-kanan (*center curtain wipe*) membuka panggung terang **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** BGM *swell* hangat di `2:59`; `sfx-wood-tick` 4 ketukan simpul; `sfx-glass-ping` cerah saat `"PUTUS SIKLUS"` muncul.

### `s07` — Zat Besi Heme vs Non-Heme & Penghambat Serapan
- **Timing & Durasi + Act/Beat:** `3:05–3:43` (`38s`) · Act 3: Aksi Harian & Kesiapan Konsultasi · Beat: Panduan praktis nutrisi di dapur (heme vs non-heme, vitamin C, hindari teh/pisah susu, formula `< 12 bln`).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 blok tint lembut kiri Teal-100 `#D5F1E8` (`opacity: 0.35`) & kanan Slate-100 `#E8EBF2` (`opacity: 0.55`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"HEME"` (`Fredoka 700 300px`, `#1A2744`, `opacity: 0.05`). Dua kolom utama atas (`height: 540px`): Kiri = Kartu Putih `"Zat Besi Heme · Serapan Tinggi"` (badge Teal); Kanan = Kartu Putih `"Zat Besi Non-Heme · Butuh Vitamin C"` (badge Slate + chip kuning `+ Vit C`). Baris bawah (`height: 180px`): dua strip horizontal berdampingan — `"Penghambat: Tanpa Teh · Pisah Susu"` (chip Coral) dan `"Bayi < 12 bln non-ASI: Formula Besi ~12 mg/L"` (chip Navy).
- **Visual Hero:** `svg-heme-vs-nonheme-plate` — ikon flat-vector geometris bersih:
  - Kiri: potongan daging merah, bentuk hati sederhana, ikan minimalis, telur — disatukan indikator serapan 5/5 bar Teal `#12977A` penuh.
  - Kanan: daun bayam, kubus tahu/tempe, biji kacang — indikator serapan 2/5 bar yang melonjak ke 4/5 saat chip kuning `"Vitamin C (Tomat · Brokoli · Jeruk · Pepaya)"` menempel di sampingnya.
  - Bawah-Kiri: ikon cangkir teh dengan garis silang Coral `"Tanin Teh — Hindari"` + ikon botol susu dengan tanda jam `"Pisahkan dari Makan Utama"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:08` Saat VO: *"Pertama, zat besi heme..."* → Kartu kiri muncul, 5 bar serapan Teal terisi cepat; tag kecil `"Bayam saja tak cukup"` berkedip lembut.
  - `3:18` Saat VO: *"Kedua, zat besi non-heme..."* → Kartu kanan masuk; saat VO menyebut *"vitamin C"*, chip kuning jatuh menempel dan bar serapan naik.
  - `3:28` Saat VO: *"Hindari teh untuk balita, pisahkan susu..."* → Strip bawah-kiri meluncur masuk dengan ikon silang rapi.
  - `3:35` Saat VO: *"...bayi di bawah 12 bulan non-ASI..."* → Strip bawah-kanan menampilkan pill `12 mg/L` (`tabular-nums`).
- **Sitasi Mikro di Layar:** `Sumber: CDC Iron — Infant & Toddler Nutrition (2026) · IDAI (2013, 2016)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan → bawah. **Transisi keluar (`3:42.0`):** Strip bawah-kanan meluas diagonal (*diagonal ribbon wipe*) menjadi panggung **Deep Teal `#0E7C64`** untuk `s08`.
- **Cue Musik & SFX:** BGM `-17 dB` ceria lembut; `sfx-glass-ping` saat badge Vitamin C menempel; `sfx-wood-tick` pada strip bawah.

### `s08` — Tes Lab Tanpa Cemas & Audit Harian 7 Hari
- **Timing & Durasi + Act/Beat:** `3:43–4:09` (`26s`) · Act 3 · Beat: Menurunkan kecemasan tes darah + ceklis praktik 7 hari di rumah.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint grid putih tipis (`opacity: 0.08`, spacing `40px`) + Lapis 3 halo lembut Teal `#12977A` di kanan-atas.
- **Komposisi Layar:** Teks hantu `"LAB & AKSI"` (`Fredoka 700 230px`, putih, `opacity: 0.06`). Kiri (`48%`): 3 kartu tabung lab bertahap + badge skrining `12 BLN`. Kanan (`48%`): kartu ceklis putih `"Audit 7 Hari di Rumah"` dengan 4 baris centang Teal (ikon `illo-journal.svg` mini di sudut).
- **Visual Hero:** `svg-lab-vials-clean` — 3 tabung ukur geometris minimalis berwarna putih-tint (nol jarum suntik, nol gambar darah menetes!):
  1. `"1. Darah Lengkap"` (`Hb & MCV`)
  2. `"2. Feritin Serum"` (`Cek Gudang Sejak Stadium I`)
  3. `"3. Profil Besi Tambahan"` (`Bila Perlu · Singkirkan Talasemia`)
  Di bawahnya pill Star Yellow `#FCBF10` teks Navy: `"Skrining Rutin ~Usia 12 Bulan (CDC, 2026)"`.
  Di kolom kanan: 4 baris ceklis dengan ikon Lucide 2px (`CheckCircle2` Teal): `≥ 1 Lauk Heme/Hari`, `Dampingi Vitamin C`, `Nol Teh · Pisah Susu`, `Catat 7 Hari + Buku KIA`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:46` Saat VO: *"...darah lengkap... feritin serum... profil besi tambahan..."* → Tiga kartu tabung menyala berurutan (`stagger 0.45s`).
  - `3:57` Saat VO: *"...skrining rutin sekitar usia 12 bulan."* → Pill kuning `12 BULAN` *pop* dengan *spring*.
  - `4:01` Saat VO: *"Di rumah, sajikan minimal satu sumber besi heme harian..."* → Keempat centang pada kartu kanan terisi satu per satu (`strokeDashoffset`).
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2016) · CDC (2026)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`4:08.0`):** Pita Alert Crimson `#B82B2B` naik cepat dari tepi bawah layar (*bottom-up curtain sweep*) membawa masuk panggung `s09`.
- **Cue Musik & SFX:** BGM `-17 dB`, mulai *crossfade* halus ke *low warm pad* saat transisi `4:08`; `sfx-wood-tick` pada 4 centang.

### `s09` — Kapan Harus ke Dokter? (Alert Crimson)
- **Timing & Durasi + Act/Beat:** `4:09–4:32` (`23s`) · Act 4: Rujukan Aman & Penutup · Beat: 5 kriteria tegas namun tenang kapan membawa si kecil ke Sp.A.
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette lembut `#8E1F1F` di tepi + Lapis 3 dot-grid halus `rgba(255,255,255,0.06)`. *(Warna Crimson khusus adegan Red Flag / Kapan ke Dokter sesuai kontrak Palette v1.1!)*
- **Komposisi Layar:** Teks hantu `"CEK Sp.A"` (`Fredoka 700 270px`, putih, `opacity: 0.06`). Header atas: chip lingkaran `#FDECEC` (`72×72px`, Lucide `Stethoscope` `#B82B2B`) + *slab pill* miring `-2deg` putih teks Crimson `"Kapan Harus ke Dokter Spesialis Anak?"`. Di bawahnya grid 5 kartu bersih `#FFFFFF` (`rx: 20px`, 3 baris atas + 2 baris bawah terpusat, **TANPA left-border stripe** — penanda memakai nomor bulat `#FDECEC` `tabular-nums` `01`–`05`).
- **Visual Hero:** 5 kartu kriteria dengan ikon Lucide 2px dalam chip `#FDECEC`:
  - `01` (`BatteryLow`): `"GTM + Lesu, Cepat Lelah, atau Sangat Rewel"`
  - `02` (`TrendingDown`): `"Kurva BB Buku KIA Mendatar / Turun 1–2 Bulan"`
  - `03` (`MilkOff` / `CupSoda`): `"Susu Berlebih & Terus Tolak Protein Hewani"`
  - `04` (`Eye` / `AlertCircle`): `"Tampak Pucat (Kelopak Mata/Bibir) atau Pica"`
  - `05` (`CalendarCheck`): `"Mendekati Usia 12 Bulan / Riwayat Prematur"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:09` Saat VO: *"Segera konsultasi ke Dokter Spesialis Anak..."* → Header stetoskop & slab putih terkunci mantap.
  - `4:12`–`4:29`: Setiap kartu `01` s.d. `05` menyala naik (`y: +24 → 0`, `scale 0.96 → 1.0`) tepat ketika frasanya diucapkan VO, tanpa berkedip agresif.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2013, 2016) · AAP (2010) · CDC (2026) · Evaluasi langsung oleh Sp.A` (`Poppins 500 24px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil terkendali (`scale 1.0 → 1.015` lambat agar berwibawa dan anti-panik). **Transisi keluar (`4:31.0`):** Kelima kartu menyatu ke tengah dan melakukan **3D flip (`rotateY 0 → 180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` (dua ketukan rendah halus) saat masuk `4:09`; *warm low piano pad* `-19 dB`; `sfx-wood-tick` sangat halus per kartu.

### `s10` — Penutup & Jembatan ke Lesson 2.2
- **Timing & Durasi + Act/Beat:** `4:32–4:47` (`15s`) · Act 4 · Beat: Ringkasan satu kalimat yang melekat + preview Lesson 2.2 + CTA ke bacaan & kuis.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow hangat Teal `#12977A` (kiri) & Star Yellow `#FCBF10` (kanan) + Lapis 3 3 aksen confetti geometris tipis bergaya KidoMido.
- **Komposisi Layar:** Teks hantu `"2.2 NEXT"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah atas: `logo-mark.svg` KidoMido + pernyataan inti kinetik besar. Tengah bawah: kartu jembatan `"Berikutnya · Lesson 2.2"` dengan 2 chip preview (`APSS 48–72 Jam` & `Konstipasi Fungsional`) + satu tombol CTA primer **Teal `#12977A`** dengan `--shadow-cta`.
- **Visual Hero:** Kalimat kunci `"Wajah Belum Pucat ≠ Cadangan Zat Besi Aman"` (`Fredoka 700 62px`, putih, dengan sorotan Star Yellow pada `≠`) → kartu preview `Lesson 2.2` → CTA pill Teal `"Pelajari Tabel, Mitos & Kuis di Bawah →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:33` Saat VO: *"Wajah belum pucat belum tentu zat besi aman."* → Kalimat kunci masuk kata-per-kata dengan highlight kuning.
  - `4:38` Saat VO: *"Di Lesson 2.2, kita bedah..."* → Kartu preview `Lesson 2.2` meluncur dari kanan dengan 2 chip saluran cerna.
  - `4:43` Saat VO: *"Yuk pelajari tabel, bongkar mitos, dan kuis di bawah!"* → Tombol CTA Teal berdenyut halus sekali (`scale 1.0 → 1.04 → 1.0`).
- **Sitasi Mikro di Layar:** `—` (Penutup & jembatan ke Lesson 2.2).
- **Gerak Kamera & Transisi Morfik:** Drift melayang tenang; tahan frame bersih 1,5 detik untuk *end-card* player web.
- **Cue Musik & SFX:** BGM penuh kembali hangat di `-16 dB`, `sfx-warm-chime` di `4:33`, lalu *swell* `-10 dB` dan *fade out* halus di `4:46`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-01`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| SKRT **2001** (historis): `48,1%` balita & `64,8%` bayi 6–12 bln (`61,3%` 0–6 bln) | 100% cocok | Windiastuti (IDAI, 2013) & Purnamasari (IDAI, 2016) — `edukasi_klinis` (mengutip SKRT 2001) |
| Riskesdas **2018**: `38,5%` anemia semua penyebab balita `0–59 bln` (`N = 2.513`, IK 95% `36,6%–40,4%`) | 100% cocok | Kemenkes RI, *Laporan Nasional Riskesdas 2018* (2019, Tabel 16.4.7 hal. 523) — `observasional` (survei nasional) |
| SKI **2023**: `23,8%` anemia semua penyebab balita `0–4 thn` (`N = 2.690`, IK 95% `20,9%–27,0%`) ≈ hampir 1 dari 4 balita | 100% cocok | BKPK Kemenkes RI, *SKI 2023 dalam Angka* (2024, Tabel 14.138 hal. 907) — `observasional` (survei nasional) |
| Batas ambang Hb WHO 2024 pada SKI 2023: `< 10,5 g/dL` (6–23 bln) & `< 11,0 g/dL` (24–59 bln) | 100% cocok | BKPK Kemenkes RI, *SKI 2023 dalam Angka* (2024, hal. 906) — `observasional` / rujukan `WHO 2024` |
| 3 Stadium ADB (I: feritin turun/Hb normal; II: besi serum turun; III: Hb turun & pucat jelas) + gejala awal samar | 100% cocok | Purnamasari (IDAI, 2016) — `edukasi_klinis` |
| Defisiensi besi usia `0–3 tahun` berisiko pada perkembangan saraf & kesulitan belajar | 100% cocok | Baker & Greer / AAP (2010, PMID `20923825`) — `pedoman`; CDC *Iron* (2026) — `edukasi_klinis` |
| Kucuk et al. (2019): `n = 19` anak `12–24 bln` (pra-pasca tanpa kontrol, terapi oral 3 bln `5 mg/kgBB/hari`): *ghrelin* `936,7 → 1.284,7 pg/mL` (`p < 0,001`), *leptin* `3,4 → 1,9 ng/mL` (`p < 0,01`), kalori ↑ (`p < 0,001`) | 100% cocok | Kucuk et al., *J Pediatr Endocrinol Metab* (2019, PMID `30796846`) — `kohort` (prospektif non-acak) |
| Dogan et al. (2013): `n = 30` ADB vs `n = 28` kontrol (`6 bln–6 thn`, terapi oral 3 bln): *ghrelin* ↑ (`p = 0,019`), *hepcidin* ↑ (`p = 0,038`) | 100% cocok | Dogan et al., *J Clin Lab Anal* (2013, `PMC6807358`) — `kohort` (kasus-kontrol prospektif) |
| Besi heme (daging, hati, ikan, unggas, telur) > mudah diserap vs non-heme (butuh vitamin C); teh (tanin) & susu berlebih menghambat serapan | 100% cocok | CDC *Iron* (2026) & IDAI (2013, 2016) — `edukasi_klinis` |
| Formula bayi standar terfortifikasi besi `12 mg/L` (< 12 bln non-ASI) & skrining anemia sekitar usia `12 bulan` | 100% cocok | CDC *Iron* (2026) — `edukasi_klinis` |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-1`)
1. **DILARANG mengutip `PMC7272047` (Ghrayeb et al., 2020):** Itu adalah studi pada **orang dewasa (18–98 tahun)** dengan terapi **besi intravena**, arah *acylated ghrelin*-nya justru turun (berlawanan), dan penulisnya secara eksplisit melarang ekstrapolasi ke anak. Jangan tampilkan di VO maupun sitasi layar!
2. **DILARANG menyebut angka `48,1%` atau `64,8%` sebagai data terkini:** Wajib selalu dilabeli **SKRT tahun 2001 (historis)** dan disandingkan dengan **Riskesdas 2018 (`38,5%`)** serta **SKI 2023 (`23,8%` + catatan batas Hb baru WHO 2024)**.
3. **DILARANG menyebut Riskesdas 2018 / SKI 2023 sebagai "prevalensi khusus ADB":** Keduanya mengukur **anemia semua penyebab berdasarkan kadar Hb**, sementara ADB adalah penyebab terseringnya pada anak.
4. **DILARANG mengklaim studi *ghrelin* anak sebagai RCT besar atau sebab-akibat mutlak:** Wajib sampaikan jujur bahwa `Kucuk (2019, n = 19)` dan `Dogan (2013, n = 30 vs 28)` adalah studi pediatrik kecil non-acak dan mekanisme hormonalnya kompleks.
5. **DILARANG menganjurkan pembelian/pemberian suplemen zat besi dosis terapi mandiri tanpa evaluasi dokter** (risiko salah tatalaksana pada talasemia/infeksi).
6. **DILARANG menyebut merek komersial** (merek suplemen zat besi, vitamin, sereal fortifikasi, atau susu formula) dan **DILARANG menampilkan wajah manusia, maskot, emoji, gambar jarum suntik realistis/darah gore, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-1.jpg`)
- **Stage:** Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan dan Coral `#FF5757` tipis di kiri-bawah + dot-grid halus.
- **Komposisi (Rule of Thirds, terbaca jelas pada ukuran kartu `320px`):**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `#12977A` `"MODUL 2 · LESSON 2.1"` + logo mark KidoMido kecil di kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 84px`, putih): **"Nggak Pucat,"** / **"Tapi Kurang Zat Besi?"** (kata *"Zat Besi"* beraksen Star Yellow `#FCBF10`). Sub-pill Slate `"Anemia & Hormon Lapar"`.
  - Kanan: Hero flat-vector SVG **3 tangki level Feritin–Hb** (menunjukkan Stadium I–II kuning/coral saat Hb masih tampak penuh) + chip bulat mengambang `"≈ 1 dari 4 Balita (SKI 2023)"`.
  - **Aturan Keras:** Nol wajah/karakter manusia, nol emoji, nol teks kecil bertumpuk, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-01-anemia-defisiensi-besi.mdx`
*(Disarankan saat video selesai dirender — jangan edit file MDX pada tahap brief ini)*

| Lokasi di `02-01-anemia-defisiensi-besi.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Seberapa Sering Anemia pada Balita Indonesia?` | `<Timestamp t="0:41" label="Lihat grafik SKRT 2001 vs Riskesdas 2018 vs SKI 2023" />` | `s03` — Grafik 3 survei + cutoff WHO 2024 |
| Di bawah heading `## Pucat Adalah Gejala Lanjut: Kenali 3 Stadium ADB` | `<Timestamp t="1:29" label="Lihat animasi 3 stadium feritin & Hb" />` | `s04` — Tangki Stadium I, II, III |
| Di bawah heading `## Mengapa Kurang Zat Besi Menurunkan Nafsu Makan?` | `<Timestamp t="2:06" label="Penjelasan hormon ghrelin vs leptin" />` | `s05` — Neraca *ghrelin–leptin* & 2 studi anak |
| Di bawah `<Diagram title="Lingkaran Setan ADB...">` | `<Timestamp t="2:48" label="Simak siklus ADB–GTM dan cara memutusnya" />` | `s06` — Diagram siklus & pemutus Teal |
| Di bawah heading `## Mengapa Batita Rentan ADB? Kenali Besi Heme vs Non-Heme` | `<Timestamp t="3:05" label="Beda serapan besi heme vs non-heme" />` | `s07` — Piring perbandingan + Vit C + larangan teh |
| Di bawah heading `## Pemeriksaan Laboratorium Apa yang Biasanya Dipertimbangkan Dokter?` | `<Timestamp t="3:43" label="Gambaran tes lab tanpa cemas" />` | `s08` — 3 tabung lab & skrining 12 bulan |
| Di dalam / tepat sebelum `<Callout type="doctor">` | `<Timestamp t="4:09" label="Ringkasan kapan harus ke Sp.A" />` | `s09` — Layar Alert Crimson 5 kriteria |
