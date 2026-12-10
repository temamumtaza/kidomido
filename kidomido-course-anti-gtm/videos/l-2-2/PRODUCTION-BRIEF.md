# Production Brief — Lesson 2.2: Alergi Susu Sapi & Konstipasi Fungsional (`videos/l-2-2/`)

Dokumen ini adalah panduan produksi menyeluruh (*all-out*) siap eksekusi untuk Motion Designer / HyperFrames Engineer dan Voice Director dalam memproduksi video **Lesson 2.2 — Alergi Susu Sapi & Konstipasi Fungsional** untuk Kursus Anti-GTM KidoMido.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Folder** | `l-2-2` · `videos/l-2-2/` (Output: `public/videos/l-2-2.mp4`, `l-2-2.jpg`, `l-2-2.vtt`) |
| **Judul & Subjudul** | **Alergi Susu Sapi & Konstipasi Fungsional** — *Gejala saluran cerna tipe lambat dan siklus menahan BAB pemicu cepat kenyang* |
| **Sumber MDX & Evidence** | `content/modul-02/02-02-alergi-susu-sapi-konstipasi.mdx` · `research/modul-02-evidence.md` (`M2-C03`, `M2-C04`) & kalibrasi mBSFS-C (`research/modul-04-evidence.md` `M4-C03`) |
| **Resolusi & Mesin Render** | `1920×1080` (16:9), `30 fps`, HyperFrames (HTML + CSS + GSAP 3 `window.__timelines`, SVG inline murni) |
| **Target Durasi** | **~4:39** (`279 detik` termasuk jeda transisi morfik ~1s/scene; selaras slot `4:45` pada frontmatter MDX) |
| **Jumlah Kata VO & Ritme** | **581 kata** (eksak di `vo-script.txt`), ritme bicara hangat **`~130 WPM`** (`~2,18 kata/detik` + jeda napas antar-scene) |
| **Jumlah Scene** | **11 Scene** (`s01` s.d. `s11`, 4 Act) |
| **Arc Emosi** | Empati fisik yang akrab (bayangkan perut melilit / 4 hari tak BAB) → Ketelitian detektif saluran cerna (gejala lambat 48–72 jam) → Rem anti-panik & anti-overdiagnosis (ESPGHAN 2024) → Pencerahan mekanisme (*stool withholding* & *soiling*) → Berdaya dengan alat ukur objektif (mBSFS-C 5 tipe) → Tegas & jelas (*Kapan ke IGD / Sp.A*) → Tenang lanjut ke Lesson 2.3 |

### 1.1 Palet Resmi v1.1 "Teal Kalem" (Exact Hex)
- **Navy:** `#1A2744` (`--navy`), `#0F1A30` (`--navy-900`)
- **Teal:** `#12977A` (`--teal`), `#0E7C64` (`--teal-700`), `#D5F1E8` (`--teal-100`)
- **Kidomido Red / Coral:** `#FF5757` (`--coral`), `#E5483F` (`--coral-700`), `#FFE4E0` (`--coral-100`)
- **Star Yellow:** `#FCBF10` (`--yellow`), `#C99300` (`--yellow-700`), `#FFF2C7` (`--yellow-100`)
- **Slate:** `#5B6B8F` (`--slate`), `#45557A` (`--slate-700`), `#E8EBF2` (`--slate-100`)
- **Alert Crimson (KHUSUS Scene `s10` Kapan Harus ke IGD / Dokter):** `#D93B3B` (`--danger`), `#B82B2B` (`--danger-700`), `#FDECEC` (`--danger-100`)
- **Off-White & Netral:** `#F6F7F4` (`--bg`), `#FFFFFF` (`--surface`), `#F1F0EA` (`--surface-alt`), `#E7E5DD`

### 1.2 Tipografi & Aturan Visual Keras
- **Display / Angka:** `Fredoka` (`600`–`700`, `/public/fonts/Fredoka.woff2`), wajib `tabular-nums` pada angka jam (`48–72 jam`), persentase (`5–7,5%`, `16%`, `25%`, `90–95%`, `14,4%`, `6,2%`), durasi (`2–4 minggu`, `≥ 1 bulan`), dan tipe `1–5`.
- **Body / Sitasi Mikro:** `Poppins` (`400`, `500`, `600`), sitasi pojok bawah `24px–26px` WCAG AA.
- **ATURAN VISUAL KERAS:**
  1. **TANPA maskot, TANPA wajah atau karakter manusia** (termasuk saat menggambarkan postur *stool withholding* — gunakan diagram siluet piktogram abstrak kaki/titik sudut ruang atau ikon tanda panah & label kartu, **bukan** wajah anak menangis/mengejan!), **TANPA emoji**.
  2. **TANPA garis tepi kiri tebal (*left-border stripe*)** pada kartu — gunakan chip ikon lingkaran tint-100 (`64×64px`) atau pill badge miring (`-2deg` s.d. `-3deg`).
  3. **NOL visual anatomi jorok/menyeramkan** — representasikan feses mBSFS-C dengan bentuk geometris lembut seragam warna Slate/Teal/Crimson persis bahasa SVG `StoolScale.tsx` KidoMido, dan saluran cerna/rektum–kandung kemih sebagai diagram dua ruang skematik bersih!

### 1.3 Daftar Aset Brand & Flat-Vector SVG Wajib
- **Aset Brand Eksisting (`public/brand/`):**
  - `public/brand/logo-mark.svg` (`s01`, `s11`)
  - `public/brand/illo-potty.svg` (ikon lembut adaptasi *toilet training* di `s06`)
  - `public/brand/illo-journal.svg` (catatan 7 hari di `s09`)
- **Instrumen & Objek Flat-Vector SVG Custom:**
  1. `svg-dual-tummy-clues`: Dua piringan detektif abstrak (gelombang waktu susu vs ruang penuh tekanan) (`s01`).
  2. `svg-apss-timeline`: Garis waktu horizontal `0 Jam` → `Menit–2 Jam (Cepat)` → `48–72 Jam (Lambat Non-IgE)` + chip tumpang tindih `~16% GER` (`s03`).
  3. `svg-espghan-funnel-protocol`: Timbangan *Overdiagnosis > Underdiagnosis* + 3 kartu protokol baku emas (`Evaluasi Sp.A · Lab ~25%` → `Uji Eliminasi 2–4 Mgg` → `Wajib Uji Provokasi Oral`) (`s04`).
  4. `svg-rome4-calendar`: Kalender bulanan berpenanda `≥ 1 BULAN` + 6 chip kriteria Rome IV (`< 4 thn`) + meter `90–95% Fungsional` (`s05`).
  5. `svg-withholding-cycle`: Diagram siklus 4 simpul *Nyeri BAB* → *Stool Withholding* → *Massa Feses Menumpuk* → *Early Satiety & GTM* + stempel bongkar mitos `"Bukan Mengejan → Sedang Menahan!"` (`s06`).
  6. `svg-overflow-and-bbd`: Dua skematik ruang bersih — Kiri: tabung aliran menyempit dengan rembesan tipis (*Soiling / "Diare Palsu"*); Kanan: dua ruang berdampingan (Rektum penuh menekan Kandung Kemih → Risiko ISK / BBD) (`s07`).
  7. `svg-mbsfs-c-5types`: Rekreasi vektor tajam 5 tipe mBSFS-C persis gaya `app/components/course/StoolScale.tsx` (`Tipe 1` s.d. `Tipe 5`, atribusi Lane et al., 2011) + badge besar `"< 6 Tahun: Orang Tua yang Mengamati & Mencatat"` (`s08`).
- **Ikon UI (Lucide 2px dalam chip tint-100):** `Clock`, `ShieldCheck`, `Scale`, `CalendarDays`, `RotateCw`, `AlertTriangle`, `Droplets`, `ClipboardList`, `Siren`, `Stethoscope`, `ArrowRight`.

### 1.4 Panduan Pelafalan Istilah Medis & Inggris

| Istilah Tertulis | Pelafalan Ramah Telinga (Indonesia) | Catatan Penekanan |
| :--- | :--- | :--- |
| **APSS** | *a-pe-es-es* | Dieja tegas setelah "Alergi Protein Susu Sapi" |
| **ESPGHAN** | *es-pe-gan* (atau *es-pi-gan*) | Ringan, konsisten sepanjang seri Modul 2 |
| **Overdiagnosis / Underdiagnosis** | *o-ver-di-ag-no-sis* / *an-der-di-ag-no-sis* | Artikulasi jelas di dua kata kontras |
| **Rome Empat (Rome IV)** | *rom em-pat* | Di `vo-script.txt` ditulis "Rome Empat" agar TTS tidak membaca "I-V" |
| **Stool withholding** | *stul wit-hol-ding* | Jelas lalu langsung diikuti "alias sengaja menahan BAB" |
| **Early satiety** | *er-li sa-ta-ye-ti* | Lembut, langsung disambung "cepat kenyang" |
| **Soiling** | *soi-ling* | Jelas, disambung "rembesan feses cair" |
| **IAUI** | *i-a-u-i* | Singkatan Ikatan Ahli Urologi Indonesia |
| **mBSFS-C** | *em-be-es-ef-es-se* | Dieja tenang dan jernih |
| **Lane** | *lein* (penulis *Lane et al., 2011*) | Halus |
| **GER / GERD** | *ger* / *gerd* (di `s03` disebut *refluks*, di `s11` *gerd*) | Jernih, natural |
| **IGD** | *i-ge-de* | Tegas namun tetap tenang |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### 2.1 Karakter Suara & Delivery
- **Persona:** Hangat, akrab, teliti namun sangat menenangkan — khususnya saat meredakan kepanikan orang tua soal "jangan-jangan anakku alergi susu" (ESPGHAN 2024) dan mematahkan rasa bersalah orang tua yang sempat menyangka anak "sedang mengejan" saat *stool withholding*.
- **Sapaan Wajib:** **"Bunda, Ayah"** / **"Bunda dan Ayah"** dan **"si kecil"**.
- **Tempo:** **`~130 WPM`** (`~2,18 kata/detik`), dengan sedikit perlambatan empatik di `s04` (peringatan *overdiagnosis*), `s06` (bongkar salah paham *stool withholding*), dan `s10` (pemisahan tegas IGD vs kontrol Sp.A).

### 2.2 Perintah CLI TTS (Siap Copy-Paste — OpenRouter Gemini TTS)

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-2/vo-script.txt \
  --out videos/l-2-2/assets/vo.wav \
  --instructions "Bahasa Indonesia natural, hangat, empatik, dan menenangkan seperti edukator kesehatan anak terpercaya. Ritme sedang ~130 kata per menit, artikulasi jernih pada istilah medis (APSS, ESPGHAN dibaca es-pe-gan, overdiagnosis, underdiagnosis, Rome Empat, stool withholding dibaca stul wit-hol-ding, early satiety dibaca er-li sa-ta-ye-ti, soiling, IAUI, mBSFS-C dibaca em-be-es-ef-es-se). Beri jeda halus antar paragraf; nada waspada namun anti-panik di bagian tanda bahaya."
```

### 2.3 Desain Musik Bed (BGM) & SFX Mikro
- **Musik Bed Utama (`assets/bgm.wav`):** *Warm Acoustic Marimba & Soft Plucked Guitar* (`90 BPM`, `F Major`), memberi rasa "runtut dan menenangkan perut yang penuh".
- **Ducking:** Intro `-11 dB` → *duck* ke **`-17` s.d. `-18 dB`** (`data-volume="0.18"`) selama VO; *swell* hangat +3 dB pada transisi Bagian 1 (APSS) ke Bagian 2 (Konstipasi) di `1:52`; di `s10` (Alert Crimson IGD / Sp.A) turun ke *warm steady low piano pad* `-19 dB` (`data-volume="0.14"`); kembali penuh di `s11` lalu *fade out*.
- **SFX Mikro (`-20` s.d. `-24 dB`):** `sfx-clock-tick-soft` (timeline 48–72 jam di `s03`), `sfx-scale-shift` (timbangan overdiagnosis di `s04`), `sfx-wood-tick` (kriteria Rome IV & 5 tipe mBSFS-C), `sfx-soft-whoosh` (transisi morfik), `sfx-crimson-pulse` (masuk `s10`), `sfx-warm-chime` (`s11`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Sinkronisasi:** 100% identik kata-per-kata dengan `videos/l-2-2/vo-script.txt` (`581 kata`, `~4:39`).

### [s01 · 0:00–0:22] Pembuka — Empati Dua Teka-Teki Perut
[hangat, mengajak berempati dengan ringan]
Bunda, Ayah, bayangkan kita sedang sakit perut melilit atau empat hari tidak buang air besar. [jeda 0.35s] Melihat makanan saja langsung **enek**, bukan? Hal serupa bisa dirasakan si kecil. [jeda 0.45s] [nada detektif ramah] Di **Lesson 2.2** kita menyelidiki dua tersangka saluran cerna pemicu GTM: **Alergi Protein Susu Sapi** dan **konstipasi fungsional**.

### [s02 · 0:22–0:41] Catatan Medis Penting
[tenang, jernih, penuh tanggung jawab]
**Catatan medis penting** dulu. Materi ini bersifat **edukatif** agar Bunda dan Ayah mencatat gejala secara objektif, **bukan mendiagnosis sendiri**. [jeda 0.4s] [penekanan lembut] Jangan menghentikan seluruh produk susu jangka panjang atau memberi **obat pencahar** pada bayi dan batita tanpa arahan Dokter Spesialis Anak.

### [s03 · 0:41–1:16] APSS Saluran Cerna — Pola Lambat 48–72 Jam & 16% Tumpang Tindih GER
[informatif, runtut, jelas pada angka waktu]
Pertama, **Alergi Protein Susu Sapi** atau **APSS**, yang menurut IDAI 2013 mengenai **5 sampai 7,5 persen** bayi penerima susu sapi, dan **10 sampai 30 persen** bisa bereaksi silang dengan kedelai. [jeda 0.35s] Berbeda dari reaksi cepat dalam menit sampai 2 jam, gejala saluran cerna APSS umumnya muncul **lambat**, **48 sampai 72 jam** pascapaparan: kolik, muntah, nyeri perut, tinja berlendir darah, diare lebih dari 14 hari, sembelit, bahkan sekitar **16 persen** bayi riwayat refluks memperlihatkan gejala APSS.

### [s04 · 1:16–1:53] Peringatan ESPGHAN 2024 — Waspada *Overdiagnosis* & Uji Eliminasi–Provokasi
[waspada bijak, menenangkan agar tidak asal pantang]
Namun detektif bijak perlu hati-hati. Pedoman **ESPGHAN 2024** memperingatkan **overdiagnosis** APSS jauh lebih sering daripada underdiagnosis. [jeda 0.35s] Rewel sendirian, gumoh ringan, perubahan tinja sesaat, atau bercak darah sesekali **bukan** langsung berarti APSS. Pantang tanpa konfirmasi berisiko mengganggu gizi dan pola makan, dan ibu menyusui tidak dianjurkan pantang bila bayi tanpa gejala. [jeda 0.4s] [penekanan tegas lembut] Karena tes lab saluran cerna hanya positif sekitar **25 persen** kasus, baku emasnya adalah **uji eliminasi 2 sampai 4 minggu** yang **wajib diikuti uji provokasi oral** bersama dokter.

### [s05 · 1:53–2:25] Konstipasi Fungsional & Kriteria Rome IV (≥ 1 Bulan)
[transisi segar, rapi, terstruktur]
Tersangka kedua lebih sering: **konstipasi fungsional**, mencakup **90 sampai 95 persen** sembelit anak, dengan prevalensi global Rome Empat sebesar **14,4 persen** dan Asia **6,2 persen**. [jeda 0.4s] Kriteria **Rome Empat** mempercepat evaluasi menjadi **minimal satu bulan** bila ada minimal dua tanda pada anak di bawah 4 tahun: BAB dua kali seminggu atau kurang, menahan BAB, tinja keras atau nyeri, berdiameter besar, massa feses di rektum, atau kecepirit setelah latihan toilet.

### [s06 · 2:25–2:55] Lingkaran Setan *Stool Withholding* → *Early Satiety* → GTM
[mengungkap fakta "aha!" dengan hangat & tidak menyalahkan]
Di usia **18 sampai 36 bulan** atau saat latihan toilet, pengalaman BAB nyeri memicu **stool withholding** alias sengaja menahan BAB. [jeda 0.4s] [penekanan "aha!"] Ingat, saat anak bersembunyi di pojok, berjinjit, menyilangkan kaki, atau melengkungkan punggung, ia **bukan mengejan**, melainkan **menahan tinja** karena takut sakit. [jeda 0.35s] Feses makin keras dan menumpuk, memicu cepat kenyang atau **early satiety**, rewel, dan nafsu makan turun, yang mereda setelah feses besar keluar.

### [s07 · 2:55–3:15] Dua Jebakan Tersembunyi — *Soiling* & Risiko ISK (BBD)
[jernih, membuka wawasan baru]
Waspadai **dua jebakan tambahan**. Pertama, **soiling** atau rembesan feses cair melewati sumbatan tinja keras yang sering dikira diare. [jeda 0.35s] Kedua, rektum penuh menekan kandung kemih sehingga meningkatkan risiko **Infeksi Saluran Kemih**; Panduan **IAUI 2022** menegaskan mengobati konstipasi penting menurunkan kekambuhan infeksi ini.

### [s08 · 3:15–3:40] Skala mBSFS-C (5 Tipe Anak) & Pengamatan Orang Tua (< 6 Tahun)
[praktis, ramah, membimbing]
Catat konsistensi BAB memakai skala **lima tipe** khusus anak **mBSFS-C** dari Lane 2011, bukan tujuh tipe dewasa. [jeda 0.3s] **Tipe Satu dan Dua** keras cenderung konstipasi, **Tipe Tiga** halus ideal, **Tipe Empat** sangat lunak, **Tipe Lima** cair. [jeda 0.4s] [penekanan lembut] Untuk anak **di bawah 6 tahun**, **orang tua dan pengasuhlah** yang mengamati langsung feses lalu mencatat tipenya.

### [s09 · 3:40–3:57] Coba di Rumah — Catatan Detektif 7 Hari
[ringan, actionable, suportif]
**Tujuh hari** ke depan, catat frekuensi dan tipe feses, amati postur menahan BAB **tanpa memarahi** atau memaksa duduk di kloset, pantau jeda susu **48 sampai 72 jam**, serta cukupi air putih dan serat bertahap.

### [s10 · 3:57–4:22] Kapan Harus ke IGD / Dokter? (Alert Crimson)
[waspada namun tenang, bedakan jelas gawat darurat vs jadwal Sp.A]
**Segera ke IGD** jika muncul tanda alergi berat: bibir atau kelopak mata bengkak, biduran menyeluruh, mengi, sesak, atau lemas mendadak. [jeda 0.45s] Ke **Dokter Spesialis Anak** bila muntah berulang, diare lebih dari 14 hari, tinja berdarah berulang, berat badan turun, sembelit **minimal satu bulan**, perut sangat kembung, **soiling**, atau disertai demam dan keluhan berkemih.

### [s11 · 4:22–4:39] Penutup & Jembatan ke Lesson 2.3
[hangat, lega, menyemangati]
**Catatan objektif membuat kita tenang**: tak luput gejala lambat, tak pula pantang berlebihan. [jeda 0.4s] Di **Lesson 2.3** kita bedah **GERD versus gumoh normal** dan **overfeeding susu**. Yuk coba skala mBSFS-C, studi kasus, dan kuis di bawah!

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

### `s01` — Pembuka: Dua Teka-Teki Perut
- **Timing & Durasi + Act/Beat:** `0:00–0:22` (`22s`) · Act 1: Membuka Investigasi Saluran Cerna · Beat: Empati kondisi perut tidak nyaman + perkenalan 2 tersangka.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 mesh glow Teal `#12977A` (kiri) & Star Yellow `#FCBF10` (kanan) + Lapis 3 dot-grid halus `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"02.2 · CERNA"` (`Fredoka 700 260px`, `opacity: 0.06`). Logo mark kanan-atas. Tengah layar: dua kartu simetris mengambang (`APSS` di kiri dengan chip jam Star Yellow, `Konstipasi` di kanan dengan chip kalender Coral) bertemu di atas mangkuk datar yang tertutup garis gelombang lembut.
- **Visual Hero:** `svg-dual-tummy-clues` — 2 emblem geometris flat-vector (tetes susu dalam jam `48–72j` + ruang pipa penuh bertekanan) terhubung panah halus menuju pill `"GTM?"`. **Nol wajah/maskot/emoji.**
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"...sakit perut melilit atau empat hari tidak buang air besar."* → Dua chip empati muncul bergantian (`stagger 0.5s`): `"Perut Melilit"` & `"4 Hari Tak BAB"`.
  - `0:12` Saat VO: *"Di Lesson 2.2... Alergi Protein Susu Sapi dan konstipasi fungsional."* → *Slab pill* miring `-2deg` Teal `"LESSON 2.2 · SALURAN CERNA"` + dua kartu judul besar putih `"1. APSS"` & `"2. Konstipasi Fungsional"`.
- **Sitasi Mikro di Layar:** `—` (Pembuka Lesson 2.2).
- **Gerak Kamera & Transisi Morfik:** Drift lambat `scale 1.0 → 1.03`. **Transisi keluar (`0:21.2`):** Kedua kartu membuka ke sisi kiri-kanan (*horizontal split doors*) menyingkap panggung terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** BGM `-11 dB` → *duck* `-17 dB`; `sfx-wood-tick` pada dua kartu; `sfx-soft-whoosh` keluar.

### `s02` — Catatan Medis Penting
- **Timing & Durasi + Act/Beat:** `0:22–0:41` (`19s`) · Act 1 · Beat: Disclaimer edukatif — jangan pantang susu permanen atau beri pencahar mandiri.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dot-grid Slate `#E8EBF2` + Lapis 3 halo lingkaran Teal-100 `#D5F1E8` di kiri-bawah.
- **Komposisi Layar:** Teks hantu `"AMAN"` (`Fredoka 700 320px`, `opacity: 0.05`). Satu kartu putih terpusat (`1480px`, `rx: 28px`, **tanpa left-border stripe**) berisi chip lingkaran Teal `ShieldCheck` + 2 pill larangan aman berwarna Coral-100 `#FFE4E0` di bagian bawah.
- **Visual Hero:** Perisai medis SVG minimalis + dua chip peringatan rapi: `"Jangan Hentikan Susu Jangka Panjang Sendiri"` & `"Jangan Beri Obat Pencahar Tanpa Sp.A"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:22` Saat VO: *"Catatan medis penting dulu."* → *Slab pill* Navy miring `-2deg` `"CATATAN MEDIS PENTING"` + sub-label `"Edukasi Objektif ≠ Diagnosis Mandiri"`.
  - `0:30` Saat VO: *"Jangan menghentikan seluruh produk susu... atau memberi obat pencahar..."* → Kedua chip Coral-100 meluncur masuk dari bawah (`stagger 0.45s`).
- **Sitasi Mikro di Layar:** `Catatan Edukasi Klinis · Konsultasi & resep hanya melalui Dokter Spesialis Anak (Sp.A)` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `y: 0 → -12px`. **Transisi keluar (`0:40.2`):** Ikon jam kecil di pojok kanan kartu meluas secara horizontal menjadi garis sumbu waktu gelap (*timeline bar wipe*) membuka **Navy `#1A2744`** untuk `s03`.
- **Cue Musik & SFX:** BGM `-18 dB`; `sfx-glass-ping` perisai; `sfx-soft-whoosh` keluar.

### `s03` — APSS Saluran Cerna: Pola Lambat 48–72 Jam & 16% GER
- **Timing & Durasi + Act/Beat:** `0:41–1:16` (`35s`) · Act 2: Mengurai APSS Tanpa Panik · Beat: Angka kejadian IDAI 2013, kontras reaksi cepat vs lambat `48–72 jam`, spektrum gejala & `~16%` tumpang tindih GER.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 garis skala jam vertikal halus (`opacity: 0.08`) + Lapis 3 radial glow Star Yellow `#FCBF10` (`opacity: 0.16`) tepat di titik `48–72 Jam`.
- **Komposisi Layar:** Angka hantu `"48–72 JAM"` (`Fredoka 700 240px`, `tabular-nums`, `opacity: 0.06`). Atas: 2 pill data prevalensi (`5–7,5% Bayi Penerima Susu Sapi` & `10–30% Reaksi Silang Kedelai`). Tengah: timeline horizontal panjang `svg-apss-timeline`. Bawah: deret chip gejala + badge sorotan `"~16% Bayi Riwayat GER → Gejala APSS"`.
- **Visual Hero:** `svg-apss-timeline` — sumbu horizontal putih-slate dengan 3 simpul besar:
  - `0 Jam` (titik Navy-Teal `"Paparan Susu"`)
  - `Menit – 2 Jam` (titik Coral `"Reaksi Cepat (IgE)"`)
  - `48 – 72 Jam` (titik besar Star Yellow berdenyut `"Reaksi Lambat Saluran Cerna · Non-IgE"`).
  Garis progress animasi (`strokeDashoffset`) merambat perlahan dari `0` melewati `2 jam` hingga mekar terang di `48–72 Jam`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:44` Saat VO: *"...5 sampai 7,5 persen... 10 sampai 30 persen..."* → Dua pill data atas masuk dengan angka `tabular-nums`.
  - `0:52` Saat VO: *"Berbeda dari reaksi cepat dalam menit sampai 2 jam..."* → Simpul Coral muncul sebentar lalu garis melesat ke kanan.
  - `0:56` Saat VO: *"...muncul lambat, 48 sampai 72 jam pascapaparan..."* → Simpul Star Yellow mekar dengan *slab pill* miring `-2.5deg` `"48–72 JAM · TIPE LAMBAT"`.
  - `1:02` Saat VO: *"kolik, muntah, nyeri perut, tinja berlendir darah, diare lebih dari 14 hari, sembelit..."* → Chip-chip gejala muncul ritmis (`stagger 0.25s`).
  - `1:10` Saat VO: *"...sekitar 16 persen bayi riwayat refluks..."* → Badge Teal-100/Navy `~16% Tumpang Tindih GER/Refluks` menyala di kanan-bawah.
- **Sitasi Mikro di Layar:** `Sumber: IDAI — Hegar (2013): Gejala Saluran Cerna APSS & Mengenali Alergi Susu Sapi` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Pan perlahan mengikuti sumbu kiri → kanan. **Transisi keluar (`1:15.0`):** Lingkaran simpul `48–72 Jam` kuning membesar menjadi piringan halo terang (*yellow halo zoom wipe*) membuka **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-clock-tick-soft` halus saat garis melewati `0 → 48–72 Jam`; `sfx-wood-tick` pada chip gejala.

### `s04` — Peringatan ESPGHAN 2024: Waspada *Overdiagnosis* & Uji Eliminasi–Provokasi
- **Timing & Durasi + Act/Beat:** `1:16–1:53` (`37s`) · Act 2 · Beat: Peringatan tegas ESPGHAN 2024 (anti-pantang mandiri) + baku emas 3 langkah (`2–4 minggu` + provokasi oral).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo Star Yellow `#FFF2C7` (`opacity: 0.65`, atas) + Lapis 3 dot-grid Slate halus.
- **Komposisi Layar:** Teks hantu `"ESPGHAN 24"` (`Fredoka 700 230px`, `#1A2744`, `opacity: 0.05`). Bagian atas (`42%`): Timbangan miring `"OVERDIAGNOSIS > Underdiagnosis"` + deret 4 pill dicoret halus (`Rewel Sendirian`, `Gumoh Ringan`, `Tinja Berubah Sesaat`, `Bercak Darah Sesekali` → `"Bukan Langsung APSS"`). Bagian bawah (`48%`): 3 kartu protokol baku emas sejajar (`#E8EBF2` → `#D5F1E8` → `#FFF2C7`, zero left-border stripe).
- **Visual Hero:** `svg-espghan-funnel-protocol`:
  - Timbangan datar dengan sisi kiri Coral berat (`OVERDIAGNOSIS`) lebih rendah dari sisi kanan (`Underdiagnosis`).
  - 3 Langkah Baku Emas:
    1. `"1. Evaluasi Sp.A"` (chip Slate: `"Tes lab positif hanya ~25%"`)
    2. `"2. Uji Eliminasi 2–4 Minggu"` (chip Teal: `"Singkat & terukur · Ibu menyusui tak pantang jika bayi sehat"`)
    3. `"3. WAJIB Uji Provokasi Oral"` (chip Star Yellow berbingkai tegas: `"Cegah overdiagnosis & gangguan pola makan"`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:18` Saat VO: *"Pedoman ESPGHAN 2024 memperingatkan overdiagnosis APSS..."* → Timbangan berayun miring berat ke kiri, *slab pill* miring `-2deg` Coral `"OVERDIAGNOSIS > UNDERDIAGNOSIS"`.
  - `1:25` Saat VO: *"Rewel sendirian, gumoh ringan..."* → 4 pill gejala tunggal muncul lalu diberi garis coret Slate rapi `"≠ Otomatis APSS"`.
  - `1:32` Saat VO: *"Pantang tanpa konfirmasi berisiko... ibu menyusui tidak dianjurkan pantang..."* → Pill peringatan kecil muncul di atas langkah 2.
  - `1:41` Saat VO: *"...tes lab saluran cerna hanya positif sekitar 25 persen..."* → Kartu Langkah 1 menyorot `~25%`.
  - `1:45` Saat VO: *"...uji eliminasi 2 sampai 4 minggu yang wajib diikuti uji provokasi oral..."* → Kartu Langkah 2 (`2–4 Minggu`) dan Langkah 3 (`WAJIB Provokasi Oral`) menyala beruntun dengan panah Teal.
- **Sitasi Mikro di Layar:** `Sumber: ESPGHAN Position Paper (Vandenplas et al., 2024) · NASPGHAN/ESPGHAN (2018) · IDAI (2013)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal lembut dari timbangan atas ke alur 3 langkah bawah. **Transisi keluar (`1:52.0`):** Kartu Langkah 3 melipat vertikal (*card-fold wipe*) menyapu layar menjadi panggung **Slate `#45557A`** untuk Bagian 2 (`s05`).
- **Cue Musik & SFX:** BGM *swell* tipis di `1:52` menandai perpindahan bab APSS → Konstipasi; `sfx-scale-shift` saat timbangan miring; `sfx-wood-tick` pada 3 langkah.

### `s05` — Konstipasi Fungsional & Kriteria Rome IV (≥ 1 Bulan)
- **Timing & Durasi + Act/Beat:** `1:53–2:25` (`32s`) · Act 3: Membongkar Konstipasi Fungsional · Beat: Fakta epidemiologi + kriteria evaluasi cepat Rome IV (`≥ 1 bulan`).
- **Stage & Layer Permukaan:** Base **Color-block Slate `#45557A`** + Lapis 2 grid kalender halus putih (`opacity: 0.07`) + Lapis 3 glow lembut Star Yellow di kiri-atas.
- **Komposisi Layar:** Teks hantu `"ROME IV"` (`Fredoka 700 280px`, putih, `opacity: 0.06`). Kolom kiri (`38%`): 2 meter data putih (`90–95% Fungsional` + `Prevalensi Rome IV: Global 14,4% · Asia 6,2%`) + ikon kalender besar **`≥ 1 BULAN`** (`Fredoka 700`). Kolom kanan (`58%`): 6 kartu kriteria Rome IV (`< 4 tahun`, grid 2×3 putih `#FFFFFF`, nomor bulat `01`–`06` tanpa left-border stripe) dengan pill header `"Minimal 2 Tanda Selama ≥ 1 Bulan"`.
- **Visual Hero:** `svg-rome4-calendar` — kalender flat-vector berbadge Teal `≥ 1 BULAN` (dengan tag perbandingan kecil `"Dipercepat dari 2 bln"`), di samping 6 chip kriteria:
  - `01` `BAB ≤ 2× / minggu`
  - `02` `Sering menahan BAB`
  - `03` `Tinja keras / nyeri`
  - `04` `Diameter feses besar`
  - `05` `Massa feses di rektum`
  - `06` `Soiling / kecepirit (toilet-trained)`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:54` Saat VO: *"...90 sampai 95 persen... global 14,4 persen dan Asia 6,2 persen."* → Counter `tabular-nums` naik cepat pada panel kiri.
  - `2:04` Saat VO: *"Kriteria Rome Empat mempercepat evaluasi menjadi minimal satu bulan..."* → Kalender `≥ 1 BULAN` berdenyut dengan *slab pill* miring `-2deg` kuning.
  - `2:10`–`2:24`: Keenam kartu kriteria `01` s.d. `06` muncul beruntun (`stagger 0.35s`) persis saat disebut VO.
- **Sitasi Mikro di Layar:** `Sumber: Gibas-Dorna & Piątek (2014) · Tran & Sintusek (2023, Rome IV) · StatPearls (2024)` (`Poppins 500 24px`, `#E8EBF2`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:24.0`):** Kartu `02 Sering Menahan BAB` meluncur ke tengah dan membuka lingkaran 4 simpul (*orbit expand*) di atas panggung gelap **Navy-900 `#0F1A30`** untuk `s06`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` ringan pada 6 kartu; `sfx-soft-whoosh` keluar.

### `s06` — Lingkaran Setan *Stool Withholding* → *Early Satiety* → GTM
- **Timing & Durasi + Act/Beat:** `2:25–2:55` (`30s`) · Act 3 · Beat: Mekanisme inti batita `18–36 bulan` + membongkar salah paham postur menahan BAB vs mengejan.
- **Stage & Layer Permukaan:** Base **Navy-900 `#0F1A30`** + Lapis 2 radial glow Coral `#FF5757` (kiri) & Yellow `#FCBF10` (kanan) + Lapis 3 lingkaran orbit tipis.
- **Komposisi Layar:** Teks hantu `"WITHHOLDING"` (`Fredoka 700 200px`, `opacity: 0.05`). Kiri (`54%`): diagram siklus 4 tahap `svg-withholding-cycle` + ikon kecil `illo-potty.svg` pada simpul 1 (`18–36 bln`). Kanan (`42%`): Kartu Bongkar Salah Paham putih-kuning tanpa left-border stripe.
- **Visual Hero:**
  - Kiri: 4 simpul berpanah searah jarum jam: `1. BAB Keras & Nyeri` → `2. Stool Withholding (Menahan)` → `3. Feses Menumpuk & Makin Keras` → `4. Early Satiety (Cepat Kenyang) & GTM`. Pill bawah Teal: `"Segera mereda setelah feses besar keluar"`.
  - Kanan: Kartu `"BONGKAR SALAH PAHAM"` dengan 4 chip teks postur (tanpa gambar wajah manusia!): `Sembunyi di Pojok`, `Berjinjit`, `Silangkan Kaki`, `Punggung Melengkung` → stempel Coral dicoret `"Bukan Mengejan"` (ikon Lucide `X`) → *slab pill* miring `-2.5deg` Star Yellow `"Sedang MENAHAN BAB (Takut Sakit)"` (ikon Lucide `Check`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:25` Saat VO: *"Di usia 18 sampai 36 bulan... stool withholding..."* → Simpul 1 dan 2 menyala, tag usia `18–36 bln` muncul.
  - `2:33` Saat VO: *"...bersembunyi di pojok, berjinjit, menyilangkan kaki... bukan mengejan, melainkan menahan tinja..."* → Panel kanan masuk; stempel `"Bukan Mengejan"` dicoret lalu `"MENAHAN BAB"` menghantam lembut (`back.out(1.5)`).
  - `2:45` Saat VO: *"...cepat kenyang atau early satiety... mereda setelah feses besar keluar."* → Simpul 3 dan 4 menyala lalu pill Teal lega muncul di bawah siklus.
- **Sitasi Mikro di Layar:** `Sumber: Gibas-Dorna & Piątek (2014) · Tran & Sintusek (2023)` (`Poppins 500 24px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift mendekat tipis `scale 1.0 → 1.03`. **Transisi keluar (`2:54.0`):** Simpul `3. Feses Menumpuk` meluncur ke sisi kiri layar sambil membelah panggung (*sideways push wipe*) membuka **Off-white `#F6F7F4`** untuk `s07`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-glass-ping` saat stempel `"MENAHAN BAB"` muncul; `sfx-wood-tick` pada simpul.

### `s07` — Dua Jebakan Tersembunyi: *Soiling* ("Diare Palsu") & Risiko ISK (BBD)
- **Timing & Durasi + Act/Beat:** `2:55–3:15` (`20s`) · Act 3 · Beat: Mengungkap *overflow incontinence* dan kaitan konstipasi kronis dengan ISK (IAUI 2022).
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 dua blok tint lembut (kiri Coral-100 `#FFE4E0` `opacity: 0.45`, kanan Slate-100 `#E8EBF2` `opacity: 0.65`) + Lapis 3 dot-grid halus.
- **Komposisi Layar:** Teks hantu `"BBD · ISK"` (`Fredoka 700 260px`, `opacity: 0.05`). Dua kartu besar berdampingan (`width: 790px` tiap kartu, `rx: 24px`, putih `#FFFFFF`, **zero left-border stripe**).
- **Visual Hero:** `svg-overflow-and-bbd` (100% diagram skematik abstrak bersih, nol visual jorok!):
  - **Kartu Kiri (`Jebakan 1 · Soiling / Overflow`):** Ilustrasi pipa vertikal dengan blok bundar solid di tengah (`Sumbatan Feses Keras`) dan garis arus cairan tipis merembes di tepi samping → badge miring Coral `"Kerap Dikira Diare Biasa!"`.
  - **Kartu Kanan (`Jebakan 2 · Tekanan ke Kandung Kemih / BBD`):** Dua kontainer kapsul berdampingan — kontainer kiri (`Rektum Penuh`) mengembang mendorong dinding kontainer kanan (`Kandung Kemih`) sehingga aliran pengosongan tidak tuntas → badge Navy `"Risiko ISK ↑ · IAUI 2022: Obati Konstipasi!"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:57` Saat VO: *"Pertama, soiling atau rembesan feses cair..."* → Animasi tetes arus tipis mengalir di samping sumbatan pada Kartu Kiri, badge `"Diare Palsu"` muncul.
  - `3:04` Saat VO: *"Kedua, rektum penuh menekan kandung kemih... risiko Infeksi Saluran Kemih..."* → Kontainer kiri mengembang menyentuh kontainer kanan; badge `IAUI 2022` menyala Teal-Navy.
- **Sitasi Mikro di Layar:** `Sumber: Tran & Sintusek (2023) · Panduan Urologi Pediatrik IAUI Edisi 4 (2022, Bab 7)` (`Poppins 500 24px`, `#45557A`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`3:14.0`):** Kedua kartu merapat menjadi 5 strip horizontal (*horizontal blinds morph*) yang bertransformasi ke panggung **Deep Teal `#0E7C64`** untuk `s08`.
- **Cue Musik & SFX:** BGM `-17 dB`; `sfx-wood-tick` di dua kartu; `sfx-soft-whoosh` keluar.

### `s08` — Skala mBSFS-C (5 Tipe Anak) & Peran Pengamatan Orang Tua (< 6 Tahun)
- **Timing & Durasi + Act/Beat:** `3:15–3:40` (`25s`) · Act 4: Alat Objektif & Rujukan Aman · Beat: Mengenalkan 5 tipe mBSFS-C (bukan 7 tipe dewasa) + kalibrasi usia `< 6 tahun` dicatat orang tua.
- **Stage & Layer Permukaan:** Base **Color-block Deep Teal `#0E7C64`** + Lapis 2 blueprint dot-grid putih (`opacity: 0.08`) + Lapis 3 glow Teal `#12977A` di tengah.
- **Komposisi Layar:** Teks hantu `"mBSFS-C"` (`Fredoka 700 260px`, putih, `opacity: 0.06`). Header atas: *slab pill* miring `-2deg` putih `"Skala 5 Tipe Anak · mBSFS-C"` + chip silang kecil `"Bukan 7 Tipe Dewasa"`. Tengah: 5 kartu kolom sejajar (`Tipe 1` s.d. `Tipe 5`, masing-masing berisi SVG geometris bersih dari `StoolScale.tsx`). Bawah: banner putih tegas `"Usia < 6 Tahun: Orang Tua / Pengasuh yang Mengamati & Mencatat"`.
- **Visual Hero:** `svg-mbsfs-c-5types`:
  - `Tipe 1` (pill `#FDECEC` `#B82B2B` `"Konstipasi"`): 6 lingkaran Slate terpisah.
  - `Tipe 2` (pill `#FFF2C7` `#C99300` `"Konstipasi Ringan"`): 5 lingkaran menyatu berbenjol.
  - `Tipe 3` (pill `#D5F1E8` `#0E7C64` `"Ideal"` + ikon `Check`, disorot cincin Star Yellow): kurva halus lembut Teal.
  - `Tipe 4` (pill `#E8EBF2` `#45557A` `"Sangat Lunak"`): 3 elips lunak.
  - `Tipe 5` (pill `#FDECEC` `#B82B2B` `"Cair / Pantau"`): bentuk gelombang datar Crimson lembut.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:16` Saat VO: *"...skala lima tipe khusus anak mBSFS-C dari Lane 2011..."* → Header & 5 kartu kosong terbuka beruntun.
  - `3:22`–`3:31`: Saat VO menyebut *"Tipe Satu dan Dua... Tipe Tiga... Tipe Empat... Tipe Lima"*, ikon SVG di tiap kartu menyala & sedikit membesar (`scale 1.0 → 1.06 → 1.0`).
  - `3:32` Saat VO: *"Untuk anak di bawah 6 tahun, orang tua dan pengasuhlah yang mengamati..."* → Banner bawah putih-kuning muncul mantap dengan ikon `Eye` + `ClipboardCheck` Lucide 2px.
- **Sitasi Mikro di Layar:** `Ilustrasi ulang edukatif mengacu pada mBSFS-C (Lane et al., J Pediatr 2011; validasi self-report ≥ 6 thn)` (`Poppins 500 23px`, `#D5F1E8`).
- **Gerak Kamera & Transisi Morfik:** Drift halus melintasi 5 tipe. **Transisi keluar (`3:39.0`):** Lima kartu mBSFS-C terlipat bertumpuk menjadi halaman buku catatan (*notebook fold wipe*) membuka **Off-white `#F6F7F4`** untuk `s09`.
- **Cue Musik & SFX:** BGM `-17 dB`; 5 nada naik halus `sfx-wood-tick` pada Tipe 1–5; `sfx-glass-ping` pada banner `< 6 tahun`.

### `s09` — Coba di Rumah: Catatan Detektif 7 Hari
- **Timing & Durasi + Act/Beat:** `3:40–3:57` (`17s`) · Act 4 · Beat: 4 langkah praktis objektif sebelum konsultasi dokter.
- **Stage & Layer Permukaan:** Base **Off-white `#F6F7F4`** + Lapis 2 halo lingkaran Teal-100 `#D5F1E8` (`opacity: 0.55`, kanan) + Lapis 3 dot-grid Slate halus.
- **Komposisi Layar:** Teks hantu `"7 HARI"` (`Fredoka 700 300px`, `#1A2744`, `opacity: 0.05`). Kiri (`32%`): ilustrasi `illo-journal.svg` + *slab pill* miring `-2deg` Teal `"COBA DI RUMAH · 7 HARI"`. Kanan (`62%`): 4 kartu ceklis horizontal putih `#FFFFFF` dengan chip lingkaran Teal-100 (`Check`, `HeartHandshake`, `Clock`, `Droplets`).
- **Visual Hero:** 4 kartu aksi bersih:
  1. `"Catat Frekuensi & Tipe Feses (mBSFS-C)"`
  2. `"Amati Postur Menahan BAB — Tanpa Memarahi / Memaksa"`
  3. `"Pantau Jeda Reaksi Susu hingga 48–72 Jam"`
  4. `"Cukupi Air Putih & Kenalkan Serat Bertahap"`
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:40`–`3:56`: Setiap kartu ceklis masuk dari kanan (`x: +40 → 0`) dengan ikon centang menyala tepat saat kalimatnya diucapkan VO.
- **Sitasi Mikro di Layar:** `Adaptasi Edukasi Klinis IDAI (2013) · ESPGHAN (2024) · Rome IV` (`Poppins 500 24px`, `#5B6B8F`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.0 → 1.02`. **Transisi keluar (`3:56.0`):** Tirai Alert Crimson `#B82B2B` menyapu naik dari dasar layar (*bottom-up curtain sweep*) ke `s10`.
- **Cue Musik & SFX:** BGM `-17 dB` → *crossfade* halus ke *low pad* di `3:56`; `sfx-wood-tick` 4 kali.

### `s10` — Kapan Harus ke IGD / Dokter? (Alert Crimson)
- **Timing & Durasi + Act/Beat:** `3:57–4:22` (`25s`) · Act 4 · Beat: Pemisahan tegas **Segera ke IGD** (alergi berat akut) vs **Jadwalkan ke Sp.A** (APSS saluran cerna & konstipasi Rome IV/BBD).
- **Stage & Layer Permukaan:** Base **Alert Crimson `#B82B2B`** + Lapis 2 vignette gelap `#8E1F1F` + Lapis 3 dot-grid putih `opacity: 0.06`.
- **Komposisi Layar:** Teks hantu `"CEK Sp.A"` (`Fredoka 700 260px`, putih, `opacity: 0.06`). Dua blok horizontal besar bertumpuk (tanpa left-border stripe):
  - **Blok Atas (`SEGERA KE IGD · Alergi Berat Akut`):** Kartu putih `#FFFFFF` dengan chip lingkaran Crimson `#D93B3B` (`Siren` putih) + 5 pill merah muda: `Bibir / Kelopak Bengkak`, `Biduran Menyeluruh`, `Mengi`, `Sesak Napas`, `Lemas Mendadak`.
  - **Blok Bawah (`SEGERA KE DOKTER SPESIALIS ANAK`):** Kartu `#FDECEC` dengan chip lingkaran `#B82B2B` (`Stethoscope` putih) + 2 kolom daftar ringkas: Kiri (`Muntah berulang · Diare > 14 hari · Darah berulang · BB turun`) & Kanan (`Sembelit ≥ 1 bulan · Perut sangat kembung · Soiling · Demam / keluhan berkemih`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:57` Saat VO: *"Segera ke IGD jika muncul tanda alergi berat..."* → Blok Atas masuk mantap, 5 pill gejala akut menyala beruntun.
  - `4:07` Saat VO: *"Ke Dokter Spesialis Anak bila muntah berulang..."* → Blok Bawah terbuka jelas; penekanan visual pada `> 14 hari`, `≥ 1 bulan`, dan `Soiling`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2013) · ESPGHAN (2024) · Tran & Sintusek (2023) · IAUI (2022)` (`Poppins 500 24px`, `#FDECEC`).
- **Gerak Kamera & Transisi Morfik:** Stabil & berwibawa (`scale 1.0 → 1.015`). **Transisi keluar (`4:21.0`):** Kedua blok menyatu dan melakukan **3D flip (`rotateY 0 → 180deg`)** membuka panggung **Navy `#1A2744`** untuk `s11`.
- **Cue Musik & SFX:** `sfx-crimson-pulse` saat masuk `3:57`; *warm low piano pad* `-19 dB`.

### `s11` — Penutup & Jembatan ke Lesson 2.3
- **Timing & Durasi + Act/Beat:** `4:22–4:39` (`17s`) · Act 4 · Beat: Pesan penutup anti-panik + jembatan ke Lesson 2.3 + CTA komponen interaktif.
- **Stage & Layer Permukaan:** Base **Navy `#1A2744`** + Lapis 2 glow Teal `#12977A` & Star Yellow `#FCBF10` + Lapis 3 aksen 3 confetti geometris tipis.
- **Komposisi Layar:** Teks hantu `"2.3 NEXT"` (`Fredoka 700 280px`, `opacity: 0.05`). Tengah atas: `logo-mark.svg` + kalimat inti `"Catatan Objektif = Tidak Luput & Tidak Asal Pantang"`. Bawah: kartu preview `Lesson 2.3 · GERD/Refluks & Overfeeding Susu` + satu CTA primer Teal `"Coba Skala mBSFS-C, Studi Kasus & Kuis →"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:23` Saat VO: *"Catatan objektif membuat kita tenang..."* → Kalimat inti masuk kata-per-kata, kata `"Tenang"` disorot Teal.
  - `4:29` Saat VO: *"Di Lesson 2.3 kita bedah GERD versus gumoh normal..."* → Kartu preview `Lesson 2.3` meluncur masuk dengan 2 chip (`GER vs GERD` & `Batas Susu Harian`).
  - `4:34` Saat VO: *"Yuk coba skala mBSFS-C, studi kasus, dan kuis di bawah!"* → CTA Teal berdenyut halus sekali.
- **Sitasi Mikro di Layar:** `—` (Penutup & jembatan ke Lesson 2.3).
- **Gerak Kamera & Transisi Morfik:** Drift melayang halus; tahan frame bersih 1,5 detik.
- **Cue Musik & SFX:** BGM penuh kembali `-16 dB`; `sfx-warm-chime` di `4:23`; *swell* `-10 dB` lalu *fade out* di `4:38`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### 5.1 Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX (`02-02`) | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| APSS mengenai `5–7,5%` bayi penerima susu sapi (`10–30%` dapat bereaksi silang dengan soya) | 100% cocok | Hegar / IDAI (2013, *Mengenali Alergi Susu Sapi*) — `edukasi_klinis` |
| Reaksi saluran cerna cepat (`menit–2 jam`) vs lambat non-IgE (**`48–72 jam`**); `~16%` bayi riwayat penyakit GER memperlihatkan gejala APSS; tes penunjang positif hanya `~25%` kasus | 100% cocok | Hegar / IDAI (2013, *Gejala Saluran Cerna APSS*) — `edukasi_klinis` |
| *Overdiagnosis* APSS jauh lebih sering daripada *underdiagnosis*; gejala tunggal bukan diagnosis APSS; baku emas **uji eliminasi singkat `2–4 minggu` WAJIB diikuti uji provokasi oral**; pantang tak perlu berisiko gangguan pola makan | 100% cocok | Vandenplas et al., **ESPGHAN Position Paper (2024)** (`PMID 38374567`) — `pedoman`; Rosen et al. (2018) — `pedoman` |
| Restriksi diet ibu menyusui tidak dianjurkan bila bayi tanpa gejala | 100% cocok | Hegar / IDAI (2013) — `edukasi_klinis` |
| `90–95%` konstipasi anak bersifat fungsional; prevalensi global **Rome IV = `14,4%`** (Asia `6,2%`) | 100% cocok | Gibas-Dorna & Piątek (2014, `PMC4178044`); StatPearls (2024); Tran & Sintusek (2023, `PMC10011959`) — `edukasi_klinis` |
| Kriteria **Rome IV**: durasi dipersingkat menjadi **≥ 1 bulan** (`≥ 2` kriteria pada `< 4 tahun`) | 100% cocok | Tran & Sintusek (2023, Tabel 2 Rome IV) — `edukasi_klinis` |
| *Stool withholding* (sering `18–36 bln` / *toilet training*): postur berjinjit, silang kaki, sembunyi di pojok = menahan BAB → memicu *early satiety*, iritabilitas, turun nafsu makan (mereda setelah feses besar keluar), serta *soiling* (*overflow*) | 100% cocok | Gibas-Dorna & Piątek (2014, Tabel I); Tran & Sintusek (2023) — `edukasi_klinis` |
| Konstipasi kronis meningkatkan risiko ISK (BBD); mengobati konstipasi penting menurunkan kekambuhan ISK | 100% cocok | Tran & Sintusek (2023); **IAUI Edisi 4 (2022, Bab 7 hal. 79)** — `pedoman` |
| Skala **mBSFS-C** = **5 tipe** anak (bukan 7 tipe dewasa); untuk **`< 6 tahun`** orang tua/pengasuh yang mengamati langsung dan mencatat | 100% cocok (+ kalibrasi `M4-C03`) | Lane et al. (2011, `PMC3741451`, *J Pediatr*) — `observasional` (validasi instrumen) |

### 5.2 Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-2`)
1. **DILARANG mendorong *self-diagnosis* APSS atau pantang susu berkepanjangan tanpa Sp.A:** Wajib memuat peringatan **ESPGHAN (2024)** tentang *overdiagnosis* dan keharusan **uji eliminasi singkat `2–4 minggu` + uji provokasi oral**.
2. **DILARANG memakai durasi lama Rome III (2 bulan):** Wajib menggunakan kriteria mutakhir **Rome IV (`≥ 1 bulan`)**.
3. **DILARANG menyiratkan balita `< 6 tahun` mengisi skala mBSFS-C sendiri** dan **DILARANG menampilkan 7 tipe Bristol dewasa** — wajib **5 tipe mBSFS-C** dan wajib sebut **orang tua/pengasuh yang mengamati dan mencatat untuk `< 6 tahun`**.
4. **DILARANG menasihati orang tua memberi obat pencahar bebas atau mengganti susu formula khusus tanpa resep/arahan dokter.**
5. **DILARANG menyebut merek komersial** (merek formula terhidrolisis/soya/pencahar/probiotik) dan **DILARANG menampilkan wajah manusia, maskot, emoji, ilustrasi feses jorok/realistis, atau *left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### 6.1 Brief Thumbnail / Poster (`public/videos/l-2-2.jpg`)
- **Stage:** Navy `#0F1A30` dengan radial glow Star Yellow `#FCBF10` (kiri) dan Teal `#12977A` (kanan) + dot-grid halus.
- **Komposisi:**
  - Kiri-Atas: Pill badge miring `-2deg` Teal `"MODUL 2 · LESSON 2.2"` + `logo-mark.svg` di kanan-atas.
  - Kiri-Tengah: Judul besar 2 baris (`Fredoka 700 80px`, putih): **"Alergi Susu Lambat"** / **"& Siklus Tahan BAB"** (frasa *"48–72 Jam"* berchip Star Yellow `#FCBF10` teks Navy).
  - Kanan: Komposisi flat-vector bersih — garis waktu bercahaya `48–72 JAM` di atas 5 kapsul mini ikon **mBSFS-C** (`Tipe 1–5`) dengan label `"ESPGHAN 2024 · Rome IV"`.
  - **Aturan Keras:** Nol wajah manusia, nol visual jorok, nol maskot/emoji, nol *left-border stripe*.

### 6.2 Peta Saran `<Timestamp>` untuk `content/modul-02/02-02-alergi-susu-sapi-konstipasi.mdx`

| Lokasi di `02-02-alergi-susu-sapi-konstipasi.mdx` | Kode `<Timestamp>` yang Disarankan | Momen di Video |
| :--- | :--- | :--- |
| Di bawah heading `## Bagian 1: Alergi Protein Susu Sapi (APSS)...` | `<Timestamp t="0:41" label="Lihat timeline reaksi cepat vs lambat 48–72 jam" />` | `s03` — Timeline APSS & `~16%` tumpang tindih GER |
| Di bawah heading `### Peringatan Penting ESPGHAN 2024...` | `<Timestamp t="1:16" label="Peringatan overdiagnosis & alur eliminasi–provokasi" />` | `s04` — Timbangan ESPGHAN 2024 & 3 langkah baku emas |
| Di bawah heading `### Mengenal Kriteria Rome IV (Durasi ≥ 1 Bulan)` | `<Timestamp t="1:53" label="Ringkasan 6 tanda kriteria Rome IV" />` | `s05` — Kalender `≥ 1 bulan` & 6 kartu kriteria |
| Di bawah heading `### Mengapa Sembelit Membuat si Kecil GTM?` | `<Timestamp t="2:25" label="Bongkar salah paham postur stool withholding" />` | `s06` — Siklus *stool withholding* → *early satiety* |
| Di dekat bullet *soiling* & kaitan ISK | `<Timestamp t="2:55" label="Kenali jebakan diare palsu (soiling) & risiko ISK" />` | `s07` — Skematik *overflow* & tekanan kandung kemih |
| Tepat di atas `<StoolScale selectable={true} />` | `<Timestamp t="3:15" label="Cara orang tua mencatat skala 5 tipe mBSFS-C" />` | `s08` — 5 tipe mBSFS-C & aturan `< 6 tahun` |
| Di dalam / tepat sebelum `<Callout type="doctor">` | `<Timestamp t="3:57" label="Beda tanda segera ke IGD vs kontrol Sp.A" />` | `s10` — Layar Alert Crimson IGD vs Sp.A |
