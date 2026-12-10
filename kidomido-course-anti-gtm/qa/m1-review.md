# QA & Editorial Cross-Review Report — Modul 1 (Lesson 1.1–1.5)

- **Reviewer:** Cross-Reviewer M1 (QA & Editorial)
- **Tanggal Audit:** `2026-12-09`
- **Status Akhir:** **PASS** (seluruh 5 file MDX lolos audit ilmiah, gaya bahasa/brand, sitasi/glosarium, visual SVG, SSR HTML, dan `next build` produksi)
- **Kontrak Acuan:** `research/modul-01-evidence.md`, `research/bibliography.json`, `docs/STYLE-GUIDE.md`, `docs/COURSE-BLUEPRINT.md`, `lib/glossary-data.ts`, `lib/curriculum.ts`

---

## 1. Matriks Hasil Audit per Lesson

| Lesson | File | Ilmiah & 7 Kalibrasi | Nada, Angka, 0 Emoji, 0 Merek | Sitasi & Sumber (`bibliography.json`) | Glosarium (`glossary-data.ts`) | Visual (≥2) | Interaktif (≥2) | Kuis (3–5) | Kutipan (≤25 kata) | SSR & SVG Safety | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1.1** | `01-01-apa-itu-gtm.mdx` | PASS | PASS | 19 sitasi / 6 sumber (100% cocok) | 8/8 valid | 3 (2 Diagram + 1 Tabel) | 3 (2 FlipCard, 1 CaseStudy) | 4 soal | 2 (17, 16 kata) | PASS (0 `<p>` di `<svg>`, 0 nesting error) | **PASS** |
| **1.2** | `01-02-tiga-jebakan-pengasuhan.mdx` | PASS | PASS | 24 sitasi / 8 sumber (100% cocok) | 10/10 valid | 3 (2 SVG + 1 Tabel) | 5 (Calculator, CaseStudy, 2 FlipCard, Checklist) | 4 soal | 3 (23, 16, 16 kata) | PASS (0 `<p>` di `<svg>`, 0 nesting error) | **PASS** |
| **1.3** | `01-03-data-epidemiologi-gtm.mdx` | PASS | PASS | 16 sitasi / 6 sumber (100% cocok) | 5/5 valid | 3 (2 SVG + 1 Tabel) | 3 (Tabs, Accordion, FlipCard) | 4 soal | 3 (16, 15, 21 kata) | PASS (0 `<p>` di `<svg>`, 0 nesting error) | **PASS** |
| **1.4** | `01-04-screen-time-makan-pasif.mdx` | PASS | PASS | 21 sitasi / 7 sumber (100% cocok) | 6/6 valid | 3 (1 SVG + 1 Diagram + 1 Tabel) | 3 (FlipCard, CaseStudy, Checklist) | 4 soal | 2 (18, 15 kata) | PASS (0 `<p>` di `<svg>`, 0 nesting error) | **PASS** |
| **1.5** | `01-05-data-feeding-rules-indonesia.mdx` | PASS | PASS | 18 sitasi / 7 sumber (100% cocok) | 7/7 valid | 3 (1 SVG + 1 Diagram + 1 Tabel) | 3 (Accordion, SelfAssessment, Checklist) | 4 soal | 1 (24 kata) | PASS (0 `<p>` di `<svg>`, 0 nesting error) | **PASS** |

---

## 2. Verifikasi 7 Kalibrasi Ilmiah Kritis (`modul-01-evidence.md`)

1. **`M1-C06` (Nol klaim nasional `60,3%` / `41,9%`):** Terverifikasi 0 kemunculan di seluruh 5 file. Lesson `1.3` secara transparan memisahkan 3 lapis data: **SKI 2023** (`21,5%` *stunting*, `15,9%` *underweight*, `8,5%` *wasting*) + pembanding global WHO 2023 (`22,3%` *stunting*, `6,8%` *wasting*), studi lokal Sumedang **Dewi et al. (2025)** (`62,7%` atau `52/83` batita 1–3 tahun terpapar gawai ≥ 7 hari), dan meta-analisis global **Cole et al. (2017)** (`~22%` *picky eating* anak ≤ 30 bulan dari 32 studi).
2. **`M1-C05` (Batas susu harian & WHO 2023):** Lesson `1.2` memisahkan tegas `< 12 bulan` (tanpa susu sapi murni sebagai minuman utama) vs `≥ 12 bulan` (IDAI 2015 `500–600 mL/hari`, RWJF-HER/AAP 2019 `16–24 fl oz` / `~473–710 mL/hari`, RWJF-HER 2017 maks `~473 mL/hari`, ESPGHAN 2014 `< 500 mL/hari`), menegaskan **WHO (2023) tidak menetapkan batas mL/hari baku** (*research gap*, hal. 49), dan meluruskan angka `200–400` / `300–500 mL/hari` sebagai panduan lama WHO (2005) khusus anak non-ASI 6–24 bulan.
3. **`M1-C03` (Lumeng et al., 2018):** Lesson `1.2` menyatakan jujur bahwa pada *n* = 244 (*n* = 222 dianalisis; 76 menyelesaikan 3 gelombang, usia 21–33 bln), *pressuring feeding* dan *picky eating* hanya menunjukkan **asosiasi konkuren** di 21 bln (*b* = 0,230 CEBQ-T; *b* = 0,326 BAMBI) dan 33 bln (*b* = 0,218 BAMBI), tanpa efek prospektif longitudinal dan tanpa kenaikan WLZ — disandarkan pada bukti kuat **WHO (2023)**, **Elorriaga et al. (2021)** (26 RCT, *n* = 10.009), **Galloway et al. (2006)** (*n* = 27), dan **Wang et al. (2022)** (14 kohort, *n* = 15.348).
4. **`M1-C08` (IQ −4,2 poin — Corbett & Drewett 2004):** Lesson `1.3` mengutip sumber primer (502 kasus vs 523 kontrol, SMD −0,28; IK 95% −0,16 hingga −0,41; setara 4,2 poin IQ, IK 95% 2–6 poin; efek mengecil di usia lebih tua), menegaskan **khusus *weight faltering / failure to thrive* jangka panjang — bukan GTM sesaat**, serta menjelaskan posisi sitasi sekunder **Aylicia & Wijaya (2022)**.
5. **`M1-C09` & `M1-C10` (Screen Time & `PMC13406753`):** Lesson `1.4` menyajikan **Dewi et al. (2025)** (*r* = 0,751; *p* = 0,000; *n* = 83) lengkap dengan keterbatasan *cross-sectional* (korelasi ≠ sebab-akibat, tanpa kelompok 0 layar, catatan tabulasi internal), mekanisme *mindless eating* **Calcaterra et al. (2026)**, tinjauan sistematis **Avery et al. (2017)** (13 studi, *n* = 61.674; 7/8 studi *p* < 0,0001), dan pedoman **WHO (2019)**, **AAP (2016/2024)**, serta **IDAI (2015)**.
6. **`M1-C12`, `M1-C13`, `M1-C14` (Data *Feeding Rules* Lokal & 26 RCT WHO):** Lesson `1.5` membungkus **Darmayanti & Nugraha (2023)** (*n* = 250; inkonsistensi total GTM 176 vs 189 vs 222; *p* = 0,001 vs 0,000) dan **Rachmadani et al. (2026)** (*n* = 43 baduta 6–24 bln; 100% berriwayat GTM tanpa pembanding non-GTM; hanya uji pengetahuan vs BB/U *p* = 0,000; 6 dari 9 sel ekspektasi < 5) dengan literasi riset jujur, lalu menumpukan bukti pada **Elorriaga et al. (2021)** (MD −0,69; +14,42% suapan mandiri; SMD 0,05 pada BB 24 bln → jembatan natural ke Modul 2 & 3).
7. **`M1-C01` & `M1-C04` (Ketepatan Kutipan IDAI 2015):** Lesson `1.1` memisahkan 5 perilaku tertulis IDAI (2015) dari *mengemut (pocketing)* sebagai observasi klinis/oromotor; Lesson `1.2` memisahkan larangan IDAI (2015) dari perluasan ke gawai/*smartphone* yang diatribusikan ke RSA UGM (2025) & RWJF-HER/NASEM (2020).

---

## 3. Temuan & Perbaikan Langsung yang Diterapkan

Seluruh temuan cacat (visual SVG, tipografi editorial, konsistensi frontmatter, dan kelengkapan catatan metodologis) telah diperbaiki langsung pada file `.mdx` terkait:

1. **`01-01-apa-itu-gtm.mdx`**
   - Menghapus backtick kode monospace pada referensi `Lesson 1.2` menjadi `**Lesson 1.2**` agar tidak merender tag `<code>` polos di tengah prosa pengasuhan.
2. **`01-02-tiga-jebakan-pengasuhan.mdx`**
   - **[Kritis — Visual SVG Overflow]** Memperbaiki SVG #2 (*Perbandingan Batas Anjuran Susu Harian*): sebelumnya label batang IDAI (`500–600 mL (2–3×/hari)`) menyentuh tepi `viewBox` (`680`) dan dua baris teks catatan di kotak putih bawah (`113` & `124` karakter) meluber `~45–70px` keluar kotak dan keluar `viewBox`. Skala batang dikalibrasi proporsional (`0,36 px/mL`), `viewBox` diperluas ke `0 0 680 314`, dan kedua catatan dipecah rapi menjadi 4 baris pendek yang muat penuh di dalam batas kotak.
   - **[Visual SVG Margin]** Memperlebar 4 kotak pada SVG #1 (*Lingkaran Setan Suap Paksa*) dari `230px` ke `244px` (`fontSize` `11.5`/`10.2`) agar judul Box 1 tidak menyentuh garis tepi.
   - **[Tipografi]** Mengubah 9 backtick statistik/lesson (`n = 244`, `b = 0,230`, `1.3`, dll.) menjadi italik tipografis (`*n* = 244`, `*b* = 0,230`, `**Lesson 1.3**`) agar selaras dengan `01-04` dan `01-05`.
   - **[Frontmatter]** Menambahkan `free_preview: false` agar skema frontmatter seragam di seluruh Modul 1.
3. **`01-03-data-epidemiologi-gtm.mdx`**
   - **[Visual SVG Overflow]** Memperlebar kotak hijau bawah pada SVG #2 (*Jendela Kritis 6–23 Bulan*) dari `width="384"` menjadi `width="536"` (`x="72"`) karena teks subjudul (`~420px`) sebelumnya meluber di kiri-kanan kotak, serta meluruskan panah putus-putus ke celah antar-tahap (`x="345"`).
   - **[Integritas Data-Viz]** Menyamakan skala linear seluruh 5 batang pada SVG #1 (*Peta Data Terverifikasi*) menjadi tepat `3,45 px/%` (`22% → 76`, `21,5% → 74`, `15,9% → 55`, `8,5% → 29`, `62,7% → 216`).
   - **[Tipografi & Frontmatter]** Mengubah backtick `` `n = 83` `` & `` `1.4` `` ke format tipografis bersih, memiringkan istilah asing di dalam `<Tabs>`/`<Accordion>` (*weight faltering / failure to thrive*, *stunting/wasting*, *picky eating*), dan menambahkan `free_preview: false`.
4. **`01-04-screen-time-makan-pasif.mdx`**
   - **[SVG Hygiene & Margin]** Menghapus baris kosong di dalam blok `<svg>...</svg>` untuk mencegah risiko pembungkusan `<p>` oleh parser MDX, serta menyesuaikan `fontSize` subjudul kotak (`10.8`) agar teks Box 4 berjarak lega dengan font `Poppins`.
   - **[Kelengkapan Metodologis]** Menambahkan catatan ringkas mengenai keterbatasan tabulasi silang internal pada studi Dewi et al. (2025) sesuai `modul-01-evidence.md`.
5. **`01-05-data-feeding-rules-indonesia.mdx`**
   - **[SVG Hygiene & Margin]** Menghapus baris kosong di dalam blok `<svg>...</svg>` dan menurunkan `fontSize` baris kesimpulan banner bawah dari `11.5` ke `10.8` agar nyaman dengan lebar metrik font `Poppins`.
   - **[Presisi Angka]** Mempertajam frasa *"sebagian besar sel tabel"* menjadi *"6 dari 9 sel tabel"* pada catatan metodologis Rachmadani et al. (2026) sesuai hasil audit `modul-01-evidence.md`.

---

## 4. Hasil Verifikasi Teknis & Build Produksi

- **`npm run build` (Next.js 15.5.29):** **PASS** — selesai dalam `980 ms`, lint & TypeScript bersih (0 error, 0 warning), **36/36 halaman statis** berhasil digenerasi termasuk kelima rute `/kelas/anti-gtm/modul-01/*`.
- **Audit HTML SSR (`.next/server/app/kelas/anti-gtm/modul-01/*.html`):**
  - `0` tag `<p>` atau elemen non-SVG di dalam `<svg>` pada seluruh 5 halaman.
  - `0` pelanggaran *HTML nesting* (`<p>` di dalam `<p>`, `<div>` di dalam `<p>`, `<button>` di dalam `<button>`).
  - `0` fallback sitasi tidak terdaftar & `0` fallback glosarium tidak terdaftar.
  - `0` tag `<code>` liar di dalam artikel prosa.
  - `0` emoji, `0` merek komersial, `0` penanda `[[PERLU VERIFIKASI]]`, `0` angka tak terverifikasi (`60,3%` / `41,9%`).

---

## 5. Catatan Tindak Lanjut Fase Berikutnya (Non-Blocker Fase 2)

1. **Sinkronisasi `<Timestamp t="m:ss" />` (Fase 3):** Belum ada tag `<Timestamp>` pada `01-01`–`01-05` karena video HyperFrames (`videos/l-1-1/` s.d. `l-1-5/`) baru diproduksi pada Fase 3. Ini sudah tepat demi mematuhi aturan nol fabrikasi; tambahkan `<Timestamp>` setelah transkrip VO final tiap video tersedia.
2. **Review Klinis Sp.A (Pra-Rilis):** Seluruh frontmatter `reviewed_by` masih berstatus `"PENDING — butuh review Sp.A"` sesuai protokol `qa/verification-log.md` (`VL-10`).
