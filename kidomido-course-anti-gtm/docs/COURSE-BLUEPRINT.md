# Course Blueprint — KidoMido Course Anti-GTM

- **Versi:** 3.0 (Kurikulum Ringkas 21 Unit: 11 Video Inti + 10 Panduan Interaktif · Modul 1 `1.1–1.3` · Modul 2 Ringkas 4 Unit)
- **Source of Truth Kurikulum:** `/Users/temamumtaza/Downloads/Peta Kurikulum Lengkap_ Kursus Anti-GTM.md`
- **Referensi Gaya Visual & Motion:** `/Users/temamumtaza/.hyperframes-studio/KidoMido Intro/`
- **Total Unit Belajar:** **21 unit** (**11 Video Inti + 10 Panduan Interaktif**: Lesson 0 Trailer + 19 Lesson Inti di 5 Modul + 1 Penutup)
- **Strategi Eksekusi:** **Pilot-First** — Modul 1 diselesaikan secara utuh terlebih dahulu (riset terverifikasi → bacaan MDX + cross-review → video HyperFrames + render + `.vtt` → integrasi halaman web) untuk memvalidasi standar kualitas penuh sebelum produksi paralel Modul 2–5.

---

## 1. Arsitektur UX Platform

> **Catatan Transparansi Referensi UX (`ailene.id`):** Browser subagent mencoba membuka `https://www.ailene.id/dashboard` dan `https://www.ailene.id/kelas/ai-fundamentals/halo-kenalin-aku-ai/kenalan-dengan-ai`, namun runtime webview browser mengembalikan error sistem `ISOLATED_WORLD_UNAVAILABLE` sehingga halaman tidak dapat diinspeksi secara visual. Sesuai arahan Bagian 1 #3, platform dirancang mengikuti pola UX eksplisit yang ditetapkan di brief dengan identitas penuh **KidoMido**:

1. **Landing / Sales Page (`/`)**: Hero KidoMido (Navy + Warm Cream + Teal/Coral accents, tanpa maskot), manfaat belajar, silabus 5 modul interaktif, tombol **Preview Gratis** (Lesson 0 & Lesson 1.1), daftar pedoman resmi yang dirujuk (WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, CDC), FAQ, dan CTA mulai belajar.
2. **Dashboard Kelas (`/dashboard`)**: Ringkasan progres keseluruhan (persentase & jumlah lesson selesai), tombol **Lanjutkan Belajar** ke lesson terakhir dibuka, progres per modul (0–5 + Penutup), tautan cepat ke **Alat Praktik** dan **Daftar Pustaka**.
3. **Halaman Lesson (`/kelas/anti-gtm/[modul]/[lesson]`)**:
   - **Atas — Video Player KidoMido (16:9):** Memutar versi **HTML generatif HyperFrames** secara default dengan fallback otomatis ke **MP4**, dilengkapi kontrol play/pause, seek bar, kecepatan (`0.75×`, `1×`, `1.25×`, `1.5×`, `2×`), subtitle `.vtt` toggle, mode HTML/MP4, dan layar penuh. Saat pengguna menggulir jauh ke bawah membaca materi, muncul **sticky mini-player** (dapat ditutup/dikembalikan) agar video tetap mudah dikontrol sambil membaca atau mengklik `<Timestamp t="m:ss" />`.
   - **Kiri (Desktop) / Drawer (Mobile) — Navigasi Kurikulum:** Kelas → Modul (collapsible) → Lesson dengan ikon status centang selesai, indikator durasi video + baca, dan badge preview gratis.
   - **Tengah — Bacaan Interaktif MDX (`max-w-[70ch]`):** Ritme baca lega di kanvas Warm Cream `#F8F7F3` dengan kartu putih bersih `#FFFFFF`, tujuan belajar, sitasi inline popover (`<Cite>`), tooltip glosarium (`<Glossary>`), diagram SVG, blok interaktif bervariasi, kotak Crimson "Kapan ke Dokter", kuis tersimpan, daftar pustaka lesson, tombol **"Tandai Selesai"**, serta navigasi **Sebelumnya / Selanjutnya**.
   - **Kanan (Desktop) / Tab Drawer (Mobile) — Daftar Isi Lesson (TOC) & Catatan Pribadi:** TOC aktif sesuai scroll + notepad pribadi per lesson yang tersimpan otomatis di `localStorage`.
4. **Pusat Alat Praktik (`/kelas/anti-gtm/alat`)**: Kumpulan alat mandiri — **Food Journal 7 Hari + mBSFS-C** (ekspor CSV/cetak), **Kalkulator Susu & Energi MPASI**, **Penyusun Jadwal Makan Harian** (cetak), dan **Red Flag Checker**.
5. **Daftar Pustaka Gabungan (`/kelas/anti-gtm/sumber`)**: Pencarian & filter seluruh sumber terverifikasi berdasarkan modul dan jenis bukti (Pedoman, Systematic Review, RCT, Kohort/Observasional).
6. **Sertifikat (`/sertifikat`)**: Terbuka setelah menyelesaikan Post-test (nilai minimal 75%), menampilkan nama orang tua yang dapat diisi, tanggal selesai, dan tampilan siap cetak/simpan PDF.

---

## 2. Tabel Pemetaan Poin Kurikulum → Lesson (100% Coverage Matrix)

Setiap poin dalam *Peta Kurikulum Lengkap: Course Anti-GTM* dipetakan tuntas tanpa ada yang tertinggal:

| Bagian Peta Kurikulum | Poin / Sub-poin Kurikulum | Dipetakan ke Lesson | Status Verifikasi Target (Fase 1) |
| :--- | :--- | :--- | :--- |
| **Pendahuluan** | Trailer KidoMido Intro, cara memakai course, disclaimer medis, pre-test | **Lesson 0 (`0.0`)** | Tidak memuat klaim baru; verifikasi ulang angka `>60%` selaras dengan `1.3` |
| **1.1** | Definisi operasional GTM (IDAI: tutup mulut, palingkan kepala, sembur, emut, lepeh) | **Lesson `1.1`** | Verifikasi artikel IDAI |
| **1.1** | Spektrum normal vs bermasalah (*food neophobia* usia 2–6 tahun — RSA UGM) | **Lesson `1.1`** | Verifikasi artikel RSA UGM + literatur primer *food neophobia* |
| **1.1** | Jebakan #1: Suap paksa / *pressuring feeding* (Lumeng et al., *Appetite*, 244 batita 21–33 bln) | **Lesson `1.2`** | Verifikasi PMC5817026 (n, rentang usia, temuan utama) |
| **1.1** | Jebakan #2: Makan sambil keliling, bermain, atau menonton gawai (IDAI) | **Lesson `1.2`** | Verifikasi larangan eksplisit IDAI |
| **1.1** | Jebakan #3: Kompensasi kalori dengan susu berlebih (batas IDAI 500–600 ml, AAP/RWJF-HER 16–24 oz, WHO 200–500 ml) | **Lesson `1.2`** (dan diperdalam di **`2.3`**) | **PRIORITAS VERIFIKASI 4.3:** cocokkan persis konteks usia IDAI vs AAP vs WHO |
| **1.2** | Prevalensi masalah makan balita Indonesia (60,3%), GTM Jabar (41,9%), Sumedang (n=83, 62,7%) — Dewi et al. (2025) | **Lesson `1.3`** | **PRIORITAS VERIFIKASI 4.3:** telusuri sumber primer di balik 60,3% dan 41,9%, bukan hanya kutipan sekunder |
| **1.2** | Periode puncak risiko *growth faltering* & defisiensi mikronutrien usia 6–23 bulan (WHO 2023 / NBK596427) | **Lesson `1.3`** | Verifikasi NBK596427 / WHO 2023 |
| **1.2** | Konsekuensi klinis & kognitif (*weight faltering* → penurunan IQ ~4,2 poin — Sari Pediatri, RSA UGM) | **Lesson `1.3`** | Verifikasi Sari Pediatri 2123 + meta-analisis primer IQ 4,2 poin (Corbett & Drewett) |
| **1.3** | Korelasi kuat *screen time* & GTM (`r = 0,751`) + mekanisme *mindless eating* / makan pasif | **Lesson `2.2`** | Terverifikasi (`modul-01-evidence.md` → dipindah ke Modul 2) |
| **1.4** | Bukti penerapan *feeding rules* di Indonesia & meta-analisis WHO 26 RCT | **Lesson `4.1`** | Terverifikasi (terintegrasi ke Modul 4) |
| **2.2 + 2.5** | Rasa/suhu/bosan, mengemut (*pocketing*) vs lepeh, jendela *lumpy solids* ≤9 bln (ALSPAC), kesehatan gigi-mulut & tumbuh gigi aman (larangan benzokain/lidokain AAP 2025 & FDA 2024) | **Lesson `2.1`** | Terverifikasi — disederhanakan ramah orang tua (rincian studi di Accordion opsional) |
| **2.2 + 1.3** | Suasana meja makan, *screen time* & makan pasif + rencana sapih layar 7 hari, emosi dua arah, kemandirian, *small eater*, konsistensi pengasuh, & Matriks 11 Pemicu | **Lesson `2.2`** | Terverifikasi (`<ProblemSolutionMatrix>` + `<Checklist>` sapih layar) |
| **2.3 + 2.1 (Susu) + 2.4** | *Grazing*, *overfeeding* susu (batas IDAI/ESPGHAN/AAP + larangan susu sapi utuh `<12 bln`), *self-regulation* bisa dilatih ulang (*Recipe 4 Success*), & beda pilih-pilih wajar vs perlu bantuan ahli (PFD ≥2 mgg + `<SelfAssessment>` non-diagnostik) | **Lesson `2.3`** | Terverifikasi — ringan tanpa kuliah klinis berat |
| **2.1 (6 Kondisi Kesehatan)** | Peta skrining ringkas anti-panik: ADB (SKI 2023 `23,8%`, ghrelin anak, `0` PMC7272047 dewasa), APSS lambat `48–72 jam` (ESPGHAN 2024), Konstipasi fungsional + `<StoolScale>` mBSFS-C, Gumoh normal vs GERD, ISK samar & Fimosis (jangan tarik paksa, IAUI 2022), & Laringomalasia (proporsional Irace 2019) | **Lesson `2.4`** | Terverifikasi — Panduan Interaktif (tanpa video) + disclaimer & `doctor` callout wajib |
| **3.1** | 4 Pilar MPASI WHO (2023) & IDAI (*Timely, Adequate, Safe, Properly Fed*) + kesiapan oromotor 6 bulan | **Lesson `3.1`** | Verifikasi WHO 2023 & IDAI MPASI |
| **3.2** | Tahapan tekstur, frekuensi, target energi (200/300/550 kkal), volume (2–3 sdm→125→200→250 ml), rasio 70:30 usia 12–23 bln (IDAI 2020) | **Lesson `3.2`** | Verifikasi artikel IDAI 2020 & selaraskan dengan WHO 2023 |
| **3.3** | Proporsi makronutrien IDAI (Karbo 35–60%, Protein 10–15%, Lemak 30–45%) | **Lesson `3.3`** | Verifikasi artikel IDAI 2020 |
| **3.3** | Risiko *double protein* ekstrem memangkas karbo/lemak & kohort protein berlebih usia 7 thn (Günther PubMed 17556702, Tang PMC6121580) | **Lesson `3.3`** | Verifikasi PubMed 17556702 & PMC6121580 |
| **3.4** | Pengenalan alergen dini: LEAP (>80% turun), LEAP-On (74%), EAT, AAP (2019), APAPARI (2017) — PMC9268235 | **Lesson `3.4`** | Verifikasi PMC9268235 + angka asli LEAP/LEAP-On & usia mulai aman |
| **4.1** | 3 Pilar Feeding Rules IDAI (Jadwal, Lingkungan, Prosedur; maks 30 mnt — Goday PMC6314510) & ergonomi *high chair* / *footrest* (Redstone & West PubMed 15185730, PMC8585681) | **Lesson `4.1`** | Verifikasi IDAI, PubMed 15185730, PMC8585681 |
| **4.2** | Ellyn Satter *Division of Responsibility* (sDOR) + Protokol 7 Langkah Meja Makan + *responsive feeding* (PMC8178105) | **Lesson `4.2`** | Verifikasi Ellyn Satter Institute, IDAI, PMC8178105 |
| **4.3** | Food Journaling (asupan, susu/camilan, gejala alergi 48–72 jam, skala BAB **mBSFS-C** Lane et al. PMC3741451, perilaku & respons pengasuh Kerzner) | **Lesson `4.3`** | Verifikasi PMC3741451 (5 tipe mBSFS-C, bukan 7 tipe dewasa!) |
| **4.4** | *Food Chaining* (Fishbein & Fraker PubMed 16556929: 5 → 20,5 jenis dalam 3 bln) & *Repeated Exposure* (USDA/NESR Spill et al. 2019 PubMed 30982874 / NBK582170: 8–10 hari) | **Lesson `4.4`** | **PRIORITAS VERIFIKASI 4.3:** cek angka persis `5 → 20,5` dan detail sampel di PubMed 16556929 serta Spill et al. 2019 |
| **4.5** | Stimulasi oromotor bertahap (*finger food*, PMC8585681) & pencegahan ECC (sikat gigi sejak gigi pertama, pasta fluoride, stop botol malam >12 bln, tanpa gula tambahan <2 thn — AAPD) | **Lesson `4.5`** | Verifikasi AAPD ECC Policy & PMC8585681 |
| **5.1** | *Weight/Growth faltering* (*weight increment* <P5 WHO, kurva datar/turun potong 2 persentil — Sari Pediatri 2123, Modul FK UNS) | **Lesson `5.1`** | Verifikasi Sari Pediatri & Modul FK UNS |
| **5.1** | 8 Red Flags klinis Kerzner / PFD + tanda organik lain (PubMed 25560449, PMC11941252) | **Lesson `5.1`** | **PRIORITAS VERIFIKASI 4.3:** cocokkan persis jumlah & istilah *red flags* pada paper asli Kerzner 2015 vs review 2025 |
| **5.2** | Evaluasi gigi & rongga mulut (*Dental Home*: 6 bln pascaerupsi gigi pertama, maks usia 12 bulan — AAPD) | **Lesson `5.2`** | Verifikasi AAPD Policy |
| **5.3** | Jalur kolaborasi multidisiplin 4 domain PFD: Sp.A (Nutrisi/Gastro), Sp.KFR + TW/OT, Sp.KGA, Ahli Gizi & Psikolog Anak (Goday PMC6314510, Kerzner PubMed 25560449) | **Lesson `5.3`** | Verifikasi Goday 2019 & Kerzner 2015 |
| **Penutup** | Rencana Aksi 14 Hari terintegrasi + Post-test komprehensif + Sertifikat KidoMido | **Penutup (`6.0`)** | Konsisten dengan seluruh modul 1–5 |

---

## 3. Peta Lengkap 21 Unit Belajar (11 Video Inti + 10 Panduan Interaktif)

### Modul 0 — Orientasi & Pengenalan

| ID | Slug & File | Video / Baca | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Medis / Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0.0** | `modul-00/00-00-trailer-cara-belajar.mdx` | `videos/l-0-0/` (2:30–3:00, **diproduksi orisinal** mengikuti gaya `KidoMido Intro` — bukan pakai file contoh mentah) · Baca 5 mnt | 1) Memahami alur 5 modul course Anti-GTM; 2) Mengetahui batas edukasi vs konsultasi medis; 3) Memetakan kondisi awal makan si kecil via pre-test. | 1) Diagram Peta Perjalanan 5 Modul Anti-GTM (SVG); 2) Infografik Cara Belajar Efektif di KidoMido (Video → Baca → Praktik → Jurnal). | `<Callout type="disclaimer">`, `<Quiz id="pretest-gtm">` (Pre-test 5 soal tanpa menghakimi), `<Checklist persist id="l0-setup">` (Persiapan belajar). | Disclaimer wajib · Pre-test 5 soal |

---

### Modul 1 — Memahami GTM & Realitas di Rumah (3 Unit)

| ID | Slug & File | Format / Durasi | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1.1** | `modul-01/01-01-apa-itu-gtm.mdx` *(Free Preview)* | **Video** `l-1-1` (3:30) · Baca 7 mnt | 1) Menjelaskan definisi operasional GTM menurut IDAI; 2) Membedakan fase *food neophobia* normal vs penolakan makan bermasalah; 3) Mengenali 5 bentuk perilaku GTM di meja makan. | 1) Diagram Spektrum Perilaku Makan (SVG); 2) Tabel Perbandingan *Food Neophobia* vs GTM. | `<FlipCard>`, `<CaseStudy>`, `<Glossary>`, `<Quiz>` (4 soal). | 4 soal |
| **1.2** | `modul-01/01-02-tiga-jebakan-pengasuhan.mdx` | **Video** `l-1-2` (4:15) · Baca 8 mnt | 1) Mengidentifikasi 3 jebakan pengasuhan tersering (suap paksa, makan sambil distraksi, kompensasi susu berlebih); 2) Menjelaskan dampaknya; 3) Memilih respons pengganti yang tenang. | 1) Diagram Lingkaran Setan Suap Paksa (SVG); 2) Grafik Batas Susu Harian. | `<Calculator mode="milk-limit">`, `<CaseStudy>`, `<FlipCard>`, `<Checklist persist>`, `<Quiz>` (4 soal). | 4 soal |
| **1.3** | `modul-01/01-03-data-epidemiologi-gtm.mdx` | **Panduan Interaktif** · Baca 8 mnt | 1) Membaca data prevalensi masalah makan secara kritis; 2) Memahami jendela kritis 6–23 bulan; 3) Memahami dampak *weight faltering* kronis tanpa panik. | 1) Infografik Prevalensi (SVG); 2) Timeline Jendela Kritis 6–23 Bulan (SVG). | `<Tabs>`, `<Accordion>`, `<FlipCard>`, `<Quiz>` (4 soal). | 4 soal |

---

### Modul 2 — Membedah Akar Masalah (4 Unit Ringkas · Rasio 75:25)

> **Prinsip Editorial Modul 2:** Dalam namun singkat, bahasa hangat & tidak terlalu saintifik (rincian studi/statistik ditaruh di `<Cite>` popover dan `<Accordion>` opsional), tetap memuat `<Callout type="disclaimer">` + `<Callout type="doctor">` di seluruh 4 unit.

| ID | Slug & File | Format / Durasi | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **2.1** | `modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx` | **Video** `l-2-1` (4:15) · Baca 7 mnt | 1) Mengurai bosan rasa/suhu, mengemut (*pocketing*) vs lepeh; 2) Memahami pentingnya naik tekstur tepat waktu (`6–9 bln`) bagi otot mengunyah & gigi; 3) Menangani tumbuh gigi dengan aman (tanpa gel benzokain/lidokain). | 1) Bagan Cepat Diemut vs Dilepeh (SVG); 2) Peta Tekstur & Tumbuh Gigi (SVG). | `<FlipCard>`, `<CaseStudy>`, `<Accordion>` (dasar ilmiah), `<Quiz>` (4 soal). | 4 soal |
| **2.2** | `modul-02/02-02-suasana-screen-time-pengasuh.mdx` | **Video** `l-2-2` (4:30) · Baca 8 mnt | 1) Memahami mekanisme makan pasif akibat layar & langkah sapih layar 7 hari; 2) Mengurai emosi meja makan, jam ngantuk, *small eater*, & konsistensi pengasuh; 3) Memanfaatkan Matriks 11 Pemicu Harian. | 1) Diagram Mekanisme Makan Pasif (SVG); 2) Peta Suasana & Pengasuh (SVG). | `<ProblemSolutionMatrix>`, `<Checklist persist>` (Sapih Layar 7 Hari), `<CaseStudy>`, `<Accordion>`, `<Quiz>` (4 soal). | 4 soal |
| **2.3** | `modul-02/02-03-sinyal-lapar-susu-perilaku.mdx` | **Video** `l-2-3` (4:30) · Baca 8 mnt | 1) Memahami efek ngemil sela (*grazing*) & *overfeeding* susu pada rasa lapar; 2) Menghitung batas susu & jarak makan; 3) Membedakan pilih-pilih wajar vs pola yang perlu bantuan ahli secara reflektif non-diagnostik. | 1) Grafik Gelombang Lapar–Kenyang (SVG); 2) Tabel Ringkas Pilih-Pilih Wajar vs Perlu Bantuan Ahli. | `<Calculator mode="milk-limit">`, `<Calculator mode="meal-spacing">`, `<SelfAssessment>`, `<Accordion>`, `<Quiz>` (4 soal). | 4 soal |
| **2.4** | `modul-02/02-04-kondisi-kesehatan-pemicu-gtm.mdx` | **Panduan Interaktif** · Baca 9 mnt | 1) Mengenali ciri di rumah 6 kondisi medis tersering (ADB, APSS, Sembelit, Refluks/GERD, ISK/Fimosis, Laringomalasia); 2) Mencatat konsistensi BAB dengan mBSFS-C; 3) Menentukan batas pantau di rumah vs ke Sp.A / IGD. | 1) Peta 6 Kondisi Kesehatan Pemicu GTM (SVG); 2) Peta Keputusan Tenang: Rumah vs Sp.A vs IGD (SVG). | `<StoolScale selectable>`, `<Tabs>`, `<Accordion>` (rincian studi & pedoman), `<Callout type="doctor">`, `<Quiz>` (5 soal). | 5 soal |

---

### Modul 3 — Fondasi MPASI & Pencegahan Sejak Dini

| ID | Slug & File | Video / Baca | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Medis / Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **3.1** | `modul-03/03-01-empat-pilar-mpasi.mdx` | `videos/l-3-1/` (3:45) · Baca 8 mnt | 1) Menjelaskan 4 pilar MPASI WHO & IDAI (*Timely, Adequate, Safe, Properly Fed*); 2) Mengevaluasi tanda kesiapan oromotor memulai MPASI usia 6 bulan; 3) Menerapkan praktik keamanan pangan MPASI di rumah. | 1) Diagram 4 Pilar Fondasi MPASI WHO & IDAI (SVG); 2) Ilustrasi Kesenjangan Energi & Zat Besi ASI Setelah 6 Bulan (SVG). | `<Checklist persist id="kesiapan-mpasi">` (Ceklis Kesiapan Oromotor MPASI 6 Bulan), `<Tabs>` (Detail 4 Pilar), `<FlipCard>`, `<Quiz>` (4 soal). | Pengingat konsultasi bila bayi prematur/indikasi medis · Kuis 4 soal |
| **3.2** | `modul-03/03-02-tangga-tekstur-porsi.mdx` | `videos/l-3-2/` (4:15) · Baca 9 mnt | 1) Menentukan tekstur, frekuensi, volume, dan target energi MPASI sesuai 3 rentang usia (6–8, 9–11, 12–23 bulan); 2) Menerapkan rasio 70% MPASI : 30% ASI/susu di usia 12–23 bulan; 3) Merencanakan naik tekstur tepat waktu. | 1) Tangga Tekstur Visual 3 Tahap Usia (SVG); 2) Grafik Proporsi Energi MPASI vs ASI/Susu Usia 6–23 Bulan (SVG). | `<TextureLadder>` (**komponen interaktif tangga tekstur**), `<Calculator mode="mpasi-energy">` (Target energi & porsi sesuai usia), `<Tabs>`, `<Quiz>` (4 soal). | Tanda siap/belum naik tekstur · Kuis 4 soal |
| **3.3** | `modul-03/03-03-kepadatan-energi-komposisi.mdx` | `videos/l-3-3/` (4:00) · Baca 8 mnt | 1) Menyusun menu seimbang mengikuti proporsi makronutrien IDAI (Karbo 35–60%, Protein 10–15%, Lemak 30–45%); 2) Menjelaskan pentingnya lemak tambahan & protein hewani kaya zat besi heme; 3) Menghindari risiko *double protein* ekstrem yang memangkas karbo/lemak. | 1) Diagram Piring Makronutrien IDAI (Donut Chart SVG); 2) Infografik Perbandingan Kepadatan Energi: Bubur Encer vs Menu Seimbang Padat Energi vs *Double Protein* Ekstrem. | `<FlipCard>` (Mitos "Makin banyak protein tanpa karbo makin cepat gemuk"), `<CaseStudy>` (Merancang menu padat energi untuk *small eater*), `<Accordion>`, `<Quiz>` (4 soal). | Catatan gizi klinis bila BB seret · Kuis 4 soal |
| **3.4** | `modul-03/03-04-pengenalan-alergen-dini.mdx` | `videos/l-3-4/` (4:30) · Baca 9 mnt | 1) Memahami perubahan paradigma: tidak menunda pengenalan alergen melewati usia 1 tahun; 2) Menjelaskan temuan studi LEAP, LEAP-On, EAT & panduan AAP/APAPARI; 3) Mengenalkan alergen umum secara aman & bertahap di rumah. | 1) Grafik Perbandingan Risiko Alergi Kacang pada Studi LEAP & LEAP-On (SVG); 2) Bagan Cara Aman Mengenalkan 6 Kelompok Alergen Utama sejak ~6 Bulan (SVG). | `<Checklist persist id="log-alergen">` (Ceklis Pengenalan Alergen Aman), `<Tabs>` (Bayi Risiko Rendah vs Risiko Tinggi Eksim Berat/Alergi Telur), `<Callout type="doctor">` (Tanda reaksi alergi segera/anafilaksis!), `<Quiz>` (4 soal). | **Kotak Crimson reaksi alergi berat** · Kuis 4 soal |

---

### Modul 4 — Tatalaksana Praktis di Rumah

| ID | Slug & File | Video / Baca | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Medis / Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **4.1** | `modul-04/04-01-tiga-pilar-feeding-rules.mdx` | `videos/l-4-1/` (4:30) · Baca 9 mnt | 1) Menerapkan 3 Pilar *Feeding Rules* IDAI (Jadwal, Lingkungan, Prosedur) termasuk batas 30 menit & *solid first, fluid last*; 2) Mengatur ergonomi duduk *high chair* (aturan 90-90-90 & *footrest*); 3) Menyusun jadwal harian makan–susu–tidur. | 1) Diagram Ergonomi Duduk 90-90-90 dengan *Footrest* (SVG); 2) Infografik 3 Pilar *Feeding Rules* & Timer 30 Menit. | `<ScheduleBuilder>` (**penyusun jadwal harian interaktif & cetak**), `<Checklist persist id="meja-makan">` (Audit Ergonomi & Meja Makan), `<Quiz>` (4 soal). | Batas >30 mnt sebagai tanda evaluasi · Kuis 4 soal |
| **4.2** | `modul-04/04-02-sdor-protokol-7-langkah.mdx` | `videos/l-4-2/` (5:00) · Baca 10 mnt | 1) Memisahkan tanggung jawab orang tua (*what, when, where*) vs anak (*whether, how much*) ala sDOR; 2) Mempraktikkan Protokol 7 Langkah Meja Makan dari cek lapar hingga evaluasi lepeh; 3) Menjaga emosi meja makan tetap netral (*chill*). | 1) Diagram Pembagian Peran sDOR: Wilayah Orang Tua vs Wilayah Anak (SVG); 2) Flowchart Protokol 7 Langkah Meja Makan (termasuk cabang 1–2 suap dilepeh vs langsung dilepeh, SVG). | `<CaseStudy>` (Latihan skenario bercabang di meja makan: mingkem menit ke-7, lepeh suapan ke-2), `<FlipCard>`, `<Checklist persist>`, `<Quiz>` (5 soal). | Pengingat bila penolakan konsisten >2 minggu · Kuis 5 soal |
| **4.3** | `modul-04/04-03-food-journaling-mbsfs.mdx` | `videos/l-4-3/` (4:00) · Baca 8 mnt | 1) Mencatat 3 lapis data objektif Food Journal (asupan/susu, reaksi fisik/BAB, perilaku/lingkungan); 2) Menggunakan skala **mBSFS-C** (5 tipe anak) secara tepat; 3) Membaca pola 7 hari sebagai bahan evaluasi mandiri & bekal ke dokter. | 1) Anatomi Contoh Halaman Food Journal Lengkap (SVG); 2) Ilustrasi Visual Skala BAB Anak mBSFS-C Tipe 1–5 (SVG orisinal beratribusi Lane et al.). | `<FoodJournal>` (**jurnal makan digital + ekspor CSV/cetak**), `<StoolScale selectable>`, `<Checklist persist>`, `<Quiz>` (4 soal). | Kapan bawa jurnal ke Sp.A · Kuis 4 soal |
| **4.4** | `modul-04/04-04-food-chaining-paparan-berulang.mdx` | `videos/l-4-4/` (4:30) · Baca 9 mnt | 1) Menerapkan prinsip *repeated exposure* (8–10+ kali paparan tanpa paksaan, tinjauan USDA/NESR); 2) Menyusun jembatan *Food Chaining* dari *accepted food* ke *target food*; 3) Menggabungkan *messy play* di luar jam makan. | 1) Diagram Jembatan 4 Langkah *Food Chaining* (Contoh: Kentang Goreng → Kentang Panggang → Ubi Panggang → Wortel Panggang, SVG); 2) Grafik Kurva Penerimaan Makanan pada Paparan Ke-1 s.d. Ke-10 (SVG). | `<FoodChainBuilder>` (**penyusun rantai makanan interaktif**), `<Accordion>` (Contoh rantai protein, sayur, buah lokal Indonesia), `<FlipCard>`, `<Quiz>` (4 soal). | Catatan rujuk terapi makan jika stres sensori berat · Kuis 4 soal |
| **4.5** | `modul-04/04-05-latihan-oromotor-gigi.mdx` | `videos/l-4-5/` (4:00) · Baca 8 mnt | 1) Melakukan stimulasi oromotor aman di rumah melalui *finger food* & kenaikan tekstur; 2) Menerapkan pencegahan *Early Childhood Caries* (ECC) sesuai AAPD (sikat sejak gigi pertama, takaran pasta fluoride, stop botol malam >12 bln, tanpa gula tambahan <2 thn); 3) Mengenali tanda ketidaknyamanan gigi. | 1) Ilustrasi Takaran Pasta Gigi Berfluoride (<3 thn sebiji beras vs 3–6 thn sebiji jagung/kacang polong, SVG); 2) Panduan Potongan Aman *Finger Food* Anti-Tersedak (SVG). | `<Checklist persist id="rutinitas-gigi">` (Rutinitas Sikat Gigi & Oromotor Harian), `<Tabs>` (Usia 6–8, 9–11, 12–24+ bln), `<Callout type="doctor">`, `<Quiz>` (4 soal). | Kotak Crimson tanda karies/nyeri mulut · Kuis 4 soal |

---

### Modul 5 — Red Flags, Evaluasi Pertumbuhan & Kapan Rujuk

> **Wajib di seluruh Modul 5 (5.1–5.3):** `<Callout type="disclaimer">` + `<Callout type="doctor" title="Kapan Harus ke Dokter?">`.

| ID | Slug & File | Video / Baca | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Medis / Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **5.1** | `modul-05/05-01-red-flags-pertumbuhan-klinis.mdx` | `videos/l-5-1/` (5:00) · Baca 10 mnt | 1) Membaca pola bahaya kurva pertumbuhan WHO/KMS (*weight increment* <P5, garis mendatar, turun memotong 2 garis persentil); 2) Mengenali Red Flags klinis Kerzner/PFD & tanda organik akut; 3) Menentukan secara tenang kapan cukup pantau di rumah vs segera ke dokter. | 1) Grafik Demo 3 Pola Kurva Pertumbuhan BB/U (Tumbuh Baik vs Mendatar vs Turun Memotong 2 Garis, SVG); 2) Infografik Peta Red Flags Klinis & Tanda Organik (SVG Crimson). | `<GrowthCurveDemo>` (**demo kurva interaktif dengan data ilustrasi**), `<RedFlagChecker>` (**ceklist interaktif hasil tenang/segera rujuk**), `<Callout type="doctor">`, `<Quiz>` (5 soal). | **Medis penuh** · Kuis 5 soal |
| **5.2** | `modul-05/05-02-evaluasi-gigi-dental-home.mdx` | `videos/l-5-2/` (3:30) · Baca 7 mnt | 1) Memahami konsep *Dental Home* (kunjungan pertama dalam 6 bln pascaerupsi gigi pertama / maks usia 12 bulan); 2) Mengetahui apa saja yang diperiksa dokter gigi anak saat kunjungan dini; 3) Mempersiapkan anak agar kunjungan dokter gigi bebas trauma. | 1) Timeline *Dental Home* 0–36 Bulan (SVG); 2) Ilustrasi Pemeriksaan Rongga Mulut Dini (Erupsi, Oklusi, Plak/White Spot, Sariawan, SVG). | `<Checklist persist id="persiapan-dental">` (Persiapan Kunjungan Pertama ke Sp.KGA), `<FlipCard>` ("Gigi susu nanti tanggal sendiri, tidak perlu diperiksa"), `<Callout type="doctor">`, `<Quiz>` (3 soal). | **Medis penuh** · Kuis 3 soal |
| **5.3** | `modul-05/05-03-jalur-kolaborasi-multidisiplin.mdx` | `videos/l-5-3/` (4:00) · Baca 8 mnt | 1) Memahami model kolaborasi 4 domain PFD; 2) Memetakan siapa tenaga ahli yang tepat ditemui untuk setiap masalah (Sp.A, Sp.KFR + TW/OT, Sp.KGA, Ahli Gizi, Psikolog Anak); 3) Menyiapkan dokumen bekal konsultasi (Buku KIA + Food Journal 7 hari + video sesi makan). | 1) Diagram Jalur Rujukan Multidisiplin Berbasis Gejala (Flowchart SVG); 2) Checklist Visual "Paket Bekal Konsultasi 15 Menit Efektif". | `<CaseStudy>` (3 profil anak: pilih jalur rujukan yang tepat), `<Checklist persist id="bekal-konsultasi">` (Bekal Konsultasi ke Dokter), `<Callout type="doctor">`, `<Quiz>` (4 soal). | **Medis penuh** · Kuis 4 soal |

---

### Penutup — Rencana Aksi 14 Hari, Post-Test & Sertifikat

| ID | Slug & File | Video / Baca | Tujuan Belajar | Peta Visual (≥2) | Komponen Interaktif (≥2) | Medis / Kuis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **6.0** | `penutup/06-00-rencana-aksi-14-hari-posttest.mdx` | `videos/l-6-0/` (3:00) · Baca 8 mnt | 1) Menyusun Rencana Aksi 14 Hari bertahap di rumah (Hari 1–3 jadwal & bebas layar → Hari 4–7 ergonomi & sDOR → Hari 8–11 Food Journal & evaluasi → Hari 12–14 Food Chaining & keputusan rujuk); 2) Menyelesaikan Post-test komprehensif; 3) Mengunduh worksheet & membuka Sertifikat KidoMido. | 1) Roadmap Visual 14 Hari Anti-GTM (4 Fase, SVG); 2) Kartu Evaluasi Progres Mandiri Hari ke-14 (Pantau Lanjut vs Konsultasi Dokter). | `<Checklist persist id="aksi-14-hari">` (Tracker 14 Hari tersimpan), `<Quiz id="posttest-gtm">` (**Post-test 10 soal** — syarat buka `/sertifikat` skor ≥75%), tautan unduh 4 Worksheet PDF + tombol ke `/sertifikat`. | Pengingat evaluasi dokter di Hari ke-14 · Post-test 10 soal |

---

## 4. Peta Orkestrasi Multi-Agent & Gate Persetujuan

| Fase | Pelaksana | Deliverable Utama | Gate |
| :--- | :--- | :--- | :--- |
| **Fase 0 — Fondasi** | Lead Agent | `COURSE-BLUEPRINT.md`, `STYLE-GUIDE.md`, `GLOSSARY.md`, `ADR-001-stack.md`, `ASSET-LICENSES.md`, scaffold Next.js + 21 komponen MDX + Lesson 0 aktif | **GATE 0 (Saat ini):** Persetujuan Blueprint, arsitektur & rencana pilot sebelum Fase 1. |
| **Fase 1 — Riset & Verifikasi** | Pilot: **Agent Riset M1** dulu (lalu paralel **M2–M5** setelah pilot disetujui) | `research/modul-01-evidence.md` … `modul-05-evidence.md`, `research/bibliography.json`, verifikasi 100% klaim & URL (flag `[[PERLU VERIFIKASI]]` bila ada) | **GATE 1:** Verifikasi klaim M1 (dan kemudian M2–M5) berstatus `verified` atau tercatat di `qa/verification-log.md`. |
| **Fase 2 — Penulisan & Cross-Review** | Pilot: **Agent Penulis M1** + **Agent Reviewer M1** (lalu paralel **M2–M5**) | `content/modul-01/*.mdx` … `modul-05/*.mdx`, `penutup/*.mdx` | Lolos audit akurasi, nada, ≥2 visual, ≥2 interaktif, kuis, & sitasi. |
| **Fase 3 — Produksi Video HyperFrames** | Pilot: **Agent Video M1** (lalu paralel **M2–M5**) | `videos/l-1-1/`…`l-1-5/` (`STORYBOARD.md`, VO Gemini TTS, komposisi GSAP, `npm run check` bersih, snapshot, render MP4, `.vtt`, poster) | **GATE 3 (Storyboard Modul 1):** Kirim storyboard Modul 1 untuk persetujuan gaya sebelum memproduksi semua video. |
| **Fase 4 — Platform, Worksheet PDF & Copy Jual** | **Agent Frontend** (paralel dengan Fase 2–3) | Penyempurnaan UX lesson, sticky mini-player, alat interaktif, 4 worksheet PDF di `public/downloads/`, `docs/SALES-SYLLABUS.md` | Build bersih, mobile-first, fitur cetak/ekspor bekerja. |
| **Fase 5 — Integrasi & QA Akhir** | Lead Agent + **Agent QA** | Cek 100% tautan, konsistensi angka bacaan↔video↔sumber, `next build`, audit a11y & visual mobile/desktop, `qa/QA-REPORT.md` & `qa/verification-log.md` | Memenuhi seluruh 11 item **Definition of Done**. |
