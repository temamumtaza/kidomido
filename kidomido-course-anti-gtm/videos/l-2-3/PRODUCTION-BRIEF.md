# Production Brief · Lesson 2.3: Sinyal Lapar, Batas Susu & Pilih-Pilih Makan (`l-2-3`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.3** Kursus Anti-GTM Kidomido (struktur Modul 2: **3 Video Faktor Non-Medis `2.1`–`2.3` → 1 Panduan Skrining Interaktif Kondisi Kesehatan `2.4`**). Seluruh alur narasi presentasi hangat, mekanisme *grazing* dan susu berlebih, perbandingan batas volume susu antar-pedoman, klarifikasi WHO 2023, pemulihan sinyal lapar, 4 domain PFD (`≥ 2 minggu`), perbandingan pilih-pilih wajar vs perlu bantuan ahli, serta jembatan ke Lesson 2.4 telah disinkronkan 100% dengan `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.3` · `videos/l-2-3/` (HTML: `/videos/l-2-3/index.html`, MP4: `/videos/l-2-3.mp4`, Poster: `/videos/l-2-3.jpg`, Captions: `/videos/l-2-3.vtt`) |
| **Judul & Subjudul** | **Sinyal Lapar, Batas Susu & Pilih-Pilih Makan**: *Cara ngemil sela dan susu berlebih mematikan lapar, batas aman susu harian, serta membedakan pilih-pilih wajar vs perlu bantuan ahli* |
| **Sumber MDX & Evidence** | `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx` · 13 sumber terverifikasi (`goday-2019-pfd-consensus`, `idai-2015-gtm`, `satter-sdor`, `cdc-2026-cows-milk`, `nasem-2020-feeding`, `who-2023-cf`, `idai-2016-adb`, `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success`, `chatoor-2001-ptfd-observation`, `kerzner-2015-feeding-difficulties`, `pergeline-2025-pfd-review`, `sos-picky-vs-problem-feeder`) |
| **Target Durasi & Frame** | **4:30** (`270 detik`, `8.100 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **597 kata** (plain text eksak di `videos/l-2-3/vo-script.txt`), ritme presenter natural **~132,7 WPM** (rentang target `130–135 WPM` + jeda antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO memandu alur dan patokan praktis secara luwes layaknya presenter parenting (tanpa mendiktekan kaku 4 deret angka mL dari 4 lembaga atau seluruh angka tabel satu per satu), sementara layar menampilkan detail presisi secara bertahap (*progressive reveal* / *spotlight* / *scrubber*): penggaris interaktif **`IDAI (2015): 500–600 mL`**, **`ESPGHAN (2014): < 500 mL`**, **`AAP / RWJF-HER (2019): ~473–710 mL`**, **`WHO (2023): tanpa batas mL baku · nol susu berpemanis/berperisa`**, hasil `RCT Recipe 4 Success`, 4 domain `PFD (Goday 2019)`, dan matriks lengkap `≥ 30 vs < 20 jenis`. Layar tetap **bold kinetik, lega, anti-website, dan anti-slide PowerPoint**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | "Aha!" instan yang hangat (sup ayam jam 12.00 siang baru 2 suap, padahal sejak pagi 3–4 botol susu & biskuit) → Pencerahan praktis bebas rasa bersalah (ngemil sela/*grazing*, susu berlebih & batas aman `< 12 bln` vs `≥ 12 bln` + perbandingan pedoman & WHO 2023 + risiko kurang zat besi) → Lega & berdaya (sinyal lapar tidak rusak permanen + 3 langkah jeda makan tenang 5–7 hari) → Jernih & tenang (4 domain PFD `≥ 2 minggu`, beda pilih-pilih wajar vs perlu evaluasi ahli + refleksi awal non-diagnostik) → Kesiapsiagaan protektif (Alert Crimson kapan ke Sp.A) → Aksi langsung (2 kalkulator & refleksi di halaman → jembatan ke Lesson 2.4 sebagai panduan skrining ringkas interaktif) |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#C99300` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, sentence-case, `font-variant-numeric: tabular-nums`) untuk angka volume mL, jam, batas jenis makanan, judul, & slab pill · **Poppins** (`400`–`600`) untuk label grafik, tabel perbandingan, & sitasi mikro (`24–26px`, kontras ≥ 4.5:1) |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, dan tanpa garis tepi kiri (*left-border stripe*).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang. Seluruh botol, gelas, kotak susu, mangkuk, dan camilan wajib **polos geometris tanpa merek komersial**.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: watermark sudut kanan-atas di `s01`, `s10`, & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg`: basis mangkuk sup ayam hangat pukul 12.00 (`s01`) & ikon jadwal makan teratur (`s06`).
  - `illo-journal.svg`: aksen lembar refleksi awal & pemantauan harian (`s08`, `s10`).
  - `illo-abacus.svg`: aksen penghitung batas susu & jenis makanan (`s04`, `s10`).
  - `illo-heart.svg`: aksen hangat tanpa menyalahkan diri sendiri & suasana makan responsif (`s05`).
  - `illo-sprout.svg`: simbol pertumbuhan kebiasaan makan sehat bertahap (`s06`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `rewind-noon-compass.svg`: garis waktu mundur `12.00 (Sup ayam · 2 suap)` ← `Ngemil biskuit` ← `Pagi (3–4 botol susu polos)` + indikator sinyal tubuh alami **`Self-Regulation`** dikelilingi 2 pengganggu utama (`#1 Ngemil sela / grazing` & `#2 Susu berlebih`) (`s01`).
  2. `hunger-satiety-waves.svg`: grafik 3 zona horizontal sinkron 100% dengan Diagram MDX `02-03` (`Zona lapar sehat` `#D5F1E8`, `Zona kenyang semu` `#FFF2C7`, `Zona kenyang puas` `#E8EBF2`) dengan 2 kurva hidup `stroke-dashoffset`: kurva Teal jadwal teratur (`07.00 · 09.30 · 12.00 · 15.00 · 18.00` + tetes air putih) vs kurva zig-zag Coral putus-putus (*grazing*) (`s02`).
  3. `stomach-vessels-iron.svg`: bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu naik mengisi sebagian besar ruang hingga mengimpit strip sempit makanan padat) berpasangan dengan 3 kartu domino (`Perut penuh cairan` → `Serapan zat besi terhambat` → `Risiko kurang zat besi / ADB → Lesson 2.4`) (`s03`).
  4. `milk-age-gate-and-ruler.svg`: instrumen 2-beat presisi: Beat 4A gerbang `< 12 bulan` (gelas susu sapi utuh dicoret Coral + `Iritasi / perdarahan halus usus` & `Beban ginjal` vs kartu Teal `ASI / formula bayi + MPASI ≥ 6 bln`); Beat 4B penggaris batas `≥ 12 bulan` (`0 → 800 mL` dengan 3 bilah pedoman lengkap: **ESPGHAN (2014): `< 500 mL/hari`**, **IDAI (2015): `500–600 mL/hari`**, **AAP / RWJF-HER (2019): `~473–710 mL/hari`**) + kartu Navy **`WHO (2023): Tanpa batas mL baku · Nol susu berpemanis / berperisa`** (`s04`).
  5. `compass-rebound-wave.svg`: gelombang sinyal tubuh yang sempat ditekan blok eksternal (`"Habiskan 2 suap lagi"`) lalu memantul cerah membentuk gelombang Teal/Yellow utuh + ikon geometris dapur sederhana (buah, mangkuk, sendok kayu polos) & lencana bukti `RCT Recipe 4 Success · Membaik dalam hitungan minggu` (`s05`).
  6. `three-steps-7day-track.svg`: jalur 3 langkah konsisten `5–7 hari` (`01 Jadwal 3× makan + 2× camilan` · `02 Sela air putih saja` · `03 Turunkan susu bertahap −50 sampai −100 mL`) lengkap dengan kalender 7 titik progres (`s06`).
  7. `pfd-four-domains-ring.svg`: diagram cincin 4 domain saling terkait mengelilingi inti **`PFD · ≥ 2 minggu harian`** (sinkron Diagram 4 Faktor MDX `02-03`): `1. Medis`, `2. Nutrisi`, `3. Keterampilan`, `4. Psikososial` (`s07`).
  8. `picky-vs-problem-matrix.svg`: matriks perbandingan 2 kolom bersih 5 ciri (`≥ 30` vs `< 20 jenis`, `Jeda ~2 mgg mau lagi` vs `Makin menyusut`, `Tenang di piring` vs `Panik / mual`, `≥ 1 per kelompok` vs `Tolak 1 kategori penuh`, `Meja keluarga` vs `Terpisah`) + pita 3 zona refleksi non-diagnostik (`s08`).
  9. `clinical-alert-pillars.svg`: 3 pilar alarm klinis bersih berborder `#FDECEC` untuk panggung Alert Crimson Deep (`s09`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip bulat/squircle tint-100): `Clock`, `Compass`, `Droplets`, `Ruler`, `Heart`, `Sparkles`, `CalendarCheck`, `Layers`, `Split`, `ClipboardCheck`, `Stethoscope`, `AlertTriangle`, `Calculator`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *grazing* | **GREI-zing** | Jelas, santai, tanpa nada menyalahkan |
| *i-de-a-i* | **i-de-a-i** | Eja tiap huruf konsisten dan jernih |
| *ASI / MPASI* | **a-es-i** / **em-pe-a-si** | Alami, akrab di telinga orang tua Indonesia |
| *PFD* | **pe-ef-de** | Eja huruf konsisten sesudah "gangguan makan anak" |
| *buku KIA* | **bu-ku ka-i-a** | Akrab dan jelas |
| *GTM* | **ge-te-em** | Eja huruf konsisten |
| *diagnosis medis* | **di-ag-NO-sis ME-dis** | Jernih dan menenangkan di `s08` |
| *anti-panik* | **an-ti PA-nik** | Hangat, optimistis |
| *ESPGHAN / AAP / RWJF-HER / WHO (2023) / Disfagia / Recipe 4 Success* *(on-screen)* | Di VO disampaikan secara luwes sebagai patokan praktis (*"pedoman internasional"*, *"sekitar lima ratus mililiter"*, *"sulit menelan"*, *"studi klinis"*) | Angka mL presisi, nama lembaga, dan statistik studi tampil tajam dan progresif di visual layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting medis yang **hangat, natural, luwes, dan 100% bebas nada menggurui**, terasa seperti berbicara akrab di depan layar visual interaktif bersama **Bunda dan Ayah**, bukan mendiktekan angka tabel empat lembaga satu per satu dengan kaku. Aliran bicara memandu mata penonton ke grafik, penggaris susu, dan tabel perbandingan pada momen kunci (*"Lihat beda gelombangnya di layar"*, *"Detail perbandingan tiap pedomannya bisa Bunda dan Ayah lihat di layar"*), tetap tegas dan jernih pada aturan `< 12 bulan` tanpa susu sapi utuh, melegakan pada pemulihan sinyal lapar, serta tenang-protektif saat kriteria evaluasi Sp.A.
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* `80 Hz`, *de-esser* lembut `6–8 kHz`.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-2-3/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-2-3/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, natural, conversational Indonesian like a calm, trustworthy parenting presenter guiding parents (Bunda dan Ayah) in front of an interactive visual screen without any blame or textbook stiffness. Keep an engaging, steady presenter cadence around 132 words per minute with clear, breathable pauses between sentences and paragraphs. Pronounce acronyms and terms cleanly: grazing (GREI-zing), ASI (a-es-i), MPASI (em-pe-a-si), i-de-a-i, PFD (pe-ef-de), KIA (ka-i-a), GTM (ge-te-em), anti-panik. Use a firm yet reassuring tone on the under-12-months no-whole-cows-milk safety rule and the red-flag doctor checklist, and a warm, relieving tone when reassuring parents that hunger cues can recover."*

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
  - `sfx_clock_rewind.wav`: 3 klik lembut jam mundur (`s01`).
  - `sfx_water_drop.wav`: satu tetes air jernih saat pesan "air putih saja" (`s02`, `s06`).
  - `sfx_liquid_fill.wav`: suara aliran lembut sangat pelan saat bejana lambung terisi (`s03`).
  - `sfx_ruler_snap.wav`: klik presisi lembut pada 3 bilah penggaris mL (`s04`).
  - `sfx_chime_warm.wav`: denting hangat saat sinyal lapar memantul kembali (`s05`) & penutup (`s10`).
  - `sfx_wood_tick.wav`: ketukan kayu halus pada langkah `5–7 hari` (`s06`), 4 domain (`s07`), & baris tabel (`s08`).
  - `sfx_caution_pulse.wav`: dua denyut bass lembut (bukan sirine) saat masuk Alert Crimson (`s09`).

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini (apabila tanda `[...]` dan `**` dilepas) **100% identik kata-per-kata (597 kata, 10 paragraf)** dengan plain text di `videos/l-2-3/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:30] Hook Jam 12.00 Siang, Sinyal Lapar & Catatan Medis *(67 kata)*
[hangat, bercerita akrab] Bunda dan Ayah, jam **dua belas siang** sup ayam hangat sudah siap, tapi di **suapan kedua** si kecil menggeleng. [penasaran lembut] Ternyata sejak pagi ia sudah menghabiskan **tiga sampai empat botol susu** ditambah **biskuit** sambil bermain. [membuka wawasan] Lambung mungilnya belum sempat kosong, jadi **rasa laparnya belum muncul**. **Sinyal lapar** anak memang mudah tumpul oleh **ngemil sela** dan **susu berlebih**. [jeda 0.35s] [jernih] Ingat, materi ini **edukasi orang tua**, bukan pengganti dokter spesialis anak.

### [s02 · 0:30–1:01] Ngemil Sela (*Grazing*) & Rasa Kenyang Semu *(69 kata)*
[informatif, ringan] Pertama, **ngemil sela** atau **grazing**, yaitu camilan atau minuman berkalori **sedikit-sedikit di luar jadwal**. **Dua biskuit**, beberapa teguk jus, atau **setengah kotak susu** menjelang makan siang langsung memicu **rasa kenyang semu**. Perut terasa tanggung saat makan utama, lalu satu jam kemudian kembali merengek. [presenter menunjuk grafik, tenang] **Lihat beda gelombangnya di layar**: solusinya atur **tiga makan utama** dan **dua camilan** berjeda **dua sampai tiga jam**, dan di sela jadwal cukup **air putih saja**.

### [s03 · 1:01–1:27] Susu Berlebih (*Overfeeding*) & Risiko Kurang Zat Besi *(56 kata)*
[empatik, terstruktur] Kedua, **susu berlebih**, bentuk **grazing cair** yang paling sering tidak terasa. Hati memang lega saat **empat sampai lima botol** habis meski nasi cuma **dua suap**. [penekanan lembut] Padahal, perut **penuh cairan** mematikan selera makan padat, dan susu sapi berlebih **menyulitkan tubuh menyerap zat besi**. Akibatnya, batita rentan **kurang zat besi atau anemia** yang bikin nafsu makan makin turun.

### [s04 · 1:27–2:03] Batas Aman Susu per Usia: `< 12 Bulan` vs `≥ 12 Bulan` & Perbandingan Pedoman *(80 kata)*
[tegas namun ramah, presenter natural] Aturan usianya tegas, Bunda dan Ayah. Di **bawah dua belas bulan**, **tanpa susu sapi utuh** karena berisiko memicu **iritasi usus** serta **membebani ginjal**. Cukup **ASI atau formula bayi** sesuai dokter ditambah **MPASI sejak enam bulan**. [jeda 0.4s] [luwes, membimbing ke layar] Untuk **batita satu tahun ke atas**, susu cukup jadi **pelengkap**. Patokan **i-de-a-i dan pedoman internasional** berkisar di sekitar **lima ratus mililiter per hari**, dan **tanpa pemanis atau perisa**. **Detail perbandingan tiap pedomannya bisa Bunda dan Ayah lihat di layar**, lalu hitung langsung di **kalkulator bawah**.

### [s05 · 2:03–2:29] Sinyal Lapar Tidak Rusak Permanen *(56 kata)*
[hangat, memeluk tanpa menghakimi] Kalau jadwal sempat acak, susu telanjur banyak, atau Bunda dan Ayah pernah refleks mendesak **dua suap lagi**, **jangan berkecil hati dulu**. Tekanan memang sempat mengganggu **sinyal lapar anak**, tapi **tidak merusaknya secara permanen**. [penuh harapan] Studi klinis menunjukkan, suasana **makan responsif tanpa paksaan** sambil mengajak batita ikut menyiapkan makanan sederhana dapat membantu **memulihkan sinyal laparnya dalam hitungan minggu**.

### [s06 · 2:29–2:51] Tiga Langkah Jeda Makan Tenang Selama 5–7 Hari *(46 kata)*
[praktis, menyemangati] Kita cukup menjalankan **tiga langkah konsisten** selama **lima sampai tujuh hari**: rapikan jadwal **tiga makan utama dan dua camilan**, ganti semua minuman sela dengan **air putih saja**, lalu **turunkan susu berlebih secara bertahap** tiap beberapa hari agar si kecil nyaman beradaptasi. **Patokan takarannya ada di layar.**

### [s07 · 2:51–3:14] Empat Domain Gangguan Makan Anak (PFD `≥ 2 Minggu`) *(51 kata)*
[transisi tenang, terstruktur] Setelah jadwal dan susu rapi, bagaimana tahu anak sekadar pilih-pilih biasa atau perlu **bantuan ahli**? Jika kesulitan makan terjadi **setiap hari minimal dua minggu**, dokter menilainya lewat **empat domain gangguan makan anak atau PFD** yang saling terkait: **medis**, **nutrisi**, **keterampilan mengunyah dan menelan**, serta **psikososial** seperti jadwal acak atau trauma makan.

### [s08 · 3:14–3:42] Pilih-Pilih Wajar vs Perlu Evaluasi Ahli & Refleksi Awal *(69 kata)*
[jernih, presenter memandu perbandingan] Untuk gambaran awal, **lihat perbandingan dua kolom di layar**. Anak **pilih-pilih wajar** biasanya masih mau **beragam jenis makanan**, menerima lagi menu favorit setelah **dijeda sementara**, dan **tenang duduk bersama keluarga**. [nada waspada lembut] Sebaliknya, waspadai bila pilihan menyusut **sangat sempit**, menolak **satu kelompok gizi atau tekstur utuh**, **panik hebat** melihat makanan baru, atau selalu makan terpisah. [menenangkan] Ingat ya, panduan ini sekadar **refleksi awal** untuk membantu pengamatan di rumah, **bukan alat diagnosis medis**.

### [s09 · 3:42–4:11] Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson) *(65 kata)*
[serius, tenang, protektif] **Segera ke dokter spesialis anak** dalam **tiga kondisi berikut**. Pertama, **satu sampai dua minggu** sudah tertata, tapi anak tetap tak lapar atau selalu berhenti di **dua sampai tiga suap**. Kedua, kesulitan harian **minimal dua minggu**, makan selalu **berlarut**, atau pilihannya **di bawah dua puluh jenis disertai panik**. Ketiga, ada **sulit menelan**, **tersedak berulang**, **nyeri makan**, **muntah**, atau **berat badan mendatar maupun turun di buku KIA**.

### [s10 · 4:11–4:30] Pakai 2 Kalkulator & Refleksi di Halaman + Jembatan ke Lesson 2.4 *(38 kata)*
[hangat, ceria, menenangkan] Yuk, coba **kalkulator jarak makan**, **kalkulator batas susu**, dan **lembar refleksi awal** di halaman ini. Lalu lanjutkan ke **Lesson dua titik empat**, **Kondisi Kesehatan yang Sering Menyamar Jadi GTM**, sebagai **panduan skrining ringkas interaktif** yang tenang dan anti-panik.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Off-white `#F6F7F4` → `s05` Color-block Deep Teal `#0E7C64` → `s06` Color-block Warm Yellow `#FFF2C7` → `s07` Deep Navy `#0F1A30` → `s08` Off-white `#F6F7F4` → `s09` Alert Crimson Deep `#B82B2B` → `s10` Navy `#1A2744`. *(0 pengulangan permukaan berturut-turut, ≥ 2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` · Hook Jam 12.00 Siang, Sinyal Lapar & Catatan Medis
- **Timing & Act:** `0:00–0:30` (`30s`) · Act 1: Kenapa Belum Lapar?
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow (**Coral** `#FF5757` opacity `0.14` kiri-atas; **Teal** `#12977A` opacity `0.18` kanan-bawah) + garis rel waktu horizontal tipis `#5B6B8F` (`opacity 0.3`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `12:00` (`Fredoka 700 tabular-nums`, `280px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`52×52px`).
  - Atas (`y: 115`): pill `MODUL 2 · 2.3` + slab judul miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Sinyal Lapar, Batas Susu & Pilih-Pilih Makan`**.
  - Tengah (`y: 300–740`): `rewind-noon-compass.svg`, 2 micro-zone berurutan:
    - *Zone 1A (`0:00–0:15`):* Rewind timeline `12.00` (mangkuk sup ayam berbasis `illo-bowl.svg` tergeser + badge `2 suap · Stop`) ← `Ngemil biskuit (sambil main)` ← `Pagi (3–4 botol susu polos)`.
    - *Zone 1B (`0:15–0:24`):* Indikator biologis **`Sinyal lapar (Self-regulation)`** menyala di pusat, lalu 2 magnet pengganggu Coral/Yellow mendekat: **`#1 Ngemil sela (grazing)`** & **`#2 Susu berlebih`**.
  - Bawah (`y: 860`): strip disclaimer horizontal `#1A2744` (`rx: 18px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip `Stethoscope`: `"Edukasi orang tua, bukan pengganti pemeriksaan Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `rewind-noon-compass.svg`: seluruh botol susu, mangkuk sup, & biskuit 100% polos geometris tanpa merek; nol wajah/maskot.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"jam dua belas siang sup ayam hangat sudah siap, tapi di suapan kedua si kecil menggeleng"* → Mangkuk sup bergeser lembut menjauh dengan badge **`2 suap · Stop`**.
  - `0:07` Saat VO: *"sejak pagi ia sudah menghabiskan tiga sampai empat botol susu ditambah biskuit sambil bermain"* → Node rewind menyala Coral berurutan dengan 3–4 ikon botol polos + keping biskuit polos.
  - `0:16` Saat VO: *"Sinyal lapar anak memang mudah tumpul oleh ngemil sela dan susu berlebih"* → Garis waktu memusat menjadi indikator sinyal + 2 chip pengganggu mendekat hingga jarum oleng.
  - `0:24` Saat VO: *"materi ini edukasi orang tua, bukan pengganti dokter spesialis anak"* → Strip disclaimer bawah menyala tenang.
- **Detail Visual di Luar VO (Balanced Presentation):** Rel waktu mundur menampilkan stempel jam konkret (`07.30` · `09.15` · `10.45` · `12.00`) secara *scrubber reveal* untuk memperlihatkan visual lambung yang terus terisi tanpa jeda kosong, dan pada pusat tampil istilah baku **`Self-Regulation`** (*kemampuan bawaan mengenali lapar–kenyang*) beserta 2 label topik utama (`#1 Grazing` & `#2 Overfeeding Susu`).
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (ilustrasi keseharian & catatan medis Lesson 2.3).
- **Gerak Kamera & Transisi Morfik:** Drift mengikuti timeline lalu push-in ke indikator pusat (`scale 1.00→1.04`). **Transisi keluar (`0:29.2–0:30.0`):** jarum horizontal memanjang melintasi layar (*horizontal axis wipe*) membuka grafik gelombang di kanvas terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** Muted pluck + felt piano `90 BPM`; 3× `sfx_clock_rewind`; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` · Ngemil Sela (*Grazing*) & Rasa Kenyang Semu
- **Timing & Act:** `0:30–1:01` (`31s`) · Act 1: Kenapa Belum Lapar?
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: 3 pita zona horizontal lembut di area plot (`Zona lapar sehat` `#D5F1E8` 55%, `Zona kenyang semu` `#FFF2C7` 55%, `Zona kenyang puas` `#E8EBF2` 55%) + garis sumbu Navy bersih.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `GRAZING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`#1 Ngemil sela (grazing) → kenyang semu`**.
  - Hero grafik tengah (`1560×500px`, `y: 225–725`): `hunger-satiety-waves.svg` (sinkron 100% dengan Diagram MDX `02-03`), sumbu `07.00 Sarapan · 09.30 Camilan · 12.00 Makan Siang · 15.00 Camilan · 18.00 Makan Malam`:
    - **Kurva Coral putus-putus (`#FF5757`):** zig-zag pendek terjebak di tengah **Zona Kenyang Semu (*Early Satiety*)** + 3 chip pemicu kecil polos (`2 biskuit · Teguk jus · ½ kotak susu −45 mnt`).
    - **Kurva Teal solid (`#12977A`):** naik tinggi ke puncak Zona Lapar Sehat lalu turun puas pascamakan + 4 tetes air putih di sela jadwal `2–3 jam`.
  - Bawah (`y: 790`): pill Teal `#0E7C64` teks putih + chip Lucide `Droplets`: **`3× makan utama + 2× camilan (jeda 2–3 jam) · Sela jadwal: air putih saja`**.
- **Visual Hero:** `hunger-satiety-waves.svg` dianimasikan `stroke-dashoffset` hidup sehingga kontras kedua ritme langsung terasa.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:32` Saat VO: *"camilan atau minuman berkalori sedikit-sedikit di luar jadwal"* → Kurva zig-zag Coral mulai tergambar melintasi sumbu X.
  - `0:38` Saat VO: *"Dua biskuit, beberapa teguk jus, atau setengah kotak susu menjelang makan siang langsung memicu rasa kenyang semu"* → 3 chip polos memantul + zona kuning tengah berdenyut lembut dengan badge **`Kenyang semu`**.
  - `0:50` Saat VO: *"Lihat beda gelombangnya di layar: solusinya atur tiga makan utama dan dua camilan berjeda dua sampai tiga jam, dan di sela jadwal cukup air putih saja"* → Kurva sehat Teal tergambar penuh mencapai puncak lapar + 4 ikon tetes air menyala + pill bawah pop-in.
- **Detail Visual di Luar VO (Balanced Presentation):** Grafik menampilkan 5 titik waktu rinci (`07.00 Sarapan`, `09.30 Camilan`, `12.00 Makan Siang`, `15.00 Camilan`, `18.00 Makan Malam`), label mekanisme mikro pada puncak zig-zag Coral (**`−45 menit sebelum makan → gula darah naik sesaat · Early Satiety`**), serta legenda dua garis yang menyala progresif merujuk **`Goday et al., 2019 (Konsensus PFD)`**, **`IDAI (2015)`**, dan **`Ellyn Satter Institute (2026)`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510, Konsensus PFD); IDAI (2015); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan mengikuti kurva (`translateX +14px→-14px`). **Transisi keluar (`1:00.2–1:01.0`):** tetes cairan di kanan membesar vertikal (*vertical liquid curtain*) menyapu layar menjadi Color-block **Deep Slate `#45557A`** untuk `s03`.
- **Cue Musik & SFX:** `sfx_water_drop` saat tetes air putih menyala; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` · Susu Berlebih (*Overfeeding*) & Risiko Kurang Zat Besi
- **Timing & Act:** `1:01–1:27` (`26s`) · Act 2: Susu Berlebih & Batas Aman Usia
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Lingkaran volumetrik geometris halus (`opacity 0.07`) + aura Coral lembut di belakang bejana ukur kiri.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `SUSU BERLEBIH` (`Fredoka 700`, `195px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`#2 Susu berlebih (grazing cair) & zat besi`**.
  - **Sisi Kiri (`42%`):** `stomach-vessels-iron.svg`: bejana ukur kapasitas lambung batita `≥ 12 bln` (cairan susu dari `4–5 botol` naik memenuhi mayoritas ruang hingga mengimpit strip sempit makanan padat `"Nasi 2 suap"`).
  - **Sisi Kanan (`54%`):** 3 kartu domino vertikal putih bersih (`#FFFFFF`, `rx: 20px`, border keliling `1.5px` `#E8EBF2`, nol *left-border stripe*) terhubung panah turun:
    1. Chip Coral `01`: **`Lambung penuh cairan`**: *"Perut terasa penuh lebih dulu → selera makan padat padam"*.
    2. Chip Yellow `02`: **`Serapan zat besi terhambat`**: *"CDC (2026): susu sapi berlebih menyulitkan tubuh menyerap zat besi"*.
    3. Chip Crimson `03`: **`Risiko kurang zat besi (ADB)`**: *"IDAI (2016): kurang zat besi justru membuat nafsu makan makin turun"* + pill rujukan Navy **`Cek tandanya di Lesson 2.4 →`**.
- **Visual Hero:** Animasi level cairan susu pada `stomach-vessels-iron.svg` naik perlahan memenuhi bejana tepat saat VO menjelaskan *grazing* cair.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:05` Saat VO: *"empat sampai lima botol habis meski nasi cuma dua suap"* → Cairan naik memenuhi bejana + label `4–5 botol` & `Nasi 2 suap` menyala.
  - `1:11` Saat VO: *"perut penuh cairan mematikan selera makan padat"* → Kartu `01` menyala.
  - `1:16` Saat VO: *"susu sapi berlebih menyulitkan tubuh menyerap zat besi"* → Kartu `02` menyala dengan ikon penghambat serapan besi.
  - `1:21` Saat VO: *"rentan kurang zat besi atau anemia yang bikin nafsu makan makin turun"* → Kartu `03` menyala + badge **`→ Lesson 2.4`** berkilau kuning.
- **Detail Visual di Luar VO (Balanced Presentation):** Tiap kartu domino kanan menampilkan sumber resmi & mekanisme singkat secara progresif (*spotlight*): Kartu `01` memuat catatan **`CDC (2026)`** (*"terlalu banyak susu sapi → kehilangan lapar terhadap makanan padat kaya zat gizi"*), Kartu `02` menyorot ikon penghambatan absorpsi besi di usus (**`CDC, 2026`**), dan Kartu `03` memuat label resmi **`Anemia Defisiensi Besi (ADB) · IDAI (2016)`** dengan panah lingkar balik (*vicious cycle*) *"ADB → nafsu makan makin turun"* + tag **`Cek tandanya di Lesson 2.4`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC Cow's Milk & Milk Alternatives (2026); IDAI (Anemia Kekurangan Zat Besi, 2016)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.00→1.025`. **Transisi keluar (`1:26.2–1:27.0`):** garis takaran mililiter di sisi bejana memanjang mendatar (*sliding ruler wipe*) membuka kanvas terang **Off-white `#F6F7F4`** untuk `s04`.
- **Cue Musik & SFX:** `sfx_liquid_fill` lembut di `1:05`; 3× `sfx_wood_tick` pada kartu domino; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` · Batas Aman Susu per Usia: `< 12 Bulan` vs `≥ 12 Bulan` & Perbandingan Pedoman
- **Timing & Act:** `1:27–2:03` (`36s`) · Act 2: Peta Presisi Batas Susu Harian *(2 Micro-Beat Dinamis)*
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Garis skala penggaris vertikal halus `#E7E5DD` + halo lembut Teal Tint `#D5F1E8` di kiri-atas + aksen kecil `illo-abacus.svg` di sudut header.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `500–600 mL` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - **Micro-Beat 4A (`1:27–1:42`) · Gerbang Usia `< 12 Bulan` (`CDC 2026`):**
    - Split 2 kartu besar (`milk-age-gate-and-ruler.svg`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
      - Kiri (`#FDECEC` / border `#D93B3B`): Gelas susu sapi utuh polos dicoret tegas **`< 12 bulan: tanpa susu sapi utuh`** + 2 pill risiko: **`Iritasi / perdarahan halus usus`** & **`Beban ginjal bayi`**.
      - Kanan (`#D5F1E8` / border `#12977A`): **`ASI atau susu formula bayi`** *(sesuai anjuran dokter)* + **`MPASI sejak 6 bulan`**.
  - **Micro-Beat 4B (`1:42–2:03`) · Transisi Internal Bersih (*Vertical Wipe-Replace* ke `opacity: 0` pada Beat 4A) menuju Penggaris Batas `≥ 12 Bulan` & Klarifikasi WHO 2023:**
    - **Panel Atas (`54%`):** Penggaris horizontal `0 → 800 mL` + badge `"≥ 12 bulan: susu hanyalah pelengkap (bukan pengganti nasi & lauk)"` + 3 bilah tumbuh presisi (`tabular-nums`):
      - Bilah 1 (Teal `#12977A`): **`ESPGHAN (2014)`** **`< 500 mL/hari`** *(lebih konservatif · via NASEM 2020)*
      - Bilah 2 (Teal-700 `#0E7C64`, aksen bintang Star Yellow): **`IDAI (2015)`** **`500–600 mL/hari`** *(dibagi 2–3× di luar jam makan utama)*
      - Bilah 3 (Navy `#1A2744`): **`AAP / RWJF-HER (2019)`** **`~473–710 mL/hari`** *(16–24 fl oz · disesuaikan asupan padat · via NASEM 2020)*
    - **Panel Bawah (`32%`):** Kartu Klarifikasi **Navy `#1A2744`** (`rx: 22px`, teks kontras tinggi, nol *left-border stripe*) + chip Star Yellow: **`Klarifikasi WHO (2023)`** → **`Tidak menetapkan batas mL/hari baku`** · **`Nol susu berpemanis / berperisa`**.
- **Visual Hero:** `milk-age-gate-and-ruler.svg`: memisahkan keras aturan `< 12 bulan` dan `≥ 12 bulan` dalam 2 beat terpisah yang lapang, sementara penggaris interaktif memuat seluruh detail 4 pedoman internasional tanpa membebani VO.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:29` Saat VO: *"Di bawah dua belas bulan, tanpa susu sapi utuh karena berisiko memicu iritasi usus serta membebani ginjal"* → Garis silang Coral mencoret gelas susu sapi, 2 pill risiko menyala.
  - `1:36` Saat VO: *"Cukup ASI atau formula bayi sesuai dokter ditambah MPASI sejak enam bulan"* → Kartu kanan Teal menyala utuh.
  - `1:42` Saat VO: *"Untuk batita satu tahun ke atas, susu cukup jadi pelengkap"* → Beat 4A terlipat bersih (`opacity: 0`), penggaris Beat 4B terbentang di atas.
  - `1:47` Saat VO: *"Patokan i-de-a-i dan pedoman internasional berkisar di sekitar lima ratus mililiter per hari, dan tanpa pemanis atau perisa"* → Ketiga bilah penggaris tumbuh beruntun (`ESPGHAN <500`, `IDAI 500–600`, `AAP/RWJF-HER 473–710 mL`, `stagger 0.35s`) lalu kartu Navy **`WHO (2023)`** naik dengan highlight **`Nol susu berpemanis/berperisa`**.
  - `1:56` Saat VO: *"Detail perbandingan tiap pedomannya bisa Bunda dan Ayah lihat di layar, lalu hitung langsung di kalkulator bawah"* → *Spotlight scan* halus menyapu 3 bilah + chip mini `Kalkulator batas susu ↓` berdenyut.
- **Detail Visual di Luar VO (Balanced Presentation):** Inilah contoh utama *"Voice Guides, Visual Details"*: VO hanya menyebut patokan praktis (`sekitar 500 mL/hari · tanpa pemanis/perisa`) dengan luwes, sementara penggaris Beat 4B menampilkan **4 rujukan lengkap & presisi** secara *progressive reveal*: **`IDAI (2015): 500–600 mL/hari`** *(dibagi 2–3× di luar makan utama)*, **`ESPGHAN (2014): < 500 mL/hari`** *(Domellöf et al., via NASEM 2020)*, **`AAP / RWJF-HER (2019): 473–710 mL/hari`** *(16–24 fl oz/hari, Lott et al., via NASEM 2020)*, dan kotak Navy **`WHO (2023): Tanpa batas mL baku · Tegas melarang susu berpemanis / berperisa`**. Beat 4A juga menambahkan detail mekanisme **`Iritasi / Perdarahan Halus Usus (CDC, 2026)`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC (2026); IDAI (2015); NASEM Appendix B (2020: ESPGHAN 2014, RWJF-HER/AAP 2019); WHO (2023)` (`Poppins 22px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal halus mengikuti Beat 4A → Penggaris → Kartu WHO. **Transisi keluar (`2:02.2–2:03.0`):** bilah Teal **`IDAI 500–600 mL`** meluas penuh (*teal surface bloom*) membuka panggung hangat **Deep Teal `#0E7C64`** untuk `s05`.
- **Cue Musik & SFX:** 3× `sfx_ruler_snap` sinkron 3 bilah pedoman; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` · Sinyal Lapar Tidak Rusak Permanen
- **Timing & Act:** `2:03–2:29` (`26s`) · Act 3: Pemulihan Sinyal & Pola Perilaku Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Lengkung aura cahaya `#12977A` (`opacity 0.4`) + pola titik lembut putih (`opacity 0.12`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `BISA PULIH` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.07`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744` + `illo-heart.svg` mini: **`Sinyal lapar bisa dilatih ulang`**.
  - Tengah (`1520×520px`, `y: 255–775`): `compass-rebound-wave.svg`:
    - *Fase Awal (`2:03–2:13`):* Blok Coral miring bertuliskan `"2 suap lagi biar bersih"` yang menekan gelombang perlahan terangkat dan menghilang + chip lembut **`Tanpa menyalahkan diri sendiri`**.
    - *Fase Rebound (`2:13–2:28`):* Gelombang sinyal memantul cerah Star Yellow & putih utuh disertai 2 kartu putih bersih (`rx: 22px`, nol *left-border stripe*):
      - Kiri: **`Makan responsif tanpa paksaan`** *(hangat, teratur, hargai sinyal kenyang)*.
      - Kanan: **`Libatkan batita di dapur`** *(cuci buah, aduk telur → sinyal lapar pulih dalam hitungan minggu)*.
- **Visual Hero:** `compass-rebound-wave.svg`: visual yang menenangkan bahwa tekanan masa lalu tidak merusak sinyal lapar anak secara permanen.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:05` Saat VO: *"pernah refleks mendesak dua suap lagi, jangan berkecil hati dulu"* → Blok tekanan terangkat pelan, chip **`Tanpa menyalahkan diri sendiri`** muncul hangat.
  - `2:12` Saat VO: *"tidak merusaknya secara permanen"* → Gelombang memantul utuh dan bercahaya.
  - `2:17` Saat VO: *"suasana makan responsif tanpa paksaan sambil mengajak batita ikut menyiapkan makanan sederhana dapat membantu memulihkan sinyal laparnya dalam hitungan minggu"* → Dua kartu putih pop-in berurutan + badge **`Dalam hitungan minggu`** berkilau.
- **Detail Visual di Luar VO (Balanced Presentation):** Di kaki gelombang pemulihan muncul pita bukti ilmiah ringkas (*progressive reveal*): **`Pérez-Escamilla et al. (2021)`** (*over-control sempat mengganggu sinyal tubuh, tapi dapat dipulihkan*) + **`RCT Recipe 4 Success (Nix et al., Pediatrics 2021; n = 73 batita 18–36 bln · 10 mgg)`** dengan 2 metrik mikro berjarak lega: **`Regulasi diri perilaku meningkat besar (d = 0,95)`** & **`Responsive feeding orang tua (d = 0,87)`**, ditambah contoh konkret dapur (`Cuci buah · Aduk telur`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla et al. (2021, PMC8178105); Uji Klinis Recipe 4 Success (Nix et al., Pediatrics 2021, PMC7780956)` (`Poppins 22px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Push-in lembut ke gelombang yang pulih (`scale 1.00→1.03`). **Transisi keluar (`2:28.2–2:29.0`):** puncak cahaya Star Yellow mengembang penuh (*warm sun wipe*) membuka kanvas cerah **Warm Yellow `#FFF2C7`** untuk `s06`.
- **Cue Musik & SFX:** *Warm strings pad* masuk penuh rasa lega; `sfx_chime_warm` saat gelombang memantul di `2:13`; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` · Tiga Langkah Jeda Makan Tenang Selama 5–7 Hari
- **Timing & Act:** `2:29–2:51` (`22s`) · Act 3: Aksi Praktis di Rumah
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow** `#FFF2C7`.
  - Lapis 2: Dot-grid halus Star Yellow `#FCBF10` (`opacity 0.25`) + garis lintasan horizontal Teal `#12977A` menghubungkan 3 kartu langkah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `5–7 HARI` (`Fredoka 700 tabular-nums`, `250px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#0E7C64` teks putih + `illo-sprout.svg` mini: **`3 langkah konsisten · 5–7 hari di rumah`**.
  - `three-steps-7day-track.svg`: 3 kartu vertikal putih bersih sejajar (`490×465px`, gap `36px`, `rx: 24px`, border keliling `2px` `#1A2744`, nol *left-border stripe*):
    1. Chip Teal **`01`** (`Clock` + `illo-bowl.svg`): **`Rapikan jadwal`**: *3× makan utama + 2× camilan berjeda tenang 2–3 jam*.
    2. Chip Blue/Teal **`02`** (`Droplets`): **`Air putih saja di sela`**: *Ganti seluruh minuman berkalori di antara jam makan*.
    3. Chip Yellow **`03`** (`Ruler`): **`Turunkan susu bertahap`**: *Kurangi `50–100 mL` tiap beberapa hari agar nyaman beradaptasi*.
  - Bawah (`y: 845`): rel progres 7 titik bulat `Hari 1 → Hari 7` yang menyala halus dari kiri ke kanan.
- **Visual Hero:** `three-steps-7day-track.svg` dengan garis penghubung & 7 titik kalender yang menyala progresif.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:29` Saat VO: *"tiga langkah konsisten selama lima sampai tujuh hari"* → Header pill + rel 7 titik muncul.
  - `2:32` Saat VO: *"rapikan jadwal tiga makan utama dan dua camilan"* → Kartu `01` memantul masuk.
  - `2:36` Saat VO: *"ganti semua minuman sela dengan air putih saja"* → Kartu `02` memantul masuk + animasi tetes air.
  - `2:40` Saat VO: *"turunkan susu berlebih secara bertahap tiap beberapa hari... Patokan takarannya ada di layar"* → Kartu `03` memantul masuk + counter **`−50 s.d. −100 mL / beberapa hari`** & titik Hari 1–7 menyala penuh.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO mengarahkan *"Patokan takarannya ada di layar"*, Kartu `03` menyalakan angka langkah penurunan presisi **`−50 sampai −100 mL setiap beberapa hari`** *(mis. dari 900 → 800 → 700 → 550 mL)*, Kartu `01` menyertakan sub-tag **`Jeda 2–3 jam · Prosedur lengkap → Modul 4`** (tanpa bocoran 30 menit), dan Kartu `02` mencoret ikon jus/susu kotak di sela jadwal.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi klinis praktis: IDAI (2015), Ellyn Satter Institute (2026), CDC (2026), & Nix et al. (2021)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri ke kanan mengikuti 3 kartu (`translateX +12px→-12px`). **Transisi keluar (`2:50.2–2:51.0`):** titik `Hari 7` membesar menjadi cincin gelap (*radial iris expand*) membuka panggung **Deep Navy `#0F1A30`** untuk `s07`.
- **Cue Musik & SFX:** Shaker lembut + marimba ceria; `sfx_water_drop` di kartu `02`; 3× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` · Empat Domain Gangguan Makan Anak (PFD `≥ 2 Minggu`)
- **Timing & Act:** `2:51–3:14` (`23s`) · Act 3: Memahami Kesulitan Makan Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Lingkaran konsentris halus `#5B6B8F` (`opacity 0.2`) + dual glow lembut Teal & Crimson di belakang cincin domain.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 DOMAIN` (`Fredoka 700 tabular-nums`, `225px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`4 domain gangguan makan anak (PFD · ≥ 2 minggu)`**.
  - Tengah (`1560×560px`, `y: 235–795`): `pfd-four-domains-ring.svg`: inti pusat bulat Navy/Yellow **`Harian ≥ 2 minggu · PFD`** terhubung garis energi ke 4 kartu domain membulat (`rx: 22px`, nol *left-border stripe*, sinkron warna & isi Diagram 4 Faktor MDX `02-03`):
    1. Kiri-atas (`#FDECEC`, border `#D93B3B`): **`1. Medis`**: *Alergi, refluks, sembelit, nyeri menelan, infeksi, napas*.
    2. Kanan-atas (`#FFF2C7`, border `#C99300`): **`2. Nutrisi`**: *Kurang zat besi/mikronutrien, kalori kurang, BB seret*.
    3. Kiri-bawah (`#D5F1E8`, border `#12977A`): **`3. Keterampilan`**: *Sulit mengunyah/menelan, belum naik tekstur, makan sangat berlarut-larut*.
    4. Kanan-bawah (`#E8EBF2`, border `#5B6B8F`): **`4. Psikososial`**: *Jadwal acak, grazing, konflik meja makan, trauma makan*.
- **Visual Hero:** `pfd-four-domains-ring.svg`: memperlihatkan keempat sisi saling terhubung sehingga orang tua memahami bahwa gangguan makan bukan soal "anak bandel" semata.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:55` Saat VO: *"kesulitan makan terjadi setiap hari minimal dua minggu"* → Inti pusat **`≥ 2 minggu harian · PFD`** menyala kuning.
  - `3:02`–`3:12` Saat VO menyebut `medis`, `nutrisi`, `keterampilan mengunyah dan menelan`, serta `psikososial seperti jadwal acak atau trauma makan` → Keempat kartu domain menyala berurutan searah jarum jam (`stagger 0.35s`) + garis penghubung cincin bersinar penuh.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat tiap domain disorot searah jarum jam (*spotlight*), kartu menampilkan daftar contoh konkret penuh dari Diagram MDX `02-03` yang tidak perlu dieja satu per satu di VO (mis. *Medis: alergi, refluks, sembelit, nyeri menelan, infeksi, napas*; *Nutrisi: kurang zat besi/mikronutrien, kalori kurang, BB seret*; *Keterampilan: belum naik tekstur, makan berlarut*), dilengkapi label resmi **`Konsensus Pediatric Feeding Disorder (PFD) · Goday et al., JPGN 2019`** dan catatan mikro *"Satu sisi yang terganggu dapat menarik sisi lain bila dibiarkan lama"*.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Konsensus Pediatric Feeding Disorder (PFD), Goday et al., JPGN 2019 (PMC6314510)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle pull-back menampilkan cincin utuh (`scale 1.04→1.00`). **Transisi keluar (`3:13.2–3:14.0`):** garis vertikal tengah cincin membelah layar ke kiri dan kanan (*center split reveal*) membuka perbandingan 2 kolom di kanvas terang **Off-white `#F6F7F4`** untuk `s08`.
- **Cue Musik & SFX:** Piano bersih + marimba terstruktur; 4× `sfx_wood_tick`; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` · Pilih-Pilih Wajar vs Perlu Evaluasi Ahli & Refleksi Awal
- **Timing & Act:** `3:14–3:42` (`28s`) · Act 3: Memetakan Perilaku di Rumah dengan Kepala Dingin
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo vertikal lembut Teal Tint `#D5F1E8` (`opacity 0.45`) di sisi kiri & Coral Tint `#FFE4E0` (`opacity 0.45`) di sisi kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `≥30 vs <20` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Navy `#1A2744` teks putih: **`Pilih-pilih wajar vs perlu evaluasi ahli`**.
  - Tengah (`1620×535px`, `y: 225–760`): `picky-vs-problem-matrix.svg`: 2 kartu kolom sejajar (`785×530px`, gap `50px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kolom Kiri (Fill `#FFFFFF`, border `#12977A`) · Header pill Teal `Pilih-pilih wajar (picky eater)`:**
      - Baris 1: **`≥ 30 jenis`** makanan berbeda masih mau dimakan
      - Baris 2: **`Jeda ~2 minggu`** bosan → biasanya mau terima lagi
      - Baris 3: **`Tetap tenang`** saat makanan baru ada di piring
      - Baris 4: **`≥ 1 per kelompok`** gizi/tekstur + makan di **meja keluarga**
    - **Kolom Kanan (Fill `#FFFFFF`, border `#FF5757`) · Header pill Coral `Perlu evaluasi ahli (problem feeder)`:**
      - Baris 1: **`< 20 jenis`**, rentang sangat sempit & terus menyusut
      - Baris 2: **`Sekali ditolak`**, jarang mau diterima kembali
      - Baris 3: **`Panik / tangis hebat / mual`** hanya melihat makanan baru
      - Baris 4: **`Tolak 1 kategori penuh`** + hampir selalu **makan terpisah**
  - Bawah (`y: 805`): strip edukatif Navy `#1A2744` (`rx: 18px`, teks putih + `illo-journal.svg` mini) + 3 chip zona (`Pilih-pilih wajar` · `Zona waspada` · `Prioritas evaluasi Sp.A`): **`Refleksi awal untuk pengamatan di rumah, bukan alat diagnosis medis Sp.A`**.
- **Visual Hero:** `picky-vs-problem-matrix.svg`: kontras rapi antara pola *picky eater* wajar dan indikator *problem feeder* yang langsung mudah dipindai.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:15`–`3:23` Saat VO: *"lihat perbandingan dua kolom di layar. Anak pilih-pilih wajar biasanya masih mau beragam jenis makanan, menerima lagi menu favorit setelah dijeda sementara, dan tenang duduk bersama keluarga"* → Kolom Kiri menyala baris demi baris dengan aksen Teal (`≥ 30 jenis`, `Jeda ~2 minggu`, `Tetap tenang`, `Meja keluarga`).
  - `3:24`–`3:35` Saat VO: *"waspadai bila pilihan menyusut sangat sempit, menolak satu kelompok gizi atau tekstur utuh, panik hebat melihat makanan baru, atau selalu makan terpisah"* → Kolom Kanan menyala baris demi baris dengan aksen Coral (`< 20 jenis`, `Sekali ditolak`, `Panik / mual`, `Tolak 1 kategori penuh`).
  - `3:36` Saat VO: *"panduan ini sekadar refleksi awal untuk membantu pengamatan di rumah, bukan alat diagnosis medis"* → Strip refleksi bawah + 3 chip zona menyala mantap.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menguraikan perbedaan pola secara natural tanpa membaca angka per sel, matriks 2 kolom menampilkan angka patokan presisi (**`≥ 30 jenis` vs `< 20 jenis`**, **`jeda ~2 minggu` vs `jarang diterima kembali`**, **`≥ 1 per kelompok gizi/tekstur` vs `tolak seluruh kategori mis. semua lauk hewani/tekstur lunak`**) beserta 3 pita zona refleksi dari `<SelfAssessment />` MDX (`Pilih-pilih wajar` · `Zona waspada` · `Prioritas evaluasi Sp.A`) dan rujukan **`SOS Approach to Feeding (2026) & Konsensus PFD (Goday et al., 2019)`** dengan penegasan *"Non-diagnostik · Diagnosis pasti oleh Sp.A"*.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Adaptasi edukatif SOS Approach to Feeding (2026) & Konsensus PFD (Goday et al., 2019) · Non-diagnostik` (`Poppins 22px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus dari kiri ke kanan mengikuti pembacaan kedua kolom. **Transisi keluar (`3:41.2–3:42.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik mulus (*bottom-up curtain sweep*) untuk `s09`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada baris kiri & kanan; `sfx_caution_pulse` lembut masuk `s09`.

---

### Scene `s09` · Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson)
- **Timing & Act:** `3:42–4:11` (`29s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Pola garis geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK Sp.A` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`Kapan harus ke Dokter Spesialis Anak (Sp.A)?`**.
  - `clinical-alert-pillars.svg`: 3 kartu kolom vertikal lega (`510×495px`, gap `36px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    - **Kartu 1 (`Clock`):** **`1–2 minggu tertata tetap tak lapar`**: *"Jadwal & susu sudah rapi, tetapi anak tetap tidak lapar atau selalu berhenti di **2–3 suap**"*.
    - **Kartu 2 (`AlertTriangle`):** **`Harian ≥ 2 minggu · Berlarut · < 20 jenis`**: *"Kesulitan makan konsisten tiap hari **≥ 2 minggu**, sesi makan selalu berlarut-larut, atau pilihan **< 20 jenis** disertai tangis/panik"*.
    - **Kartu 3 (`Stethoscope`):** **`Tanda bahaya (Red Flags) & Buku KIA`**: *"Sulit menelan, tersedak berulang, nyeri saat makan, muntah, atau **berat badan mendatar / turun di Buku KIA**"*.
- **Visual Hero:** `clinical-alert-pillars.svg`: 3 pilar alarm klinis bersih dan tegas yang mudah dipindai tanpa memicu panik.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:44` Saat VO: *"Pertama, satu sampai dua minggu sudah tertata, tapi anak tetap tak lapar atau selalu berhenti di dua sampai tiga suap"* → Kartu 1 pop-in, **`1–2 minggu`** & **`2–3 suap`** bold.
  - `3:52` Saat VO: *"Kedua, kesulitan harian minimal dua minggu, makan selalu berlarut, atau pilihannya di bawah dua puluh jenis disertai panik"* → Kartu 2 pop-in, **`≥ 2 minggu`**, **`Berlarut`**, & **`< 20 jenis`** menyala.
  - `4:00` Saat VO: *"Ketiga, ada sulit menelan, tersedak berulang, nyeri makan, muntah, atau berat badan mendatar maupun turun di buku KIA"* → Kartu 3 pop-in + tag **`Buku KIA`** berkilau lembut.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu `1` memperjelas prasyarat *"bebas grazing & susu sesuai batas"*, Kartu `2` menambahkan sumber **`Konsensus PFD (Goday et al., 2019)`**, dan Kartu `3` menyertakan terminologi klinis pelengkap untuk catatan konsultasi ke dokter (**`Disfagia`** di samping *sulit menelan*, **`Muntah Antisipatif`** di samping *muntah*, serta sumber **`Kerzner et al., 2015 · IDAI, 2015`**), tetap tanpa membocorkan aturan 30 menit.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis: Goday et al. (2019); Kerzner et al. (2015); IDAI (2015); konsultasi Sp.A` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap (`scale 1.00→1.015`). **Transisi keluar (`4:10.2–4:11.0`):** tiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** Perkusi off; *calm low pad* `-19 dB`; 3 ketukan lembut; chord resolusi saat 3D flip ke `s10`.

---

### Scene `s10` · Pakai 2 Kalkulator & Refleksi di Halaman + Jembatan ke Lesson 2.4
- **Timing & Act:** `4:11–4:30` (`19s`) · Act 4: Aksi Interaktif & Langkah Berikutnya
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`) & **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.4` (`Fredoka 700 tabular-nums`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Atas (`y: 175`): ikon indikator sinyal menyala Star Yellow + headline `Fredoka 700`, `58px`, `#FFFFFF`: **`Jadwal tenang + susu pas = sinyal lapar kembali`**.
  - Tengah (`y: 375–810`): 2 kartu besar sejajar (`rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kiri (`#0E7C64` fill, border `#12977A`) · `Coba di halaman ini`:** 3 chip interaktif putih bersih + `illo-abacus.svg` & `illo-journal.svg` mini:
      1. `Kalkulator Jarak Makan`
      2. `Kalkulator Batas Susu`
      3. `Lembar Refleksi Awal (+ Kuis 2.3)`
    - **Kanan (`#0F1A30` fill, border `#FCBF10`) · Badge Star Yellow `Lanjut · Panduan skrining interaktif`:**
      - Judul: **`Lesson 2.4 →`**
      - Subjudul: **`Kondisi Kesehatan yang Sering Menyamar Jadi GTM`**
      - Deskripsi: *Skrining ringkas 6 kondisi kesehatan (kurang zat besi/ADB, alergi susu, sembelit, refluks, ISK/fimosis, laringomalasia), tenang & anti-panik*.
- **Visual Hero:** Indikator sinyal lapar berhenti mantap di zona Teal penuh cahaya di atas dua kartu langkah konkret.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:12` Saat VO: *"coba kalkulator jarak makan, kalkulator batas susu, dan lembar refleksi awal di halaman ini"* → Kartu kiri pop-in + 3 chip interaktif menyala berurutan (`stagger 0.25s`).
  - `4:19` Saat VO: *"lanjutkan ke Lesson dua titik empat, Kondisi Kesehatan yang Sering Menyamar Jadi GTM, sebagai panduan skrining ringkas interaktif yang tenang dan anti-panik"* → Kartu kanan **`Lesson 2.4`** menyala Star Yellow + tag **`Panduan skrining ringkas interaktif`** berkilau.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu Kiri menambahkan detail spesifikasi cepat di tiap chip (`Jeda 2–3 jam · Air putih`, `Usia ≥ 12 bln · IDAI/ESPGHAN/AAP`, `6 poin non-diagnostik + Kuis 2.3`), sedangkan Kartu Kanan menampilkan secara progresif 6 chip mini kondisi kesehatan Lesson 2.4 (`1. ADB`, `2. Alergi susu`, `3. Sembelit`, `4. Refluks`, `5. ISK/fimosis`, `6. Laringomalasia`) dengan label *"Bukan video terpisah, panduan skrining interaktif tenang"*.
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup interaktif & jembatan ke Lesson 2.4).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `1.8s` hingga audio selesai di `4:30`.
- **Cue Musik & SFX:** *Warm F-Major chord resolve* + `sfx_chime_warm` di `4:27`; musik tail berakhir halus di `4:30`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-3`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-03`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| *Grazing* = camilan / minuman berkalori sedikit-sedikit di luar jadwal → **kenyang semu (*early satiety*)**; solusi `3×` makan utama + `2×` camilan berjeda `2–3 jam`, sela jadwal **air putih saja** | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`); `idai-2015-gtm` & `satter-sdor` (`edukasi_klinis`) | Berlaku untuk camilan padat maupun minuman berkalori (jus, susu) |
| Susu berlebih (*overfeeding* susu) membuat lambung penuh cairan, **menghambat serapan zat besi**, & meningkatkan risiko **kurang zat besi / ADB** yang makin menurunkan nafsu makan | Ya (100% cocok) | `cdc-2026-cows-milk` & `idai-2016-adb` (`edukasi_klinis`) | Tautkan pengecekan tanda ADB secara tenang ke **Lesson 2.4** |
| **Usia `< 12 bulan`:** **tanpa susu sapi utuh** (risiko iritasi/perdarahan halus usus & beban ginjal); penuhi dari **ASI atau susu formula bayi** sesuai dokter + **MPASI sejak 6 bulan** | Ya (100% cocok) | `cdc-2026-cows-milk` (`edukasi_klinis`) | Wajib dipisahkan tegas di VO & Beat 4A dari batas `≥ 12 bulan` |
| **Usia `≥ 12 bulan`:** susu hanya pelengkap; **IDAI (2015): `500–600 mL/hari`** (2–3× di luar makan utama), **ESPGHAN (2014): `< 500 mL/hari`**, **AAP / RWJF-HER (2019): `~473–710 mL/hari`** | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`); `nasem-2020-feeding` (`NBK561318`, `pedoman`) | VO menyampaikan patokan praktis luwes (`sekitar 500 mL/hari · tanpa pemanis/perisa`), sementara penggaris visual Beat 4B menampilkan lengkap ketiga lembaga + konsisten 100% dengan `<Calculator mode="milk-limit" />` |
| **Klarifikasi WHO (2023):** **tidak menetapkan angka mL/hari yang baku**, tetapi tegas **melarang susu berpemanis atau berperisa** | Ya (100% cocok) | `who-2023-cf` (`NBK596427`, `pedoman`) | Wajib tegas nol pemanis/perisa di VO & kartu Klarifikasi Navy `s04` (tanpa pernah mengklaim batas `200–500 mL` WHO) |
| Tekanan/kontrol berlebih sempat mengganggu sinyal lapar anak, tetapi **tidak merusak permanen**. Beralih ke *responsive feeding* hangat tanpa paksaan & mengajak batita membantu menyiapkan makanan sederhana terbukti memperbaiki regulasi diri & makan sehat dalam **hitungan minggu** | Ya (100% cocok) | `perez-escamilla-2021-rf-guidelines` (`PMC8178105`, `edukasi_klinis`); `nix-2021-recipe-4-success` (`PMC7780956`, `rct`) | VO tetap hangat & praktis; rincian `RCT Recipe 4 Success` (`n = 73`, `d = 0,95`) tampil progresif di visual `s05` & akordeon MDX |
| 3 langkah konsisten **`5–7 hari`**: jadwal `3×` makan + `2×` camilan, sela air putih saja, turunkan susu berlebih bertahap **`50–100 mL`** tiap beberapa hari | Ya (100% cocok) | Adaptasi praktis MDX (`idai-2015-gtm`, `satter-sdor`, `cdc-2026-cows-milk`, `nix-2021-recipe-4-success`) | Bertahap agar anak nyaman beradaptasi; angka penurunan `−50–100 mL` tampil tajam di Kartu `03` (`s06`) |
| **Konsensus PFD (`≥ 2 minggu` harian):** 4 domain saling berkaitan: **Medis**, **Nutrisi**, **Keterampilan** (mengunyah/menelan), & **Psikososial** | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | VO fokus pada 4 domain praktis tanpa memaparkan riwayat akademis Chatoor/Kerzner; contoh konkret per domain tampil di cincin visual `s07` |
| **Pilih-Pilih Wajar (*Picky Eater*) vs Perlu Evaluasi Ahli (*Problem Feeder*):** `≥ 30` vs `< 20` jenis, jeda `~2 minggu` mau lagi vs makin menyusut, tenang vs panik/mual, `≥ 1` per kelompok vs tolak 1 kategori penuh, meja keluarga vs makan terpisah (refleksi awal non-diagnostik) | Ya (100% cocok) | `sos-picky-vs-problem-feeder` (`edukasi_klinis`); `goday-2019-pfd-consensus` (`pedoman`) | VO memandu pola secara natural & wajib sebut eksplisit bahwa ini sekadar refleksi awal, bukan alat diagnosis medis; angka lengkap `≥ 30 vs < 20` & 3 pita zona tampil rapi di visual `s08` |
| **Kapan ke Sp.A:** `1–2 minggu` tertata tetap tak lapar / berhenti `2–3 suap`; harian `≥ 2 minggu`; sesi makan selalu berlarut-larut; `< 20 jenis` + panik; atau tanda bahaya (sulit menelan, tersedak berulang, nyeri makan, muntah, BB mendatar/turun di Buku KIA) | Ya (100% cocok) | `goday-2019-pfd-consensus` (`pedoman`); `kerzner-2015-feeding-difficulties` (`edukasi_klinis`); `idai-2015-gtm` (`edukasi_klinis`) | Sinkron 100% dengan `<Callout type="doctor">` tanpa premature spoiler `"30 menit"` |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-3`)
1. **Dilarang** mengklaim *"WHO 2023 menetapkan batas susu 200–500 mL/hari"*. Wajib tegas di kartu Navy `s04` bahwa **WHO (2023) tidak menetapkan angka mL/hari baku** dan melarang susu berpemanis/berperisa.
2. **Dilarang** menyamaratakan aturan usia `< 12 bulan` dan `≥ 12 bulan`. Di bawah 12 bulan, susu sapi utuh dilarang sebagai minuman utama (**CDC 2026**).
3. **Dilarang** membingkai tabel perbandingan *Picky Eater* vs *Problem Feeder* atau `<SelfAssessment />` sebagai **alat diagnosis medis / diagnosis PFD atau ARFID mandiri**. Wajib tegaskan sifatnya refleksi awal non-diagnostik dan diagnosis pasti hanya oleh Dokter Spesialis Anak (Sp.A).
4. **Dilarang** membuat VO terlalu akademis/kaku (jangan mendiktekan deretan 4 angka mililiter antar-lembaga secara kaku, sejarah klasifikasi Chatoor/Kerzner, atau statistik Cohen's `d` di audio VO; biarkan VO hangat dan natural sementara detail angka tampil seimbang & progresif di layar).
5. **Dilarang** merujuk struktur lama Modul 2 (misalnya menyebut 7 lesson atau menyebut Lesson 2.4 tentang oromotor/video terpisah). Lesson 2.4 adalah **Kondisi Kesehatan yang Sering Menyamar Jadi GTM** sebagai **panduan skrining ringkas interaktif**.
6. **Dilarang** membocorkan prematur aturan `"batas 30 menit"` (milik Modul 4), menyalahkan Bunda dan Ayah, atau menampilkan **merek komersial apa pun** (susu, formula, biskuit, jus), **maskot**, **wajah/karakter manusia**, **emoji**, atau ***left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-3.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` tipis di kiri-bawah, dan angka hantu `500–600` (`opacity 0.07`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas miring `-2deg`: `MODUL 2 · 2.3` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `88px`, 3 baris sentence-case, terbaca jelas pada skala kecil `320×180`):
    - Baris 1: **`Sinyal lapar`** (`#FFFFFF`)
    - Baris 2: **`& batas susu`** (`#FCBF10`)
    - Baris 3: **`Stop grazing`** (`#D5F1E8`)
  - Sub-pill bawah (`#D5F1E8` fill, `#0E7C64` teks, `Poppins 600 26px`): `IDAI 500–600 mL · Pilih-pilih wajar vs ahli`.
- **Zona Kanan (`x: 1030–1810`):** Komposisi flat-vector kontras tinggi: grafik mini gelombang lapar Teal vs zig-zag Coral + bejana ukur susu polos + chip `≥ 30 vs < 20 jenis`.
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol merek komersial, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx`
*(Saran penempatan setelah video dirender; jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Ngemil Sela (*Grazing*) & Kenyang Semu` | `<Timestamp t="0:30" label="Lihat animasi gelombang lapar vs pola grazing di video" />` | `s02`: Kurva jadwal teratur air putih saja vs zig-zag kenyang semu |
| `## 2. Susu Berlebih (*Overfeeding* Susu) & Batas Aman per Usia` | `<Timestamp t="1:01" label="Susu berlebih, serapan zat besi, & batas mL per usia" />` | `s03`–`s04`: Bejana lambung, risiko kurang zat besi, gerbang `< 12 bln`, penggaris `≥ 12 bln` (`IDAI/ESPGHAN/AAP`), & klarifikasi WHO 2023 |
| `## 3. Sinyal Lapar Bisa Dilatih Ulang` | `<Timestamp t="2:03" label="Kenapa sinyal lapar bisa pulih & 3 langkah 5–7 hari" />` | `s05`–`s06`: Gelombang pulih *responsive feeding* & 3 langkah jeda makan tenang |
| `## 4. Membedakan Pilih-Pilih Wajar vs Pola yang Perlu Bantuan Ahli` | `<Timestamp t="2:51" label="4 domain PFD (≥ 2 minggu) & beda pilih-pilih wajar vs ahli" />` | `s07`–`s08`: Cincin 4 domain PFD & matriks perbandingan 2 kolom |
| Tepat di atas `<SelfAssessment id="self-assess-2-3" ... />` | `<Timestamp t="3:14" label="Panduan cepat membaca ciri ≥ 30 vs < 20 jenis (non-diagnostik)" />` | `s08`: Cara memakai refleksi awal dengan kepala dingin |
| Tepat di atas `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:42" label="3 kelompok tanda wajib evaluasi ke Sp.A" />` | `s09`: Layar Alert Crimson keselamatan klinis |
| `## Lanjut ke Lesson 2.4: Bagaimana Jika Jadwal & Susu Sudah Rapi tetapi Tetap GTM?` | `<Timestamp t="4:11" label="Akses 2 kalkulator, refleksi, & pratinjau Lesson 2.4" />` | `s10`: Penutup interaktif & jembatan ke panduan skrining ringkas Lesson 2.4 |
