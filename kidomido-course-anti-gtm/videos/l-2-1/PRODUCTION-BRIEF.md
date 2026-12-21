# Production Brief · Lesson 2.1: Rasa, Tekstur, Oromotor & Tumbuh Gigi (`l-2-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines` · Palette v1.1 "Teal Kalem")**  
> Dokumen ini memuat spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.1** Kursus Anti-GTM Kidomido. Seluruh isi disinkronkan dengan [02-01-rasa-tekstur-oromotor-gigi.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx) dan menjaga batas kontrak antar-video tanpa membocorkan materi modul berikutnya.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `l-2-1` · Modul 2, Lesson `2.1` (`videos/l-2-1/`: HTML `/videos/l-2-1/index.html`, MP4 `/videos/l-2-1.mp4`, Poster `/videos/l-2-1.jpg`, Captions `/videos/l-2-1.vtt`) |
| **Judul & Subjudul** | **Rasa, Tekstur, Oromotor & Tumbuh Gigi**: *Cek piring, keterampilan mengunyah, perbedaan gagging vs choking, serta kenyamanan gusi dan gigi susu* |
| **Sumber MDX & Evidence** | `content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx` (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `idai-2020-nutrisi-bayi-batita`, `wilson-2021-oral-sensorimotor`, `coulthard-2018-sensory-play`, `coulthard-2009-lumpy-solids-alspac`, `almotairy-2021-food-hardness-chewing`, `ugolini-2025-diet-consistency-crossbite`, `boo-gordillo-2024-nutrition-jaws-pilot`, `aap-healthychildren-2025-teething`, `fda-2024-teething-benzocaine`, `aapd-2025-ecc-policy`) |
| **Target Durasi & Frame** | **3:41** (`221 detik` · `6.630 frame` @ `30 fps`, resolusi `1920×1080`) |
| **Jumlah Kata VO & Ritme** | **482 kata** (`videos/l-2-1/vo-script.txt`), ritme presenter natural **~130,9 WPM** |
| **Jumlah Scene** | **9 Scene** (`s01`–`s09`) dalam 4 Act |
| **Rumah Utama Konsep (`l-2-1`)** | Rasa hambar vs variasi bahan & bumbu aromatik alami rumahan + *messy play* buah matang (tanpa spoiler patokan lemak `30–45%` / kalori yang menjadi milik Lesson `3.3`), beda mengemut vs melepeh & penolakan suapan awal vs menjelang menit ke-20, **naik tekstur sebelum 9–10 bulan tanpa menunggu gigi geraham lengkap + kekuatan gusi bayi + Uji Penyet Dua Jari**, **perbedaan *gagging* (refleks hoek bersuara) vs *choking* (tersedak hening darurat)**, **tumbuh gigi aman + larangan keras benzokain/lidokain/amber + pelurusan mitos demam/diare**, serta cek **bercak putih kapur (karies dini / ECC)** di garis gusi gigi depan atas. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts:** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik`. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene via **HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia, `Putri - Soft & Friendly`)** + word timestamps → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp VO → (3) Bangun komposisi HyperFrames sinkron tiap kata. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*), atau **Canvas 2D / CSS 3D**. |
| **Tipografi** | **Fredoka** (`600–700`, *sentence case* untuk judul/kartu ≥ 4 kata, ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata, `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–26px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & Kebiasaan Sehat** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Tantangan & Perilaku Makan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Sorotan Rempah, Naik Tekstur & Highlight** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Info Sekunder & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Larangan Keras & Tersedak Darurat** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Permukaan** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri (*left-border stripe*), nol merek komersial, dan nol pita peringatan medis di layar.**

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` (`s01`, `s09`), `illo-bowl.svg` (`s01`, `s02`), `illo-heart.svg` (`s05`), `illo-video.svg` (`s09`).
- **Aset Flat-Vector SVG Kustom (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `four-plate-zones.svg`: Hub `2.1` ("Cek piring & mulut") dengan 4 simpul kuadran (`Rasa & tekstur`, `Mengunyah`, `Gagging vs choking`, `Gusi & gigi susu`) (`s01`).
  2. `aromatics-messy-play.svg`: Siluet geometris rempah alami dapur (bawang, daun salam, serai, kaldu rumahan) + termometer suhu hangat kuku + nampan potongan buah matang *messy play* (`s02`).
  3. `triage-diemut-dilepeh.svg`: Diagram alur 2 jalur paralel: **Jalur A (`Mengemut / pocketing`)** vs **Jalur B (`Melepeh`)** dilengkapi penanda waktu `Suap ke-1` vs `Menjelang menit ke-20` (`s03`).
  4. `texture-window-pinch.svg`: Garis waktu `6 bln Mulai MPASI` → `< 9–10 bln Makanan bergumpal lunak` + ilustrasi skematik **Uji Penyet Dua Jari** (dua panah penjepit bulat menekan kubus lunak tim lembek, tahu kukus, pisang matang) + lengkung kekuatan gusi (`s04`).
  5. `chewing-3-benefits.svg`: 3 kartu pilar manfaat mengunyah (buah & sayur beragam, otot rahang terlatih bertahap, plak gigi berkurang) + kapsul penenang lewat 10 bulan (`s05`).
  6. `gagging-vs-choking-split.svg`: Split kontras tinggi kiri Teal (`Gagging / refleks hoek · Bersuara · Melindungi jalan napas`) vs kanan Alert Crimson (`Choking / tersedak · Hening · Kondisi darurat`) dengan gelombang suara vs garis hening datar (`s06`).
  7. `teething-safe-kit.svg`: Milestone `6–10 bln`, cincin *teether* karet padat dingin kulkas, kain lembap bersih dingin, lencana silang es batu `"Bukan benda beku keras"`, dan gelombang pijat lembut gusi (`s07`).
  8. `crimson-ban-teething.svg`: Tube gel polos & kalung manik dicoret palang Alert Crimson (`Benzokain`, `Lidokain topikal`, `Kalung amber / manik`) + banner Navy `"Tumbuh gigi ≠ demam tinggi atau diare"` (`s08`).
  9. `white-spot-ecc-bridge.svg`: Pembesaran skematik garis gusi gigi depan atas menyorot **bercak putih kapur** (`Tanda awal karies dini / ECC`) + kartu jembatan menuju Lesson 2.2 (`s09`).
- **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `Utensils`, `Thermometer`, `Search`, `Clock`, `Check`, `Volume2`, `VolumeX`, `ShieldCheck`, `ShieldAlert`, `Ban`, `Sparkles`, `Stethoscope`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis di VO | Pelafalan Panduan (Bahasa Indonesia / HeyGen Orca, Putri) | Catatan |
| :--- | :--- | :--- |
| **MPASI** | **em-pe-a-si** | Jelas per huruf |
| **messy play** | **ME-si plei** | Hangat dan ceria |
| **pocketing** | **PO-ke-ting** | Santai setelah *"mengemut atau"* |
| **gagging** | **GE-ging** | Jelas, diikuti *"atau refleks hoek"* |
| **hoek** | **ho-ek** | Natural Bahasa Indonesia |
| **choking** | **CO-king** | Tegas, diikuti *"atau tersedak"* |
| **teether** | **TI-ther** | Lembut pada bunyi *th* |
| **benzokain / lidokain** | **ben-zo-KA-in / li-do-KA-in** | Tegas dan protektif |
| **amber** | **AM-ber** | Natural |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang **hangat, tajam, praktis, dan menenangkan**. Langsung membuka dengan observasi konkret suapan pertama, tegas-protektif pada perbedaan *gagging* vs *choking* (`s06`) serta larangan benzokain/lidokain (`s08`), dan merangkul hangat bagi orang tua yang anaknya sudah lewat 10 bulan (`s05`).
- **Sapaan Wajib:** **"Bunda dan Ayah"** / **"orang tua"** dan **"si kecil"**.
- **Spesifikasi Generate VO Wajib:** HeyGen TTS (`hf-media`, engine `Orca`, Bahasa Indonesia `id`, suara `Putri - Soft & Friendly`), input `videos/l-2-1/vo-script.txt` (**9 paragraf = `s01`–`s09`**), output `public/videos/l-2-1/assets/audio/vo-s01.mp3`..`vo-s09.mp3` + `vo-sXX.transcript.json`.
- **Catatan Intonasi:** *"Speak in warm, conversational Indonesian around 131 words per minute. Open crisply on the first-spoon observation. Pronounce MPASI (em-pe-a-si), messy play (ME-si plei), pocketing (PO-ke-ting), gagging (GE-ging), hoek (ho-ek), choking (CO-king), teether (TI-ther), benzokain (ben-zo-KA-in), lidokain (li-do-KA-in), and amber (AM-ber) smoothly. Keep a reassuring warmth on scene five and a steady, clear protective tone on scenes six and eight without sounding scary."*
- **Arahan Musik Bed (BGM) & Ducking:** `88–92 BPM`, kunci G Mayor (*felt piano*, *muted marimba*, gitar nylon hangat, *upright bass*). Ducking **`-17 dB`** di bawah VO (`data-volume="0.18"`). Perkusi dan marimba mereda penuh saat layar Alert Crimson `s08` (menyisakan *calm low pad* `-19 dB`), lalu kembali hangat di `s09`.
- **Katalog SFX Mikro Halus:** `sfx_soft_whoosh.wav`, `sfx_wood_tick.wav`, `sfx_radar_ping.wav`, `sfx_chime_warm.wav`, `sfx_caution_pulse.wav`.

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan di bawah (tanpa tag `[...]` dan tanda bold `**`) identik 100% karakter-demi-karakter (**482 kata, 9 paragraf**) dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-2-1/vo-script.txt).

### [s01 · 0:00–0:22] Hook Langsung: Penyebabnya Ada di Sendok atau di Mulut *(48 kata)*
`[tajam, langsung, akrab]`  
Saat si kecil langsung **melepeh atau mengemut di suapan pertama**, reaksi spontan kita biasanya mengira dia bosan atau tidak lapar. `[jeda 0.3s]` Padahal sering kali penyebabnya ada **persis di sendok atau di dalam mulutnya**. Di **Lesson dua titik satu**, kita memeriksa **rasa dan tekstur menu**, **keterampilan mengunyah**, hingga **kenyamanan gusinya**. `[jeda 0.4s]`

### [s02 · 0:22–0:50] Rasa Hambar, Bumbu Aromatik Alami & Messy Play *(62 kata)*
`[hangat, praktis di dapur]`  
Pertama, cek **rasa, suhu, dan keakraban tekstur**. Bubur polos yang sama terus-menerus, terlalu panas, atau dingin menggumpal cepat menurunkan selera. `[jeda 0.3s]` Meski membatasi gula dan garam, menu tetap gurih lewat **variasi bahan** dan **bumbu aromatik alami** seperti bawang, daun salam, serai, atau kaldu rumahan. Bila si kecil geli tekstur basah atau licin, ajak **messy play** meremas potongan **buah matang** di luar jam makan. `[jeda 0.4s]`

### [s03 · 0:50–1:17] Beda Mengemut vs Melepeh: Awal Sesi vs Menit Kedua Puluh *(59 kata)*
`[terstruktur, membantu langsung]`  
Kedua, bedakan **mengemut** dengan **melepeh**, serta perhatikan waktunya. Jika baru muncul **menjelang menit kedua puluh** setelah makan cukup banyak, sering kali itu **sinyal kenyang alami** yang cukup diakhiri tenang. `[jeda 0.3s]` Namun bila langsung **dilepeh di suapan pertama**, cek suhu, rasa, tekstur, atau sariawan. Bila mengemut sejak awal, **kecilkan suapan** dan tambah sedikit kuah agar rahang tidak cepat lelah. `[jeda 0.4s]`

### [s04 · 1:17–1:45] Naik Tekstur Sebelum 9–10 Bulan & Uji Penyet Dua Jari *(62 kata)*
`[meluruskan dengan lembut, meyakinkan]`  
Ketiga, **naik tekstur tepat waktu** tanpa menunggu **gigi geraham** tumbuh lengkap. Setelah mulai **MPASI** di usia **enam bulan**, masa **sebelum sembilan sampai sepuluh bulan** adalah waktu tepat mengenalkan **makanan bergumpal lunak**, seperti tim lembek, tahu kukus, atau pisang matang. `[jeda 0.3s]` **Gusi bayi** sudah cukup kuat melumatnya asalkan lulus **Uji Penyet Dua Jari**, yaitu mudah penyet saat ditekan di antara ibu jari dan telunjuk. `[jeda 0.4s]`

### [s05 · 1:45–2:07] Manfaat Mengunyah & Penenang Bila Lewat Sepuluh Bulan *(48 kata)*
`[optimis, lalu hangat merangkul]`  
Belajar **mengunyah tepat waktu** membantu si kecil lebih terbuka pada **buah, sayur, dan menu keluarga**, melatih **otot rahang** bertahap, sekaligus mengurangi sisa makanan lengket pemicu **plak gigi**. `[jeda 0.4s]` Jika usia si kecil sudah lewat **sepuluh bulan**, **jangan panik atau menyalahkan diri sendiri**. Keterampilan mengunyah tetap bisa dilatih naik perlahan. `[jeda 0.4s]`

### [s06 · 2:07–2:32] Perbedaan Gagging (Refleks Hoek) vs Choking (Tersedak) *(56 kata)*
`[jernih, kontras tegas antara aman vs darurat]`  
Saat baru mengenal tekstur bergumpal, orang tua juga perlu membedakan **gagging** dengan **choking**. **Gagging atau refleks hoek** terdengar jelas, anak tampak batuk ringan sambil mendorong makanan ke depan untuk **melindungi jalan napas**; cukup tetap tenang memberi waktu ia mengeluarkannya sendiri. `[jeda 0.4s]` Sebaliknya, **choking atau tersedak** bersifat **hening**, anak tidak bisa bersuara atau batuk, dan merupakan **kondisi darurat**. `[jeda 0.4s]`

### [s07 · 2:32–2:52] Tumbuh Gigi Aman: Teether & Kain Dingin Bersih *(44 kata)*
`[lembut, praktis]`  
Keempat, **kenyamanan tumbuh gigi** yang biasanya mulai muncul di usia **enam sampai sepuluh bulan**. Saat gusi ngilu, tenangkan dengan **teether karet padat dingin** dari kulkas atau **kain lembap bersih dingin**, **bukan benda beku keras**. Pijat lembut gusi dengan **jari bersih** sebelum makan juga membantu. `[jeda 0.4s]`

### [s08 · 2:52–3:17] Larangan Keras Tumbuh Gigi & Meluruskan Mitos Demam *(54 kata)*
`[tempo sedikit melambat, tegas protektif]`  
Perhatikan juga **larangan keras saat tumbuh gigi**: jangan pernah oleskan gel **benzokain** maupun **lidokain topikal** karena berisiko memicu **gangguan oksigen darah fatal**, **kejang**, hingga **gangguan jantung**, dan hindari **kalung amber atau manik**. `[jeda 0.3s]` Ingat, tumbuh gigi **tidak menyebabkan demam tinggi atau diare**; bila muncul demam tinggi, diare, atau gusi bengkak bernanah, segera cek ke dokter. `[jeda 0.4s]`

### [s09 · 3:17–3:41] Bercak Putih Kapur (Karies Dini) & Jembatan ke Lesson 2.2 *(49 kata)*
`[teliti, lalu hangat menyemangati]`  
Terakhir, intip garis gusi **gigi depan atas** si kecil. **Bercak putih kapur** bisa menjadi tanda awal **karies dini** yang membuat ngilu saat mengunyah. `[jeda 0.3s]` Bila isi piring sudah gurih, teksturnya pas, dan gusinya nyaman tetapi drama berlanjut karena **layar** atau **aturan pengasuh**, kita lanjut meluruskannya di **Lesson dua titik dua**. `[musik swell & fade out 1.5s]`

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm · 0 Duplikasi Berurutan):**  
> `s01` Deep Navy `#0F1A30` → `s02` Color-block Warm Yellow `#FFF2C7` → `s03` Navy `#1A2744` → `s04` Off-white `#F6F7F4` → `s05` Color-block Deep Teal `#0E7C64` → `s06` Deep Navy `#0F1A30` (split kanan Alert Crimson) → `s07` Off-white `#F6F7F4` → `s08` Alert Crimson Deep `#B82B2B` → `s09` Deep Navy `#0F1A30`.

### Scene `s01` · Hook Langsung: Penyebabnya Ada di Sendok atau di Mulut
- **Timing & Act:** `0:00–0:22` (`22s` · frame `0–660`) · **Act 1: Cek Piring & Mulut** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual mesh glow (Teal `#12977A` & Star Yellow `#FCBF10`) + teks hantu `"2.1"` (`opacity 0.06`).
- **Komposisi & Visual Hero:** Micro-tag `MODUL 2 · 2.1` + `logo-mark.svg`; `illo-bowl.svg` dan sendok di tengah bertransisi menjadi `four-plate-zones.svg` dengan 4 kuadran (`Rasa & tekstur`, `Mengemut vs melepeh`, `Naik tekstur & mengunyah`, `Kenyamanan gusi & gigi`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "melepeh atau mengemut di suapan pertama"` (`0:01.2`) → Mangkuk & sendok pop-in dengan 2 chip perilaku Coral.
  - `Saat VO: "penyebabnya ada persis di sendok atau di dalam mulutnya"` (`0:09.0`) → Cincin sorotan Star Yellow mengunci sendok.
  - `Saat VO: "rasa dan tekstur menu, keterampilan mengunyah, hingga kenyamanan gusinya"` (`0:14.2`) → 4 kuadran `four-plate-zones.svg` memantul masuk berurutan.
- **Gerak Kamera & Transisi Morfik:** Drift `scale: 1.00 → 1.03`. **Transisi keluar (`0:21.2–0:22.0`):** Kuadran 1 mengembang penuh menjadi Warm Yellow `s02`.
- **Cue Musik & SFX:** Felt piano + marimba `0.18`; `sfx_radar_ping` & `sfx_wood_tick`.

### Scene `s02` · Rasa Hambar, Bumbu Aromatik Alami & Messy Play
- **Timing & Act:** `0:22–0:50` (`28s` · frame `660–1.500`) · **Act 1** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Color-block Warm Yellow `#FFF2C7` + grid arsitektur Star Yellow (`opacity 0.22`) + teks hantu `"RASA"` (`opacity 0.05`).
- **Komposisi & Visual Hero:** Slab pill miring Navy `"01 · Rasa, suhu & keakraban tekstur"`. Split 2 panel putih bersih (`aromatics-messy-play.svg`):
  - **Panel Kiri:** Termometer `Hangat kuku` + blok variasi bahan & **bumbu aromatik alami rumahan** (bawang, daun salam, serai, kaldu rumahan, berlabel `Kiat kuliner rumahan · Tanpa gula-garam berlebih`). *(Nol cincin lemak `30–45%` / kalori; disimpan untuk Lesson 3.3.)*
  - **Panel Kanan:** Mangkuk potongan buah matang + **`Messy play buah matang`** (`Di luar jam makan · Tanpa target dimakan · Coulthard et al., 2018`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Bubur polos yang sama terus-menerus, terlalu panas, atau dingin menggumpal"` (`0:25.2`) → Termometer suhu hangat kuku mengunci di Panel Kiri.
  - `Saat VO: "variasi bahan dan bumbu aromatik alami seperti bawang, daun salam, serai, atau kaldu rumahan"` (`0:33.5`) → 4 ikon rempah rumahan pop-in berurutan.
  - `Saat VO: "messy play meremas potongan buah matang di luar jam makan"` (`0:43.2`) → Panel Kanan menyala Teal dengan ilustrasi buah matang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: RSA UGM (2025); variasi rasa IDAI (2020); rempah: kiat kuliner rumahan; messy play buah: Coulthard et al. (2018)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan kiri → kanan. **Transisi keluar (`0:49.2–0:50.0`):** Iris wipe gelap Navy `#1A2744` membuka `s03`.
- **Cue Musik & SFX:** Gitar nylon hangat masuk; `sfx_wood_tick` pada chip rempah & buah; `sfx_soft_whoosh`.

### Scene `s03` · Beda Mengemut vs Melepeh: Awal Sesi vs Menit Kedua Puluh
- **Timing & Act:** `0:50–1:17` (`27s` · frame `1.500–2.310`) · **Act 2: Mengemut, Tekstur & Oromotor** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Navy `#1A2744` + blueprint grid Teal (`opacity 0.12`) + teks hantu `"2 JALUR"` (`opacity 0.06`).
- **Komposisi & Visual Hero:** Slab pill Star Yellow (teks Navy) `"02 · Bedakan mengemut (pocketing) vs melepeh"`. Tengah: `triage-diemut-dilepeh.svg` (2 kolom paralel + penggaris waktu `Suap ke-1` vs `Menit ke-20`):
  - **Jalur A (Mengemut / pocketing):** `Sejak awal` → `Kecilkan suapan & tambah kuah agar rahang tak lelah`.
  - **Jalur B (Melepeh):** `Suap ke-1` → `Cek suhu, rasa, tekstur, atau sariawan`.
  - **Pita Bawah Teal (`Menjelang menit ke-20 · Setelah makan cukup`):** `"Sinyal kenyang alami · Akhiri dengan tenang"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "menjelang menit kedua puluh setelah makan cukup banyak, sering kali itu sinyal kenyang alami"` (`0:55.5`) → Pita bawah Teal + badge `Menit ke-20` menyala hangat.
  - `Saat VO: "langsung dilepeh di suapan pertama, cek suhu, rasa, tekstur, atau sariawan"` (`1:04.2`) → Kolom kanan + chip `Suap ke-1` menyala.
  - `Saat VO: "mengemut sejak awal, kecilkan suapan dan tambah sedikit kuah"` (`1:10.5`) → Kolom kiri menyala dengan ikon sendok kecil & tetes kuah.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Kiat praktis harian Lesson 2.1 · Wilson et al. (2021)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut antar-kolom. **Transisi keluar (`1:16.2–1:17.0`):** Vertical split wipe membuka Off-white `s04`.
- **Cue Musik & SFX:** `sfx_wood_tick` tiap jalur; `sfx_soft_whoosh`.

### Scene `s04` · Naik Tekstur Sebelum 9–10 Bulan & Uji Penyet Dua Jari
- **Timing & Act:** `1:17–1:45` (`28s` · frame `2.310–3.150`) · **Act 2** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + dot-grid Slate tint + halo Star Yellow di balik zona `< 9–10 bln` + teks hantu `"9–10 BLN"`.
- **Komposisi & Visual Hero:** Slab pill Teal `"03 · Naik tekstur tepat waktu"`. Atas: garis waktu `6 bln Mulai MPASI` → pita Star Yellow `< 9–10 bln · Makanan bergumpal lunak (lumpy solids)`. Bawah: 2 kartu putih (`texture-window-pinch.svg`):
  - **Kartu Kiri:** Micro-tag `UJI PENYET` + judul `"Uji Penyet Dua Jari"` (ilustrasi 2 penanda penjepit menekan tim lembek, tahu kukus, pisang matang).
  - **Kartu Kanan:** Stempel Coral dicoret `"Tunggu gigi geraham lengkap"` → badge Teal `"Gusi bayi sudah cukup kuat melumatnya"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "tanpa menunggu gigi geraham tumbuh lengkap"` (`1:19.8`) → Stempel mitos di kanan muncul lalu dicoret tegas.
  - `Saat VO: "sebelum sembilan sampai sepuluh bulan adalah waktu tepat mengenalkan makanan bergumpal lunak"` (`1:24.8`) → Garis waktu mengunci berkilau di `< 9–10 bln` (`Kohort ALSPAC · Coulthard et al., 2009`).
  - `Saat VO: "Gusi bayi sudah cukup kuat melumatnya asalkan lulus Uji Penyet Dua Jari"` (`1:34.5`) → Animasi 2 penjepit memipihkan kubus tahu & pisang + badge Teal gusi kuat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020); Coulthard et al., Matern Child Nutr 2009 (ALSPAC, n = 7.821)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift kiri → kanan. **Transisi keluar (`1:44.2–1:45.0`):** Badge Teal meluas penuh menjadi Color-block Deep Teal `s05`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada 3 contoh tekstur; `sfx_soft_whoosh`.

### Scene `s05` · Manfaat Mengunyah & Penenang Bila Lewat Sepuluh Bulan
- **Timing & Act:** `1:45–2:07` (`22s` · frame `3.150–3.810`) · **Act 2** · Beat 3.
- **Stage & Layer Permukaan (3 lapis):** Color-block Deep Teal `#0E7C64` + gelombang konsentris `#12977A` + teks hantu `"MENGUNYAH"`.
- **Komposisi & Visual Hero:** Atas: `chewing-3-benefits.svg`, 3 kartu pilar putih sejajar (`Variasi buah, sayur & menu keluarga`, `Otot rahang terlatih bertahap`, `Sisa lengket pemicu plak berkurang`). Bawah: kapsul penenang lebar Warm Yellow `#FFF2C7` + `illo-heart.svg`: `"Sudah lewat 10 bulan? Jangan panik, keterampilan mengunyah tetap bisa dilatih perlahan"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "buah, sayur, dan menu keluarga, melatih otot rahang bertahap, sekaligus mengurangi sisa makanan lengket pemicu plak gigi"` (`1:47.5`–`1:55.5`) → Ketiga pilar pop-in berurutan dengan tag mikro (`Coulthard 2009`, `Almotairy 2021`, `Ugolini 2025`).
  - `Saat VO: "lewat sepuluh bulan, jangan panik atau menyalahkan diri sendiri. Keterampilan mengunyah tetap bisa dilatih naik perlahan"` (`1:57.5`) → Kapsul Warm Yellow bawah + `illo-heart.svg` membesar hangat.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Coulthard et al. (2009); Almotairy et al. (2021); Ugolini et al. (2025); Boo Gordillo et al. (2024)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle pull-down ke kapsul penenang. **Transisi keluar (`2:06.2–2:07.0`):** Soft arc wipe gelap membuka split kontras `s06`.
- **Cue Musik & SFX:** Pad hangat + `sfx_chime_warm` di `1:58.0`; `sfx_soft_whoosh`.

### Scene `s06` · Perbedaan Gagging (Refleks Hoek) vs Choking (Tersedak)
- **Timing & Act:** `2:07–2:32` (`25s` · frame `3.810–4.560`) · **Act 3: Keamanan Menelan & Tumbuh Gigi** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Split kontras tinggi: kiri Deep Navy `#0F1A30` beraksen Teal `#12977A` | kanan Alert Crimson Deep `#B82B2B` dengan garis pembelah vertikal tajam di pusat (`x: 960`).
- **Komposisi & Visual Hero (`gagging-vs-choking-split.svg`):**
  - **Sisi Kiri (Teal · `Gagging / refleks hoek`):** Ikon `Volume2` + animasi gelombang suara aktif + 3 poin putih (`Terdengar jelas · Batuk ringan`, `Lidah dorong makanan ke depan`, `Melindungi jalan napas · Tetap tenang`).
  - **Sisi Kanan (Alert Crimson · `Choking / tersedak`):** Ikon `VolumeX` + garis datar hening + 3 poin putih (`Bersifat hening`, `Tidak bisa bersuara atau batuk`, `Kondisi darurat · Pertolongan pertama`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "membedakan gagging dengan choking"` (`2:09.5`) → Garis pemisah tengah tergambar cepat membelah dua sisi.
  - `Saat VO: "Gagging atau refleks hoek terdengar jelas, anak tampak batuk ringan sambil mendorong makanan ke depan untuk melindungi jalan napas"` (`2:12.2`) → Sisi kiri menyala penuh dengan animasi gelombang suara aktif.
  - `Saat VO: "choking atau tersedak bersifat hening, anak tidak bisa bersuara atau batuk, dan merupakan kondisi darurat"` (`2:23.0`) → Sisi kanan menyala tegas Alert Crimson dengan garis hening datar.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Edukasi keamanan naik tekstur Lesson 2.1 (AAP & IDAI)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap terkendali. **Transisi keluar (`2:31.2–2:32.0`):** Tirai cerah Off-white menyapu dari kiri membuka `s07`.
- **Cue Musik & SFX:** `sfx_wood_tick` di sisi kiri; `sfx_caution_pulse` lembut di sisi kanan; `sfx_soft_whoosh`.

### Scene `s07` · Tumbuh Gigi Aman: Teether & Kain Dingin Bersih
- **Timing & Act:** `2:32–2:52` (`20s` · frame `4.560–5.160`) · **Act 3** · Beat 2.
- **Stage & Layer Permukaan (3 lapis):** Off-white `#F6F7F4` + halo lembut Teal tint `#D5F1E8` + teks hantu `"6–10 BLN"`.
- **Komposisi & Visual Hero:** Slab pill Teal `"04 · Kenyamanan tumbuh gigi aman"` + chip kuning `6–10 bulan`. Tengah: `teething-safe-kit.svg` menampilkan 3 kartu putih sejajar (`Teether karet padat dingin kulkas`, `Kain lembap bersih dingin`, `Pijat lembut gusi jari bersih`) + lencana Coral dicoret `"Bukan benda beku keras"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "usia enam sampai sepuluh bulan"` (`2:35.0`) → Chip kuning `6–10 bulan` pop-in.
  - `Saat VO: "teether karet padat dingin dari kulkas atau kain lembap bersih dingin, bukan benda beku keras"` (`2:38.5`) → Kartu 1 & 2 tercentang Teal; lencana silang es batu mengunci tegas.
  - `Saat VO: "Pijat lembut gusi dengan jari bersih sebelum makan"` (`2:46.8`) → Kartu 3 menyala lembut.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP Section on Oral Health (HealthyChildren.org, 2025) & FDA (2024)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri → kanan. **Transisi keluar (`2:51.2–2:52.0`):** Tirai miring Alert Crimson Deep `#B82B2B` menyapu naik mengunci fokus untuk `s08`.
- **Cue Musik & SFX:** `sfx_wood_tick`; perkusi mereda di `2:51.2`, masuk `sfx_caution_pulse` membuka `s08`.

### Scene `s08` · Larangan Keras Tumbuh Gigi & Meluruskan Mitos Demam
- **Timing & Act:** `2:52–3:17` (`25s` · frame `5.160–5.910`) · **Act 4: Keselamatan Keras & Karies Dini** · Beat 1.
- **Stage & Layer Permukaan (3 lapis):** Alert Crimson Deep `#B82B2B` + grid halus `#D93B3B` (`opacity 0.34`) + teks hantu `"LARANGAN"`.
- **Komposisi & Visual Hero (`crimson-ban-teething.svg`):** Header pill putih teks `#B82B2B`: `"Larangan keras tumbuh gigi · AAP 2025 & FDA 2024"`. Atas: 2 kartu putih berdampingan (`Dilarang: Gel benzokain → Gangguan oksigen darah fatal / methemoglobinemia` & `Dilarang: Lidokain topikal → Kejang & jantung + Kalung amber / manik → Risiko tercekik`). Bawah: banner Navy border Star Yellow `"Tumbuh gigi ≠ demam tinggi atau diare · Jika ada demam tinggi, diare, atau gusi bernanah → segera cek ke dokter"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "jangan pernah oleskan gel benzokain maupun lidokain topikal karena berisiko memicu gangguan oksigen darah fatal, kejang, hingga gangguan jantung"` (`2:54.8`) → Kedua kartu bahaya pop-in dengan palang Crimson tegas.
  - `Saat VO: "hindari kalung amber atau manik"` (`3:04.2`) → Chip kalung manik dicoret merah.
  - `Saat VO: "tumbuh gigi tidak menyebabkan demam tinggi atau diare; bila muncul demam tinggi, diare, atau gusi bengkak bernanah, segera cek ke dokter"` (`3:07.0`) → Banner Navy bawah melesat masuk dengan simbol `≠` Star Yellow besar.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP Section on Oral Health (2025) & U.S. FDA Consumer Updates (2024)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap `scale: 1.00 → 1.015`. **Transisi keluar (`3:16.2–3:17.0`):** 3D flip (`rotateY 0 → 180deg`) membuka Deep Navy `s09`.
- **Cue Musik & SFX:** *Calm low pad* `-19 dB` tanpa perkusi sepanjang `s08`; felt piano kembali di `s09`.

### Scene `s09` · Bercak Putih Kapur (Karies Dini) & Jembatan ke Lesson 2.2
- **Timing & Act:** `3:17–3:41` (`24s` · frame `5.910–6.630`) · **Act 4** · Beat 2 (Penutup & Preview 2.2).
- **Stage & Layer Permukaan (3 lapis):** Deep Navy `#0F1A30` + dual radial glow Teal & Star Yellow + teks hantu `"NEXT 2.2"`.
- **Komposisi & Visual Hero (`white-spot-ecc-bridge.svg`):** Pojok kanan atas `logo-mark.svg`. Kiri (`x: 110..890`): pembesaran skematik garis gusi gigi depan atas menyorot **bercak putih kapur** (`Tanda awal karies dini / ECC · AAPD 2025 · Pemicu ngilu saat mengunyah`). Kanan (`x: 970..1810`): kartu jembatan border Teal + `illo-video.svg` `"Berikutnya · Lesson 2.2: Suasana meja makan, screen time & pola pengasuh"`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `Saat VO: "Bercak putih kapur bisa menjadi tanda awal karies dini yang membuat ngilu saat mengunyah"` (`3:19.5`) → Lensa pembesar gigi depan atas menyala menyorot bercak putih kapur.
  - `Saat VO: "drama berlanjut karena layar atau aturan pengasuh, kita lanjut meluruskannya di Lesson dua titik dua"` (`3:29.0`) → Kartu jembatan Lesson 2.2 menyala Star Yellow; hold bersih `2.5s`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD Policy on Early Childhood Caries (2025)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale: 1.02 → 1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** Resolusi akor G Mayor + `sfx_chime_warm` di `3:36.5`; *fade out* rapi di `3:41`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-1`)

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX (`02-01`)? | Sumber Primer & Catatan Kalibrasi |
| :--- | :--- | :--- |
| Variasi bahan, suhu hangat kuku, bumbu aromatik alami (kiat kuliner rumahan) & *messy play* potongan **buah matang** di luar jam makan (`s02`) | 100% cocok | `rsa-ugm-2025-gtm`, `idai-2020-nutrisi-bayi-batita`, `coulthard-2018-sensory-play` (khusus penerimaan buah) |
| Beda mengemut (*pocketing*) vs melepeh; awal sesi (cek suhu/rasa/tekstur/sariawan) vs menjelang menit ke-20 (sinyal kenyang alami) (`s03`) | 100% cocok | `wilson-2021-oral-sensorimotor` & bagan cepat MDX `02-01` |
| Naik tekstur bergumpal lunak sebelum `9–10 bulan` tanpa menunggu gigi geraham lengkap; gusi bayi cukup kuat; **Uji Penyet Dua Jari**; lewat `10 bulan` tetap bisa dilatih perlahan (`s04`–`s05`) | 100% cocok | `idai-2020-nutrisi-bayi-batita`, `coulthard-2009-lumpy-solids-alspac`, `almotairy-2021-food-hardness-chewing`, `ugolini-2025-diet-consistency-crossbite`, `boo-gordillo-2024-nutrition-jaws-pilot` |
| Beda *gagging* (refleks hoek bersuara melindungi jalan napas) vs *choking* (tersedak hening kondisi darurat) (`s06`) | 100% cocok | Callout keamanan menelan MDX `02-01` |
| Gigi pertama `6–10 bulan`; *teether* karet padat / kain lembap bersih dingin (bukan beku keras) + pijat gusi jari bersih; larangan keras gel benzokain/lidokain & kalung amber; tumbuh gigi bukan penyebab demam tinggi/diare; cek bercak putih kapur (karies dini / ECC) (`s07`–`s09`) | 100% cocok | `aap-healthychildren-2025-teething`, `fda-2024-teething-benzocaine`, `aapd-2025-ecc-policy` |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-1`)
1. **Dilarang** menyebut angka lemak `30–45%` atau patokan kalori di `l-2-1` (hak eksklusif Lesson `3.3`).
2. **Dilarang** mengulang kalimat `"bukan penyakit langka"` (sudah digunakan secara eksklusif di `l-1-1`).
3. **Dilarang** menempatkan kalimat peringatan medis batas layanan dokter maupun blok daftar 4 tanda ke dokter + aturan 2 minggu di akhir video (hak eksklusif `l-5-1`; cukup 1 kalimat organik pada bahasan tumbuh gigi).
4. **Dilarang** membocorkan aturan batas 30 menit (milik Modul 4) atau menampilkan maskot, wajah manusia, emoji, merek komersial, atau *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-1.jpg` · `1920×1080`)
- **Latar:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` di kiri bawah, dan angka hantu `"2.1"` (`opacity 0.08`).
- **Zona Kiri (`x: 110..990`):**
  - Micro-tag pill Teal: `MODUL 2 · 2.1`
  - Judul utama (`Fredoka 700 · 90px`, sentence case): `"Rasa, tekstur"` (`#FCBF10`) / `"& tumbuh gigi"` (`#FFFFFF`) / `"Cek piring & mulut"` (`#D5F1E8`)
  - Sub-pill bawah (`#FDECEC`, `#B82B2B`): `"Uji Penyet Dua Jari · Gagging vs choking · Gigi aman"`
- **Zona Kanan (`x: 1030..1810`):** Kubus lunak "Uji Penyet Dua Jari" + ikon gelombang suara *gagging* vs hening *choking* + tube gel polos dicoret Crimson. `logo-mark.svg` di pojok kanan atas. Nol wajah manusia, nol maskot, nol emoji.

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## 1. Bosan Rasa, Suhu, atau Menu Terlalu Hambar` | `<Timestamp t="0:22" label="Bumbu aromatik alami rumahan & messy play buah" />` | `s02`: Variasi bahan, rempah dapur & *messy play* |
| `## 2. Makanan Diemut (Pocketing) vs Dilepeh` | `<Timestamp t="0:50" label="Beda mengemut vs melepeh: awal sesi vs menit ke-20" />` | `s03`: Bagan 2 jalur cepat |
| `## 3. Kenapa Naik Tekstur Tepat Waktu Penting untuk Mengunyah & Gigi?` | `<Timestamp t="1:17" label="Naik tekstur <9–10 bulan, Uji Penyet Dua Jari & gagging vs choking" />` | `s04`–`s06`: Kekuatan gusi, manfaat & keamanan menelan |
| `## 4. Menenangkan Gusi Tumbuh Gigi dan Menjaga Gigi Susu` | `<Timestamp t="2:32" label="Tumbuh gigi aman, larangan gel benzokain & bercak putih kapur" />` | `s07`–`s09`: *Teether* dingin, Alert Crimson, & ECC |
