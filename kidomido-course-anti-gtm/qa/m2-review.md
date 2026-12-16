# QA & Editorial Cross-Review Report — Modul 2 (Restrukturisasi 70:30 · Lesson 2.1–2.7)

- **Reviewer:** Lead Agent (Audit Lapis Konten, Kompilasi MDX, Kalibrasi Ilmiah & Build M2 v2.0)
- **Tanggal Audit:** `2026-12-15`
- **Proporsi Modul 2:** **5 Lesson Non-Medis (`2.1–2.5` · 71%) → 2 Lesson Saringan Medis (`2.6–2.7` · 29%)** (dari sebelumnya 8 lesson 50:50 Medis dulu; total unit kursus menjadi **26 unit** tanpa kehilangan satu pun poin kurikulum maupun bukti ilmiah).
- **Status Akhir:** **PASS** (7/7 file MDX Modul 2 + 26/26 total MDX kursus lulus kompilasi `@mdx-js/mdx`, verifikasi sitasi `bibliography.json` 106 sumber, glosarium `glossary-data.ts`, disclaimer medis + `doctor` callout, hygiene `Bunda/Ayah`, keamanan SVG/SSR, dan `next build` 42/42 halaman statis).
- **Kontrak Acuan:** `research/modul-02-evidence.md`, `research/bibliography.json`, `docs/STYLE-GUIDE.md`, `lib/glossary-data.ts`

---

## 1. Matriks Hasil Audit per Lesson (Modul 2 — 70% Non-Medis → 30% Medis)

| Lesson | Fokus | File | Disclaimer & Doctor | Sitasi & Sumber (`bibliography.json`) | Glosarium (`glossary-data.ts`) | Visual (≥2) | Interaktif (≥2) | Kuis (3–5) | Kutipan (≤25 kata) | SVG & SSR Safety | Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2.1** | Non-Medis (1/5) | `02-01-pemicu-non-medis-sensori-gigi.mdx` | PASS | 17 sitasi / 8 sumber (0 bad) | 9/9 valid | 2 (2 Diagram SVG) | 4 | 4 soal | 4 (19, 17, 18, 14 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.2** | Non-Medis (2/5) | `02-02-pemicu-non-medis-lingkungan-pengasuh.mdx` | PASS | 14 sitasi / 9 sumber (0 bad) | 7/7 valid | 2 (2 Diagram SVG) | 4 | 4 soal | 3 (17, 24, 15 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.3** | Non-Medis (3/5) | `02-03-sinyal-lapar-kenyang-overfeeding-susu.mdx` | PASS | 38 sitasi / 13 sumber (0 bad) | 10/10 valid | 4 (3 Diagram SVG, 1 Tabel) | 5 | 5 soal | 4 (21, 19, 19, 17 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.4** | Non-Medis (4/5) | `02-04-oromotor-tekstur-gigi.mdx` | PASS | 16 sitasi / 6 sumber (0 bad) | 7/7 valid | 2 (2 Diagram SVG) | 4 | 4 soal | 4 (22, 15, 19, 17 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.5** | Non-Medis (5/5 · Jembatan) | `02-05-klasifikasi-perilaku-pfd.mdx` | PASS | 11 sitasi / 5 sumber (0 bad) | 6/6 valid | 3 (2 Diagram, 1 Tabel) | 2 | 5 soal | 5 (20, 12, 23, 22, 18 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.6** | Medis (1/2) | `02-06-akar-medis-adb-saluran-cerna.mdx` | PASS | 44 sitasi / 18 sumber (0 bad) | 19/19 valid | 3 (2 Diagram SVG, 1 Tabel) | 6 | 5 soal | 3 (21, 24, 17 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |
| **2.7** | Medis (2/2) | `02-07-akar-medis-samar-isk-laringomalasia.mdx` | PASS | 25 sitasi / 4 sumber (0 bad) | 10/10 valid | 3 (2 Diagram SVG, 1 Tabel) | 4 | 5 soal | 4 (22, 15, 10, 20 kata) | 0 overflow, 0 `<p>` di `<svg>` | **PASS** |

---

## 2. Verifikasi Kalibrasi Ilmiah & Konsistensi Pasca-Restrukturisasi

1. **`2.1` Pemicu Non-Medis I (Menu, Rasa, Sensori & Tumbuh Gigi):** Membuka Modul 2 dari pemicu sehari-hari yang paling banyak dialami orang tua; menyajikan **Wilson et al. (2021)** secara proporsional (`52%` sampel *cerebral palsy*, nol klaim ajaib *pocketing*), **Coulthard et al. (2018; *n* = 83)** khusus penerimaan **buah**, dan larangan tegas **AAP (2025) & FDA (2024)** terhadap gel benzokain/lidokain (*methemoglobinemia*).
2. **`2.2` Pemicu Non-Medis II (Lingkungan, Emosi & Pengasuhan):** Memuat `<ProblemSolutionMatrix>` interaktif lengkap 11 pemicu non-medis → solusi, menata peran pengasuh, distraksi, kemandirian makan, trauma suap paksa, dan *small eater* tanpa menyalahkan orang tua.
3. **`2.3` Sinyal Lapar–Kenyang & Overfeeding Susu:** Menggabungkan regulasi diri makan + batas susu harian dalam satu alur non-medis yang utuh — *grazing*, RCT **Recipe 4 Success (Nix et al., 2021; `d = 0,95; P < 0,001`)** pada regulasi diri perilaku komposit, larangan susu sapi utuh `< 12 bulan` (**CDC 2026**), batas susu `≥ 12 bulan` (**IDAI 500–600 mL**, **ESPGHAN < 500 mL**, **RWJF-HER/AAP ~473–710 mL**, klarifikasi **WHO 2023** tanpa batas mL/hari baku), plus pengingat risiko ADB.
4. **`2.4` Oromotor, Tekstur & Kesehatan Gigi-Mulut:** Mengutip kohort **ALSPAC (Coulthard et al., 2009; *n* = 7.821)** (`6–9 bln` vs `≥ 10 bln`) secara presisi, **Ugolini et al. (2025)** (*crossbite*, plak/karies `p = 0,04`, tanpa klaim *crowding* tidak signifikan `p = 0,333`), dan **Boo Gordillo et al. (2024; pilot *n* = 25)** tanpa klaim *overjet*.
5. **`2.5` Klasifikasi Perilaku & PFD (Jembatan ke Saringan Medis):** Menyajikan **Chatoor (2002)**, **Kerzner et al. (2015)**, dan **Goday et al. (2019)** (*PFD* 4 domain, akut `≥ 2 minggu` vs kronis `≥ 3 bulan`), plus `<SelfAssessment>` edukatif non-diagnostik *Picky Eater vs Problem Feeder* sebagai jembatan ke Lesson `2.6–2.7`.
6. **`2.6` Saringan Medis I (ADB, APSS, Konstipasi & GERD):** Memadatkan 4 akar medis tersering secara lengkap tanpa kehilangan bukti: SKRT 2001 (`48,1%`/`64,8%`) vs Riskesdas 2018 (`38,5%`) vs **SKI 2023 (`23,8%`)**, studi ghrelin anak **Kucuk et al. (2019; *n* = 19)** & **Dogan et al. (2013)** (*0 kemunculan* `PMC7272047` dewasa), posisi **ESPGHAN (2024)** tentang *overdiagnosis* APSS (reaksi lambat `48–72 jam`, uji eliminasi–provokasi `2–4 minggu` bersama dokter), **Rome IV ≥ 1 bulan** + `<StoolScale selectable>` **mBSFS-C** (5 tipe, observasi orang tua untuk `< 6 tahun`), dan **NASPGHAN/ESPGHAN (2018)** (non-farmakologi sebelum penekan asam pada GER vs GERD).
7. **`2.7` Saringan Medis II (ISK Samar, Fimosis & Laringomalasia):** Merujuk **IDAI (2015)** (`E. coli` 60–80%, gejala samar usia `1 bln–1 thn`), **IAUI Edisi 4 (2022)** (fimosis fisiologis, larangan tarik paksa, steroid topikal `> 80%`, sirkumsisi bila ISK berulang), **StatPearls (2024)**, dan pembacaan proporsional subkelompok rujukan tersier **Irace et al. (2019; `142/395 = 35,9%` → `90,1%` disfungsi menelan, `42,3%` aspirasi, `98,3%` *silent aspiration*)**, lalu menutup Modul 2 dengan jembatan ke Modul 3 (`Lesson 3.1`).
8. **Higiene Lintas Modul:** Referensi silang di `00-00`, `01-02`, `01-05`, dan `03-02` telah disinkronkan ke penomoran baru (`2.1–2.7`); `0` pelanggaran `Bun/Ayah`, `0` emoji, `0` `thresholds=`, `0` `<p>` di `<svg>`, `0` overflow SVG.
