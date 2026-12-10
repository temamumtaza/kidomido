# Bukti Ilmiah Terverifikasi — Modul 5 (Lesson 5.1 – 5.3)

- **Modul:** Modul 5 — Red Flags, Evaluasi Pertumbuhan & Kapan Harus Rujuk
- **Status Fase 1:** **SELESAI** (`2026-12-09`) — 4 klaim utama (`M5-C01` s.d. `M5-C04`) dan **16 sumber primer/pendukung terverifikasi** (termasuk 1 sumber lintas-modul `aylicia-2022-gagaltumbuh` dari Modul 1).
- **Ringkasan Status:**
  - `verified`: **0 klaim** (seluruh 4 klaim terverifikasi substansinya, namun seluruhnya memerlukan kalibrasi atribusi/presisi klinis penting agar 100% setia pada sumber primer)
  - `verified_with_correction`: **4 klaim** (`M5-C01`, `M5-C02`, `M5-C03`, `M5-C04`)
  - `[[PERLU VERIFIKASI]]`: **1 sub-item transparansi akses** di dalam `M5-C02` (teks lengkap badan artikel asli Kerzner et al., *Pediatrics* 2015 hal. 344–353 berada di balik *paywall*/HTTP 403 `publications.aap.org` dan tautan NASPGHAN mengembalikan 404; metadata & abstrak diverifikasi langsung di PubMed `PMID 25560449`, sedangkan daftar rinci *Organic* vs *Behavioral Red Flags* diverifikasi konsisten lintas 4 publikasi *peer-reviewed* PMC terbuka yang mengutip Kerzner 2015 secara langsung: `PMC5012981`, `PMC5752637`, `PMC11698276`, dan `PMC11941252` — lihat rincian di bawah).

> **Aturan Keras Fase 2 & Fase 3:** Penulis MDX Modul 5, pembuat video HyperFrames Modul 5, dan pengembang komponen interaktif `RedFlagChecker.tsx` **HANYA BOLEH** memakai angka, batas usia, pengelompokan *red flags*, kutipan verbatim, dan `source.id` yang telah diverifikasi dan dikalibrasi dalam dokumen ini.

---

## Ringkasan Cepat 4 Kalibrasi Kritis (Wajib Dipatuhi Penulis, Video & `RedFlagChecker.tsx`)

1. **`M5-C01` (*Weight Faltering* — Ganti rujukan lama dengan Permenkes No. 2 Tahun 2020 + WHO 2009 + NICE NG75 2017):**
   - PDF di situs FK UNS (`6_Modul Gagal Tumbuh...pdf`) adalah **modul ajar residen Kolegium IKA/IDAI lama (~2006–2008; scan 2018)** yang **TIDAK memuat kriteria *weight increment* < P5 WHO** dan masih memakai daftar persentil klasik `3, 10, 25, 50, 75, 90, 97` (CDC/NCHS). Sementara *Sari Pediatri 2123* (Aylicia & Wijaya, 2022) adalah studi eksperimental 18 bidan pada bayi ASI eksklusif <6 bulan yang mengutip secara sekunder dan keliru menulis tahun WHO Growth Velocity sebagai "2006" (tahun terbit resmi WHO: **12 November 2009**).
   - **Sumber primer resmi yang wajib dipegang:**
     - **Permenkes RI No. 2 Tahun 2020 tentang Standar Antropometri Anak** (hal. 6, 65–69, 74–75): Tabel *weight increment* berlaku **khusus usia 0–24 bulan** (terverifikasi identik hingga satuan gram dengan **Persentil ke-5 / P5 standar WHO Growth Velocity 2009** — misal laki-laki 0–3 bln = `2.083 g`, 6–9 bln = `436 g`), sedangkan tanda bahaya grafik BB/U pada KMS/Buku KIA berbasis **garis Z-score WHO** (garis pertumbuhan memotong salah satu garis Z-score, meningkat/menurun tajam, atau terus mendatar/tidak naik).
     - **NICE Guideline NG75 (2017):** Kriteria "memotong 2 garis persentil utama" secara akurat berbasis **ruang persentil (*centile spaces*)** bergantung berat lahir: turun **≥1 *centile space*** jika BBL <P9; **≥2 *centile spaces*** jika BBL P9–P91; **≥3 *centile spaces*** jika BBL >P91; atau **BB saat ini <P2** untuk usia berapa pun berat lahirnya.
   - **Pesan klinis wajib:** *Weight faltering* bukan diagnosis penyakit tunggal, melainkan **alarm dini** yang sudah bisa terjadi **sebelum anak masuk kategori gizi kurang (BB/U < −2 SD)**.

2. **`M5-C02` — PRIORITAS 4.3 (Rekonsiliasi "8 Red Flags" Pergeline 2025 `PMC11941252` vs 2 Kelompok *Organic* & *Behavioral Red Flags* Kerzner 2015):**
   - **DILARANG** melabeli *"8 Red Flags menurut Kerzner (2015)"* secara datar! Angka **8** berasal dari **Table 1 Pergeline et al. (2025, `PMC11941252`)** yang meringkas dan menggabungkan sebagian *red flags* Kerzner menjadi 8 poin datar (dan **menghilangkan 3 tanda krusial Kerzner**: *vomiting & diarrhea*, *chronic cardiorespiratory symptoms*, dan *abrupt cessation of feeding after a triggering event*).
   - Kerzner et al. (2015) secara konseptual **MEMISAHKAN dua kelompok**:
     - **Tanda Bahaya Organik/Medis (*Organic Red Flags*):** disfagia, aspirasi/tersedak, nyeri jelas saat makan, muntah berulang & diare, gejala kardiorespirasi kronis, keterlambatan perkembangan, dan gagal tumbuh (*growth failure / FTT*) — ditambah konteks klinis sistemik/atopi bila relevan.
     - **Tanda Bahaya Perilaku (*Behavioral Red Flags* — 5 item terverifikasi konsisten di `PMC5012981` & `PMC11698276`):** fiksasi makanan ekstrem (*food fixation*), praktik pemberian makan berbahaya/memaksa (*noxious: forceful and/or persecutory feeding*), berhenti makan mendadak pasca-kejadian pemicu traumatik (*abrupt cessation of feeding after a triggering event*), refleks muntah antisipatif (*anticipatory gagging*), dan gagal tumbuh (*FTT*, yang melintasi kedua domain).
   - **`RedFlagChecker.tsx` wajib memakai struktur 2-kelompok ini** sehingga 100% setia pada Kerzner (2015), mencakup penuh 8 item Pergeline (2025), dan memberi rekomendasi triase rujukan yang tepat sasaran.

3. **`M5-C03` (*Dental Home* AAPD — Gabungkan 4 Dokumen Resmi AAPD *Reference Manual* 2026):**
   - Batas waktu *"dalam 6 bulan setelah erupsi gigi pertama dan paling lambat usia 12 bulan"* **100% verbatim** terverifikasi di **AAPD *Policy on Early Childhood Caries* (revisi 2025; *Ref Manual* 2026:101–105)**.
   - **Kalibrasi sumber:** Dokumen ECC Policy secara eksplisit hanya menyebut *caries-risk assessment* (CRA) dan edukasi orang tua (sikat gigi 2×/hari pasta fluoride 1.000 ppm takaran *smear* <3 thn / *pea-sized* 3–6 thn; hindari botol/menyusu malam *on-demand* >12 bln; tanpa gula tambahan <2 thn; tanpa jus <12 bln). Evaluasi **jaringan lunak intraoral** (termasuk sariawan/lesi mukosa), **jaringan keras/erupsi gigi**, **perkembangan oklusi**, dan **frenulum terbatas** diverifikasi dari **AAPD *Policy on the Dental Home* (revisi 2023; 2026:43–45)**, **AAPD *Periodicity of Examination* (revisi 2022; 2026:336–348)**, dan **AAPD *Perinatal and Infant Oral Health Care* (revisi 2025; 2026:361–365)** — cantumkan keempatnya agar klaim Lesson 5.2 kedap bukti!

4. **`M5-C04` (4 Domain PFD Goday 2019 — Pisahkan Konsensus Internasional vs Pemetaan Spesialis Indonesia):**
   - Model **4 Domain PFD** (medis, nutrisi, keterampilan makan, psikososial), ambang durasi **harian ≥ 2 minggu** (akut <3 bulan; kronis ≥3 bulan), dan keharusan **pendekatan tim multidisiplin** **100% terverifikasi** di **Goday et al. (2019, `PMC6314510`)** dan **Pergeline et al. (2025, `PMC11941252`)**.
   - **Kalibrasi wajib:** (a) Gelar spesialisasi Indonesia (**Sp.A Subspesialis NPM/Gastrohepatologi, Sp.KFR + TW/OT, Sp.KGA, Dietisien/Ahli Gizi, Psikolog Anak**) bukan istilah di naskah asli Goday (2019), melainkan **pemetaan klinis adaptif untuk sistem layanan kesehatan Indonesia** — wajib dijelaskan eksplisit! (b) Goday (2019) tidak secara eksplisit mencantumkan dokter gigi anak pada teks utama 4 domain; integrasi **Sp.KGA** dalam jalur kolaborasi bersandar pada **AAPD (2026)** (*medical–dental collaboration*) serta aspek struktur oral/nyeri mengunyah. (c) Hati-hati menyebut GERD: Goday (2019, hal. 125) secara eksplisit menyatakan bukti kuat kaitan **GERD dengan PFD masih terbatas** (*"insufficient documented evidence"*), sedangkan kaitan dengan *eosinophilic esophagitis* dan penyakit saluran napas/GI struktural lebih mapan.

---

## Peta Klaim Terverifikasi per Lesson

### Lesson 5.1 — Tanda Bahaya (*Red Flags*) Pertumbuhan & Medis

### [M5-C01] Red Flags Pertumbuhan (*Weight Faltering / Growth Faltering*)
- **Lesson Target:** 5.1
- **Klaim Kurikulum Awal:** Red Flags pertumbuhan (*Weight Faltering / Growth Faltering*): Kenaikan berat badan tidak adekuat (*weight increment* < persentil ke-5 standar kecepatan tumbuh WHO), kurva berat badan mendatar atau turun memotong 2 garis persentil utama pada KMS/kurva WHO. (Sumber awal kurikulum: *Sari Pediatri 2123* & *Modul Gagal Tumbuh FK UNS*).
- **Sumber Primer:**
  1. *Peraturan Menteri Kesehatan Republik Indonesia Nomor 2 Tahun 2020 tentang Standar Antropometri Anak* — Kementerian Kesehatan RI (2020)
  2. *WHO Child Growth Standards: Growth Velocity Based on Weight, Length and Head Circumference: Methods and Development* & *Weight Velocity Standards (0–24 Months)* — World Health Organization (2009)
  3. *Faltering growth: recognition and management of faltering growth in children (NICE Guideline NG75)* — National Institute for Health and Care Excellence (2017)
  4. *Modul 6: Gagal Tumbuh (Failure to Thrive = Weight Faltering) Pada Anak* — Kolegium IKA/IDAI (diarsipkan di Bagian IKA FK UNS, n.d. ~2006–2008; scan 2018)
  5. *Pengetahuan, Sikap, dan Perilaku Bidan Terkait Deteksi Dini dan Tata laksana Gagal Tumbuh pada Bayi Air Susu Ibu Eksklusif* — Aylicia & Ellen Wijaya, *Sari Pediatri* 24(2):75–82 (2022) *[sumber sekunder yang dikutip kurikulum]*
- **URL:**
  - `https://peraturan.bpk.go.id/Details/152505/permenkes-no-2-tahun-2020` (PDF resmi 78 hal.)
  - `https://www.who.int/publications/i/item/9789241547635` & `https://www.who.int/tools/child-growth-standards/standards/weight-velocity`
  - `https://www.nice.org.uk/guidance/ng75/chapter/Recommendations`
  - `https://www.pediatricfkuns.ac.id/data/ebook/6_Modul%20Gagal%20Tumbuh%20%28Failure%20To%20Thrive%20%3D%20Weight%20Faltering%29%20Pada%20Anak.pdf`
  - `https://saripediatri.org/index.php/sari-pediatri/article/download/2123/pdf`
- **Tanggal Akses:** 2026-12-09
- **Status Verifikasi:** `verified_with_correction`
- **Kekuatan Bukti:** `pedoman` (Permenkes No. 2/2020; WHO 2009; NICE NG75 2017) + `edukasi_klinis` (Modul Kolegium/FK UNS) + `rct` (Aylicia & Wijaya 2022 — studi *crossover* bidan, hanya sitasi sekunder untuk definisi *weight faltering*)
- **Detail Metodologi & Angka Asli:**
  - **WHO Growth Velocity Standards (12 November 2009, ISBN `978-92-4-154763-5`):** Dibangun dari komponen longitudinal **WHO Multicentre Growth Reference Study (MGRS)** dengan `n = 882` anak sehat dengan ASI optimal (dari kohort MGRS 8.440 anak di 6 negara: Brasil, Ghana, India, Norwegia, Oman, AS) melalui 21 kunjungan dari lahir hingga usia **24 bulan**. Menyediakan tabel *weight increment* interval **1 bulan** (0–12 bln) serta **2, 3, 4, dan 6 bulan** (0–24 bln) dalam z-score dan persentil (termasuk kolom **P5 / 5th percentile**). Contoh P5 interval 3 bulan anak laki-laki (`lms_weight_boys_3mon_p.pdf`): `0–3 bln = 2.083 g`, `1–4 bln = 1.733 g`, `2–5 bln = 1.284 g`, `3–6 bln = 940 g`, `6–9 bln = 436 g`, `8–11 bln = 271 g`.
  - **Permenkes RI No. 2 Tahun 2020 (ditetapkan 2 Jan 2020, hal. 6, 65–69, 74–75):**
    - **Pasal 6 ayat (4):** Tabel *weight increment* dan *length/height increment* berlaku khusus usia **0–24 bulan** untuk menentukan kategori **risiko gagal tumbuh (*at risk of failure to thrive*) atau *weight faltering***.
    - **Bab III Tabel 17–19 (hal. 66–69):** Terverifikasi secara langsung angka ambang kenaikan berat badan interval 3, 4, dan 6 bulan identik hingga satuan gram dengan **kolom Persentil ke-5 (P5) WHO (2009)** (mis. Tabel 17 laki-laki: `0–3 bln = 2.083 g`, `1–4 bln = 1.733 g`, `6–9 bln = 436 g`, `12–15 bln = 88 g`, `21–24 bln = 10 g`; perempuan `0–3 bln = 1.784 g`, `6–9 bln = 400 g`, `12–15 bln = 102 g`).
    - **Bab III hal. 66 (Interpretasi Grafik BB/U pada KMS/Buku KIA):** Tiga tanda bahaya tren pertumbuhan: (1) **garis pertumbuhan anak memotong salah satu garis Z-score**; (2) **garis pertumbuhan anak meningkat atau menurun secara tajam**; (3) **garis pertumbuhan terus mendatar** (mis. tidak ada kenaikan berat badan).
    - **Bab IV hal. 75:** Anak 0–24 bulan dengan kenaikan BB di bawah standar *weight increment* wajib ditindaklanjuti melalui **Proses Asuhan Gizi**, pemeriksaan penyakit penyerta, atau rujukan.
  - **NICE Guideline NG75 (27 September 2017, *Recommendations 1.2*):** Ambang kewaspadaan *faltering growth* menggunakan **ruang persentil (*centile spaces*)** pada kurva UK-WHO:
    - Turun **≥1 *centile space*** jika berat lahir **< persentil ke-9**;
    - Turun **≥2 *centile spaces*** jika berat lahir **antara persentil ke-9 dan ke-91**;
    - Turun **≥3 *centile spaces*** jika berat lahir **> persentil ke-91**;
    - Atau **berat badan saat ini < persentil ke-2** untuk usia, berapa pun berat lahirnya.
  - **Audit PDF Modul FK UNS (`6_Modul Gagal Tumbuh...pdf`, 14 halaman hasil pindai):** Tanpa penulis/tahun cetak eksplisit (metadata scan `2018-08-03`, referensi terbaru tahun **2006**, menyebut *"Ujian OSCE ... oleh kolegium"* → modul pendidikan PPDS IKA Kolegium/IDAI lama). **Temuan koreksi:** Hal. 4 mendefinisikan FTT sebagai penurunan BB **> 2 persentil utama (`3, 10, 25, 50, 75, 90, 97`)** (dan hal. 7 soal #7: anak <2 tahun memotong 2 garis persentil mayor dalam 2 waktu pengamatan), menegaskan FTT **bukan diagnosis melainkan gejala** dan dapat terjadi pada anak bergizi cukup/lebih, namun **TIDAK memuat kriteria *weight increment* < P5 WHO**.
  - **Audit *Sari Pediatri 2123* (Aylicia & Wijaya, 2022):** Studi *crossover* pada `n = 18` bidan & `543` bayi ASI eksklusif <6 bulan (477 rutin ditimbang; 138 mengalami gagal tumbuh). Merujuk *weight increment* < P5 dan PMK No. 2/2020 di Pembahasan (hal. 79–80), tetapi keliru menyebut tahun standar WHO Growth Velocity sebagai *"2006"* (seharusnya **2009**, dari data MGRS 2006).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Anak 0-24 bulan dengan kenaikan berat badan kurang dari standar weight increment berisiko mengalami gagal tumbuh."* (Permenkes RI No. 2 Tahun 2020, hal. 75 — 16 kata)
  - *"Seorang anak dikatakan mengalami failure to thrive jika posisi BB-nya di grafik pertumbuhan mengalami penurunan lebih dari 2 persentil utama..."* (Modul Kolegium IKA / FK UNS, hal. 4 — 20 kata)
  - *"a fall across 2 or more weight centile spaces, if birthweight was between the 9th and 91st centiles"* (NICE NG75, 2017 — 18 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. Pisahkan dengan rapi dua jenis grafik agar orang tua Indonesia tidak bingung: di **Buku KIA / KMS Indonesia (PMK No. 2/2020)**, tanda bahaya adalah **garis pertumbuhan memotong salah satu garis Z-score ke bawah, menurun tajam, atau terus mendatar (T / tidak naik)**, lalu dikonfirmasi oleh nakes dengan **tabel *weight increment* (< P5 WHO 2009) khusus usia 0–24 bulan**.
  2. Bila menjelaskan kriteria internasional **"turun melewati ≥2 garis/ruang persentil utama"** (pada kurva persentil WHO/UK-WHO atau aplikasi pemantau tumbuh berbasis persentil), cantumkan nuansa **NICE NG75 (2017)** bahwa ambang turun berbeda pada bayi dengan berat lahir kecil (<P9 → cukup turun ≥1 ruang persentil sudah menjadi tanda waspada!).
  3. Tekankan kuat bahwa **orang tua tidak boleh menunggu berat badan anak jatuh ke garis merah / gizi kurang (BB/U < −2 SD)**; *weight faltering* justru merupakan alarm dini selagi status gizi masih tampak "normal".
  4. Jangan mengutip *Sari Pediatri 2123* atau Modul FK UNS sebagai pedoman primer *weight increment* < P5; jadikan **Permenkes RI No. 2 Tahun 2020** dan **WHO Growth Velocity Standards (2009)** sebagai sumber utama.

---

### [M5-C02] PRIORITAS 4.3 — Rekonsiliasi "8 Red Flags" Klinis Kesulitan Makan (Kerzner et al. 2015 vs Pergeline et al. 2025 `PMC11941252`)
- **Lesson Target:** 5.1 (serta spesifikasi logika komponen `RedFlagChecker.tsx`)
- **Klaim Kurikulum Awal:** 8 Red Flags klinis kesulitan makan (berdasarkan Kerzner et al. / literatur PFD): (1) Disfagia, (2) Tanda aspirasi, (3) Nyeri jelas saat makan, (4) Keterlambatan perkembangan global/motorik, (5) Gagal tumbuh (*growth failure*), (6) Fiksasi makanan ekstrem (*food fixation*), (7) Praktik pemberian makan berbahaya (*harmful feeding* / paksaan berat), (8) Refleks muntah antisipatif (*anticipatory gagging*). Ditambah tanda organik lain: muntah berulang/proyektil, *stridor* menetap, diare kronis/berdarah, demam berulang, atau anak tampak lemas/pucat.
- **Sumber Primer:**
  1. *A Practical Approach to Classifying and Managing Feeding Difficulties* — Kerzner B, Milano K, MacLean WC Jr, Berall G, Stuart S, Chatoor I; *Pediatrics* 2015 Feb; 135(2):344–353 (`PMID 25560449`; DOI `10.1542/peds.2014-1630`)
  2. *Diagnosis and Treatment of Pediatric Feeding Disorders: A Narrative Literature Review* — Pergeline H, Gonnet L, Fernandez A, Solla F, Poinso F, Guivarch J; *Children* (Basel) 2025 Mar 6; 12(3):333 (`PMC11941252`; `PMID 40150615`; DOI `10.3390/children12030333`)
  3. **Verifikasi silang 3 publikasi *peer-reviewed* PMC terbuka yang mengutip langsung tabel/rincian *red flags* Kerzner et al. (2015):**
     - Lee SYG, Viegelmann GC, Dorji J, Lim HY. *An approach to feeding problems in infants and toddlers*. *Singapore Medical Journal* 2024 Dec; 65(12):686–691 (`PMC11698276` — Box 2 mengutip Kerzner 2015 `[8]`)
     - Jung JS, Chang HJ, Kwon JY. *Overall Profile of a Pediatric Multidisciplinary Feeding Clinic*. *Annals of Rehabilitation Medicine* 2016; 40(4):692–701 (`PMC5012981` — mengutip langsung 5 *behavioral red flags* Kerzner 2015 `[26]`)
     - Yang HR. *How to approach feeding difficulties in young children*. *Korean Journal of Pediatrics* 2017 Dec; 60(12):379–384 (`PMC5752637` — mengutip langsung *organic red flags* Kerzner 2015 `[4]`)
- **URL:**
  - `https://pubmed.ncbi.nlm.nih.gov/25560449/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC11941252/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC11698276/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC5012981/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC5752637/`
- **Tanggal Akses:** 2026-12-09
- **Status Verifikasi:** `verified_with_correction` + `[[PERLU VERIFIKASI: teks lengkap PDF cetak asli Kerzner et al. (Pediatrics 2015;135(2):344–353) tidak dapat diakses terbuka karena pembatasan akses HTTP 403 di publications.aap.org dan HTTP 404 pada tautan PDF NASPGHAN; metadata & abstrak diverifikasi langsung di PubMed PMID 25560449, sedangkan pemisahan dan butir rinci Organic vs Behavioral Red Flags diverifikasi konsisten lintas 4 artikel peer-reviewed PMC terbuka (PMC5012981, PMC5752637, PMC11698276, PMC11941252) yang mengutip langsung Kerzner 2015]]`
- **Kekuatan Bukti:** `edukasi_klinis` (kerangka klinis & *narrative review*: Kerzner 2015; Pergeline 2025; Lee 2024; Yang 2017) + `observasional` (Jung et al. 2016 — `n = 84` anak dengan kondisi medis di klinik makan multidisiplin, 65,5% [55/84] juga memiliki ≥1 gangguan perilaku makan)
- **Detail Metodologi & Rekonsiliasi Eksak (PRIORITAS 4.3):**
  - **`PMC11941252` (Pergeline et al., *Children* 2025; 12(3):333) — 100% VALID:** *Narrative review* yang menyaring 140 teks penuh dan memasukkan **36 artikel utama** (pencarian ulang terakhir 13 Feb 2025). **Di sinilah asal persis angka "8 Red Flags" pada Peta Kurikulum:** dalam **Table 1** (*"Classification of pediatric feeding disorders according to Kerzner et al. (2015) [38]"*), Pergeline et al. (2025) merangkum bagian *"B. Red flags"* menjadi **satu daftar datar 8 item** (tanpa memisahkan organik vs perilaku):
    1. *Dysphagia*
    2. *Aspiration*
    3. *Apparent pain at feeding*
    4. *Developmental delay*
    5. *Growth failure*
    6. *Food fixation*
    7. *Harmful feeding*
    8. *Anticipatory gagging*
  - **Mengapa "8 Red Flags" tidak akurat jika diatribusikan mentah ke Kerzner et al. (2015):**
    - Teks Pergeline et al. (2025) sendiri (Bagian 3.1) mengakui: *"Thus, Kerzner first described red flags that are both organic and behavioral (Table 1)."* — namun saat membuat Table 1, mereka menyatukan keduanya dan **memangkas minimal 3 item inti Kerzner (2015)**!
    - Verifikasi lintas 3 publikasi *peer-reviewed* PMC yang mengutip langsung Kerzner (2015) — yaitu **Lee et al. (2024, *Singapore Med J*, `PMC11698276` Box 2)**, **Jung et al. (2016, `PMC5012981`)**, dan **Yang (2017, `PMC5752637`)** — menunjukkan bahwa **Kerzner et al. (2015) mengelompokkan *red flags* ke dalam 2 kategori terpisah**:

| Kelompok Kerzner (2015) | Butir Terverifikasi (Lintas `PMC11698276`, `PMC5012981`, `PMC5752637`) | Ada di Daftar 8 Item `PMC11941252` (2025)? | Padanan di Kurikulum & `RedFlagChecker.tsx` |
|---|---|---|---|
| **A. Organic Red Flags** (Medis/Organik) | 1. *Dysphagia* (kesulitan menelan) | Ya (#1) | Disfagia (sulit/lama menelan, tersedak berulang) |
| **A. Organic Red Flags** | 2. *Aspiration* / tersedak, batuk saat makan, pneumonia berulang | Ya (#2) | Tanda aspirasi (batuk/tersedak saat/sesudah makan, infeksi paru berulang) |
| **A. Organic Red Flags** | 3. *Apparent pain with feeding* / *odynophagia* / menangis kesakitan saat makan | Ya (#3) | Nyeri jelas saat makan (menangis kesakitan/melengkungkan punggung) |
| **A. Organic Red Flags** | 4. *Vomiting and diarrhea* (muntah berulang & diare) | **TIDAK (terlewat di Table 1)** | Muntah berulang/proyektil & diare kronis *(semula masuk "tanda organik lain" di kurikulum — sebenarnya inti Organic Red Flag Kerzner!)* |
| **A. Organic Red Flags** | 5. *Developmental delay* (termasuk gangguan neuromotor / fitur autisme) | Ya (#4) | Keterlambatan perkembangan global/motorik/bicara |
| **A. Organic Red Flags** | 6. *Chronic cardiorespiratory symptoms* (mengi, *stridor*, sesak kronis) | **TIDAK (terlewat di Table 1)** | Gejala kardiorespirasi kronis (*stridor* menetap, napas cepat/sesak saat makan) |
| **A. Organic Red Flags** | 7. *Growth failure / Failure to thrive (FTT)* | Ya (#5) | Gagal tumbuh (*weight faltering* / *growth failure*) |
| *(Konteks organik tambahan di `PMC11698276` & `PMC5752637`)* | Riwayat atopi/eksim signifikan (`PMC11698276` Box 2; `PMC5752637`), prematuritas/kelainan kongenital (`PMC5752637`); serta tanda bahaya medis akut (BAB berdarah, demam berulang, anak lemas/pucat) | Tidak | Ditampilkan sebagai *Tanda Organik & Sistemik Tambahan* yang mewajibkan evaluasi medis |
| **B. Behavioral Red Flags** (Perilaku/Interaksi) | 1. *Food fixation* (pembatasan jenis/tekstur makanan ekstrem & kaku) | Ya (#6) | Fiksasi makanan ekstrem (*food fixation*) |
| **B. Behavioral Red Flags** | 2. *Noxious (forceful and/or persecutory) feeding* (suap paksa/menyakitkan/memburu) | Ya (#7, disebut *"Harmful feeding"*) | Praktik pemberian makan memaksa/berbahaya (*noxious / harmful feeding*) |
| **B. Behavioral Red Flags** | 3. *Abrupt cessation of feeding after a triggering event* (berhenti makan mendadak pasca-trauma seperti tersedak/prosedur medis) | **TIDAK (terlewat di Table 1)** | **WAJIB DITAMBAHKAN!** Berhenti makan mendadak setelah kejadian pemicu (tersedak hebat, muntah berat, rawat inap/tindakan mulut) |
| **B. Behavioral Red Flags** | 4. *Anticipatory gagging* (mual/refleks muntah sebelum makanan masuk mulut) | Ya (#8) | Refleks muntah antisipatif (*anticipatory gagging*) |
| **B. Behavioral Red Flags** | 5. *Failure to thrive (FTT)* (gagal tumbuh akibat hambatan perilaku berat) | Ya (#5, digabung) | Tercakup pada *Growth failure / FTT* dengan catatan bahwa gagal tumbuh bisa berakar organik, perilaku, atau campuran |

- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Although the majority of these children are mildly affected, a small percentage have a serious feeding disorder."* (Kerzner et al., 2015, abstrak PubMed `PMID 25560449` — 17 kata)
  - *"Thus, Kerzner first described red flags that are both organic and behavioral (Table 1)."* (Pergeline et al., 2025, `PMC11941252` — 14 kata)
- **Catatan Kalibrasi untuk Penulis, Video & `RedFlagChecker.tsx`:**
  1. **Hindari frasa keliru "8 Red Flags menurut Kerzner (2015)".** Jika ingin menyebut angka, jelaskan jujur: kerangka klasik **Kerzner et al. (2015)** membagi tanda bahaya menjadi **2 kelompok — Organik/Medis (7 tanda inti) dan Perilaku (4 tanda perilaku khas + gagal tumbuh yang melintasi kedua kelompok)**, sementara tinjauan **Pergeline et al. (2025, `PMC11941252`)** merangkum 8 butir utamanya dalam satu tabel ringkas.
  2. **Blueprint `RedFlagChecker.tsx` (100% setia literatur):**
     - **Tab/Blok 1 — Red Flags Organik/Medis (7 butir inti Kerzner + tanda sistemik urgensi):** Disfagia; Aspirasi/batuk-tersedak kronis; Nyeri jelas saat makan; Muntah berulang/proyektil atau diare kronis/berdarah; Gejala kardiorespirasi kronis (*stridor*/sesak/pneumonia berulang); Keterlambatan perkembangan; Gagal tumbuh (*weight faltering* / *growth failure*) + tanda sistemik (demam berulang, tampak sangat lemas/pucat). → **Aksi:** Segera evaluasi ke **Sp.A** (atau **IGD segera** bila ada sesak napas, tersedak akut, muntah proyektil/dehidrasi, atau anak lemas).
     - **Tab/Blok 2 — Red Flags Perilaku & Interaksi (4 butir perilaku khas Kerzner):** Fiksasi makanan ekstrem (*food fixation*); Praktik makan memaksa/berbahaya (*noxious/harmful feeding*); Berhenti makan mendadak pasca-kejadian traumatik (*abrupt cessation after a triggering event*); Refleks muntah antisipatif (*anticipatory gagging*). → **Aksi:** Jangan teruskan pemaksaan; jadwalkan evaluasi **Sp.A** untuk menyingkirkan pemicu medis tersembunyi + rujukan tim **PFD** (terapis makan/psikolog anak).
     - **Tambahkan catatan transparansi:** Tanda seperti **eksim berat/atopi** atau **demam berulang/lemas/pucat** termasuk indikator klinis tambahan evaluasi medis (tidak semua tercantum di ringkasan 8 item Pergeline 2025, namun penting dalam skrining dokter anak).

---

### Lesson 5.2 — Evaluasi Struktur Gigi & Rongga Mulut

### [M5-C03] Kunjungan Pertama ke Dokter Gigi (*Dental Home*) & Pemeriksaan Rongga Mulut
- **Lesson Target:** 5.2
- **Klaim Kurikulum Awal:** Kunjungan pertama ke dokter gigi (*Dental Home*): Direkomendasikan dalam 6 bulan setelah erupsi gigi pertama dan paling lambat usia 12 bulan untuk skrining risiko karies, evaluasi oklusi/struktur rongga mulut, sariawan luas, keterlambatan erupsi gigi, serta edukasi kebersihan mulut dan pola makan ramah gigi. (Sumber awal kurikulum: *Policy on Early Childhood Caries – AAPD*).
- **Sumber Primer:**
  1. *Policy on Early Childhood Caries (ECC): Consequences and Preventive Strategies* (Latest Revision 2025) — American Academy of Pediatric Dentistry (AAPD), *The Reference Manual of Pediatric Dentistry* 2026:101–105
  2. *Policy on the Dental Home* (Latest Revision 2023) — AAPD, *The Reference Manual of Pediatric Dentistry* 2026:43–45
  3. *Periodicity of Examination, Preventive Dental Services, Anticipatory Guidance/Counseling, and Oral Treatment for Infants, Children, and Adolescents* (Latest Revision 2022) — AAPD, *The Reference Manual of Pediatric Dentistry* 2026:336–348
  4. *Perinatal and Infant Oral Health Care* (Latest Revision 2025) — AAPD, *The Reference Manual of Pediatric Dentistry* 2026:361–365
- **URL:**
  - `https://www.aapd.org/research/oral-health-policies--recommendations/early-childhood-caries-classifications-consequences-and-preventive-strategies/` (PDF resmi: `/globalassets/media/policies_guidelines/p_eccconsequences26.pdf`)
  - `https://www.aapd.org/research/oral-health-policies--recommendations/dental-home-2/` (PDF resmi: `/globalassets/media/policies_guidelines/p_dentalhome26.pdf`)
  - `https://www.aapd.org/research/oral-health-policies--recommendations/periodicity-of-examination-preventive-dental-services-anticipatory-guidance-counseling-and-oral-treatment-for-infants-children-and-adolescents/` (PDF resmi: `/globalassets/media/policies_guidelines/bp_periodicity26.pdf`)
  - `https://www.aapd.org/research/oral-health-policies--recommendations/perinatal-and-infant-oral-health-care/` (PDF resmi: `/globalassets/media/policies_guidelines/bp_perinataloralhealthcare26.pdf`)
- **Tanggal Akses:** 2026-12-09
- **Status Verifikasi:** `verified_with_correction`
- **Kekuatan Bukti:** `pedoman` (Kebijakan & *Best Practices* resmi AAPD berbasis telaah literatur & konsensus ahli)
- **Detail Metodologi & Angka Asli:**
  - **AAPD ECC Policy (revisi 2025; *Ref Manual* 2026:101–105; pencarian 248 artikel, 36 artikel dipilih):**
    - **Definisi ECC:** Adanya ≥1 permukaan gigi sulung berlubang (kavitasi atau non-kavitasi), hilang akibat karies, atau ditambal pada anak usia **< 72 bulan** (< 6 tahun).
    - **Dampak klinis terkait GTM:** ECC berkorelasi dengan **defisiensi nutrisi**, nyeri akut/kronis, kunjungan IGD/rawat inap, gangguan kemampuan belajar, dan penurunan kualitas hidup terkait kesehatan mulut (*oral health-related quality of life*).
    - **Waktu *Dental Home* (hal. 102):** Membangun *dental home* **dalam 6 bulan sejak erupsi gigi pertama dan paling lambat usia 12 bulan** untuk melakukan **penilaian risiko karies (*caries-risk assessment / CRA*)** dan **edukasi orang tua**.
    - **Pencegahan & edukasi pola makan ramah gigi (hal. 102–103):**
      - Menyikat gigi **2×/hari** dengan pasta gigi berfluoride **1.000 ppm**: takaran **selapis tipis / sebesar butir beras (*smear / rice-sized*, ~0,1 mg fluoride)** untuk usia **< 3 tahun**, dan **sebesar kacang polong (*pea-sized*, ~0,25 mg fluoride)** untuk usia **3–6 tahun**; bilas minimal/tanpa berkumur keras.
      - Menghindari **minum botol atau menyusu *on-demand* / malam hari (*nocturnal*) setelah usia 12 bulan**.
      - Menghindari **makanan dan minuman dengan gula tambahan pada anak < 2 tahun**; usia **6–12 bulan** tidak diberikan jus sama sekali (anjuran air putih 4–8 oz/hari); usia **1–3 tahun** batas maksimal jus 100% buah **≤ 4 oz/hari** (~118 mL).
      - Aplikasi profesional *fluoride varnish* (5% NaF / 22.500 ppm fluoride) pada anak berisiko ECC.
  - **AAPD *Policy on the Dental Home* (revisi 2023; *Ref Manual* 2026:43–45; pencarian 774 artikel):**
    - Menetapkan pembangunan *dental home* **paling lambat usia 12 bulan** (rujukan dokter anak/nakes berbasis penilaian risiko **seawal usia 6 bulan dan paling lambat 12 bulan**).
    - Mencakup: penilaian komprehensif penyakit/kondisi rongga mulut, program pencegahan individual berbasis CRA & *periodontal-risk assessment*, *anticipatory guidance* (kebersihan mulut, pertumbuhan & perkembangan gigi/mulut, bicara/bahasa, kebiasaan mengisap non-nutritif, diet & nutrisi, pencegahan cedera), tata laksana nyeri/infeksi akut-kronis, serta rujukan spesialis gigi bila diperlukan.
  - **AAPD *Periodicity of Examination* (revisi 2022; *Ref Manual* 2026:336–348; pencarian 2.502 artikel):**
    - **Waktu & interval (hal. 337 & Tabel hal. 348):** Pemeriksaan klinis pertama saat **erupsi gigi pertama dan paling lambat usia 12 bulan**, diulang **setiap 6 bulan** (atau sesuai tingkat risiko).
    - **Komponen pemeriksaan klinis komprehensif (hal. 337):** Penilaian kesehatan/pertumbuhan umum, **penilaian nyeri (*pain assessment*)**, pemeriksaan **jaringan lunak ekstraoral & intraoral** (*intraoral soft tissues* — mencakup lesi mukosa/sariawan), pemeriksaan **jaringan keras intraoral** (gigi & erupsi), **penilaian perkembangan oklusi** (*assessment of the developing occlusion*), kebersihan mulut, CRA, radiografi bila terindikasi, dan penilaian perilaku kooperatif anak.
    - **Catatan kalibrasi tabel periodisitas (hal. 348):** Pada kunjungan **6–12 bulan** dan **12–24 bulan**, komponen rutin meliputi pemeriksaan klinis oral, penilaian pertumbuhan/perkembangan oral, CRA, profilaksis & fluoride topikal, *anticipatory guidance*, konseling higiene mulut orang tua, konseling diet, kebiasaan non-nutritif, pencegahan cedera, serta penilaian perkembangan bicara/bahasa. Penilaian formal *developing occlusion* pada tabel terjadwal mulai **2–6 tahun**, walaupun teks hal. 337 menegaskan dentisi & oklusi yang berkembang dipantau sepanjang proses erupsi sejak kunjungan rutin awal.
  - **AAPD *Perinatal and Infant Oral Health Care* (revisi 2025; *Ref Manual* 2026:361–365):**
    - Secara khusus menyoroti penilaian individual **frenulum terbatas (*restrictive frena*)** berdasarkan fungsi dan gejala makan, gigi natal/neonatal yang mengganggu makan, serta edukasi *teething* (menghindari anestesi topikal).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Establishment of a dental home within 6 months of eruption of the first tooth and no later than 12 months of age..."* (AAPD ECC Policy, 2026:102 — 22 kata)
  - *"The first examination is recommended at the time of the eruption of the first tooth and no later than 12 months of age."* (AAPD Periodicity, 2026:337 — 23 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. Cantumkan **kombinasi sumber AAPD** (ECC Policy + Policy on the Dental Home + Periodicity of Examination + Perinatal/Infant Oral Health Care), bukan hanya ECC Policy sendirian, karena komponen pemeriksaan jaringan lunak (sariawan/lesi mukosa), jaringan keras/erupsi gigi, oklusi, dan frenulum berasal dari dokumen *Dental Home*, *Periodicity*, dan *Perinatal/Infant*.
  2. Jelaskan secara presisi hubungan gigi–GTM: sariawan luas, nyeri tumbuh gigi, karies dini (ECC), atau kelainan jaringan lunak/frenulum tidak tercantum sebagai frasa terpisah di ECC Policy, tetapi termasuk sasaran langsung *"pain assessment"* & *"intraoral soft/hard tissues examination"* pada AAPD *Periodicity* — sehingga sangat masuk akal memeriksakan rongga mulut ketika anak mendadak menolak mengunyah atau rewel saat makan padat.
  3. Untuk edukasi sikat gigi di Lesson 5.2 (konsisten dengan Modul 4): sebutkan takaran eksak AAPD **1.000 ppm fluoride** — **selapis tipis/butir beras (<3 tahun)** dan **sebesar kacang polong (3–6 tahun)**, 2×/hari.

---

### Lesson 5.3 — Jalur Kolaborasi Multidisiplin

### [M5-C04] Model 4 Domain *Pediatric Feeding Disorder* (PFD) & Pemetaan Tim Multidisiplin di Indonesia
- **Lesson Target:** 5.3
- **Klaim Kurikulum Awal:** Model 4 Domain *Pediatric Feeding Disorder* (PFD): Kesulitan makan kompleks memerlukan evaluasi dan tata laksana terpadu pada 4 domain yang saling berkaitan (medis, nutrisi, keterampilan makan/oromotor, dan psikososial), dengan pemetaan peran Sp.A (Subspesialis NPM/Gastrohepatologi), Sp.KFR + Terapis Wicara/Okupasi, Sp.KGA, serta Ahli Gizi / Psikolog Anak. (Sumber awal kurikulum: *Goday et al., JPGN 2019* & *Kerzner et al., Pediatrics 2015*).
- **Sumber Primer:**
  1. *Pediatric Feeding Disorder: Consensus Definition and Conceptual Framework* — Goday PS, Huh SY, Silverman A, Lukens CT, Dodrill P, Cohen SS, Delaney AL, Feuling MB, Noel RJ, Gisel E, Kenzer A, Kessler DB, Kraus de Camargo O, Browne J, Phalen JA; *Journal of Pediatric Gastroenterology and Nutrition (JPGN)* 2019 Jan; 68(1):124–129 (epub 24 Okt 2018; `PMC6314510`; `PMID 30358739`; DOI `10.1097/MPG.0000000000002188`)
  2. *A Practical Approach to Classifying and Managing Feeding Difficulties* — Kerzner B et al.; *Pediatrics* 2015; 135(2):344–353 (`PMID 25560449`)
  3. *Diagnosis and Treatment of Pediatric Feeding Disorders: A Narrative Literature Review* — Pergeline H et al.; *Children* 2025; 12(3):333 (`PMC11941252` — merangkum implementasi tim multidisiplin Goday 2019 & meta-analisis Sharp et al. 2017)
  4. *Policy on the Dental Home* & *Perinatal and Infant Oral Health Care* — AAPD (2026) *(dasar integrasi kolaborasi medis–dental untuk peran Sp.KGA)*
- **URL:**
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/`
  - `https://pubmed.ncbi.nlm.nih.gov/25560449/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC11941252/`
  - `https://www.aapd.org/research/oral-health-policies--recommendations/dental-home-2/`
- **Tanggal Akses:** 2026-12-09
- **Status Verifikasi:** `verified_with_correction`
- **Kekuatan Bukti:** `pedoman` (Konsensus ahli internasional berbasis kerangka WHO ICF — Goday et al. 2019; pedoman AAPD 2026) + `edukasi_klinis` (Kerzner et al. 2015; Pergeline et al. 2025)
- **Detail Metodologi & Angka Asli:**
  - **Goday et al. (2019, `PMC6314510`):** Konsensus panel ahli multidisiplin internasional (15 pakar lintas gastroenterologi pediatri, psikologi, terapi wicara, terapi okupasi, dietetik, dan pediatri perkembangan) menggunakan kerangka **WHO *International Classification of Functioning, Disability, and Health* (ICF)** untuk menggantikan dikotomi lama organik vs non-organik.
    - **Kriteria Diagnostik PFD (Table 1):** Gangguan asupan oral nutrien yang tidak sesuai usia, berlangsung **harian minimal 2 minggu** (**akut < 3 bulan**, **kronis ≥ 3 bulan**), disertai disfungsi pada **≥ 1 dari 4 domain**, tanpa gangguan citra tubuh (*eating disorders* seperti anoreksia nervosa), dan bukan semata akibat ketiadaan pangan atau norma budaya:
      1. **Domain Medis (*Medical dysfunction*):** Kelainan struktur/fungsi saluran cerna atas, saluran napas/paru (*aerodigestive*), jantung, atau neurologis/perkembangan (kriteria Table 1: kompromi kardiorespirasi saat makan oral; aspirasi atau pneumonitis aspirasi berulang). **Catatan presisi Goday (hal. 125):** Menegaskan bahwa bukti kuat kaitan **GERD** dengan PFD masih terbatas (*"insufficient documented evidence to support a strong association between gastroesophageal reflux disease and PFD"*), sedangkan hubungan dengan *eosinophilic esophagitis*, anomali jalan napas/GI, dan disfagia neurogenik lebih mapan.
      2. **Domain Nutrisi (*Nutritional dysfunction*):** Malnutrisi (memengaruhi **25%–50%** anak dengan PFD menurut literatur yang disitasi Goday 2019), defisiensi mikronutrien spesifik/keragaman diet sangat sempit, kelebihan gizi/obesitas (selektif makanan tinggi energi), atau ketergantungan sonde/suplemen oral.
      3. **Domain Keterampilan Makan (*Feeding skill dysfunction*):** Gangguan motorik, struktural, atau sensori fase oral/faringeal → 3 luaran disfungsi: *unsafe oral feeding* (tersedak/aspirasi), *delayed feeding skills* (butuh modifikasi tekstur/alat tidak sesuai usia), dan *inefficient oral feeding* (durasi makan **> 30 menit** atau asupan tak adekuat). Evaluasi fase faringeal memerlukan pemeriksaan instrumental (**MBSS/VFSS** atau **FEES**).
      4. **Domain Psikososial (*Psychosocial dysfunction*):** Interaksi faktor perkembangan, kesehatan mental/perilaku anak atau pengasuh, sosial, dan lingkungan (distraksi TV/gawai, jadwal tak teratur, *grazing*) → manifestasi: aversi makan terpelajar, stres anak/pengasuh, perilaku disruptif, *food overselectivity*, *grazing*, dan strategi pengasuh maladaptif (termasuk suap paksa).
    - **Evaluasi 4 Domain & Tim (hal. 128):** Meski tidak semua anak terganggu di keempat domain, **evaluasi awal seluruh 4 domain sangat dianjurkan** karena satu gejala yang sama (mis. menolak makan) dapat berasal dari domain berbeda; tata laksana optimal memerlukan **pendekatan tim multidisiplin** (*Supplementary Table 5*).
  - **Pergeline et al. (2025, `PMC11941252`):** Menegaskan bukti tim multidisiplin untuk PFD berat (merujuk meta-analisis Sharp et al. 2017: psikoterapi/perilaku, medis, nutrisi, terapi wicara & terapi okupasi dengan keterlibatan aktif keluarga) dan untuk praktik harian: dokter (dokter anak layanan primer, gastroenterolog anak, THT, pulmonolog anak, neurolog anak, psikiater anak), dietisien/ahli gizi, terapis wicara/psikomotoris, serta pendampingan keluarga agar terhindar dari stigma menyalahkan orang tua semata.
  - **Kerzner et al. (2015, `PMID 25560449`):** Menempatkan dokter anak layanan primer sebagai gerbang triase sistematis — membedakan masalah ringan/mispersepsi (cukup edukasi *feeding rules*) dari gangguan berat yang memerlukan rujukan spesialis.
  - **Pemetaan Transparan 4 Domain PFD Internasional → Gelar Klinis Indonesia:**

| Domain PFD (Goday et al., 2019) | Peran Internasional (Goday 2019 & Pergeline 2025) | Pemetaan Klinis di Indonesia *(Adaptasi Sistem Layanan Lokal)* | Lingkup Evaluasi & Tata Laksana Utama |
|---|---|---|---|
| **1. Medis** | *Primary care pediatrician, pediatric gastroenterologist, ENT, pulmonologist, neurologist* | **Dokter Spesialis Anak (Sp.A)** — koordinator utama; rujuk **Sp.A Subspesialis NPM / Gastrohepatologi / Respirologi / Tumbuh Kembang** atau **Sp.THT-BKL** bila terindikasi | Diagnosis PFD, skrining penyebab organik (ADB, ISK, alergi makanan, penyakit GI/esofagitis, laringomalasia/saluran napas, penyakit jantung/neurologis), evaluasi kurva tumbuh & rencana kejar tumbuh (*catch-up growth*) |
| **2. Nutrisi** | *Registered dietitian / clinical nutritionist* | **Dietisien / Ahli Gizi** (berkolaborasi erat dengan **Sp.A / Sp.A Subspesialis NPM**) | Audit asupan harian (24-jam *food recall*), penghitungan target kalori–protein–mikronutrien, modifikasi densitas kalori (*food fortification*), pemantauan suplementasi oral/enteral |
| **3. Keterampilan Makan (Oromotor & Sensori)** | *Speech-language pathologist (SLP), occupational therapist (OT)* | **Dokter Spesialis Kedokteran Fisik & Rehabilitasi (Sp.KFR)** bersama **Terapis Wicara (TW)** & **Terapis Okupasi (OT)** *(kolaborasi Sp.THT-BKL/Radiologi bila perlu FEES/VFSS)* | Evaluasi fungsi mengunyah–menelan (fase oral/faringeal), profil sensori oral (hipo/hipersensitivitas), postur/alat makan, dan program terapi makan (*feeding therapy*) |
| **4. Psikososial** | *Pediatric psychologist, behavioral specialist, child psychiatrist* | **Psikolog Anak** / **Psikiater Anak (Sp.KJ Subspesialis Anak & Remaja)** | Pendampingan trauma makan berat (*posttraumatic feeding*), kecemasan makan anak & stres pengasuh, perbaikan relasi *dyad* pengasuh–anak, strategi perilaku terstruktur tanpa paksaan |
| **+ Kolaborasi Medis–Dental *(Integrasi AAPD 2026)*** | *Pediatric dentist* *(kolaborasi lintas profesi AAPD 2026; bukan kolom terpisah di teks utama Goday 2019)* | **Dokter Gigi Spesialis Kedokteran Gigi Anak (Sp.KGA)** | Skrining & tata laksana karies dini (ECC) penyebab nyeri mengunyah, evaluasi lesi mukosa/frenulum/erupsi, pemantauan struktur rahang & oklusi |

- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"PFD is defined as impaired oral intake that is not age-appropriate, and is associated with medical, nutritional, feeding skill, and/or psychosocial dysfunction."* (Goday et al., 2019, `PMC6314510` — 22 kata)
  - *"Although not all children have impairment in all 4 domains, initial evaluation of each domain is strongly recommended..."* (Goday et al., 2019, `PMC6314510` — 18 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. **Sampaikan jujur bahwa pemetaan Sp.A / Sp.KFR + TW-OT / Sp.KGA / Ahli Gizi / Psikolog Anak adalah adaptasi operasional di Indonesia** dari kerangka konsensus internasional **Goday et al. (2019)** + rekomendasi kolaborasi medis–dental **AAPD (2026)**.
  2. **Hindari menyalahkan orang tua:** Tegaskan pesan penting dari Goday (2019) & Pergeline (2025) bahwa penilaian 4 domain justru **menghilangkan stigma menyalahkan pola asuh orang tua**, karena domain psikososial memang paling tampak di permukaan, tetapi jarang berdiri sendiri tanpa faktor medis, nutrisi, atau keterampilan makan!
  3. **Kalibrasi daftar penyakit organik di Sp.A:** Boleh mencantumkan ADB, ISK, alergi makanan, gangguan saluran cerna (termasuk refluks/esofagitis bila ada gejala nyeri), dan kelainan jalan napas (seperti laringomalasia) sebagai contoh skrining medis komprehensif dokter anak, tetapi **jangan mengklaim GERD sebagai penyebab utama yang terbukti kuat di Goday (2019)** karena Goday (2019) secara eksplisit mencatat buktinya masih terbatas.
  4. **Sertakan tips praktis persiapan konsultasi:** Ajak orang tua membawa **Buku KIA/KMS (rekaman BB/PB/LK berkala)**, **catatan makan 3 hari (*food diary*)**, dan **video singkat 1–2 menit saat anak makan di rumah** (sangat membantu dokter & tim PFD mengamati posisi, keterampilan mengunyah, tanda tersedak/nyeri, dan interaksi makan secara objektif).

---

## Blok Bibliografi JSON (Siap Merge ke `research/bibliography.json`)

> Seluruh nilai `evidence_type` mematuhi tipe `CourseSource` pada `lib/curriculum.ts`: `"pedoman" | "systematic_review" | "rct" | "kohort" | "observasional" | "edukasi_klinis"`. Catatan: `aylicia-2022-gagaltumbuh` sudah terdaftar pada `research/bibliography.json` (Modul 1) dan disertakan kembali di sini dengan `id` identik agar pemetaan Modul 5 utuh.

```json
{
  "module": 5,
  "updated_at": "2026-12-09",
  "note": "16 verified primary and supporting sources for Modul 5 (Lessons 5.1-5.3). All evidence_type values strictly match lib/curriculum.ts.",
  "sources": [
    {
      "id": "kemenkes-2020-pmk2-antropometri",
      "title": "Peraturan Menteri Kesehatan Republik Indonesia Nomor 2 Tahun 2020 tentang Standar Antropometri Anak",
      "publisher": "Kementerian Kesehatan Republik Indonesia (JDIH BPK)",
      "year": 2020,
      "url": "https://peraturan.bpk.go.id/Details/152505/permenkes-no-2-tahun-2020",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "who-2009-growth-velocity",
      "title": "WHO Child Growth Standards: Growth Velocity Based on Weight, Length and Head Circumference: Methods and Development",
      "publisher": "World Health Organization (WHO) — ISBN 978-92-4-154763-5",
      "year": 2009,
      "url": "https://www.who.int/publications/i/item/9789241547635",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "who-2009-weight-velocity-tables",
      "title": "WHO Child Growth Standards: Weight Velocity Standards (0–24 Months)",
      "publisher": "World Health Organization (WHO)",
      "year": 2009,
      "url": "https://www.who.int/tools/child-growth-standards/standards/weight-velocity",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "nice-2017-ng75-faltering-growth",
      "title": "Faltering growth: recognition and management of faltering growth in children (NICE Guideline NG75)",
      "publisher": "National Institute for Health and Care Excellence (NICE)",
      "year": 2017,
      "url": "https://www.nice.org.uk/guidance/ng75/chapter/Recommendations",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "fkuns-kolegium-modul-gagal-tumbuh",
      "title": "Modul 6: Gagal Tumbuh (Failure to Thrive = Weight Faltering) Pada Anak",
      "publisher": "Kolegium Ilmu Kesehatan Anak Indonesia (arsip Bagian IKA FK UNS; referensi s.d. 2006, scan 2018)",
      "year": "n.d. (~2006–2008)",
      "url": "https://www.pediatricfkuns.ac.id/data/ebook/6_Modul%20Gagal%20Tumbuh%20%28Failure%20To%20Thrive%20%3D%20Weight%20Faltering%29%20Pada%20Anak.pdf",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "edukasi_klinis"
    },
    {
      "id": "aylicia-2022-gagaltumbuh",
      "title": "Pengetahuan, Sikap, dan Perilaku Bidan Terkait Deteksi Dini dan Tata laksana Gagal Tumbuh pada Bayi Air Susu Ibu Eksklusif",
      "publisher": "Sari Pediatri (Aylicia, Ellen Wijaya; 24(2):75-82)",
      "year": 2022,
      "url": "https://saripediatri.org/index.php/sari-pediatri/article/download/2123/pdf",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "rct"
    },
    {
      "id": "kerzner-2015-feeding-difficulties",
      "title": "A Practical Approach to Classifying and Managing Feeding Difficulties",
      "publisher": "Pediatrics (Kerzner B, Milano K, MacLean WC Jr, Berall G, Stuart S, Chatoor I; 135(2):344-353; PMID 25560449)",
      "year": 2015,
      "url": "https://pubmed.ncbi.nlm.nih.gov/25560449/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "edukasi_klinis"
    },
    {
      "id": "pergeline-2025-pfd-review",
      "title": "Diagnosis and Treatment of Pediatric Feeding Disorders: A Narrative Literature Review",
      "publisher": "Children (Basel) / PMC11941252 (Pergeline H, Gonnet L, Fernandez A, Solla F, Poinso F, Guivarch J; 12(3):333)",
      "year": 2025,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11941252/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "edukasi_klinis"
    },
    {
      "id": "lee-2024-smj-feeding-problems",
      "title": "An approach to feeding problems in infants and toddlers",
      "publisher": "Singapore Medical Journal / PMC11698276 (Lee SYG, Viegelmann GC, Dorji J, Lim HY; 65(12):686-691)",
      "year": 2024,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11698276/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "edukasi_klinis"
    },
    {
      "id": "jung-2016-multidisciplinary-feeding",
      "title": "Overall Profile of a Pediatric Multidisciplinary Feeding Clinic",
      "publisher": "Annals of Rehabilitation Medicine / PMC5012981 (Jung JS, Chang HJ, Kwon JY; 40(4):692-701)",
      "year": 2016,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5012981/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "observasional"
    },
    {
      "id": "yang-2017-feeding-difficulties",
      "title": "How to approach feeding difficulties in young children",
      "publisher": "Korean Journal of Pediatrics / PMC5752637 (Yang HR; 60(12):379-384)",
      "year": 2017,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5752637/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "edukasi_klinis"
    },
    {
      "id": "aapd-2026-ecc-policy",
      "title": "Policy on Early Childhood Caries (ECC): Consequences and Preventive Strategies (Latest Revision 2025)",
      "publisher": "American Academy of Pediatric Dentistry (AAPD) — The Reference Manual of Pediatric Dentistry 2026:101-105",
      "year": 2026,
      "url": "https://www.aapd.org/research/oral-health-policies--recommendations/early-childhood-caries-classifications-consequences-and-preventive-strategies/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "aapd-2026-dental-home-policy",
      "title": "Policy on the Dental Home (Latest Revision 2023)",
      "publisher": "American Academy of Pediatric Dentistry (AAPD) — The Reference Manual of Pediatric Dentistry 2026:43-45",
      "year": 2026,
      "url": "https://www.aapd.org/research/oral-health-policies--recommendations/dental-home-2/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "aapd-2026-periodicity",
      "title": "Periodicity of Examination, Preventive Dental Services, Anticipatory Guidance/Counseling, and Oral Treatment for Infants, Children, and Adolescents (Latest Revision 2022)",
      "publisher": "American Academy of Pediatric Dentistry (AAPD) — The Reference Manual of Pediatric Dentistry 2026:336-348",
      "year": 2026,
      "url": "https://www.aapd.org/research/oral-health-policies--recommendations/periodicity-of-examination-preventive-dental-services-anticipatory-guidance-counseling-and-oral-treatment-for-infants-children-and-adolescents/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "aapd-2026-perinatal-infant",
      "title": "Perinatal and Infant Oral Health Care (Latest Revision 2025)",
      "publisher": "American Academy of Pediatric Dentistry (AAPD) — The Reference Manual of Pediatric Dentistry 2026:361-365",
      "year": 2026,
      "url": "https://www.aapd.org/research/oral-health-policies--recommendations/perinatal-and-infant-oral-health-care/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    },
    {
      "id": "goday-2019-pfd-consensus",
      "title": "Pediatric Feeding Disorder: Consensus Definition and Conceptual Framework",
      "publisher": "Journal of Pediatric Gastroenterology and Nutrition / PMC6314510 (Goday PS et al.; 68(1):124-129)",
      "year": 2019,
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/",
      "accessed": "2026-12-09",
      "verified": true,
      "evidence_type": "pedoman"
    }
  ]
}
```
