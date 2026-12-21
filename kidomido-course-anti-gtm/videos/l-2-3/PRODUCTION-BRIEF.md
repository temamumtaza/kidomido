# Production Brief · Lesson 2.3: Sinyal Lapar, Batas Susu & Pilih-Pilih Makan (`l-2-3`)

> **Paket Produksi Siap Eksekusi (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines` · Palette v1.1 "Teal Kalem")**  
> Dokumen ini memuat spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.3** Kursus Anti-GTM Kidomido. Seluruh angka batas susu lintas pedoman diucapkan langsung di VO dan disinkronkan 100% dengan [02-03-sinyal-lapar-susu-perilaku.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `l-2-3` · Modul 2, Lesson `2.3` (`videos/l-2-3/`: HTML `/videos/l-2-3/index.html`, MP4 `/videos/l-2-3.mp4`, Poster `/videos/l-2-3.jpg`, Captions `/videos/l-2-3.vtt`) |
| **Judul & Subjudul** | **Sinyal Lapar, Batas Susu & Pilih-Pilih Makan**: *Mekanisme grazing, batas susu harian lintas pedoman, pemulihan sinyal lapar, serta beda Picky Eater vs Problem Feeder* |
| **Sumber MDX & Evidence** | `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx` (`goday-2019-pfd-consensus`, `idai-2015-gtm`, `satter-sdor`, `cdc-2026-cows-milk`, `nasem-2020-feeding`, `who-2023-cf`, `idai-2016-adb`, `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success`, `sos-picky-vs-problem-feeder`) |
| **Target Durasi & Frame** | **3:58** (`238 detik` · `7.140 frame` @ `30 fps`, resolusi `1920×1080`) |
| **Jumlah Kata VO & Ritme** | **520 kata** (`videos/l-2-3/vo-script.txt`) · Ritme presenter natural **~131,1 WPM** |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`) dalam 4 Act |
| **Rumah Utama Konsep (`l-2-3`)** | **Rumah utama satu-satunya untuk:** (1) Mekanisme ***grazing*** + jeda bersih `2–3 jam` air putih saja (disebutkan 1 kali saja di `s02`, tanpa pengulangan di belakang); (2) Mekanisme penuh **susu berlebih & risiko anemia defisiensi besi (ADB)** (`s03`); (3) **Aturan usia & angka batas susu diucapkan langsung di VO**: `< 12 bulan` nol susu sapi utuh (`s04`), `≥ 12 bulan` **IDAI 500–600 mL/hari**, **ESPGHAN < 500 mL/hari**, dan **WHO (2023) melarang susu berpemanis/berperisa** (`s05`); (4) Pemulihan sinyal lapar lewat **uji klinis *Recipe Four Success*** (`s06`) + pengurangan bertahap `50–100 mL` & kalkulator (`s07`); (5) Peta perilaku ***Picky Eater* (`≥ 30 jenis`)** vs ***Problem Feeder* (`< 20 jenis`, tolak 1 kategori/warna/tekstur utuh, atau mual saat melihat makanan baru)** (`s08`–`s09`). |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik`. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene via **HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia, `Putri - Soft & Friendly`)** + word timestamps → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp VO → (3) Bangun komposisi HyperFrames sinkron tiap kata. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*), atau **Canvas 2D / CSS 3D**. |
| **Tipografi** | **Fredoka** (`600–700`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label grafik & sitasi mikro `24–26px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Pembuka & Penutup** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Jadwal Jeda, Pemulihan & Picky Eater** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Grazing, Susu Berlebih & Problem Feeder** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Kenyang Semu, Pengurangan Bertahap & Highlight** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Bejana & Struktur Data** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Larangan Susu Sapi < 12 Bulan** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Permukaan** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa merek komersial (botol/kotak susu/biskuit 100% polos geometris), tanpa *left-border stripe*, dan nol pita peringatan medis di layar.**

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` (`s01`, `s10`), `illo-bowl.svg` (`s01`), `illo-abacus.svg` (`s05`, `s07`), `illo-heart.svg` (`s06`), `illo-sprout.svg` (`s07`), `illo-journal.svg` (`s10`).
- **Aset Flat-Vector SVG Kustom (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `puzzle-clock-09-12.svg`: Rel jam pagi `09.00 (2 biskuit polos)` → `10.00 (1 kotak susu polos)` → `11.00 (buah potong)` → `12.00 (mangkuk nasi · 2 sendok)` dengan indikator lambung belum pernah kosong (`s01`).
  2. `hunger-satiety-waves.svg`: Grafik 3 zona horizontal (`Zona lapar sehat`, `Zona kenyang semu`, `Zona kenyang puas`) membandingkan kurva zig-zag Coral (*grazing*) vs kurva Teal jeda bersih `2–3 jam` + tetes air putih (`s02`).
  3. `stomach-vessels-iron.svg`: Bejana lambung batita terisi cairan susu dari `4–5 botol` menekan ruang makanan padat + 3 domino (`Perut penuh cairan` → `Penyerapan zat besi terganggu` → `Risiko anemia defisiensi besi / ADB`) (`s03`).
  4. `milk-gate-under-12m.svg`: Gerbang tegas usia `< 12 bulan`, kiri gelas susu sapi utuh dicoret Alert Crimson (`0 mL susu sapi utuh · Risiko iritasi usus & beban ginjal`), kanan kartu Teal (`ASI / formula bayi sesuai dokter + MPASI mulai 6 bulan`) (`s04`).
  5. `milk-ruler-over-12m.svg`: Penggaris horizontal `0 → 800 mL` untuk usia `≥ 12 bulan` menampilkan 3 bilah tumbuh presisi (`ESPGHAN: < 500 mL/hari`, `IDAI: 500–600 mL/hari`, `AAP / RWJF-HER: ~473–710 mL/hari`) + kartu Navy `WHO (2023): Nol susu berpemanis & berperisa` (`s05`).
  6. `signal-rebound-wave.svg`: Gelombang sinyal lapar yang memantul kembali cerah Star Yellow & Teal + lencana `Uji klinis Recipe 4 Success (Nix et al., 2021)` (`s06`).
  7. `milk-stepdown-calc.svg`: Anak tangga penurunan bertahap `−50 sampai −100 mL / beberapa hari` + 2 chip interaktif (`Kalkulator jarak makan` & `Kalkulator batas susu`) (`s07`).
  8. `picky-eater-profile.svg`: Kartu profil Teal **`Picky Eater`** dengan counter `≥ 30 jenis makanan`, ikon tiap kelompok pangan tercentang, piring tenang, dan siklus jeda sementara kembali diterima (`s08`).
  9. `problem-feeder-profile.svg`: Kartu profil Coral **`Problem Feeder`** dengan counter `< 20 jenis makanan`, blok kategori gizi/tekstur/warna dicoret penuh, sinyal panik/mual melihat makanan baru, dan meja makan terpisah (`s09`).
  10. `reflection-and-2-4-bridge.svg`: Kiri kartu `Lembar refleksi awal` sebagai bekal catatan diskusi bersama dokter; kanan kartu jembatan **`Panduan interaktif Lesson 2.4`** dengan 6 chip kondisi medis samar (`s10`).
- **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `Clock`, `Droplets`, `Ban`, `Ruler`, `Heart`, `Calculator`, `CheckCircle2`, `AlertCircle`, `ClipboardList`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **grazing** | **GREI-zing** | Jelas dan santai |
| **ASI / MPASI** | **a-es-i / em-pe-a-si** | Alami Indonesia |
| **i-de-a-i** | **i-de-a-i** | Terurai lembut |
| **ESPGHAN** | **ES-pe-gan** | Mengalir jelas dan mantap |
| **WHO** | **we-ha-o** | Ejaan baku Indonesia |
| **Recipe Four Success** | **RE-se-pi for sak-SES** | Jernih, angka `Four` tertulis kata |
| **Picky Eater** | **PI-ki I-ter** | Ringan dan jelas |
| **Problem Feeder** | **PROB-lem FI-der** | Kontras jelas dengan *Picky Eater* |
| **GTM** | **ge-te-em** | Dieja per huruf |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang **hangat, jernih, praktis, dan bebas menyalahkan**. Ringan bercerita pada teka-teki jam 9–12 siang (`s01`), tegas dan terang saat menyebutkan angka batas susu harian (`s04`–`s05`), sangat melegakan saat membahas pemulihan *Recipe Four Success* (`s06`), dan tenang-terstruktur saat membedakan *Picky Eater* vs *Problem Feeder* (`s08`–`s09`).
- **Sapaan Wajib:** **"Bunda dan Ayah"** dan **"si kecil"**.
- **Spesifikasi Generate VO Wajib:** HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia `id`, suara `Putri - Soft & Friendly`), input `videos/l-2-3/vo-script.txt` (**10 paragraf = `s01`–`s10`**), output `public/videos/l-2-3/assets/audio/vo-s01.mp3`..`vo-s10.mp3` + `vo-sXX.transcript.json`.
- **Catatan Intonasi:** *"Speak in warm, clear, conversational Indonesian around 131 words per minute. Open with a relatable storytelling cadence on the 9-to-12 o'clock snack puzzle. Pronounce grazing (GREI-zing), ASI (a-es-i), MPASI (em-pe-a-si), i-de-a-i, ESPGHAN (ES-pe-gan), WHO (we-ha-o), Recipe Four Success (RE-se-pi for sak-SES), Picky Eater (PI-ki I-ter), Problem Feeder (PROB-lem FI-der), and GTM (ge-te-em) smoothly. Articulate all daily milk numbers clearly on scenes four and five, and keep a calm, supportive tone on scenes nine and ten."*
- **Arahan Musik Bed (BGM) & Ducking:** `90 BPM`, F Mayor (*felt piano*, *soft marimba*, gitar akustik, *warm strings pad* masuk pada `s06` saat pemulihan sinyal lapar). Ducking **`-17 dB`** (`data-volume="0.18"`).
- **Katalog SFX Mikro Halus:** `sfx_clock_tick.wav`, `sfx_water_drop.wav`, `sfx_liquid_fill.wav`, `sfx_ruler_snap.wav`, `sfx_chime_warm.wav`, `sfx_wood_tick.wav`, `sfx_soft_whoosh.wav`.

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**520 kata, 10 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-3/vo-script.txt).

### [s01 · 0:00–0:21] Teka-Teki Jam Makan: Jam Sembilan Sampai Jam Dua Belas *(46 kata)*
`[ringan bercerita, ritmis mengikuti jam]`  
**Jam sembilan pagi** biskuit dua keping, **jam sepuluh** susu satu kotak, **jam sebelas** buah potong. Lalu **jam dua belas siang** kita heran kenapa nasinya cuma disentuh **dua sendok**. `[jeda 0.3s]` Bukan karena si kecil tidak butuh makan, tetapi **lambung kecilnya memang tidak pernah sempat kosong** sejak bangun tidur. `[jeda 0.4s]`

### [s02 · 0:21–0:47] Mekanisme Grazing & Jeda Bersih Dua Sampai Tiga Jam *(57 kata)*
`[jernih, informatif]`  
Kebiasaan ngemil terus-menerus di luar jam makan ini disebut **grazing**. Camilan kecil atau minuman berkalori yang masuk sedikit-sedikit membuat lambung balita tidak pernah kosong, sehingga **gelombang lapar alaminya tidak pernah muncul** dan anak terjebak **rasa kenyang semu**. `[jeda 0.3s]` Solusinya sederhana: beri **jeda bersih dua sampai tiga jam** antarjadwal makan dan camilan, dengan **air putih saja** di sela jadwal. `[jeda 0.4s]`

### [s03 · 0:47–1:13] Susu Berlebih & Risiko Anemia Defisiensi Besi *(58 kata)*
`[terstruktur, tegas lembut]`  
Pengganggu kedua yang sering tidak terasa adalah **susu berlebih atau grazing cair**. Saat **empat sampai lima botol susu** habis sehari, lambung yang **penuh cairan** langsung **mematikan nafsu makan padat**. `[jeda 0.3s]` Selain itu, susu sapi murni sangat **rendah zat besi** dan justru **mengganggu penyerapan zat besi** di tubuh, sehingga meningkatkan risiko **anemia defisiensi besi** yang membuat selera makan makin merosot. `[jeda 0.4s]`

### [s04 · 1:13–1:33] Gerbang Usia: Di Bawah Dua Belas Bulan Nol Susu Sapi Utuh *(44 kata)*
`[tegas, ramah, protektif]`  
Aturan usianya sangat tegas, Bunda dan Ayah. Untuk bayi **di bawah dua belas bulan**, **nol susu sapi utuh** sebagai minuman utama karena berisiko memicu **iritasi usus** dan **membebani ginjal**. `[jeda 0.3s]` Tetap penuhi dari **ASI atau susu formula bayi** sesuai dokter ditambah **MPASI mulai enam bulan**. `[jeda 0.4s]`

### [s05 · 1:33–1:56] Batas Harian Usia Dua Belas Bulan ke Atas: IDAI, ESPGHAN & WHO 2023 *(51 kata)*
`[artikulasi angka sangat jernih]`  
Untuk batita **dua belas bulan ke atas**, susu cukup menjadi **pelengkap** di luar porsi nasi dan lauk. Panduan **i-de-a-i** membatasi **lima ratus sampai enam ratus mililiter sehari**, **pedoman nutrisi anak Eropa** lebih ketat yaitu **di bawah lima ratus mililiter sehari**, dan **WHO tahun dua ribu dua puluh tiga** tegas melarang **susu berpemanis maupun berperisa**. `[jeda 0.4s]`

### [s06 · 1:56–2:22] Sinyal Lapar Bisa Dilatih Ulang: Uji Klinis Recipe Four Success *(57 kata)*
`[hangat, sangat melegakan]`  
Kalau jadwal di rumah sempat acak atau susu telanjur banyak, **jangan berkecil hati**. Sinyal lapar yang sempat tumpul **tidak rusak permanen** dan tetap bisa **dilatih ulang**. `[jeda 0.3s]` Uji klinis **Recipe Four Success** menunjukkan bahwa beralih ke suasana **makan responsif yang hangat** sambil mengajak batita membantu menyiapkan makanan sederhana dapat **memulihkan regulasi diri** dan kebiasaan makannya dalam **hitungan minggu**. `[jeda 0.4s]`

### [s07 · 2:22–2:45] Turunkan Susu Bertahap & Kalkulator di Halaman Ini *(50 kata)*
`[praktis, ringan]`  
Untuk menurunkan susu yang telanjur berlebih, **tidak perlu dipangkas drastis dalam semalam**. Kurangi bertahap sekitar **lima puluh sampai seratus mililiter** setiap beberapa hari agar lambung dan emosi si kecil nyaman beradaptasi. `[jeda 0.3s]` Bunda dan Ayah bisa langsung menghitung takaran hariannya lewat **kalkulator jarak makan** dan **kalkulator batas susu** di halaman ini. `[jeda 0.4s]`

### [s08 · 2:45–3:10] Peta Perilaku Makan: Ciri Picky Eater Wajar *(56 kata)*
`[jernih, terstruktur]`  
Setelah jeda lapar dan takaran susu tertata, bagaimana membedakan pilih-pilih wajar dengan pola yang butuh pendampingan khusus? Anak **Picky Eater** umumnya masih mau makan sekitar **tiga puluh jenis makanan atau lebih**, masih menerima **minimal satu jenis dari setiap kelompok makanan**, **tetap tenang** melihat makanan baru di piring, dan mau menerima lagi menu favorit setelah dijeda sementara. `[jeda 0.4s]`

### [s09 · 3:10–3:33] Peta Perilaku Makan: Ciri Problem Feeder *(51 kata)*
`[waspada tenang, jelas]`  
Berbeda dengan **Problem Feeder**, daftar makanan amannya menyusut **di bawah dua puluh jenis** dan jarang kembali setelah ditolak. Si kecil bisa **menolak satu kelompok gizi, satu tekstur, atau satu warna secara utuh**, tampak panik, menangis hebat, atau bahkan **mual hanya saat melihat makanan baru**, dan hampir selalu **makan terpisah dari keluarga**. `[jeda 0.4s]`

### [s10 · 3:33–3:58] Lembar Refleksi untuk Diskusi Dokter & Jembatan ke Lesson 2.4 *(50 kata)*
`[tenang, hangat, mengarahkan ke panduan 2.4]`  
Bila ciri **Problem Feeder berat** tadi banyak terasa cocok di rumah, **lembar refleksi di bawah** siap menjadi **bekal catatan rapi untuk diskusi bersama dokter**. `[jeda 0.3s]` Setelah menuntaskan tiga fondasi pemicu harian, mari lanjut ke **panduan interaktif Lesson dua titik empat** untuk mengecek **enam kondisi medis samar** yang sering menyamar menjadi **GTM**. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan):**  
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Deep Slate `#45557A` → `s04` Off-white `#F6F7F4` → `s05` Navy `#1A2744` → `s06` Color-block Deep Teal `#0E7C64` → `s07` Color-block Warm Yellow `#FFF2C7` → `s08` Off-white `#F6F7F4` → `s09` Color-block Kidomido Red `#E5483F` → `s10` Deep Navy `#0F1A30`.

### Scene `s01` · Teka-Teki Jam Makan: Jam Sembilan Sampai Jam Dua Belas
- **Timing & Act:** `0:00–0:21` (`21s` · frame `0–630`) · **Act 1: Grazing & Sinyal Lapar** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual glow (Coral kiri, Teal kanan) + teks hantu `"12:00"`.
- **Komposisi & Visual Hero (`puzzle-clock-09-12.svg`):** Micro-tag `MODUL 2 · 2.3` + `logo-mark.svg`. Rel jam horizontal 4 simpul (`09.00 · 2 biskuit` → `10.00 · 1 kotak susu` → `11.00 · buah potong` → `12.00 · nasi 2 sendok`) dengan bar indikator lambung tetap penuh di bawahnya.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Jam sembilan pagi biskuit dua keping, jam sepuluh susu satu kotak, jam sebelas buah potong"` (`0:00.8`–`0:07.5`) → 3 simpul jam menyala berurutan; bar lambung terus naik terisi.
  - `Saat VO: "jam dua belas siang kita heran kenapa nasinya cuma disentuh dua sendok"` (`0:08.5`) → `illo-bowl.svg` tergeser dengan badge `2 sendok`.
  - `Saat VO: "lambung kecilnya memang tidak pernah sempat kosong sejak bangun tidur"` (`0:15.2`) → Pill Star Yellow bawah mengunci `"Lambung belum sempat kosong"`.
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan mengikuti jam. **Transisi keluar (`0:20.2–0:21.0`):** Garis rel jam memanjang menjadi sumbu X grafik gelombang di Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + muted pluck `0.18`; 4× `sfx_clock_tick`; `sfx_soft_whoosh`.

### Scene `s02` · Mekanisme Grazing & Jeda Bersih Dua Sampai Tiga Jam
- **Timing & Act:** `0:21–0:47` (`26s` · frame `630–1.410`) · **Act 1** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + 3 pita zona horizontal (`Zona lapar sehat` `#D5F1E8`, `Zona kenyang semu` `#FFF2C7`, `Zona kenyang puas` `#E8EBF2`) + teks hantu `"GRAZING"`.
- **Komposisi & Visual Hero (`hunger-satiety-waves.svg`):** Slab pill Kidomido Red `"Grazing memicu kenyang semu"`. Tengah: grafik gelombang hidup, membandingkan kurva zig-zag Coral putus-putus terjebak di zona tengah vs kurva Teal solid naik ke puncak lapar. Bawah: pill Teal `"Jeda bersih 2–3 jam · Air putih saja di sela jadwal"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Kebiasaan ngemil terus-menerus di luar jam makan ini disebut grazing"` (`0:22.0`) → Kurva zig-zag Coral tergambar di zona tengah.
  - `Saat VO: "gelombang lapar alaminya tidak pernah muncul dan anak terjebak rasa kenyang semu"` (`0:31.0`) → Badge `"Kenyang semu"` berdenyut kuning.
  - `Saat VO: "beri jeda bersih dua sampai tiga jam antarjadwal makan dan camilan, dengan air putih saja di sela jadwal"` (`0:38.2`) → Kurva Teal tergambar penuh + tetes air putih menyala + pill Teal bawah pop-in.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al. (2019); IDAI (2015); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan mengikuti kurva. **Transisi keluar (`0:46.2–0:47.0`):** Tirai cair vertikal membuka Deep Slate `s03`.
- **Cue Musik & SFX:** `sfx_water_drop`; `sfx_soft_whoosh`.

### Scene `s03` · Susu Berlebih & Risiko Anemia Defisiensi Besi
- **Timing & Act:** `0:47–1:13` (`26s` · frame `1.410–2.190`) · **Act 2: Susu Berlebih & Batas Aman Usia** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Slate `#45557A` + aura Coral di balik bejana + teks hantu `"ZAT BESI"`.
- **Komposisi & Visual Hero (`stomach-vessels-iron.svg`):** Slab pill Star Yellow (teks Navy) `"Susu berlebih (grazing cair) & zat besi"`. Kiri: bejana lambung terisi `4–5 botol` cairan krem menekan strip nasi. Kanan: 3 kartu domino putih vertikal (`01 Perut penuh cairan → nafsu makan padat padam`, `02 Susu sapi rendah zat besi & ganggu penyerapan zat besi`, `03 Risiko anemia defisiensi besi (ADB) → selera makin turun`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "empat sampai lima botol susu habis sehari, lambung yang penuh cairan langsung mematikan nafsu makan padat"` (`0:51.5`) → Level cairan naik memenuhi bejana; Domino `01` menyala.
  - `Saat VO: "susu sapi murni sangat rendah zat besi dan justru mengganggu penyerapan zat besi di tubuh"` (`0:59.5`) → Domino `02` menyala dengan ikon penghambat absorpsi besi (`CDC, 2026`).
  - `Saat VO: "anemia defisiensi besi yang membuat selera makan makin merosot"` (`1:06.5`) → Domino `03` menyala Crimson (`IDAI, 2016`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC Cow's Milk & Milk Alternatives (2026); IDAI (2016)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.025`. **Transisi keluar (`1:12.2–1:13.0`):** Sliding wipe terang membuka Off-white `s04`.
- **Cue Musik & SFX:** `sfx_liquid_fill`; 3× `sfx_wood_tick`; `sfx_soft_whoosh`.

### Scene `s04` · Gerbang Usia: Di Bawah Dua Belas Bulan Nol Susu Sapi Utuh
- **Timing & Act:** `1:13–1:33` (`20s` · frame `2.190–2.790`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + dual wash Crimson tint kiri & Teal tint kanan + teks hantu `"< 12 BLN"`.
- **Komposisi & Visual Hero (`milk-gate-under-12m.svg`):** Slab pill Alert Crimson `"Aturan tegas bayi di bawah 12 bulan"`. Split 2 kartu besar (`rx: 24px`, tanpa left-border stripe):
  - **Kartu Kiri (Border Crimson `#D93B3B`):** Gelas susu sapi utuh polos dicoret tebal: **`0 mL susu sapi utuh`** + 2 pill risiko (`Iritasi usus`, `Membebani ginjal bayi`).
  - **Kartu Kanan (Border Teal `#12977A`):** **`ASI atau susu formula bayi`** *(sesuai dokter)* + **`MPASI mulai 6 bulan`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "di bawah dua belas bulan, nol susu sapi utuh sebagai minuman utama karena berisiko memicu iritasi usus dan membebani ginjal"` (`1:15.8`) → Kartu Kiri + palang silang Crimson + 2 pill risiko menyala tegas.
  - `Saat VO: "ASI atau susu formula bayi sesuai dokter ditambah MPASI mulai enam bulan"` (`1:25.2`) → Kartu Kanan Teal menyala hangat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: CDC Cow's Milk & Milk Alternatives (2026); IDAI (2015)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`1:32.2–1:33.0`):** Garis pemisah tengah berputar menjadi penggaris horizontal di panggung Navy `s05`.
- **Cue Musik & SFX:** `sfx_wood_tick` × 2; `sfx_soft_whoosh`.

### Scene `s05` · Batas Harian Usia Dua Belas Bulan ke Atas: IDAI, ESPGHAN & WHO 2023
- **Timing & Act:** `1:33–1:56` (`23s` · frame `2.790–3.480`) · **Act 2** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):** Navy `#1A2744` + garis penggaris vertikal halus + teks hantu `"500–600 mL"`.
- **Komposisi & Visual Hero (`milk-ruler-over-12m.svg`):** Slab pill Teal `"Usia ≥ 12 bulan · Susu pelengkap (bukan penukar nasi)"` + `illo-abacus.svg` mini.
  - **Atas (Penggaris `0 → 800 mL` · `tabular-nums`):**
    - Bilah 1 (Star Yellow): **`IDAI (2015)`** → **`500–600 mL / hari`**
    - Bilah 2 (Teal `#12977A`): **`ESPGHAN (2014)`** → **`< 500 mL / hari`**
    - Bilah mikro pendamping (Slate): **`AAP / RWJF-HER (2019)`** → **`~473–710 mL / hari`**
  - **Bawah (Kartu Putih border Coral):** **`WHO (2023)`** → **`Tegas melarang susu berpemanis & berperisa`** *(tanpa angka mL baku)*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "i-de-a-i membatasi lima ratus sampai enam ratus mililiter sehari"` (`1:39.2`) → Bilah IDAI `500–600 mL` tumbuh tajam + `sfx_ruler_snap`.
  - `Saat VO: "pedoman nutrisi anak Eropa lebih ketat yaitu di bawah lima ratus mililiter sehari"` (`1:44.2`) → Bilah ESPGHAN `< 500 mL` tumbuh tajam + `sfx_ruler_snap`.
  - `Saat VO: "WHO tahun dua ribu dua puluh tiga tegas melarang susu berpemanis maupun berperisa"` (`1:49.0`) → Kartu WHO bawah menyala dengan ikon palang gula/perisa.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015); NASEM (2020: ESPGHAN 2014, RWJF-HER/AAP 2019); WHO (2023)` (`Poppins 22px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal mengikuti penggaris → kartu WHO. **Transisi keluar (`1:55.2–1:56.0`):** Bilah Teal mengembang penuh menjadi Deep Teal `s06`.
- **Cue Musik & SFX:** 3× `sfx_ruler_snap`; `sfx_soft_whoosh`.

### Scene `s06` · Sinyal Lapar Bisa Dilatih Ulang: Uji Klinis Recipe Four Success
- **Timing & Act:** `1:56–2:22` (`26s` · frame `3.480–4.260`) · **Act 3: Pemulihan & Pengurangan Bertahap** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Teal `#0E7C64` + aura cahaya `#12977A` + teks hantu `"BISA PULIH"`.
- **Komposisi & Visual Hero (`signal-rebound-wave.svg`):** Slab pill Star Yellow (teks Navy) + `illo-heart.svg`: `"Sinyal lapar bisa dilatih ulang"`. Tengah: gelombang sinyal yang memantul cerah utuh + 2 kartu putih (`Makan responsif yang hangat` & `Libatkan batita di dapur: cuci buah, aduk telur`) + lencana bukti **`Uji klinis Recipe 4 Success (Nix et al., Pediatrics 2021)`**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tidak rusak permanen dan tetap bisa dilatih ulang"` (`2:01.5`) → Gelombang memantul cerah Star Yellow & putih utuh.
  - `Saat VO: "Uji klinis Recipe Four Success menunjukkan bahwa beralih ke suasana makan responsif yang hangat sambil mengajak batita membantu menyiapkan makanan sederhana"` (`2:06.5`) → Lencana *Recipe 4 Success* & 2 kartu putih pop-in berurutan.
  - `Saat VO: "memulihkan regulasi diri dan kebiasaan makannya dalam hitungan minggu"` (`2:16.5`) → Badge `"Pulih dalam hitungan minggu"` menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Pérez-Escamilla et al. (2021); Nix et al., Pediatrics (2021, RCT Recipe 4 Success, n = 73)` (`Poppins 22px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Push-in lembut `scale: 1.00 → 1.03`. **Transisi keluar (`2:21.2–2:22.0`):** Sun wipe cerah membuka Warm Yellow `s07`.
- **Cue Musik & SFX:** *Warm strings pad* masuk; `sfx_chime_warm`; `sfx_soft_whoosh`.

### Scene `s07` · Turunkan Susu Bertahap & Kalkulator di Halaman Ini
- **Timing & Act:** `2:22–2:45` (`23s` · frame `4.260–4.950`) · **Act 3** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Color-block Warm Yellow `#FFF2C7` + dot-grid Star Yellow (`opacity 0.24`) + teks hantu `"BERTAHAP"`.
- **Komposisi & Visual Hero (`milk-stepdown-calc.svg`):** Slab pill Navy + `illo-sprout.svg`: `"Turunkan susu perlahan tanpa drama"`. Kiri: anak tangga penurunan nyaman **`−50 sampai −100 mL`** setiap beberapa hari (contoh visual polos `850 → 750 → 650 → 550 mL`). Kanan: 2 kartu fitur interaktif putih + `illo-abacus.svg`: **`Kalkulator jarak makan`** & **`Kalkulator batas susu`**. *(Nol pengulangan teks "3× makan utama + 2× camilan + air putih"; sudah tuntas di `s02`.)*
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Kurangi bertahap sekitar lima puluh sampai seratus mililiter setiap beberapa hari"` (`2:27.5`) → Tangga penurunan `−50 s.d. −100 mL` teranimasi turun lembut satu per satu.
  - `Saat VO: "kalkulator jarak makan dan kalkulator batas susu di halaman ini"` (`2:37.5`) → Kedua kartu kalkulator pop-in dengan ikon berdenyut.
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`2:44.2–2:45.0`):** Card-flip bersih ke kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** `sfx_wood_tick` × 3; `sfx_soft_whoosh`.

### Scene `s08` · Peta Perilaku Makan: Ciri *Picky Eater* Wajar
- **Timing & Act:** `2:45–3:10` (`25s` · frame `4.950–5.700`) · **Act 4: Picky Eater vs Problem Feeder** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + halo lembut Teal tint `#D5F1E8` + teks hantu `"≥ 30 JENIS"`.
- **Komposisi & Visual Hero (`picky-eater-profile.svg`):** Slab pill Teal `"Picky Eater · Pilih-pilih wajar"`. Tengah: kartu lebar putih border Teal berisi angka besar `Fredoka 700 tabular-nums`: **`≥ 30 jenis makanan`** + 3 chip tercentang Teal (`Minimal 1 jenis tiap kelompok makanan`, `Tetap tenang melihat makanan baru di piring`, `Mau menerima lagi menu favorit setelah jeda sementara`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Anak Picky Eater umumnya masih mau makan sekitar tiga puluh jenis makanan atau lebih"` (`2:52.2`) → Counter `0 → ≥ 30 jenis` menyala Teal.
  - `Saat VO: "minimal satu jenis dari setiap kelompok makanan, tetap tenang melihat makanan baru di piring, dan mau menerima lagi menu favorit setelah dijeda sementara"` (`2:58.5`) → 3 chip ciri tercentang berurutan (`stagger 0.35s`).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Adaptasi edukasi SOS Approach to Feeding (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `x: +10px → -10px`. **Transisi keluar (`3:09.2–3:10.0`):** Horizontal split swipe Coral membuka panggung kontras Kidomido Red `s09`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_soft_whoosh`.

### Scene `s09` · Peta Perilaku Makan: Ciri *Problem Feeder*
- **Timing & Act:** `3:10–3:33` (`23s` · frame `5.700–6.390`) · **Act 4** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Color-block Kidomido Red `#E5483F` + garis diagonal halus putih (`opacity 0.08`) + teks hantu `"< 20 JENIS"`.
- **Komposisi & Visual Hero (`problem-feeder-profile.svg`):** Slab pill Navy `"Problem Feeder · Perlu pendampingan khusus"`. Tengah: kartu putih bersih kontras tinggi dengan angka besar Crimson **`< 20 jenis makanan`** (`Jarang kembali setelah ditolak`) + 3 chip waspada (`Menolak 1 kelompok gizi, tekstur, atau warna utuh`, `Panik, menangis hebat, atau mual saat melihat makanan baru`, `Hampir selalu makan terpisah dari keluarga`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Problem Feeder, daftar makanan amannya menyusut di bawah dua puluh jenis"` (`3:11.2`) → Counter turun tajam ke `< 20 jenis`.
  - `Saat VO: "menolak satu kelompok gizi, satu tekstur, atau satu warna secara utuh"` (`3:17.5`) → Chip 1 pop-in dengan blok kategori dicoret.
  - `Saat VO: "panik, menangis hebat, atau bahkan mual hanya saat melihat makanan baru, dan hampir selalu makan terpisah dari keluarga"` (`3:23.0`) → Chip 2 & 3 pop-in tegas.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Adaptasi edukasi SOS Approach to Feeding (2026)` (`Poppins 24px`, `#FFFFFF`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift mantap `scale: 1.00 → 1.02`. **Transisi keluar (`3:32.2–3:33.0`):** 3D flip (`rotateY 0 → 180deg`) membuka Deep Navy `s10`.
- **Cue Musik & SFX:** 3× `sfx_wood_tick`; `sfx_soft_whoosh`.

### Scene `s10` · Lembar Refleksi untuk Diskusi Dokter & Jembatan ke Lesson 2.4
- **Timing & Act:** `3:33–3:58` (`25s` · frame `6.390–7.140`) · **Act 4** · Beat 3 (Bekal Diskusi & Preview 2.4).
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual radial glow Teal & Star Yellow + teks hantu `"NEXT 2.4"`.
- **Komposisi & Visual Hero (`reflection-and-2-4-bridge.svg`):** Pojok kanan atas `logo-mark.svg`. Tengah: 2 kartu sejajar (`770×460px`, `rx: 26px`):
  - **Kartu Kiri (Fill `#0E7C64` · `illo-journal.svg`):** `"Lembar refleksi di bawah"` → `"Bekal catatan rapi untuk diskusi bersama dokter"`.
  - **Kartu Kanan (Fill `#1A2744`, border Star Yellow · `Panduan interaktif`):** **`Lesson 2.4 · 6 kondisi medis samar`** (6 chip mini: `Anemia/ADB`, `Alergi susu`, `Sembelit`, `Refluks`, `ISK/fimosis`, `Laringomalasia`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "lembar refleksi di bawah siap menjadi bekal catatan rapi untuk diskusi bersama dokter"` (`3:37.5`) → Kartu Kiri + ikon `illo-journal.svg` menyala hangat.
  - `Saat VO: "panduan interaktif Lesson dua titik empat untuk mengecek enam kondisi medis samar yang sering menyamar menjadi GTM"` (`3:45.8`) → Kartu Kanan menyala Star Yellow + 6 chip kondisi medis pop-in cepat (`stagger 0.12s`); hold bersih `2.5s`.
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil di *end card*.
- **Cue Musik & SFX:** `sfx_chime_warm`; BGM akor resolusi F Mayor swell ke `0.38` di `3:54.0` lalu *fade out* bersih di `3:58.0`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-3`)

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX (`02-03`)? | Sumber Primer |
| :--- | :--- | :--- |
| *Grazing* memicu kenyang semu; jeda bersih `2–3 jam` antarjadwal makan & camilan dengan air putih saja di sela jadwal (`s02`) | 100% cocok | `goday-2019-pfd-consensus`, `idai-2015-gtm`, `satter-sdor` |
| Susu berlebih (*grazing* cair) mematikan nafsu makan padat, rendah zat besi & mengganggu penyerapan zat besi → risiko anemia defisiensi besi / ADB (`s03`) | 100% cocok | `cdc-2026-cows-milk`, `idai-2016-adb` |
| Usia `< 12 bulan`: **nol susu sapi utuh** (risiko iritasi usus & beban ginjal), penuhi ASI / formula bayi sesuai dokter + MPASI mulai `6 bulan` (`s04`) | 100% cocok | `cdc-2026-cows-milk` |
| Usia `≥ 12 bulan`: **IDAI (2015) `500–600 mL/hari`**, **ESPGHAN `< 500 mL/hari`**, **WHO (2023) melarang susu berpemanis/berperisa** (tanpa angka mL baku) (`s05`) | 100% cocok | `idai-2015-gtm`, `nasem-2020-feeding`, `who-2023-cf` |
| Sinyal lapar bisa dilatih ulang lewat makan responsif hangat & libatkan batita di dapur (**RCT *Recipe Four Success***) + kurangi bertahap `50–100 mL` setiap beberapa hari (`s06`–`s07`) | 100% cocok | `perez-escamilla-2021-rf-guidelines`, `nix-2021-recipe-4-success` |
| Beda ***Picky Eater*** (`≥ 30 jenis`, terima ≥ 1 tiap kelompok, tenang melihat makanan baru) vs ***Problem Feeder*** (`< 20 jenis`, tolak 1 kategori/tekstur/warna utuh, panik/mual melihat makanan baru) (`s08`–`s09`) | 100% cocok | `sos-picky-vs-problem-feeder` |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-3`)
1. **Dilarang** mengklaim WHO (2023) menetapkan batas mL susu baku; wajib tegas bahwa WHO melarang susu berpemanis maupun berperisa.
2. **Dilarang** mengulang kalimat jadwal `"3× makan utama + 2× camilan + air putih sela"` di `s07` (cukup 1 kali di `s02`).
3. **Dilarang** membocorkan 4 domain PFD di video `l-2-3` (disimpan untuk bacaan MDX `2.3` & Lesson `5.3`).
4. **Dilarang** menempatkan kalimat peringatan medis batas layanan dokter maupun blok daftar 3 tanda ke dokter + batas 2 minggu di akhir video (hak eksklusif `l-5-1`).
5. **Dilarang** menampilkan merek komersial, maskot, wajah manusia, emoji, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-3.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow tipis di kiri bawah, dan angka hantu `"500–600"` (`opacity 0.07`).
- **Zona Kiri (`x: 110..990`):**
  - Micro-tag pill Teal: `MODUL 2 · 2.3`
  - Judul utama (`Fredoka 700 · 88px`, sentence case): `"Sinyal lapar"` (`#FFFFFF`) / `"& batas susu"` (`#FCBF10`) / `"Stop grazing"` (`#D5F1E8`)
  - Sub-pill bawah (`#D5F1E8`, `#0E7C64`): `"IDAI 500–600 mL · ESPGHAN < 500 mL · Picky vs Problem"`
- **Zona Kanan (`x: 1030..1810`):** Grafik mini gelombang lapar Teal vs zig-zag Coral + bejana susu polos + chip `≥ 30 vs < 20 jenis`. `logo-mark.svg` di pojok kanan atas. Nol wajah manusia, nol merek komersial, nol maskot, nol emoji.

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-03-sinyal-lapar-susu-perilaku.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Ngemil Sela (Grazing) & Kenyang Semu` | `<Timestamp t="0:21" label="Efek grazing pada gelombang lapar & jeda 2–3 jam" />` | `s02`: Grafik gelombang lapar vs kenyang semu |
| `## 2. Susu Berlebih (Overfeeding Susu) & Batas Aman per Usia` | `<Timestamp t="0:47" label="Susu berlebih, zat besi & batas mL IDAI, ESPGHAN, WHO" />` | `s03`–`s05`: Risiko ADB, gerbang `< 12 bln` & penggaris `≥ 12 bln` |
| `## 3. Sinyal Lapar Dapat Dilatih Ulang` | `<Timestamp t="1:56" label="Pemulihan sinyal lapar (Recipe 4 Success) & kurangi 50–100 mL" />` | `s06`–`s07`: Gelombang pulih & tangga turun bertahap |
| `## 4. Membedakan Pilih-Pilih Wajar vs Pola yang Perlu Bantuan Ahli` | `<Timestamp t="2:45" label="Beda ciri Picky Eater (≥30) vs Problem Feeder (<20)" />` | `s08`–`s09`: Profil perbandingan 2 perilaku |
