# QA & Editorial Cross-Review Report — Modul 2 (Lesson 2.1–2.8)

- **Reviewer:** Lead Agent (Audit Lapis Konten, Build & Kalibrasi Ilmiah M2)
- **Tanggal Audit:** `2026-12-09`
- **Status Akhir:** **PASS** (8/8 file MDX lulus kompilasi `@mdx-js/mdx`, verifikasi sitasi `bibliography.json`, glosarium `glossary-data.ts`, disclaimer medis + `doctor` callout, keamanan SVG/SSR, dan `next build` 36/36 halaman)
- **Kontrak Acuan:** `research/modul-02-evidence.md`, `research/bibliography.json`, `docs/STYLE-GUIDE.md`, `lib/glossary-data.ts`

---

## 1. Matriks Hasil Audit per Lesson (Modul 2)

| Lesson | File | Disclaimer & Doctor | Sitasi & Sumber (`bibliography.json`) | Glosarium (`glossary-data.ts`) | Visual (≥2) | Interaktif (≥2) | Kuis (3–5) | Kutipan (≤25 kata) | SVG & SSR Safety | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2.1** | `02-01-anemia-defisiensi-besi.mdx` | PASS | 23 sitasi / 8 sumber (0 bad) | 5/5 valid | 4 (2 Diagram, 2 Tabel) | 5 | 4 soal | 3 (22, 21, 17 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.2** | `02-02-alergi-susu-sapi-konstipasi.mdx` | PASS | 22 sitasi / 8 sumber (0 bad) | 10/10 valid | 2 (2 Diagram) | 4 | 4 soal | 3 (18, 24, 21 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.3** | `02-03-gerd-refluks-overfeeding-susu.mdx` | PASS | 39 sitasi / 9 sumber (0 bad) | 8/8 valid | 4 (2 Diagram, 2 Tabel) | 6 | 4 soal | 3 (13, 17, 19 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.4** | `02-04-isk-fimosis-laringomalasia.mdx` | PASS | 32 sitasi / 4 sumber (0 bad) | 9/9 valid | 3 (2 Diagram, 1 Tabel) | 5 | 4 soal | 4 (22, 15, 10, 20 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.5** | `02-05-matriks-pemicu-non-medis.mdx` | PASS | 24 sitasi / 12 sumber (0 bad) | 14/14 valid | 2 (2 Diagram) | 5 | 5 soal | 6 (19, 17, 18, 14, 17, 15 kata) | 0 overflow (diperbaiki), 0 `<p>` di `<svg>` | **PASS** |
| **2.6** | `02-06-sinyal-lapar-kenyang.mdx` | PASS | 10 sitasi / 6 sumber (0 bad) | 7/7 valid | 2 (2 Diagram) | 5 | 4 soal | 3 (21, 19, 17 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.7** | `02-07-klasifikasi-klinis-pfd.mdx` | PASS | 11 sitasi / 5 sumber (0 bad) | 6/6 valid | 2 (1 Diagram, 1 Tabel) | 3 | 5 soal | 5 (20, 12, 23, 22, 18 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.8** | `02-08-oromotor-tekstur-gigi.mdx` | PASS | 16 sitasi / 6 sumber (0 bad) | 5/5 valid | 2 (2 Diagram) | 4 | 4 soal | 3 (22, 15, 19 kata) | 0 overflow (diperbaiki), 0 `<p>` di `<svg>` | **PASS** |

---

## 2. Verifikasi Kalibrasi Ilmiah & Koreksi Langsung

1. **`2.1` ADB & Ghrelin Anak:** Memisahkan SKRT 2001 (`48,1%`/`64,8%`) vs Riskesdas 2018 (`38,5%`) vs SKI 2023 (`23,8%`); studi ghrelin anak memakai **Kucuk et al. (2019; *n* = 19, 12–24 bln)** & **Dogan et al. (2013)** dengan catatan *0 kemunculan* `PMC7272047` (Ghrayeb 2020 — studi dewasa).
2. **`2.2` APSS & Konstipasi Fungsional:** Mengikuti posisi **ESPGHAN (2024)** tentang peringatan *overdiagnosis* APSS (eliminasi–provokasi 2–4 minggu wajib bersama dokter) dan kriteria **Rome IV ≥ 1 bulan** + **mBSFS-C** (pengamatan orang tua pada anak < 6 tahun).
3. **`2.3` GERD vs GER & Overfeeding Susu:** Berpedoman pada **NASPGHAN & ESPGHAN (2018)** (langkah non-farmakologi sebelum obat penekan asam), larangan susu sapi utuh `< 12 bulan` (**CDC 2026**), serta konsistensi batas susu `≥ 12 bulan` (**IDAI 500–600 mL**, **ESPGHAN < 500 mL**, **RWJF-HER/AAP ~473–710 mL**, plus klarifikasi **WHO 2023 tidak menetapkan batas mL/hari baku**).
4. **`2.4` ISK/Fimosis & Laringomalasia:** Merujuk **IDAI (2015)** (`E. coli` 60–80%, gejala samar usia 1 bln–1 thn) & **Panduan IAUI Edisi 4 (2022)** (fimosis fisiologis, larangan tarik paksa kulup, salep kortikosteroid lini pertama > 80%, sirkumsisi bila ISK berulang), serta membaca proporsional subkelompok **Irace et al. (2019)** (*n* = 142 dari 395 kasus rujukan tersier = 35,9%).
5. **`2.5` Matriks 11 Pemicu Non-Medis & Teething:** Memuat `<ProblemSolutionMatrix>`, menyajikan **Wilson et al. (2021)** dengan kejujuran bahwa 52% studinya pada anak *cerebral palsy* (bukan klaim terapi ajaib *pocketing*), uji pilot **Coulthard et al. (2018; *n* = 83)** khusus penerimaan **buah**, serta peringatan **AAP (2025) & FDA (2024)** terhadap gel benzokain/lidokain. Memperbaiki teks SVG #2 (`02-05` baris 248) agar tidak menyentuh batas kanan kotak.
6. **`2.6` Sinyal Lapar–Kenyang (`Recipe 4 Success`):** Melaporkan `d = 0,95; P < 0,001` pada regulasi diri perilaku komposit (**Nix et al., 2021**; *n* = 73/66, 18–36 bln) beserta metrik sekunder lain secara akurat tanpa mereduksi ke satu perilaku makan saja.
7. **`2.7` Klasifikasi Klinis:** Menyajikan **Chatoor (2002)**, **Kerzner et al. (2015)**, dan **Goday et al. (2019)** (*PFD* = 4 domain, batas **≥ 2 minggu** akut vs **≥ 3 bulan** kronis), serta memakai `<SelfAssessment>` berketerangan edukasi non-diagnostik (bukan alat diagnosis *Problem Feeder*).
8. **`2.8` Oromotor & Gigi-Mulut:** Mengutip kohort **ALSPAC (Coulthard et al., 2009; *n* = 7.821)** (`6–9 bln` vs `≥ 10 bln`) secara tepat, menyajikan **Ugolini et al. (2025)** (*crossbite*, plak/karies `p = 0,04`, tanpa klaim *crowding* yang tidak signifikan) & **Boo Gordillo et al. (2024; pilot *n* = 25)** secara jujur. Memperbaiki banner bawah SVG #1 (`02-08` baris 147) dari estimasi overflow menjadi `fontSize="9.5"` aman di dalam `viewBox="0 0 680 280"`.
9. **Komponen & Higiene:** `0` pemakaian `thresholds=`, `0` emoji, `0` `<p>` di `<svg>`, `0` overflow SVG di seluruh Modul 2.
