# Style Guide & Kontrak Produksi: Kidomido Course Anti-GTM

Dokumen ini menjadi acuan tunggal untuk seluruh **Content Writer**, **Research Verifier**, **Motion Designer**, **Frontend Engineer**, dan **QA Reviewer** agar seluruh bacaan, video HyperFrames, dan tampilan web terasa seperti satu karya terpadu dari **Kidomido**.

---

## 1. Identitas Brand & Sistem Warna (Master Design System: Palette v1.1 "Teal Kalem")

> **Acuan Master:** `/Users/temamumtaza/Documents/Kidomido Design System/` (`README.md`, `colors_and_type.css`, `docs/COMPONENTS.md`, `docs/ILLUSTRATION_STYLE.md`).
> **Aturan Keras:** **Tanpa maskot, tanpa karakter/wajah manusia, tanpa emoji di copy maupun ikon UI.** Kehangatan brand hadir dari **spot illustrations flat-vector** (`viewBox="0 0 240 240"`, halo lingkaran `cx=120 cy=124 r=96` + 3 confetti) dan ikon **Lucide** (stroke 2px) di dalam icon chip 100-tint.

### 1.1 Palet Resmi "Teal Kalem" v1.1 & Pasangan Kontras WCAG AA

| Token CSS | Hex Utama | 700 (Hover / Teks AA) | 100 (Surface Tint) | Peran Semantik |
| :--- | :--- | :--- | :--- | :--- |
| `--navy` | `#1A2744` | `--navy-900: #0F1A30` | `--blue-100: #E8EBF2` | Teks utama, judul, wordmark, stage data gelap |
| `--teal` | `#12977A` | `--teal-700: #0E7C64` | `--teal-100: #D5F1E8` | **Satu-satunya warna CTA utama**, sukses, progres selesai, solusi & Feeding Rules |
| `--coral` (`--red`) | `#FF5757` | `--coral-700: #E5483F` | `--coral-100: #FFE4E0` | Kidomido Red: logo K, lencana promo/sorotan masalah (dosis terkontrol) |
| `--yellow` | `#FCBF10` | `--yellow-700: #C99300` | `--yellow-100: #FFF2C7` | Star Yellow: sorotan, halo ilustrasi, bintang logo, kutipan |
| `--blue` (`--slate`) | `#5B6B8F` | `--blue-700: #45557A` | `--blue-100: #E8EBF2` | Slate: info ilmiah, sitasi, sekunder, glosarium |
| `--danger` | `#D93B3B` | `#B82B2B` | `#FDECEC` | **Alert Crimson:** khusus error & **Red Flags / Kapan ke Dokter** |
| `--offwhite` (`--bg`) | `#F6F7F4` | `--surface-alt: #F1F0EA` | `--surface: #FFFFFF` | Kanvas halaman terang yang hangat & lembut di mata |

> **Aturan Kartu & Elevasi (Master Design System):**
> - Kartu selalu putih (`#FFFFFF`) atau surface tint lembut (`-100`), sudut membulat (`14–20px`), bayangan navy lembut (`--shadow-sm` / `--shadow-md`).
> - **Jangan gunakan garis tepi kiri tebal (*left-border stripe*) pada kartu.** Tunjukkan kategori menggunakan **icon chip lingkaran 100-tint** atau **pill badge**.
> - Hanya **satu CTA primer Teal** per tampilan dengan `--shadow-cta` (`0 8px 20px rgba(18,151,122,0.32)`).
> - Target sentuh mobile **≥ 44px** (`--tap-min`), input font **≥ 16px**.

### 1.2 Tipografi

- **Display / Judul / Angka Data:** **Fredoka** (`600`–`700`), sentence-case ramah (bukan ALL CAPS panjang kecuali label badge pendek di video), wajib `font-variant-numeric: tabular-nums` pada angka statistik, timer, dan skor.
- **Body / Paragraf / Label UI:** **Poppins** (`400`, `500`, `600`), ukuran baca minimal `16px` (`1rem`), `line-height: 1.75` untuk bacaan panjang, lebar kolom baca maksimal `68ch–72ch` agar nyaman dibaca di HP maupun desktop.

---

## 2. Nada Bahasa & Gaya Penulisan (Bahasa Indonesia)

### 2.1 Sapaan & Persona
- **Sapaan wajib:** **"Bunda dan Ayah"** (atau **"orang tua"** dalam kalimat umum). Hindari format garis miring yang menggabungkan kedua sapaan, singkatan `"Bun"` yang digabung tanda miring atau ampersand, kebocoran `"Anda"` atau `"kamu"`, serta pujian yang mengecualikan salah satu orang tua (misalnya *"Bunda hebat!"*). Sapaan singkat **"Bun"** hanya boleh dipakai untuk panggilan santai berdiri sendiri di media sosial ringan, dan bila menjadi subjek/objek dalam kalimat wajib ditulis lengkap **"Bunda"**.
- **Nada:** Hangat, empatik, menenangkan, tidak menghakimi, tidak menakut-nakuti, namun tegas saat membahas bukti ilmiah dan *Red Flags*.
- **Contoh nada yang tepat:**
  - *"Tenang, Bunda dan Ayah. Kita tidak sendirian menghadapi fase ini. Hampir semua orang tua pernah merasa cemas melihat mangkuk makan kembali utuh."*
  - *"GTM bukan tanda anak nakal atau orang tua gagal memasak. Mari kita telusuri pelan-pelan apa yang sebenarnya sedang terjadi pada tubuh dan kebiasaan makan si kecil."*
- **Hindari:**
  - Nada menyalahkan (*"Kesalahan fatal ibu adalah…"* → ubah menjadi *"Jebakan yang sering tanpa sadar terjadi adalah…"*).
  - Menakut-nakuti berlebihan (*"Anak pasti bodoh jika GTM"* → ubah menjadi *"Meta-analisis menunjukkan gagal tumbuh yang tidak tertangani berkaitan dengan penurunan rata-rata skor kognitif, sehingga deteksi dini sangat penting"*).
  - Jargon medis mentah tanpa penjelasan: setiap istilah medis pertama kali muncul wajib disertai penjelasan sederhana dalam kurung atau dibungkus `<Glossary term="..." />`.

### 2.2 Standarisasi Istilah Baku

| Gunakan | Hindari / Catatan |
| :--- | :--- |
| **GTM (Gerakan Tutup Mulut)** | Jelaskan di awal bahwa GTM adalah istilah populer untuk perilaku penolakan makan, bukan diagnosis penyakit tunggal. |
| **MPASI** (tanpa tanda hubung, huruf besar semua) | Bukan "MP-ASI" kecuali dalam kutipan judul sumber resmi. |
| **Batita** (bawah tiga tahun, 1–3 tahun) / **Baduta** (bawah dua tahun, 0–23 bulan) / **Balita** (bawah lima tahun) | Sesuaikan persis dengan kelompok usia pada studi yang dikutip! Jangan mencampur batita dengan balita. |
| **Alergi Protein Susu Sapi (APSS)** | Boleh disebut "alergi susu sapi" di judul ringan, tetapi jelaskan istilah medis APSS di teks. |
| **Anemia Defisiensi Besi (ADB)** | Konsisten gunakan singkatan ADB setelah penyebutan pertama. |
| **Feeding Rules** / **Aturan Makan** | Tulis miring *feeding rules* pada penyebutan pertama bersama padanannya, selanjutnya boleh tegak sebagai istilah umum di course. |
| **Division of Responsibility (sDOR)** | Atribusi resmi ke Ellyn Satter Institute. |
| **Red Flags (Tanda Bahaya)** | Selalu padankan dengan "Tanda Bahaya". |
| **Dokter Spesialis Anak (Sp.A)** | Jangan menulis "dokter biasa" untuk rujukan; sebutkan Sp.A, Sp.KFR, Sp.KGA, Ahli Gizi, Psikolog Anak sesuai peran. |
| **Istilah asing** (*food neophobia*, *grazing*, *weight faltering*, *silent aspiration*) | Cetak miring (*italic*) dan tautkan ke `<Glossary />`. |

### 2.3 Kontrak Anti-Slop Copywriting (Web, MDX, VO, & Teks Layar Video)

Aturan berikut berlaku permanen untuk seluruh tulisan publik Kidomido (halaman web, bacaan MDX, kuis, email, worksheet PDF, media sosial, naskah VO, dan teks layar video):

1. **Nol em dash (`U+2014`) di seluruh teks publik, VO, dan teks layar video:** Dilarang menggunakan tanda pisah panjang (`U+2014`) di mana pun, termasuk judul, paragraf, opsi kuis, sitasi mikro, disclaimer halaman bacaan MDX, kartu perbandingan, dan subtitle `.vtt`. Gunakan titik (`.`), koma (`,`), titik dua (`:`), atau tanda kurung `()`. Tanda en-dash (`–`) tetap dipakai khusus untuk rentang angka/usia tanpa spasi (misalnya `6–23 bulan`, `500–600 mL`).
2. **Batas kapitalisasi (ALL-CAPS):** Huruf kapital penuh hanya diizinkan untuk akronim baku (`GTM`, `MPASI`, `WHO`, `IDAI`, `IGD`, `ADB`, `APSS`, `PFD`, `ECC`, `AAPD`, `NICE`) dan tag kategori mikro maksimal 3 kata. Judul utama, subjudul, kartu, tombol, dan slab pill di video wajib memakai sentence case Fredoka yang ramah dibaca. Hindari ALL-CAPS di tengah kalimat untuk menekankan kata.
3. **Daftar hitam kosakata terjemahan AI dan klise:**
   - Hindari kata dan frasa berikut, lalu ganti dengan bahasa Indonesia yang konkret dan natural: `berbasis` (ganti dengan `mengacu pada`, `merujuk pada`, `sesuai pedoman`, atau `dari`), `jendela emas`, `data emas`, `standar emas`, `peta langkah`, `kompas tenang`, `perjalanan belajar`, `mengurai`, `terpecah`, `krusial`, `komprehensif`, dan `optimal` generik tanpa takaran klinis.
   - Hindari pola *negative parallelism* (`Bukan sekadar X, melainkan Y` atau `Bukan hanya X, tapi juga Y`), pembuka klise berulang (`Kabar baiknya,`, `Tarik napas`, `peluk diri sendiri`), pembuka mekanis `Artinya,` tepat sesudah `<Quote>`, pujian chatbot di widget (`Tepat sekali!`, `Mantap!`, `Bunda hebat!`), tanda kutip berlebihan (*scare quotes*), bold berlebihan (cukup 1–2 frasa penting per paragraf), serta bocoran istilah produksi internal (`Fase 1/2/3`, `HyperFrames`, `Video Generatif`) di antarmuka pengguna.
4. **Standar sapaan konsisten:** Selalu gunakan **`Bunda dan Ayah`** (atau `orang tua` dalam konteks umum). Hindari format garis miring pemisah sapaan, `"Anda"`, dan `"kamu"`.
5. **Tes baca lisan TTS Putri (`vo-script.txt`):** Setiap naskah VO wajib diuji baca nyaring agar terdengar alami saat dibacakan suara `Putri – Soft & Friendly`. Hindari daftar poin bertitik dengan konjungsi kaku seperti `Maupun...` atau `Juga bila...`, jaga konsistensi ejaan singkatan (`i-de-a-i`, `we-ha-o`, `ge-te-em`), patuhi **NOL disclaimer medis di dalam VO**, ucapkan langsung angka kunci (kalori, mL susu, gram/persentil kurva) dengan batas maksimal **`0–1×` frasa `"di layar"` per video**, serta hadirkan pembuka dan penutup yang bervariasi antar-video tanpa membacakan ulang ceklis MDX.

---

## 3. Aturan Kredibilitas, Sitasi & Angka (TIDAK BOLEH DILANGGAR)

1. **Verifikasi Wajib:** Setiap angka, persentase, rentang usia, jumlah sampel (`n`), nilai statistik (`r`, `p`, `d`, OR/RR), kutipan, dan URL **wajib diverifikasi dari sumber primernya** pada Fase 1 sebelum masuk ke file `.mdx` atau naskah video.
2. **Nol Fabrikasi:** Dilarang mengarang angka, tahun, kutipan, nama ahli, atau URL. Jika sumber tidak dapat diakses atau diverifikasi sepenuhnya → tulis penanda `[[PERLU VERIFIKASI: alasan singkat]]` di teks dan catat di `qa/verification-log.md`.
3. **Kejujuran Kekuatan Bukti:**
   - **Pedoman Resmi (WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, CDC):** *"Pedoman resmi IDAI merekomendasikan…"*
   - **Systematic Review / Meta-Analysis:** *"Tinjauan sistematis dari X studi menyimpulkan…"*
   - **RCT (Uji Acak Terkontrol):** *"Uji acak terkontrol membuktikan intervensi ini meningkatkan…"*
   - **Kohort / Observasional / Potong-Lintang (*cross-sectional*):** WAJIB jelaskan bahwa studi potong-lintang menunjukkan **hubungan/korelasi**, **bukan sebab-akibat langsung**.
4. **Format Penulisan Angka (Bahasa Indonesia):**
   - Desimal menggunakan **koma**: `21,5%`, `r = 0,751`, `p < 0,001`, `d = 0,95`.
   - Ribuan menggunakan **titik**: `1.000 hari`, `500–600 mL`.
   - Satuan ditulis dengan spasi: `500 mL`, `30 menit`, `200 kkal/hari`, `6–8 bulan`.
   - Rentang menggunakan tanda en-dash (`–`) tanpa spasi: `6–23 bulan`, `2–3 jam`.
   - **Sinkronisasi lintas lapis:** Setiap angka di **video** HARUS identik 100% dengan **bacaan MDX** dan **file riset (`research/modul-0X-evidence.md`)**.
5. **Sitasi Inline:**
   - Gunakan `<Cite id="source-id" />` tepat setelah klaim ilmiah secara konsisten (standar Kidomido: **tepat sebelum titik** atau langsung setelah klaim kunci, misal: `…mencapai 21,5% <Cite id="kemenkes-2024-ski-2023" />.`).
   - Setiap `id` pada `<Cite id="..." />` **wajib terdaftar** di array `sources` pada frontmatter lesson tersebut.
6. **Kutipan Langsung:** Maksimal **≤ 25 kata**, wajib memakai `<Quote by="..." source="..." />`. Jangan menyalin paragraf dari sumber.
7. **Larangan Merek Komersial:** Jangan menyebut merek susu formula, suplemen zat besi, vitamin, atau makanan bayi komersial. Sebutkan kandungan/kategorinya saja (misal: *"formula terhidrolisis ekstensif sesuai resep dokter"*).
8. **Disclaimer Medis Wajib (Khusus Halaman Bacaan MDX, NOL di Video):**
   - Setiap lesson di **Modul 2** dan **Modul 5** (serta **Lesson 0** dan **Penutup**) wajib menyertakan `<Callout type="disclaimer" title="Catatan Medis Penting">` secara tekstual di halaman bacaan MDX bahwa materi bersifat edukatif dan bukan pengganti pemeriksaan langsung dokter spesialis anak.
   - Setiap lesson yang menyentuh kondisi medis wajib menyertakan kotak Crimson `<Callout type="doctor" title="Kapan Harus ke Dokter?">` di halaman bacaan MDX.
   - **Kontrak tegas video:** Di dalam seluruh video (baik narasi VO maupun teks on-screen), berlaku aturan **NOL disclaimer medis**. Disclaimer medis hanya hadir secara tekstual di halaman bacaan MDX agar ritme video tetap jernih dan tidak berulang-ulang.
9. **Hak Cipta & Atribusi Alat Klinis:**
   - Skala/instrumen klinis (mBSFS-C, kurva WHO, kuesioner SOS, sDOR) dibuat ulang sebagai SVG/komponen orisinal dengan atribusi penulis/lembaga yang jelas dan dicatat di `ASSET-LICENSES.md`.

---

## 4. Kontrak Authoring File MDX (`content/modul-0X/0X-0Y-slug.mdx`)

### 4.1 Frontmatter Wajib

```yaml
---
id: "1.1"
module: 1
moduleSlug: "modul-01"
slug: "apa-itu-gtm"
title: "Apa itu GTM? Normal vs Bermasalah"
subtitle: "Memahami definisi operasional GTM dan bedanya dengan fase food neophobia normal"
duration_read: "7 menit"
duration_video: "3:30"
free_preview: true
video:
  html: "/videos/l-1-1/index.html"
  mp4: "/videos/l-1-1.mp4"
  poster: "/videos/l-1-1.jpg"
  captions: "/videos/l-1-1.vtt"
objectives:
  - "Memahami definisi operasional GTM menurut IDAI"
  - "Membedakan food neophobia normal dengan penolakan makan bermasalah"
key_takeaways:
  - "GTM adalah gejala perilaku penolakan makan, bukan diagnosis penyakit tunggal."
  - "Food neophobia adalah fase wajar yang dapat memanjang bila salah ditangani."
evidence_level: "pedoman IDAI + edukasi klinis RS pendidikan"
sources:
  - id: "idai-gtm"
    title: "Gerakan Tutup Mulut (GTM) pada Batita"
    publisher: "Ikatan Dokter Anak Indonesia (IDAI)"
    year: 2015
    url: "https://www.idai.or.id/artikel/klinik/asi/gerakan-tutup-mulut-gtm-pada-batita"
    accessed: "2026-12-08"
    verified: true
    evidence_type: "pedoman"
---
```

### 4.2 Anatomi Wajib Setiap Lesson

1. **Hook** (2–4 kalimat skenario nyata di rumah; boleh memakai `<Callout type="story">` atau paragraf pembuka hangat).
2. **Disclaimer Medis** (khusus Lesson 0, semua Modul 2, dan semua Modul 5).
3. **Tujuan Belajar** (otomatis dirender dari frontmatter `objectives`, atau diperkuat secara ringkas).
4. **Isi Inti:** dibagi sub-bab `##` dan `###` pendek (maks 3–4 kalimat per paragraf), kaya `<Cite id="..." />`, `<Glossary term="..." />`, dan `<Timestamp t="m:ss" />` untuk merujuk momen kunci di video.
5. **Visual Minimal 2 per Lesson:** kombinasi `<Diagram>` (SVG/diagram terstruktur), grafik data, infografik tabel perbandingan.
6. **Kutipan Pedoman/Ahli:** minimal 1 `<Quote>` (≤ 25 kata).
7. **Blok Interaktif Minimal 2 per Lesson:** pilih komponen yang relevan dari pustaka 21 komponen (hindari pola sama berulang).
8. **"Coba di Rumah":** langkah praktis konkret (`<Checklist persist />` atau `<Callout type="tip">`).
9. **Mitos vs Fakta:** gunakan `<FlipCard>` bila relevan.
10. **"Kapan Harus ke Dokter":** kotak Crimson `<Callout type="doctor">` untuk setiap lesson bernuansa medis.
11. **Ringkasan & Kuis:** 3–5 soal `<Quiz>` lengkap dengan pembahasan per pilihan jawaban.
12. **Daftar Pustaka:** dirender otomatis di bawah lesson dari frontmatter `sources` (tetap boleh dirujuk di teks).

### 4.3 Daftar 21 Komponen MDX Tersedia (`app/components/course/`)

| Komponen | Props Utama | Catatan Penggunaan |
| :--- | :--- | :--- |
| `<Callout>` | `type="info\|tip\|warning\|danger\|doctor\|disclaimer\|story"`, `title` | Gunakan `doctor` untuk kotak Crimson "Kapan ke Dokter". |
| `<Cite>` | `id` | Popover interaktif membaca `sources` frontmatter lesson. |
| `<Quote>` | `by`, `source?`, `year?` | Maksimal 25 kata isi kutipan. |
| `<Diagram>` | `title`, `caption?`, `type?`, `nodes?` atau `children` (SVG) | Kontainer visual aksesibel dengan deskripsi layar. |
| `<FlipCard>` | `front`, `back`, `frontLabel?="MITOS"`, `backLabel?="FAKTA"` | Kartu balik klik/keyboard-accessible. |
| `<Tabs>` / `<Tab>` | `items={[{ id, label, content }]}` atau children `<Tab label="...">` | Perbandingan usia / skenario. |
| `<Accordion>` | `items={[{ id, title, content }]}` | Pertanyaan lanjutan / detail klinis. |
| `<Quiz>` | `id`, `title?`, `questions={[{ question, options, correctIndex, explanation }]}` | Skor tersimpan di `localStorage`. |
| `<Checklist>` | `id`, `title`, `items={[{ id, label, hint? }]}`, `persist?` | Ceklis praktik harian tersimpan lokal. |
| `<SelfAssessment>` | `id`, `title`, `disclaimer`, `questions`, `thresholds` | Skrining reflektif non-diagnostik. |
| `<Calculator>` | `mode="milk-limit\|mpasi-energy\|meal-spacing"` | Kalkulator gizi & jadwal mengacu pada pedoman IDAI, WHO, dan AAP. |
| `<TextureLadder>` | `initialStage?="6-8\|9-11\|12-23"` | Tangga tekstur, frekuensi, volume, & target energi MPASI. |
| `<ScheduleBuilder>` | `defaultAge?="6-8\|9-11\|12-23"` | Penyusun jadwal makan–susu–tidur (bisa dicetak). |
| `<ProblemSolutionMatrix>` | `compact?` | 11 pemicu non-medis + filter kategori + kartu solusi. |
| `<RedFlagChecker>` | `compact?` | Ceklis tanda bahaya pertumbuhan & klinis → rekomendasi tegas. |
| `<GrowthCurveDemo>` | `initialScenario?="normal\|flat\|drop"` | Demo kurva BB/U WHO (data ilustrasi edukatif). |
| `<FoodJournal>` | `compact?` | Jurnal makan 7 hari + BAB mBSFS-C + ekspor CSV & cetak. |
| `<StoolScale>` | `selectable?`, `onSelect?` | Ilustrasi SVG orisinal mBSFS-C (atribusi Lane et al., 2011). |
| `<FoodChainBuilder>` | `preset?` | Penyusun rantai *accepted food → bridge → target food*. |
| `<Glossary>` | `term`, `children?` | Tooltip interaktif terhubung ke `lib/glossary-data.ts`. |
| `<CaseStudy>` | `title`, `scenario`, `choices={[{ label, outcome, feedback, isRecommended }]}` | Studi kasus bercabang *"Apa yang Bunda dan Ayah lakukan?"*. |
| `<Timestamp>` | `t="1:24"`, `label?` | Lompat ke detik tertentu pada video player di atas. |

---

## 5. Standar Video HyperFrames (`videos/l-X-Y/`)

1. **Resolusi & Mesin:** `1920×1080`, HTML + CSS + GSAP 3 (`window.__timelines`), mengikuti kontrak `Kidomido Intro` (`CLAUDE.md` / `AGENTS.md`).
2. **Referensi Gaya (Bukan Dipakai Mentah):** Proyek `/Users/temamumtaza/.hyperframes-studio/Kidomido Intro/` adalah **contoh referensi gaya visual, ritme gerak, dan standar teknis HyperFrames semata**. **Jangan pernah menyalin atau menayangkan video contoh tersebut mentah-mentah** ke produksi maupun draft (termasuk untuk Lesson 0). Seluruh 11 video inti (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`–`l-2-3`, `l-3-1`–`l-3-2`, `l-4-1`–`l-4-2`, `l-5-1`) diproduksi orisinal dengan naskah, brief produksi, data terverifikasi, VO baru, dan komposisi baru yang mengacu pada Master Design System Kidomido (Palette v1.1 "Teal Kalem", `Fredoka`, `Poppins`, `public/brand/`). Jangan pernah mengubah folder asli `Kidomido Intro/`.
3. **Bahasa Visual Wajib: Hyper-Editing / Rapid Cuts × 100% Vektor/Three.js × Presentasi Seimbang (*Voice Guides, Visual Details*):**
   - **Nol Generative Image (100% Generatif Kode: Vektor SVG / Three.js / Canvas Prosedural):** Dilarang memakai AI *generative image* / gambar raster PNG/JPG generatif / foto stok. Seluruh ilustrasi & objek visual hanya boleh dibuat secara **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**.
   - **Hyper-Editing / Kinetic Editing / Fast-Paced Rapid Cuts:** Teks display Fredoka wajib **bold super kinetik** dengan potongan cepat (`0.15s–0.28s` *snap-slam*, *whip-cut*, *match-cut*, *punch-in*, *kinetic typography cascade*). Dilarang animasi lambat/mengambang/statis.
   - **Hampir Tiap Kata Ada Visualnya (*Word-Level Visual Density*):** Setiap `1–3 kata` (`0.3–1.2 detik` mengikuti word timestamps VO) wajib memicu aksi visual nyata (teks kinetik berganti/menghentak, ikon/SVG kustom pop atau bergerak, angka/meter melompat, *cut-in* callout, highlight sweep, atau perubahan kamera). **Dilarang layar diam > `1.2 detik` saat VO berbicara.**
   - **VO = Presentasi Natural + Angka Kunci Langsung, Visual = Detail Kaya & Seimbang:** Narasi VO dibawakan luwes dan mengalir selayaknya presenter hangat yang berbicara langsung dengan Bunda dan Ayah tanpa mendiktekan nomor peraturan atau deretan tahun studi secara kaku, **tetapi angka kunci penting (kalori, mL susu, gram/persentil kurva) wajib diucapkan langsung di VO** dengan maksimal **`0–1×` frasa `"di layar"` per video**. Lapisan visual di video melengkapi secara seimbang dengan sumber & tahun lengkap, tabel/kurva presisi, anotasi proses, dan diagram perbandingan rinci lewat *rapid progressive reveal* / *spotlight* / *scrubber* yang tetap lega (`25–35%` whitespace, anti-slide PPT, anti-website).
   - Selang-seling panggung gelap (`#0F1A30` / `#1A2744`) ↔ terang (`#F6F7F4` / `#F8F7F3`) ↔ color-block semantik (Teal `#12977A`, Coral `#FF5757`, Yellow `#FCBF10`, Slate/Blue `#45557A`/`#4E9FE5`, Crimson `#B82B2B`).
   - Minimal 2 lapis permukaan per adegan (dot-grid / radial bloom + foreground).
   - Tanda tangan gerak: **slab pill miring** (`rotation: -2deg` s.d. `-3deg`), **angka/kata hantu raksasa**, **instrumen data SVG** (gauge, bar chart, dial, kurva), **transisi morfik bermotivasi** (zoom dome, whip-pan, 3D flip, diagonal wipe, **zero generic fade-slide**).
   - **Sitasi Mikro di Layar:** Setiap kali angka/klaim ilmiah muncul di layar, tampilkan sumber singkat di pojok bawah (misal: `Sumber: WHO Guideline 2023`, ukuran `22px–24px` dengan `data-layout-ignore`, kontras jelas).
   - **Patuhi Kontrak Anti-Slop (Bagian 2.3):** Nol em dash (`U+2014`) pada teks layar, sitasi, kartu, dan subtitle; judul serta slab pill memakai sentence case Fredoka (ALL-CAPS hanya untuk akronim atau tag mikro maksimal 3 kata); nol frasa klise AI.
4. **Kontrak Produksi & Editorial Video Permanen (4 Aturan Wajib):**
   - **NOL disclaimer medis di dalam video:** Dilarang memasukkan disclaimer medis dalam bentuk apa pun pada narasi VO maupun teks on-screen (termasuk banner sudut, kartu penutup, atau catatan kaki video). Disclaimer medis hanya hadir secara tekstual di halaman bacaan MDX.
   - **Satu Konsep, Satu Rumah Utama VO:** Setiap video hanya memegang wilayah materinya sendiri tanpa mengulang materi video lain. Daftar lengkap *Red Flags* (pertumbuhan & klinis) serta batas evaluasi 2 minggu ke Sp.A hanya muncul di `l-5-1`.
   - **Maksimal `0–1×` frasa `"di layar"` per video:** Angka kunci penting (target kalori harian, batas mL susu, ambang gram atau ruang persentil kurva) wajib diucapkan langsung di dalam narasi VO agar pendengar menangkap intinya tanpa harus selalu menoleh ke layar.
   - **Variasi pembuka & penutup antar-video:** Setiap video memakai sudut pembuka dan penutup yang segar sesuai topiknya. Dilarang memakai cetakan 5-babak seragam lintas video atau membacakan ulang daftar ceklis halaman MDX.
5. **Alur Produksi Wajib Terkunci per Video (JANGAN LOMPAT URUTAN):**
   1. **Siapkan Naskah VO & Brief (`videos/l-X-Y/`):** `vo-script.txt` (presentasi natural) & `PRODUCTION-BRIEF.md` (Kartu produksi, *Director's Read*, *Shot Sheet* 3-lapis, guardrail medis, brief thumbnail, & peta `<Timestamp />`).
   2. **Generate VO DULU via HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`):** Suara wajib Bahasa Indonesia **`Putri – Soft & Friendly`** → simpan per scene `assets/audio/vo-s01.mp3`..`vo-sNN.mp3` + word-level timestamps `vo-sXX.transcript.json`, lalu ukur durasi aktual tiap clip via `ffprobe`.
   3. **Susun Storyboard & Word-Level Beat Sheet:** Berdasarkan `vo-sXX.transcript.json` aktual, petakan hampir setiap kata (`1–3 kata` / `0.3–1.2 detik`) ke visual, *rapid cuts*, teks kinetik, ilustrasi SVG kustom, dan detail data/sumber.
   4. **Bangun Komposisi HyperFrames (`index.html` + `compositions/s01..sNN.html`):** Track 2 VO sudah terpasang sejak awal, animasi Hyper-Editing terkunci presisi per detik kata VO, SFX mikro rapat, dan BGM auto-ducking / `voiceover carve` (`-16` s.d. `-18 dB`).
   5. **Verifikasi & Render:** Jalankan `npx -y hyperframes check --strict --json` (wajib 0 error, 0 warning) → `npx -y hyperframes snapshot` (inspeksi visual tiap adegan) → STOP untuk persetujuan preview → ekspor `.mp4`, poster `.jpg`, dan subtitle `.vtt` (dari `vo-sXX.transcript.json` aktual) ke `public/videos/`.
