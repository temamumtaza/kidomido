# Production Brief · Lesson 2.1: Rasa, Tekstur, Oromotor & Tumbuh Gigi (`l-2-1`)

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video **Lesson 2.1** Kursus Anti-GTM Kidomido (struktur Modul 2: **3 Fondasi Non-Medis Harian `2.1`–`2.3` → 1 Pelajaran Kondisi Kesehatan `2.4`**). Seluruh isi, nada presentasi hangat-praktis, dan kalibrasi ilmiahnya telah disinkronkan 100% dengan `content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.1` · `videos/l-2-1/` (HTML: `/videos/l-2-1/index.html`, MP4: `/videos/l-2-1.mp4`, Poster: `/videos/l-2-1.jpg`, Captions: `/videos/l-2-1.vtt`) |
| **Judul & Subjudul** | **Rasa, Tekstur, Oromotor & Tumbuh Gigi**: *Kenapa si kecil bosan, mengemut, kesulitan mengunyah, atau menolak makan saat tumbuh gigi* |
| **Sumber MDX & Evidence** | `content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx` · 12 sumber terverifikasi (`idai-2015-gtm`, `rsa-ugm-2025-gtm`, `idai-2020-nutrisi-bayi-batita`, `wilson-2021-oral-sensorimotor`, `coulthard-2018-sensory-play`, `coulthard-2009-lumpy-solids-alspac`, `almotairy-2021-food-hardness-chewing`, `ugolini-2025-diet-consistency-crossbite`, `boo-gordillo-2024-nutrition-jaws-pilot`, `aap-healthychildren-2025-teething`, `fda-2024-teething-benzocaine`, `aapd-2025-ecc-policy`) |
| **Target Durasi & Frame** | **4:17** (`257 detik`, `7.710 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **577 kata** (plain text eksak di `videos/l-2-1/vo-script.txt`), ritme presenter natural **~134,7 WPM** (rentang nyaman `130–136 WPM` + jeda antar-scene) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur |
| **Prinsip Narasi vs Visual** | **Presentasi Natural × Visual Detail Seimbang (*Voice Guides, Visual Details*):** VO berperan sebagai pemandu cerita lisan yang hangat, luwes, dan mudah diikuti (bukan membacakan angka tabel, statistik jurnal, atau istilah klinis kaku secara mekanis), sementara layar menyajikan secara bertahap (*progressive reveal* / *spotlight* / *scrubber*) detail lengkap sumber & tahun, angka `30–45%` kalori lemak IDAI, metrik studi `ALSPAC` / `Wilson 2021` / `Coulthard 2018`, mekanisme *methemoglobinemia* (`AAP 2025 & FDA 2024`), dan bagan alur 2 jalur. Layar tetap **bold kinetik, lega, anti-website, dan anti-slide PowerPoint**. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Arc Emosi** | Empati menenangkan (pembuka Modul 2 anti-panik: mulai dari hal terdekat dengan piring & mulut) → Keteraturan praktis (peta 4 hal, lemak sehat `30–45%` IDAI + kiat rempah rumahan, bagan cepat diemut vs dilepeh) → Melegakan & memberdayakan (waktu terbaik naik tekstur sebelum `9–10 bulan` dengan Uji Penyet Dua Jari, 3 manfaat mengunyah, penenang bila terlanjur lewat) → Hangat lalu tegas-protektif (tumbuh gigi aman + kenali bercak putih kapur/ECC pemicu ngilu + rujuk silang Lesson 4.5 & 5.2 → layar Alert Crimson larangan benzokain/lidokain/amber AAP 2025 & FDA 2024) → Siaga terukur (4 tanda kapan ke dokter) → Antusias menuju Lesson 2.2 |
| **Tipografi** | **Fredoka** (`600`–`700`, `public/fonts/Fredoka.woff2`, sentence-case, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka, & slab pill · **Poppins** (`400`–`600`) untuk label kartu, instrumen data, & sitasi mikro (`24–26px`, rasio kontras ≥ 4.5:1) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Ketenangan, Solusi & Kebiasaan Sehat** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Sorotan Tantangan & Perilaku Makan** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Sorotan Lemak Sehat, Naik Tekstur & Highlight** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Info Sekunder, Jalur Alternatif & Sitasi** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Larangan Keras & Tanda Bahaya Klinis** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Kartu Permukaan** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, dan tanpa garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh kartu memakai sudut membulat penuh (`rx: 20–24px`), border keliling seragam (`1.5–2px`) atau permukaan tint penuh, serta header pill/chip melayang. Nol merek komersial di seluruh visual.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg`: watermark sudut kanan-atas pada pembuka (`s01`), penutup (`s10`), & thumbnail poster (`56×56px`, opacity `0.9`).
  - `illo-bowl.svg`: referensi geometri mangkuk MPASI hangat (`s01`, `s03`).
  - `illo-heart.svg`: aksen kehangatan empatik saat penenang bila terlanjur lewat 10 bulan (`s06`).
  - `illo-video.svg`: motif layar kecil untuk kartu jembatan Lesson 2.2 (`s10`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `modul2-roadmap-4.svg`: pita arsitektur Modul 2 menampilkan **3 Fondasi Harian (`2.1`–`2.3` · Teal)** → **1 Kondisi Kesehatan (`2.4` · Slate)** dengan simpul `2.1` bersinar Star Yellow (`s01`).
  2. `four-plate-zones.svg`: peta 4 kartu kuadran simetris mengelilingi hub `2.1` ("Cek piring & mulut") dengan garis konektor radial & sub-tag sumber tiap kuadran (`s02`).
  3. `makro-lemak-dapur.svg`: cincin kalori menyorot **`30–45%` Lemak Sehat** (Star Yellow membesar keluar) + ikon geometris santan, mentega, minyak + blok terpisah **`Kiat kuliner rumahan`** dengan siluet rempah dapur (bawang, daun salam, batang serai, kaldu) + nampan mini potongan buah matang *messy play* (`s03`).
  4. `triage-diemut-dilepeh.svg`: diagram alur cepat 2 jalur paralel identik dengan MDX: **Jalur A Navy (`Diemut / pocketing`)** vs **Jalur B Teal (`Dilepeh`)** masing-masing 3 simpul langkah dengan spotlight progresif (`s04`).
  5. `texture-window-pinch.svg`: garis waktu usia (`6 bln Mulai MPASI` → **`< 9–10 bln Waktu terbaik bergumpal lunak`** vs `≥ 10 bln` anotasi risiko ALSPAC) + ilustrasi skematik geometris **"Uji Penyet Dua Jari"** (dua panah penjepit bulat menekan kubus lunak tim lembek, tahu kukus, pisang matang, tanpa gambar tangan/wajah realistis) + busur kekuatan gusi (`s05`).
  6. `chewing-3-benefits.svg`: 3 pilar manfaat mengunyah tepat waktu (piring sayur-buah beragam, gelombang otot rahang bertahap, ikon gigi bersih bebas plak) + lencana pelindung refleks hoek ringan vs tersedak senyap + kapsul penenang `"Lewat 10 bln? Bukan vonis permanen"` (`s06`).
  7. `teething-ecc-kit.svg`: paket ganda: sisi kiri menampilkan milestone `6–10 bln`, cincin *teether* karet padat & kain lipat lembap dingin kulkas (dengan lencana silang es batu `"Bukan beku keras"`), plus gelombang pijat gusi bersih; sisi kanan menampilkan ilustrasi gigi depan atas dengan **bercak putih kapur** di garis gusi (`Tanda awal karies dini / ECC → Pemicu ngilu`) + chip rujuk silang mulus **`Sikat gigi berfluoride → Lesson 4.5`** & **`Kunjungan gigi pertama → Lesson 5.2`** (`s07`).
  8. `crimson-ban-teething.svg`: siluet tube gel polos tanpa merek & kalung manik dicoret palang Alert Crimson tegas (`Benzokain → Methemoglobinemia fatal`, `Lidokain topikal → Kejang & jantung`, `Kalung amber / manik → Tercekik`) + banner bawah Navy **`Tumbuh gigi ≠ demam tinggi / diare`** (`s08`).
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, ditempatkan dalam chip lingkaran/squircle tint-100 `#D5F1E8`, `#FFF2C7`, `#FFE4E0`, `#E8EBF2`, `#FDECEC`): `Utensils`, `Thermometer`, `Sparkles`, `Search`, `Clock`, `Check`, `ShieldCheck`, `ShieldAlert`, `Ban`, `Calendar`, `Stethoscope`, `AlertTriangle`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *GTM* | **ge-te-em** | Jeda mikro natural sebelum/sesudah |
| *MPASI* | **em-pe-a-si** | Jelas per huruf, tidak tergesa |
| *i-de-a-i* | **i-de-a-i** | Pelafalan baku nasional (bukan *"idai"* satu kata) |
| *messy play* | **ME-si plei** | Hangat dan ceria |
| *pocketing* | **PO-ke-ting** | Tekankan suku kata pertama, santai |
| *hoek* | **ho-ek** | Natural bahasa sehari-hari orang tua Indonesia |
| *teether* | **TI-ther** | Lembut pada bunyi *th* |
| *fluoride* | **flu-o-raid** | Jelas dan mengalir saat rujuk silang Lesson 4.5 |
| *benzokain* | **ben-zo-KA-in** | Tegas dan jelas saat layar peringatan |
| *lidokain* | **li-do-KA-in** | Tegas dan protektif |
| *amber* | **AM-ber** | Natural |
| *KIA* | **ka-i-a** | Diikuti konteks *"buku ka-i-a"* |
| *screen time* | **skrin taim** | Natural Inggris-Indonesia di penutup |
| *methemoglobinemia / AAP / FDA / ALSPAC / ECC* *(on-screen)* | Di VO disampaikan dengan bahasa lisan natural (*"gangguan oksigen darah fatal"*, *"karies dini"*) | Istilah & sitasi lengkap tampil tajam di visual progresif layar |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Presenter edukasi parenting yang **hangat, natural, santai namun terpercaya**, seperti berbicara langsung kepada **Bunda dan Ayah** di depan layar visual interaktif, bukan membacakan jurnal ilmiah atau daftar tabel secara kaku. Aliran bicara memandu perhatian penonton ke poin layar pada momen kunci (*"Patokan kalorinya tertera di layar"*, *"Detail peringatan resminya ada di layar"*), melegakan saat membahas keterlambatan tekstur (`s06`), dan tegas-protektif tanpa menakuti saat larangan benzokain/lidokain (`s08`).
- **Sapaan Wajib:** Konsisten **"Bunda dan Ayah"** di VO dan **"Bunda & Ayah"** di teks layar (nol singkatan informal).
- **Target Mixing & Loudness:** VO pada **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), *high-pass* lembut `80 Hz`, *presence boost* `+1,5 dB` di `3,2 kHz` agar artikulasi *pocketing*, *fluoride*, *benzokain*, dan *lidokain* terdengar sejernih kaca.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`** (seragam di seluruh 11 video inti Kidomido)
- **Input Naskah:** `videos/l-2-1/vo-script.txt` (pecah tepat **10 paragraf = `s01`–`s10`**, 100% plain text bebas markdown/emoji)
- **Output Wajib per Scene:** `public/videos/l-2-1/assets/audio/vo-s01.mp3`..`vo-s10.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s10.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 10 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Speak in warm, natural, conversational Indonesian like a trusted parenting educator presenting calmly in front of an interactive visual screen to parents (Bunda dan Ayah). Never sound stiff, robotic, or like reading an academic textbook aloud; use an engaging, relatable presenter cadence around 131 to 135 words per minute with clear, breathable pauses between sentences and paragraphs. Pronounce acronyms and terms smoothly: GTM (ge-te-em), MPASI (em-pe-a-si), i-de-a-i, messy play (ME-si plei), pocketing (PO-ke-ting), teether (TI-ther), fluoride (flu-o-raid), benzokain (ben-zo-KA-in), lidokain (li-do-KA-in), amber (AM-ber), KIA (ka-i-a), screen time (skrin taim). Soften warmly when reassuring parents whose child passed 10 months, and adopt a steady, firm, protective tone for the benzocaine/lidocaine warning and doctor red flags without sounding scary."*

- **Arahan Musik Bed (BGM) & Adaptive Ducking:**
  - **Tempo & Nuansa:** `88–92 BPM`, kunci **G Mayor** (*warm acoustic-editorial*), instrumen *felt piano*, *muted marimba*, petikan *nylon guitar* hangat, dan *soft upright bass*.
  - **Dinamika & Ducking:** Ducking otomatis **`-17 dB`** di bawah VO (`-31 LUFS` saat bicara), *swell* halus `+3,5 dB` pada jeda transisi morfik `0.5–0.8s`.
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + marimba hangat (menurunkan cemas, membuka peta 4 hal dekat piring & mulut).
    - `s03`–`s05`: gitar nylon ringan masuk teratur (mengurai rasa/lemak, bagan cepat diemut vs dilepeh, dan waktu terbaik naik tekstur).
    - `s06`: pad hangat lembut masuk saat penenang *"jangan panik atau menyalahkan diri sendiri, Bunda dan Ayah"*.
    - `s07`: felt piano + marimba jernih mengiringi panduan tumbuh gigi aman & deteksi bercak putih kapur (karies dini).
    - `s08` (Alert Crimson · Larangan Keras AAP/FDA): perkusi dan marimba berhenti total; tersisa *calm low pad/cello* protektif (`-19 dB`, bukan nuansa horor).
    - `s09`: felt piano terukur kembali dengan aksen lembut untuk 4 tanda kapan ke dokter.
    - `s10`: resolusi akor G Mayor cerah dan mengundang menuju Lesson 2.2.
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO, nol buzzer/kartun):**
  - `sfx_soft_whoosh.wav`: sapuan udara halus untuk transisi morfik antar-scene.
  - `sfx_wood_tick.wav`: ketukan kayu marimba lembut untuk chip angka, langkah bagan cepat, dan poin manfaat.
  - `sfx_radar_ping.wav`: ping kaca lembut saat 4 kuadran `s02` terbuka dari hub `2.1`.
  - `sfx_chime_warm.wav`: harmoni lembut saat penenang `s06` dan jembatan penutup `s10`.
  - `sfx_caution_pulse.wav`: dua denyut bass lembut teredam (bukan sirine) saat membuka layar Alert Crimson `s08`.

---

## 3. Naskah VO Lengkap · Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata lisan di bawah ini (tanpa tag `[...]` dan tanda `**`) **100% identik kata-per-kata (577 kata, 10 paragraf)** dengan plain text di `videos/l-2-1/vo-script.txt`. Tanda `[...]` adalah arahan delivery dan **bold** adalah pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:27] Pembuka Modul 2 & Catatan Medis *(62 kata)*
[hangat, empatik, menenangkan] Bunda dan Ayah, saat si kecil **mengemut**, **melepeh**, atau **menutup mulut rapat**, wajar sekali hati cemas memikirkan penyakit berat. [jeda 0.4s] [lembut melegakan] Tenang dulu, ya. Menurut **i-de-a-i**, penyebab GTM tersering pada batita justru **kebiasaan makan harian**, bukan penyakit langka. [cerah, rapi] Di **Modul Dua**, kita mulai dari **tiga fondasi harian** sebelum membahas **kondisi kesehatan**. [jeda 0.35s] [jernih] Materi ini **panduan edukasi**, bukan pengganti pemeriksaan dokter anak maupun dokter gigi anak.

### [s02 · 0:27–0:42] Peta 4 Hal Terdekat dari Piring & Mulut *(32 kata)*
[antusias hangat, terstruktur] Di **Lesson dua titik satu**, kita cek **empat hal terdekat** dari piring dan mulut si kecil: **rasa dan suhu menu**, **bedanya mengemut dengan melepeh**, **naik tekstur**, serta **tumbuh gigi dan nyeri mulut**.

### [s03 · 0:42–1:16] Bosan Rasa, Suhu, Lemak Sehat & Kiat Dapur *(76 kata)*
[akrab di dapur, relatable] Pertama, **rasa, suhu, dan variasi menu**. Bubur polos yang sama terus-terusan, apalagi terlalu panas atau dingin menggumpal, pasti membosankan. [informatif, natural presenter] Meski menjaga gula dan garam, **i-de-a-i** menganjurkan tambahan **lemak sehat** seperti santan, mentega, atau minyak, plus **variasi menu** agar gurih dan padat energi. **Patokan kalorinya tertera di layar.** [jeda 0.35s] [ramah, praktis] Sebagai **kiat dapur rumahan**, padukan **rempah alami** seperti bawang, daun salam, serai, atau kaldu. Bila geli tekstur basah, ajak **messy play** meremas potongan **buah matang** di luar jam makan.

### [s04 · 1:16–1:44] Bagan Cepat: Diemut (*Pocketing*) vs Dilepeh *(61 kata)*
[ritme teratur, membantu langsung] Kedua, bedakan makanan **diemut atau pocketing** dengan **dilepeh**. Kalau baru muncul di akhir setelah makan cukup banyak, biasanya itu **sinyal kenyang alami**, akhiri dengan tenang. [jeda 0.35s] Bila mengemut sejak awal, **rapikan jarak makan dan suasana tenang**, **kecilkan suapan**, lalu tambah kuah atau lemak bila lauk kering. Kalau langsung **dilepeh di suapan pertama**, cek suhu, rasa, atau bahan baru. Bila **meringis**, intip mulutnya.

### [s05 · 1:44–2:10] Waktu Terbaik Naik Tekstur Sebelum 9–10 Bulan *(58 kata)*
[empatik, meluruskan dengan lembut] Ketiga, **naik tekstur tepat waktu**. Banyak orang tua bertahan di bubur saring karena takut tersedak atau menunggu gigi lengkap. [jeda 0.35s] [cerah, meyakinkan] Padahal setelah mulai MPASI enam bulan, masa **sebelum sembilan sampai sepuluh bulan** adalah **waktu terbaik** mengenalkan **makanan bergumpal lunak**, seperti tim lembek, tahu kukus, atau pisang matang yang **mudah penyet ditekan dua jari**. **Gusi bayi** sudah cukup kuat melumatnya.

### [s06 · 2:10–2:36] Tiga Manfaat Mengunyah & Penenang Bila Terlanjur Lewat *(56 kata)*
[terstruktur, optimis] Mengunyah tepat waktu memberi **tiga manfaat utama di layar**: anak lebih terbuka pada **buah, sayur, dan menu keluarga**, **otot rahang** terlatih bertahap, serta sisa lengket pemicu **plak** berkurang. **Refleks hoek ringan** saat belajar wajar sebagai pelindung alami. [jeda 0.4s] [sangat hangat, merangkul] Kalau sudah lewat **sepuluh bulan**, **jangan panik atau menyalahkan diri sendiri**, Bunda dan Ayah. Mengunyah tetap bisa dilatih bertahap.

### [s07 · 2:36–3:10] Tumbuh Gigi Aman & Tanda Nyeri Rongga Mulut *(76 kata)*
[lembut, praktis] Keempat, **tumbuh gigi aman** dan **tanda nyeri mulut**. Gigi pertama muncul di usia **enam sampai sepuluh bulan**. Saat gusi ngilu, tenangkan dengan **teether karet padat** atau **kain lembap dingin yang bersih**, **bukan beku keras**, plus **pijat lembut gusi dengan jari bersih**. [jeda 0.4s] [teliti, jelas] Intip juga **bercak putih kapur** di garis gusi depan atas, tanda awal **karies dini** pemicu ngilu. Rutinitas **sikat gigi berfluoride** dan **kunjungan gigi pertama** kita bahas di **Lesson empat titik lima** dan **lima titik dua**.

### [s08 · 3:10–3:34] Larangan Tegas AAP & FDA (Layar Alert Crimson) *(53 kata)*
[tempo sedikit melambat, tegas, protektif tanpa menakuti] **Peringatan tegas saat tumbuh gigi**, Bunda dan Ayah. Jangan pernah oleskan gel **benzokain** maupun **lidokain topikal**, karena berisiko memicu **gangguan oksigen darah fatal**, **kejang**, hingga **gangguan jantung**. **Detail peringatan resminya ada di layar.** Hindari juga **kalung amber atau manik**. [jeda 0.35s] Ingat, tumbuh gigi **bukan penyebab demam tinggi atau diare**. Bila muncul, segera periksa dokter.

### [s09 · 3:34–4:01] Kapan Harus ke Dokter? *(70 kata)*
[jernih, siaga terukur, beri jeda pendek tiap tanda] **Segera periksakan ke dokter anak atau dokter gigi anak** bila muncul salah satu dari **empat tanda di layar**. Pertama, tumbuh gigi disertai **demam tinggi, diare, atau lemas**. Kedua, terlihat **bercak putih kapur, lubang gigi, gusi bernanah**, atau si kecil **meringis kesakitan**. Ketiga, ia **mengemut berlama-lama hampir di setiap sesi makan**, atau sering **tersedak dan muntah**. Keempat, penolakan berlangsung **lebih dari dua minggu**, atau kurva berat badannya di **buku KIA mendatar**.

### [s10 · 4:01–4:17] Penutup & Jembatan ke Lesson 2.2 *(33 kata)*
[hangat, menyemangati] Bila masakan sudah gurih dan gusinya nyaman, tapi si kecil tetap butuh **layar ponsel** atau **aturan pengasuh bertabrakan**, yuk lanjut ke **Lesson dua titik dua**: **Suasana Meja Makan, Screen Time, dan Pola Pengasuh**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy `#0F1A30` → `s02` Off-white `#F6F7F4` → `s03` Color-block Warm Yellow `#FFF2C7` → `s04` Navy `#1A2744` → `s05` Off-white `#F6F7F4` → `s06` Color-block Deep Teal `#0E7C64` → `s07` Navy `#1A2744` → `s08` Alert Crimson Deep `#B82B2B` → `s09` Off-white `#F6F7F4` → `s10` Deep Navy `#0F1A30`. *(0 pengulangan permukaan berturut-turut, ≥2 lapis permukaan per scene, 0 left-border stripe, 0 fade-slide generik, `source_on_screen` wajib di setiap angka/klaim).*

---

### Scene `s01` · Pembuka Modul 2 & Catatan Medis
- **Timing & Act:** `0:00–0:27` (`27s`) · Act 1: Menurunkan Panik & Membuka Modul 2
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial mesh bloom (**Teal** `#12977A` opacity `0.18` kanan-atas; **Star Yellow** `#FCBF10` opacity `0.12` kiri-bawah) + dot-grid Slate halus `rgba(232,235,242,0.06)` (`36px`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `MODUL 02` (`Fredoka 700 tabular-nums`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`, opacity `0.9`).
  - Atas (`y: 125`): pill `MODUL 2 · 2.1` + slab judul miring `-2deg` Star Yellow `#FCBF10` teks Navy `#1A2744`: **`Rasa, Tekstur, Oromotor & Tumbuh Gigi`**.
  - Tengah (`y: 340–700`): `illo-bowl.svg` hangat dengan 3 chip perilaku Coral miring (`Mengemut`, `Melepeh`, `Tutup mulut`) yang berubah tenang menjadi pita `modul2-roadmap-4.svg` (**3 Fondasi Harian `2.1–2.3`** Teal → **1 Kondisi Kesehatan `2.4`** Slate, simpul `2.1` berpendar kuning).
  - Bawah (`y: 840`): kartu disclaimer datar (`1440px`, `rx: 20px`, fill `#1A2744`, border keliling `1.5px` `#5B6B8F`, nol *left-border stripe*) + chip bundar Lucide `Stethoscope`: `"Panduan edukasi harian, bukan pengganti pemeriksaan Sp.A / Sp.KGA"`.
- **Visual Hero:** `modul2-roadmap-4.svg` berpadu `illo-bowl.svg` bersih (nol maskot, nol wajah manusia, nol emoji).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:00` Saat VO: *"mengemut, melepeh, atau menutup mulut rapat"* → `illo-bowl.svg` memantul masuk (`scale 0.86→1.0`), 3 chip Coral pop-in berurutan (`stagger 0.2s`).
  - `0:08` Saat VO: *"Menurut i-de-a-i, penyebab GTM tersering pada batita justru kebiasaan makan harian"* → Badge Teal **`IDAI (2015) · Praktik makan harian tersering`** mengunci mantap.
  - `0:14` Saat VO: *"Di Modul Dua, kita mulai dari tiga fondasi harian sebelum membahas kondisi kesehatan"* → Pita `modul2-roadmap-4.svg` tergambar kiri ke kanan (`2.1`, `2.2`, `2.3` Teal lalu `2.4` Slate), simpul `2.1` menyala Star Yellow.
  - `0:21` Saat VO: *"Materi ini panduan edukasi, bukan pengganti pemeriksaan dokter anak maupun dokter gigi anak"* → Kartu disclaimer bawah menyala tenang.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat pita `modul2-roadmap-4.svg` terbentang progresif (*scrubber reveal*), tiap simpul memunculkan sub-label judul ringkas (**`2.1 Rasa & Gigi`** · **`2.2 Layar & Pengasuh`** · **`2.3 Lapar & Susu`** → **`2.4 Skrining 6 Kondisi Kesehatan`**) plus badge sumber utuh **`IDAI (Hanindita et al., 2015)`** dengan catatan mikro *"Paling sering: inappropriate feeding practice"* sehingga penonton langsung mendapat konteks arsitektur Modul 2 tanpa membebani VO.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (Hanindita et al., 2015) · Edukasi harian orang tua, bukan pengganti pemeriksaan Sp.A / Sp.KGA` (`Poppins 24px`, `#D5F1E8`, `x: 120, y: 1018`).
- **Gerak Kamera & Transisi Morfik:** `#world` drift mikro `scale 1.00→1.03`. **Transisi keluar (`0:26.2–0:27.0`):** simpul `2.1` pada roadmap memancarkan **Radial Dome Bloom** Off-white `#F6F7F4` (`clip-path: circle`) yang langsung terbelah menjadi 4 kuadran `s02`.
- **Cue Musik & SFX:** Felt piano + marimba masuk hangat di `0:00`, duck `-17 dB` di `0:01`; `sfx_wood_tick` pada node `2.1–2.4`; `sfx_radar_ping` mengiringi transisi radial ke `s02`.

---

### Scene `s02` · Peta 4 Hal Terdekat dari Piring & Mulut
- **Timing & Act:** `0:27–0:42` (`15s`) · Act 1: Fokus Lesson 2.1
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid Slate Tint `#E8EBF2` (`36px`) + 4 garis konektor radial tipis dari poros tengah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 HAL` (`Fredoka 700 tabular-nums`, `260px`, `#1A2744`, `opacity 0.05`).
  - Poros tengah (`x: 960, y: 510`): hub lingkaran Navy `#1A2744` (`r: 106px`) bertuliskan **`2.1`** Star Yellow + `"Cek piring & mulut"`.
  - 4 kartu kuadran simetris (`590×235px`, `rx: 22px`, border keliling `2px`, nol *left-border stripe*):
    - Kiri-atas (`#FFF2C7` / stroke `#FCBF10`): **`01 · Rasa, suhu & menu hambar`**
    - Kanan-atas (`#E8EBF2` / stroke `#5B6B8F`): **`02 · Diemut (pocketing) vs dilepeh`**
    - Kiri-bawah (`#D5F1E8` / stroke `#12977A`): **`03 · Naik tekstur & mengunyah`**
    - Kanan-bawah (`#FFE4E0` / stroke `#FF5757`): **`04 · Tumbuh gigi & tanda nyeri mulut`**
- **Visual Hero:** `four-plate-zones.svg` dengan 4 garis konektor SVG tergambar dinamis (`stroke-dashoffset`) menyalakan tiap kuadran.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:28` Saat VO: *"empat hal terdekat dari piring dan mulut si kecil"* → Hub tengah `2.1` memantul masuk.
  - `0:32`–`0:41` Saat VO menyebut keempat topik secara berurutan → Kartu `01`, `02`, `03`, `04` pop-in (`scale 0.92→1.0`) sinkron tiap frasa.
- **Detail Visual di Luar VO (Balanced Presentation):** Di bawah judul tiap kartu kuadran, muncul sub-pill mikro bertahap (*progressive reveal* 1 baris lega) berisi angka kunci & rujukan primernya: `01: Lemak 30–45% · IDAI 2020 & RSA UGM 2025`, `02: 2 Jalur Cek Cepat · Wilson et al. 2021`, `03: Waktu Terbaik < 9–10 Bln · ALSPAC 2009`, dan `04: Aman vs Larangan · AAP 2025 · FDA 2024 · AAPD 2025`.
- **Sitasi Mikro (`source_on_screen`):** `Cakupan Lesson 2.1: IDAI (2015, 2020), RSA UGM (2025), Coulthard (2009, 2018), AAP (2025), FDA (2024), AAPD (2025)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus ke kuadran kiri-atas. **Transisi keluar (`0:41.2–0:42.0`):** Kartu `01` (`#FFF2C7`) melakukan **Card Zoom-Expand** memenuhi seluruh kanvas menjadi panggung Warm Yellow `s03`.
- **Cue Musik & SFX:** Gitar nylon hangat mulai masuk; 4× `sfx_wood_tick` sinkron 4 kartu; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` · Bosan Rasa, Suhu, Lemak Sehat & Kiat Dapur
- **Timing & Act:** `0:42–1:16` (`34s`) · Act 2: Piring Gurih & Akrab Tekstur
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow Cream** `#FFF2C7`.
  - Lapis 2: Grid arsitektur halus **Star Yellow** `#FCBF10` (`opacity 0.22`) + lengkung aksen Navy `#1A2744` di pojok kanan-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `30–45%` (`Fredoka 700 tabular-nums`, `230px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`01 · Rasa, suhu & lemak sehat`**.
  - Split 2 panel putih bersih (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#FCBF10`, nol *left-border stripe*):
    - **Panel Kiri (`790×640px`) · Lemak Sehat & Variasi (`IDAI 2020 · RSA UGM 2025`):** `makro-lemak-dapur.svg` menyorot cincin **`30–45% kalori dari lemak sehat`** (santan, mentega, minyak) + 3 chip (`Variasi karbo & lauk hewani`, `Suhu hangat kuku`, `Gurih & padat energi`).
    - **Panel Kanan (`830×640px`) · Kiat Dapur & *Messy Play*:**
      - Blok atas tint Teal `#D5F1E8` (border keliling `1.5px` `#12977A`, label jelas **`Kiat kuliner rumahan · Tanpa gula-garam berlebih`**): siluet geometris bawang, daun salam, serai, jahe, & kaldu buatan sendiri (dipisahkan tegas dari kotak anjuran IDAI).
      - Blok bawah tint Slate `#E8EBF2`: ikon mangkuk potongan buah matang + **`Messy play ringan`**: *"Remas potongan buah matang di luar jam makan, tanpa target dimakan"*.
- **Visual Hero:** `makro-lemak-dapur.svg` dengan busur `30–45%` mengembang keluar disertai ikon santan/mentega/minyak dan rempah geometris bersih.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `0:45` Saat VO: *"Bubur polos yang sama terus-terusan, apalagi terlalu panas atau dingin menggumpal"* → Ikon termometer `Hangat kuku` terkunci di Panel Kiri.
  - `0:52` Saat VO: *"i-de-a-i menganjurkan tambahan lemak sehat seperti santan, mentega, atau minyak, plus variasi menu... Patokan kalorinya tertera di layar"* → Segmen donat **`30–45%`** membesar keluar + 3 chip sumber lemak pop-in.
  - `1:03` Saat VO: *"Sebagai kiat dapur rumahan, padukan rempah alami seperti bawang, daun salam, serai, atau kaldu"* → Blok Teal **`Kiat kuliner rumahan`** menyala terpisah dengan ikon rempah.
  - `1:10` Saat VO: *"Bila geli tekstur basah, ajak messy play meremas potongan buah matang di luar jam makan"* → Blok buah *messy play* memantul lembut di kanan-bawah.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO mengarahkan *"Patokan kalorinya tertera di layar"*, cincin kalori menampilkan angka presisi **`30–45% Total Kalori (IDAI, 2020)`** + kutipan ringkas IDAI (2020) *"Variasi penampilan & rasa agar lebih menarik"* + chip rotasi contoh (`Karbo: nasi/kentang/ubi/mi · Hewani: ikan/telur/ayam/daging/hati`). Blok kanan secara visual memisahkan tegas **`Kiat kuliner rumahan`** (bukan kutipan resmi IDAI) dan pada blok *messy play* menambahkan anotasi sumber **`Coulthard et al., 2018 · Pilot RCT (n = 83, 5 mgg) · Khusus penerimaan buah`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: RSA UGM (2025); IDAI (2020, lemak 30–45% kalori & variasi menu); rempah: kiat kuliner rumahan; messy play buah: Coulthard et al. (2018)` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang kiri → kanan (`translateX +12px→-14px`). **Transisi keluar (`1:15.2–1:16.0`):** cincin donat `30–45%` berputar 180° menjadi **Donut-Ring Iris Rotate** Navy `#1A2744` yang membesar memenuhi kanvas untuk `s04`.
- **Cue Musik & SFX:** Gitar nylon mengalir hangat; `sfx_wood_tick` pada chip lemak & rempah; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` · Bagan Cepat: Diemut (*Pocketing*) vs Dilepeh
- **Timing & Act:** `1:16–1:44` (`28s`) · Act 2: Membaca Pola di Meja Makan dengan Tenang
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Blueprint grid halus **Teal** `#12977A` (`opacity 0.12`) + vignette radial `#0F1A30`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `2 JALUR` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`02 · Bagan cepat: diemut (pocketing) vs dilepeh`**.
  - `triage-diemut-dilepeh.svg`: 2 kolom kartu putih bersih berdampingan (`780×650px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*):
    - **Kolom Kiri · `Jalur A · Diemut (pocketing)` (Header pill Navy `#0F1A30` teks `#FCBF10`):**
      1. `Cek rasa lapar & jeda makan` → **`Rapikan jarak makan & suasana tenang (Modul 4)`**.
      2. `Cek tekstur & besar suapan` → **`Kecilkan suap, tambah kuah / lemak`** (cegah rahang cepat lelah).
      3. `Terus terjadi + tersedak/muntah?` *(tint `#FDECEC`)* → **`Evaluasi oromotor ke Sp.A`**.
    - **Kolom Kanan · `Jalur B · Dilepeh` (Header pill Teal `#12977A` teks `#FFFFFF`):**
      1. `Langsung di suapan ke-1` → **`Cek suhu, rasa, atau bahan baru`**.
      2. `Sambil meringis / rewel` *(tint `#FFF2C7`)* → **`Intip mulut: gusi bengkak / sariawan`**.
      3. `Setelah makan cukup banyak` *(tint `#D5F1E8`)* → **`Sinyal kenyang alami · Akhiri tenang`**.
- **Visual Hero:** `triage-diemut-dilepeh.svg` dengan panah vertikal mengalir menyalakan setiap cabang secara sinkron dengan VO.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:19` Saat VO: *"baru muncul di akhir setelah makan cukup banyak, biasanya itu sinyal kenyang alami, akhiri dengan tenang"* → Blok 3 kanan `#D5F1E8` menyala hangat dengan ikon `Check`.
  - `1:26` Saat VO: *"mengemut sejak awal, rapikan jarak makan dan suasana tenang, kecilkan suapan, lalu tambah kuah atau lemak"* → Blok 1 & 2 Kolom Kiri menyala berurutan, label **`Jarak makan & suasana tenang`** terkunci rapi.
  - `1:36` Saat VO: *"langsung dilepeh di suapan pertama, cek suhu, rasa, atau bahan baru. Bila meringis, intip mulutnya"* → Blok 1 lalu Blok 2 Kolom Kanan menyala dengan ikon `Search`.
- **Detail Visual di Luar VO (Balanced Presentation):** Setiap simpul yang disorot (*spotlight*) memunculkan baris petunjuk cek cepat 1 kalimat identik dengan Diagram MDX (mis. *"Baru minum susu/ngemil dekat jam makan?"*, *"Terlalu kering/alot bikin rahang cepat lelah?"*, *"Gusi bengkak, sariawan, atau ngilu gigi?"*), ditambah blok 3 kiri (Crimson Tint) & pita catatan mikro jujur **`Wilson et al. (2021) · Scoping Review 21 Studi`** (*"Kiat harian praktis · bila menetap + tersedak/muntah → evaluasi oromotor profesional"*) serta chip rujuk **`Jadwal lengkap → Modul 4`** tanpa membocorkan aturan 30 menit.
- **Sitasi Mikro (`source_on_screen`):** `Kiat praktis harian Lesson 2.1 · Evaluasi oromotor oleh profesional bila mengemut persisten / disertai tersedak (Wilson et al., 2021)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut antar-kolom. **Transisi keluar (`1:43.2–1:44.0`):** kedua kolom membelah dari tengah (**Center Vertical Split Wipe**) membuka panggung terang **Off-white `#F6F7F4`** untuk `s05`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada setiap kotak cabang; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` · Waktu Terbaik Naik Tekstur Sebelum 9–10 Bulan
- **Timing & Act:** `1:44–2:10` (`26s`) · Act 3: Naik Tekstur & Keterampilan Mengunyah
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Dot-grid Slate Tint `#E8EBF2` (`36px`) + halo lembut Star Yellow `#FFF2C7` (`opacity 0.65`) di balik zona `9–10 bln`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `9–10 BLN` (`Fredoka 700 tabular-nums`, `220px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`03 · Naik tekstur tepat waktu`**.
  - Atas (`y: 235–420`): `texture-window-pinch.svg`: garis waktu usia melengkung halus (`6 bln Mulai MPASI` → pita bercahaya Star Yellow **`Sebelum 9–10 bulan · Waktu terbaik makanan bergumpal lunak (lumpy solids)`**).
  - Bawah (`y: 465–885`): 2 kartu berdampingan (`rx: 24px`, fill `#FFFFFF`, border keliling `2px`, nol *left-border stripe*):
    - **Kartu Kiri (`810px`, border `#FCBF10`) · `Uji Penyet Dua Jari`:** ilustrasi skematik geometris dua penanda penjepit menekan lembut 3 kubus makanan empuk (`Tim lembek`, `Tahu kukus`, `Pisang matang`).
    - **Kartu Kanan (`750px`, border `#12977A`) · `Gusi sudah kuat!`:** stempel Coral dicoret halus `"Mitos: Tunggu gigi lengkap dulu"` → badge Teal **`Gusi bayi mampu melumat makanan empuk meski gigi baru sedikit`**.
- **Visual Hero:** `texture-window-pinch.svg` dengan animasi penjepit lembut memipihkan kubus tahu/pisang secara visual saat VO menyebut *"mudah penyet ditekan dua jari"*.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `1:46` Saat VO: *"bertahan di bubur saring karena takut tersedak atau menunggu gigi lengkap"* → Stempel mitos di kanan muncul lalu dicoret rapi.
  - `1:52` Saat VO: *"setelah mulai MPASI enam bulan, masa sebelum sembilan sampai sepuluh bulan adalah waktu terbaik"* → Garis timeline tergambar mulus dari `6 bln` mengunci berkilau pada **`< 9–10 bln`**.
  - `2:00` Saat VO: *"tim lembek, tahu kukus, atau pisang matang yang mudah penyet ditekan dua jari"* → 3 contoh menu muncul berurutan, animasi **Uji Penyet Dua Jari** menekan kubus lunak.
  - `2:06` Saat VO: *"Gusi bayi sudah cukup kuat melumatnya"* → Badge Teal **`Gusi sudah kuat!`** memantul mantap.
- **Detail Visual di Luar VO (Balanced Presentation):** Pada pita timeline atas (*scrubber reveal*), sisi kanan sesudah titik `9–10 bln` memunculkan tag komparasi ringkas **`Kohort ALSPAC · Coulthard et al., 2009 (n = 7.821)`**: bandingkan **`6–9 bln`** vs **`≥ 10 bln`** (*risiko asupan buah lebih rendah aOR 1,33 · sayur aOR 1,21 · kesulitan makan aOR 1,09–1,16 di usia 7 thn; asosiasi risiko, bukan vonis*), plus kartu kiri menampilkan judul resmi **`Uji Penyet Dua Jari`** (ibu jari & telunjuk + contoh tambahan *sayur kukus empuk*).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2020, mulai MPASI 6 bulan); Coulthard et al., Matern Child Nutr 2009 (kohort ALSPAC, n = 7.821, waktu terbaik lumpy solids < 9–10 bln)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang kiri → kanan. **Transisi keluar (`2:09.2–2:10.0`):** badge Teal di kartu kanan melakukan **Color-Column Expansion** meluas penuh mengisi kanvas menjadi Color-block **Deep Teal `#0E7C64`** untuk `s06`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada milestone & 3 contoh tekstur; `sfx_soft_whoosh` ke `s06`.

---

### Scene `s06` · Tiga Manfaat Mengunyah & Penenang Bila Terlanjur Lewat
- **Timing & Act:** `2:10–2:36` (`26s`) · Act 3: Manfaat Jangka Panjang & Dukungan Tanpa Panik
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Lengkungan gelombang konsentris halus `#12977A` (`opacity 0.32`) + glow hangat Star Yellow `#FCBF10` (`opacity 0.10`) di bawah.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `3 MANFAAT` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Baris atas (`y: 155–535`): `chewing-3-benefits.svg`: 3 kartu pilar putih bersih sejajar (`500×360px`, `rx: 24px`, border keliling `2px` `#D5F1E8`, nol *left-border stripe*):
    - **Pilar 1 (`Sparkles`):** **`Variasi makan lebih luas`**: lebih mudah menerima buah, sayur, & menu keluarga jangka panjang.
    - **Pilar 2 (`Check`):** **`Otot rahang terlatih bertahap`**: koordinasi pipi & rahang matang pelan-pelan.
    - **Pilar 3 (`ShieldCheck`):** **`Dukung kesehatan gigi susu`**: kurangi sisa lengket pemicu plak & gigi berlubang.
  - Baris tengah (`y: 575`): pill datar Navy `#1A2744` teks putih: **`Refleks hoek (gagging) ringan = pelindung alami saat belajar`** *(beda dengan tersedak senyap yang darurat)*.
  - Baris bawah (`y: 685–885`): kapsul penenang lebar Warm Yellow `#FFF2C7` (`1560×185px`, `rx: 26px`, border keliling `2px` `#FCBF10`, nol *left-border stripe*) + `illo-heart.svg`: **`Sudah lewat 10 bulan? Jangan panik atau menyalahkan diri sendiri`**, subteks Navy *"Bukan vonis permanen. Keterampilan mengunyah tetap bisa dilatih bertahap (Modul 3 & 4)"*.
- **Visual Hero:** `chewing-3-benefits.svg` yang mengalir mulus ke kapsul penenang `illo-heart.svg` agar orang tua merasa tenang, bukan dihakimi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:12`–`2:21` Saat VO menyebut *"tiga manfaat utama di layar"* dan 3 poinnya secara berurutan → Pilar 1, Pilar 2, dan Pilar 3 pop-in dengan *spring bounce* (`stagger 0.35s`).
  - `2:22` Saat VO: *"Refleks hoek ringan saat belajar wajar sebagai pelindung alami"* → Pill Navy tengah menyala jernih.
  - `2:27` Saat VO: *"Kalau sudah lewat sepuluh bulan, jangan panik atau menyalahkan diri sendiri, Bunda dan Ayah. Mengunyah tetap bisa dilatih bertahap"* → Kapsul Warm Yellow bawah + `illo-heart.svg` membesar hangat dengan denyut tenang.
- **Detail Visual di Luar VO (Balanced Presentation):** Di kaki tiap pilar muncul 1 baris tag riset terkalibrasi secara *progressive reveal*: Pilar 1 **`Coulthard et al., 2009 (ALSPAC, n = 7.821)`**, Pilar 2 **`Almotairy et al., 2021 (n = 60 · otot matang bertahap hingga remaja)`**, Pilar 3 **`Ugolini et al., 2025 (n = 106 · plak & karies p = 0,04) · Boo Gordillo et al., 2024 (n = 25)`** *(tanpa klaim gigi berjejal/overjet)*. Pada pill tengah, tampil sub-kontras 2 sisi: **`Hoek (gagging): bersuara, lidah dorong maju`** vs **`Tersedak (choking): senyap, sulit napas → darurat`**.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Coulthard et al. (2009); Almotairy et al. (2021); Ugolini et al. (2025); Boo Gordillo et al. (2024)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle pull-down dari 3 pilar ke kapsul penenang bawah. **Transisi keluar (`2:35.2–2:36.0`):** lengkung kapsul penenang menyapu naik menjadi **Soft Arc Wipe** gelap **Navy `#1A2744`** membuka `s07`.
- **Cue Musik & SFX:** Pad hangat masuk saat kapsul penenang muncul + `sfx_chime_warm`; 3× `sfx_wood_tick` pada 3 pilar; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` · Tumbuh Gigi Aman & Tanda Nyeri Rongga Mulut
- **Timing & Act:** `2:36–3:10` (`34s`) · Act 3: Meredakan Gusi & Kenali Bercak Putih Kapur (ECC)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Glow halus **Teal** `#12977A` (`opacity 0.16`, kiri) + **Star Yellow** `#FCBF10` (`opacity 0.12`, kanan) + garis skala mikro halus.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6–10 BLN` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header bar atas (`y: 120`): pill **`04 · Tumbuh gigi aman & tanda nyeri mulut`** + chip kuning `Gigi pertama: 6–10 bulan`.
  - Split 2 kartu putih bersih (`785×640px`, `rx: 24px`, border keliling `2px`, nol *left-border stripe*) dengan `teething-ecc-kit.svg`:
    - **Kartu Kiri · Redakan Gusi secara Aman (`AAP 2025 · FDA 2024`):**
      - Cincin *teether* karet padat dingin kulkas + kain lipat lembap bersih dingin + chip silang es batu **`Bukan beku keras!`**.
      - Chip Teal **`Pijat lembut gusi jari bersih`** + chip sekunder **`Menu lunak hangat kuku / sejuk`**.
    - **Kartu Kanan · Kenali Nyeri Gigi Tersembunyi (`ECC · AAPD 2025`):**
      - Ilustrasi garis gusi gigi depan atas menyorot **Bercak putih kapur** → chip Coral **`Tanda awal karies dini (ECC) · Pemicu ngilu saat makan`**.
      - 2 chip rujuk silang lembut (Teal Tint `#D5F1E8` & Slate Tint `#E8EBF2`): **`Rutinitas sikat gigi berfluoride → Lesson 4.5`** & **`Kunjungan gigi pertama (Dental Home) → Lesson 5.2`**.
- **Visual Hero:** `teething-ecc-kit.svg` menampilkan cara menenangkan gusi yang aman sekaligus mengenali bercak putih kapur sebagai sumber ngilu tersembunyi penyebab GTM.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `2:39` Saat VO: *"Gigi pertama muncul di usia enam sampai sepuluh bulan"* → Chip `6–10 bulan` menyala Star Yellow.
  - `2:43` Saat VO: *"teether karet padat atau kain lembap dingin yang bersih, bukan beku keras, plus pijat lembut gusi dengan jari bersih"* → Ikon *teether* & kain dingin tercentang, chip **`Bukan beku keras!`** mengunci, lalu chip pijat gusi menyala.
  - `2:54` Saat VO: *"Intip juga bercak putih kapur di garis gusi depan atas, tanda awal karies dini pemicu ngilu"* → Sorotan bercak putih kapur pada gigi depan atas & chip ECC menyala jelas.
  - `3:02` Saat VO: *"Rutinitas sikat gigi berfluoride dan kunjungan gigi pertama kita bahas di Lesson empat titik lima dan lima titik dua"* → Dua chip rujuk silang **Lesson 4.5** & **Lesson 5.2** pop-in berurutan.
- **Detail Visual di Luar VO (Balanced Presentation):** Kartu Kiri menampilkan keterangan tambahan di bawah silang es batu (**`AAP Section on Oral Health, 2025`**: *"Benda beku padat dapat melukai gusi sensitif"*) plus chip pendukung *"Sajikan menu lunak suhu sejuk / hangat kuku"*. Kartu Kanan menampilkan pembesaran skematik (*spotlight lens*) garis gusi gigi depan atas dengan label klinis **`White Spot Lesion · Demineralisasi awal email (AAPD, 2025)`** → *"Memicu ngilu saat terkena makanan hangat, dingin, atau manis"* sambil tetap menyimpan detail protokol `1.000 ppm` & jadwal *Dental Home* `≤ 12 bln` untuk Lesson 4.5 & 5.2.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP Section on Oral Health (2025); FDA (2024); AAPD Policy on Early Childhood Caries (2025)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang kiri → kanan. **Transisi keluar (`3:09.2–3:10.0`):** tirai **Alert Crimson Deep `#B82B2B`** menyapu naik miring (**Diagonal Curtain Sweep**) mengunci fokus penuh untuk `s08`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada tiap poin; marimba & gitar berhenti total di `3:09`, masuk `sfx_caution_pulse` lembut membuka `s08`.

---

### Scene `s08` · Larangan Tegas AAP & FDA (Layar Alert Crimson)
- **Timing & Act:** `3:10–3:34` (`24s`) · Act 4: Keselamatan Keras Tumbuh Gigi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B` (panggung peringatan resmi, berwibawa, mudah diingat).
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + kartu putih bersih `#FFFFFF` untuk rasio kontras maksimal.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `LARANGAN` (`Fredoka 700`, `230px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip Lucide `ShieldAlert`: **`Larangan tegas · AAP (2025) & FDA (2024)`**.
  - Baris atas (`y: 245–660`): 2 kartu bahaya putih bersih berdampingan (`775×385px`, `rx: 24px`, border keliling `2px` `#FDECEC`, nol *left-border stripe*) dengan `crimson-ban-teething.svg`:
    - **Kartu Kiri (`Ban` Merah):** **`Dilarang: Gel benzokain`** → sorotan tegas Crimson **`Risiko methemoglobinemia fatal`** *(gangguan serius pengangkutan oksigen darah)*.
    - **Kartu Kanan (`Ban` Merah):** **`Dilarang: Lidokain & kalung manik`** → 2 chip bahaya `#FDECEC`: **`Lidokain topikal`** *(risiko kejang & gangguan jantung)* + **`Kalung amber / manik`** *(risiko tercekik / tersedak)*.
  - Banner bawah penuh (`1580×145px`, `rx: 22px`, fill `#1A2744`, border keliling `2px` `#FCBF10`): **`Tumbuh gigi ≠ demam tinggi / diare`**, sublabel putih *"Bila muncul demam tinggi atau diare, segera periksa dokter karena kemungkinan infeksi lain"*.
- **Visual Hero:** `crimson-ban-teething.svg`: siluet tube gel polos & kalung manik dicoret palang Alert Crimson rapi (nol merek dagang, nol visual seram).
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:12` Saat VO: *"gel benzokain maupun lidokain topikal, karena berisiko memicu gangguan oksigen darah fatal, kejang, hingga gangguan jantung"* → Kartu Kiri pop-in dengan kata **`Methemoglobinemia fatal`** menyala Crimson tegas, disusul chip **`Lidokain topikal`** di Kartu Kanan.
  - `3:21` Saat VO: *"Detail peringatan resminya ada di layar. Hindari juga kalung amber atau manik"* → Pill header **`AAP (2025) & FDA (2024)`** berkilau + chip **`Kalung amber / manik`** di Kartu Kanan terkunci palang merah.
  - `3:27` Saat VO: *"tumbuh gigi bukan penyebab demam tinggi atau diare. Bila muncul, segera periksa dokter"* → Banner Navy bawah melesat masuk dengan simbol **`≠`** Star Yellow besar.
- **Detail Visual di Luar VO (Balanced Presentation):** Saat VO menyampaikan larangan secara mengalir tanpa jargon berbelit, layar menyorot detail medis resmi secara bertahap (*progressive reveal*): header otoritas **`AAP Section on Oral Health (2025) & U.S. FDA Consumer Updates (2024)`**, nama mekanisme klinis lengkap **`Methemoglobinemia`** (*pengangkutan oksigen dalam sel darah merah terganggu serius hingga bisa fatal*), kategori obat bebas pereda gusi (OTC benzocaine/lidocaine), serta alasan spesifik pelarangan kalung amber/manik (*risiko tercekik & tersedak*) dan penjelasan banner bawah (*kemungkinan infeksi lain*).
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP Section on Oral Health (HealthyChildren.org, 2025) & U.S. FDA Consumer Updates (2024)` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera mantap terkendali (`scale 1.00→1.015`). **Transisi keluar (`3:33.2–3:34.0`):** kedua kartu bahaya melakukan **3D Perspective Flip (`rotateY 0→180deg`)** membuka panggung tenang **Off-white `#F6F7F4`** untuk `s09`.
- **Cue Musik & SFX:** Perkusi & marimba off sepanjang `s08`, hanya *calm low cello/pad* `-19 dB`; denyut bass lembut pada Kartu Kiri & Banner Bawah; felt piano hangat kembali saat flip ke `s09`.

---

### Scene `s09` · Kapan Harus ke Dokter?
- **Timing & Act:** `3:34–4:01` (`27s`) · Act 4: Kesiapsiagaan Klinis Tanpa Panik
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Aura lembut **Crimson Tint** `#FDECEC` (`opacity 0.55`, kanan) + dot-grid halus `#E8EBF2` (`36px`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `DOKTER` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.05`).
  - Header pill miring `-2deg` Alert Crimson `#D93B3B` teks putih + chip Lucide `Stethoscope`: **`Kapan harus ke dokter (Sp.A / Sp.KGA)?`**.
  - Grid 2×2 empat kartu putih bersih (`760×285px`, `rx: 24px`, border keliling `2px` `#D93B3B`, nol *left-border stripe*), masing-masing dengan chip angka tint `#FDECEC` & ikon `AlertTriangle`:
    1. **`01 · Gejala sakit saat tumbuh gigi`:** **Demam tinggi, diare, ruam luas, atau anak tampak lemas**.
    2. **`02 · Tanda nyeri rongga mulut`:** **Bercak putih kapur, lubang gigi, gusi bengkak bernanah, sariawan luas**, atau anak selalu meringis.
    3. **`03 · Hambatan mengunyah persisten`:** Mengemut **berlama-lama hampir di setiap sesi makan** atau di atas **`10–12 bulan`** sering **tersedak / muntah**.
    4. **`04 · Durasi & tren pertumbuhan`:** Penolakan menetap **`> 2 minggu`** atau **berat badan buku KIA mendatar / turun**.
- **Visual Hero:** Grid 4 kartu rujukan super terbaca dengan angka kunci (`> 10–12 bln`, `> 2 minggu`) dalam tipografi `Fredoka 700 tabular-nums` Crimson.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `3:38` Saat VO: *"Pertama, tumbuh gigi disertai demam tinggi, diare, atau lemas"* → Kartu `01` pop-in mantap.
  - `3:43` Saat VO: *"Kedua, terlihat bercak putih kapur, lubang gigi, gusi bernanah, atau si kecil meringis kesakitan"* → Kartu `02` pop-in.
  - `3:49` Saat VO: *"Ketiga, ia mengemut berlama-lama hampir di setiap sesi makan, atau sering tersedak dan muntah"* → Kartu `03` pop-in dengan chip **`> 10–12 bln · Persisten`** menyala.
  - `3:55` Saat VO: *"Keempat, penolakan berlangsung lebih dari dua minggu, atau kurva berat badannya di buku KIA mendatar"* → Kartu `04` pop-in dengan chip **`> 2 minggu`** & **`Buku KIA`** menyala.
- **Detail Visual di Luar VO (Balanced Presentation):** Setiap kartu menambahkan butir klinis pelengkap dari `<Callout type="doctor">` MDX yang tidak perlu dideklamasi panjang di VO: Kartu `01` memuat **`ruam luas`**, Kartu `02` memuat **`lubang kecokelatan/hitam`** & **`sariawan luas`** + tag rujuk **`Sp.KGA`**, Kartu `03` menampilkan ambang usia **`> 10–12 bulan`** setiap bertemu tekstur bergumpal, dan Kartu `04` menegaskan tren **`mendatar / menurun di Buku KIA`** dengan ikon rujukan **`Sp.A / Sp.KGA`**.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan keselamatan klinis Lesson 2.1 · Evaluasi Dokter Spesialis Anak (Sp.A) / Dokter Gigi Anak (Sp.KGA)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus mengikuti urutan baca kiri-atas → kanan-bawah. **Transisi keluar (`4:00.2–4:01.0`):** keempat kartu menyusut rapi masuk ke samping saat tirai **Horizontal Whip-Wipe** menyapu kanvas menjadi **Deep Navy `#0F1A30`** untuk `s10`.
- **Cue Musik & SFX:** 4× `sfx_wood_tick` terukur sinkron 4 kartu rujukan; `sfx_soft_whoosh` ke `s10`.

---

### Scene `s10` · Penutup & Jembatan ke Lesson 2.2
- **Timing & Act:** `4:01–4:17` (`16s`, termasuk 1.8s hold & tail musik bersih) · Act 4: Penutup & Langkah Lanjut
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`, kiri-bawah) & **Star Yellow** `#FCBF10` (`opacity 0.14`, kanan-atas).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.2` (`Fredoka 700 tabular-nums`, `260px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` (`56×56px`).
  - Tengah-atas (`y: 225`): 4 titik centang mini Teal (4 hal Lesson 2.1) + headline kinetik `Fredoka 700`, `62px`, `#FFFFFF`: **`Piring & mulut nyaman, kini cek meja makan`**.
  - Tengah-bawah (`y: 465`): 2 kartu aksi sejajar (`rx: 24px`, border keliling `1.5px`, nol *left-border stripe*):
    - **Kartu Kiri (`#0E7C64` fill):** **`Coba mitos vs fakta, studi kasus & kuis 2.1`** *(di halaman bacaan)*.
    - **Kartu Kanan (`#1A2744` fill, border `#12977A`) + `illo-video.svg` + `ArrowRight`:** **`Lanjut: Lesson 2.2 →`**: **`Suasana Meja Makan, Screen Time & Pola Pengasuh`**.
- **Visual Hero:** 4 titik centang Teal berbaris rapi terhubung panah bercahaya Star Yellow menuju kartu jembatan **Lesson 2.2**.
- **Teks On-Screen & Kinetic Word-Sync:**
  - `4:02` Saat VO: *"masakan sudah gurih dan gusinya nyaman, tapi si kecil tetap butuh layar ponsel atau aturan pengasuh bertabrakan"* → 4 titik centang + headline pop-in, ikon `illo-video.svg` berkedip lembut.
  - `4:09` Saat VO: *"yuk lanjut ke Lesson dua titik dua: Suasana Meja Makan, Screen Time, dan Pola Pengasuh"* → Kartu kanan **`Lesson 2.2`** menyala Star Yellow pada tombol panah.
- **Detail Visual di Luar VO (Balanced Presentation):** Di atas headline, 4 titik centang Teal disertai label rekap mini (*scrubber tags*): `Lemak 30–45%` · `Diemut vs dilepeh` · `Tekstur < 9–10 bln` · `Gigi aman`. Kartu Kiri merinci 3 fitur interaktif halaman bacaan (`2 Kartu Mitos vs Fakta · Studi Kasus Gusi Ngilu · Kuis 2.1`), sementara Kartu Kanan menampilkan 3 pratinjau cepat Lesson 2.2 (`Batas WHO 2019 · Sapih Layar 7 Hari · 3 Aturan Serumah`).
- **Sitasi Mikro (`source_on_screen`):** Tidak ada (penutup & jembatan ke Lesson 2.2).
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `1.8s` sebelum musik berakhir mulus di `4:17`.
- **Cue Musik & SFX:** Resolusi akor G Mayor penuh + `sfx_chime_warm` di `4:11`; fade-out audio rapi di `4:17`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim (`l-2-1`)

| Angka / Klaim di Video | Cocok dengan MDX (`02-01`)? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| Penyebab tersering GTM batita adalah praktik makan harian, bukan penyakit langka; materi adalah edukasi harian (bukan pengganti Sp.A / Sp.KGA) | Ya (100% cocok) | `idai-2015-gtm` (`edukasi_klinis`) | Modul 2 dimulai dari 3 pelajaran harian (`2.1–2.3`) sebelum 1 pelajaran kondisi kesehatan (`2.4`) |
| Menu monoton memicu bosan; suhu terlalu panas atau dingin menggumpal bikin menolak di suapan pertama | Ya | `rsa-ugm-2025-gtm` (`edukasi_klinis`) | Sajikan hangat kuku dan variasikan karbohidrat & lauk hewani |
| **Lemak sehat `30–45%` total kalori** (santan, mentega, minyak) + variasi penampilan & rasa agar menu menarik dan padat energi | Ya | `idai-2020-nutrisi-bayi-batita` (`edukasi_klinis`) | **Wajib pisahkan:** rempah dapur alami (bawang, daun salam, serai, jahe, kaldu) dibingkai sebagai **kiat kuliner rumahan**, bukan kutipan resmi/verbatim IDAI (2020). Angka `30–45%` tampil tajam di cincin kalori layar sementara VO mengalir natural |
| *Messy play* ringan di luar jam makan (meremas potongan **buah matang** tanpa target dimakan) membantu indra anak akrab dengan tekstur basah/licin | Ya | `coulthard-2018-sensory-play` (pilot RCT, `n = 83`, 5 minggu) | **Wajib jujur:** contoh di VO & visual khusus **buah matang** karena studi menguji penerimaan buah (tidak menguji sayur) |
| Bagan cepat diemut (*pocketing*) vs dilepeh: rapikan jarak makan & suasana tenang (aturan jadwal lengkap di Modul 4), perkecil suapan, tambah kuah/lemak; bila menetap + tersedak/muntah → evaluasi oromotor | Ya | `wilson-2021-oral-sensorimotor` (`systematic_review`, 21 studi) | Menyesuaikan tekstur & mengecilkan suapan adalah **kiat praktis harian**, bukan klaim terapi klinis ajaib penyembuh *pocketing*; tidak membocorkan aturan batas 30 menit lebih awal |
| Setelah MPASI **`6 bulan`**, **sebelum usia `9–10 bulan`** adalah waktu terbaik mengenalkan makanan bergumpal lunak (*lumpy solids*) lulus **Uji Penyet Dua Jari**; bila terlanjur lewat tetap bisa dilatih bertahap | Ya | `idai-2020-nutrisi-bayi-batita` & `coulthard-2009-lumpy-solids-alspac` (kohort ALSPAC, `n = 7.821`) | Sifatnya asosiasi risiko jangka panjang (`aOR` tampil ringkas di visual `s05`), **bukan vonis permanen**. Wajib sertakan kalimat penenang untuk orang tua |
| Mengunyah tepat waktu melatih otot pipi & rahang bertahap serta mengurangi sisa makanan lunak lengket pemicu plak dan gigi berlubang | Ya | `almotairy-2021-food-hardness-chewing`, `ugolini-2025-diet-consistency-crossbite`, `boo-gordillo-2024-nutrition-jaws-pilot` | **Jangan klaim berlebih:** jangan sebut diet lunak pasti menyebabkan gigi berjejal (*crowding*, `p = 0,333`) atau *overjet* |
| Gigi pertama muncul sekitar **`6–10 bulan`**; redakan aman dengan *teether* karet padat dingin kulkas / kain lembap bersih dingin (**bukan beku keras**) + pijat lembut gusi jari bersih | Ya | `aap-healthychildren-2025-teething` (`edukasi_klinis`) & `fda-2024-teething-benzocaine` (`pedoman`) | Jangan tampilkan es batu atau *teether* beku padat sebagai anjuran |
| Larangan keras gel **benzokain** (risiko ***methemoglobinemia* fatal**), **lidokain topikal** (risiko kejang & gangguan jantung), dan kalung *amber*/manik; **tumbuh gigi bukan penyebab demam tinggi atau diare** | Ya | `aap-healthychildren-2025-teething` & `fda-2024-teething-benzocaine` (`pedoman`) | VO menyampaikan tegas & ramah telinga (*"gangguan oksigen darah fatal"*), sementara layar Alert Crimson (`s08`) menyorot tajam **`Methemoglobinemia fatal`** & **`AAP (2025) & FDA (2024)`**. Lesson 2.1 adalah Rumah Utama keamanan *teething* |
| Kenali **bercak putih kapur** di garis gusi gigi depan atas sebagai tanda awal **karies dini (ECC)** pemicu ngilu tersembunyi penyebab GTM; rujuk silang rutinitas sikat gigi berfluoride ke **Lesson 4.5** & kunjungan gigi pertama (*Dental Home*) ke **Lesson 5.2** | Ya | `aapd-2025-ecc-policy` (`pedoman`, revisi 2025) | Detail protokol `1.000 ppm` sebutir beras/kacang polong & jadwal *Dental Home* `≤ 12 bln` sengaja disimpan untuk Rumah Utamanya (`4.5` & `5.2`) agar 0 overlap |
| 4 tanda wajib ke Sp.A / Sp.KGA: demam tinggi/diare/lemas saat tumbuh gigi; bercak putih kapur/lubang/gusi bernanah/meringis; mengemut berlama-lama hampir di setiap sesi makan atau tersedak/muntah di atas `10–12 bulan`; penolakan `> 2 minggu` atau BB buku KIA mendatar/turun | Ya | Sintesis klinis MDX `02-01` (AAP 2025, AAPD 2025, evaluasi Sp.A / Sp.KGA) | Ditampilkan bersih di `s09` dengan angka kontras tinggi tanpa premature spoiler `"30 menit"` |

### Daftar Larangan (Do Not Say / Do Not Show · `l-2-1`)

1. **Dilarang** menjejali VO dengan deretan nama peneliti, *aOR*, *p-value*, atau statistik studi mentah (sajikan angka & sumber secara seimbang dan progresif di visual layar serta akordeon *Dasar Ilmiah* MDX; VO harus tetap hangat, mengalir natural, dan mudah dipahami Bunda dan Ayah).
2. **Dilarang** mengklaim rempah dapur alami sebagai kutipan resmi/verbatim **IDAI (2020)**. Pisahkan tegas anjuran IDAI (`lemak sehat 30–45% kalori` + variasi menu) dari **kiat kuliner rumahan**.
3. **Dilarang** mengklaim *messy play* terbukti meningkatkan makan **sayur** berdasarkan Coulthard et al. (2018), karena studi khusus menguji **buah**.
4. **Dilarang** mengklaim tekstur tertentu "terbukti klinis menyembuhkan *pocketing*" atau membuat orang tua yang terlanjur lewat usia `10 bulan` merasa bersalah atau panik (selalu bingkai sebagai hal yang tetap bisa dilatih bertahap).
5. **Dilarang** mengklaim makanan lunak "pasti menyebabkan gigi berjejal (*crowding*) atau *overjet*/*tonggos*" (bertentangan dengan temuan nol-signifikansi pada Ugolini 2025 & Boo Gordillo 2024).
6. **Dilarang** menganjurkan benda beku keras, gel benzokain, lidokain topikal, atau kalung *amber*/manik saat tumbuh gigi, dan **dilarang** menyebut demam tinggi atau diare sebagai gejala wajar tumbuh gigi.
7. **Dilarang** membocorkan prematur aturan `"batas 30 menit"` (milik Modul 4) maupun detail protokol sikat gigi `1.000 ppm` sebutir beras/kacang polong & jadwal *Dental Home* `≤ 12 bulan` (milik Lesson 4.5 & 5.2). Cukup kenalkan bercak putih kapur (ECC) sebagai sumber ngilu pemicu GTM lalu rujuk silang ke 4.5 & 5.2.
8. **Dilarang** menggunakan kata singkatan informal sapaan orang tua, merek komersial apa pun, **maskot**, **wajah/karakter manusia**, **emoji**, atau ***left-border stripe*** pada kartu UI.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp />` MDX

### Brief Thumbnail / Poster (`/videos/l-2-1.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan, Star Yellow `#FCBF10` halus di kiri-bawah, serta angka hantu `2.1` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas miring `-2deg`: `MODUL 2 · 2.1` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `92px`, 3 baris sentence-case, terbaca tajam pada skala kecil `320×180`):
    - Baris 1: **`Rasa, tekstur`** (`#FCBF10`)
    - Baris 2: **`& tumbuh gigi`** (`#FFFFFF`)
    - Baris 3: **`Cek piring & mulut`** (`#D5F1E8`)
  - Sub-pill bawah (`#FDECEC` fill, `#B82B2B` teks, `Poppins 600 28px`): `Lemak 30–45% · Naik tekstur <10 bln · Tanpa gel benzokain`.
- **Zona Kanan (`x: 1030–1810`):** Komposisi flat-vector kontras tinggi: cincin lemak sehat `30–45%` + kubus lunak "Uji Penyet Dua Jari" + ikon kain dingin vs siluet tube gel polos dicoret Alert Crimson (100% geometris bersih).
- **Branding:** `logo-mark.svg` Kidomido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji, nol left-border stripe.**

### Peta Saran `<Timestamp />` untuk `content/modul-02/02-01-rasa-tekstur-oromotor-gigi.mdx`
*(Saran penempatan setelah video dirender; jangan mengubah file MDX pada tahap brief produksi ini)*

| Bagian / Heading MDX (`02-01-rasa-tekstur-oromotor-gigi.mdx`) | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| Tepat di bawah `<Callout type="story" title="Sebelum panik memikirkan penyakit berat, cek dulu isi piring dan mulutnya">` | `<Timestamp t="0:27" label="Lihat peta 4 hal dekat piring & mulut di video" />` | `s02`: Peta 4 kuadran pembuka Lesson 2.1 |
| `## 1. Bosan Rasa, Suhu, atau Menu Terlalu Hambar` | `<Timestamp t="0:42" label="Simak lemak sehat 30–45% IDAI, rempah rumahan & messy play buah" />` | `s03`: Cincin lemak sehat IDAI 2020 & kiat dapur |
| `## 2. Makanan Diemut (*Pocketing*) vs Dilepeh` | `<Timestamp t="1:16" label="Lihat bagan cepat membedakan diemut vs dilepeh" />` | `s04`: Diagram 2 jalur cepat di meja makan |
| `## 3. Kenapa Naik Tekstur Tepat Waktu Penting untuk Mengunyah & Gigi?` | `<Timestamp t="1:44" label="Pahami waktu terbaik <9–10 bulan, 3 manfaat & penenang bila lewat" />` | `s05`–`s06`: Uji Penyet Dua Jari, 3 manfaat, & dukungan tanpa panik |
| `## 4. Tumbuh Gigi yang Aman & Kesehatan Rongga Mulut` | `<Timestamp t="2:36" label="Cara aman tenangkan gusi & kenali bercak putih kapur (ECC)" />` | `s07`: *Teether*/kain dingin bersih, bercak putih kapur (ECC), & rujuk silang Lesson 4.5 / 5.2 |
| Tepat di atas `<Callout type="warning" title="Larangan Tegas: Hindari Gel Benzokain/Lidokain & Waspadai Demam Tinggi">` | `<Timestamp t="3:10" label="Peringatan tegas larangan gel benzokain & lidokain (AAP/FDA)" />` | `s08`: Layar Alert Crimson risiko *methemoglobinemia* & bukan demam tinggi/diare |
| Tepat di atas `<Callout type="doctor" title="Kapan Harus ke Dokter?">` | `<Timestamp t="3:34" label="Cek 4 tanda kapan si kecil harus segera ke dokter" />` | `s09`: Grid 4 tanda rujukan Sp.A / Sp.KGA |
