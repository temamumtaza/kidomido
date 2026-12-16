# Production Brief — Lesson 2.2: Pemicu Non-Medis 2 — Suasana Meja Makan, Emosi & Konsistensi Pengasuh

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.2** Kursus Anti-GTM KidoMido (struktur Modul 2: **5 Non-Medis `2.1`–`2.5` → 2 Medis `2.6`–`2.7`**). Seluruh klaim, data penelitian, dan skrip komunikasi keluarga telah disinkronkan 100% dengan `content/modul-02/02-02-pemicu-non-medis-lingkungan-pengasuh.mdx` dan `research/modul-02-evidence.md`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.2` · `videos/l-2-2/` (HTML: `/videos/l-2-2/index.html`, MP4: `/videos/l-2-2.mp4`, Poster: `/videos/l-2-2.jpg`, Captions: `/videos/l-2-2.vtt`) |
| **Judul & Subjudul** | **Pemicu Non-Medis 2: Suasana Meja Makan, Emosi & Konsistensi Pengasuh** — *Mengurai kelelahan, suasana makan penuh tekanan, beda aturan antar-pengasuh, & Matriks 11 Pemicu* |
| **Sumber MDX & Evidence** | `content/modul-02/02-02-pemicu-non-medis-lingkungan-pengasuh.mdx` · `research/modul-02-evidence.md` · 9 sumber terverifikasi (`idai-2015-gtm`, `who-2023-cf`, `galloway-2006-pressure`, `wang-2022-bidirectional-feeding-srma`, `satter-sdor`, `goday-2019-pfd-consensus`, `kerzner-2015-feeding-difficulties`, `dewi-2025-screentime-gtm`, `rsa-ugm-2025-gtm`) |
| **Target Durasi & Frame** | **4:26** (`266 detik`, `7.980 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **580 kata** (plain text eksak di `videos/l-2-2/vo-script.txt`), ritme hangat **~130,8 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Arc Emosi** | Empati akrab ("menu sudah gurih, kenapa kursi makan terasa seperti arena perang?") → Pencerahan ritme & otonomi (jadwal, *small eater*, makan sendiri, matikan layar) → Bebas rasa bersalah berbasis bukti (Galloway 2006, Wang 2022, WHO 2023, sDOR) → Harmoni keluarga praktis (4 gaya Kerzner → menyamakan 3 aturan sederhana dengan pasangan, kakek/nenek, pengasuh) → Kejelasan utuh (Peta 4 Klaster & Matriks 11 Pemicu) → Kesiapsiagaan klinis (Alert Crimson) → Antusias menuju Lesson 2.3 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#C99300` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka korelasi/kohort, & slab pill · **Poppins** (`400`–`600`) untuk kartu strategi, skrip aturan, & sitasi mikro (`24–26px`, kontras ≥ 4.5:1) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia (termasuk saat menggambarkan pasangan, kakek/nenek, atau pengasuh — gunakan chip lencana peran & ikon rumah/obrolan geometris!), TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas di `s01`, `s10`, & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg` — referensi geometri mangkuk sop ikan hangat (`s01`) & mangkuk porsi mungil padat energi *small eater* (`s02`).
  - `illo-speech.svg` — referensi ikon dialog hangat antar-pengasuh (`s07`).
  - `illo-moon.svg` — referensi ikon waktu tidur/kantuk pada jam sirkadian (`s02`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `mealtime-tension-scene.svg` — komposisi objek datar kursi makan geometris + mangkuk hangat dikelilingi 3 sinyal pengganggu berdenyut Coral (`Jam Mepet Tidur`, `Layar TV Menyala`, `Aturan Berbeda`) tanpa karakter manusia (`s01`).
  2. `circadian-small-eater.svg` — dial jam 12 jam menampilkan zona kantuk & titik *grazing* di kiri berpasangan dengan mangkuk kecil bersinar Star Yellow berlabel `Karbo · Protein · Lemak` + kurva pertumbuhan naik mini (`s02`).
  3. `autonomy-screen-split.svg` — 2 sendok sejajar & potongan wortel geometris di sisi kiri berpasangan dengan siluet gawai/TV dicoret + grafik sebar mini `r = 0,751 (n = 83 · potong-lintang)` di sisi kanan (`s03`).
  4. `pressure-vs-responsive-bars.svg` — perbandingan 2 mangkuk sup eksperimen Galloway (2006, `n = 27`: `Tanpa Paksaan → Asupan ↑ · Komentar Negatif ↓` vs `Dipaksa`) + diagram panah dua arah (bidireksional) tinjauan Wang (2022, `14 kohort · n = 15.348`) (`s04`).
  5. `sdor-balance-scale.svg` — neraca keseimbangan presisi Ellyn Satter yang berayun dari miring menuju horizontal seimbang sempurna: piringan Teal `WHAT · WHEN · WHERE` (Bunda/Ayah) vs piringan Navy `WHETHER · HOW MUCH` (Si Kecil) + kurva mikro uji batas awal yang naik singkat lalu melandai (`s05`).
  6. `caregiver-4-styles-grid.svg` — matriks 2×2 gaya pengasuhan Kerzner (2015) dengan 4 ikon abstrak (`Responsive` Teal, `Controlling` Crimson, `Indulgent` Yellow, `Neglectful` Slate) + panah silang tabrakan aturan siang vs malam (`s06`).
  7. `three-house-rules-board.svg` — papan magnet kulkas putih bersih berisi **3 Aturan Sederhana Serumah** terhubung ke 3 kartu peran tanpa wajah (`Pasangan`, `Kakek & Nenek`, `Pengasuh Harian`) dengan chip strategi hangat masing-masing (`s07`).
  8. `radar-4-klaster-11-pemicu.svg` — peta radar konsentris utuh menggabungkan Lesson `2.1` (Klaster 1 & 2) dan Lesson `2.2` (Klaster 3 & 4) dengan hub tengah `11 Pemicu Non-Medis` + lencana sorotan `Pilih Maks 1–2 Pemicu` (`s08`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip lingkaran/squircle tint-100): `Clock`, `Moon`, `Utensils`, `SmartphoneOff`, `Scale`, `RefreshCw`, `Users`, `MessageCircle`, `ClipboardCheck`, `Radar`, `AlertTriangle`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *GTM* | **ge-te-em** | Jeda mikro natural |
| *IDAI / WHO / RSA UGM* | **i-de-a-i** / **we-ha-o** / **er-es-a u-ge-em** | Pelafalan baku Indonesia |
| *small eater* | **smol I-ter** | Ramah, tanpa stigma |
| *finger food* | **FING-ger fud** | Ringan dan akrab |
| *screen time* | **skrin taim** | Natural |
| *Galloway* | **GA-lo-wei** | Jelas, lembut |
| *responsive feeding* | **ri-SPON-sif FI-ding** | Hangat, berwibawa |
| *Division of Responsibility* | **di-VI-syen of ri-spon-si-BI-li-ti** | Artikulasi rapi tidak terburu |
| *Ellyn Satter* | **E-lin SA-ter** | Datar dan natural |
| *Kerzner* | **KERZ-ner** | Jelas |
| *controlling* | **kon-TRO-ling** | Datar, tanpa nada menyalahkan |
| *indulgent* | **in-DAL-jen** | Jelas |
| *neglectful* | **ni-GLEKT-ful** | Jelas |
| *grazing* | **GREI-zing** | Konsisten lintas Modul 2 |
| *overfeeding* | **o-ver-FI-ding** | Natural |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Mentor parenting medis yang **hangat, empatik, diplomatis, dan menyatukan keluarga** — tidak pernah menyalahkan Bunda/Ayah, kakek/nenek, maupun pengasuh harian. Nada terasa sejuk dan realistis saat membahas beda aturan di rumah Indonesia, lalu mantap saat merangkum Peta 4 Klaster & Matriks 11 Pemicu.
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda/Ayah"** atau **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO pada **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* `80 Hz`, *de-esser* ringan pada `6–8 kHz`.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" \
node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs \
  --file videos/l-2-2/vo-script.txt \
  --out videos/l-2-2/assets/vo.wav \
  --instructions "Speak in warm, empathetic, diplomatic, reassuring Indonesian like a trusted family pediatrician mentoring parents (Bunda dan Ayah) without blame. Keep a steady conversational rhythm around 130 words per minute with clear breathing pauses between paragraphs. Pronounce acronyms and English/author terms cleanly: GTM (ge-te-em), IDAI (i-de-a-i), WHO (we-ha-o), RSA UGM (er-es-a u-ge-em), small eater (smol I-ter), finger food (FING-ger fud), screen time (skrin taim), Galloway (GA-lo-wei), responsive feeding (ri-SPON-sif FI-ding), Division of Responsibility, Ellyn Satter (E-lin SA-ter), Kerzner (KERZ-ner), controlling, indulgent (in-DAL-jen), neglectful (ni-GLEKT-ful), grazing (GREI-zing), overfeeding. Keep a supportive family-unifying tone when talking about grandparents and caregivers, and a calm protective tone for doctor red flags."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **D Mayor** (*warm cozy acoustic-editorial*), instrumen *felt piano*, *soft wooden marimba*, *acoustic guitar* petikan lembut, dan *warm upright bass*.
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-31 LUFS` saat bicara), *swell* `+3,5 dB` di jeda transisi morfik `0.6–0.8s`.
  - **Modulasi Babak:**
    - `s01`–`s03`: marimba + felt piano ringan (mengurai ketegangan meja makan).
    - `s04`–`s05`: *warm strings pad* masuk halus saat eksperimen Galloway, tinjauan Wang, dan neraca sDOR (rasa lega dan merangkul).
    - `s06`–`s07`: gitar akustik berdetak hangat teratur (semangat menyelaraskan seluruh anggota rumah).
    - `s08`: ritme cerah terstruktur saat menyatukan Peta 4 Klaster & 11 Pemicu.
    - `s09` (Alert Crimson): perkusi keluar total, menyisakan *calm low pad* protektif (`-19 dB`).
    - `s10`: akor D Mayor hangat menutup menuju Lesson 2.3.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun):**
  - `sfx_wood_tick.wav` — ketukan kayu marimba halus untuk kartu klaster, 4 gaya Kerzner, dan 3 aturan serumah.
  - `sfx_soft_whoosh.wav` — sapuan halus pada transisi morfik.
  - `sfx_scale_settle.wav` — bunyi lembut saat neraca sDOR mencapai keseimbangan (`s05`).
  - `sfx_chime_clear.wav` — denting hangat saat 3 aturan terkunci (`s07`), Matriks 11 Pemicu (`s08`), dan penutup (`s10`).
  - `sfx_caution_pulse.wav` — dua denyut bass lembut (bukan sirine) saat masuk layar Alert Crimson (`s09`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini **100% identik kata-per-kata (580 kata)** dengan plain text di `videos/l-2-2/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:24] Hook Empati "Kursi Makan Jadi Arena Perang" & Disclaimer Medis *(52 kata)*
[hangat, empatik, sangat akrab] Bunda dan Ayah, menu sudah dimasak **gurih** dan gusi si kecil pun **nyaman**, [jeda 0.3s] tapi mengapa kursi makan tetap terasa seperti **arena perang**? [menenangkan, membuka wawasan] Sering kali penyebabnya bukan masakannya, melainkan **jadwal yang mepet tidur**, **televisi menyala**, atau **aturan pengasuh yang berbeda**. [jeda 0.35s] [jernih] Ingat ya, materi ini adalah **edukasi keluarga**, bukan pengganti pemeriksaan dokter spesialis anak.

### [s02 · 0:24–0:54] Jadwal Acak, Mengantuk/Kelelahan & Tipe *Small Eater* *(66 kata)*
[rapi, informatif] Pertama, periksa **ritme fisik dan jadwalnya**. Konsensus **Goday** menjelaskan jadwal makan acak dan kebiasaan ngemil sela memicu **rasa kenyang semu**. Sebaliknya, jadwal terlalu mundur hingga anak **kelelahan atau mengantuk** otomatis menurunkan minat mengunyah. [jeda 0.35s] [hangat, melegakan] Kenali pula tipe **small eater** menurut **Kerzner**: anak aktif dan sehat yang kapasitas porsinya memang kecil. Jangan memaksanya menghabiskan mangkuk besar; sajikan **porsi mungil padat energi dan gizi** sambil memantau kurva berat badan.

### [s03 · 0:54–1:27] Dorongan Otonomi Makan Mandiri & Distraksi Lingkungan/Layar *(72 kata)*
[cerah, mendorong rasa percaya diri] Kedua, **dorongan otonomi** dan **distraksi sekitar**. Memasuki usia **sembilan sampai delapan belas bulan**, si kecil ingin mandiri. **IDAI** berpesan tegas: **dorong anak untuk makan sendiri**, misalnya lewat **finger food aman** atau **teknik dua sendok**. [jeda 0.35s] [jernih, terukur] Di saat sama, **singkirkan layar dan mainan** sesuai panduan IDAI serta RSA UGM. Studi potong-lintang **Dewi** pada **delapan puluh tiga batita** menemukan **korelasi kuat screen time dengan GTM**; meski bukan bukti sebab-akibat tunggal, **mematikan gawai** mengembalikan fokus makannya.

### [s04 · 1:27–2:03] Tekanan Emosional Meja Makan (Galloway 2006, Wang 2022, WHO 2023, IDAI 2015) *(79 kata)*
[empatik, tanpa menghakimi, lalu kredibel ilmiah] Ketiga, **tekanan emosional di meja makan**, mulai dari paksaan, ancaman, hingga rayuan berlebih. Eksperimen **Galloway** pada **dua puluh tujuh anak** usia **tiga sampai lima tahun** membuktikan bahwa saat **tidak dipaksa** menghabiskan sup, anak justru **makan lebih banyak** dengan komentar negatif jauh lebih sedikit. [jeda 0.35s] Tinjauan sistematis **Wang** atas **empat belas kohort** melibatkan **lebih dari lima belas ribu anak** juga menunjukkan **hubungan dua arah**: tekanan pengasuh berkaitan dengan **menurunnya kenikmatan makan**. Karena itu, **WHO dan IDAI** menekankan **responsive feeding tanpa paksaan**.

### [s05 · 2:03–2:29] Pemulihan Rasa Aman dengan Prinsip sDOR (Ellyn Satter) *(56 kata)*
[hangat, membebaskan beban orang tua] Untuk keluar dari konflik meja makan, terapkan prinsip **Division of Responsibility** dari **Ellyn Satter**. Bunda dan Ayah mengatur **menu bergizi, jadwal teratur, dan tempat makan yang tenang**. Si kecil menentukan **apakah mau makan dan seberapa banyak**. [jeda 0.35s] [pengingat lembut] Jangan kaget bila di hari awal peralihan, penolakan sempat **memuncak sebentar** sebelum mereda saat ia percaya meja makan kini aman.

### [s06 · 2:29–2:55] Konflik Beda Aturan Antar-Pengasuh (4 Gaya Kerzner 2015) *(58 kata)*
[akrab, memahami realitas rumah Indonesia] Di keluarga Indonesia, makan kerap melibatkan **Bunda dan Ayah, kakek, nenek, hingga pengasuh harian**. **Kerzner** memetakan **empat gaya pengasuhan makan**: **responsive** yang hangat terstruktur, **controlling** yang memaksa, **indulgent** yang langsung mengganti jajanan atau susu, dan **neglectful** yang mengabaikan. [jeda 0.3s] Jika satu pihak menerapkan aturan tenang sementara pengasuh lain memaksa atau memberi biskuit keliling, si kecil **bingung dan makin selektif**.

### [s07 · 2:55–3:27] Cara Hangat Menyamakan 3 Aturan Sederhana Serumah *(69 kata)*
[diplomatis, hangat, praktis] Kuncinya bukan berdebat benar salah, melainkan menyepakati **tiga aturan sederhana serumah**: **duduk tenang bebas layar**, **tanpa paksaan maksimal tiga puluh menit**, dan **air putih saja di sela jadwal**. [jeda 0.3s] Ajak **pasangan** berdiskusi santai di luar jam makan. Untuk **kakek dan nenek**, hargai kasih sayang mereka dulu lalu ajak mendukung jadwal camilan teratur. Untuk **pengasuh harian**, bebaskan mereka dari ketakutan dimarahi jika mangkuk tak habis, dan **tempel jadwal tertulis di kulkas**.

### [s08 · 3:27–3:53] Rangkuman Peta 4 Klaster & Arahan Buka Matriks Interaktif 11 Pemicu *(57 kata)*
[terstruktur, penuh kelegaan] Kini seluruh **sebelas pemicu non-medis** dari **Lesson dua titik satu dan dua titik dua** tersusun rapi dalam **Peta Empat Klaster**: **Menu dan Rasa**, **Oral dan Sensori**, **Jadwal dan Fisik**, serta **Emosi dan Lingkungan**. [jeda 0.35s] Setelah video ini, buka **Matriks Interaktif sebelas pemicu** di halaman bacaan dan pilih **maksimal satu sampai dua pemicu paling dominan** untuk dibenahi minggu ini.

### [s09 · 3:53–4:14] Kapan Harus ke Dokter Spesialis Anak? (Alert Crimson) *(46 kata)*
[serius, jernih, protektif tanpa menakuti] **Segera konsultasi ke dokter spesialis anak** bila tiga aturan tenang sudah berjalan kompak selama **dua minggu** namun penolakan belum membaik, bila si kecil tampak **ketakutan ekstrem, panik, atau muntah** melihat kursi makan, maupun bila anak tipe **small eater** tampak **lesu** atau **berat badannya mendatar dan turun**.

### [s10 · 4:14–4:26] Penutup & Jembatan ke Lesson 2.3 *(25 kata)*
[hangat, memantik penasaran] Saat meja makan sudah tenang namun anak terasa tak pernah lapar, lanjut ke **Lesson dua titik tiga** tentang **sinyal lapar-kenyang, kebiasaan grazing, dan overfeeding susu**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Warm Yellow `#FFF2C7` → `s04` Navy `#1A2744` → `s05` Off-white `#F6F7F4` → `s06` Color-block Deep Slate `#45557A` → `s07` Color-block Deep Teal `#0E7C64` → `s08` Off-white `#F6F7F4` → `s09` Alert Crimson Deep `#B82B2B` → `s10` Navy `#1A2744`. *(0 pengulangan permukaan berturut-turut, ≥2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Hook Empati "Kursi Makan Jadi Arena Perang" & Disclaimer Medis
- **Timing & Act:** `0:00–0:24` (`24s`) · Act 1: Mengalihkan Lensa dari Piring ke Lingkungan
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial mesh glow (**Teal** `#12977A` opacity `0.18` kiri-atas; **Coral** `#FF5757` opacity `0.14` kanan-bawah) + dot-grid halus `rgba(232,235,242,0.06)` (`36px`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `02.2 · SUASANA` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`52×52px`).
  - Atas (`y: 125`): pill `MODUL 2 · LESSON 2.2` + slab judul miring `-2deg` Star Yellow `#FCBF10`: **`Suasana Meja Makan & Pengasuh`**.
  - Tengah (`y: 340–700`): `mealtime-tension-scene.svg` — mangkuk hangat bertanda centang Teal (`Menu Gurih ✓ · Gusi Nyaman ✓`) di kiri terhubung panah ke kursi makan geometris yang dikelilingi 3 chip gangguan Coral (`Mepet Jam Tidur`, `TV Menyala`, `Aturan Berbeda`).
  - Bawah (`y: 855`): strip disclaimer `#1A2744` (`rx: 18px`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip Lucide `Stethoscope`: `"Edukasi keluarga — bukan pengganti pemeriksaan langsung Sp.A"`.
- **Visual Hero:** `mealtime-tension-scene.svg` (100% objek datar geometris; nol wajah/karakter/maskot).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:01` Saat VO: *"menu sudah dimasak gurih dan gusi si kecil pun nyaman"* → Dua centang Teal menyala di atas mangkuk.
  - `0:06` Saat VO: *"kursi makan tetap terasa seperti arena perang?"* → Gelombang riak Coral berdenyut di sekitar siluet kursi makan.
  - `0:12` Saat VO: *"jadwal yang mepet tidur, televisi menyala, atau aturan pengasuh yang berbeda"* → 3 chip gangguan muncul berurutan (`stagger 0.3s`).
  - `0:18` Saat VO: *"materi ini adalah edukasi keluarga, bukan pengganti..."* → Strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(skenario ilustratif & disclaimer Lesson 2.2)*
- **Gerak Kamera & Transisi Morfik:** `#world` drift lembut `scale 1.00→1.03`. **Transisi keluar (`0:23.2–0:24.0`):** chip `Mepet Jam Tidur` meluas radial (*dome zoom bloom*) menjadi wajah jam sirkadian di atas kanvas terang **Off-white `#F6F7F4`** untuk `s02`.
- **Cue Musik & SFX:** Felt piano + marimba `90 BPM` masuk hangat di `0:00`, duck `-17 dB` di `0:01`; 3× `sfx_wood_tick` pada chip gangguan; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Jadwal Acak, Mengantuk/Kelelahan & Tipe *Small Eater*
- **Timing & Act:** `0:24–0:54` (`30s`) · Act 1: Ritme Fisik & Kapasitas Porsi Anak
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pola dot-grid Slate Tint `#E8EBF2` (`36px`) + halo lembut Star Yellow `#FFF2C7` (`opacity 0.5`) di sisi kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RITME` (`Fredoka 700`, `260px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Slate `#5B6B8F` teks putih: **`KLASTER 3 · JADWAL, KELELAHAN & SMALL EATER`**.
  - Split 2 kartu putih bersih (`780×630px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*) memakai `circadian-small-eater.svg`:
    - **Kartu Kiri (Border `#5B6B8F`) — Jadwal Acak & Mengantuk (`Goday 2019`):** Dial jam 12 jam menampilkan titik-titik ngemil sela → pill Coral **`Kenyang Semu (False Satiety)`** + busur ikon `illo-moon.svg` `"Beri jarak nyaman dari jam tidur siang/malam"`.
    - **Kartu Kanan (Border `#FCBF10`) — Tipe *Small Eater* (`Kerzner 2015`):** Mangkuk porsi mungil (`illo-bowl.svg`) bercahaya kuning dengan 3 lencana padat gizi (`Karbo`, `Protein Hewani`, `Lemak Sehat`) + badge Teal **`Aktif & Sehat · Limited Appetite`** + mini kurva pertumbuhan naik `"Pantau Kurva BB"`.
- **Visual Hero:** `circadian-small-eater.svg` — perbandingan visual jernih antara ritme jam tubuh dan kualitas porsi padat energi (bukan porsi jumbo).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:27` Saat VO: *"jadwal makan acak dan kebiasaan ngemil sela memicu rasa kenyang semu"* → Titik Coral muncul di dial jam + pill `Kenyang Semu` menyala.
  - `0:33` Saat VO: *"terlalu mundur hingga anak kelelahan atau mengantuk"* → Busur bulan `illo-moon.svg` berdenyut lembut.
  - `0:40` Saat VO: *"tipe small eater menurut Kerzner: anak aktif dan sehat yang kapasitas porsinya memang kecil"* → Mangkuk mungil kanan terangkat lembut dengan badge `Aktif & Sehat`.
  - `0:48` Saat VO: *"porsi mungil padat energi dan gizi sambil memantau kurva berat badan"* → 3 lencana gizi jatuh ke mangkuk + mini kurva BB tergambar naik.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510); Kerzner et al., Pediatrics 2015 (PMID 25560449)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`0:53.2–0:54.0`):** cahaya kuning Star Yellow di belakang mangkuk kanan mengembang cepat (*radial yellow bloom*) memenuhi layar menjadi Color-block **Warm Yellow Cream `#FFF2C7`** untuk `s03`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada 3 lencana gizi; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Dorongan Otonomi Makan Mandiri & Distraksi Lingkungan/Layar
- **Timing & Act:** `0:54–1:27` (`33s`) · Act 2: Otonomi & Lingkungan Bebas Distraksi
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow Cream** `#FFF2C7`.
  - Lapis 2: Grid geometris halus **Star Yellow** `#FCBF10` (`opacity 0.22`) + pita lengkung aksen Teal di kiri-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `MANDIRI` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`OTONOMI MAKAN MANDIRI & BEBAS DISTRAKSI LAYAR`**.
  - Split 2 kartu putih (`780×630px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*) memakai `autonomy-screen-split.svg`:
    - **Kartu Kiri (Border `#12977A`) — Dorongan Otonomi (`9–18 bln · IDAI 2015`):**
      - Kutipan ringkas menonjol: **`"Dorong anak untuk makan sendiri."`**
      - 2 ikon visual: **Potongan *Finger Food* Aman** + **Teknik Dua Sendok** (sendok anak & sendok pendamping sejajar).
    - **Kartu Kanan (Border `#FF5757`) — Distraksi Layar & Mainan (`IDAI 2015 · RSA UGM 2025 · Dewi 2025`):**
      - Chip Lucide `SmartphoneOff` Coral + lencana `"Tanpa TV · Gawai · Mainan · Keliling"`.
      - Kartu data mini Slate `#E8EBF2`: **`r = 0,751 · p = 0,000 (n = 83 batita)`** — sublabel wajib transparan **`Studi potong-lintang (korelasi kuat ≠ sebab-akibat tunggal)`**.
- **Visual Hero:** `autonomy-screen-split.svg` — dua sendok bergerak ritmis di kiri berpasangan dengan layar gawai yang dipadamkan rapi di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:58` Saat VO: *"usia sembilan sampai delapan belas bulan, si kecil ingin mandiri. IDAI berpesan tegas: dorong anak untuk makan sendiri"* → Badge `9–18 bln` & kutipan IDAI pop-in.
  - `1:06` Saat VO: *"finger food aman atau teknik dua sendok"* → Ikon *finger food* & 2 sendok menyala berurutan.
  - `1:12` Saat VO: *"singkirkan layar dan mainan... Dewi pada delapan puluh tiga batita menemukan korelasi kuat screen time dengan GTM"* → Ikon gawai dicoret rapi, angka `tabular-nums` **`r = 0,751`** & **`n = 83`** menyala.
  - `1:21` Saat VO: *"meski bukan bukti sebab-akibat tunggal, mematikan gawai mengembalikan fokus makannya"* → Tag transparansi `"Potong-lintang · Korelasi"` terkunci + pill Teal `"Fokus Aroma & Tekstur"`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015); RSA UGM (2025); Dewi et al., Suara Forikes 2025 (n = 83; r = 0,751; potong-lintang)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift kiri → kanan (`translateX +12px→-14px`). **Transisi keluar (`1:26.2–1:27.0`):** bingkai layar gawai yang gelap membesar penuh (*screen push-through*) berubah menjadi panggung data gelap **Navy `#1A2744`** untuk `s04`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada chip otonomi & `r = 0,751`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Tekanan Emosional Meja Makan (Galloway 2006, Wang 2022, WHO 2023, IDAI 2015)
- **Timing & Act:** `1:27–2:03` (`36s`) · Act 2: Mengapa Paksaan Justru Berbalik Arah?
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Blueprint grid halus **Teal** `#12977A` (`opacity 0.12`) + dual aura lembut (Coral kiri-atas `0.14`, Teal kanan-bawah `0.18`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `14 KOHORT` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757` teks putih: **`TEKANAN EMOSIONAL = KONTRAPRODUKTIF`**.
  - `pressure-vs-responsive-bars.svg` — 2 kartu studi berdampingan (`770×490px`, fill `#233356`, border keliling `1.5px`, `rx: 22px`, nol *left-border stripe*) + banner pedoman bawah:
    - **Kartu Kiri (Border `#FCBF10`) — Eksperimen `Galloway et al. (2006)`:**
      - Chip `n = 27 anak · 3–5 thn · Makan Sup`.
      - 2 bar komparasi: **`Tanpa Paksaan`** (Teal memanjang ↑: *Asupan Lebih Banyak · Komentar Negatif ↓*) vs **`Dipaksa Habis`** (Coral pendek: *Asupan ↓ · Komentar Negatif ↑*).
    - **Kartu Kanan (Border `#12977A`) — Tinjauan Sistematis `Wang et al. (2022)`:**
      - Chip `14 Kohort Prospektif · n = 15.348`.
      - Diagram panah dua arah (**Bidireksional**): `Penolakan Anak` ⇄ `Kecemasan & Tekanan Pengasuh` → `Kenikmatan Makan (Enjoyment of Food) ↓`.
  - Banner bawah penuh (`1580×120px`, `rx: 20px`, fill `#0E7C64`): **`WHO (2023) & IDAI (2015): Terapkan Responsive Feeding — Tawarkan Kembali Tanpa Memaksa`**.
- **Visual Hero:** `pressure-vs-responsive-bars.svg` menampilkan dinamika bidireksional yang empatik (menunjukkan lingkaran cemas tanpa menyalahkan orang tua).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:31` Saat VO: *"Galloway pada dua puluh tujuh anak usia tiga sampai lima tahun... saat tidak dipaksa... makan lebih banyak"* → Bar Teal `Tanpa Paksaan` naik melampaui bar Coral, chip `n = 27` menyala.
  - `1:44` Saat VO: *"Wang atas empat belas kohort melibatkan lebih dari lima belas ribu anak... hubungan dua arah... menurunnya kenikmatan makan"* → Panah dua arah menyala bergantian, angka `14 Kohort` & `n = 15.348` pop-in.
  - `1:56` Saat VO: *"WHO dan IDAI menekankan responsive feeding tanpa paksaan"* → Banner Teal bawah melesat masuk penuh keyakinan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Galloway et al., Appetite 2006 (PMC2604806); Wang et al., Nutrients 2022 (PMC9103127); WHO (2023); IDAI (2015)` (`Poppins 23px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang kiri → kanan → bawah. **Transisi keluar (`2:02.2–2:03.0`):** panah dua arah bidireksional berubah bentuk menjadi lengan neraca keseimbangan sambil layar menyapu terang (*horizontal curtain wipe*) ke **Off-white `#F6F7F4`** untuk `s05`.
- **Cue Musik & SFX:** *Warm strings pad* masuk lembut; `sfx_wood_tick` pada dua kartu bukti; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Pemulihan Rasa Aman dengan Prinsip sDOR (Ellyn Satter)
- **Timing & Act:** `2:03–2:29` (`26s`) · Act 2: Jalan Keluar dari Konflik Meja Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Radial glow lembut **Teal Tint** `#D5F1E8` (`opacity 0.55`, pusat) + dot-grid Slate `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `sDOR` (`Fredoka 700`, `290px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`DIVISION OF RESPONSIBILITY IN FEEDING (sDOR)`**.
  - Tengah (`y: 230–710`): `sdor-balance-scale.svg` — neraca keseimbangan presisi:
    - **Piringan Kiri (Teal `#12977A`) — `TUGAS BUNDA & AYAH`:** 3 pill putih bersih: **`WHAT`** *(Menu Bergizi)* · **`WHEN`** *(Jadwal Teratur)* · **`WHERE`** *(Tempat Tenang)*.
    - **Piringan Kanan (Navy `#1A2744`) — `TUGAS SI KECIL`:** 2 pill Star Yellow: **`WHETHER`** *(Mau Makan atau Tidak)* · **`HOW MUCH`** *(Seberapa Banyak)*.
  - Bawah (`y: 775`): kartu pengingat lembut Star Yellow `#FFF2C7` (`1460×130px`, `rx: 20px`, border keliling `1.8px` `#FCBF10`, nol *left-border stripe*) + kurva mini puncak sementara: `"Catatan Ellyn Satter: Di hari awal peralihan, uji batas kadang memuncak sebentar sebelum perlahan mereda"`.
- **Visual Hero:** `sdor-balance-scale.svg` yang awalnya miring berat (beban tekanan) lalu berayun lembut mengunci di posisi horizontal seimbang sempurna.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:05` Saat VO: *"prinsip Division of Responsibility dari Ellyn Satter"* → Neraca berayun menuju posisi seimbang horizontal.
  - `2:09` Saat VO: *"Bunda dan Ayah mengatur menu bergizi, jadwal teratur, dan tempat makan yang tenang"* → 3 pill `WHAT`, `WHEN`, `WHERE` menyala berurutan (`stagger 0.3s`).
  - `2:15` Saat VO: *"Si kecil menentukan apakah mau makan dan seberapa banyak"* → 2 pill `WHETHER` & `HOW MUCH` menyala Star Yellow.
  - `2:20` Saat VO: *"di hari awal peralihan, penolakan sempat memuncak sebentar sebelum mereda"* → Kartu pengingat bawah + animasi kurva naik-lalu-turun lembut menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Ellyn Satter Institute — The Satter Division of Responsibility in Feeding (sDOR, 2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in pada neraca seimbang. **Transisi keluar (`2:28.2–2:29.0`):** neraca terbelah menjadi 4 kuadran kisi (*quad-grid split*) di atas panggung **Deep Slate `#45557A`** untuk `s06`.
- **Cue Musik & SFX:** `sfx_scale_settle` saat neraca mengunci seimbang; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` — Konflik Beda Aturan Antar-Pengasuh (4 Gaya Kerzner 2015)
- **Timing & Act:** `2:29–2:55` (`26s`) · Act 3: Realitas Lintas Pengasuh di Rumah Indonesia
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Garis arsitektur diagonal tipis `#5B6B8F` (`opacity 0.28`) + radial glow lembut `#1A2744` di tepi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 GAYA` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`KONFLIK BEDA ATURAN ANTAR-PENGASUH (KERZNER 2015)`**.
  - Kiri (`540px`): 4 chip peran tanpa wajah (`Bunda`, `Ayah`, `Kakek & Nenek`, `Pengasuh Harian`) terhubung ikon rumah geometris.
  - Kanan (`1020px`): `caregiver-4-styles-grid.svg` — 4 kartu putih bersih grid 2×2 (`490×240px`, `rx: 20px`, nol *left-border stripe*):
    1. **Responsive** (chip Teal `#D5F1E8`): *"Hangat & terstruktur · duduk bebas layar"*
    2. **Controlling** (chip Crimson `#FDECEC`): *"Harus habis · ancaman atau suap paksa"*
    3. **Indulgent** (chip Yellow `#FFF2C7`): *"Langsung ganti biskuit / susu / menu terpisah"*
    4. **Neglectful** (chip Slate `#E8EBF2`): *"Mengabaikan isyarat lapar & kenyang"*
  - Pita bawah Coral `#FFE4E0` teks `#B82B2B`: **`Aturan Bertabrakan Siang vs Malam → Anak Bingung & Makin Selektif`**.
- **Visual Hero:** `caregiver-4-styles-grid.svg` dengan panah silang Coral memperlihatkan tabrakan gaya *Responsive* vs *Controlling/Indulgent*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:30` Saat VO: *"melibatkan Bunda dan Ayah, kakek, nenek, hingga pengasuh harian"* → 4 chip peran di kiri menyala berurutan (`stagger 0.2s`).
  - `2:36`–`2:46` Saat VO menyebut `responsive`, `controlling`, `indulgent`, `neglectful` → Keempat kartu matriks 2×2 menyala tepat saat tiap istilah disebut.
  - `2:48` Saat VO: *"si kecil bingung dan makin selektif"* → Panah tabrakan bergetar mikro + pita bawah Coral terkunci.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kerzner et al., Pediatrics 2015; 135(2):344–353 (PMID 25560449 — 4 gaya pengasuhan makan)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mikro ke kanan. **Transisi keluar (`2:54.2–2:55.0`):** kartu `Responsive` warna Teal `#12977A` meluas penuh (*color-tile zoom*) mengisi layar menjadi Color-block **Deep Teal `#0E7C64`** untuk `s07`.
- **Cue Musik & SFX:** Gitar akustik hangat masuk; 4× `sfx_wood_tick` pada 4 gaya; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Cara Hangat Menyamakan 3 Aturan Sederhana Serumah
- **Timing & Act:** `2:55–3:27` (`32s`) · Act 3: Menyatukan Tim Rumah Tanpa Konflik
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Dot-grid halus `#12977A` (`opacity 0.35`) + glow lembut `#D5F1E8` (`opacity 0.10`) di puncak papan aturan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `3 ATURAN` (`Fredoka 700 tabular-nums`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 120–420`): `three-house-rules-board.svg` — papan putih bersih (`1580×260px`, `rx: 24px`, nol *left-border stripe*) bertajuk **`3 ATURAN SEDERHANA SERUMAH`** berisi 3 kolom angka Star Yellow:
    - **`01`** **`Duduk Tenang Bebas Layar`** *(TV & ponsel mati; tanpa keliling)*
    - **`02`** **`Tanpa Paksaan · Maks. 30 Menit`** *(Tolak? Tetap netral & rapikan)*
    - **`03`** **`Air Putih Saja di Sela Jadwal`** *(Tunggu jam makan / camilan terjadwal)*
  - Bawah (`y: 465–885`): 3 kartu komunikasi hangat sejajar (`505×385px`, fill `#FFFFFF`, `rx: 22px`, nol *left-border stripe*, ikon `illo-speech.svg` & Lucide `MessageCircle`):
    - **Kartu 1 — `Untuk Pasangan`:** *"Bahas santai di luar jam makan · sepakat peran bergantian saling mengingatkan"*.
    - **Kartu 2 — `Untuk Kakek & Nenek`:** *"Hargai kasih sayang dulu · beri slot camilan teratur (mis. 09.30 & 15.00)"*.
    - **Kartu 3 — `Untuk Pengasuh Harian`:** *"Bebaskan dari rasa takut dimarahi bila mangkuk tak habis · tempel jadwal di kulkas"*.
- **Visual Hero:** `three-house-rules-board.svg` + 3 kartu skrip komunikasi hangat (100% ikon/tipografi, nol wajah karakter).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:58`–`3:07` Saat VO membacakan 3 aturan (`duduk tenang bebas layar`, `tanpa paksaan maksimal tiga puluh menit`, `air putih saja di sela jadwal`) → Kolom `01`, `02`, `03` tercentang berurutan (`stagger 0.35s`).
  - `3:09` Saat VO: *"Ajak pasangan berdiskusi santai di luar jam makan."* → Kartu 1 memantul naik.
  - `3:13` Saat VO: *"Untuk kakek dan nenek, hargai kasih sayang mereka dulu..."* → Kartu 2 memantul naik dengan lencana jam `09.30 · 15.00`.
  - `3:19` Saat VO: *"Untuk pengasuh harian, bebaskan mereka dari ketakutan dimarahi... tempel jadwal tertulis di kulkas."* → Kartu 3 memantul naik + ikon jadwal kulkas berkilau.
- **Sitasi Mikro (`source_on_screen`):** `Strategi penyelarasan pengasuh berbasis sDOR (Ellyn Satter) & Kerzner (2015) · Cek 3 skrip lengkap di tab bacaan` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang dari papan atas ke 3 kartu bawah. **Transisi keluar (`3:26.2–3:27.0`):** ketiga kartu bawah berputar menyatu di pusat layar membentuk hub lingkaran **`11 Pemicu`** di atas kanvas terang **Off-white `#F6F7F4`** untuk `s08`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat 3 aturan terkunci; 3× `sfx_wood_tick` pada 3 pihak keluarga; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Rangkuman Peta 4 Klaster & Arahan Buka Matriks Interaktif 11 Pemicu
- **Timing & Act:** `3:27–3:53` (`26s`) · Act 3: Menyatukan Peta Utuh Lesson 2.1 & 2.2
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid Slate Tint `#E8EBF2` (`36px`) + 4 garis radial putus-putus memusat di `960, 495`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `11 PEMICU` (`Fredoka 700 tabular-nums`, `240px`, `#1A2744`, `opacity 0.05`).
  - `radar-4-klaster-11-pemicu.svg` — hub tengah Navy `#1A2744` (`r: 118px`, **`11 Pemicu`** Star Yellow + `Lesson 2.1–2.2`) terhubung ke 4 kuadran kartu (`580×240px`, `rx: 22px`, border keliling `2px`, nol *left-border stripe*):
    - Kiri-atas (`#FFF2C7` / `#FCBF10`): **Klaster 1 · Menu & Rasa (`2.1`)** — `#1 Bosan monoton · #2 Rasa hambar`
    - Kanan-atas (`#D5F1E8` / `#12977A`): **Klaster 2 · Oral & Sensori (`2.1`)** — `#3 Diemut · #4 Tumbuh gigi · #5 Nyeri gigi · #6 Sensori`
    - Kiri-bawah (`#E8EBF2` / `#5B6B8F`): **Klaster 3 · Jadwal & Fisik (`2.2`)** — `#7 Kenyang/lapar/ngantuk · #8 Small eater`
    - Kanan-bawah (`#FFE4E0` / `#FF5757`): **Klaster 4 · Emosi & Lingkungan (`2.2`)** — `#9 Ingin mandiri · #10 Layar/mainan · #11 Trauma dipaksa`
  - Pill aksi bawah (`y: 905`, fill Teal `#0E7C64` teks putih): **`Buka Matriks Interaktif 11 Pemicu di Bacaan → Pilih Maks. 1–2 Pemicu Dominan Minggu Ini`**.
- **Visual Hero:** `radar-4-klaster-11-pemicu.svg` (sinkron 100% dengan Diagram Peta Radar MDX 2.2) dengan cincin sorotan kuning melingkari 2 contoh item.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:28` Saat VO: *"sebelas pemicu non-medis dari Lesson dua titik satu dan dua titik dua... Peta Empat Klaster"* → Hub `11` menyala, 4 garis radial melesat keluar.
  - `3:34`–`3:40` Saat VO menyebut `Menu dan Rasa`, `Oral dan Sensori`, `Jadwal dan Fisik`, `Emosi dan Lingkungan` → 4 kuadran pop-in berurutan.
  - `3:42` Saat VO: *"buka Matriks Interaktif sebelas pemicu... pilih maksimal satu sampai dua pemicu paling dominan"* → Cincin kuning menyorot 2 pemicu + pill aksi bawah melesat masuk.
- **Sitasi Mikro (`source_on_screen`):** `Rangkuman terpadu Lesson 2.1–2.2 · Eksplorasi interaktif di komponen Matriks 11 Pemicu pada halaman bacaan` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle pull-back melihat keempat klaster utuh. **Transisi keluar (`3:52.2–3:53.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik secara mulus (*bottom-up curtain sweep*) untuk `s09`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat peta lengkap; `sfx_caution_pulse` lembut membuka `s09`.

---

### Scene `s09` — Kapan Harus ke Dokter Spesialis Anak? (Blok Alert Crimson)
- **Timing & Act:** `3:53–4:14` (`21s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Pola garis geometris halus `#D93B3B` (`opacity 0.35`) + 3 kartu putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK Sp.A` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `AlertTriangle`: **`KAPAN HARUS KE DOKTER SPESIALIS ANAK (Sp.A)?`**.
  - 3 kartu kolom vertikal lega (`510×495px`, gap `36px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*, chip ikon bundar `#FDECEC` stroke `#D93B3B` di puncak tiap kartu):
    - **Kartu 1 (`Clock`):** **`2 Minggu Konsisten Tak Membaik`** — *"Suasana netral, bebas layar, & 3 aturan kompak serumah sudah dijalankan, namun penolakan tetap berat"*.
    - **Kartu 2 (`AlertTriangle`):** **`Ketakutan Ekstrem / Panik / Muntah`** — *"Muntah antisipatif atau menangis panik tiap melihat kursi makan atau makanan → butuh pendampingan profesional"*.
    - **Kartu 3 (`TrendingDown`):** **`Small Eater Lesu / BB Mendatar-Turun`** — *"Tampak tidak aktif atau kurva berat badan buku KIA mendatar/menurun (Kerzner 2015)"*.
- **Visual Hero:** 3 pilar alarm klinis bersih berikon Lucide 2px yang cepat dipindai orang tua tanpa kesan menakuti.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:56` Saat VO: *"tiga aturan tenang sudah berjalan kompak selama dua minggu namun penolakan belum membaik"* → Kartu 1 pop-in, **`2 Minggu`** bold.
  - `4:02` Saat VO: *"ketakutan ekstrem, panik, atau muntah melihat kursi makan"* → Kartu 2 pop-in.
  - `4:08` Saat VO: *"anak tipe small eater tampak lesu atau berat badannya mendatar dan turun"* → Kartu 3 pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan evaluasi klinis Lesson 2.2 · Kerzner et al. (2015) & evaluasi langsung Dokter Spesialis Anak (Sp.A)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil terkendali (`scale 1.00→1.015`). **Transisi keluar (`4:13.2–4:14.0`):** ketiga kartu alarm melakukan **3D flip (`rotateY 0→180deg`)** membuka panggung hangat **Navy `#1A2744`** untuk `s10`.
- **Cue Musik & SFX:** Perkusi off; *calm low pad* `-19 dB`; 3 ketukan teredam; akor resolusi saat 3D flip ke `s10`.

---

### Scene `s10` — Penutup & Jembatan ke Lesson 2.3
- **Timing & Act:** `4:14–4:26` (`12s`) · Act 4: Penutup & Langkah Berikutnya
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`) & **Star Yellow** `#FCBF10` (`opacity 0.14`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.3` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 235`): Headline kinetik besar `Fredoka 700`, `62px`, `#FFFFFF`: **`Meja Makan Tenang — Kini Nyalakan Lagi Radar Lapar`**.
  - Tengah-bawah (`y: 470`): 2 kartu aksi sejajar (`rx: 22px`, border keliling `1.5px`, nol *left-border stripe*):
    - Kiri (`#0E7C64` fill): **`Buka Matriks Interaktif 11 Pemicu & Skrip 3 Pengasuh`** (`+ Kuis 2.2 di bacaan`).
    - Kanan (`#0F1A30` fill, border `#12977A`): **`Lanjut: Lesson 2.3 →`** — *Sinyal Lapar–Kenyang, Grazing & Overfeeding Susu* (ikon gelombang mini Teal).
- **Visual Hero:** 3 tanda centang aturan serumah menyala di atas judul, diikuti preview mini kurva gelombang lapar–kenyang di kartu jembatan `Lesson 2.3`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:15` Saat VO: *"Saat meja makan sudah tenang namun anak terasa tak pernah lapar"* → Headline & kartu kiri menyala.
  - `4:20` Saat VO: *"lanjut ke Lesson dua titik tiga tentang sinyal lapar-kenyang, kebiasaan grazing, dan overfeeding susu"* → Kartu kanan menyala + gelombang mini beranimasi halus.
- **Sitasi Mikro (`source_on_screen`):** `—` *(penutup & jembatan ke Lesson 2.3)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `0.8s` hingga audio berakhir rapi.
- **Cue Musik & SFX:** *Warm D-Major chord resolve* + `sfx_chime_clear` di `4:21`; musik tail selesai di `4:26`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-2`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-02`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Jadwal acak & kebiasaan *grazing* memicu ***false sense of satiety*** (rasa kenyang semu); jadwal mepet tidur menurunkan minat mengunyah | Ya (100% cocok) | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Jembatan alami menuju bedah detail *grazing* di Lesson 2.3 |
| Tipe ***small eater*** (spektrum *limited appetite* / sering *misperceived*): anak aktif sehat berporsi kecil → fokus porsi ramah padat energi/gizi & pantau kurva BB | Ya | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Jika lesu atau BB mendatar/turun → tetap konsultasi Sp.A (`s09`) |
| Dorongan otonomi (usia **9–18 bln**): *"Dorong anak untuk makan sendiri"*; larangan makan sambil main/TV/keliling | Ya | `idai-2015-gtm` & `rsa-ugm-2025-gtm` (`edukasi_klinis`) | Teknik dua sendok & *finger food* aman sebagai langkah praktis |
| Studi potong-lintang *screen time* & GTM pada **`n = 83` batita**: **`r = 0,751; p = 0,000`** | Ya | `dewi-2025-screentime-gtm` (`observasional`, potong-lintang) | **WAJIB JUJUR:** sebut studi potong-lintang / korelasi kuat, BUKAN bukti sebab-akibat tunggal |
| Eksperimen makan sup **`n = 27` anak usia 3–5 tahun**: tanpa paksaan → anak makan **lebih banyak secara signifikan** & komentar negatif jauh lebih sedikit | Ya | `galloway-2006-pressure` (`PMC2604806`, `rct` eksperimen terkontrol) | Membuktikan tekanan makan bersifat kontraproduktif |
| Tinjauan sistematis **14 kohort prospektif (`n = 15.348`)**: hubungan **dua arah (bidireksional)**, tekanan pengasuh berkaitan dengan turunnya *enjoyment of food* pada sejumlah kohort | Ya | `wang-2022-bidirectional-feeding-srma` (`PMC9103127`, `systematic_review`) | Bingkai empatik tanpa menyalahkan orang tua |
| Rekomendasi kuat ***responsive feeding*** tanpa paksaan | Ya | `who-2023-cf` (`pedoman`) & `idai-2015-gtm` (`edukasi_klinis`) | Selaras penuh dengan prinsip sDOR |
| Prinsip **sDOR** (*what, when, where* = Bunda/Ayah; *whether, how much* = si kecil) + uji batas bisa memuncak sementara di hari awal peralihan | Ya | `satter-sdor` (`edukasi_klinis`, 2026) | Membantu Bunda/Ayah tidak cepat menyerah di minggu pertama |
| 4 gaya pengasuhan makan (*responsive, controlling, indulgent, neglectful*) & penyelarasan **3 aturan sederhana serumah** (duduk bebas layar, tanpa paksaan maks 30 mnt, air putih di sela jadwal) | Ya | `kerzner-2015-feeding-difficulties` (`edukasi_klinis`) + adaptasi `idai-2015-gtm` & `satter-sdor` | Komunikasi hangat tanpa menghakimi untuk pasangan, kakek/nenek, & ART/pengasuh |
| Rangkuman **Peta 4 Klaster & Matriks Interaktif 11 Pemicu Non-Medis** (Lesson 2.1 + 2.2) → pilih maks 1–2 pemicu dominan | Ya | Sintesis terpadu Lesson 2.1–2.2 (`<ProblemSolutionMatrix />`) | Mengarahkan pembaca langsung memakai fitur interaktif di MDX |

### Daftar Keras DO NOT SAY / DO NOT SHOW (`l-2-2`)
1. **DILARANG** menyalahkan atau memojokkan kakek/nenek, mertua, pasangan, maupun pengasuh harian/ART — selalu hargai kasih sayang mereka dan bingkai penyelarasan sebagai kerja tim hangat.
2. **DILARANG** menyebut studi Dewi et al. (2025; `n = 83`, `r = 0,751`) sebagai uji klinis atau bukti sebab-akibat tunggal — wajib sebut **studi potong-lintang (korelasi kuat)**.
3. **DILARANG** menggambarkan *small eater* yang aktif-sehat sebagai anak "bermasalah" atau menyarankan paksaan menghabiskan porsi besar.
4. **DILARANG** menghilangkan catatan jujur bahwa perilaku menolak/uji batas dapat sempat naik sebentar pada hari awal penerapan sDOR.
5. **DILARANG** menyebut merek komersial (merek biskuit, susu, gadget, atau acara TV) dan **DILARANG** menampilkan **wajah/karakter manusia** (orang tua, kakek/nenek, pengasuh, atau anak menangis), **maskot**, **emoji**, atau ***left-border stripe***.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-2.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Coral `#FF5757` tipis di kiri-bawah, dan teks hantu `11` (`opacity 0.08`).
- **Zona Kiri (`x: 110–980`):**
  - Pill atas miring `-2deg`: `MODUL 2 · LESSON 2.2` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris, terbaca tajam pada skala kecil `320×180`):
    - Baris 1: **`SUASANA MAKAN`** (`#FFFFFF`)
    - Baris 2: **`& KOMPAK`** (`#FCBF10`)
    - Baris 3: **`SERUMAH`** (`#D5F1E8`)
  - Sub-pill bawah (`#FFF2C7` fill, `#1A2744` teks, `Poppins 600 28px`): `sDOR · 3 Aturan Pengasuh · Matriks 11 Pemicu`.
- **Zona Kanan (`x: 1020–1810`):** Flat-vector neraca keseimbangan sDOR di atas 4 cincin warna klaster (Kuning, Teal, Slate, Coral) berhub `11` + ikon 3 centang aturan rumah.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-02-pemicu-non-medis-lingkungan-pengasuh.mdx`
*(Saran penempatan setelah video dirender — jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Jadwal Acak, Mengantuk/Kelelahan, Small Eater & Distraksi Sekitar` | `<Timestamp t="0:24" label="Bedah jadwal mepet tidur, small eater, otonomi & layar" />` | `s02`–`s03` — Ritme fisik, *small eater*, 2 sendok, & korelasi layar |
| `## 2. Tekanan Emosional di Meja Makan: Paksaan, Ancaman & Rayuan Berlebih` | `<Timestamp t="1:27" label="Bukti Galloway (2006), Wang (2022), & prinsip sDOR" />` | `s04`–`s05` — Eksperimen sup, 14 kohort, & neraca sDOR |
| `## 3. Konflik Inkonsistensi Antar-Pengasuh di Rumah` | `<Timestamp t="2:29" label="4 gaya Kerzner (2015) & cara hangat samakan 3 aturan" />` | `s06`–`s07` — Tabrakan pengasuh → papan 3 aturan serumah |
| `## Rangkuman Utuh Lesson 2.1 & 2.2: Peta Radar & Matriks 11 Pemicu Non-Medis` | `<Timestamp t="3:27" label="Rangkuman Peta 4 Klaster & cara pakai Matriks 11 Pemicu" />` | `s08` — Peta 4 klaster & arahan pilih maks 1–2 pemicu |
| Tepat di atas `<Callout type="doctor">` | `<Timestamp t="3:53" label="3 tanda wajib konsultasi ke Sp.A" />` | `s09` — Layar Alert Crimson keselamatan klinis |
