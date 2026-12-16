# Master Video Production Playbook & Index — Kursus Anti-GTM KidoMido

Dokumen ini adalah pusat kendali untuk memproduksi **26 video lesson** Kursus Anti-GTM KidoMido satu per satu secara konsisten — baik memakai **HyperFrames** (HTML + CSS + GSAP `1920×1080`, 30 fps) maupun studio motion graphic (*After Effects / DaVinci / Motion*).

- **Total Video:** **26 video** (`l-0-0` s.d. `l-6-0`, dengan Modul 2 berstruktur **70:30 — 5 Non-Medis `2.1–2.5` → 2 Medis `2.6–2.7`**)
- **Total Adegan (*Scenes*):** **258 scene**
- **Total Naskah VO:** **14.315 kata** (`~110 menit 04 detik` / `~1,83 jam` total durasi pada ritme hangat `~130 kata/menit`)
- **Kelengkapan per Folder (`videos/l-X-Y/`):**
  1. `PRODUCTION-BRIEF.md` (`40–56 KB` per video) — Kartu produksi, Visual DNA, panduan pelafalan, arahan suara & CLI TTS, desain musik/SFX, *Director's Read* VO beranotasi, *Shot Sheet* scene-by-scene lengkap (`1920×1080`, hex Palette v1.1, spesifikasi SVG & grafik data, kinetic word-sync, sitasi mikro di layar, transisi morfik nol *fade-slide*), guardrail akurasi medis + tabel verifikasi angka, brief thumbnail `1920×1080`, dan peta saran `<Timestamp />` MDX.
  2. `vo-script.txt` — **100% plain text bersih siap rekam / TTS** (tanpa `#`, `[...]`, markdown, atau emoji; paragraf dipisah baris kosong tepat per scene; angka & satuan ditulis ramah telinga).
  3. *(Khusus `l-0-0` dan `l-1-1` s.d. `l-1-5` juga menyimpan `STORYBOARD.md` ringkas awal.)*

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

### Aturan Visual & Motion Keras (Berlaku untuk Seluruh 26 Video)
1. **Resolusi & Frame Rate:** `1920×1080`, `30 fps`, *safe area* tipografi `96px` horizontal × `72px` vertikal agar terbaca nyaman di layar HP (mayoritas orang tua menonton dari HP).
2. **Tipografi:** **Fredoka** (`600`–`700`, sentence-case display kinetik + `font-variant-numeric: tabular-nums` wajib untuk angka/grafik) + **Poppins** (`400`–`600`, label instrumen & sitasi mikro `24px–28px` di pojok bawah layar). File font: `public/fonts/Fredoka.woff2`.
3. **Nol Maskot, Nol Wajah/Karakter Manusia, Nol Emoji, Nol *Left-Border Stripe*:** Kehangatan dibangun dari objek flat-vector SVG (mangkuk, sendok, Buku KIA, grafik, gelas ukur, kursi makan, stetoskop datar, dsb.), ikon Lucide `stroke-width: 2px` dalam **chip lingkaran tint-100**, serta aset brand siap pakai di `public/brand/` (`logo-mark.svg` + 15 `illo-*.svg`).
4. **Selang-Seling Permukaan (≥ 2 lapis per scene):** Jangan pernah menaruh dua scene berturutan dengan permukaan latar identik. Gunakan rotasi panggung gelap (`#0F1A30`/`#1A2744`) ↔ terang (`#F6F7F4`) ↔ *color-block* (`#12977A`/`#45557A`/`#D93B3B`), selalu diperkaya lapis latar (*dot-grid*, mesh glow lembut, teks/angka hantu `opacity 0.05–0.08`).
5. **Tanda Tangan Gerak (Zero Generic Fade-Slide):** Gunakan *slab pill* miring (`-2deg` s.d. `-3deg`), drift kamera `#world` bernapas halus, *kinetic word-sync*, dan **transisi morfik bermotivasi** (iris wipe, split, zoom-dive, card flip 3D, morph batang ke kurva, ribbon pan, curtain rise).
6. **Sitasi Mikro Wajib di Layar (`source_on_screen`):** Setiap angka statistik, batas porsi/susu, atau rekomendasi pedoman yang muncul di layar wajib disertai sitasi kecil (`Poppins 24–28px`) di sudut bawah layar pada momen angka itu tampil, dan nilainya harus **100% identik** dengan bacaan `.mdx` dan `research/modul-0X-evidence.md`.
7. **Nol Reuse Mentah `KidoMido Intro`:** Proyek `KidoMido Intro` hanya menjadi acuan teknis/rasa gerak, bukan dipakai mentah (dan klaim `>60%` nasional tidak boleh digunakan di mana pun).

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
   - Simpan hasil render ke jalur yang sudah terhubung di frontmatter seluruh 26 `.mdx`:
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
| **Mindless Eating** | "maind-les i-ting" | `1.4` |
| **Weight Faltering / Growth Faltering** | "weit fol-te-ring" / "grot fol-te-ring" | `1.3`, `5.1`, `5.3` |
| **Ghrelin** | "gre-lin" | `2.6` |
| **APSS / CMPA** | "a-pe-es-es" (Alergi Protein Susu Sapi) | `2.6`, `4.3` |
| **mBSFS-C** | "em-be-es-ef-es-se" (skala feses anak 5 tipe) | `2.6`, `4.3`, `5.3`, `6.0` |
| **Stool Withholding** | "stul wit-hol-ding" | `2.6` |
| **GER / GERD / Sandifer Syndrome** | "ger", "gerd", "sen-di-fer sin-drom" | `2.6`, `5.3` |
| **Fimosis / Laringomalasia / Stridor / Silent Aspiration** | "fi-mo-sis", "la-ri-ngo-ma-la-si-a", "stri-dor", "sai-lent as-pi-rei-syen" | `2.7`, `5.1` |
| **Pocketing / Messy Play** | "po-ke-ting", "me-si plei" | `1.1`, `2.1`, `2.2` |
| **Benzocaine / Methemoglobinemia** | "ben-zo-kain", "met-he-mo-glo-bi-ne-mi-a" | `2.1`, `4.5`, `5.2` |
| **Grazing / Self-Regulation** | "grei-zing", "self-re-gyu-lei-syen" | `2.3`, `4.1` |
| **PFD / Infantile Anorexia / PTFD** | "pe-ef-de" (*Pediatric Feeding Disorder*), "in-fan-tail a-no-rek-si-a", "pe-te-ef-de" | `2.5`, `5.3`, `6.0` |
| **Lumpy Solids / ALSPAC / Masseter / Posterior Crossbite** | "lam-pi so-lids", "al-spak", "ma-se-ter", "pos-te-ri-or kros-bait" | `2.4`, `3.2` |
| **Early Satiety / Double Protein** | "er-li se-tai-e-ti", "da-bel pro-tein" | `2.6`, `3.3` |
| **LEAP / LEAP-On / EAT / APAPARI** | "lip", "lip-on", "it", "a-pa-pa-ri" | `3.4` |
| **sDOR (Ellyn Satter)** | "es-de-o-er" / "e-lin se-ter" | `2.2`, `4.2`, `6.0` |
| **Food Chaining / Repeated Exposure / USDA NESR** | "fud cei-ning", "ri-pi-ted eks-po-syur", "yu-es-de-a nes-er" | `4.4`, `6.0` |
| **ECC / Dental Home / Fluoride 1.000 ppm** | "i-si-si", "den-tal hom", "flu-o-raid seribu pe-pe-em" | `2.1`, `2.4`, `4.5`, `5.2` |
| **Disfagia / NICE NG75 / Sp.KGA / Sp.KFR** | "dis-fa-gi-a", "nais en-ge tujuh lima", "dokter gigi spesialis anak", "dokter rehabilitasi medik" | `5.1`, `5.2`, `5.3` |

---

## 4. Indeks Lengkap 26 Video Produksi (`videos/l-0-0/` s.d. `l-6-0/`)

| ID | Folder | Judul Lesson | Scene | Kata VO | Est. Durasi (`~130 WPM`) | Brief (`KB`) | Berkas Siap Pakai |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **0.0** | `l-0-0` | Trailer & Cara Belajar | 9 | 367 | `2:49` | `41.8 KB` | `videos/l-0-0/PRODUCTION-BRIEF.md` · `videos/l-0-0/vo-script.txt` |
| **1.1** | `l-1-1` | Apa itu GTM? Normal vs Bermasalah | 9 | 502 | `3:52` | `41.3 KB` | `videos/l-1-1/PRODUCTION-BRIEF.md` · `videos/l-1-1/vo-script.txt` |
| **1.2** | `l-1-2` | Tiga Jebakan Pengasuhan | 10 | 499 | `3:50` | `44.8 KB` | `videos/l-1-2/PRODUCTION-BRIEF.md` · `videos/l-1-2/vo-script.txt` |
| **1.3** | `l-1-3` | Data Epidemiologi & Kenapa GTM Serius | 10 | 497 | `3:49` | `43.0 KB` | `videos/l-1-3/PRODUCTION-BRIEF.md` · `videos/l-1-3/vo-script.txt` |
| **1.4** | `l-1-4` | Screen Time & Makan Pasif | 9 | 461 | `3:33` | `40.3 KB` | `videos/l-1-4/PRODUCTION-BRIEF.md` · `videos/l-1-4/vo-script.txt` |
| **1.5** | `l-1-5` | Feeding Rules: Data Penerapannya di Indonesia | 9 | 449 | `3:27` | `41.5 KB` | `videos/l-1-5/PRODUCTION-BRIEF.md` · `videos/l-1-5/vo-script.txt` |
| **2.1** | `l-2-1` | Pemicu Non-Medis 1: Rasa, Tekstur, Sensori & Tumbuh Gigi | 10 | 570 | `4:23` | `49.5 KB` | `videos/l-2-1/PRODUCTION-BRIEF.md` · `videos/l-2-1/vo-script.txt` |
| **2.2** | `l-2-2` | Pemicu Non-Medis 2: Suasana Meja Makan, Emosi & Pengasuh | 10 | 580 | `4:28` | `49.0 KB` | `videos/l-2-2/PRODUCTION-BRIEF.md` · `videos/l-2-2/vo-script.txt` |
| **2.3** | `l-2-3` | Sinyal Lapar–Kenyang Rusak: Grazing, Kontrol & Overfeeding Susu | 11 | 605 | `4:39` | `54.7 KB` | `videos/l-2-3/PRODUCTION-BRIEF.md` · `videos/l-2-3/vo-script.txt` |
| **2.4** | `l-2-4` | Oromotor, Keterlambatan Tekstur & Kesehatan Gigi-Mulut | 10 | 646 | `4:58` | `50.3 KB` | `videos/l-2-4/PRODUCTION-BRIEF.md` · `videos/l-2-4/vo-script.txt` |
| **2.5** | `l-2-5` | Peta Perilaku Makan: Picky Eater vs Problem Feeder & PFD | 11 | 666 | `5:07` | `54.1 KB` | `videos/l-2-5/PRODUCTION-BRIEF.md` · `videos/l-2-5/vo-script.txt` |
| **2.6** | `l-2-6` | Akar Medis Tersering: ADB & Saluran Cerna (APSS, Konstipasi, GERD) | 11 | 629 | `4:50` | `53.0 KB` | `videos/l-2-6/PRODUCTION-BRIEF.md` · `videos/l-2-6/vo-script.txt` |
| **2.7** | `l-2-7` | Akar Medis Samar di Luar Pencernaan: ISK/Fimosis & Laringomalasia | 10 | 561 | `4:19` | `45.8 KB` | `videos/l-2-7/PRODUCTION-BRIEF.md` · `videos/l-2-7/vo-script.txt` |
| **3.1** | `l-3-1` | Empat Pilar MPASI WHO & IDAI | 10 | 570 | `4:23` | `46.1 KB` | `videos/l-3-1/PRODUCTION-BRIEF.md` · `videos/l-3-1/vo-script.txt` |
| **3.2** | `l-3-2` | Tangga Tekstur, Frekuensi & Porsi per Usia | 10 | 619 | `4:46` | `45.1 KB` | `videos/l-3-2/PRODUCTION-BRIEF.md` · `videos/l-3-2/vo-script.txt` |
| **3.3** | `l-3-3` | Kepadatan Energi & Komposisi Menu | 10 | 612 | `4:42` | `47.3 KB` | `videos/l-3-3/PRODUCTION-BRIEF.md` · `videos/l-3-3/vo-script.txt` |
| **3.4** | `l-3-4` | Pengenalan Alergen Dini | 10 | 606 | `4:40` | `48.5 KB` | `videos/l-3-4/PRODUCTION-BRIEF.md` · `videos/l-3-4/vo-script.txt` |
| **4.1** | `l-4-1` | Tiga Pilar Feeding Rules & Ergonomi Duduk | 10 | 533 | `4:06` | `45.6 KB` | `videos/l-4-1/PRODUCTION-BRIEF.md` · `videos/l-4-1/vo-script.txt` |
| **4.2** | `l-4-2` | Division of Responsibility + Protokol 7 Langkah | 11 | 560 | `4:18` | `47.2 KB` | `videos/l-4-2/PRODUCTION-BRIEF.md` · `videos/l-4-2/vo-script.txt` |
| **4.3** | `l-4-3` | Food Journaling & Skala BAB mBSFS-C | 10 | 579 | `4:27` | `45.3 KB` | `videos/l-4-3/PRODUCTION-BRIEF.md` · `videos/l-4-3/vo-script.txt` |
| **4.4** | `l-4-4` | Food Chaining & Paparan Berulang | 10 | 547 | `4:12` | `44.1 KB` | `videos/l-4-4/PRODUCTION-BRIEF.md` · `videos/l-4-4/vo-script.txt` |
| **4.5** | `l-4-5` | Latihan Oromotor & Kebersihan Gigi-Mulut | 10 | 555 | `4:16` | `46.9 KB` | `videos/l-4-5/PRODUCTION-BRIEF.md` · `videos/l-4-5/vo-script.txt` |
| **5.1** | `l-5-1` | Red Flags Pertumbuhan & Klinis | 10 | 607 | `4:40` | `56.3 KB` | `videos/l-5-1/PRODUCTION-BRIEF.md` · `videos/l-5-1/vo-script.txt` |
| **5.2** | `l-5-2` | Evaluasi Gigi & Rongga Mulut (Dental Home) | 9 | 507 | `3:54` | `47.2 KB` | `videos/l-5-2/PRODUCTION-BRIEF.md` · `videos/l-5-2/vo-script.txt` |
| **5.3** | `l-5-3` | Jalur Kolaborasi Multidisiplin | 10 | 573 | `4:24` | `52.0 KB` | `videos/l-5-3/PRODUCTION-BRIEF.md` · `videos/l-5-3/vo-script.txt` |
| **6.0** | `l-6-0` | Rencana Aksi 14 Hari + Post-Test + Sertifikat | 9 | 415 | `3:12` | `45.2 KB` | `videos/l-6-0/PRODUCTION-BRIEF.md` · `videos/l-6-0/vo-script.txt` |
| **TOTAL** | **26 folder** | **Seluruh Kurikulum Kursus Anti-GTM** | **258** | **14.315** | **110:04 (~1,83 jam)** | **~1,20 MB** | **52 berkas inti terverifikasi (0 pelanggaran guardrail)** |

---

## 5. Hasil Audit Otomatis Lintas 52 Berkas (2026-12-15 · Pasca-Restrukturisasi Modul 2 70:30)

- **Kelengkapan:** `26/26` `PRODUCTION-BRIEF.md` (`40,3–56,3 KB` per video) dan `26/26` `vo-script.txt` tersedia & non-kosong (`l-2-8` telah diringkas & dilebur utuh tanpa kehilangan satu pun klaim ilmiah).
- **Kebersihan TTS (`vo-script.txt`):** `0` karakter markdown (`#`, `[`, `]`, `*`, `_`, backtick, `<`, `>`, `%`), `0` emoji, pemisahan paragraf tepat `258` adegan, satuan diucapkan ramah telinga, konsisten menyapa **`Bunda dan Ayah`** (`0` `Bun/Ayah`).
- **Akurasi Medis & Etika:** `0` klaim nasional `60,3%` / `41,9%` di VO, `0` sitasi keliru `PMC7272047` (Ghrayeb dewasa), `0` klaim median tak terverifikasi `5 → 20,5` Fishbein di VO, `0` merek produk komersial, `0` maskot/wajah manusia/emoji, dan seluruh 26 brief dilengkapi `source_on_screen`, tabel verifikasi angka, `DO NOT SAY/SHOW`, perintah CLI `tts-openrouter.mjs`, brief thumbnail `1920×1080`, serta peta estimasi `<Timestamp />`.
- **Urutan Produksi yang Disarankan:** Mulai dari **`l-0-0` (Trailer)** → **`l-1-1` (Preview Gratis)** sebagai *golden master* template visual HyperFrames, lalu lanjut berurutan Modul 1 → Modul 5 → Penutup `l-6-0`.
