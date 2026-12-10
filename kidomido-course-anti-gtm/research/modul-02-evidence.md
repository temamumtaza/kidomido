# Bukti Ilmiah Terverifikasi — Modul 2 Lengkap (Lesson 2.1 – 2.8)

- **Status Fase 1:** SELESAI (`2026-12-09`) — 12 klaster klaim (`M2-C01` s.d. `M2-C12`) dari audit langsung teks penuh.
- **Bagian A (`2.1–2.4`):** ADB + SKI 2023/Riskesdas 2018 + *ghrelin*, APSS + konstipasi, GERD + *overfeeding* susu, ISK/fimosis + laringomalasia.
- **Bagian B (`2.5–2.8`):** Matriks 11 pemicu non-medis, *self-regulation* + RCT *Recipe 4 Success*, klasifikasi klinis (Chatoor/Kerzner/Goday/SOS), oromotor & rahang/gigi.

---

# Bukti Ilmiah Terverifikasi — Modul 2 Bagian A (Lesson 2.1 – 2.4)

- **Modul:** Modul 2 — Membedah Akar Masalah (Bagian A: Faktor Medis/Organik, Saluran Cerna & Jalan Napas)
- **Cakupan Lesson:** `2.1` (Anemia Defisiensi Besi & Hormon Lapar), `2.2` (Alergi Susu Sapi & Konstipasi Fungsional), `2.3` (GERD/Refluks & *Overfeeding* Susu), `2.4` (ISK/Fimosis & Laringomalasia)
- **Verifikator:** Research Verifier M2-A
- **Tanggal Verifikasi:** `2026-12-09`
- **Ringkasan Status (8 Klaim: `M2-C01` s.d. `M2-C08`):**
  - `verified`: **4 klaim** (`M2-C04`, `M2-C05`, `M2-C07`, `M2-C08` — seluruhnya disertai catatan kalibrasi klinis ketat)
  - `verified_with_correction`: **4 klaim** (`M2-C01`, `M2-C02`, `M2-C03`, `M2-C06`)
  - `[[PERLU VERIFIKASI]]` (keterbatasan akses parsial teknis — tidak menghalangi verifikasi inti): **3 catatan sumber pendukung** (`NBK537037`, `NBK544266`, `PMC6807358` — lihat bagian Audit Teknis di bawah)
- **Total Sumber Terverifikasi:** **21 sumber baru** (seluruhnya memenuhi `CourseSource.evidence_type` pada `lib/curriculum.ts`) + **2 sumber rujukan silang dari Modul 1** (`idai-2015-gtm`, `nasem-2020-feeding`).

> **Aturan Keras Fase 2 & Fase 3:** Penulis MDX Lesson `2.1`–`2.4` dan pembuat video HyperFrames **HANYA BOLEH** memakai angka, rentang usia, batasan metodologis, kutipan verbatim, dan `source.id` yang telah diverifikasi dan dikalibrasi di bawah ini.

---

## Ringkasan Cepat 6 Kalibrasi Kritis (Wajib Dipatuhi Penulis & Video)

1. **`M2-C01` (PRIORITAS 4.3 — Data SKRT 2001 Sudah Berusia 25 Tahun; Wajib Sandingkan Riskesdas 2018 & SKI 2023):**
   - Angka `48,1%` balita dan `64,8%` bayi 6–12 bulan (serta `61,3%` bayi 0–6 bulan) dalam artikel IDAI (2013 & 2016) berasal dari **SKRT tahun 2001** (bukan data mutakhir).
   - **Data nasional resmi terbaru dari PDF primer Kemenkes RI:**
     - **Riskesdas 2018** (*Laporan Nasional Riskesdas 2018*, Tabel 16.4.7, hal. 523): prevalensi **anemia semua penyebab** pada balita **0–59 bulan = 38,5%** (95% CI: `36,6%–40,4%`; N tertimbang = `2.513`).
     - **SKI 2023** (*SKI 2023 dalam Angka*, Tabel 14.138, hal. 907): prevalensi **anemia semua penyebab** pada balita **0–4 tahun = 23,8%** (95% CI: `20,9%–27,0%`; N tertimbang = `2.690`; seluruh umur Indonesia `16,2%`; ibu hamil `27,7%`).
   - **Nuansa metodologi wajib:** (a) Riskesdas 2018 & SKI 2023 mengukur **anemia berdasarkan kadar Hb (semua penyebab)**, sementara ADB merupakan penyebab tersering anemia pada anak (IDAI 2013 & 2016); (b) **SKI 2023 sudah mengadopsi batas ambang WHO 2024** (`Hb < 10,5 g/dL` untuk balita 6–23 bulan dan `< 11,0 g/dL` untuk 24–59 bulan, hal. 906), sehingga penurunan dari 38,5% ke 23,8% sebagian juga dipengaruhi perubahan *cutoff* — namun tetap bermakna **hampir 1 dari 4 balita Indonesia masih mengalami anemia**.
2. **`M2-C02` (KOREKSI KRITIS `PMC7272047` — Populasi DEWASA & Arah *Ghrelin* Berlawanan!):**
   - `PMC7272047` (**Ghrayeb et al., *PLoS One*, 2020**) **BUKAN studi anak**, melainkan studi longitudinal prospektif pada **orang dewasa** (`n = 56` ADB usia 18–98 thn, rerata `40,6 ± 11,7` thn, 92,9% perempuan, gagal terapi oral → diberi **besi intravena**) vs `n = 51` kontrol sehat. Penulis secara eksplisit melarang ekstrapolasi ke anak. Lebih penting lagi, arah *acylated ghrelin* justru **terbalik**: dewasa ADB punya nafsu makan rendah (`SNAQ 12,56` vs `16,1`) tetapi *acylated ghrelin* **paradoksal tinggi** (`57,5` vs `43 pg/mL`, `p = 0,007`), dan pascaterapi besi IV nafsu makan naik (+2 poin SNAQ, `p = 0,013`) sementara *acylated ghrelin* **turun** (`−18,44 pg/mL`, `p < 0,0001`).
   - Bukti pediatrik yang mendukung peningkatan *total/serum ghrelin* pascaterapi besi oral 3 bulan berasal dari 2 studi kecil non-acak: **Kucuk et al. (2019, `n = 19`, 12–24 bln, tanpa kelompok kontrol)** — ghrelin naik (`p < 0,001`), leptin turun (`p < 0,01`), asupan kalori naik (`p < 0,001`), ΔBB berkorelasi dgn ghrelin — dan **Dogan et al. (2013, `n = 30` ADB vs `n = 28` kontrol, 6 bln–6 thn)** — serum ghrelin & hepcidin naik bermakna (`p = 0,019` & `p = 0,038`), namun tidak mengukur skor nafsu makan.
   - **Kalibrasi narasi:** Jelaskan bahwa ADB jelas berhubungan dengan penurunan nafsu makan dan terapi zat besi konsisten memperbaiki nafsu makan serta kejar tumbuh; namun mekanisme hormon *ghrelin* bersifat kompleks (perbedaan usia & fraksi total vs *acylated ghrelin*, serta keterlibatan *leptin*) dan bukti pediatriknya masih berasal dari studi kecil pra-pasca.
3. **`M2-C03` (APSS — Wajib Tambahkan Peringatan *Overdiagnosis* ESPGHAN 2024):**
   - Angka `48–72 jam`, `~16%` bayi riwayat GER memperlihatkan gejala APSS, dan baku emas eliminasi–provokasi **100% terverifikasi** di IDAI (Hegar, 2013).
   - **Kalibrasi mutakhir (ESPGHAN Position Paper 2024, Vandenplas et al.):** *Overdiagnosis* APSS jauh lebih sering terjadi daripada *underdiagnosis*. Gejala tunggal seperti rewel/kolik, gumoh ringan, perubahan BAB, atau bercak darah sesekali **bukan** diagnosis APSS. Uji eliminasi diagnostik **hanya 2–4 minggu** dan **WAJIB diikuti uji provokasi/tantangan oral (*oral food challenge*)** agar anak tidak terkena pantang diet berkepanjangan yang memicu gangguan makan/malnutrisi.
4. **`M2-C06` (Koreksi Atribusi Halaman CDC `iron.html` vs `cows-milk-and-milk-alternatives.html`):**
   - Halaman `cdc.gov/infant-toddler-nutrition/vitamins-minerals/iron.html` (diperbarui Apr 2026) membahas peran zat besi, ADB & kesulitan belajar, besi heme vs non-heme, dan skrining usia ~12 bulan — **TIDAK** membahas susu sapi atau angka batas oz/hari.
   - Pernyataan CDC bahwa susu sapi tidak boleh diberikan `< 12 bulan` (risiko perdarahan usus & beban ginjal) dan terlalu banyak susu sapi pada batita menekan rasa lapar untuk makanan padat serta menyulitkan penyerapan zat besi berasal dari halaman pasangan CDC **`cows-milk-and-milk-alternatives.html`** (Apr 2026, anjuran ~2 porsi produk susu/hari pada usia 12–23 bln). Batas volume eksak tetap mengikuti matriks terverifikasi Modul 1 (`NBK561318`: RWJF-HER/AAP 2019 `16–24 fl oz` / ~473–710 mL; RWJF-HER 2017 maks `16 fl oz` / ~473 mL; ESPGHAN 2014 `< 500 mL/hari`; IDAI 2015 `500–600 mL/hari`).
5. **`M2-C07` (Fimosis Primer Itu Fisiologis pada Bayi — Jangan Picu Kepanikan Sirkumsisi Dini!):**
   - IAUI (2022, Bab 16 hal. 178–182) menegaskan pada akhir tahun pertama retraksi preputium baru terjadi pada ~50% anak laki-laki (naik menjadi ~89% di usia 3 tahun). **Dilarang menarik paksa (*retraksi berlebihan*)** adhesi asimtomatik (risiko skar/parafimosis). Terapi lini pertama fimosis primer simtomatik adalah salep/krim kortikosteroid (keberhasilan >80%, LE 1b, Kuat). **Sirkumsisi direkomendasikan kuat (LE 2b)** khusus pada fimosis primer **dengan komplikasi ISK berulang dan/atau kelainan saluran kemih**, fimosis gagal steroid, atau fimosis sekunder (skar/BXO), dan dikontraindikasikan pada hipospadia/*buried penis*.
6. **`M2-C08` (Laringomalasia — Angka 90,1% & 42,3% Khusus Subkelompok Rujukan Tersier Bergejala):**
   - Seluruh angka **Irace et al. (2019)** (`n = 142`: `90,1%` disfungsi menelan, `42,3%` aspirasi, `98,3%` *silent aspiration*) **100% akurat**, tetapi wajib dijelaskan bahwa `142` pasien itu adalah **35,9% subkelompok bergejala berat/berulang dari total 395 pasien laringomalasia** di RS anak rujukan tersier yang dirujuk menjalani *modified barium swallow* (MBS) — **bukan** angka pada semua bayi dengan laringomalasia ringan (yang menurut StatPearls 2024 mayoritas cukup observasi/*watchful waiting*).

---

## Peta Klaim Terverifikasi per Lesson

### Lesson 2.1 — Anemia Defisiensi Besi & Hormon Lapar

#### [M2-C01] PRIORITAS 4.3 — Prevalensi ADB/Anemia Balita Indonesia (SKRT 2001 vs Riskesdas 2018 vs SKI 2023) & Gejala Klinis Samar
- **Lesson Target:** `2.1`
- **Klaim Kurikulum Awal:** *"Data SKRT mencatat prevalensi ADB sebesar 48,1% pada balita (dan 64,8% pada bayi 6–12 bulan). Gejala awal sering tidak khas berupa anak iritabel, lesu, cepat lelah, dan nafsu makan berkurang jauh sebelum pucat tampak jelas."*
- **Sumber Primer:**
  1. Endang Windiastuti — *Anemia Defisiensi Besi pada Bayi dan Anak* — IDAI (2013, dimuat Kompas 29 April 2012)
  2. Rini Purnamasari (Reviewer: Hikari Ambara Sjakti) — *Anemia Kekurangan Zat Besi* — IDAI (2016)
  3. Tim Riskesdas 2018, Badan Penelitian dan Pengembangan Kesehatan, Kemenkes RI — *Laporan Nasional Riskesdas 2018* (2019, ISBN 978-602-373-118-3, Tabel 16.4.7 hal. 523)
  4. Badan Kebijakan Pembangunan Kesehatan (BKPK), Kemenkes RI — *Survei Kesehatan Indonesia (SKI) 2023 dalam Angka* (2024, hal. 906 & Tabel 14.138 hal. 907)
- **Source IDs:** `idai-2013-adb`, `idai-2016-adb`, `kemenkes-2019-riskesdas-2018`, `kemenkes-2024-ski-2023`
- **URL:**
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/anemia-defisiensi-besi-pada-bayi-dan-anak`
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/anemia-kekurangan-zat-besi`
  - `https://repository.badankebijakan.kemkes.go.id/id/eprint/3514/`
  - `https://repository.badankebijakan.kemkes.go.id/id/eprint/5539/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction`
- **Kekuatan Bukti:** `observasional` (survei potong-lintang representatif nasional Kemenkes RI: Riskesdas 2018 & SKI 2023) + `edukasi_klinis` (IDAI 2013, 2016)
- **Detail Metodologi & Angka Asli:**
  - **IDAI (Windiastuti, 2013):** Mengutip **SKRT tahun 2001** untuk prevalensi ADB: bayi **0–6 bulan = 61,3%**, bayi **6–12 bulan = 64,8%**, anak **balita = 48,1%** (dan menyebut angka kejadian ADB balita Indonesia sekitar 40–45%). Juga mencatat penyebab defisiensi besi usia 1–2 thn dan 2–5 thn antara lain asupan besi heme kurang atau **minum susu murni berlebih**, serta peran besi dalam mielinisasi, neurotransmiter, dendritogenesis, dan fungsi kognitif.
  - **IDAI (Purnamasari, 2016):** Mengutip SKRT `48,1%` balita & `47,3%` anak sekolah. Menjelaskan 3 stadium laboratorium (Stadium I: deplesi cadangan/feritin turun; Stadium II: defisiensi besi tanpa anemia/SI & TIBC turun; Stadium III: ADB/Hb, MCV, Ht turun). Gejala klinis biasanya baru tegak sesudah anemia (gejala lanjut), sedangkan **tahap awal** sering berupa *iritabel, lesu, lemas, nafsu makan berkurang, perhatian mudah teralih, tidak bergairah bermain, cepat lelah bila sedang bermain, sulit konsentrasi dalam belajar, pusing/sakit kepala, dada berdebar-debar, sampai pica*.
  - **Riskesdas 2018 (Kemenkes RI, 2019 — diverifikasi langsung dari PDF Tabel 16.4.7 hal. 523):** Subsampel biomedis nasional (2.500 Blok Sensus di 26 provinsi). Prevalensi **anemia (semua penyebab, pemeriksaan Hb)** pada kelompok umur **0–59 bulan = 38,5%** (**95% CI: 36,6%–40,4%**; **N tertimbang = 2.513**); usia 5–14 thn = `26,8%`; usia 15–24 thn = `32,0%`; seluruh Indonesia = `23,7%` (N = `47.465`); ibu hamil = `48,9%` (Tabel 16.4.6 hal. 522, N = `538`).
  - **SKI 2023 Dalam Angka (BKPK Kemenkes RI, 2024 — diverifikasi langsung dari PDF hal. 906 & Tabel 14.138 hal. 907):** Prevalensi **anemia (semua penyebab, pemeriksaan Hb)** pada kelompok umur **0–4 tahun = 23,8%** (**95% CI: 20,9%–27,0%**; **N tertimbang = 2.690**); usia 5–14 thn = `16,3%` (95% CI: `14,9%–17,8%`, N = `5.671`); usia 15–24 thn = `15,5%` (95% CI: `14,0%–17,1%`, N = `5.760`); seluruh Indonesia = `16,2%` (N = `33.610`); wanita hamil = `27,7%` (Tabel 14.46 hal. 794, N = `290`). **Kunci metodologi (hal. 906):** SKI 2023 mengacu *WHO 2024 haemoglobin cutoffs*: **balita 6–23 bulan `< 10,5 g/dL`** dan **balita 24–59 bulan `< 11,0 g/dL`**.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"...(SKRT) tahun 2001 menunjukkan prevalens ADB pada bayi 0-6 bulan, bayi 6-12 bulan, dan anak balita berturut-turut sebesar 61,3%, 64,8% dan 48,1%."* (Windiastuti / IDAI, 2013 — 22 kata)
  - *"Pada tahap awal yang sering dikeluhkan orang tua adalah iritabel, lesu, lemas, nafsu makan berkurang, perhatian mudah teralih, tidak bergairah bermain..."* (Purnamasari / IDAI, 2016 — 21 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Jangan menampilkan angka SKRT `48,1%` dan `64,8%` tanpa menyebut tahunnya (**2001**). Posisikan sebagai data historis, lalu tampilkan data resmi terbaru: **Riskesdas 2018 (38,5% anemia balita 0–59 bln)** → **SKI 2023 (23,8% anemia balita 0–4 thn; dengan catatan batas Hb baru WHO 2024 <10,5 g/dL utk 6–23 bln)** — artinya hampir **1 dari 4 balita Indonesia** masih mengalami anemia, dengan ADB sebagai penyebab terbanyak pada anak. Tekankan bahwa **pucat adalah gejala lanjut (Stadium III)**; penurunan nafsu makan, lesu, dan rewel sudah muncul lebih dini!

---

#### [M2-C02] ADB, Penurunan Nafsu Makan & Mekanisme Hormon *Ghrelin* Pascaterapi Zat Besi
- **Lesson Target:** `2.1`
- **Klaim Kurikulum Awal:** *"ADB berkaitan erat dengan penurunan nafsu makan dan perubahan regulasi hormon ghrelin; pemberian terapi zat besi terbukti meningkatkan kadar ghrelin plasma secara bermakna yang sejalan dengan perbaikan nafsu makan dan catch-up growth."*
- **Sumber Primer:**
  1. Kucuk N, Orbak Z, Karakelloglu C, Akcay F — *The effect of therapy on plasma ghrelin and leptin levels, and appetite in children with iron deficiency anemia* — *J Pediatr Endocrinol Metab* (2019; 32(3):275–280; PMID `30796846`)
  2. Dogan A, Alioglu B, Dindar N, Dallar Y — *Increased serum hepcidin and ghrelin levels in children treated for iron deficiency anemia* — *J Clin Lab Anal* (2013; 27(1):81–85; `PMC6807358`, PMID `23292909`)
  3. Ghrayeb H, Elias M, Nashashibi J, Youssef A, Manal M, Mahagna L, Refaat M, Schwartz N — *Appetite and ghrelin levels in iron deficiency anemia and the effect of parenteral iron therapy: A longitudinal study* — *PLoS One* (2020; 15(6):e0234209; `PMC7272047`, PMID `32497136`)
- **Source IDs:** `kucuk-2019-ghrelin-ida`, `dogan-2013-hepcidin-ghrelin-ida`, `ghrayeb-2020-ghrelin-ida-adults`
- **URL:**
  - `https://pubmed.ncbi.nlm.nih.gov/30796846/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC6807358/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC7272047/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (terdapat diskrepansi besar pada populasi & arah *ghrelin* di `PMC7272047`, serta keterbatasan akses full-text Wiley untuk nilai mean±SD `PMC6807358`)
- **Kekuatan Bukti:** `kohort` (studi intervensi prospektif non-acak pra-pasca / terkontrol longitudinal; BUKAN RCT)
- **Detail Metodologi & Angka Asli:**
  - **Kucuk et al. (2019, PMID `30796846`):** Studi prospektif pra-pasca satu lengan (*single-arm*, tanpa kelompok kontrol) di Turki pada **`n = 19` anak usia 12–24 bulan** dengan ADB nutrisional terisolasi, diberi terapi besi oral `5 mg/kgBB/hari` selama **3 bulan**. **Hasil eksak:**
    - Rerata *ghrelin* plasma **meningkat** dari `936,7 ± 428,8 pg/mL` menjadi `1284,7 ± 533,3 pg/mL` (`p < 0,001`).
    - Rerata *leptin* plasma (hormon kenyang) **menurun** dari `3,4 ± 1,6 ng/mL` menjadi `1,9 ± 1,0 ng/mL` (`p < 0,01`).
    - Asupan harian kalori, karbohidrat, dan protein **meningkat bermakna** (`p < 0,001`); pertambahan berat badan (Δ body weight) berkorelasi signifikan dengan kadar *ghrelin* sebelum dan sesudah terapi.
  - **Dogan et al. (2013, `PMC6807358`, PMID `23292909`):** Studi prospektif kasus-kontrol di Ankara, Turki pada **`n = 30` anak dengan ADB** dan **`n = 28` kontrol sehat**, usia **6 bulan–6 tahun**. Seluruh anak ADB diterapi *iron II-glycine-sulphate complex* oral selama **3 bulan**. **Hasil eksak (abstrak resmi):**
    - Pascaterapi, *ghrelin* serum pada anak ADB **meningkat bermakna** dibanding pra-terapi (`p = 0,019`) maupun kontrol sehat (`p = 0,000`).
    - *Hepcidin* serum meningkat bermakna pascaterapi (`p = 0,038` vs pra-terapi; `p = 0,008` vs kontrol sehat); penurunan *leptin* serum **tidak signifikan** secara statistik.
    - **Catatan penting:** Studi ini **tidak mengukur skor nafsu makan secara langsung**, hanya biomarker serum. `[[PERLU VERIFIKASI: full-text XML PMC6807358 tidak tersedia dari penerbit Wiley sehingga nilai numerik mean ± SD ghrelin/hepcidin di tabel bodi tidak dapat dibaca langsung; verifikasi terbatas pada abstrak resmi PubMed/PMC]]`.
  - **Ghrayeb et al. (2020, `PMC7272047`, PMID `32497136`) — KOREKSI KRITIS:**
    - **Populasi = ORANG DEWASA (bukan anak!)**: `n = 56` pasien ADB usia **18–98 tahun** (rerata `40,6 ± 11,7` thn; 92,9% perempuan; gagal respons besi oral) diterapi **besi intravena (*iron sucrose*, rerata 764 ± 198 mg selama 7,6 ± 1,98 minggu)** vs `n = 51` kontrol sehat usia 19–61 thn (`n = 45` ADB & `n = 44` kontrol pada analisis pra-pasca Tabel 5) di Israel.
    - **Hasil eksak (berlawanan arah untuk *ghrelin* aktif!):** Pada baseline, pasien ADB memiliki skor nafsu makan **SNAQ jauh lebih rendah** (`12,56 ± 3,45` vs `16,1 ± 2`, `p < 0,01`; regresi multivariat `β = −0,524, p < 0,001`), tetapi kadar ***acylated ghrelin* (AG) paradoksal LEBIH TINGGI** (`median 57,5` vs `43 pg/mL`, `p = 0,007`) serta rasio AG/UAG lebih tinggi (`0,48` vs `0,25`, `p = 0,04`). Setelah besi IV, **nafsu makan (SNAQ) naik bermakna +2 poin** (`12,11` → `14,2`, `p = 0,013`), sedangkan **AG dan rasio AG/UAG justru MENURUN bermakna** (`−18,44 pg/mL, p < 0,0001` dan `−0,2, p = 0,003`), tanpa perubahan bermakna pada kontrol.
    - **Peringatan eksplisit penulis (Bagian *Study limitations*):** Hasil ini khusus dewasa yang gagal terapi oral dan **tidak boleh diekstrapolasi ke populasi anak**. Penulis menduga perbedaan arah dengan studi pediatrik disebabkan perbedaan usia, perbedaan pengukuran (*acylated ghrelin* vs *total ghrelin*), serta dugaan kompensasi/resistensi *ghrelin* dan peran *leptin*.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"The mean plasma ghrelin level was 936.7±428.8 pg/mL before therapy and it increased to 1284.7±533.3 pg/mL (p<0.001)..."* (Kucuk et al., 2019 — 17 kata)
  - *"Serum ghrelin and hepcidin levels increase with iron treatment in children with IDA."* (Dogan et al., 2013 — 13 kata)
  - *"IDA patients have a reduced appetite and paradoxically elevated ghrelin hormone activity compared to healthy controls. Treating IDA enhances appetite and lowers ghrelin levels."* (Ghrayeb et al., 2020 — 24 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** **JANGAN** mengutip `PMC7272047` (Ghrayeb 2020) sebagai bukti kenaikan *ghrelin* pada anak! Gunakan **Kucuk et al. (2019, `n = 19`, 12–24 bln)** dan **Dogan et al. (2013, `n = 30` vs `28`, 6 bln–6 thn)** untuk bukti pediatrik kenaikan *total/serum ghrelin* (dan penurunan *leptin* + kenaikan asupan kalori pada Kucuk 2019) pascaterapi besi oral 3 bulan — sambil menyebut jujur bahwa sampelnya kecil dan mekanisme *ghrelin* sendiri kompleks (studi dewasa Ghrayeb 2020 menunjukkan disregulasi paradoksal *acylated ghrelin*, namun tetap konsisten membuktikan bahwa **mengobati ADB memperbaiki nafsu makan**).

---

### Lesson 2.2 — Alergi Susu Sapi & Konstipasi Fungsional

#### [M2-C03] Manifestasi Saluran Cerna APSS (Onset Lambat 48–72 Jam, ~16% Tumpang Tindih GERD, Uji Eliminasi–Provokasi & Peringatan *Overdiagnosis*)
- **Lesson Target:** `2.2`
- **Klaim Kurikulum Awal:** *"Gejala gastrointestinal akibat APSS sering muncul lambat (48–72 jam pascapaparan), dapat tumpang tindih dengan GERD (sekitar 16% bayi dengan riwayat GER memperlihatkan gejala APSS), memicu kolik, muntah, nyeri perut berulang, diare berdarah, maupun konstipasi; baku emas diagnosis adalah uji eliminasi dan provokasi."*
- **Sumber Primer:**
  1. Badriul Hegar — *Mengenal Gejala Saluran Cerna akibat Alergi Protein Susu Sapi* — IDAI (2013, dimuat Kompas 4 Juli 2013)
  2. Dr. Badriul Hegar, PhD, SpA(K) — *Mengenali Alergi Susu Sapi pada Anak* — IDAI (2013)
  3. Vandenplas Y, Broekaert I, Domellöf M, Indrio F, Lapillonne A, Pienar C, et al. — *An ESPGHAN Position Paper on the Diagnosis, Management, and Prevention of Cow's Milk Allergy* — *J Pediatr Gastroenterol Nutr* (2024; 78(2):386–413; PMID `38374567`)
  4. *(Pendukung lintas-lesson)* Rosen R et al. — *NASPGHAN & ESPGHAN Pediatric GER Clinical Practice Guidelines* (2018; `PMC5958910`)
- **Source IDs:** `idai-2013-apss-saluran-cerna`, `idai-2013-apss-anak`, `espghan-2024-cma`, `rosen-2018-gerd-cpg`
- **URL:**
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/mengenal-gejala-saluran-cerna-akibat-alergi-protein-susu-sapi`
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/mengenali-alergi-susu-sapi-pada-anak`
  - `https://pubmed.ncbi.nlm.nih.gov/38374567/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC5958910/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (seluruh angka & gejala di IDAI 2013 cocok 100%, namun WAJIB dikalibrasi dengan pedoman mutakhir ESPGHAN 2024 terkait *overdiagnosis*, durasi eliminasi 2–4 minggu, dan larangan pantang tanpa provokasi)
- **Kekuatan Bukti:** `pedoman` (ESPGHAN Position Paper 2024; NASPGHAN/ESPGHAN 2018) + `edukasi_klinis` (IDAI 2013)
- **Detail Metodologi & Angka Asli:**
  - **IDAI — Gejala Saluran Cerna APSS (Hegar, 05.09.2013):**
    - Gejala klinis saluran cerna APSS umumnya baru terlihat setelah **48–72 jam** (non-IgE / tipe lambat), sedangkan *immediate GI hypersensitivity* muncul akut (beberapa menit hingga 1–2 jam: mual, muntah, nyeri perut, lalu diare).
    - Pemeriksaan penunjang hanya memberi nilai positif pada **25% kasus** → baku emas diagnosis adalah **eliminasi dan provokasi** protein susu sapi.
    - Manifestasi saluran cerna: *Oral Allergy Syndrome* (OAS), *immediate GI hypersensitivity*, proktitis/proktokolitis (darah bercampur lendir di tinja pada bayi tampak sehat, hilang dalam ~72 jam pasca eliminasi), enteropati (diare >14 hari + muntah → malabsorpsi, gagal tumbuh, edema, anemia), enterokolitis (30–40% juga akibat soya), esofagitis/GER (**"Sekitar 16% bayi dengan riwayat penyakit GER memperlihatkan gejala APSS"**), konstipasi (membaik saat bebas protein susu sapi & kambuh saat diberikan kembali), dan kolik infantil (dilaporkan 10% bayi kolik yang mendapat susu formula).
  - **IDAI — Mengenali Alergi Susu Sapi (Hegar, 17.09.2013):** Menyebut muntah, sakit perut berulang, diare yang dapat disertai darah, gejala kulit & napas; kejadian 5–7,5% pada bayi penerima susu sapi (10–30% bereaksi silang dengan soya); restriksi diet ibu hamil atau ibu menyusui **TIDAK dianjurkan** bila bayi tidak menunjukkan gejala alergi.
  - **ESPGHAN Position Paper 2024 (Vandenplas et al., PMID `38374567`) & NASPGHAN/ESPGHAN 2018 (`PMC5958910`):**
    - Menegaskan **overdiagnosis APSS terjadi jauh lebih sering daripada underdiagnosis**, baik pada bayi ASI eksklusif (di mana APSS jarang terjadi) maupun bayi formula/campuran, dan keduanya berisiko merugikan (termasuk gangguan pola makan & nutrisi — Rosen 2018 bahkan mencatat pembatasan protein susu sapi tak perlu berkorelasi dengan *disordered eating patterns*).
    - Perubahan karakteristik tinja, penolakan makan (*feeding aversion*), menangis/kolik tunggal, atau bercak darah sesekali **umum terjadi dan secara umum tidak boleh langsung didiagnosis sebagai APSS**.
    - **Baku emas tetap:** diet eliminasi diagnostik singkat **2–4 minggu** (formula terhidrolisis ekstensif [eHF] sebagai lini pertama pada kasus ringan–sedang non-ASI, atau diet bebas susu ibu menyusui; formula asam amino hanya untuk kasus berat) **WAJIB diikuti uji provokasi/tantangan oral (*oral food challenge*)** untuk memastikan diagnosis.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Gejala klinis saluran cerna yang disebabkan alergi protein susu sapi (APSS) umumnya baru terlihat setelah 48-72 jam kemudian."* (Hegar / IDAI, 2013 — 18 kata)
  - *"Sekitar 16% bayi dengan riwayat penyakit GER memperlihatkan gejala APSS."* (Hegar / IDAI, 2013 — 10 kata)
  - *"Therefore, the necessity of a challenge test after a short diagnostic elimination diet of 2-4 weeks is recommended as the cornerstone of the diagnosis."* (Vandenplas et al. / ESPGHAN, 2024 — 24 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Ajarkan orang tua bahwa gejala saluran cerna APSS bisa muncul lambat (48–72 jam) dan tumpang tindih dengan refluks/GER (~16% bayi dgn riwayat penyakit GER di artikel IDAI 2013), **NAMUN** tegaskan larangan *self-diagnosis* dan pantang susu berkepanjangan tanpa dokter! Evaluasi selalu memakai **uji eliminasi singkat 2–4 minggu + uji provokasi terukur** sesuai pedoman ESPGHAN 2024 & IDAI.

---

#### [M2-C04] Konstipasi Fungsional (*Stool Withholding*, *Early Satiety*, Penurunan Nafsu Makan & Risiko ISK)
- **Lesson Target:** `2.2`
- **Klaim Kurikulum Awal:** *"Kebiasaan menahan BAB (stool withholding) akibat pengalaman defekasi yang nyeri/keras menyebabkan penumpukan massa feses di kolon/rektum, memicu iritabilitas, penurunan nafsu makan, dan cepat kenyang (early satiety) yang biasanya mereda segera setelah feses besar berhasil dikeluarkan; konstipasi kronis juga meningkatkan risiko ISK."*
- **Sumber Primer:**
  1. Gibas-Dorna M, Piątek J — *Functional constipation in children – evaluation and management* — *Przegląd Gastroenterologiczny* (2014; 9(4):194–199; `PMC4178044`, PMID `25276249`)
  2. Tran DL, Sintusek P — *Functional constipation in children: What physicians should know* — *World J Gastroenterol* (2023; 29(8):1261–1288; `PMC10011959`, PMID `36925458`)
  3. Allen P, Setya A, Lawrence VN — *Pediatric Functional Constipation* — *StatPearls* / NCBI Bookshelf `NBK537037` (2024; PMID `30725722`)
  4. *(Pendukung lintas-lesson)* IAUI — *Panduan Tatalaksana Urologi Pediatrik di Indonesia Edisi 4* (2022, Bab 7 hal. 79 tentang BBD & konstipasi–ISK)
- **Source IDs:** `gibas-dorna-2014-constipation`, `tran-2023-functional-constipation`, `allen-2024-statpearls-constipation`, `iaui-2022-urologi-pediatrik`
- **URL:**
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC4178044/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC10011959/`
  - `https://www.ncbi.nlm.nih.gov/books/NBK537037/`
  - `https://iaui.or.id/uploads/guidelines/2022_Guideline_Urologi_Pediatrik_Indonesia_edisi_4.pdf`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified` *(dengan catatan akses parsial pada halaman web StatPearls `NBK537037` — lihat bawah; seluruh substansi klinis terverifikasi penuh dari full-text `PMC4178044`, `PMC10011959`, abstrak resmi `PMID 30725722`, dan PDF `IAUI 2022`)*
- **Kekuatan Bukti:** `edukasi_klinis` (tinjauan klinis komprehensif + kompilasi epidemiologi Rome IV) & `pedoman` (IAUI 2022 untuk kaitan BBD/konstipasi–ISK)
- **Detail Metodologi & Angka Asli:**
  - **Gibas-Dorna & Piątek (2014, `PMC4178044`):** 90–95% kasus konstipasi anak bersifat fungsional (hampir 30% kunjungan gastroenterologi anak). Pemicu tersering *habitual constipation / stool withholding* pada batita (paling sering usia **18–36 bulan**, saat *toilet/potty training*) adalah **pengalaman BAB yang nyeri/keras**. Lingkaran setan (*vicious circle*): menahan BAB → reabsorpsi air di mukosa rektum meningkat → feses makin keras → BAB berikutnya makin nyeri → anak makin menahan (postur khas: punggung melengkung, berjinjit, menggeliat, berjongkok di pojok) → memicu **distensi abdomen, rasa penuh berlebih pascamakan (*excessive postprandial fullness*), hilangnya nafsu makan (*loss of appetite*), enkopresis, mual/muntah, hingga pertambahan berat badan lambat**. Tabel I (kriteria **Rome III 2006**): gejala penyerta meliputi **iritabilitas, penurunan nafsu makan, dan/atau cepat kenyang (*early satiety*) yang segera menghilang setelah keluarnya feses besar**.
  - **Tran & Sintusek (2023, `PMC10011959`):**
    - Prevalensi gabungan global (*pooled prevalence*) konstipasi fungsional (kriteria **Rome IV**) = **14,4%** (95% CI: `11,2%–17,6%`), dengan Asia **6,2%** (95% CI: `1,3%–11%`); ~90% fungsional vs 10% organik.
    - **Pembaruan Kriteria Rome IV (2016, Tabel 2):** Durasi gejala dipersingkat dari 2 bulan (Rome III) menjadi **≥ 1 bulan** (`≥ 2` kriteria) demi deteksi dini; pada anak `< 4 tahun` mencakup: (1) BAB ≤ 2×/minggu, (2) riwayat retensi feses berlebih, (3) riwayat BAB nyeri/keras, (4) riwayat feses berdiameter besar, (5) massa feses besar di rektum, serta khusus anak sudah *toilet-trained*: (6) ≥ 1 episode inkontinensia fekal/minggu & (7) feses besar yang menyumbat kloset.
    - **Patofisiologi & Gejala:** *Stool withholding* merupakan mekanisme patofisiologi utama pada batita/anak kecil. Mencatat secara eksplisit **hilangnya nafsu makan (*appetite loss*)** serta bahwa **infeksi saluran kemih (ISK) dilaporkan pada proporsi signifikan anak dengan konstipasi dan inkontinensia fekal** (diperkuat IAUI 2022 Bab 7 hal. 79: *bladder and bowel dysfunction/BBD* adalah faktor risiko ISK dan pengobatan konstipasi penting untuk menurunkan kekambuhan ISK).
    - **Kaitan APSS–Konstipasi:** Mengutip ESPGHAN/NASPGHAN bahwa uji eliminasi–provokasi adalah baku emas untuk konstipasi refrakter yang dicurigai akibat APSS.
  - **Allen et al. (2024, `NBK537037` / `PMID 30725722`):** Abstrak resmi PubMed Book mengonfirmasi prevalensi global estimasi ~3% dan hingga **95%** konstipasi anak bersifat fungsional (tanpa kelainan organik), umum pada anak usia ≥1 tahun dan prasekolah. `[[PERLU VERIFIKASI: halaman web ncbi.nlm.nih.gov/books/NBK537037/ terhalang reCAPTCHA sehingga hanya abstrak resmi PubMed Book (PMID 30725722) yang dibaca langsung; verifikasi detail early satiety, stool withholding, dan ISK disandarkan penuh pada full-text PMC4178044, PMC10011959, dan IAUI 2022]]`.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Accompanying symptoms may include irritability, decreased appetite, and/or early satiety. The accompanying symptoms disappear immediately following passage of a large stool."* (Gibas-Dorna & Piątek, 2014, Tabel I — 21 kata)
  - *"Stool withholding behavior is the main pathophysiological mechanism especially in toddlers and young children."* (Tran & Sintusek, 2023 — 14 kata)
  - *"Furthermore, urinary tract infections have been reported in a significant number of children suffering from constipation and FI."* (Tran & Sintusek, 2023 — 18 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Gunakan **kriteria Rome IV (durasi ≥ 1 bulan)** — bukan lagi Rome III (2 bulan) — agar edukasi terkini. Jelaskan tanda postur *stool withholding* (berjinjit, menyilangkan kaki, bersembunyi di pojok) yang sering disalahartikan orang tua sebagai "sedang mengejan susah BAB", padahal anak justru **menahan BAB** karena trauma nyeri; jelaskan pula bahwa *soiling* (feses encer merembes) bisa menipu seperti diare (*overflow incontinence*) dan bahwa konstipasi kronis meningkatkan risiko ISK (BBD).

---

### Lesson 2.3 — GERD/Refluks & *Overfeeding* Susu

#### [M2-C05] GER Fisiologis vs GERD Pediatrik (*Feeding Refusal*, *Heartburn*, *Sandifer Syndrome*, Erosi Gigi, Anemia)
- **Lesson Target:** `2.3`
- **Klaim Kurikulum Awal:** *"Panduan klinis pediatrik mencantumkan penolakan makan (feeding refusal), sensasi terbakar/nyeri dada (heartburn), nyeri ulu hati, postur leher distonik (Sandifer syndrome), erosi gigi, dan anemia sebagai manifestasi klinis GERD pada bayi dan anak yang dapat memicu trauma makan."*
- **Sumber Primer:** Rosen R, Vandenplas Y, Singendonk M, Cabana M, DiLorenzo C, Gottrand F, Gupta S, Langendam M, Staiano A, Thapar N, Tipnis N, Tabbers M — *Pediatric Gastroesophageal Reflux Clinical Practice Guidelines: Joint Recommendations of the North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition and the European Society for Pediatric Gastroenterology, Hepatology, and Nutrition* — *J Pediatr Gastroenterol Nutr* (2018; 66(3):516–554; `PMC5958910`, PMID `29470322`)
- **Source IDs:** `rosen-2018-gerd-cpg`
- **URL:** `https://pmc.ncbi.nlm.nih.gov/articles/PMC5958910/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified`
- **Kekuatan Bukti:** `pedoman` (Pedoman Praktik Klinis Gabungan Internasional NASPGHAN & ESPGHAN berbasis GRADE)
- **Detail Metodologi & Angka Asli:**
  - **Definisi Inti (Tabel Definisi):**
    - **GER (*Gastroesophageal Reflux*):** naiknya isi lambung ke esofagus dengan atau tanpa regurgitasi (gumoh) dan muntah — fisiologis pada bayi sehat.
    - **GERD (*GER Disease*):** ketika GER menyebabkan **gejala yang mengganggu aktivitas harian (*troublesome symptoms*) dan/atau komplikasi** (misalnya esofagitis, striktur).
    - **Refractory GERD:** GERD yang tidak merespons terapi optimal setelah **8 minggu**.
  - **Tabel 1 (*Symptoms and signs that may be associated with GERD in infants and children 0–18 years old* — terverifikasi 100% verbatim):**
    - **Gejala Umum:** *Discomfort/Irritability°*, *Failure to Thrive*, ***Feeding refusal***, ***Dystonic neck posturing (Sandifer syndrome)***.
    - **Tanda Umum:** ***Dental erosion***, ***Anemia***.
    - **Gejala Saluran Cerna:** Regurgitasi berulang dgn/tanpa muntah pada anak lebih besar, ***Heartburn/chest pain\****, ***Epigastric pain\**** (nyeri ulu hati), *Hematemesis*, *Dysphagia/odynophagia*.
    - **Tanda Saluran Cerna:** *Esophagitis*, *Esophageal stricture*, *Barrett's esophagus*.
    - **Gejala/Tanda Jalan Napas:** *Wheezing*, *Stridor*, *Cough*, *Hoarseness*, *Apnea spells*, *BRUEs*, *Asthma*, *Recurrent pneumonia associated with aspiration*, *Recurrent otitis media*.
    - **Catatan Kaki Kritis Tabel 1:** (`*`) *Heartburn/chest pain* dan *epigastric pain* adalah gejala khas pada **anak yang lebih besar** (bukan bayi yang belum bisa melapor verbal); (`°`) **jika iritabilitas/nyeri berlebih adalah gejala tunggal, kecil kemungkinannya disebabkan oleh GERD**.
  - **Tanda Bahaya (*Red Flags* — Tabel 2) yang mengarah ke diagnosis SELAIN GERD:** Penurunan BB, letargi, demam, disuria (curiga ISK!), onset regurgitasi/muntah baru muncul `> 6 bulan` atau menetap/memburuk `> 12–18 bulan`, muntah proyektil persisten (curiga stenosis pilorus `< 2 bln`), muntah hijau/empedu (*bilious*), muntah malam hari / ubun-ubun menonjol, hematemesis, diare kronis, perdarahan rektum.
  - **Rekomendasi Non-Farmakologi Kunci (Pertanyaan 4):** Hindari *overfeeding* dengan menyesuaikan volume dan frekuensi menyusu/makan sesuai usia dan berat badan; **uji eliminasi protein susu sapi 2–4 minggu** (formula terhidrolisis ekstensif / diet bebas susu ibu menyusui) direkomendasikan pada bayi dengan gejala GERD yang tidak membaik dengan modifikasi makan **SEBELUM** pemberian obat penekan asam (PPI/H2RA).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"GERD: when GER leads to troublesome symptoms that affect daily functioning and/or complications."* (Rosen et al. / NASPGHAN & ESPGHAN, 2018 — 13 kata)
  - *"If excessive irritability and pain is the single manifestation, it is unlikely to be related to GERD"* (Rosen et al. / NASPGHAN & ESPGHAN, 2018, Tabel 1 — 17 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Bedakan tegas **gumoh fisiologis (*happy spitter* / GER)** yang berat badannya naik baik dan tidak kesakitan vs **GERD patologis** (menolak makan, melengkungkan punggung/leher [*Sandifer syndrome*], gagal tumbuh, erosi gigi, anemia, nyeri ulu hati/*heartburn* pada anak lebih besar). Tekankan juga alur klinis NASPGHAN/ESPGHAN 2018: jangan buru-buru memberi obat asam lambung tanpa evaluasi dokter — koreksi *overfeeding* dan singkirkan APSS terlebih dulu!

---

#### [M2-C06] Begah, Kembung & *Overfeeding* Susu (Zat Besi Rendah, Batas Harian, Risiko ADB)
- **Lesson Target:** `2.3`
- **Klaim Kurikulum Awal:** *"Susu sapi mengandung sedikit zat besi dengan penyerapan rendah; konsumsi susu berlebih di atas batas harian (16–24 oz/hari menurut AAP atau 500–600 ml/hari menurut IDAI) memenuhi kapasitas lambung kecil batita, menekan rasa lapar untuk makanan padat, dan menjadi faktor risiko utama ADB."*
- **Sumber Primer:**
  1. Centers for Disease Control and Prevention (CDC / NCCDPHP) — *Iron — Infant and Toddler Nutrition* (diperbarui 14 April 2026)
  2. Centers for Disease Control and Prevention (CDC / NCCDPHP) — *Cow's Milk and Milk Alternatives — Infant and Toddler Nutrition* (diperbarui 16 April 2026)
  3. National Academies of Sciences, Engineering, and Medicine (NASEM) — *Feeding Infants and Children from Birth to 24 Months: Appendix B Abstracted Recommendations* (`NBK561318`, 2020 — terverifikasi di Modul 1 sebagai `nasem-2020-feeding`)
  4. Baker RD, Greer FR, AAP Committee on Nutrition — *Diagnosis and Prevention of Iron Deficiency and Iron-Deficiency Anemia in Infants and Young Children (0–3 Years of Age)* — *Pediatrics* (2010; 126(5):1040–1050; PMID `20923825`)
  5. *(Lintas-lesson terverifikasi)* IDAI — *GTM pada Batita* (2015, `idai-2015-gtm`), *ADB pada Bayi dan Anak* (2013, `idai-2013-adb`), *Anemia Kekurangan Zat Besi* (2016, `idai-2016-adb`)
- **Source IDs:** `cdc-2026-iron`, `cdc-2026-cows-milk`, `nasem-2020-feeding`, `aap-2010-iron-deficiency`, `idai-2015-gtm`, `idai-2013-adb`, `idai-2016-adb`
- **URL:**
  - `https://www.cdc.gov/infant-toddler-nutrition/vitamins-minerals/iron.html`
  - `https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/cows-milk-and-milk-alternatives.html`
  - `https://www.ncbi.nlm.nih.gov/sites/books/NBK561318/`
  - `https://pubmed.ncbi.nlm.nih.gov/20923825/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (klaim klinis akurat, namun ada **koreksi atribusi halaman CDC**: `iron.html` tidak memuat topik susu sapi atau batas harian — topik susu sapi ada di halaman pasangan `cows-milk-and-milk-alternatives.html`, sedangkan angka volume batas susu berasal dari `NBK561318` & IDAI)
- **Kekuatan Bukti:** `pedoman` (NASEM 2020 mengompilasi AAP/RWJF-HER/ESPGHAN; AAP Clinical Report 2010) + `edukasi_klinis` (CDC 2026; IDAI 2013, 2015, 2016)
- **Detail Metodologi & Angka Asli:**
  - **CDC — *Iron* (diperbarui 14 April 2026, diverifikasi langsung dari HTML):** Menjelaskan fungsi besi (oksigenasi sel darah merah, sel otot, perkembangan otak, imunitas), risiko ADB (dapat memicu kesulitan belajar), sumber besi **heme** (daging merah, ikan/seafood, unggas, telur — lebih mudah diserap) vs **non-heme** (sereal fortifikasi, tahu, kacang-kacangan, sayuran hijau — penyerapan dibantu vitamin C), formula bayi standar terfortifikasi besi (`12 mg/L`) memenuhi kebutuhan 12 bulan pertama, dan anjuran **skrining anemia sekitar usia 12 bulan**. **Catatan:** Halaman ini **tidak** mencantumkan susu sapi atau batas volume susu.
  - **CDC — *Cow's Milk and Milk Alternatives* (diperbarui 16 April 2026, diverifikasi langsung dari HTML):**
    - Susu sapi utuh (*whole cow's milk*) **baru boleh diperkenalkan pada usia 12 bulan (bukan sebelumnya)**; di bawah 12 bulan susu sapi berisiko memicu **perdarahan usus (*intestinal bleeding*)**, membebani ginjal (protein & mineral berlebih), dan tidak memiliki keseimbangan gizi yang tepat bagi bayi.
    - Usia **12–23 bulan** membutuhkan sekitar **2 porsi produk susu (*dairy*) per hari** (susu sapi utuh pasteurisasi polos tanpa gula, yogurt *full-fat*, keju) — **bukan pengganti makanan padat**.
    - Minum terlalu banyak susu sapi membuat batita **tidak lapar untuk makanan lain yang kaya nutrisi penting**, dan para ahli menyebut terlalu banyak susu sapi dapat **menyulitkan tubuh anak menyerap zat besi dari makanan**.
  - **Cross-Reference Matriks Volume Harian (Terverifikasi di M1 `NBK561318` & IDAI 2015):**
    - `< 12 bulan`: **tidak diberikan susu sapi murni** sebagai minuman utama (CDC 2026, AAP/RWJF-HER 2019, ESPGHAN 2014).
    - `≥ 12 bulan` (batita): **RWJF-HER/AAP (Lott et al., 2019 dalam `NBK561318`)** `16–24 fl oz/hari` (`~473–710 mL/hari`) disesuaikan asupan padat; **RWJF-HER (Pérez-Escamilla et al., 2017)** maks `16 fl oz/hari` (`~473 mL/hari`); **ESPGHAN (Domellöf et al., 2014)** `< 500 mL/hari`; **IDAI (2015)** `500–600 mL/hari` (2–3×/hari).
  - **IDAI (2013 & 2016) & AAP (Baker & Greer, 2010, PMID `20923825`):** IDAI secara eksplisit mencantumkan **"minum susu murni berlebih"** sebagai penyebab ADB pada anak usia 1–2 tahun dan 2–5 tahun, serta menyebut susu sebagai salah satu penghambat absorpsi zat besi (bersama teh/tanin, fitat, fosfat). AAP (2010) menegaskan defisiensi besi tanpa anemia maupun ADB pada usia 0–3 tahun berisiko berdampak jangka panjang pada neuroperkembangan.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"If your child drinks too much cow's milk, they may not be hungry for other foods with important nutrients."* (CDC, 2026 — 19 kata)
  - *"Infants and children with iron deficiency anemia may develop learning difficulties."* (CDC, 2026 — 11 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Pastikan sitasi di MDX membedakan `cdc-2026-iron` (peran besi, heme vs non-heme, skrining 12 bln) dan `cdc-2026-cows-milk` (larangan susu sapi `< 12 bln`, ~2 porsi dairy 12–23 bln, penggeseran nafsu makan & hambatan absorpsi besi), lalu gunakan matriks angka volume yang **100% konsisten dengan Modul 1 (`M1-C05`)** agar tidak pernah ada angka saling bertabrakan antar-modul!

---

### Lesson 2.4 — ISK/Fimosis & Laringomalasia

#### [M2-C07] ISK Samar pada Bayi 1 Bulan–1 Tahun (IDAI) & Fimosis Primer + Sirkumsisi (IAUI 2022 Edisi 4)
- **Lesson Target:** `2.4`
- **Klaim Kurikulum Awal:**
  - *"Pada usia 1 bulan–1 tahun, ISK sering hadir tanpa keluhan khas berkemih, melainkan berupa demam, cengeng, nafsu makan berkurang, muntah, diare, penurunan berat badan, hingga gagal tumbuh."*
  - *"Fimosis primer yang disertai komplikasi ISK berulang dan/atau kelainan saluran kemih direkomendasikan untuk evaluasi urologi pediatrik dan tindakan sirkumsisi."*
- **Sumber Primer:**
  1. Sudung O. Pardede — *Infeksi Saluran Kemih pada Anak* — IDAI (2015, dimuat Kompas Klasika 27 Mei 2012)
  2. Ikatan Ahli Urologi Indonesia (IAUI; Editor: Rodjani A, Wahyudi I, Renaldo J; Ketua Tim Penyusun: Irfan Wahyudi; Penulis Bab 7: Gede Wirya Kusuma Duarsa & Yonas Immanuel Hutasoit; Penulis Bab 16: Besut Daryanto & Pradana Nurhadi) — *Panduan Tatalaksana Urologi Pediatrik di Indonesia Edisi Keempat* (2022, ISBN 978-623-95636-8-4, Bab 7 hal. 70–81 & Bab 16 hal. 178–183)
- **Source IDs:** `idai-2015-isk`, `iaui-2022-urologi-pediatrik`
- **URL:**
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/infeksi-saluran-kemih-pada-anak-2`
  - `https://iaui.or.id/uploads/guidelines/2022_Guideline_Urologi_Pediatrik_Indonesia_edisi_4.pdf`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified`
- **Kekuatan Bukti:** `pedoman` (Pedoman Nasional IAUI Edisi 4 Tahun 2022 berbasis adaptasi EAU 2021 / AUA 2021 / modifikasi GRADE) + `edukasi_klinis` (IDAI 2015)
- **Detail Metodologi & Angka Asli:**
  - **IDAI (Pardede, 09.07.2015):**
    - Penyebab tersering ISK anak adalah *Escherichia coli* (**60–80%**).
    - **Gejala berdasarkan usia (terverifikasi 100%):**
      - *Neonatus:* apatis, kesulitan minum, tampak kuning, gagal tumbuh, muntah, diare, hipotermia/demam.
      - ***Bayi 1 bulan–1 tahun:*** **demam, penurunan berat badan, gagal tumbuh, nafsu makan berkurang, cengeng, tampak kuning, kolik, muntah, dan diare** (tanpa keluhan lokal berkemih khas seperti nyeri kencing/anyang-anyangan yang baru jelas pada anak lebih besar).
    - Diagnosis dipastikan melalui **urinalisis dan biakan air kemih (kultur urine)**; kelainan yang mempermudah ISK antara lain **fimosis (kulup menyempit)**, kelainan muara saluran kemih, batu saluran kemih, hidronefrosis, pelebaran saluran kemih (evaluasi dengan USG/pencitraan).
  - **IAUI Edisi 4 (2022 — diverifikasi langsung dari PDF 268 halaman):**
    - **Bab 7 ISK pada Anak (hal. 71, 79, 81):**
      - Bayi dan anak dapat menunjukkan gejala nonspesifik: **nafsu makan yang buruk, gagal tumbuh, lesu, rewel, muntah, atau diare** (hal. 71).
      - Fimosis adalah salah satu faktor risiko ISK anak; krim steroid menurunkan ISK berulang pada fimosis; **sirkumsisi dapat mencegah ISK berulang sebesar 10% pada anak dengan ISK berulang dan hidronefrosis** (hal. 79).
      - Eksklusi *bladder and bowel dysfunction* (BBD/konstipasi) direkomendasikan **Kuat (LE 3)** pada anak dengan demam & ISK berulang (hal. 79 & 81).
      - Rekomendasi **Kuat (LE 2a)**: sirkumsisi preventif pada pasien VUR dan hidronefrosis kongenital lainnya; kultur urine diambil via kateterisasi buli atau aspirasi suprapubis (bukan kantong plastik pada anak yang sudah bisa berkemih mandiri karena positif palsu tinggi).
    - **Bab 16 Fimosis, Parafimosis dan Sirkumsisi (hal. 178–183):**
      - Definisi: **fimosis primer (fisiologis)** = tanpa skar; **fimosis sekunder (patologis)** = akibat skar (misalnya *balanitis xerotica obliterans* [BXO]).
      - Epidemiologi normal: pada akhir tahun pertama kehidupan, retraksi preputium di belakang sulkus glandularis terjadi pada **~50% anak laki-laki**, meningkat menjadi **~89% pada usia 3 tahun**; insiden fimosis turun menjadi **8% pada usia 6–7 tahun** dan **1% pada usia 16–18 tahun** (hal. 178).
      - **Rekomendasi Utama (Tabel hal. 182):**
        1. Tawarkan salep/krim kortikosteroid (0,05–0,1% 2×/hari selama 4–8 minggu; keberhasilan **>80%**) sebagai lini pertama fimosis primer simtomatik; bila tidak berhasil → sirkumsisi (**LE 1b, Rating Kekuatan: Kuat**).
        2. **Fimosis primer dengan komplikasi infeksi saluran kemih berulang dan/atau kelainan saluran kemih dilakukan sirkumsisi** (**LE 2b, Rating Kekuatan: Kuat**). *(Di narasi hal. 181: pada kasus dengan komplikasi seperti ISK berulang atau ballooning kulit preputium saat miksi, sirkumsisi segera dilakukan tanpa memperhitungkan usia pasien.)*
        3. Fimosis sekunder dengan *lichen sclerosus* atau skar dilakukan sirkumsisi (**LE 2b, Kuat**).
        4. Hindari retraksi adhesi preputium asimtomatik (**LE 2b, Lemah**; hal. 179 mengingatkan retraksi berlebihan harus dicegah agar tidak memicu sikatrik/parafimosis).
        5. **Kontraindikasi sirkumsisi (hal. 181):** infeksi lokal akut dan anomali kongenital penis terutama **hipospadia** atau ***buried penis***.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Pada bayi usia satu bulan sampai satu tahun, gejala klinis dapat berupa demam, penurunan berat badan, gagal tumbuh, nafsu makan berkurang, cengeng..."* (Pardede / IDAI, 2015 — 22 kata)
  - *"Fimosis primer dengan komplikasi infeksi saluran kemih berulang dan/ atau kelainan saluran kemih dilakukan sirkumsisi."* (IAUI, 2022, Bab 16 hal. 182 — 15 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Jelaskan mengapa ISK sering terlewat sebagai pemicu GTM pada bayi 1–12 bulan (gejala samar tanpa nyeri kencing, butuh urinalisis + kultur urine sesuai anjuran dokter — jangan asal pakai kantong urine tanpa arahan karena kontaminasi tinggi). Pada bahasan fimosis, **wajib tenangkan orang tua**: kulup bayi yang belum bisa ditarik saat usia <1–3 tahun umumnya **fisiologis (normal)** dan **JANGAN ditarik paksa**; konsultasi dokter/urologi anak diperlukan bila ada *ballooning* saat pipis, infeksi kulup berulang, ISK berulang, atau kelainan saluran kemih.

---

#### [M2-C08] Laringomalasia, Disfungsi Menelan & *Silent Aspiration*
- **Lesson Target:** `2.4`
- **Klaim Kurikulum Awal:** *"Anomali laring tersering penyebab stridor pada bayi; mengganggu koordinasi hisap–telan–napas sehingga bayi cepat lelah dan memprioritaskan bernapas dibanding makan. Studi retrospektif pada 142 pasien laringomalasia dengan keluhan napas/makan berulang menemukan 90,1% mengalami disfungsi menelan dan 42,3% mengalami aspirasi (98,3% berupa silent aspiration)."*
- **Sumber Primer:**
  1. Irace AL, Dombrowski ND, Kawai K, Watters K, Choi S, Perez J, Dodrill P, Hernandez K, Rahbar R — *Evaluation of Aspiration in Infants With Laryngomalacia and Recurrent Respiratory and Feeding Difficulties* — *JAMA Otolaryngol Head Neck Surg* (2019; 145(2):146–151; PMID `30589926`)
  2. Klinginsmith M, Winters R, Goldman J — *Laryngomalacia* — *StatPearls* / NCBI Bookshelf `NBK544266` (2024; PMID `31334986`)
- **Source IDs:** `irace-2019-laryngomalacia-aspiration`, `klinginsmith-2024-statpearls-laryngomalacia`
- **URL:**
  - `https://pubmed.ncbi.nlm.nih.gov/30589926/`
  - `https://www.ncbi.nlm.nih.gov/books/NBK544266/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified` *(seluruh angka primer 100% eksak; dengan catatan kalibrasi ketat bahwa `n = 142` adalah subkelompok rujukan tersier bergejala berulang dan catatan akses parsial reCAPTCHA pada halaman web StatPearls `NBK544266`)*
- **Kekuatan Bukti:** `observasional` (tinjauan rekam medis retrospektif pusat rujukan tersier — Irace et al., 2019) + `edukasi_klinis` (StatPearls 2024)
- **Detail Metodologi & Angka Asli:**
  - **Irace et al. (2019, PMID `30589926`):**
    - **Desain & Populasi:** Tinjauan rekam medis retrospektif di RS anak rujukan tersier (Boston Children's Hospital) pada periode 1 Jan–31 Des 2015. Dari total **395 pasien** yang didiagnosis laringomalasia pada 2015, sebanyak **`n = 142` pasien (35,9%)** mengalami keluhan napas dan/atau kesulitan makan berulang sehingga dirujuk menjalani pemeriksaan ***modified barium swallow* (MBS)**.
    - **Demografi `n = 142`:** `92` laki-laki (`64,8%`); median usia saat MBS = **7,9 bulan** (IQR `3,2–20,5` bulan).
    - **Hasil Eksak (100% cocok dengan kurikulum):**
      - Disfungsi menelan (*swallowing dysfunction*) pada MBS: **128 / 142 pasien (90,1%)**.
      - Aspirasi teridentifikasi: **60 / 142 pasien (42,3%)**.
      - ***Silent aspiration*** (aspirasi tanpa refleks batuk tampak): **59 / 60 pasien aspirasi (98,3%)**!
    - **Faktor Risiko Tambahan yang Bermakna untuk MBS Abnormal:** Kelahiran prematur (`RD 15%`, 95% CI `5%–25%`), epilepsi/kejang (`RD 11%`, 95% CI `5%–17%`), dan *laryngeal cleft* (`RD 8%`, 95% CI `3%–13%`).
  - **Klinginsmith, Winters & Goldman (2024, `NBK544266` / `PMID 31334986`):** Abstrak resmi PubMed Book mengonfirmasi bahwa laringomalasia adalah **penyebab tersering *stridor* pada bayi**, berada dalam spektrum keparahan: laringomalasia ringan terisolasi umumnya cukup observasi (*watchful waiting*), sedangkan **laringomalasia berat meningkatkan kerja napas (*work of breathing*) sedemikian rupa sehingga sebagian besar asupan kalori terkuras untuk bernapas dan bayi mengalami gagal tumbuh (*fails to thrive*)** yang memerlukan intervensi bedah. `[[PERLU VERIFIKASI: halaman web ncbi.nlm.nih.gov/books/NBK544266/ terhalang reCAPTCHA sehingga hanya abstrak resmi PubMed Book (PMID 31334986) yang dibaca langsung; verifikasi detail disfungsi menelan & silent aspiration disandarkan penuh pada abstrak resmi JAMA Otolaryngol (PMID 30589926)]]`.
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - *"Among these patients, 128 (90.1%) had swallowing dysfunction documented during the MBS study. Aspiration was identified in 60 patients (42.3%)..."* (Irace et al., 2019 — 21 kata)
  - *"Laryngomalacia ranks as the most prevalent cause of infant stridor."* (Klinginsmith et al. / StatPearls, 2024 — 10 kata)
- **Catatan Kalibrasi untuk Penulis & Video:** Jelaskan dengan sangat tenang dan akurat: (1) tidak semua bayi dengan napas berbunyi (*stridor*) ringan mengalami aspirasi — mayoritas laringomalasia ringan membaik seiring tumbuh dengan pemantauan dokter; (2) **NAMUN**, bila bayi dengan laringomalasia mengalami **kesulitan makan/napas berulang, cepat lelah saat menyusu/makan, atau berat badan seret**, evaluasi THT/disfagia (termasuk *modified barium swallow*) sangat krusial karena pada kelompok bergejala berulang (`n = 142`, Irace 2019), **42,3% mengalami aspirasi dan 98,3% di antaranya bersifat *silent* (tanpa batuk!)** sehingga sangat mudah luput di rumah.

---

## Ringkasan Audit Teknis & Item `[[PERLU VERIFIKASI]]`

1. **`NBK537037` (*Pediatric Functional Constipation*, StatPearls 2024) & `NBK544266` (*Laryngomalacia*, StatPearls 2024):** Halaman web `ncbi.nlm.nih.gov/books/...` menerapkan gerbang *reCAPTCHA* saat diakses otomatis, sehingga sesuai kontrak kredibilitas **tidak dilakukan *bypass***; verifikasi langsung dilakukan terhadap entri resmi **NCBI PubMed Book (`PMID 30725722` & `PMID 31334986`)** via API resmi NCBI E-utilities, dan seluruh detail mekanisme/angka klinis diverifikasi penuh dari teks lengkap artikel primer (`PMC4178044`, `PMC10011959`, `IAUI 2022`, dan `PMID 30589926`).
2. **`PMC6807358` (Dogan et al., 2013):** File XML PMC dari Wiley hanya memuat metadata & abstrak lengkap tanpa tubuh teks penuh; nilai `n`, rentang usia, intervensi 3 bulan, dan seluruh nilai `p` (`p = 0,019`, `p = 0,000`, `p = 0,038`, `p = 0,008`) terverifikasi 100% dari abstrak resmi, sedangkan nilai numerik mean ± SD mentah dari tabel bodi tidak dicantumkan agar tidak mengarang.
3. **Catatan Kualitas Data Nasional Kemenkes RI:** Saat menyusun tabel perbandingan SKI 2023 (`23,8%`) vs Riskesdas 2018 (`38,5%`) vs SKRT 2001 (`48,1%` balita / `64,8%` bayi 6–12 bln), penulis wajib menuliskan catatan kaki perubahan batas Hb WHO 2024 pada SKI 2023 (`< 10,5 g/dL` untuk 6–23 bln) serta perbedaan cakupan pengukuran (anemia semua penyebab berdasarkan Hb vs ADB).

---

## Blok Bibliografi JSON (`CourseSource` — Siap Digabung ke `research/bibliography.json`)

> Catatan: `idai-2015-gtm` dan `nasem-2020-feeding` sudah ada di `research/bibliography.json` dari Modul 1 sehingga **tidak diduplikasi** di array 21 sumber baru berikut (cukup direferensikan lewat `id`-nya pada frontmatter Lesson `2.3`). Seluruh nilai `evidence_type` mematuhi skema `CourseSource` pada `lib/curriculum.ts` (`"pedoman" | "systematic_review" | "rct" | "kohort" | "observasional" | "edukasi_klinis"`).

```json
[
  {
    "id": "idai-2013-adb",
    "title": "Anemia Defisiensi Besi pada Bayi dan Anak",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — Endang Windiastuti",
    "year": 2013,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/anemia-defisiensi-besi-pada-bayi-dan-anak",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "idai-2016-adb",
    "title": "Anemia Kekurangan Zat Besi",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — Rini Purnamasari (Reviewer: Hikari Ambara Sjakti)",
    "year": 2016,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/anemia-kekurangan-zat-besi",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "kemenkes-2019-riskesdas-2018",
    "title": "Laporan Nasional Riskesdas 2018",
    "publisher": "Badan Penelitian dan Pengembangan Kesehatan, Kementerian Kesehatan RI (ISBN 978-602-373-118-3)",
    "year": 2019,
    "url": "https://repository.badankebijakan.kemkes.go.id/id/eprint/3514/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  },
  {
    "id": "kemenkes-2024-ski-2023",
    "title": "Survei Kesehatan Indonesia (SKI) 2023 dalam Angka",
    "publisher": "Badan Kebijakan Pembangunan Kesehatan (BKPK), Kementerian Kesehatan RI",
    "year": 2024,
    "url": "https://repository.badankebijakan.kemkes.go.id/id/eprint/5539/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  },
  {
    "id": "kucuk-2019-ghrelin-ida",
    "title": "The effect of therapy on plasma ghrelin and leptin levels, and appetite in children with iron deficiency anemia",
    "publisher": "Journal of Pediatric Endocrinology & Metabolism (Kucuk N, Orbak Z, Karakelloglu C, Akcay F; 32(3):275-280)",
    "year": 2019,
    "url": "https://pubmed.ncbi.nlm.nih.gov/30796846/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "kohort"
  },
  {
    "id": "dogan-2013-hepcidin-ghrelin-ida",
    "title": "Increased serum hepcidin and ghrelin levels in children treated for iron deficiency anemia",
    "publisher": "Journal of Clinical Laboratory Analysis / PMC6807358 (Dogan A, Alioglu B, Dindar N, Dallar Y; 27(1):81-85)",
    "year": 2013,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6807358/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "kohort"
  },
  {
    "id": "ghrayeb-2020-ghrelin-ida-adults",
    "title": "Appetite and ghrelin levels in iron deficiency anemia and the effect of parenteral iron therapy: A longitudinal study",
    "publisher": "PLoS One / PMC7272047 (Ghrayeb H, Elias M, Nashashibi J, et al.; 15(6):e0234209)",
    "year": 2020,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7272047/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "kohort"
  },
  {
    "id": "idai-2013-apss-saluran-cerna",
    "title": "Mengenal Gejala Saluran Cerna akibat Alergi Protein Susu Sapi",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — Badriul Hegar",
    "year": 2013,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/mengenal-gejala-saluran-cerna-akibat-alergi-protein-susu-sapi",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "idai-2013-apss-anak",
    "title": "Mengenali Alergi Susu Sapi pada Anak",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — Dr. Badriul Hegar, PhD, SpA(K)",
    "year": 2013,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/mengenali-alergi-susu-sapi-pada-anak",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "espghan-2024-cma",
    "title": "An ESPGHAN Position Paper on the Diagnosis, Management, and Prevention of Cow's Milk Allergy",
    "publisher": "Journal of Pediatric Gastroenterology and Nutrition (Vandenplas Y, Broekaert I, Domellöf M, et al.; 78(2):386-413; PMID 38374567)",
    "year": 2024,
    "url": "https://pubmed.ncbi.nlm.nih.gov/38374567/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "gibas-dorna-2014-constipation",
    "title": "Functional constipation in children – evaluation and management",
    "publisher": "Przegląd Gastroenterologiczny / PMC4178044 (Gibas-Dorna M, Piątek J; 9(4):194-199)",
    "year": 2014,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4178044/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "tran-2023-functional-constipation",
    "title": "Functional constipation in children: What physicians should know",
    "publisher": "World Journal of Gastroenterology / PMC10011959 (Tran DL, Sintusek P; 29(8):1261-1288)",
    "year": 2023,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10011959/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "allen-2024-statpearls-constipation",
    "title": "Pediatric Functional Constipation",
    "publisher": "StatPearls / NCBI Bookshelf NBK537037 (Allen P, Setya A, Lawrence VN; PMID 30725722)",
    "year": 2024,
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK537037/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "rosen-2018-gerd-cpg",
    "title": "Pediatric Gastroesophageal Reflux Clinical Practice Guidelines: Joint Recommendations of the NASPGHAN and ESPGHAN",
    "publisher": "Journal of Pediatric Gastroenterology and Nutrition / PMC5958910 (Rosen R, Vandenplas Y, Singendonk M, et al.; 66(3):516-554)",
    "year": 2018,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5958910/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "cdc-2026-iron",
    "title": "Iron — Infant and Toddler Nutrition",
    "publisher": "Centers for Disease Control and Prevention (CDC / NCCDPHP)",
    "year": 2026,
    "url": "https://www.cdc.gov/infant-toddler-nutrition/vitamins-minerals/iron.html",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "cdc-2026-cows-milk",
    "title": "Cow's Milk and Milk Alternatives — Infant and Toddler Nutrition",
    "publisher": "Centers for Disease Control and Prevention (CDC / NCCDPHP)",
    "year": 2026,
    "url": "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/cows-milk-and-milk-alternatives.html",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "aap-2010-iron-deficiency",
    "title": "Diagnosis and Prevention of Iron Deficiency and Iron-Deficiency Anemia in Infants and Young Children (0–3 Years of Age)",
    "publisher": "Pediatrics / AAP Committee on Nutrition (Baker RD, Greer FR; 126(5):1040-1050; PMID 20923825)",
    "year": 2010,
    "url": "https://pubmed.ncbi.nlm.nih.gov/20923825/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "idai-2015-isk",
    "title": "Infeksi Saluran Kemih pada Anak",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — Sudung O. Pardede",
    "year": 2015,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/infeksi-saluran-kemih-pada-anak-2",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "iaui-2022-urologi-pediatrik",
    "title": "Panduan Tatalaksana Urologi Pediatrik di Indonesia Edisi Keempat",
    "publisher": "Ikatan Ahli Urologi Indonesia (IAUI; Editor: Rodjani A, Wahyudi I, Renaldo J; ISBN 978-623-95636-8-4)",
    "year": 2022,
    "url": "https://iaui.or.id/uploads/guidelines/2022_Guideline_Urologi_Pediatrik_Indonesia_edisi_4.pdf",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "irace-2019-laryngomalacia-aspiration",
    "title": "Evaluation of Aspiration in Infants With Laryngomalacia and Recurrent Respiratory and Feeding Difficulties",
    "publisher": "JAMA Otolaryngology–Head & Neck Surgery (Irace AL, Dombrowski ND, Kawai K, et al.; 145(2):146-151; PMID 30589926)",
    "year": 2019,
    "url": "https://pubmed.ncbi.nlm.nih.gov/30589926/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  },
  {
    "id": "klinginsmith-2024-statpearls-laryngomalacia",
    "title": "Laryngomalacia",
    "publisher": "StatPearls / NCBI Bookshelf NBK544266 (Klinginsmith M, Winters R, Goldman J; PMID 31334986)",
    "year": 2024,
    "url": "https://www.ncbi.nlm.nih.gov/books/NBK544266/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  }
]
```


---

# Bukti Ilmiah Terverifikasi — Modul 2 Bagian B (Lesson 2.5 – 2.8)

- **Modul:** Modul 2 — Membedah Akar Masalah (Bagian B: 11 Pemicu Non-Medis, *Self-Regulation*, Klasifikasi Klinis & Oromotor/Gigi)
- **Lesson Cakupan:** `2.5` (`M2-C09`), `2.6` (`M2-C10` — **PRIORITAS 4.3**), `2.7` (`M2-C11`), `2.8` (`M2-C12`)
- **Tanggal Verifikasi:** `2026-12-09`
- **Cakupan Sumber:** **21 sumber terverifikasi langsung** (4 sumber *reused* dari Modul 1 di `research/bibliography.json` + **17 sumber baru** pada blok JSON di bagian akhir dokumen ini).
- **Ringkasan Status Klaim:**
  - `verified`: **0 klaim utuh tanpa catatan** (setiap kelompok klaim memiliki minimal 1 temuan kalibrasi penting dari audit teks penuh!)
  - `verified_with_correction`: **4 klaim (`M2-C09`, `M2-C10`, `M2-C11`, `M2-C12`)** — seluruh URL & ID PubMed/PMC **100% valid dan cocok topik**, tetapi ditemukan beberapa koreksi metodologi, kalibrasi definisi luaran, perbedaan angka tabel vs teks di jurnal asal, dan batas interpretasi klinis yang **wajib** dipatuhi penulis MDX dan pembuat video.
  - `[[PERLU VERIFIKASI]]`: **1 sub-klaim minor** di dalam `M2-C09` (penggunaan spesifik istilah *"bumbu aromatik"* yang tidak terdapat di artikel IDAI 2020 maupun halaman MPASI IDAI; diusulkan dibingkai jujur sebagai praktik kuliner MPASI Nusantara atau dilengkapi sumber primer Buku KIA/pedoman gizi Kemenkes bila ingin disitasi resmi).

> **Aturan Keras Fase 2 & Fase 3:** Penulis MDX Lesson `2.5–2.8` dan pembuat video HyperFrames **HANYA BOLEH** memakai angka, rentang usia, istilah luaran, kutipan, dan `source.id` yang telah diverifikasi dan dikalibrasi pada dokumen ini.

---

## Ringkasan Cepat 7 Kalibrasi Kritis (Modul 2 Bagian B)

1. **`M2-C10` (PRIORITAS 4.3 — RCT *Recipe 4 Success*, `PMC7780956`, `d = 0,95; p < 0,001`):**
   - Angka **`d = 0,95; P < 0,001` (IK 95%: `0,43–1,45`)** memang **100% asli** (Nix et al., *Pediatrics* 2021; `n = 73` terdaftar, `n = 66` selesai; batita **18–36 bulan** peserta *Early Head Start* berpenghasilan rendah di AS; 10 sesi persiapan makanan terstruktur mingguan).
   - **Koreksi wajib:** Luaran `d = 0,95` mengukur **komposit *self-regulation* perilaku umum** (*snack delay* menunggu permen M&M + *task orientation* + regulasi emosi/perilaku ITSEA), **BUKAN** pengukuran langsung sinyal lapar–kenyang fisiologis! RCT yang sama juga menghasilkan efek besar pada **praktik *responsive feeding* orang tua (`d = 0,87; P < 0,002`)** dan efek sedang pada **kebiasaan makan sehat batita (`d = 0,57; P < 0,03`)** serta ***sensitive scaffolding* (`d = 0,58; P < 0,04`)**. Desainnya pra–pasca tanpa tindak lanjut jangka panjang dan ditujukan untuk pencegahan obesitas anak (bukan uji klinis anak GTM gagal tumbuh).
2. **`M2-C09` (Diemut/*Pocketing* — `PMC8585681` Wilson et al., 2021):**
   - `PMC8585681` adalah *scoping review* dari **21 studi** intervensi sensorimotor oral untuk **disfungsi mengunyah pediatrik** di mana **52% (11/21) menargetkan anak *cerebral palsy*** dan hanya **1 studi kasus (`n = 1`)** pada anak berkembang tipikal.
   - **Koreksi wajib:** Kata *"pocketing"* maupun *"tekstur renyah/kontras"* muncul **0 kali** di `PMC8585681`! Artikel hanya mendefinisikan kategori modifikasi konsistensi (`CONS`) dan menegaskan **belum ada pedoman konsensus berbasis bukti kuat** untuk intervensi sensorimotor oral. Sajikan saran variasi tekstur pada anak sehat yang mengemut sebagai strategi praktis/evaluasi kesiapan naik tekstur (bukan klaim "terbukti secara klinis mengatasi *pocketing* menurut `PMC8585681`").
3. **`M2-C09` (Sensory Play — Coulthard et al., 2018, PMID `29017905`):**
   - Pilot RCT (`n = 100` direkrut, `n = 83` selesai; usia **18 bulan–4 tahun**; 5 minggu) ini **HANYA mengukur penerimaan & kesenangan makan BUAH** (bukan sayur, dan tidak menguji penurunan skor *food neophobia* sebagai luaran intervensi — hubungan ketidaksukaan *messy play* dengan *food neophobia* hanyalah latar belakang studi korelasional terdahulu).
4. **`M2-C09` (Rasa MPASI Hambar — IDAI 2020 & AAPD 2025):**
   - Artikel IDAI (2020) memverifikasi kebutuhan **lemak (30–45% total kalori)** dan anjuran **memvariasikan penampilan/rasa menu** untuk kesulitan makan anak 1–3 tahun, tetapi **tidak mencantumkan frasa "bumbu aromatik"** (ditandai `[[PERLU VERIFIKASI]]` bila ingin diklaim sebagai pernyataan eksplisit IDAI).
   - Kebijakan AAPD telah diperbarui (**revisi terbaru 2025**, *Reference Manual* 2026–2027, hal. 101–105) dengan judul baru *Policy on Early Childhood Caries: Consequences and Preventive Strategies* — memverifikasi sikat gigi **2×/hari dengan pasta gigi 1000 ppm fluoride** (*smear*/sebutir beras untuk **<3 tahun**, sebesar kacang polong untuk **3–6 tahun**) dan *dental home* **≤12 bulan** (maksimal 6 bulan sejak gigi pertama erupsi).
5. **`M2-C11` (SOS Approach *Picky Eater* vs *Problem Feeder* — Batas Level Bukti):**
   - Seluruh angka kriteria SOS (**≥30 vs <20 makanan**, jeda *food jag* **~2 minggu**, menangis/"*fall apart*" terhadap makanan baru, menolak seluruh kategori tekstur/gizi) **terverifikasi akurat** pada situs resmi SOS Approach to Feeding.
   - **Kalibrasi wajib:** Kerangka SOS adalah **alat edukasi klinis / skrining reflektif (`edukasi_klinis`)**, **BUKAN instrumen diagnosis medis baku** (berbeda dengan kriteria konsensus PFD Goday et al. 2019). Situs SOS hanya memakai istilah *Problem Feeders* (tambahan *"/ Selective Eater"* di kurikulum merujuk terminologi Kerzner 2015).
6. **`M2-C12` (Jendela Kritis *Lumpy Solids* ≤9 Bulan — ALSPAC Coulthard et al., 2009):**
   - Kohort prospektif besar **ALSPAC (`n = 7.821`)** membagi 3 kelompok: `<6 bulan` (`12,1%`), **`6–9 bulan` (`69,8%`, acuan)**, dan **`≥10 bulan` ("setelah 9 bulan" / `10+ months`, `18,1%`)**. Penundaan hingga **≥10 bulan** (melewati 9 bulan) berasosiasi signifikan dengan lebih banyak kesulitan makan (`aOR 1,09–1,16`) dan konsumsi buah/sayur lebih rendah pada seluruh 10 kategori buah-sayur di usia 7 tahun (`aOR 1,33` untuk <1 porsi buah/hari; `aOR 1,21` untuk <1 porsi sayur/hari) meski telah disesuaikan dengan kesulitan makan usia 6 bulan.
   - **Kalibrasi wajib:** Ini studi **kohort observasional** (asosiasi longitudinal, bukan kausal mutlak); tetap patuhi standar WHO 2023/IDAI memulai MPASI di usia **6 bulan** dan mengenalkan tekstur bergumpal (*lumpy*/cincang) **di rentang 6–9 bulan (sebelum 10 bulan)** tanpa menakut-nakuti orang tua bila terlanjur terlambat.
7. **`M2-C12` (Audit Ketat Studi Rahang & Gigi — `PMC11945532`, `PMC10887185`, `PMC7878268`):**
   - **`PMC11945532` (Ugolini et al., 2025; `n = 106`, usia 4–12 thn):** Potong-lintang/kasus-kontrol di Italia; menemukan konsumsi makanan lunak lebih tinggi pada kelompok *posterior crossbite* serta hubungan dengan plak (`p = 0,04`) & karies (`p = 0,04`). **KOREKSI:** **TIDAK ada perbedaan signifikan pada gigi berjejal/*crowding* (`p = 0,333`)**, dan ditemukan **inkonsistensi internal antara teks vs Tabel 1–2 di dalam artikel aslinya** (angka *gothic palate* terbalik di Tabel 1; *hard foods* `p = 0,342` di Tabel 2 vs `p = 0,029` di teks). Jangan sajikan sebagai bukti kausal maupun klaim *crowding*!
   - **`PMC10887185` (Boo Gordillo et al., 2024; `n = 25`, usia 3–5 thn):** Studi **pilot sangat kecil (`n = 25`)**; menemukan makanan padat berasosiasi dengan diastema fisiologis gigi sulung yang lebih lebar (ruang tumbuh positif untuk gigi permanen), namun terdapat **kontradiksi arah korelasi *overjet*** antara Tabel 7 (`r = −0,64; p = 0,001`) dan teks kesimpulan penulis — **dilarang mengutip klaim *overjet* dari studi ini**.
   - **`PMC7878268` (Almotairy et al., 2021; `n = 60`: 50 anak 3–17 thn + 10 dewasa):** Studi kinematika/EMG pada anak sehat usia **3–17 tahun** (bukan bayi/batita <3 thn) — membuktikan gerak rahang lateral lebih pendek (`p < 0,05`) & adaptasi otot *masseter* terhadap kekerasan makanan baru matang setara dewasa pada fase gigi permanen lanjut (**15–17 tahun**). Gunakan sebagai dasar mekanisme biologis, bukan uji intervensi tekstur batita.

---

## Peta Verifikasi Lengkap per Klaim (Lesson 2.5 – 2.8)

### [M2-C09] Matriks 11 Pemicu Non-Medis → Arah Solusi Praktis
- **Lesson Target:** `2.5` — Matriks Pemicu Non-Medis (`02-05-matriks-pemicu-non-medis.mdx`)
- **Klaim Kurikulum Awal:** 11 pemicu non-medis GTM sehari-hari di rumah (bosan/monoton, diemut/*pocketing*, ingin makan sendiri, distraksi/*screen time*, tumbuh gigi/*teething* + larangan benzokain, trauma dipaksa makan + sDOR, mulut kotor/nyeri gigi + pasta gigi berfluoride sejak gigi pertama, rasa MPASI hambar + bumbu aromatik & lemak sehat, kurang stimulasi sensori + *messy play* turunkan *food neophobia* & tingkatkan buah/sayur, masih kenyang/terlalu lapar/mengantuk + hindari *grazing*, dan *small eater*) beserta arah solusi praktis dan sumber kredibelnya.
- **Sumber Primer:**
  1. `rsa-ugm-2025-gtm` *(reused M1)* — *Gerakan Tutup Mulut (GTM) pada Anak* — RSA UGM, dr. Fita Wirastuti, MSc., SpA (2025)
  2. `wilson-2021-oral-sensorimotor` — *Paediatric oral sensorimotor interventions for chewing dysfunction: A scoping review* — Wilson E, Simione M, Polley L, *Int J Lang Commun Disord* (2021)
  3. `idai-2015-gtm` *(reused M1)* — *Gerakan Tutup Mulut (GTM) pada Batita* — IDAI, Hanindita MH et al. (2015)
  4. `dewi-2025-screentime-gtm` *(reused M1)* — *Screen Time Sebagai Prediktor Kejadian Gerakan Tutup Mulut pada Anak Usia Toddler* — Dewi PK et al., *Suara Forikes* (2025)
  5. `aap-healthychildren-2025-teething` — *Teething Pain Relief: How to Soothe Your Baby's Discomfort* — AAP Section on Oral Health / HealthyChildren.org (diperbarui 9 Juli 2025)
  6. `fda-2024-teething-benzocaine` — *Safely Soothing Teething Pain in Infants and Children* — U.S. FDA Consumer Updates (aktual per 26 Juni 2024)
  7. `satter-sdor` — *The Satter Division of Responsibility in Feeding (sDOR)* — Ellyn Satter Institute (2026)
  8. `aapd-2025-ecc-policy` — *Policy on Early Childhood Caries: Consequences and Preventive Strategies* — American Academy of Pediatric Dentistry (revisi 2025; *Reference Manual* 2026–2027)
  9. `idai-2020-nutrisi-bayi-batita` — *Nutrisi pada Bayi dan Batita di Era New Normal Pandemi Covid 19* — IDAI, dr. Maria Galuh Kamenyangan Sari, Sp.A, M.Kes.; Reviewer: Prof. DR. Dr. Rinawati Rohsiswatmo, Sp.A(K) (2020)
  10. `coulthard-2018-sensory-play` — *Evaluation of a pilot sensory play intervention to increase fruit acceptance in preschool children* — Coulthard H, Williamson I, Palfreyman Z, Lyttle S, *Appetite* (2018)
  11. `goday-2019-pfd-consensus` (lihat juga `M2-C10`/`M2-C11`) & `kerzner-2015-feeding-difficulties` (lihat juga `M2-C11`)
- **URL:**
  - `https://rsa.ugm.ac.id/gerakan-tutup-mulut-gtm-pada-anak/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC8585681/`
  - `https://www.idai.or.id/artikel/klinik/asi/gerakan-tutup-mulut-gtm-pada-batita`
  - `https://forikes-ejournal.com/index.php/SF/article/view/sf16425`
  - `https://www.healthychildren.org/English/ages-stages/baby/teething-tooth-care/Pages/Teething-Pain.aspx`
  - `https://www.fda.gov/consumers/consumer-updates/safely-soothing-teething-pain-and-sensory-needs-babies-and-older-children`
  - `https://www.ellynsatterinstitute.org/how-to-feed/division-of-responsibility/`
  - `https://www.aapd.org/research/oral-health-policies--recommendations/early-childhood-caries-classifications-consequences-and-preventive-strategies/` (PDF resmi: `https://www.aapd.org/globalassets/media/policies_guidelines/p_eccconsequences26.pdf`)
  - `https://www.idai.or.id/artikel/seputar-kesehatan-anak/nutrisi-pada-bayi-dan-batita-di-era-new-normal-pandemi-covid-19`
  - `https://pubmed.ncbi.nlm.nih.gov/29017905/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/`
  - `https://pubmed.ncbi.nlm.nih.gov/25560449/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` + `[[PERLU VERIFIKASI: frasa spesifik "bumbu aromatik" tidak ditemukan di artikel IDAI 2020 (nutrisi-pada-bayi-dan-batita-di-era-new-normal-pandemi-covid-19) maupun artikel MPASI IDAI; hanya variasi rasa/penampilan & lemak sehat 30–45% kalori yang eksplisit tercantum]]`
- **Kekuatan Bukti:** Campuran — `pedoman` (AAPD 2025, FDA 2024, Goday 2019), `systematic_review` (Wilson et al. 2021 — *scoping review*), `rct` (Coulthard et al. 2018 — *pilot RCT*), `observasional` (Dewi et al. 2025), dan `edukasi_klinis` (RSA UGM 2025, IDAI 2015, IDAI 2020, AAP HealthyChildren 2025, Ellyn Satter Institute, Kerzner 2015).
- **Detail Metodologi & Angka Asli (Audit per Baris Baru):**
  - **#1 Bosan/monoton (`rsa-ugm-2025-gtm`):** Terverifikasi menyebut rasa bosan menu monoton serta anjuran variasi rasa, tekstur, warna, dan presentasi menarik. (*Catatan:* istilah *finger food* ada di `idai-2020-nutrisi-bayi-batita` untuk 9–11 bln, bukan di teks RSA UGM).
  - **#2 Diemut/*pocketing* (`wilson-2021-oral-sensorimotor`, `PMC8585681`):** *Scoping review* dari 1.410 artikel → 163 teks penuh → **21 studi** (8 RCT [38%], 5 kuasi-eksperimental [24%], 3 *multiple baseline*, 3 studi kasus, 1 observasional, 1 retrospektif). **11/21 studi (52%) pada anak *cerebral palsy***; hanya **1 studi kasus (`n = 1`, usia 2,5 thn)** pada anak berkembang tipikal dengan kesulitan mengunyah & GERD. **0 kemunculan** kata *"pocketing"*, *"crunchy"*, atau *"contrasting"*! Hanya mengategorikan intervensi *Consistency Modification (`CONS`)* (kenaikan/penurunan tekstur, densitas, rasa/suhu) dan *Functional Chewing (`FCH`)*, serta menyimpulkan **belum ada pedoman konsensus berbasis bukti** (*lack of evidence-based consensus guidelines*).
  - **#3 Ingin makan sendiri (`idai-2015-gtm`):** Terverifikasi verbatim *"Dorong anak untuk makan sendiri."* (Sendok bayi/*finger food* = elaborasi praktis).
  - **#4 Distraksi/*screen time* (`dewi-2025-screentime-gtm`):** Sudah terverifikasi di Modul 1 (`n = 83`, Spearman `r = 0,751; p = 0,000`, potong-lintang).
  - **#5 Tumbuh gigi/*teething* (`aap-healthychildren-2025-teething` & `fda-2024-teething-benzocaine`):** Gigi pertama umumnya erupsi usia **6–10 bulan** (AAP) / rata-rata 4–7 bulan (FDA), lengkap **20 gigi sulung pada usia 3 tahun**. Solusi aman terverifikasi: kain lembap dingin (*cold teething cloth* — **bukan benda beku keras** karena melukai gusi), mainan gigit karet lembut/kokoh (hindari berisi cairan & kalung *amber*/manik karena risiko tersedak/tercekik), pijat gusi lembut dengan jari bersih. **Peringatan keras benzokain & lidokain terverifikasi di AAP (2025) & FDA (2024):** benzokain OTC berisiko menyebabkan ***methemoglobinemia*** (kondisi serius & berpotensi fatal yang menurunkan kapasitas darah membawa oksigen), tidak bermanfaat untuk *teething* karena cepat tersapu air liur; lidokain topikal dikaitkan dengan gangguan jantung, cedera otak berat, kejang, hingga kematian; hindari juga gel/tablet homeopati *belladonna* & alkohol. AAP juga menegaskan **tumbuh gigi BUKAN penyebab demam tinggi maupun diare**.
  - **#6 Trauma dipaksa makan (`satter-sdor`):** Terverifikasi langsung di situs resmi Ellyn Satter Institute. Peran dewasa: ***what, when, where*** (pilih & siapkan menu keluarga, jadwal makan & camilan teratur tanpa *handouts* di sela jam makan, tentukan tempat makan bersama). Peran anak: ***whether and how much***. Menegaskan pula bahwa bila sebelumnya anak sering dipaksa, perilaku negatif bisa sempat memuncak sementara sebelum mereda saat sDOR diterapkan konsisten.
  - **#7 Mulut kotor / nyeri gigi (`aapd-2025-ecc-policy`):** Kebijakan resmi AAPD (revisi **2025**, *Reference Manual* 2026–2027, hal. 101–105; tinjauan 248 artikel → 36 artikel rujukan). Mendefinisikan ECC (*Early Childhood Caries*) pada anak **<72 bulan** yang berdampak hingga defisiensi gizi, kunjungan IGD, dan penurunan kualitas hidup. Rekomendasi pencegahan spesifik: (a) bangun ***dental home* dalam 6 bulan sejak erupsi gigi pertama dan paling lambat usia 12 bulan**; (b) **sikat gigi 2× sehari dengan pasta gigi berfluoride 1000 ppm** — takaran **selapis tipis/sebutir beras (*smear/rice-sized*, ~0,1 mg fluoride) untuk <3 tahun**, dan **seukuran kacang polong (*pea-sized*, ~0,25 mg fluoride) untuk 3–6 tahun**, dengan bilas minimal; (c) hindari gula tambahan **<2 tahun**, tanpa jus **<1 tahun** (maks. 4 oz/hari jus 100% usia 1–3 thn), dan hindari botol susu/*breastfeeding* nokturnal/*on-demand* melewati usia **12 bulan**.
  - **#8 Rasa MPASI hambar (`idai-2020-nutrisi-bayi-batita`):** Artikel resmi IDAI (15 Okt 2020) merinci proporsi MPASI:ASI (`6–8 bln` 30:70, `9–11 bln` 50:50, `12–23 bln` 70:30), komposisi makro (**karbohidrat 35–60%, protein 10–15%, lemak 30–45% total kalori**), contoh lemak (50 g santan/makan atau 1 sdt mentega/margarin/minyak per makan), dan anjuran memvariasikan **penampilan atau rasa** menu bagi anak 1–3 tahun yang sulit makan. **Tidak memuat frasa "bumbu aromatik"**.
  - **#9 Kurang stimulasi sensori (`coulthard-2018-sensory-play`, PMID `29017905`):** Pilot **RCT 4 lengan** (*Appetite*, 2018; 120:609–615), **`n = 100` direkrut (`n = 83` menyelesaikan intervensi)**, anak usia **18 bulan–4 tahun** dari 10 *playgroup* di Midlands, Inggris; durasi **5 minggu** (sesi mingguan): (1) *combined sensory play* (buah + non-makanan), (2) *non-food sensory play*, (3) *fruit taste exposure*, (4) *control play*. Hasil (disesuaikan *baseline*): kelompok *combined sensory play* dan *non-food sensory play* **menikmati jenis buah secara signifikan lebih banyak** saat *follow-up* dibanding kelompok kontrol, dan kelompok *non-food sensory play* juga menikmati lebih banyak buah dibanding kelompok paparan rasa buah saja. **Hanya menguji buah (bukan sayur) dan tidak menguji penurunan skor *food neophobia* sebagai luaran uji coba.**
  - **#10 Masih kenyang/terlalu lapar/mengantuk (`goday-2019-pfd-consensus`):** Terverifikasi menyebut jadwal makan tidak konsisten mengganggu nafsu makan & *grazing* memicu *false sense of satiety* (catatan: faktor *mengantuk* adalah prinsip praktis jadwal tidur–makan, tidak dibahas eksplisit di Goday 2019).
  - **#11 *Small eater* (`kerzner-2015-feeding-difficulties`):** Terverifikasi mencakup kategori ***limited appetite*** termasuk sub-spektrum *misperceived* / *small eater* (anak aktif sehat yang porsinya memang kecil namun dipersepsikan kurang oleh orang tua).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - Wilson et al. (2021): *"Of the 21 studies included in this scoping review 52% were specific to children with cerebral palsy."* (17 kata)
  - AAP HealthyChildren (2025): *"Don't let your baby chew directly on anything that's frozen solid, since hard objects might hurt tender gums."* (18 kata)
  - FDA (2024): *"Using benzocaine products can lead to a serious, and sometimes fatal, condition called methemoglobinemia..."* (14 kata)
  - Ellyn Satter Institute (2026): *"sDOR offers you a way out of power struggles, tantrums, and frustrations at eating times..."* (15 kata)
  - AAPD (2025, hal. 102): *"Current best practice to reduce the risk of ECC includes twice-daily brushing with 1000 ppm fluoridated toothpaste..."* (17 kata)
  - IDAI (2020): *"orang tua perlu menyiasatinya dengan memberikan menu makanan yang berbeda baik dari segi penampilan atau rasa agar lebih menarik"* (19 kata)
  - Coulthard et al. (2018): *"These findings suggest that sensory play, with fruit and/or non-food substances, combined with exposure may be an effective strategy to increase tasting and fruit acceptance..."* (25 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. Pada baris **diemut (*pocketing*)**: JANGAN tulis "terbukti menurut `PMC8585681` bahwa tekstur renyah mengatasi diemut". Jelaskan jujur bahwa evaluasi kesiapan naik tekstur dan variasi konsistensi adalah strategi praktis, sedangkan bukti ilmiah intervensi sensorimotor oral (`PMC8585681`) sejauh ini sebagian besar pada populasi anak *cerebral palsy* dan belum memiliki pedoman konsensus baku — bila anak terus mengemut persisten disertai tersedak/muntah/gagal naik tekstur, rujuk evaluasi keterampilan makan (terapis wicara/okupasi).
  2. Pada baris ***messy play***: Sebutkan akurat bahwa pilot RCT Coulthard et al. (2018, `n = 83`, usia 18 bln–4 thn) menunjukkan eksplorasi taktil (*sensory play* di luar jam makan, baik dengan buah maupun bahan non-makanan) **meningkatkan penerimaan dan kesenangan terhadap buah** (bukan klaim luas "terbukti menurunkan *food neophobia* dan meningkatkan sayur").
  3. Pada baris **rasa MPASI hambar**: Kutip IDAI (2020) untuk **lemak sehat 30–45% kalori** dan **variasi rasa/penampilan menu**, sedangkan penggunaan **bumbu aromatik alami** (bawang, daun salam, serai) ditulis sebagai kiat kuliner MPASI Nusantara yang selaras dengan pembatasan gula–garam (tanpa mengklaimnya sebagai kutipan langsung IDAI 2020).
  4. Pada baris **mulut kotor/nyeri gigi**: Sertakan detail praktis bernilai tinggi dari AAPD (2025): **1000 ppm fluoride**, takaran **sebutir beras (<3 thn)** vs **kacang polong (3–6 thn)**, 2×/hari, dan kunjungan dokter gigi pertama **≤12 bulan**.
  5. Pada baris **tumbuh gigi**: Tegaskan larangan ganda **benzokain (risiko *methemoglobinemia* fatal)** & **lidokain** dari AAP (2025) + FDA (2024), serta koreksi mitos: tumbuh gigi **tidak menyebabkan demam tinggi atau diare** (bila demam/diare, cek infeksi medis!).

---

### [M2-C10] PRIORITAS 4.3 — Kerusakan *Self-Regulation* (*Grazing*, Kontrol Berlebih) & RCT *Recipe 4 Success* (`d = 0,95; p < 0,001`)
- **Lesson Target:** `2.6` — Sinyal Lapar-Kenyang yang Rusak (`02-06-sinyal-lapar-kenyang.mdx`)
- **Klaim Kurikulum Awal:**
  1. Kebiasaan *grazing* (ngemil sedikit-sedikit sepanjang hari) memunculkan rasa kenyang semu (*false sense of satiety*) dan menurunkan total asupan saat jam makan utama (Goday et al., 2019).
  2. Pengasuh yang terlalu mengontrol atau memaksa anak menghabiskan piring menimpa sinyal lapar–kenyang internal anak dan menghambat kompetensi makan mandiri (Pérez-Escamilla et al., 2021).
  3. Uji acak terkontrol (RCT) *Recipe 4 Success* membuktikan intervensi *responsive feeding* dan pendampingan orang tua meningkatkan *self-regulation* makan batita secara sangat signifikan (`d = 0,95; p < 0,001`) (Nix et al., 2021).
- **Sumber Primer:**
  1. `goday-2019-pfd-consensus` — *Pediatric Feeding Disorder: Consensus Definition and Conceptual Framework* — Goday PS, Huh SY, Silverman A, et al., *JPGN* (2019; 68(1):124–129)
  2. `perez-escamilla-2021-rf-guidelines` *(reused M1)* — *Responsive Feeding Recommendations: Harmonizing Integration into Dietary Guidelines for Infants and Young Children* — Pérez-Escamilla R, Jimenez EY, Dewey KG, *Curr Dev Nutr* (2021; 5(6):nzab076)
  3. `nix-2021-recipe-4-success` — *Improving Toddlers' Healthy Eating Habits and Self-regulation: A Randomized Controlled Trial* — Nix RL, Francis LA, Feinberg ME, Gill S, Jones DE, Hostetler ML, Stifter CA, *Pediatrics* (Jan 2021; 147(1):e20193326)
- **URL:**
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC8178105/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC7780956/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (sub-klaim 1 & 2 **`verified`** verbatim; sub-klaim 3 — **PRIORITAS 4.3** — **`verified_with_correction`** pada definisi luaran `d = 0,95`, populasi, dan keterbatasan desain RCT!)
- **Kekuatan Bukti:** `rct` (Nix et al., 2021) + `pedoman` (Goday et al., 2019 — konsensus multidisiplin ICF) + `edukasi_klinis` (Pérez-Escamilla et al., 2021 — komentar/sintesis pedoman NASEM).
- **Detail Metodologi & Angka Asli:**
  - **Goday et al. (2019, `PMC6314510`):** Konsensus panel ahli multidisiplin berbasis WHO ICF. Pada domain disfungsi psikososial, secara eksplisit mendefinisikan *grazing* sebagai konsumsi makanan/cairan dalam jumlah kecil sepanjang hari yang memicu ***false sense of satiety*** dan sering menurunkan total asupan.
  - **Pérez-Escamilla et al. (2021, `PMC8178105`):** Komentar ilmiah merangkum laporan konsensus NASEM (2020) tentang *responsive feeding* (RF). Menjelaskan non-RF mencakup dominasi lewat kontrol dan paksaan (misalnya memaksa anak menghabiskan seluruh isi piring sebelum meninggalkan meja); *over-control* berpotensi **menimpa (*override*) sinyal regulasi lapar–kenyang internal anak** sekaligus menghambat kemunculan otonomi dan upaya mencapai kompetensi makan (mengacu Black & Aboud, 2011).
  - **Nix et al. (2021, `PMC7780956` — AUDIT MENDALAM PRIORITAS 4.3):**
    - **Desain & Registrasi:** Randomized Controlled Trial (RCT) 1:1 terblok per pusat layanan, dilaksanakan April–Oktober 2013 di Pennsylvania, AS, diregistrasikan *post hoc* (`NCT03976089`). Penilai wawancara dan pengode rekaman video tersamar (*blinded*); keluarga dan *home visitor* tidak tersamar.
    - **Sampel:** **`n = 73` pasangan orang tua–batita** terdaftar (dari 152 keluarga memenuhi syarat), **`n = 66` bertahan hingga pascaintervensi** (`n = 36` perlakuan vs `n = 30` kontrol). Usia batita **18–36 bulan** (rerata **30,72 bulan**, SD `6,96`; 44% perempuan). Peserta program **Early Head Start** (keluarga berpenghasilan di bawah garis kemiskinan federal AS; 78% penerima WIC/SNAP; 61% orang tua tunggal).
    - **Intervensi:** *Recipe 4 Success* — **10 sesi mingguan** (~45 menit bagian dari kunjungan rumah rutin 90 menit) berfokus pada pendampingan aktif memasak/menyiapkan makanan sederhana (3–6 bahan) bersama batita, edukasi pengulangan paparan makanan baru 10–20 kali, *responsive feeding*, dan *sensitive scaffolding* — dibandingkan kunjungan rumah standar *Early Head Start*.
    - **4 Luaran Primer Eksak (Tabel 1 & Teks Hasil, Cohen's `d` disesuaikan kovariat *baseline*, lokasi, usia, interval penilaian):**
      1. ***Toddlers' self-regulation*:** **`d = 0,95`; `P < 0,001` (Tabel 1: `P = 0,001`; IK 95%: `0,43–1,45`)** — efek besar (*large*). **Komposit 3 skala terstandar:** (a) *delay of gratification* (*snack delay task* menunggu 5, 15, 30, 60 detik sebelum memakan M&M; α = 0,76), (b) *task orientation* (*Infant Behavior Record*; `r = 0,50`), dan (c) kontrol emosi/perilaku (*ITSEA* 8 item; α = 0,71).
      2. ***Parents' responsive feeding practices*:** **`d = 0,87`; `P < 0,002` (Tabel 1: `P = 0,002`; IK 95%: `0,34–1,40`)** — efek besar (*large*). Dinilai dari rekaman video saat orang tua mengenalkan 3 makanan sehat baru (pujian, sensitivitas, serta skor terbalik tekanan negatif & tuntutan berlebih).
      3. ***Parents' sensitive scaffolding*:** **`d = 0,58`; `P < 0,04` (Tabel 1: `P = 0,04`; IK 95%: `0,07–1,09`)** — efek sedang (*medium*). Dinilai dari 3 tugas interaksi video 3 menit.
      4. ***Toddlers' healthy eating habits*:** **`d = 0,57`; `P < 0,03` (Tabel 1: `P = 0,03`; IK 95%: `0,08–1,06`)** — efek sedang (*medium*). Persentase makan & camilan selama 3 hari *24-hour recall* yang memuat buah/sayur + sumber protein + tanpa permen/*junk food* (perlakuan tetap `0,13`, kontrol turun dari `0,12` ke `0,09`).
    - **Keterbatasan eksplisit penulis:** Desain hanya *baseline–posttreatment* (belum membuktikan efek jangka panjang menetap), sampel relatif kecil (`n = 73`, hanya berbahasa Inggris), dan potensi kontaminasi karena *home visitor* menangani keluarga di kedua kelompok (meski kontaminasi cenderung memperkecil efek).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - Goday et al. (2019): *"Grazing is defined as consuming small amounts of food or fluid throughout the day. It causes a false sense of satiety..."* (21 kata)
  - Pérez-Escamilla et al. (2021): *"When caregivers over-control the feeding, not only do they potentially override the child's internal hunger and satiety regulatory cues..."* (19 kata)
  - Nix et al. (2021): *"toddlers in Recipe 4 Success... displayed better self-regulation (d = 0.95; P < .001; 95% CI: 0.43–1.45)."* (17 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. **WAJIB koreksi frasa "*self-regulation* makan":** Jelaskan bahwa dalam RCT *Recipe 4 Success* (Nix et al., 2021; `n = 73` batita usia 18–36 bulan, 10 minggu), `d = 0,95; p < 0,001` mengukur **regulasi diri perilaku batita secara komposit** (termasuk kemampuan menunggu camilan/*delay of gratification*, fokus tugas, dan regulasi emosi–perilaku), **bukan** skor fisiologis rasa lapar–kenyang semata.
  2. **Perkuat pesan dengan ke-4 luaran utuh:** Justru lebih kuat secara ilmiah bila menyebut paket lengkap hasil RCT ini: praktik *responsive feeding* orang tua meningkat tajam (**`d = 0,87; p < 0,002`**), *self-regulation* batita meningkat besar (**`d = 0,95; p < 0,001`**), dan kebiasaan makan sehat batita meningkat bermakna (**`d = 0,57; p < 0,03`**) — membuktikan bahwa **pola pengasuhan makan dan kapasitas regulasi diri batita bersifat plastis/dapat dilatih ulang**, termasuk melalui keterlibatan batita menyiapkan makanan sederhana.
  3. **Transparansi konteks:** Sebutkan singkat bahwa studi dilakukan pada keluarga berpenghasilan rendah (*Early Head Start* AS) untuk pencegahan obesitas dini dengan evaluasi jangka pendek pasca-10 minggu, sehingga menjadi bukti prinsip bahwa *responsive feeding* & *self-regulation* bisa dilatih, bukan "obat instan" tunggal GTM berat.

---

### [M2-C11] Klasifikasi Klinis: Chatoor, Kerzner (2015), Goday (2019 PFD), & *Picky Eater* vs *Problem Feeder* (SOS Approach)
- **Lesson Target:** `2.7` — Klasifikasi Klinis & Picky vs Problem Feeder (`02-07-klasifikasi-klinis-pfd.mdx`)
- **Klaim Kurikulum Awal:**
  1. Klasifikasi Irene Chatoor (6 gangguan makan usia dini) berfokus pada 3 tipe klinis utama (*Infantile Anorexia*, *Sensory Food Aversion*, *Post-Traumatic Feeding Disorder [PTFD]*); studi observasional Chatoor mencatat PTFD menunjukkan resistensi menelan tertinggi dibanding kelompok lain (`PubMed 11349705` & `PMC11941252`).
  2. Kerzner et al. (2015) mengelompokkan kesulitan makan menjadi 3 perilaku utama (*Limited Appetite*, *Selective Intake*, *Fear of Feeding*) yang berinteraksi dengan 4 gaya pengasuh (*responsive, controlling, indulgent, neglectful*) (`PubMed 25560449`).
  3. Goday et al. (2019) merumuskan definisi konsensus *Pediatric Feeding Disorder* (PFD): gangguan asupan oral tidak sesuai usia ≥2 minggu terkait minimal 1 dari 4 domain disfungsi (medis, nutrisi, keterampilan makan, dan/atau psikososial) (`PMC6314510`).
  4. SOS Approach (Dr. Kay Toomey) membedakan *Picky Eater* (≥30 jenis makanan, menerima minimal 1 makanan dari mayoritas kelompok gizi/tekstur, mentoleransi makanan baru di piring, kembali menerima pascajeda *food jag* ~2 minggu) vs *Problem Feeder / Selective Eater* (<20 jenis, menolak seluruh kategori tekstur/gizi, menangis/protes hebat, jarang menerima kembali makanan yang ditinggalkan).
- **Sumber Primer:**
  1. `chatoor-2001-ptfd-observation` — *Observation of feeding in the diagnosis of posttraumatic feeding disorder of infancy* — Chatoor I, Ganiban J, Harrison J, Hirsch R, *JAACAP* (2001; 40(5):595–602)
  2. `pergeline-2025-pfd-review` — *Diagnosis and Treatment of Pediatric Feeding Disorders: A Narrative Literature Review* — Pergeline H, Gonnet L, Fernandez A, Solla F, Poinso F, Guivarch J, *Children* (Mar 2025; 12(3):333)
  3. `kerzner-2015-feeding-difficulties` — *A practical approach to classifying and managing feeding difficulties* — Kerzner B, Milano K, MacLean WC, Berall G, Stuart S, Chatoor I, *Pediatrics* (2015; 135(2):344–353)
  4. `goday-2019-pfd-consensus` — *Pediatric Feeding Disorder: Consensus Definition and Conceptual Framework* — Goday PS et al., *JPGN* (2019; 68(1):124–129)
  5. `sos-picky-vs-problem-feeder` — *Picky Eaters vs Problem Feeders Questionnaire* — SOS Approach to Feeding / Dr. Kay Toomey (2026)
- **URL:**
  - `https://pubmed.ncbi.nlm.nih.gov/11349705/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC11941252/`
  - `https://pubmed.ncbi.nlm.nih.gov/25560449/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/`
  - `https://sosapproachtofeeding.com/picky-eater-questionnaire/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (seluruh 5 sumber & seluruh inti klasifikasi **terverifikasi akurat**; koreksi/kalibrasi diperlukan pada (a) terminologi *Selective Eater* di SOS, (b) batas level bukti kuesioner SOS sebagai alat edukasi reflektif non-diagnostik, dan (c) posisi historis Chatoor sebagai pendahulu kerangka transdisipliner modern PFD).
- **Kekuatan Bukti:** `pedoman` (Goday et al. 2019 — konsensus definisi klinis) + `observasional` (Chatoor et al. 2001 — studi observasional kasus-kontrol `N = 90`) + `edukasi_klinis` (Kerzner et al. 2015 — tinjauan klinis *Pediatrics*; Pergeline et al. 2025 — *narrative review* 36 artikel; SOS Approach — kerangka edukasi klinis/terapi makan).
- **Detail Metodologi & Angka Asli:**
  - **Chatoor et al. (2001, PMID `11349705`):** Studi observasional terkontrol pada **3 kelompok bayi/batita (`N = 90`, usia 6–32 bulan)** yang dicocokkan (*matched*) menurut usia, jenis kelamin, etnis, dan status sosioekonomi: **PTFD (`n = 30`)**, ***Infantile Anorexia* (`n = 30`)**, dan **kontrol makan sehat (`n = 30`)**. Interaksi makan ibu–bayi direkam video selama **20 menit** dan dinilai oleh 2 penilai. **Hasil eksak:** Kedua kelompok klinis menunjukkan interaksi makan lebih bermasalah dibanding kontrol, tetapi kelompok **PTFD menunjukkan resistensi lebih besar selama interaksi makan dibanding kedua kelompok lain, dan secara khusus menunjukkan resistensi menelan makanan paling tinggi (*most resistance to swallowing food*)**.
  - **Pergeline et al. (2025, `PMC11941252`):** *Narrative literature review* (**36 artikel utama** dari 140 teks penuh, pencarian Medline/PsycINFO/PubMed 1980–13 Feb 2025, bahasa Inggris & Prancis). Merangkum 6 gangguan makan klasifikasi Chatoor/WSC (*Zero to Three* DC:0–3): (1) *feeding disorder of state regulation*, (2) *feeding disorder of caregiver–infant reciprocity*, (3) *infantile anorexia*, (4) *posttraumatic feeding disorder*, (5) *sensory food aversion*, (6) *feeding disorder associated with a concurrent medical condition*. Menjelaskan evolusi menuju Kerzner (2015, rujukan DC:0–5) hingga konsensus transdisipliner PFD Goday (2019), serta menyebut prevalensi umum masalah makan: **25–45%** anak pernah berkonsultasi pediatrik untuk masalah makan (dan hingga **80%** pada gangguan perkembangan saraf / **40–70%** pada penyakit kronis).
  - **Kerzner et al. (2015, PMID `25560449`):** Kerangka klinis praktis di *Pediatrics* untuk dokter anak layanan primer. Memetakan **3 perilaku makan utama**: ***limited appetite***, ***selective intake*** (di Pergeline disebut *selective appetite*), dan ***fear of feeding*** — masing-masing memiliki spektrum keparahan dari **normal/*misperceived* hingga berat (*behavioral* dan *organic*)** — yang berinteraksi dengan **4 gaya pengasuhan makan**: ***responsive, controlling, indulgent, neglectful***, serta dilengkapi ***red flags* organik dan perilaku** (8 tanda bahaya: disfagia, aspirasi, nyeri tampak saat makan, keterlambatan perkembangan, gagal tumbuh, fiksasi makanan, praktik makan membahayakan, *anticipatory gagging*).
  - **Goday et al. (2019, `PMC6314510`):** Definisi konsensus PFD berbasis WHO ICF: gangguan asupan oral tidak sesuai usia yang hadir **setiap hari selama minimal 2 minggu** (*acute* `<3 bulan`, *chronic* `≥3 bulan`), berkaitan dengan disfungsi pada minimal 1 dari **4 domain yang saling terkait**: **medis, nutrisi, keterampilan makan (*feeding skill*), dan/atau psikososial**; tanpa gangguan citra tubuh seperti gangguan makan remaja (*anorexia/bulimia nervosa*), dan perilaku makan berbasis budaya tanpa disfungsi tidak tergolong PFD. Mencatat **malnutrisi mengenai 25%–50% anak dengan PFD** dan durasi makan **>30 menit** merupakan indikator *inefficient oral feeding*.
  - **SOS Approach Questionnaire (`sos-picky-vs-problem-feeder`):** 7 pertanyaan reflektif pembanding *Picky Eaters* vs *Problem Feeders*:
    1. **Jumlah makanan:** ≥30 jenis (*Picky*) vs <20 jenis (*Problem Feeder*).
    2. ***Food jag*:** kembali menerima setelah jeda ~2 minggu (*Picky*) vs jarang mau lagi sehingga daftar makanan kian menyusut (*Problem Feeder*).
    3. **Makanan baru di piring:** mampu menoleransi/menyentuh/mencicip meski enggan (*Picky*) vs menangis, protes, "*fall apart*", menolak total (*Problem Feeder*).
    4. **Kategori gizi & tekstur:** makan ≥1 jenis dari mayoritas kategori (*Picky*) vs menolak seluruh kategori tekstur atau kelompok gizi (*Problem Feeder*).
    5. **Suasana makan keluarga:** sering berbeda menu tetapi makan bersama keluarga (*Picky*) vs hampir selalu berbeda menu & sering terpisah waktu/ruang (*Problem Feeder*).
    6. **Langkah belajar (*Steps to Eating Hierarchy*):** 20–25 langkah (*Picky*) vs >25 langkah (*Problem Feeder*).
    7. **Durasi laporan di kontrol rutin:** kadang dilaporkan, <2 tahun (*Picky*) vs persisten di banyak kunjungan, >2 tahun (*Problem Feeder*).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - Chatoor et al. (2001): *"In particular, the PTFD group displayed the most resistance to swallowing food."* (12 kata)
  - Pergeline et al. (2025): *"The new definition promotes a transdisciplinary vision of childhood feeding disorders, which considers each of the intricate domains of PFDs."* (20 kata)
  - Kerzner et al. (2015): *"In our model, children are categorized under the 3 principal eating behaviors that concern parents: limited appetite, selective intake, and fear of feeding."* (23 kata)
  - Goday et al. (2019): *"PFD is defined as impaired oral intake that is not age-appropriate, and is associated with medical, nutritional, feeding skill, and/or psychosocial dysfunction."* (22 kata)
  - SOS Approach (2026): *"Problem Feeders have a very restricted range or variety of foods, and usually eat less than 20 foods."* (18 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. **Alur evolusi historis yang jelas:** Jelaskan ke orang tua bahwa Chatoor → Kerzner (2015) → Goday PFD (2019) bukan 3 penyakit berbeda, melainkan **evolusi cara dokter memahami GTM berat** dari dikotomi lama "organik vs non-organik" menuju **pendekatan 4 domain terpadu (PFD)**.
  2. **Terminologi SOS yang presisi:** Situs resmi SOS memakai istilah ***Picky Eaters*** vs ***Problem Feeders*** (jangan tulis seolah-olah SOS memakai istilah *Selective Eater* — jelaskan bahwa *selective intake/eater* adalah terminologi Kerzner 2015).
  3. **Batas level bukti & *disclaimer* medis wajib:** Kuesioner SOS adalah **alat edukasi reflektif (`edukasi_klinis`) untuk membantu orang tua memutuskan kapan mencari bantuan profesional**, **BUKAN alat diagnosis mandiri**. Penegakan diagnosis PFD tetap dilakukan oleh dokter anak dan tim multidisiplin (gizi, terapis wicara/okupasi, psikolog).

---

### [M2-C12] Oromotor, Jendela Kritis *Lumpy Solids* ≤9 Bulan & Dampak Diet Lunak pada Rahang/Gigi
- **Lesson Target:** `2.8` — Oromotor, Tekstur & Kesehatan Gigi-Mulut (`02-08-oromotor-tekstur-gigi.mdx`)
- **Klaim Kurikulum Awal:**
  1. Penundaan pengenalan makanan bergumpal/bertekstur (*lumpy solids*) melewati usia 9 bulan berhubungan erat dengan masalah makan jangka panjang dan rendahnya konsumsi sayur serta buah hingga usia 7 tahun (`PubMed 19161546`).
  2. Konsumsi makanan yang didominasi tekstur lunak mengurangi stimulasi mekanis otot pengunyahan yang krusial bagi pertumbuhan rahang atas (maksila), berkaitan dengan palatum sempit/tinggi, *posterior crossbite*, maloklusi, dan gigi berjejal (*crowding*) (`PMC11945532` & `PMC10887185`).
  3. Pola gerak rahang lateral dan adaptasi otot *masseter* terhadap kekerasan makanan berkembang bertahap sejak masa gigi sulung hingga gigi permanen, sehingga latihan tekstur bertahap penting untuk mencegah gangguan fungsi orofasial (`PMC7878268`).
- **Sumber Primer:**
  1. `coulthard-2009-lumpy-solids-alspac` — *Delayed introduction of lumpy foods to children during the complementary feeding period affects child's food acceptance and feeding at 7 years of age* — Coulthard H, Harris G, Emmett P, *Matern Child Nutr* (2009; 5(1):75–85; `PMC6860515`)
  2. `ugolini-2025-diet-consistency-crossbite` — *Transactional Evaluation of the Influence of Diet Consistency on Transverse Maxillary Deficiency, Plaque Index and Dental Caries in Pediatric Patients: A Cross-Sectional Study* — Ugolini A, Bruni A, Abate A, Chiesa A, Bellesia S, Lanteri V, *Nutrients* (Mar 2025; 17(6):982)
  3. `boo-gordillo-2024-nutrition-jaws-pilot` — *Relationship between Nutrition and Development of the Jaws in Children: A Pilot Study* — Boo Gordillo P, Marqués Martínez L, Borrell García C, García Miralles E, *Children* (Feb 2024; 11(2):201)
  4. `almotairy-2021-food-hardness-chewing` — *Effect of food hardness on chewing behavior in children* — Almotairy N, Kumar A, Grigoriadis A, *Clin Oral Investig* (2021; 25(3):1203–1216)
- **URL:**
  - `https://pubmed.ncbi.nlm.nih.gov/19161546/` (teks penuh terbuka: `https://pmc.ncbi.nlm.nih.gov/articles/PMC6860515/`)
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC11945532/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC10887185/`
  - `https://pmc.ncbi.nlm.nih.gov/articles/PMC7878268/`
- **Tanggal Akses:** `2026-12-09`
- **Status Verifikasi:** `verified_with_correction` (seluruh 4 ID PubMed/PMC **100% valid**, tetapi terdapat koreksi substansial pada batas usia kelompok & klaim *crowding*/inkonsistensi tabel internal di `PMC11945532`, ukuran sampel pilot & kesalahan arah *overjet* di `PMC10887185`, serta rentang usia 3–17 thn di `PMC7878268`).
- **Kekuatan Bukti:** `kohort` (Coulthard et al. 2009 — kohort longitudinal besar ALSPAC `n = 7.821`) + `observasional` (Ugolini et al. 2025 — potong-lintang/kasus-kontrol `n = 106`; Boo Gordillo et al. 2024 — studi pilot `n = 25`; Almotairy et al. 2021 — eksperimental/kinematika potong-lintang `n = 60`).
- **Detail Metodologi & Angka Asli:**
  - **Coulthard et al. (2009, PMID `19161546` / `PMC6860515`):**
    - **Desain & Sampel:** Kohort longitudinal prospektif berbasis populasi **ALSPAC** (Inggris, lahir 1991/92); **`n = 7.821` ibu–anak** yang menyelesaikan kuesioner di usia **6 bulan, 15 bulan, dan 7 tahun** (83,6% dari 9.360 di usia 15 bln; 243 tanpa jawaban & 90 belum menerima *lumpy* di 15 bln dieksklusi).
    - **Batas *Cutoff* Eksak (Verifikasi `>9 bulan` vs `≥10 bulan`):** Metode menanyakan usia dalam bilangan bulan bulat saat pertama kali makan makanan bergumpal (*lumpy solids*), lalu mengelompokkan menjadi: **`<6 bulan`: `946` (12,1%)**, **`6–9 bulan` (acuan): `5.457` (69,8%)**, dan **`10+ bulan` (di abstrak tertulis *"after 9 months"*, di Metode didefinisikan *"at 10 months or older (10+ months group)"*, dan di kepala Tabel 4–5 tercetak `>10 months`): `1.418` (18,1%)**. Jadi batas **≤9 bulan (yakni rentang 6–9 bulan, sebelum memasuki usia 10 bulan)** adalah **AKURAT**.
    - **Hasil Eksak Usia 7 Tahun (regresi logistik disesuaikan jenis kelamin, usia/pendidikan ibu, sosioekonomi, erupsi gigi pertama, durasi ASI, *kesulitan makan usia 6 bulan*, & paparan buah/sayur tahun pertama):**
      - *Kesulitan makan (10+ bln vs 6–9 bln):* sulit dibujuk makan (`61,8% vs 55,3%`; `aOR 1,15`, IK 95% `1,07–1,24`), makan tidak cukup (`24,0% vs 20,3%`; `aOR 1,15`, IK 95% `1,03–1,29`), menolak makanan yang tepat (`61,9% vs 54,2%`; `aOR 1,09`, IK 95% `1,00–1,20`), pemilih/*choosy* (`76,7% vs 72,0%`; `aOR 1,16`, IK 95% `1,05–1,28`).
      - *Buah & sayur:* proporsi anak yang makan lebih rendah di **seluruh 10 kategori buah & sayur** (unadjusted `P < 0,05–0,001`); risiko makan **<1 porsi buah/hari** lebih tinggi (`68,5% vs 62,9%`; `aOR 1,33`, IK 95% `1,14–1,55`); **<1 porsi sayur/hari** lebih tinggi (`34,4% vs 27,7%`; `aOR 1,21`, IK 95% `1,05–1,41`); variasi jenis sayur/minggu lebih sedikit (`3,9 vs 4,3`; `aOR 0,94`, IK 95% `0,91–0,96`).
  - **Ugolini et al. (2025, `PMC11945532`):**
    - **Desain & Sampel:** Studi kasus-kontrol potong-lintang di Italia (Juni 2022–Feb 2024), **`n = 106` anak usia 4–12 tahun** (`53` *posterior crossbite* vs `53` kontrol tanpa *crossbite*).
    - **Hasil Terverifikasi:** Konsumsi makanan lunak lebih tinggi pada kelompok *crossbite* (`3,9 ± 1,9` vs `3,2 ± 1,7`; Tabel 2 `p = 0,045`, teks `p = 0,032`); efisiensi pengunyahan menurun lebih sering pada *crossbite* (`22/53` vs `8/53`; `p = 0,023`); karies (`DMFT > 0`) berhubungan dengan *posterior crossbite* (`61,7%`; `χ² = 3,96; p = 0,04`) serta makanan lunak (`60,2%`; `p = 0,049`) dan semi-padat (`71,4%`; `p = 0,022`); indeks plak berkorelasi dengan makanan lunak & semi-padat (`χ² = 3,55; p = 0,04`).
    - **KOREKSI & ANOMALI AUDIT:** (1) **Gigi berjejal (*dental crowding*) TIDAK berbeda signifikan (`p = 0,333`)**, demikian pula *open bite* (`p = 0,478`), *deep bite* (`p = 0,654`), dan *anterior crossbite* (`p = 0,389`). (2) Ditemukan **inkonsistensi internal antara tabel dan narasi di artikel asli**: Tabel 1 mencatat *gothic palate* (palatum tinggi) lebih banyak pada *No Crossbite* (`30 vs 20; p = 0,042`) sementara teks menulis lebih tinggi pada *crossbite*; Tabel 2 mencatat makanan keras `p = 0,342` (tidak signifikan) sementara teks mengklaim `p = 0,029`; Tabel 1 mencatat ASI alami `p = 0,412` sementara teks menulis `p = 0,032`.
  - **Boo Gordillo et al. (2024, `PMC10887185`):**
    - **Desain & Sampel:** Studi **pilot potong-lintang** sangat kecil di Valencia, Spanyol, **`n = 25` anak usia 3–5 tahun** (14 laki-laki, 11 perempuan; gigi sulung lengkap).
    - **Hasil Terverifikasi (Tabel 6–7):** Anak yang memulai MPASI dengan makanan padat (vs bubur) memiliki **diastema maksila lebih lebar (`p = 0,031`)** (pada gigi sulung, celah/diastema fisiologis bersifat **menguntungkan** sebagai cadangan ruang bagi gigi permanen); frekuensi konsumsi makanan padat mingguan berkorelasi positif dengan **diastema mandibula lebih lebar (`r = 0,51; p = 0,010`)**; inisiasi MPASI lebih awal berkorelasi dengan ruang primata kanan bawah lebih besar (`r = −0,47; p = 0,019`).
    - **KOREKSI & ANOMALI AUDIT:** Ukuran sampel sangat kecil (`n = 25`, penulis sendiri menyatakan belum cukup membuktikan diet sebagai faktor penentu pertumbuhan rahang); selain itu ada **kontradiksi arah tanda** di makalah asli (Tabel 7 melaporkan korelasi **negatif** antara cairan/semi-padat dengan *overjet*, `r = −0,64; p = 0,001` & `r = −0,49; p = 0,014`, tetapi paragraf Kesimpulan menulis sebaliknya — *"increased overjet"*). **Jangan kutip angka *overjet* dari studi ini.**
  - **Almotairy et al. (2021, `PMC7878268`):**
    - **Desain & Sampel:** Studi kinematika rahang 3D & elektromiografi (EMG) otot *masseter* bilateral pada **`n = 60` subjek sehat** (**50 anak usia 3–17 tahun** dibagi 5 kelompok tahap erupsi gigi @ `n = 10`: gigi sulung 3,0–5,9 thn; campur awal 6,0–8,9 thn; campur lanjut 9,0–11,9 thn; permanen awal 12,0–14,9 thn; permanen lanjut 15,0–17,9 thn; serta **10 dewasa 18–35 tahun**) saat mengunyah model makanan viskoelastik lunak vs keras.
    - **Hasil Eksak:** Anak gigi sulung (3–5,9 thn) menunjukkan **amplitudo gerak rahang lateral lebih pendek** dibanding dewasa (`p < 0,05`) dan **aktivitas EMG *masseter* fase penutupan rahang lebih tinggi** (`p = 0,002` keras; `p = 0,025` lunak) tanpa penurunan sepanjang sekuens kunyah; mereka meningkatkan jumlah siklus kunyah saat makan makanan keras (`p < 0,01`), tetapi seluruh kelompok anak usia **3–14 tahun belum mampu mengadaptasi peningkatan aktivitas EMG *masseter* terhadap kekerasan makanan** (pada dewasa `p = 0,005`), yang baru setara dewasa pada **fase gigi permanen lanjut (15–17,9 tahun)**. Penulis mengaitkannya dengan dimensi rahang dan belum matangnya reseptor mekanik periodontal (PMR).
- **Kutipan Pendek Terverifikasi (≤25 kata):**
  - Coulthard et al. (2009): *"Children introduced to lumpy solids after the age of 9 months ate less of many of the food groups at seven years..."* (22 kata)
  - Ugolini et al. (2025): *"Soft food consumption was significantly higher in the crossbite group compared to the non-crossbite group (p = 0.032*)."* (18 kata — *catatan: Tabel 2 mencantumkan `p = 0,045*`*)
  - Boo Gordillo et al. (2024): *"Nonetheless, further research is required to determine whether diet can be considered a determining factor in proper jaw growth."* (19 kata)
  - Almotairy et al. (2021): *"Further, children’s age-groups (3–14 years) failed to adapt their jaw muscle activity to food hardness."* (15 kata)
- **Catatan Kalibrasi untuk Penulis & Video:**
  1. **Jendela kritis naik tekstur (`coulthard-2009-lumpy-solids-alspac`):** Gunakan narasi paling kuat dan paling jujur: bukti kohort besar ALSPAC (`n = 7.821`) mendukung pengenalan makanan bergumpal (*lumpy*/cincang lunak) **pada rentang usia 6–9 bulan (sebelum menginjak 10 bulan)** — tetap mulai MPASI di **6 bulan** sesuai WHO 2023/IDAI (jangan anjurkan <6 bulan meski kelompok <6 bln di ALSPAC 1991/92 juga makan sayur!). Tegaskan bahwa ini asosiasi jangka panjang (`aOR 1,09–1,33`), bukan vonis permanen bila telat — anak yang telat naik tekstur tetap bisa dilatih bertahap!
  2. **Dampak diet lunak pada rahang & gigi:** Hapus klaim **"gigi berjejal (*crowding*)"** dari sitasi `PMC11945532` (karena `p = 0,333` tidak signifikan!). Bungkus bukti `PMC11945532` (`n = 106`, usia 4–12 thn) & `PMC10887185` (studi pilot `n = 25`, usia 3–5 thn) secara proporsional sebagai **bukti observasional awal** yang menunjukkan keterkaitan dominasi diet lunak dengan *posterior crossbite*, penumpukan plak, karies, dan lebih sempitnya ruang fisiologis gigi sulung — **bukan bukti kausal mutlak** — dan hindari mengutip angka *p*-value yang saling bertentangan di dalam kedua makalah tersebut.
  3. **Kinematika rahang (`PMC7878268`):** Jelaskan secara akurat bahwa keterampilan gerak rahang lateral dan adaptasi otot *masseter* terhadap tekstur keras terus berkembang matang sepanjang masa kanak-kanak hingga remaja (diuji pada usia **3–17 tahun**), sehingga progresi tekstur bertahap sesuai kemampuan oromotor usia sangat masuk akal secara fisiologis.

---

## Blok Bibliografi JSON (`CourseSource` — 17 Sumber Baru Terverifikasi Modul 2 Bagian B)

> **Catatan Integrasi:** 4 sumber lain yang dirujuk pada Lesson `2.5–2.6` sudah tercatat dan terverifikasi di `research/bibliography.json` Modul 1 (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `dewi-2025-screentime-gtm`, `perez-escamilla-2021-rf-guidelines`) sehingga tidak diduplikasi di bawah ini. Seluruh nilai `evidence_type` mematuhi union type `lib/curriculum.ts` secara ketat (`"pedoman" | "systematic_review" | "rct" | "kohort" | "observasional" | "edukasi_klinis"`).

```json
[
  {
    "id": "wilson-2021-oral-sensorimotor",
    "title": "Paediatric oral sensorimotor interventions for chewing dysfunction: A scoping review",
    "publisher": "International Journal of Language & Communication Disorders / PMC8585681 (Wilson E, Simione M, Polley L; 56(6):1316-1333)",
    "year": 2021,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8585681/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "systematic_review"
  },
  {
    "id": "aap-healthychildren-2025-teething",
    "title": "Teething Pain Relief: How to Soothe Your Baby's Discomfort",
    "publisher": "American Academy of Pediatrics Section on Oral Health (HealthyChildren.org, updated 9 July 2025)",
    "year": 2025,
    "url": "https://www.healthychildren.org/English/ages-stages/baby/teething-tooth-care/Pages/Teething-Pain.aspx",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "fda-2024-teething-benzocaine",
    "title": "Safely Soothing Teething Pain in Infants and Children",
    "publisher": "U.S. Food and Drug Administration (FDA Consumer Updates, current as of 26 June 2024)",
    "year": 2024,
    "url": "https://www.fda.gov/consumers/consumer-updates/safely-soothing-teething-pain-and-sensory-needs-babies-and-older-children",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "satter-sdor",
    "title": "The Satter Division of Responsibility in Feeding (sDOR)",
    "publisher": "Ellyn Satter Institute",
    "year": 2026,
    "url": "https://www.ellynsatterinstitute.org/how-to-feed/division-of-responsibility/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "aapd-2025-ecc-policy",
    "title": "Policy on Early Childhood Caries: Consequences and Preventive Strategies",
    "publisher": "American Academy of Pediatric Dentistry (AAPD, Latest Revision 2025; The Reference Manual of Pediatric Dentistry 2026-2027:101-105)",
    "year": 2025,
    "url": "https://www.aapd.org/research/oral-health-policies--recommendations/early-childhood-caries-classifications-consequences-and-preventive-strategies/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "idai-2020-nutrisi-bayi-batita",
    "title": "Nutrisi pada Bayi dan Batita di Era New Normal Pandemi Covid 19",
    "publisher": "Ikatan Dokter Anak Indonesia (IDAI) — dr. Maria Galuh Kamenyangan Sari, Sp.A, M.Kes.; Reviewer: Prof. DR. Dr. Rinawati Rohsiswatmo, Sp.A(K)",
    "year": 2020,
    "url": "https://www.idai.or.id/artikel/seputar-kesehatan-anak/nutrisi-pada-bayi-dan-batita-di-era-new-normal-pandemi-covid-19",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "coulthard-2018-sensory-play",
    "title": "Evaluation of a pilot sensory play intervention to increase fruit acceptance in preschool children",
    "publisher": "Appetite (Coulthard H, Williamson I, Palfreyman Z, Lyttle S; 120:609-615; PMID 29017905)",
    "year": 2018,
    "url": "https://pubmed.ncbi.nlm.nih.gov/29017905/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "rct"
  },
  {
    "id": "goday-2019-pfd-consensus",
    "title": "Pediatric Feeding Disorder: Consensus Definition and Conceptual Framework",
    "publisher": "Journal of Pediatric Gastroenterology and Nutrition / PMC6314510 (Goday PS, Huh SY, Silverman A, et al.; 68(1):124-129)",
    "year": 2019,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6314510/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "pedoman"
  },
  {
    "id": "nix-2021-recipe-4-success",
    "title": "Improving Toddlers' Healthy Eating Habits and Self-regulation: A Randomized Controlled Trial",
    "publisher": "Pediatrics / PMC7780956 (Nix RL, Francis LA, Feinberg ME, Gill S, Jones DE, Hostetler ML, Stifter CA; 147(1):e20193326)",
    "year": 2021,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7780956/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "rct"
  },
  {
    "id": "chatoor-2001-ptfd-observation",
    "title": "Observation of feeding in the diagnosis of posttraumatic feeding disorder of infancy",
    "publisher": "Journal of the American Academy of Child and Adolescent Psychiatry (Chatoor I, Ganiban J, Harrison J, Hirsch R; 40(5):595-602; PMID 11349705)",
    "year": 2001,
    "url": "https://pubmed.ncbi.nlm.nih.gov/11349705/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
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
    "id": "kerzner-2015-feeding-difficulties",
    "title": "A practical approach to classifying and managing feeding difficulties",
    "publisher": "Pediatrics (Kerzner B, Milano K, MacLean WC, Berall G, Stuart S, Chatoor I; 135(2):344-353; PMID 25560449)",
    "year": 2015,
    "url": "https://pubmed.ncbi.nlm.nih.gov/25560449/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "sos-picky-vs-problem-feeder",
    "title": "Picky Eaters vs Problem Feeders Questionnaire",
    "publisher": "SOS Approach to Feeding (Dr. Kay Toomey)",
    "year": 2026,
    "url": "https://sosapproachtofeeding.com/picky-eater-questionnaire/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "edukasi_klinis"
  },
  {
    "id": "coulthard-2009-lumpy-solids-alspac",
    "title": "Delayed introduction of lumpy foods to children during the complementary feeding period affects child's food acceptance and feeding at 7 years of age",
    "publisher": "Maternal & Child Nutrition / PMC6860515 (Coulthard H, Harris G, Emmett P; 5(1):75-85; PMID 19161546)",
    "year": 2009,
    "url": "https://pubmed.ncbi.nlm.nih.gov/19161546/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "kohort"
  },
  {
    "id": "ugolini-2025-diet-consistency-crossbite",
    "title": "Transactional Evaluation of the Influence of Diet Consistency on Transverse Maxillary Deficiency, Plaque Index and Dental Caries in Pediatric Patients: A Cross-Sectional Study",
    "publisher": "Nutrients / PMC11945532 (Ugolini A, Bruni A, Abate A, Chiesa A, Bellesia S, Lanteri V; 17(6):982)",
    "year": 2025,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11945532/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  },
  {
    "id": "boo-gordillo-2024-nutrition-jaws-pilot",
    "title": "Relationship between Nutrition and Development of the Jaws in Children: A Pilot Study",
    "publisher": "Children (Basel) / PMC10887185 (Boo Gordillo P, Marqués Martínez L, Borrell García C, García Miralles E; 11(2):201)",
    "year": 2024,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10887185/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  },
  {
    "id": "almotairy-2021-food-hardness-chewing",
    "title": "Effect of food hardness on chewing behavior in children",
    "publisher": "Clinical Oral Investigations / PMC7878268 (Almotairy N, Kumar A, Grigoriadis A; 25(3):1203-1216)",
    "year": 2021,
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7878268/",
    "accessed": "2026-12-09",
    "verified": true,
    "evidence_type": "observasional"
  }
]
```
