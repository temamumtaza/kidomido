# Master Video Production Playbook & Index — Kursus Anti-GTM Kidomido

Dokumen ini adalah pusat kendali untuk memproduksi **11 video inti** Kursus Anti-GTM Kidomido (dari total **21 unit**: **11 unit video inti + 10 unit panduan interaktif tanpa video**) satu per satu secara konsisten — baik memakai **HyperFrames** (HTML + CSS + GSAP `1920×1080`, 30 fps) maupun studio motion graphic (*After Effects / DaVinci / Motion*).

- **Total Video Inti:** **11 video** (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`, `l-2-2`, `l-2-3`, `l-3-1`, `l-3-2`, `l-4-1`, `l-4-2`, `l-5-1`)
- **Total Adegan (*Scenes*):** **107 scene**
- **Total Naskah VO:** **5.658 kata** (`43 menit 08 detik` / `~0,72 jam` total durasi pada ritme presenter hangat `~130–132 kata/menit`)
- **Kelengkapan per Folder (`videos/l-X-Y/`):**
  1. `PRODUCTION-BRIEF.md` (`41–68 KB` per video) — Kartu produksi, Visual DNA, prinsip **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*)**, panduan pelafalan, arahan suara & CLI TTS, desain musik/SFX, *Director's Read* VO beranotasi, *Shot Sheet* scene-by-scene lengkap (`1920×1080`, hex Palette v1.1, spesifikasi SVG & grafik data yang lebih detail secara *balanced*, kinetic word-sync, sitasi mikro di layar, transisi morfik nol *fade-slide*), guardrail akurasi medis + tabel verifikasi angka, brief thumbnail `1920×1080`, dan peta saran `<Timestamp />` MDX.
  2. `vo-script.txt` — **100% plain text bersih siap rekam / TTS** (tanpa `#`, `[`, `]`, markdown, atau emoji; paragraf dipisah baris kosong tepat per scene; angka & satuan ditulis ramah telinga; `i-de-a-i` konsisten di seluruh 11 naskah).
  3. *(Khusus `l-0-0`, `l-1-1`, dan `l-1-2` juga menyimpan `STORYBOARD.md` ringkas awal.)*

---

## 1. Standar Visual DNA Global (Palette v1.1 "Teal Kalem")

| Token / Peran | Kode Hex Resmi | Pemakaian Wajib di Video |
| :--- | :--- | :--- |
| **Navy (Panggung Gelap & Teks Utama)** | `#1A2744` · `#0F1A30` | Latar panggung gelap, teks headline terang, wordmark, kontras tinggi |
| **Teal (Ketenangan, Solusi, CTA Primer)** | `#12977A` · `#0E7C64` · `#D5F1E8` | Satu-satunya warna CTA primer, panggung solusi, centang, highlight sehat |
| **Kidomido Red (Masalah Terkontrol & Aksen Brand)** | `#FF5757` · `#E5483F` · `#FFE4E0` | Sorotan masalah pengasuhan/mitos, elemen mark logo |
| **Star Yellow (Sorotan Energi & Kutipan)** | `#FCBF10` · `#FFF2C7` | Halo hangat, jendela kritis/poin emas, highlight angka penting |
| **Slate (Data Ilmiah & Sitasi)** | `#5B6B8F` · `#45557A` · `#E8EBF2` | Panggung blok data, diagram ilmiah, chip metadata & sumber |
| **Alert Crimson (Khusus Red Flags & IGD)** | `#D93B3B` · `#B82B2B` · `#FDECEC` | **Hanya** untuk tanda bahaya klinis/pertumbuhan, larangan bahaya, & Kapan ke Dokter |
| **Off-White (Kanvas Terang)** | `#F6F7F4` · `#FFFFFF` | Kanvas utama terang, kartu instrumen, tabel/grafik bersih |

### Aturan Visual & Motion Keras (Berlaku untuk Seluruh 11 Video Inti)
1. **Resolusi & Frame Rate:** `1920×1080`, `30 fps`, *safe area* tipografi `96px` horizontal × `72px` vertikal agar terbaca nyaman di layar HP (mayoritas orang tua menonton dari HP).
2. **Tipografi:** **Fredoka** (`600`–`700`, sentence-case display kinetik + `font-variant-numeric: tabular-nums` wajib untuk angka/grafik) + **Poppins** (`400`–`600`, label instrumen & sitasi mikro `24px–28px` di pojok bawah layar). File font: `public/fonts/Fredoka.woff2`.
3. **Nol Maskot, Nol Wajah/Karakter Manusia, Nol Emoji, Nol *Left-Border Stripe*:** Kehangatan dibangun dari objek flat-vector SVG (mangkuk, sendok, Buku KIA, grafik, gelas ukur, kursi makan, stetoskop datar, dsb.), ikon Lucide `stroke-width: 2px` dalam **chip lingkaran tint-100**, serta aset brand siap pakai di `public/brand/` (`logo-mark.svg` + 15 `illo-*.svg`).
4. **Selang-Seling Permukaan (≥ 2 lapis per scene):** Jangan pernah menaruh dua scene berturutan dengan permukaan latar identik. Gunakan rotasi panggung gelap (`#0F1A30`/`#1A2744`) ↔ terang (`#F6F7F4`) ↔ *color-block* (`#12977A`/`#45557A`/`#D93B3B`), selalu diperkaya lapis latar (*dot-grid*, mesh glow lembut, teks/angka hantu `opacity 0.05–0.08`).
5. **Tanda Tangan Gerak (Zero Generic Fade-Slide):** Gunakan *slab pill* miring (`-2deg` s.d. `-3deg`), drift kamera `#world` bernapas halus, *kinetic word-sync*, dan **transisi morfik bermotivasi** (iris wipe, split, zoom-dive, card flip 3D, morph batang ke kurva, ribbon pan, curtain rise).
6. **Sitasi Mikro Wajib di Layar (`source_on_screen`):** Setiap angka statistik, batas porsi/susu, atau rekomendasi pedoman yang muncul di layar wajib disertai sitasi kecil (`Poppins 22–28px`) di sudut bawah layar pada momen angka itu tampil, dan nilainya harus **100% identik** dengan bacaan `.mdx` dan `research/modul-0X-evidence.md`.
7. **Prinsip Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** Perlakukan **VO hanya sebagai patokan alur & pemandu cerita yang natural** (selayaknya presenter hangat berbicara mengalir — tidak membacakan setiap angka, tahun studi, atau daftar teknis secara kaku). Sebaliknya, **isi visual di layar boleh dan dianjurkan lebih detail dari ucapan VO secara seimbang (*balanced*)** — menampilkan sumber & tahun lengkap, angka tabel/kurva presisi, teks penjelas mikro pelengkap, serta diagram mendalam melalui *progressive reveal / spotlight / scrubber* dengan ruang bernapas lega (`25–35%` whitespace), tetap 0 overlap dan anti-PPT/anti-website.
8. **Nol Reuse Mentah `Kidomido Intro`:** Proyek `Kidomido Intro` hanya menjadi acuan teknis/rasa gerak, bukan dipakai mentah (dan klaim `>60%` nasional tidak boleh digunakan di mana pun).

---

## 2. Alur Produksi 1-per-1 (Dari Brief ke Web App)

Untuk setiap video `videos/l-X-Y/`:

1. **Generate Audio VO (atau Rekam Talent):**
   ```bash
   export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH"
   node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
     --file videos/l-X-Y/vo-script.txt \
     --out videos/l-X-Y/assets/vo.wav \
     --instructions "<salin --instructions spesifik dari Bagian 2 PRODUCTION-BRIEF.md>"
   ```
   - Suara default: hangat, empatik, tenang, tidak menggurui, menyapa **"Bunda dan Ayah"** serta **"si kecil"**, tempo `~128–132 kata/menit`.
   - Jika memakai pengisi suara manusia (*voice talent*), berikan Bagian 3 (*Director's Read*) di `PRODUCTION-BRIEF.md` untuk arahan intonasi + `vo-script.txt` untuk teleprompter.
2. **Desain Musik Bed & Mixing Audio:**
   - Musik latar lembut-hangat (*warm acoustic marimba / gentle plucked piano / soft lo-fi felt*, `88–104 BPM` untuk edukasi tenang; lebih melandai di segmen *Alert Crimson*).
   - **Ducking otomatis:** turunkan musik bed `-16 dB` hingga `-18 dB` di bawah VO saat narasi aktif; naikkan lembut (*swell*) di transisi antar-babak (`0.4s–0.8s`) dan penutup.
   - **SFX Mikro:** pilih bunyi halus & organik (*soft wooden pop*, *subtle paper slide*, *gentle chime*, *warm tick*, *low calm tone* untuk Red Flag) — hindari SFX kartun keras/mengagetkan.
3. **Produksi Visual Scene-by-Scene (`s01`..`sNN`):**
   - Ikuti **Bagian 4 (Shot Sheet)** di `PRODUCTION-BRIEF.md` untuk komposisi, hex, aset SVG, pemicu *kinetic word-sync*, sitasi layar, dan transisi morfik.
   - Cek **Bagian 5 (Guardrail Akurasi Medis & DO NOT SAY/SHOW)** sebelum *final export*.
4. **Export & Integrasi ke Platform Web (`public/videos/`):**
   - Simpan hasil render ke jalur yang sudah terhubung di frontmatter seluruh 11 unit video `.mdx`:
     - HTML generatif (bila memakai HyperFrames): `public/videos/l-X-Y/index.html`
     - Video MP4 (`H.264`, `1920×1080`, `30 fps`, AAC stereo `-14 LUFS`): `public/videos/l-X-Y.mp4`
     - Subtitle: `public/videos/l-X-Y.vtt`
     - Thumbnail / Poster (ikutilah Bagian 6 `PRODUCTION-BRIEF.md`): `public/videos/l-X-Y.jpg`
   - Setelah durasi VO final diketahui, kalibrasi peta `<Timestamp t="m:ss" />` di Bagian 6 brief ke detik aktual lalu tempelkan pada file `content/modul-0X/*.mdx` terkait.

---

## 3. Glosarium Pelafalan Global (Referensi Talent / TTS)

| Istilah | Pelafalan / Panduan Lisan | Muncul di Video |
| :--- | :--- | :--- |
| **IDAI** | "i-de-a-i" (atau "Ikatan Dokter Anak Indonesia" pada penyebutan pertama) | Hampir semua video |
| **WHO / AAP / AAPD / ESPGHAN / NASPGHAN / NIAID / IAUI** | "we-ha-o", "a-a-pe", "a-a-pe-de", "es-pe-gan", "nas-pe-gan", "ni-aid", "i-a-u-i" | M1–M5 |
| **Food Neophobia** | "fud ni-o-fo-bi-a" | `1.1`, `4.4` |
| **Mindless Eating** | "maind-les i-ting" | `2.2` |
| **Weight Faltering / Growth Faltering** | "weit fol-te-ring" / "grot fol-te-ring" | `5.1` |
| **Pocketing / Messy Play** | "po-ke-ting", "me-si plei" | `1.1`, `2.1` |
| **Benzocaine / Methemoglobinemia** | "ben-zo-kain", "met-he-mo-glo-bi-ne-mi-a" | `2.1` |
| **Grazing / Self-Regulation** | "grei-zing", "self-re-gyu-lei-syen" | `2.3`, `4.1` |
| **PFD (Pediatric Feeding Disorder)** | "pe-ef-de" | `2.3` |
| **Lumpy Solids / ALSPAC** | "lam-pi so-lids", "al-spak" | `2.1`, `3.2` |
| **sDOR (Ellyn Satter)** | "es-de-o-er" / "e-lin se-ter" | `2.2`, `4.2` |
| **ECC / Dental Home / Fluoride 1.000 ppm** | "i-si-si", "den-tal hom", "flu-o-raid seribu pe-pe-em" | `2.1` |
| **Disfagia / NICE NG75** | "dis-fa-gi-a", "nais en-ge tujuh lima" | `5.1` |

---

## 4. Indeks 11 Video Inti Produksi

| ID | Folder | Judul Lesson | Scene | Kata VO | Est. Durasi (`~131 WPM`) | Brief (`KB`) | Berkas Siap Pakai |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **0.0** | `l-0-0` | Trailer & Cara Belajar | 9 | 399 | `3:03` | `48.1 KB` | `videos/l-0-0/PRODUCTION-BRIEF.md` · `videos/l-0-0/vo-script.txt` |
| **1.1** | `l-1-1` | Apa itu GTM? Normal vs Bermasalah | 9 | 471 | `3:35` | `47.7 KB` | `videos/l-1-1/PRODUCTION-BRIEF.md` · `videos/l-1-1/vo-script.txt` |
| **1.2** | `l-1-2` | Tiga Jebakan Pengasuhan | 8 | 438 | `3:19` | `41.8 KB` | `videos/l-1-2/PRODUCTION-BRIEF.md` · `videos/l-1-2/vo-script.txt` |
| **2.1** | `l-2-1` | Rasa, Tekstur, Oromotor & Tumbuh Gigi | 10 | 564 | `4:17` | `61.2 KB` | `videos/l-2-1/PRODUCTION-BRIEF.md` · `videos/l-2-1/vo-script.txt` |
| **2.2** | `l-2-2` | Suasana Meja Makan, Screen Time & Pola Pengasuh | 10 | 604 | `4:36` | `67.3 KB` | `videos/l-2-2/PRODUCTION-BRIEF.md` · `videos/l-2-2/vo-script.txt` |
| **2.3** | `l-2-3` | Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak | 10 | 587 | `4:30` | `62.5 KB` | `videos/l-2-3/PRODUCTION-BRIEF.md` · `videos/l-2-3/vo-script.txt` |
| **3.1** | `l-3-1` | Empat Pilar MPASI WHO & IDAI | 10 | 510 | `3:53` | `51.4 KB` | `videos/l-3-1/PRODUCTION-BRIEF.md` · `videos/l-3-1/vo-script.txt` |
| **3.2** | `l-3-2` | Tangga Tekstur, Frekuensi & Porsi per Usia | 10 | 513 | `3:54` | `50.9 KB` | `videos/l-3-2/PRODUCTION-BRIEF.md` · `videos/l-3-2/vo-script.txt` |
| **4.1** | `l-4-1` | Tiga Pilar Feeding Rules & Ergonomi Duduk | 10 | 502 | `3:49` | `50.2 KB` | `videos/l-4-1/PRODUCTION-BRIEF.md` · `videos/l-4-1/vo-script.txt` |
| **4.2** | `l-4-2` | Division of Responsibility + Protokol 7 Langkah | 11 | 532 | `4:05` | `55.2 KB` | `videos/l-4-2/PRODUCTION-BRIEF.md` · `videos/l-4-2/vo-script.txt` |
| **5.1** | `l-5-1` | Red Flags Pertumbuhan & Klinis | 10 | 538 | `4:07` | `64.4 KB` | `videos/l-5-1/PRODUCTION-BRIEF.md` · `videos/l-5-1/vo-script.txt` |
| **TOTAL** | **11 folder inti** | **11 Video Inti Kursus Anti-GTM** | **107** | **5.658** | **43:08 (~0,72 jam)** | **~0,60 MB** | **22 berkas inti terverifikasi (*Voice Guides, Visual Details* · 0 overlap · 0 pelanggaran guardrail)** |

### Unit Panduan Interaktif (Tanpa Video di Versi Rilis)
Sepuluh unit berikut berformat **Panduan Interaktif & Alat Praktik** langsung di platform web (tanpa kotak video dan tanpa folder brief di `videos/`):
- **`1.3`** Kenapa GTM Perlu Ditangani Serius
- **`2.4`** Kondisi Kesehatan yang Sering Menyamar Jadi GTM
- **`3.3`** Kepadatan Energi & Komposisi Menu
- **`3.4`** Pengenalan Alergen Dini
- **`4.3`** Food Journaling & Skala BAB mBSFS-C
- **`4.4`** Food Chaining & Paparan Berulang
- **`4.5`** Latihan Oromotor & Kebersihan Gigi-Mulut
- **`5.2`** Evaluasi Gigi & Rongga Mulut (Dental Home)
- **`5.3`** Jalur Kolaborasi Tenaga Kesehatan
- **`6.0`** Rencana Aksi 14 Hari + Post-Test + Sertifikat

---

## 5. Hasil Audit Otomatis Lintas 22 Berkas Video Inti (2026-12-16)

- **Kelengkapan:** `11/11` `PRODUCTION-BRIEF.md` (`41,8–67,3 KB` per video) dan `11/11` `vo-script.txt` tersedia & non-kosong; **100% menerapkan prinsip Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*)**, **100% sinkron verbatim `Director's Read` ↔ `vo-script.txt`**, serta **100% sinkron durasi `lib/curriculum.ts` === MDX === Brief**.
- **Kebersihan TTS (`vo-script.txt`):** `0` karakter markdown (`#`, `[`, `]`, `*`, `_`, backtick, `<`, `>`, `%`), `0` emoji, `0` akronim `IDAI` mentah (semua dieja `i-de-a-i`), pemisahan paragraf tepat `107` adegan, satuan diucapkan ramah telinga, konsisten menyapa **`Bunda dan Ayah`** (`0` `Bun/Ayah`, `0` `"detektif"`).
- **Akurasi Medis & Etika:** `0` klaim nasional `60,3%` / `41,9%` di VO, `0` sitasi keliru `PMC7272047` (Ghrayeb dewasa), `0` merek produk komersial, `0` maskot/wajah manusia/emoji, dan seluruh 11 brief dilengkapi `source_on_screen`, tabel verifikasi angka, `DO NOT SAY/SHOW`, perintah CLI `tts-openrouter.mjs`, brief thumbnail `1920×1080`, serta peta estimasi `<Timestamp />`.
- **Urutan Produksi yang Disarankan:** **`l-1-1` (Preview Gratis)** → **`l-0-0` (Trailer)** → **`l-1-2`** → **`l-2-1` s.d. `l-2-3`** → **`l-3-1` & `l-3-2`** → **`l-4-1` & `l-4-2`** → **`l-5-1`**.
