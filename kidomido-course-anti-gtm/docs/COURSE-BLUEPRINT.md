# Course Blueprint: Kidomido Course Anti-GTM

- **Versi:** 3.3 (All-Out Synced, Deduplicated, Widget-Hardened & *Voice Guides, Visual Details* 11-Video Natural Presenter Upgrade · 21 Unit: 11 Video Inti + 10 Panduan Interaktif · Terverifikasi 2 Putaran Blind Sequential Learner Audit `0.0 → 6.0`)
- **Source of Truth Kurikulum:** `/Users/temamumtaza/Downloads/Peta Kurikulum Lengkap_ Kursus Anti-GTM.md`
- **Referensi Gaya Visual & Motion:** `/Users/temamumtaza/.hyperframes-studio/Kidomido Intro/` (hanya acuan gaya gerak; tidak dipakai mentah)
- **Total Unit Belajar:** **21 unit** (**11 Video Inti `43:08` / `5.658 kata VO` + 10 Panduan Interaktif**: Lesson 0 Trailer + 19 Lesson Inti di 5 Modul + 1 Penutup)
- **Status Produksi & QA:** **SELESAI & TERVERIFIKASI.** `21/21` MDX lolos kompilasi, seluruh `<Quote>` bahasa Inggris dilengkapi terjemahan langsung 1 kalimat, `93` soal kuis seimbang (`A:23, B:22, C:23, D:25`), `106` sumber terverifikasi (`bibliography.json`), `11/11` paket video sinkron 3 arah (`curriculum.ts === MDX === Brief === vo-script.txt`), `9` komponen interaktif tersinkronisasi 100% (`0` kontradiksi widget vs teks), `4` worksheet PDF A4 siap cetak, dan `0` overlap / `0` spoiler prematur lintas modul.

---

## 1. Arsitektur UX Platform

1. **Katalog Multi-Kelas (`/`)**: Menampilkan Kursus Anti-GTM sebagai kelas aktif pertama (`a la carte`, beli terpisah) + 5 kelas mendatang (*Segera Hadir* + Waitlist).
2. **Kelasku (`/dashboard`)**: Hanya menampilkan kartu kelas yang sudah dimiliki pengguna, ringkasan progres, dan tombol **Lanjutkan Belajar**.
3. **Halaman Utama Kelas (`/kelas/anti-gtm`)**: Peta progres per modul & 21 unit (badge jelas **Video** vs **Panduan Interaktif**), akses cepat Alat Praktik kelas, Daftar Pustaka 106 sumber, dan Sertifikat.
4. **Halaman Lesson (`/kelas/anti-gtm/[modul]/[lesson]`)**:
   - **Atas (Video Player Kidomido, khusus 11 unit video inti):** HTML generatif HyperFrames dengan fallback MP4, kontrol play/pause, seek, kecepatan, subtitle `.vtt`, layar penuh, dan sticky mini-player. Pada **10 unit Panduan Interaktif**, kotak video tidak ditampilkan sehingga peserta langsung masuk bacaan interaktif.
   - **Kiri / Drawer (Navigasi Kurikulum):** Modul collapsible + status selesai + durasi baca/video + badge Preview Gratis (`0.0` & `1.1`).
   - **Tengah (Bacaan Interaktif MDX, `max-w-[70ch]`):** Kanvas `#F6F7F4` + kartu putih bersih `#FFFFFF`, sitasi inline popover (`<Cite>`), tooltip glosarium (`<Glossary>`), diagram SVG, blok interaktif, statistik/audit literatur ditaruh rapi di `<Accordion>` opsional (*acuan nada hangat Modul 2*), kuis tersimpan, jembatan ke unit berikutnya **setelah `<Quiz />`**, daftar pustaka, dan tombol **"Tandai Selesai"**.
   - **Kanan / Tab (TOC & Catatan Pribadi):** Tersimpan di `localStorage`.
5. **Alat Praktik Harian Adaptif (`/alat` & `/kelas/anti-gtm/alat`)**: **Food Journal 7 Hari + mBSFS-C**, **Kalkulator Batas Susu & Energi MPASI**, **Simulator Jarak Makan**, **Penyusun Jadwal Harian**, **Food Chain Builder**, **Red Flag Checker**, dan **4 Worksheet PDF A4 siap cetak** (`public/downloads/`).
6. **Daftar Pustaka Gabungan (`/kelas/anti-gtm/sumber`)** & **Sertifikat (`/sertifikat`, terbuka saat Post-Test `6.0` ≥ 75%)**.

---

## 2. Peta Kepemilikan Tunggal (Single Source of Truth: 0 Overlap & 0 Spoiler Prematur)

Setiap konsep inti hanya dibedah tuntas **di satu unit Rumah Utama** agar pemahaman peserta tumbuh bertahap *puzzle demi puzzle*:

| Topik Rawan Overlap | Rumah Utama (Bedah Penuh + Widget) | Unit Lain (Cukup Pengait 1–2 Kalimat) |
| :--- | :--- | :--- |
| Definisi GTM & *Food Neophobia* + Quote IDAI | **Unit `1.1`** | `0.0` (pengantar peta 5 modul) |
| 3 Jebakan Pengasuhan (Suap Paksa, Distraksi, Kompensasi Susu secara konseptual) | **Unit `1.2`** | `2.2` (rujuk singkat ke `1.2`, langsung fokus solusi) |
| Tumbuh Gigi Aman (larangan benzokain/lidokain/amber) & Bercak Putih Pemicu Ngilu | **Unit `2.1`** | `4.5` & `5.2` (cukup rujuk 1 kalimat ke `2.1`) |
| Batas *Screen Time* WHO 2019, Avery 2017, Sapih Layar 7 Hari, & Matriks 11 Pemicu | **Unit `2.2`** | `1.2` (konsep jebakan), `4.1` (rekap singkat Pilar Lingkungan) |
| *Grazing*, Batas Susu Harian (`<12` vs `≥12 bln`), `<Calculator mode="milk-limit">`, `<Calculator mode="meal-spacing">`, & `<SelfAssessment>` (`redFlag: true`) | **Unit `2.3`** | `1.2` (patokan pengaman 12 bln + janji ke `2.3`), `3.2`, `4.1` |
| Skrining 6 Kondisi Kesehatan (ADB, APSS `48–72 jam`, Sembelit/*stool withholding*, GERD, ISK/Fimosis, Laringomalasia) | **Unit `2.4`** | `4.3` (cukup pengait 2 kalimat APSS untuk pencatatan jurnal) |
| Tangga Tekstur (`6–8/9–11/12–23 bln`), **Uji Penyet Dua Jari**, Porsi & Kalori (`200/300/550 kkal`) | **Unit `3.2`** | `2.1` (jendela `<9–10 bln`), `4.5` (Gym Oromotor & potongan aman) |
| Makronutrien IDAI (`35–60 / 10–15 / 30–45%`), *Double Protein*, & **Gula–Garam MPASI (`<1` vs `1–2 thn`)** | **Unit `3.3`** | `2.1` (sebut sekilas lemak 30–45% sebagai pemicu rasa) |
| 3 Pilar *Feeding Rules* (`≤ 30 mnt`, `10–15 mnt`, `solid first`), Ergonomi `90–90–90`, & `<ScheduleBuilder>` | **Unit `4.1`** | `2.1–2.3` (tidak memakai aturan `30 mnt` sebelum `4.1`!) |
| *Satter Division of Responsibility* (**sDOR**) + Nuansa Usia (`0–6 → 6–12 → 1–3 thn+`) + Protokol 7 Langkah + *Extinction Burst* | **Unit `4.2`** | `0.0` (sebut "pembagian peran makan"), `2.2` (tanpa istilah/kuliah sDOR) |
| `<FoodJournal>` 7 Hari & Skala BAB Anak **mBSFS-C** (`<StoolScale selectable>`) | **Unit `4.3`** | `2.4` (ciri tinja keras kerikil + jembatan ke `4.3`) |
| *Repeated Exposure* (`8–10+` hari) & *Food Chaining* (`<FoodChainBuilder>`) | **Unit `4.4`** | `1.1` (pengait singkat di spektrum neophobia) |
| Gym Oromotor Alami & **Rutinitas Perawatan Gigi Harian AAPD 2025** (`1.000 ppm`, sebutir beras/kacang polong, *minimal rinsing*, empati menyusui malam `>12 bln`) | **Unit `4.5`** | `2.1` (fokus pemicu nyeri), `5.2` (2 kalimat pengait ke `4.5`) |
| Membaca Kurva Buku KIA/Permenkes 2/2020 (tabel P5 WHO 2009 lengkap Lk & Pr: `913 g`, `8 g`), NICE NG75, 2 Kelompok *Red Flags* Kerzner, `<GrowthCurveDemo>`, `<RedFlagChecker>` | **Unit `5.1`** | `1.1` & `1.3` (hanya catat 3 angka timbangan terakhir dulu) |
| Pemeriksaan Klinis Sp.KGA & **Kunjungan Pertama *Dental Home* (`≤12 bln`)**: CRA, *fluoride varnish* `5% NaF`, evaluasi fungsi frenulum, posisi *knee-to-knee*, & bebas trauma | **Unit `5.2`** | `2.1` & `4.5` (cukup 1 kalimat jembatan ke `5.2`) |

---

## 3. Peta Lengkap 21 Unit Belajar (11 Video Inti + 10 Panduan Interaktif)

### Modul 0: Orientasi & Pengenalan (1 Unit · Preview Gratis)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **0.0** | `modul-00/00-00-trailer-cara-belajar.mdx` *(Free Preview)* | **Video** `l-0-0` (`3:03` · `399 kata`) · Baca `5 mnt` | Peta 5 modul (jelas 11 video inti + 10 panduan interaktif), `<Callout type="disclaimer">`, `<Checklist>` persiapan, `<Quiz id="pretest-gtm">` | 5 soal (`D,A,C,B,D`) |

### Modul 1: Memahami GTM & Kebiasaan di Rumah (3 Unit)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **1.1** | `modul-01/01-01-apa-itu-gtm.mdx` *(Free Preview)* | **Video** `l-1-1` (`3:35` · `471 kata`) · Baca `7 mnt` | Definisi IDAI (5 perilaku tertulis: tutup mulut, palingkan kepala, sembur, lepeh, menangis + observasi *pocketing*), analogi demam, spektrum *food neophobia* (`12,8%–100%` dijelaskan awam), reaksi 60 detik & latihan observasi 3 hari, `<FlipCard>`, `<CaseStudy>` | 4 soal (`C,A,D,B`) |
| **1.2** | `modul-01/01-02-tiga-jebakan-pengasuhan.mdx` | **Video** `l-1-2` (`3:19` · `438 kata`) · Baca `8 mnt` | 3 jebakan pengasuhan (suap paksa, distraksi, kompensasi susu secara konseptual + patokan `<12 bln`), statistik di `<Accordion>`, `<CaseStudy>`, `<Checklist>` observasi | 4 soal (`D,B,A,C`) |
| **1.3** | `modul-01/01-03-data-epidemiologi-gtm.mdx` | **Panduan Interaktif** · Baca `8 mnt` | 3 lapis data jujur (Global ~22%, SKI 2023, lokal Sumedang), masa penting 6–23 bln, pelurusan mitos 4,2 poin IQ, `<Tabs>`, `<Accordion>` riset, `<FlipCard>` | 4 soal (`A,D,C,B`) |

### Modul 2: Mencari Akar Penyebab GTM (4 Unit Ringkas · Acuan Nada Hangat)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **2.1** | `modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx` | **Video** `l-2-1` (`4:17` · `564 kata`) · Baca `7 mnt` | Lemak 30–45% & rempah, bagan mengemut vs melepeh, masa `<9–10 bln` (**Uji Penyet Dua Jari** + *gagging* vs tersedak di teks utama), *teething* aman (larangan benzokain/lidokain/amber), bercak putih ECC, "Coba di Rumah", `<CaseStudy>`, `<FlipCard>`, `<Accordion>` | 4 soal (`D,A,C,B`) |
| **2.2** | `modul-02/02-02-suasana-screen-time-pengasuh.mdx` | **Video** `l-2-2` (`4:36` · `604 kata`) · Baca `8 mnt` | Batas *screen time* WHO 2019 + Avery 2017, **Sapih Layar 7 Hari** (+ info protes 3–5 hari di teks utama), jam ngantuk, teknik dua sendok, *small eater*, skrip `<Tabs>` keluarga/pengasuh, `<ProblemSolutionMatrix>` (multi-select 1–2 fokus), `<CaseStudy>` | 4 soal (`C,D,A,B`) |
| **2.3** | `modul-02/02-03-sinyal-lapar-susu-perilaku.mdx` | **Video** `l-2-3` (`4:30` · `587 kata`) · Baca `8 mnt` | Gelombang lapar–kenyang (*grazing*), **Rumah Utama batas susu harian** + `<Calculator mode="milk-limit">` & `<Calculator mode="meal-spacing">`, pemulihan sinyal lapar, 4 Domain PFD, `<SelfAssessment>` (`redFlag: true`, eskalasi merah skor `≥5`) | 4 soal (`B,D,A,C`) |
| **2.4** | `modul-02/02-04-kondisi-kesehatan-pemicu-gtm.mdx` | **Panduan Interaktif** · Baca `9 mnt` | `<Callout type="disclaimer">` + skrining anti-panik 6 kondisi (ADB, APSS `48–72 jam`, Sembelit/*stool withholding*, GERD, ISK/Fimosis, Laringomalasia), Peta 3 Jalur (Rumah/Sp.A/IGD), `<Accordion>` studi | 4 soal (`A,C,D,B`) |

### Modul 3: Fondasi MPASI & Pencegahan Sejak Dini (4 Unit)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **3.1** | `modul-03/03-01-empat-pilar-mpasi.mdx` | **Video** `l-3-1` (`3:53` · `510 kata`) · Baca `8 mnt` | 4 Pilar MPASI (*Timely, Adequate, Safe, Properly Fed*), celah energi & zat besi 6 bln, kesiapan oromotor, higiene `<5°C`, `<Checklist>`, `<Tabs>`, `<Accordion>` pedoman | 4 soal (`C,A,B,D`) |
| **3.2** | `modul-03/03-02-tangga-tekstur-porsi.mdx` | **Video** `l-3-2` (`3:54` · `513 kata`) · Baca `9 mnt` | `<TextureLadder>`, tabel 3 tahap (`200/300/550 kkal`, `125 mL` 9–11 bln, rasio 70:30), penyelarasan ritme `3×+2×`, tautan kalkulator energi `/alat`, `<Tabs>` dapur (**Uji Penyet Dua Jari**, `75:25`) | 4 soal (`D,C,A,B`) |
| **3.3** | `modul-03/03-03-kepadatan-energi-komposisi.mdx` | **Panduan Interaktif** · Baca `8 mnt` | Makronutrien IDAI (`35–60 / 10–15 / 30–45%`), densitas lemak `9 vs 4 kkal/g`, bahaya *double protein* ekstrem, **Panduan Gula & Garam MPASI (`6–12 bln` vs `1–2 thn`, nol madu `<1 thn`)**, `<Accordion>` studi, `<CaseStudy>` | 4 soal (`A,D,B,C`) |
| **3.4** | `modul-03/03-04-pengenalan-alergen-dini.mdx` | **Panduan Interaktif** · Baca `9 mnt` | Fase toleransi oral ~6 bln (LEAP/LEAP-On/EAT/AAP/APAPARI; statistik detail di `<Accordion>`), SVG alur 3 tingkat risiko + Tabel 6 alergen, keamanan anti-tersedak (`<5 thn` / `<4 thn`), `<Checklist>`, `<Callout type="doctor">` | 4 soal (`B,A,D,C`) |

### Modul 4: Praktik Harian di Meja Makan (5 Unit)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **4.1** | `modul-04/04-01-tiga-pilar-feeding-rules.mdx` | **Video** `l-4-1` (`3:49` · `502 kata`) · Baca `9 mnt` | 3 Pilar *Feeding Rules* IDAI (sorotan Pilar 3 Prosedur: `≤ 30 mnt`, `stop 10–15 mnt`, `solid first`, `lap mulut akhir`), ergonomi *high chair* `90–90–90` + *footrest*, `<ScheduleBuilder>`, `<Checklist>`, `<Accordion>` | 4 soal (`D,A,C,B`) |
| **4.2** | `modul-04/04-02-sdor-protokol-7-langkah.mdx` | **Video** `l-4-2` (`4:05` · `532 kata`) · Baca `10 mnt` | Peta **sDOR** Ellyn Satter + tahapan usia (`0–6 bln` → `6–12 bln` → `1–3 thn+`), nol *dessert* manis `<2 thn`, izin stop menit 5–7, validasi *extinction burst*, Protokol 7 Langkah, `<CaseStudy>`, `<Accordion>` | 5 soal (`C,D,A,B,D`) |
| **4.3** | `modul-04/04-03-food-journaling-mbsfs.mdx` | **Panduan Interaktif** · Baca `8 mnt` | 3 lapis data objektif 7 hari, **`<FoodJournal>` digital (CSV/cetak)** + **Rumah Utama `<StoolScale selectable>` mBSFS-C** (5 tipe, diamati orang tua `<6 thn`; psikometri ICC di `<Accordion>`), latihan baca entri jurnal | 4 soal (`A,C,D,B`) |
| **4.4** | `modul-04/04-04-food-chaining-paparan-berulang.mdx` | **Panduan Interaktif** · Baca `9 mnt` | *Repeated Exposure* (`8–10+` hari, USDA/NESR), jembatan 1-perubahan *Food Chaining* bahan lokal Indonesia, `<FoodChainBuilder>`, *messy play* luar jam makan, `<Accordion>` riset | 4 soal (`B,D,A,C`) |
| **4.5** | `modul-04/04-05-latihan-oromotor-gigi.mdx` | **Panduan Interaktif** · Baca `8 mnt` | **Latihan Oromotor Alami** (gerak lidah lateral, rapatkan bibir, gelas terbuka/sedotan, potongan aman **Uji Penyet Dua Jari**) + **Rumah Utama Rutinitas Gigi Harian AAPD (2025)** (`1.000 ppm`, *minimal rinsing*, empati menyusui malam `>12 bln`), `<Tabs>` (`6–8 / 9–11 / 12–23+ bln`), `<Checklist>` | 4 soal (`C,A,D,B`) |

### Modul 5: Tanda Bahaya (Red Flags), Kurva Tumbuh & Kapan ke Dokter (3 Unit)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **5.1** | `modul-05/05-01-red-flags-pertumbuhan-klinis.mdx` | **Video** `l-5-1` (`4:07` · `538 kata`) · Baca `10 mnt` | `<Callout type="disclaimer">`, arah tren Buku KIA (Permenkes 2/2020), tabel P5 WHO 2009 lengkap Lk & Pr (`913 g`, `8 g`), NICE NG75, 2 kelompok *Red Flags* Kerzner (7 Organik + 5 Perilaku), `<GrowthCurveDemo>`, `<RedFlagChecker>`, `<Accordion>` | 5 soal (`D,A,C,B,D`) |
| **5.2** | `modul-05/05-02-evaluasi-gigi-dental-home.mdx` | **Panduan Interaktif** · Baca `7 mnt` | **Kunjungan & Pemeriksaan Klinis Sp.KGA (*Dental Home* ≤12 bln):** CRA & *fluoride varnish* `5% NaF`, jaringan lunak/sariawan, evaluasi fungsi frenulum, oklusi, posisi *knee-to-knee*, persiapan bebas trauma, `<Checklist>` | 4 soal (`A,D,B,C`) |
| **5.3** | `modul-05/05-03-jalur-kolaborasi-multidisiplin.mdx` | **Panduan Interaktif** · Baca `8 mnt` | 4 Domain PFD & pemetaan profesi Indonesia (Sp.A gerbang utama, Sp.KFR+TW/OT, Sp.KGA, Dietisien, Psikolog/Sp.KJ Anak), bahasa awam (*stres anak & pengasuh*, VFSS/FEES), Paket Bekal Konsultasi 15 Menit, `<CaseStudy>`, `<Checklist>` | 4 soal (`C,D,A,B`) |

### Penutup: Rencana Aksi 14 Hari, Post-Test & Sertifikat (1 Unit)

| ID | File MDX | Format & Durasi | Fokus Utama & Komponen Kunci | Kuis |
| :--- | :--- | :--- | :--- | :---: |
| **6.0** | `penutup/06-00-rencana-aksi-14-hari-posttest.mdx` | **Panduan Interaktif** · Baca `8 mnt` | Roadmap 4 Fase 14 Hari (`Mulai Hari 8–14` Food Journal 4–7 hari), Matriks Keputusan Hari ke-14, 4 tautan Worksheet PDF A4, **`<Quiz id="posttest-gtm">` 10 soal** adil lintas 5 modul (`≥75%` buka `/sertifikat`) | 10 soal (`3A,2B,3C,2D`) |

---

## 4. Ringkasan Status Verifikasi Lintas Lapis

- **Lapis Konten (`content/` + `research/bibliography.json`):** `21/21` MDX terkompilasi bersih, `106` sumber terverifikasi, `0` bocoran tag/draf, `0` metadata video yatim, `93` soal kuis seimbang (`A:23, B:22, C:23, D:25`).
- **Lapis Video (`videos/` + `docs/VIDEO-PRODUCTION-INDEX.md` + `docs/HYPERFRAMES-APP-PROMPT-KIT.md`):** `11` paket video inti (`107 scene`, `5.658 kata`, `43:08`) dengan kontrak **10 Hukum Produksi** (**Hyper-Editing / Kinetic Editing / Fast-Paced Rapid Cuts**, hampir tiap kata ada visualnya, **100% generatif vektor SVG / Three.js / Canvas, nol generative image**, *Voice Guides × Visual Details*, pagar Anti-Slop on-screen & VO, dan urutan terkunci **VO HeyGen `hf-media` Orca `Putri – Soft & Friendly` dulu → Storyboard Word-Beat → Komposisi**), 100% sinkron `curriculum.ts === MDX === Brief === vo-script.txt`, `0` akronim `IDAI` mentah (semua `i-de-a-i`), siap diproduksi satu per satu via HyperFrames.app.
- **Lapis Platform & Unduhan (`app/`, `lib/`, `public/downloads/`):** `37/37` halaman statis build tanpa error, seluruh `9` komponen interaktif bebas kontradiksi (`ScheduleBuilder` `125 mL`, `SelfAssessment` eskalasi merah skor `≥5`, `Calculator`, `TextureLadder`, `GrowthCurveDemo` & `RedFlagChecker` NICE NG75, `FoodJournal` `"Bunda dan Ayah"`, `FoodChainBuilder` `localStorage`, `ProblemSolutionMatrix` multi-select 1–2 fokus), dan `4` Worksheet PDF A4 tersinkronisasi penuh.
- **Audit Mutu (`qa/learner-journey-audit-v2.md` & `qa/verification-log.md`):** 2 putaran simulasi belajar berurutan `0.0 → 6.0` (Audit v2 rata-rata `4,73 / 5`) dan seluruh temuan Kritis, Sedang, & Minor telah ditindaklanjuti.
