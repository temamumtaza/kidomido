# Production Brief — Lesson 2.3: Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.3** Kursus Anti-GTM Kidomido (struktur Modul 2: **3 Video Faktor Non-Medis `2.1`–`2.3` → 1 Panduan Skrining Interaktif Kondisi Kesehatan `2.4`**). Seluruh alur narasi hangat, mekanisme *grazing* dan susu berlebih, batas volume susu antar-pedoman, klarifikasi WHO 2023, pemulihan sinyal lapar, 4 domain PFD (`≥ 2 minggu`), perbandingan pilih-pilih wajar vs perlu bantuan ahli, serta jembatan ke Lesson 2.4 telah disinkronkan 100% dengan `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.3` · `videos/l-2-3/` (HTML: `/videos/l-2-3/index.html`, MP4: `/videos/l-2-3.mp4`, Poster: `/videos/l-2-3.jpg`, Captions: `/videos/l-2-3.vtt`) |
| **Judul & Subjudul** | **Sinyal Lapar–Kenyang, Susu Berlebih & Pola Perilaku Anak** — *Cara ngemil sela dan susu berlebih mematikan lapar, batas aman susu harian, serta membedakan pilih-pilih wajar vs perlu bantuan ahli* |
| **Sumber MDX & Evidence** | `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx` · 13 sumber terverifikasi (`goday-2019-pfd-consensus`, `idai-2015-gtm`, `satter-sdor`, `cdc-2026-cows-milk`, `nasem-2020-feeding`, `who-2023-cf`, `idai-2016-adb`, `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success`, `chatoor-2001-ptfd-observation`, `kerzner-2015-feeding-difficulties`, `pergeline-2025-pfd-review`, `sos-picky-vs-problem-feeder`) |
| **Target Durasi & Frame** | **4:30** (`270 detik`, `8.100 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **590 kata** (plain text eksak di `videos/l-2-3/vo-script.txt`), ritme hangat-akrab **~131,1 WPM** (rentang target `~130 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Arc Emosi** | "Aha!" instan yang hangat (sup ayam jam 12.00 siang baru 2 suap, padahal sejak pagi 3–4 botol susu & biskuit) → Pencerahan praktis bebas rasa bersalah (ngemil sela/*grazing*, susu berlebih & batas aman `< 12 bln` vs `≥ 12 bln` + WHO 2023 + risiko kurang zat besi) → Lega & berdaya (sinyal lapar tidak rusak permanen + 3 langkah jeda makan tenang 5–7 hari) → Jernih & tenang (4 domain PFD `≥ 2 minggu`, beda pilih-pilih wajar vs perlu evaluasi ahli + refleksi non-diagnostik) → Kesiapsiagaan protektif (Alert Crimson kapan ke Sp.A) → Aksi langsung (2 kalkulator & refleksi di halaman → jembatan ke Lesson 2.4 sebagai panduan skrining ringkas interaktif) |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#C99300` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka volume mL, jam, batas jenis makanan, judul, & slab pill · **Poppins** (`400`–`600`) untuk label grafik, tabel perbandingan, & sitasi mikro (`24–26px`, kontras ≥ 4.5:1) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang. Seluruh botol, gelas, kotak susu, mangkuk, dan camilan wajib **polos geometris tanpa merek komersial**.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas di `s01`, `s10`, & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg` — basis mangkuk sup ayam hangat pukul 12.00 (`s01`) & ikon jadwal makan teratur (`s06`).
  - `illo-journal.svg` — aksen lembar refleksi awal & pemantauan harian (`s08`, `s10`).
  - `illo-abacus.svg` — aksen penghitung batas susu & jenis makanan (`s04`, `s10`).
  - `illo-heart.svg` — aksen hangat "peluk diri sendiri" & suasana makan responsif (`s05`).
  - `illo-sprout.svg` — simbol pertumbuhan kebiasaan makan sehat bertahap (`s06`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `rewind-noon-compass.svg` — garis waktu mundur `12.00 (Sup Ayam · 2 Suap)` ← `Ngemil Biskuit` ← `Pagi (3–4 Botol Susu Polos)` + kompas tubuh alami **`Self-Regulation`** dikelilingi 2 pengganggu utama (`#1 Ngemil Sela / Grazing` & `#2 Susu Berlebih`) (`s01`).
  2. `hunger-satiety-waves.svg` — grafik 3 zona horizontal sinkron 100% dengan Diagram MDX `02-03` (`Zona Lapar Sehat` `#D5F1E8`, `Zona Kenyang Semu` `#FFF2C7`, `Zona Kenyang Puas` `#E8EBF2`) dengan 2 kurva hidup `stroke-dashoffset`: kurva Teal jadwal teratur (`07.00 · 09.30 · 12.00 · 15.00 · 18.00` + tetes air putih) vs kurva zig-zag Coral putus-putus (*grazing*) (`s02`).
  3. `stomach-vessels-iron.svg` — bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu naik mengisi sebagian besar ruang hingga mengimpit strip sempit makanan padat) berpasangan dengan 3 kartu domino (`Perut Penuh Cairan` → `Serapan Zat Besi Terhambat` → `Risiko Kurang Zat Besi / ADB → Lesson 2.4`) (`s03`).
  4. `milk-age-gate-and-ruler.svg` — instrumen 2-beat presisi: Beat 4A gerbang `< 12 Bulan` (gelas susu sapi utuh dicoret Coral + `Iritasi / Perdarahan Halus Usus` & `Beban Ginjal` vs kartu Teal `ASI / Formula Bayi + MPASI ≥ 6 Bln`); Beat 4B penggaris batas `≥ 12 Bulan` (`0 → 800 mL` dengan 3 bilah pedoman: **ESPGHAN `< 500 mL/hari`**, **IDAI `500–600 mL/hari`**, **RWJF-HER / AAP `~473–710 mL/hari`**) + kartu Navy **`WHO (2023): Tanpa Angka mL Baku · Larang Susu Berpemanis/Berperisa`** (`s04`).
  5. `compass-rebound-wave.svg` — gelombang sinyal tubuh yang sempat ditekan blok eksternal (`"Habiskan 2 Suap Lagi"`) lalu memantul cerah membentuk gelombang Teal/Yellow utuh + ikon geometris dapur sederhana (buah, mangkuk, sendok kayu polos) & lencana bukti `Membaik dalam Hitungan Minggu` (`s05`).
  6. `three-steps-7day-track.svg` — jalur 3 langkah konsisten `5–7 Hari` (`01 Jadwal 3× Makan + 2× Camilan` · `02 Sela Air Putih Saja` · `03 Turunkan Susu Bertahap 50–100 mL`) lengkap dengan kalender 7 titik progres (`s06`).
  7. `pfd-four-domains-ring.svg` — diagram cincin 4 domain saling terkait mengelilingi inti **`PFD · ≥ 2 Minggu Harian`** (sinkron Diagram 4 Faktor MDX `02-03`): `1. Medis`, `2. Nutrisi`, `3. Keterampilan`, `4. Psikososial` (`s07`).
  8. `picky-vs-problem-matrix.svg` — matriks perbandingan 2 kolom bersih 5 ciri (`≥ 30` vs `< 20 Jenis`, `Jeda 2 Mgg Mau Lagi` vs `Makin Menyusut`, `Tenang di Piring` vs `Panik / Mual`, `≥ 1 per Kelompok` vs `Tolak 1 Kategori Penuh`, `Meja Keluarga` vs `Terpisah`) + pita 3 zona refleksi non-diagnostik (`s08`).
  9. `clinical-alert-pillars.svg` — 3 pilar alarm klinis bersih berborder `#FDECEC` untuk panggung Alert Crimson Deep (`s09`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip bulat/squircle tint-100): `Clock`, `Compass`, `Droplets`, `Ruler`, `Heart`, `Sparkles`, `CalendarCheck`, `Layers`, `Split`, `ClipboardCheck`, `Stethoscope`, `AlertTriangle`, `Calculator`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *grazing* | **GREI-zing** | Jelas, santai, tanpa nada menyalahkan |
| *IDAI* | **i-de-a-i** | Eja tiap huruf konsisten dan jernih |
| *ESPGHAN* | **es-pe-GAN** | Mantap, tidak terburu |
| *AAP* | **a-a-pe** | Eja huruf konsisten |
| *WHO* | **we-ha-o** | Eja huruf konsisten |
| *ASI / MPASI* | **a-es-i** / **em-pe-a-si** | Alami, akrab di telinga orang tua Indonesia |
| *PFD* | **pe-ef-de** | Eja huruf konsisten sesudah "gangguan makan anak" |
| *Buku KIA* | **bu-ku ka-i-a** | Akrab dan jelas |
| *GTM* | **ge-te-em** | Eja huruf konsisten |
| *non-diagnostik* | **non di-ag-NOS-tik** | Jernih dan menenangkan |
| *anti-panik* | **an-ti PA-nik** | Hangat, optimistis |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Mentor parenting medis yang **hangat, empatik, praktis, dan 100% bebas nada menggurui** — terasa seperti berdiskusi santai dengan dokter anak yang sabar di ruang praktik. Membuat **Bunda dan Ayah** langsung "ngeh" melihat mekanisme ngemil sela dan susu berlebih tanpa rasa bersalah, tegas namun tenang saat membacakan batas usia susu, lega ketika mendengar sinyal lapar bisa dilatih ulang, lalu jernih-protektif saat membedakan pilih-pilih wajar vs kapan perlu evaluasi Sp.A.
- **Nada Bahasa VO:** Sengaja **tidak terlalu akademis/saintifik** di audio — hindari menumpuk nama peneliti atau statistik berat di VO (detail riset cukup tampil rapi sebagai sitasi mikro `source_on_screen` dan di bagian akordeon MDX).
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* `80 Hz`, *de-esser* lembut `6–8 kHz`.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-3/vo-script.txt \
  --out videos/l-2-3/assets/vo.wav \
  --instructions "Speak in warm, empathetic, practical, conversational Indonesian like a calm, friendly pediatrician guiding parents (Bunda dan Ayah) without any blame or academic stiffness. Keep a steady, easy-to-follow rhythm around 130 words per minute with clear natural pauses between paragraphs. Pronounce acronyms and terms cleanly: grazing (GREI-zing), ASI (a-es-i), MPASI (em-pe-a-si), IDAI (i-de-a-i), ESPGHAN (es-pe-GAN), AAP (a-a-pe), WHO (we-ha-o), PFD (pe-ef-de), KIA (ka-i-a), GTM (ge-te-em), non-diagnostik, anti-panik. Slow down gently and articulate clearly when reading daily milk limits (lima ratus sampai enam ratus mililiter, empat ratus tujuh puluh tiga sampai tujuh ratus sepuluh mililiter) and the red-flag checklist so parents absorb every point calmly."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **F Mayor** (*warm-editorial parenting*), instrumen *felt piano*, *soft marimba*, petikan *acoustic guitar*, *warm strings pad* untuk babak harapan & pemulihan, serta *subtle shaker* pada babak 3 langkah di rumah.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-31 LUFS` saat bicara), naik halus `+3,5 dB` di jeda transisi morfik `0.6–0.8s`.
  - **Modulasi Babak:**
    - `s01`–`s02`: muted pluck + felt piano ritmis mengikuti rewind jam 12.00 dan kurva gelombang lapar.
    - `s03`–`s04`: bass hangat + marimba terukur untuk bejana susu & penggaris batas usia.
    - `s05`–`s06`: *warm strings pad* + shaker lembut penuh rasa lega dan semangat praktis (`5–7 hari`).
    - `s07`–`s08`: piano bersih + marimba terstruktur untuk 4 domain PFD & perbandingan 2 kolom.
    - `s09` (Alert Crimson): perkusi berhenti total, menyisakan *calm low pad* protektif (`-19 dB`).
    - `s10`: akor resolusi F Mayor hangat dan optimistis menuju panduan skrining interaktif Lesson 2.4.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun):**
  - `sfx_clock_rewind.wav` — 3 klik lembut jam mundur (`s01`).
  - `sfx_water_drop.wav` — satu tetes air jernih saat pesan "air putih saja" (`s02`, `s06`).
  - `sfx_liquid_fill.wav` — suara aliran lembut sangat pelan saat bejana lambung terisi (`s03`).
  - `sfx_ruler_snap.wav` — klik presisi lembut pada 3 bilah penggaris mL (`s04`).
  - `sfx_chime_warm.wav` — denting hangat saat sinyal lapar memantul kembali (`s05`) & penutup (`s10`).
  - `sfx_wood_tick.wav` — ketukan kayu halus pada langkah `5–7 hari` (`s06`), 4 domain (`s07`), & baris tabel (`s08`).
  - `sfx_caution_pulse.wav` — dua denyut bass lembut (bukan sirine) saat masuk Alert Crimson (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini **100% identik kata-per-kata (590 kata)** dengan plain text di `videos/l-2-3/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:29] Hook Jam 12.00 Siang, Kompas Tubuh & Catatan Medis *(64 kata)*
[hangat, bercerita akrab] Bunda dan Ayah, jam **dua belas siang** sup ayam hangat siap, tapi di **suapan kedua** si kecil menggeleng. [penasaran lembut] Ternyata sejak pagi sudah habis **tiga sampai empat botol susu** dan **biskuit** sambil bermain. [membuka wawasan] Lambung mungilnya tak pernah kosong, jadi **alarm laparnya belum menyala**. Kompas lapar anak mudah tumpul oleh **ngemil sela** dan **susu berlebih**. [jeda 0.35s] [jernih] Ingat, materi ini **edukasi orang tua**, bukan pengganti dokter spesialis anak.

### [s02 · 0:29–0:59] Ngemil Sela (*Grazing*) & Rasa Kenyang Semu *(65 kata)*
[informatif, ringan] Pertama, **ngemil sela** atau **grazing**, yaitu camilan atau minuman berkalori **sedikit-sedikit di luar jadwal**. **Dua biskuit**, beberapa teguk jus, atau **setengah kotak susu** menjelang makan siang langsung memicu **rasa kenyang semu**. Perut terasa tanggung saat makan utama, lalu satu jam kemudian kembali merengek. [tenang, tegas] Solusinya sederhana: atur **tiga makan utama** dan **dua camilan** berjeda **dua sampai tiga jam**, dan di sela jadwal cukup **air putih saja**.

### [s03 · 0:59–1:25] Susu Berlebih (*Overfeeding*) & Risiko Kurang Zat Besi *(57 kata)*
[empatik, terstruktur] Kedua, **susu berlebih**, bentuk **grazing cair** yang paling sering tidak terasa. Hati memang lega saat **empat sampai lima botol** habis meski nasi hanya **dua suap**. [penekanan lembut] Padahal, perut **penuh cairan** mematikan selera makan padat, dan susu sapi berlebih **menyulitkan tubuh menyerap zat besi**. Akibatnya, batita rentan **kurang zat besi atau anemia** yang justru membuat nafsu makan makin turun.

### [s04 · 1:25–2:07] Batas Aman Susu per Usia: `< 12 Bulan` vs `≥ 12 Bulan` & Klarifikasi WHO 2023 *(91 kata)*
[tegas namun ramah, tempo terjaga agar angka mudah dicerna] Aturan usianya tegas, Bunda dan Ayah. Di **bawah dua belas bulan**, **tanpa susu sapi utuh** karena berisiko memicu **iritasi atau perdarahan halus usus** serta **membebani ginjal**; cukup **ASI atau formula bayi** sesuai dokter ditambah **MPASI sejak enam bulan**. [jeda 0.4s] Mulai **dua belas bulan**, susu hanya **pelengkap**: **i-de-a-i** menganjurkan **lima ratus sampai enam ratus mililiter** sehari, **ESPGHAN di bawah lima ratus mililiter**, dan **AAP** sekitar **empat ratus tujuh puluh tiga sampai tujuh ratus sepuluh mililiter**. [jeda 0.35s] **WHO dua ribu dua puluh tiga tidak menetapkan batas mililiter baku**, namun tegas **melarang susu berpemanis atau berperisa**.

### [s05 · 2:07–2:33] Kabar Baik: Sinyal Lapar Tidak Rusak Permanen *(56 kata)*
[hangat, memeluk tanpa menghakimi] Jika jadwal sempat acak, susu telanjur banyak, atau Bunda dan Ayah pernah refleks mendesak **dua suap lagi**, **peluk diri sendiri dulu**. Tekanan memang sempat menimpa radar tubuh anak, tetapi **sinyal laparnya tidak rusak permanen**. [penuh harapan] Bukti klinis menunjukkan, suasana **makan responsif tanpa paksaan** sambil mengajak batita membantu menyiapkan makanan sederhana mampu **memulihkan kompas laparnya dalam hitungan minggu**.

### [s06 · 2:33–2:53] Tiga Langkah Jeda Makan Tenang Selama 5–7 Hari *(44 kata)*
[praktis, menyemangati] Kuncinya cukup **tiga langkah konsisten** selama **lima sampai tujuh hari**. Rapikan jadwal **tiga makan utama dan dua camilan**, ganti semua minuman sela dengan **air putih saja**, lalu **turunkan susu berlebih bertahap** **lima puluh sampai seratus mililiter** setiap beberapa hari agar si kecil nyaman beradaptasi.

### [s07 · 2:53–3:16] Empat Domain Gangguan Makan Anak (PFD `≥ 2 Minggu`) *(51 kata)*
[transisi tenang, terstruktur] Setelah jadwal dan susu rapi, bagaimana tahu anak sekadar pilih-pilih biasa atau perlu **bantuan ahli**? Jika kesulitan makan terjadi **setiap hari minimal dua minggu**, dokter menilainya lewat **empat domain gangguan makan anak atau PFD** yang saling terkait: **medis**, **nutrisi**, **keterampilan mengunyah dan menelan**, serta **psikososial** seperti jadwal acak atau trauma makan.

### [s08 · 3:16–3:44] Pilih-Pilih Wajar vs Perlu Evaluasi Ahli & Refleksi Non-Diagnostik *(62 kata)*
[jernih, mudah diikuti] Cara mudah membedakannya: anak **pilih-pilih wajar** biasanya masih mau **minimal tiga puluh jenis makanan**, menerima lagi menu favorit setelah **jeda dua minggu**, dan **tenang duduk bersama keluarga**. [nada waspada lembut] Sebaliknya, waspadai bila pilihan menyusut **di bawah dua puluh jenis**, menolak **seluruh satu kelompok gizi atau tekstur**, **panik hebat** melihat makanan baru, atau selalu makan terpisah. [menenangkan] Gunakan refleksi ini secara **edukatif non-diagnostik** dengan kepala dingin.

### [s09 · 3:44–4:12] Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson) *(62 kata)*
[serius, tenang, protektif] **Segera ke dokter spesialis anak** bila **satu sampai dua minggu** tertata anak tetap tak lapar atau selalu berhenti **dua sampai tiga suap**. Juga bila kesulitan harian **minimal dua minggu**, **sesi makan selalu berlarut-larut**, pilihan **di bawah dua puluh jenis disertai panik**, atau ada tanda bahaya seperti **sulit menelan**, **tersedak berulang**, **nyeri makan**, **muntah**, dan **berat badan mendatar atau turun di Buku KIA**.

### [s10 · 4:12–4:30] Pakai 2 Kalkulator & Refleksi di Halaman + Jembatan ke Lesson 2.4 *(38 kata)*
[hangat, ceria, menenangkan] Yuk, coba **kalkulator jarak makan**, **kalkulator batas susu**, dan **lembar refleksi awal** di halaman ini. Lalu lanjutkan ke **Lesson dua titik empat**, **Kondisi Kesehatan yang Sering Menyamar Jadi GTM**, sebagai **panduan skrining ringkas interaktif** yang tenang dan anti-panik.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Off-white `#F6F7F4` → `s05` Color-block Deep Teal `#0E7C64` → `s06` Color-block Warm Yellow `#FFF2C7` → `s07` Deep Navy `#0F1A30` → `s08` Off-white `#F6F7F4` → `s09` Alert Crimson Deep `#B82B2B` → `s10` Navy `#1A2744`. *(0 pengulangan permukaan berturut-turut, ≥ 2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Hook Jam 12.00 Siang, Kompas Tubuh & Catatan Medis
- **Timing & Act:** `0:00–0:29` (`29s`) · Act 1: Kenapa Belum Lapar?
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow (**Coral** `#FF5757` opacity `0.14` kiri-atas; **Teal** `#12977A` opacity `0.18` kanan-bawah) + garis rel waktu horizontal tipis `#5B6B8F` (`opacity 0.3`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `12:00` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`52×52px`).
  - Atas (`y: 115`): pill `MODUL 2 · LESSON 2.3` + slab judul miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Sinyal Lapar, Susu & Pola Perilaku`**.
  - Tengah (`y: 300–740`): `rewind-noon-compass.svg` — 2 micro-zone berurutan:
    - *Zone 1A (`0:00–0:14`):* Rewind timeline `12.00` (mangkuk sup ayam berbasis `illo-bowl.svg` tergeser + badge `2 Suap · Stop`) ← `Ngemil Biskuit (Sambil Main)` ← `Pagi (3–4 Botol Susu Polos)`.
    - *Zone 1B (`0:14–0:23`):* Kompas biologis **`Kompas Lapar (Self-Regulation)`** menyala di pusat, lalu 2 magnet pengganggu Coral/Yellow mendekat: **`#1 Ngemil Sela (Grazing)`** & **`#2 Susu Berlebih`**.
  - Bawah (`y: 860`): strip disclaimer horizontal `#1A2744` (`rx: 18px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip `Stethoscope`: `"Edukasi orang tua — bukan pengganti pemeriksaan Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `rewind-noon-compass.svg` — seluruh botol susu, mangkuk sup, & biskuit 100% polos geometris tanpa merek; nol wajah/maskot.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"jam dua belas siang sup ayam hangat siap, tapi di suapan kedua si kecil menggeleng"* → Mangkuk sup bergeser lembut menjauh dengan badge **`2 Suap · Stop`**.
  - `0:07` Saat VO: *"sejak pagi sudah habis tiga sampai empat botol susu dan biskuit sambil bermain"* → Node rewind menyala Coral berurutan dengan 3–4 ikon botol polos + keping biskuit polos.
  - `0:15` Saat VO: *"Kompas lapar anak mudah tumpul oleh ngemil sela dan susu berlebih"* → Garis waktu memusat menjadi kompas + 2 chip pengganggu mendekat hingga jarum oleng.
  - `0:23` Saat VO: *"materi ini edukasi orang tua, bukan pengganti dokter spesialis anak"* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ilustrasi keseharian & catatan medis Lesson 2.3)*
- **Gerak Kamera & Transisi Morfik:** Drift mengikuti timeline lalu push-in ke kompas (`scale 1.00→1.04`). **Transisi keluar (`0:28.2–0:29.0`):** jarum horizontal kompas memanjang melintasi layar (*horizontal axis wipe*) membuka grafik gelombang di kanvas terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** Muted pluck + felt piano `90 BPM`; 3× `sfx_clock_rewind`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Ngemil Sela (*Grazing*) & Rasa Kenyang Semu
- **Timing & Act:** `0:29–0:59` (`30s`) · Act 1: Kenapa Belum Lapar?
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: 3 pita zona horizontal lembut di area plot (`Zona Lapar Sehat` `#D5F1E8` 55%, `Zona Kenyang Semu` `#FFF2C7` 55%, `Zona Kenyang Puas` `#E8EBF2` 55%) + garis sumbu Navy bersih.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `GRAZING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`#1 NGEMIL SELA (GRAZING) → KENYANG SEMU`**.
  - Hero grafik tengah (`1560×500px`, `y: 225–725`): `hunger-satiety-waves.svg` (sinkron 100% dengan Diagram MDX `02-03`) — sumbu `07.00 Sarapan · 09.30 Camilan · 12.00 Makan Siang · 15.00 Camilan · 18.00 Makan Malam`:
    - **Kurva Coral putus-putus (`#FF5757`):** zig-zag pendek terjebak di tengah **Zona Kenyang Semu (*Early Satiety*)** + 3 chip pemicu kecil polos (`2 Biskuit · Teguk Jus · ½ Kotak Susu −45 mnt`).
    - **Kurva Teal solid (`#12977A`):** naik tinggi ke puncak Zona Lapar Sehat lalu turun puas pascamakan + 4 tetes air putih di sela jadwal `2–3 jam`.
  - Bawah (`y: 790`): pill Teal `#0E7C64` teks putih + chip Lucide `Droplets`: **`3× Makan Utama + 2× Camilan (Jeda 2–3 Jam) · Sela Jadwal: AIR PUTIH SAJA`**.
- **Visual Hero:** `hunger-satiety-waves.svg` dianimasikan `stroke-dashoffset` hidup sehingga kontras kedua ritme langsung terasa.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:31` Saat VO: *"camilan atau minuman berkalori sedikit-sedikit di luar jadwal"* → Kurva zig-zag Coral mulai tergambar melintasi sumbu X.
  - `0:37` Saat VO: *"Dua biskuit, beberapa teguk jus, atau setengah kotak susu menjelang makan siang langsung memicu rasa kenyang semu"* → 3 chip polos memantul + zona kuning tengah berdenyut lembut dengan badge **`Kenyang Semu`**.
  - `0:50` Saat VO: *"atur tiga makan utama dan dua camilan berjeda dua sampai tiga jam, dan di sela jadwal cukup air putih saja"* → Kurva sehat Teal tergambar penuh mencapai puncak lapar + 4 ikon tetes air menyala + pill bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510, Konsensus PFD); IDAI (2015); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan mengikuti kurva (`translateX +14px→-14px`). **Transisi keluar (`0:58.2–0:59.0`):** tetes cairan di kanan membesar vertikal (*vertical liquid curtain*) menyapu layar menjadi Color-block **Deep Slate `#45557A`** untuk `s03`.
- **Cue Musik & SFX:** `sfx_water_drop` saat tetes air putih menyala; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Susu Berlebih (*Overfeeding*) & Risiko Kurang Zat Besi
- **Timing & Act:** `0:59–1:25` (`26s`) · Act 2: Susu Berlebih & Batas Aman Usia
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Lingkaran volumetrik geometris halus (`opacity 0.07`) + aura Coral lembut di belakang bejana ukur kiri.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SUSU BERLEBIH` (`Fredoka 700`, `195px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`#2 SUSU BERLEBIH (GRAZING CAIR) & ZAT BESI`**.
  - **Sisi Kiri (`42%`):** `stomach-vessels-iron.svg` — bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu dari `4–5 botol` naik memenuhi mayoritas ruang hingga mengimpit strip sempit makanan padat `"Nasi 2 Suap"`).
  - **Sisi Kanan (`54%`):** 3 kartu domino vertikal putih bersih (`#FFFFFF`, `rx: 20px`, border keliling `1.5px` `#E8EBF2`, nol *left-border stripe*) terhubung panah turun:
    1. Chip Coral `01`: **`Lambung Penuh Cairan`** — *"Perut terasa penuh lebih dulu → selera makan padat padam"*.
    2. Chip Yellow `02`: **`Serapan Zat Besi Terhambat`** — *"CDC (2026): susu sapi berlebih menyulitkan tubuh menyerap zat besi"*.
    3. Chip Crimson `03`: **`Risiko Kurang Zat Besi (ADB)`** — *"IDAI (2016): kurang zat besi justru membuat nafsu makan makin turun"* + pill rujukan Navy **`Cek Tandanya di Lesson 2.4 →`**.
- **Visual Hero:** Animasi level cairan susu pada `stomach-vessels-iron.svg` naik perlahan memenuhi bejana tepat saat VO menjelaskan *grazing* cair.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:03` Saat VO: *"empat sampai lima botol habis meski nasi hanya dua suap"* → Cairan naik memenuhi bejana + label `4–5 Botol` & `Nasi 2 Suap` menyala.
  - `1:09` Saat VO: *"perut penuh cairan mematikan selera makan padat"* → Kartu `01` menyala.
  - `1:14` Saat VO: *"susu sapi berlebih menyulitkan tubuh menyerap zat besi"* → Kartu `02` menyala dengan ikon penghambat serapan besi.
  - `1:19` Saat VO: *"rentan kurang zat besi atau anemia yang justru membuat nafsu makan makin turun"* → Kartu `03` menyala + badge **`→ Lesson 2.4`** berkilau kuning.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC Cow's Milk & Milk Alternatives (2026); IDAI — Anemia Kekurangan Zat Besi (2016)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.00→1.025`. **Transisi keluar (`1:24.2–1:25.0`):** garis takaran mililiter di sisi bejana memanjang mendatar (*sliding ruler wipe*) membuka kanvas terang **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** `sfx_liquid_fill` lembut di `1:03`; 3× `sfx_wood_tick` pada kartu domino; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Batas Aman Susu per Usia: `< 12 Bulan` vs `≥ 12 Bulan` & Klarifikasi WHO 2023
- **Timing & Act:** `1:25–2:07` (`42s`) · Act 2: Peta Presisi Batas Susu Harian *(2 Micro-Beat Dinamis)*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Garis skala penggaris vertikal halus `#E7E5DD` + halo lembut Teal Tint `#D5F1E8` di kiri-atas + aksen kecil `illo-abacus.svg` di sudut header.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `500–600 mL` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - **Micro-Beat 4A (`1:25–1:42`) — Gerbang Usia `< 12 Bulan` (`CDC 2026`):**
    - Split 2 kartu besar (`milk-age-gate-and-ruler.svg`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
      - Kiri (`#FDECEC` / border `#D93B3B`): Gelas susu sapi utuh polos dicoret tegas **`< 12 BULAN: TANPA SUSU SAPI UTUH`** + 2 pill risiko: **`Iritasi / Perdarahan Halus Usus`** & **`Beban Ginjal Bayi`**.
      - Kanan (`#D5F1E8` / border `#12977A`): **`ASI atau Susu Formula Bayi`** *(sesuai anjuran dokter)* + **`MPASI Sejak 6 Bulan`**.
  - **Micro-Beat 4B (`1:42–2:07`) — Transisi Internal Bersih (*Vertical Wipe-Replace* ke `opacity: 0` pada Beat 4A) menuju Batas `≥ 12 Bulan` & Klarifikasi WHO 2023:**
    - **Panel Atas (`54%`):** Penggaris horizontal `0 → 800 mL` + badge `"≥ 12 Bulan: Susu Hanyalah Pelengkap (Bukan Pengganti Nasi & Lauk)"` + 3 bilah tumbuh presisi (`tabular-nums`):
      - Bilah 1 (Teal `#12977A`): **`ESPGHAN`** **`< 500 mL/hari`** *(lebih konservatif)*
      - Bilah 2 (Teal-700 `#0E7C64`, aksen bintang Star Yellow): **`IDAI (2015)`** **`500–600 mL/hari`** *(dibagi 2–3× di luar jam makan utama)*
      - Bilah 3 (Navy `#1A2744`): **`RWJF-HER / AAP`** **`~473–710 mL/hari`** *(disesuaikan asupan makan padat)*
    - **Panel Bawah (`32%`):** Kartu Klarifikasi **Navy `#1A2744`** (`rx: 22px`, teks kontras tinggi, nol *left-border stripe*) + chip Star Yellow: **`KLARIFIKASI WHO (2023)`** → **`Tidak menetapkan angka mL/hari baku`** · **`Tegas MELARANG susu berpemanis / berperisa`**.
- **Visual Hero:** `milk-age-gate-and-ruler.svg` — memisahkan keras aturan `< 12 bulan` dan `≥ 12 bulan` dalam 2 beat terpisah yang lapang dan mudah diingat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:27` Saat VO: *"Di bawah dua belas bulan, tanpa susu sapi utuh karena berisiko memicu iritasi atau perdarahan halus usus serta membebani ginjal"* → Garis silang Coral mencoret gelas susu sapi, 2 pill risiko menyala.
  - `1:36` Saat VO: *"cukup ASI atau formula bayi sesuai dokter ditambah MPASI sejak enam bulan"* → Kartu kanan Teal menyala utuh.
  - `1:42` Saat VO: *"Mulai dua belas bulan, susu hanya pelengkap"* → Beat 4A terlipat bersih (`opacity: 0`), penggaris Beat 4B terbentang di atas.
  - `1:46`–`1:58` Saat VO membacakan batas `IDAI lima ratus sampai enam ratus mililiter`, `ESPGHAN di bawah lima ratus mililiter`, `AAP sekitar empat ratus tujuh puluh tiga sampai tujuh ratus sepuluh mililiter` → Ketiga bilah penggaris tumbuh mulus (`scaleX 0→1`, `power3.out`) sinkron tiap lembaga!
  - `1:58`–`2:05` Saat VO: *"WHO dua ribu dua puluh tiga tidak menetapkan batas mililiter baku, namun tegas melarang susu berpemanis atau berperisa"* → Kartu Navy bawah naik dengan badge kuning menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC (2026); IDAI (2015); NASEM Appendix B (2020: ESPGHAN, RWJF-HER/AAP); WHO (2023)` (`Poppins 22px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus mengikuti Beat 4A → Penggaris → Kartu WHO. **Transisi keluar (`2:06.2–2:07.0`):** bilah Teal **`IDAI 500–600 mL`** meluas penuh (*teal surface bloom*) membuka panggung hangat **Deep Teal `#0E7C64`** untuk `s05`.
- **Cue Musik & SFX:** 3× `sfx_ruler_snap` sinkron 3 bilah pedoman; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Kabar Baik: Sinyal Lapar Tidak Rusak Permanen
- **Timing & Act:** `2:07–2:33` (`26s`) · Act 3: Pemulihan Sinyal & Peta Perilaku Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Lengkung aura cahaya `#12977A` (`opacity 0.4`) + pola titik lembut putih (`opacity 0.12`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `BISA PULIH` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.07`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744` + `illo-heart.svg` mini: **`KABAR BAIK: SINYAL LAPAR BISA DILATIH ULANG`**.
  - Tengah (`1520×520px`, `y: 255–775`): `compass-rebound-wave.svg`:
    - *Fase Awal (`2:06–2:16`):* Blok Coral miring bertuliskan `"2 Suap Lagi Biar Bersih"` yang menekan gelombang perlahan terangkat dan menghilang + chip lembut **`Peluk Diri Sendiri · Tanpa Rasa Bersalah`**.
    - *Fase Rebound (`2:16–2:31`):* Gelombang sinyal memantul cerah Star Yellow & putih utuh disertai 2 kartu putih bersih (`rx: 22px`, nol *left-border stripe*):
      - Kiri: **`Makan Responsif Tanpa Paksaan`** *(hangat, teratur, hargai sinyal kenyang)*.
      - Kanan: **`Libatkan Batita di Dapur`** *(cuci buah, aduk telur → kompas lapar pulih dalam hitungan minggu)*.
- **Visual Hero:** `compass-rebound-wave.svg` — metafora visual yang menenangkan bahwa tekanan masa lalu tidak merusak radar anak secara permanen.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:08` Saat VO: *"pernah refleks mendesak dua suap lagi, peluk diri sendiri dulu"* → Blok tekanan terangkat pelan, chip **`Peluk Diri Sendiri`** muncul hangat.
  - `2:15` Saat VO: *"sinyal laparnya tidak rusak permanen"* → Gelombang memantul utuh dan bercahaya.
  - `2:20` Saat VO: *"suasana makan responsif tanpa paksaan sambil mengajak batita membantu menyiapkan makanan sederhana mampu memulihkan kompas laparnya dalam hitungan minggu"* → Dua kartu putih pop-in berurutan + badge **`Dalam Hitungan Minggu`** berkilau.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla et al. (2021, PMC8178105); Uji Klinis Recipe 4 Success — Nix et al., Pediatrics (2021, PMC7780956)` (`Poppins 22px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Push-in lembut ke gelombang yang pulih (`scale 1.00→1.03`). **Transisi keluar (`2:32.2–2:33.0`):** puncak cahaya Star Yellow mengembang penuh (*warm sun wipe*) membuka kanvas cerah **Warm Yellow `#FFF2C7`** untuk `s06`.
- **Cue Musik & SFX:** *Warm strings pad* masuk penuh rasa lega; `sfx_chime_warm` saat gelombang memantul di `2:16`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Tiga Langkah Jeda Makan Tenang Selama 5–7 Hari
- **Timing & Act:** `2:33–2:53` (`20s`) · Act 3: Aksi Praktis di Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow** `#FFF2C7`.
  - Lapis 2: Dot-grid halus Star Yellow `#FCBF10` (`opacity 0.25`) + garis lintasan horizontal Teal `#12977A` menghubungkan 3 kartu langkah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `5–7 HARI` (`Fredoka 700 tabular-nums`, `250px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#0E7C64` teks putih + `illo-sprout.svg` mini: **`3 LANGKAH KONSISTEN · 5–7 HARI DI RUMAH`**.
  - `three-steps-7day-track.svg` — 3 kartu vertikal putih bersih sejajar (`490×465px`, gap `36px`, `rx: 24px`, border keliling `2px` `#1A2744`, nol *left-border stripe*):
    1. Chip Teal **`01`** (`Clock` + `illo-bowl.svg`): **`Rapikan Jadwal`** — *3× makan utama + 2× camilan berjeda tenang 2–3 jam*.
    2. Chip Blue/Teal **`02`** (`Droplets`): **`Air Putih Saja di Sela`** — *Ganti seluruh minuman berkalori di antara jam makan*.
    3. Chip Yellow **`03`** (`Ruler`): **`Turunkan Susu Bertahap`** — *Kurangi `50–100 mL` tiap beberapa hari agar nyaman beradaptasi*.
  - Bawah (`y: 845`): rel progres 7 titik bulat `Hari 1 → Hari 7` yang menyala halus dari kiri ke kanan.
- **Visual Hero:** `three-steps-7day-track.svg` dengan garis penghubung & 7 titik kalender yang menyala progresif.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:33` Saat VO: *"tiga langkah konsisten selama lima sampai tujuh hari"* → Header pill + rel 7 titik muncul.
  - `2:36` Saat VO: *"Rapikan jadwal tiga makan utama dan dua camilan"* → Kartu `01` memantul masuk.
  - `2:40` Saat VO: *"ganti semua minuman sela dengan air putih saja"* → Kartu `02` memantul masuk + animasi tetes air.
  - `2:44` Saat VO: *"turunkan susu berlebih bertahap lima puluh sampai seratus mililiter setiap beberapa hari"* → Kartu `03` memantul masuk + counter `-50–100 mL` & titik Hari 1–7 menyala penuh.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi klinis praktis: IDAI (2015), Ellyn Satter Institute (2026), CDC (2026), & Nix et al. (2021)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan mengikuti 3 kartu (`translateX +12px→-12px`). **Transisi keluar (`2:52.2–2:53.0`):** titik `Hari 7` membesar menjadi cincin gelap (*radial iris expand*) membuka panggung **Deep Navy `#0F1A30`** untuk `s07`.
- **Cue Musik & SFX:** Shaker lembut + marimba ceria; `sfx_water_drop` di kartu `02`; 3× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Empat Domain Gangguan Makan Anak (PFD `≥ 2 Minggu`)
- **Timing & Act:** `2:53–3:16` (`23s`) · Act 3: Memahami Peta Kesulitan Makan Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Lingkaran konsentris halus `#5B6B8F` (`opacity 0.2`) + dual glow lembut Teal & Crimson di belakang cincin domain.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 DOMAIN` (`Fredoka 700 tabular-nums`, `225px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`4 DOMAIN GANGGUAN MAKAN ANAK (PFD · ≥ 2 MINGGU)`**.
  - Tengah (`1560×560px`, `y: 235–795`): `pfd-four-domains-ring.svg` — inti pusat bulat Navy/Yellow **`Harian ≥ 2 Minggu · PFD`** terhubung garis energi ke 4 kartu domain membulat (`rx: 22px`, nol *left-border stripe*, sinkron warna & isi Diagram 4 Faktor MDX `02-03`):
    1. Kiri-atas (`#FDECEC`, border `#D93B3B`): **`1. Medis`** — *Alergi, refluks, sembelit, nyeri menelan, infeksi, napas*.
    2. Kanan-atas (`#FFF2C7`, border `#C99300`): **`2. Nutrisi`** — *Kurang zat besi/mikronutrien, kalori kurang, BB seret*.
    3. Kiri-bawah (`#D5F1E8`, border `#12977A`): **`3. Keterampilan`** — *Sulit mengunyah/menelan, belum naik tekstur, makan sangat berlarut-larut*.
    4. Kanan-bawah (`#E8EBF2`, border `#5B6B8F`): **`4. Psikososial`** — *Jadwal acak, grazing, konflik meja makan, trauma makan*.
- **Visual Hero:** `pfd-four-domains-ring.svg` — memperlihatkan keempat sisi saling terhubung sehingga orang tua memahami bahwa gangguan makan bukan soal "anak bandel" semata.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:57` Saat VO: *"kesulitan makan terjadi setiap hari minimal dua minggu"* → Inti pusat **`≥ 2 Minggu Harian · PFD`** menyala kuning.
  - `3:04`–`3:14` Saat VO menyebut `medis`, `nutrisi`, `keterampilan mengunyah dan menelan`, serta `psikososial seperti jadwal acak atau trauma makan` → Keempat kartu domain menyala berurutan searah jarum jam (`stagger 0.35s`) + garis penghubung cincin bersinar penuh.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Konsensus Pediatric Feeding Disorder (PFD) — Goday et al., JPGN 2019 (PMC6314510)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle pull-back menampilkan cincin utuh (`scale 1.04→1.00`). **Transisi keluar (`3:15.2–3:16.0`):** garis vertikal tengah cincin membelah layar ke kiri dan kanan (*center split reveal*) membuka perbandingan 2 kolom di kanvas terang **Off-white `#F6F7F4`** untuk `s08`.
- **Cue Musik & SFX:** Piano bersih + marimba terstruktur; 4× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Pilih-Pilih Wajar vs Perlu Evaluasi Ahli & Refleksi Non-Diagnostik
- **Timing & Act:** `3:16–3:44` (`28s`) · Act 3: Memetakan Perilaku di Rumah dengan Kepala Dingin
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo vertikal lembut Teal Tint `#D5F1E8` (`opacity 0.45`) di sisi kiri & Coral Tint `#FFE4E0` (`opacity 0.45`) di sisi kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `≥30 vs <20` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Navy `#1A2744` teks putih: **`PILIH-PILIH WAJAR vs PERLU EVALUASI AHLI`**.
  - Tengah (`1620×535px`, `y: 225–760`): `picky-vs-problem-matrix.svg` — 2 kartu kolom sejajar (`785×530px`, gap `50px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kolom Kiri (Fill `#FFFFFF`, border `#12977A`) — Header pill Teal `PILIH-PILIH WAJAR (PICKY EATER)`:**
      - Baris 1: **`≥ 30 Jenis`** makanan berbeda masih mau dimakan
      - Baris 2: **`Jeda ~2 Minggu`** bosan → biasanya mau terima lagi
      - Baris 3: **`Tetap Tenang`** saat makanan baru ada di piring
      - Baris 4: **`≥ 1 per Kelompok`** gizi/tekstur + makan di **meja keluarga**
    - **Kolom Kanan (Fill `#FFFFFF`, border `#FF5757`) — Header pill Coral `PERLU EVALUASI AHLI (PROBLEM FEEDER)`:**
      - Baris 1: **`< 20 Jenis`** — rentang sangat sempit & terus menyusut
      - Baris 2: **`Sekali Ditolak`**, jarang mau diterima kembali
      - Baris 3: **`Panik / Tangis Hebat / Mual`** hanya melihat makanan baru
      - Baris 4: **`Tolak 1 Kategori Penuh`** + hampir selalu **makan terpisah**
  - Bawah (`y: 805`): strip edukatif Navy `#1A2744` (`rx: 18px`, teks putih + `illo-journal.svg` mini) + 3 chip zona (`Pilih-Pilih Wajar` · `Zona Waspada` · `Prioritas Evaluasi Sp.A`): **`Refleksi Edukatif Non-Diagnostik — Bukan Pengganti Diagnosis Sp.A`**.
- **Visual Hero:** `picky-vs-problem-matrix.svg` — kontras rapi antara pola *picky eater* wajar dan indikator *problem feeder* yang langsung mudah dipindai.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:17`–`3:25` Saat VO membacakan ciri pilih-pilih wajar (`minimal tiga puluh jenis`, `jeda dua minggu`, `tenang duduk bersama keluarga`) → Kolom Kiri menyala baris demi baris dengan aksen Teal.
  - `3:26`–`3:37` Saat VO membacakan tanda waspada (`di bawah dua puluh jenis`, `menolak seluruh satu kelompok gizi atau tekstur`, `panik hebat melihat makanan baru`, `selalu makan terpisah`) → Kolom Kanan menyala baris demi baris dengan aksen Coral.
  - `3:38` Saat VO: *"Gunakan refleksi ini secara edukatif non-diagnostik dengan kepala dingin"* → Strip refleksi bawah + 3 chip zona menyala mantap.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Adaptasi edukatif SOS Approach to Feeding (2026) & Konsensus PFD (Goday et al., 2019) · Non-diagnostik` (`Poppins 22px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus dari kiri ke kanan mengikuti pembacaan kedua kolom. **Transisi keluar (`3:43.2–3:44.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik mulus (*bottom-up curtain sweep*) untuk `s09`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada baris kiri & kanan; `sfx_caution_pulse` lembut masuk `s09`.

---

### Scene `s09` — Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson)
- **Timing & Act:** `3:44–4:12` (`28s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Pola garis geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK Sp.A` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`KAPAN HARUS KE DOKTER SPESIALIS ANAK (Sp.A)?`**.
  - `clinical-alert-pillars.svg` — 3 kartu kolom vertikal lega (`510×495px`, gap `36px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    - **Kartu 1 (`Clock`):** **`1–2 Minggu Tertata Tetap Tak Lapar`** — *"Jadwal & susu sudah rapi, tetapi anak tetap tidak lapar atau selalu berhenti di **2–3 suap**"*.
    - **Kartu 2 (`AlertTriangle`):** **`Harian ≥ 2 Minggu · Berlarut · < 20 Jenis`** — *"Kesulitan makan konsisten tiap hari **≥ 2 minggu**, sesi makan selalu berlarut-larut, atau pilihan **< 20 jenis** disertai tangis/panik"*.
    - **Kartu 3 (`Stethoscope`):** **`Tanda Bahaya (Red Flags) & Buku KIA`** — *"Sulit menelan, tersedak berulang, nyeri saat makan, muntah, atau **berat badan mendatar / turun di Buku KIA**"*.
- **Visual Hero:** `clinical-alert-pillars.svg` — 3 pilar alarm klinis bersih dan tegas yang mudah dipindai tanpa memicu panik.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:46` Saat VO: *"satu sampai dua minggu tertata anak tetap tak lapar atau selalu berhenti dua sampai tiga suap"* → Kartu 1 pop-in, **`1–2 Minggu`** & **`2–3 Suap`** bold.
  - `3:53` Saat VO: *"kesulitan harian minimal dua minggu, sesi makan selalu berlarut-larut, pilihan di bawah dua puluh jenis disertai panik"* → Kartu 2 pop-in, **`≥ 2 Minggu`**, **`Berlarut-larut`**, & **`< 20 Jenis`** menyala.
  - `4:01` Saat VO: *"sulit menelan, tersedak berulang, nyeri makan, muntah, dan berat badan mendatar atau turun di Buku KIA"* → Kartu 3 pop-in + tag **`Buku KIA`** berkilau lembut.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: Goday et al. (2019); Kerzner et al. (2015); IDAI (2015); konsultasi Sp.A` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap (`scale 1.00→1.015`). **Transisi keluar (`4:11.2–4:12.0`):** tiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** Perkusi off; *calm low pad* `-19 dB`; 3 ketukan lembut; chord resolusi saat 3D flip ke `s10`.

---

### Scene `s10` — Pakai 2 Kalkulator & Refleksi di Halaman + Jembatan ke Lesson 2.4
- **Timing & Act:** `4:12–4:30` (`18s`) · Act 4: Aksi Interaktif & Langkah Berikutnya
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`) & **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.4` (`Fredoka 700 tabular-nums`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Atas (`y: 175`): ikon kompas mini menyala Star Yellow + headline `Fredoka 700`, `58px`, `#FFFFFF`: **`Jadwal Tenang + Susu Pas = Kompas Lapar Kembali`**.
  - Tengah (`y: 375–810`): 2 kartu besar sejajar (`rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kiri (`#0E7C64` fill, border `#12977A`) — `Coba di Halaman Ini`:** 3 chip interaktif putih bersih + `illo-abacus.svg` & `illo-journal.svg` mini:
      1. `Kalkulator Jarak Makan`
      2. `Kalkulator Batas Susu`
      3. `Lembar Refleksi Awal (+ Kuis 2.3)`
    - **Kanan (`#0F1A30` fill, border `#FCBF10`) — Badge Star Yellow `LANJUT · PANDUAN SKRINING INTERAKTIF`:**
      - Judul: **`Lesson 2.4 →`**
      - Subjudul: **`Kondisi Kesehatan yang Sering Menyamar Jadi GTM`**
      - Deskripsi: *Skrining ringkas 6 kondisi kesehatan (kurang zat besi/ADB, alergi susu, sembelit, refluks, ISK/fimosis, laringomalasia) — tenang & anti-panik*.
- **Visual Hero:** Kompas biologis berhenti mantap di zona Teal penuh cahaya di atas dua kartu langkah konkret.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:13` Saat VO: *"coba kalkulator jarak makan, kalkulator batas susu, dan lembar refleksi awal di halaman ini"* → Kartu kiri pop-in + 3 chip interaktif menyala berurutan (`stagger 0.25s`).
  - `4:20` Saat VO: *"lanjutkan ke Lesson dua titik empat, Kondisi Kesehatan yang Sering Menyamar Jadi GTM, sebagai panduan skrining ringkas interaktif yang tenang dan anti-panik"* → Kartu kanan **`Lesson 2.4`** menyala Star Yellow + tag **`Panduan Skrining Ringkas Interaktif`** berkilau.
- **Sitasi Mikro (`source_on_screen`):** `—` *(penutup interaktif & jembatan ke Lesson 2.4)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `1.2s` hingga audio selesai di `4:30`.
- **Cue Musik & SFX:** *Warm F-Major chord resolve* + `sfx_chime_warm` di `4:27`; musik tail berakhir halus di `4:30`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-3`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-03`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| *Grazing* = camilan / minuman berkalori sedikit-sedikit di luar jadwal → **kenyang semu (*early satiety*)**; solusi `3×` makan utama + `2×` camilan berjeda `2–3 jam`, sela jadwal **air putih saja** | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`); `idai-2015-gtm` & `satter-sdor` (`edukasi_klinis`) | Berlaku untuk camilan padat maupun minuman berkalori (jus, susu) |
| Susu berlebih (*overfeeding* susu) membuat lambung penuh cairan, **menghambat serapan zat besi**, & meningkatkan risiko **kurang zat besi / ADB** yang makin menurunkan nafsu makan | Ya (100% cocok) | `cdc-2026-cows-milk` & `idai-2016-adb` (`edukasi_klinis`) | Tautkan pengecekan tanda ADB secara tenang ke **Lesson 2.4** |
| **Usia `< 12 bulan`:** **tanpa susu sapi utuh** (risiko iritasi/perdarahan halus usus & beban ginjal); penuhi dari **ASI atau susu formula bayi** sesuai dokter + **MPASI sejak 6 bulan** | Ya (100% cocok) | `cdc-2026-cows-milk` (`edukasi_klinis`) | Wajib dipisahkan tegas dari batas `≥ 12 bulan` |
| **Usia `≥ 12 bulan`:** susu hanya pelengkap — **IDAI `500–600 mL/hari`** (2–3× di luar makan utama), **ESPGHAN `< 500 mL/hari`**, **RWJF-HER / AAP `~473–710 mL/hari`** | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`); `nasem-2020-feeding` (`NBK561318`, `pedoman`) | Konsisten 100% dengan `<Calculator mode="milk-limit" />` |
| **Klarifikasi WHO (2023):** **tidak menetapkan angka mL/hari yang baku**, tetapi tegas **melarang susu berpemanis atau berperisa** | Ya (100% cocok) | `who-2023-cf` (`NBK596427`, `pedoman`) | Wajib tegas di VO dan kartu Navy `s04` |
| Tekanan/kontrol berlebih sempat menimpa radar tubuh anak, tetapi **tidak rusak permanen** — beralih ke *responsive feeding* hangat tanpa paksaan & mengajak batita membantu menyiapkan makanan sederhana terbukti memperbaiki regulasi diri & makan sehat dalam **hitungan minggu** | Ya (100% cocok) | `perez-escamilla-2021-rf-guidelines` (`PMC8178105`, `edukasi_klinis`); `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | VO tetap hangat & praktis; rincian *Recipe 4 Success* tampil sebagai sitasi mikro layar & akordeon MDX |
| 3 langkah konsisten **`5–7 hari`**: jadwal `3×` makan + `2×` camilan, sela air putih saja, turunkan susu berlebih bertahap **`50–100 mL`** tiap beberapa hari | Ya (100% cocok) | Adaptasi praktis MDX (`idai-2015-gtm`, `satter-sdor`, `cdc-2026-cows-milk`, `nix-2021-recipe-4-success`) | Bertahap agar anak nyaman beradaptasi |
| **Konsensus PFD (`≥ 2 minggu` harian):** 4 domain saling berkaitan — **Medis**, **Nutrisi**, **Keterampilan** (mengunyah/menelan), & **Psikososial** | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | VO fokus pada 4 domain praktis tanpa memaparkan riwayat akademis Chatoor/Kerzner |
| **Pilih-Pilih Wajar (*Picky Eater*) vs Perlu Evaluasi Ahli (*Problem Feeder*):** `≥ 30` vs `< 20` jenis, jeda `~2 minggu` mau lagi vs makin menyusut, tenang vs panik/mual, `≥ 1` per kelompok vs tolak 1 kategori penuh, meja keluarga vs makan terpisah — **refleksi edukatif non-diagnostik** | Ya (100% cocok) | `sos-picky-vs-problem-feeder` (`edukasi_klinis`); `goday-2019-pfd-consensus` (`pedoman`) | Wajib sebut eksplisit bahwa refleksi bersifat edukatif non-diagnostik |
| **Kapan ke Sp.A:** `1–2 minggu` tertata tetap tak lapar / berhenti `2–3 suap`; harian `≥ 2 minggu`; sesi makan selalu berlarut-larut; `< 20 jenis` + panik; atau tanda bahaya (sulit menelan, tersedak berulang, nyeri makan, muntah, BB mendatar/turun di Buku KIA) | Ya (100% cocok) | `goday-2019-pfd-consensus` (`pedoman`); `kerzner-2015-feeding-difficulties` (`edukasi_klinis`); `idai-2015-gtm` (`edukasi_klinis`) | Sinkron 100% dengan `<Callout type="doctor">` tanpa premature spoiler `"30 menit"` |

### Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-3`)
1. **DILARANG** mengklaim *"WHO 2023 menetapkan batas susu 200–500 mL/hari"* — wajib tegas bahwa **WHO (2023) tidak menetapkan angka mL/hari baku** dan melarang susu berpemanis/berperisa.
2. **DILARANG** menyamaratakan aturan usia `< 12 bulan` dan `≥ 12 bulan` — di bawah 12 bulan, susu sapi utuh dilarang sebagai minuman utama (**CDC 2026**).
3. **DILARANG** membingkai tabel perbandingan *Picky Eater* vs *Problem Feeder* atau `<SelfAssessment />` sebagai **alat diagnosis medis** — wajib tegaskan sifatnya **edukatif non-diagnostik** dan diagnosis pasti hanya oleh Dokter Spesialis Anak (Sp.A).
4. **DILARANG** membuat VO terlalu akademis/saintifik (jangan berpanjang-panjang menyebut sejarah klasifikasi Chatoor/Kerzner atau deretan statistik Cohen's `d` di audio VO; biarkan VO tetap hangat, empatik, dan mudah dicerna).
5. **DILARANG** merujuk struktur lama Modul 2 (misalnya menyebut 7 lesson atau menyebut Lesson 2.4 tentang oromotor/video terpisah) — Lesson 2.4 adalah **Kondisi Kesehatan yang Sering Menyamar Jadi GTM** sebagai **panduan skrining ringkas interaktif**.
6. **DILARANG** menyalahkan Bunda/Ayah atau menampilkan **merek komersial apa pun** (susu, formula, biskuit, jus), **maskot**, **wajah/karakter manusia**, **emoji**, atau ***left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-3.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` tipis di kiri-bawah, dan angka hantu `500–600` (`opacity 0.07`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas miring `-2deg`: `MODUL 2 · LESSON 2.3` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `88px`, 3 baris, terbaca jelas pada skala kecil `320×180`):
    - Baris 1: **`SINYAL LAPAR`** (`#FFFFFF`)
    - Baris 2: **`& BATAS SUSU`** (`#FCBF10`)
    - Baris 3: **`STOP GRAZING`** (`#D5F1E8`)
  - Sub-pill bawah (`#D5F1E8` fill, `#0E7C64` teks, `Poppins 600 26px`): `IDAI 500–600 mL · Pilih-Pilih Wajar vs Ahli`.
- **Zona Kanan (`x: 1030–1810`):** Komposisi flat-vector kontras tinggi: grafik mini gelombang lapar Teal vs zig-zag Coral + bejana ukur susu polos + chip `≥ 30 vs < 20 Jenis`.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol merek komersial, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx`
*(Saran penempatan setelah video dirender — jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Ngemil Sela (*Grazing*) & Kenyang Semu` | `<Timestamp t="0:29" label="Lihat animasi gelombang lapar vs pola grazing di video" />` | `s02` — Kurva jadwal teratur air putih saja vs zig-zag kenyang semu |
| `## 2. Susu Berlebih (*Overfeeding* Susu) & Batas Aman per Usia` | `<Timestamp t="0:59" label="Susu berlebih, serapan zat besi, & batas mL per usia" />` | `s03`–`s04` — Bejana lambung, risiko kurang zat besi, gerbang `< 12 bln`, penggaris `≥ 12 bln`, & klarifikasi WHO 2023 |
| `## 3. Kabar Baik: Sinyal Lapar Bisa Dilatih Ulang` | `<Timestamp t="2:07" label="Kenapa sinyal lapar bisa pulih & 3 langkah 5–7 hari" />` | `s05`–`s06` — Gelombang pulih *responsive feeding* & 3 langkah jeda makan tenang |
| `## 4. Membedakan Pilih-Pilih Wajar vs Pola yang Perlu Bantuan Ahli` | `<Timestamp t="2:53" label="4 domain PFD (≥ 2 minggu) & beda pilih-pilih wajar vs ahli" />` | `s07`–`s08` — Cincin 4 domain PFD & matriks perbandingan 2 kolom |
| Tepat di atas `<SelfAssessment id="self-assess-2-3" ... />` | `<Timestamp t="3:16" label="Panduan cepat membaca ciri ≥ 30 vs < 20 jenis (non-diagnostik)" />` | `s08` — Cara memakai refleksi awal dengan kepala dingin |
| Tepat di atas `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:44" label="3 kelompok tanda wajib evaluasi ke Sp.A" />` | `s09` — Layar Alert Crimson keselamatan klinis |
| `## Lanjut ke Lesson 2.4: Bagaimana Jika Jadwal & Susu Sudah Rapi tetapi Tetap GTM?` | `<Timestamp t="4:12" label="Akses 2 kalkulator, refleksi, & pratinjau Lesson 2.4" />` | `s10` — Penutup interaktif & jembatan ke panduan skrining ringkas Lesson 2.4 |
