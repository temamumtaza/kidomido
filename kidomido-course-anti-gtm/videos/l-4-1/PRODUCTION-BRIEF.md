# Production Brief · Lesson 4.1: Tiga Pilar Feeding Rules & Ergonomi Duduk (`l-4-1`)

> **Status:** Siap Produksi Penuh (HyperFrames `1920×1080` · 30 fps · HTML + CSS + GSAP 3 `window.__timelines`).  
> **Peringatan Orisinalitas:** 100% produksi orisinal Kursus Anti-GTM Kidomido. **Dilarang** mendaur ulang aset/komposisi `Kidomido Intro`.

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Video & Lesson** | `l-4-1` · Modul 4, Lesson `4.1`: **Tiga Pilar Feeding Rules & Ergonomi Duduk** |
| **Sumber MDX & Evidence** | [04-01-tiga-pilar-feeding-rules.mdx](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/content/modul-04/04-01-tiga-pilar-feeding-rules.mdx) · [modul-04-evidence.md](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/research/modul-04-evidence.md) (`M4-C01`) · Acuan Visual: `public/videos/l-1-1/` |
| **Target Durasi** | **3:35** (`215 detik` · `6.450 frame` pada 30 fps) |
| **Jumlah Kata VO** | **474 kata** ([vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-1/vo-script.txt)) · Ritme presenter natural **~132,3 WPM** efektif (~136 WPM bicara aktif + jeda antar-scene & *hold* penutup) |
| **Prinsip Narasi vs Visual** | **Angka Kunci Diucapkan Langsung × Visual Kinetik Memperkuat (*Spoken Core Numbers, Kinetic Visual Depth*):** VO dibuka langsung dengan analogi kursi bar tinggi lalu menyebutkan alasan klinis batas `30 menit` (Goday 2019), stop tenang `10–15 menit`, 4 detail mikro Pilar Prosedur, dan ergonomi 4 titik tumpu `90–90–90` + trik *footrest* di rumah (`0×` frasa "di layar"). Visual memperkuatnya dengan penggaris durasi `30 menit`, urutan *solid first*, rantai biomekanik panggul–rahang, dan blueprint kursi makan polos tanpa mengulang materi jadwal/layar dari Modul 2. |
| **Ritme Editing & Densitas Visual** | **Hyper-Editing / Kinetic Editing · Fast-Paced Rapid Cuts (Hampir Tiap Kata Ada Visualnya):** Tipografi bold Fredoka super kinetik dengan potongan cepat (`0.15s–0.28s` *snap-slam* / *whip-cut* / *match-cut* / *punch-in*), dan hampir setiap `1–3 kata` (`0.3–1.2 detik` mengikuti `vo-sXX.transcript.json`) wajib memicu kejadian visual nyata. Dilarang layar diam > `1.2 detik` saat VO berbicara. |
| **Engine TTS & Urutan Terkunci** | **Wajib berurutan:** (1) Generate VO per scene dulu via **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`, Bahasa Indonesia, suara `Putri - Soft & Friendly`)** + word timestamps `vo-sXX.transcript.json` → (2) Susun **Storyboard & Word-Level Beat Sheet** terkunci ke timestamp aktual VO → (3) Bangun komposisi HyperFrames sinkron tiap kata dengan BGM auto-ducking & SFX rapat. |
| **Larangan Generative Image (100% Kode)** | **Dilarang keras** memakai *generative image* / AI raster PNG-JPG / foto stok. Visual hanya boleh menggunakan **generatif vektor SVG multi-part animatable**, **Three.js / WebGL 3D prosedural** (*seek-safe*, dikendalikan GSAP `window.__timelines`), atau **Canvas 2D / Lottie / CSS 3D**. |
| **Jumlah Scene** | **9 scene** (`s01`–`s09`) dalam 4 Act |
| **Arc Emosi** | Empati sensori lewat analogi kursi bar tanpa pijakan (`s01`) → Jernih melihat peta 3 Pilar IDAI tanpa mengulang Modul 2 (`s02`) → Paham alasan klinis batas `30 menit` & stop tenang `10–15 menit` (`s03`–`s04`) → Terbantu oleh 4 detail mikro Pilar Prosedur (`s05`–`s06`) → Mantap menata postur `90–90–90` dan *footrest* hemat di rumah (`s07`–`s08`) → Siap praktik malam ini & masuk Lesson `4.2` (`s09`) |
| **Mesin & Tipografi** | HyperFrames (`1920×1080`, 30 fps, GSAP 3) · **Fredoka** (`600–700`, `public/fonts/Fredoka.woff2`, *sentence case* wajib untuk judul/kartu ≥ 4 kata; ALL-CAPS hanya untuk akronim & micro-tag ≤ 3 kata seperti `MODUL 4 · 4.1`, `30:00`, `PFD`, `90·90·90`; `font-variant-numeric: tabular-nums`) + **Poppins** (`400–600`, label instrumen & sitasi mikro `24–28px`) |

### Palet Dominan · Palette v1.1 "Teal Kalem"

| Peran Visual | Token | Hex Utama | Hex Gelap / Hover (700) | Hex Permukaan Lembut (100) |
| :--- | :--- | :--- | :--- | :--- |
| **Panggung Gelap & Teks Utama** | Navy | `#1A2744` | `#0F1A30` | `#E8EBF2` |
| **Prosedur Aman, Solid First & Footrest** | Teal | `#12977A` | `#0E7C64` | `#D5F1E8` |
| **Kursi Tanpa Pijakan & Lap Tiap Suap** | Kidomido Red | `#FF5757` | `#E5483F` | `#FFE4E0` |
| **Batas Stop 10–15 Menit & Sorotan 90–90–90** | Star Yellow | `#FCBF10` | `#C99300` | `#FFF2C7` |
| **Konsensus PFD & Prinsip Biomekanik** | Slate | `#5B6B8F` | `#45557A` | `#E8EBF2` |
| **Zona > 30 Menit Inefficient Feeding** | Alert Crimson | `#D93B3B` | `#B82B2B` | `#FDECEC` |
| **Kanvas Terang & Permukaan Kartu** | Off-white / Surface | `#F6F7F4` | `#F1F0EA` | `#FFFFFF` |

### Daftar Aset SVG & Brand Wajib

> **Aturan visual keras (zero tolerance):**  
> **Tanpa maskot, tanpa wajah atau karakter manusia, tanpa emoji, tanpa garis tepi kiri tebal (*left-border stripe*) pada kartu.** Semua penanda kategori kartu memakai **ikon Lucide (stroke `2px`) dalam chip tint-100 (`56×56px` / `64×64px`)** atau **slab pill badge miring (`-2deg` s.d. `-3deg`)**. Zero merek komersial kursi makan atau perlengkapan makan.

1. **Aset Brand Eksisting (`public/brand/`):**
   - `logo-mark.svg`: Wordmark Kidomido (`s01`, `s09`).
   - `illo-bowl.svg`: Mangkuk sup hangat pembuka (`s01`) & porsi kecil (`s05`).
   - `illo-heart.svg`: Aksen suasana makan tenang (`s09`).
2. **Aset Flat-Vector SVG Custom (Orisinal untuk `l-4-1`):**
   - `barstool-dangling-hook.svg`: Skema kursi bar tinggi bergoyang halus tanpa pijakan kaki di samping `illo-bowl.svg` mengepul hangat, dengan penanda `5 menit → pinggul pegal` yang bermorfosis menjadi siluet kursi makan berkaki rata (`s01`).
   - `three-pillars-bridge.svg`: 3 kolom arsitektur IDAI (`Jadwal`, `Lingkungan`, `Prosedur`) dengan lencana centang halus `Sudah dirapikan di Modul 2` pada kolom 1–2 dan sorotan penuh pada `Batas 30 mnt`, `4 Detail Prosedur`, serta `Ergonomi Duduk` (`s02`).
   - `mealtime-ruler-30m.svg`: Penggaris durasi makan horizontal (`0–30 mnt` Teal vs zona merah `> 30 mnt` Alert Crimson: *Inefficient oral feeding · Goday et al., 2019*) (`s03`).
   - `stop-window-10to15.svg`: Stopwatch melingkar menunjukkan 2 jalur: aktif makan (`maks 30 mnt`) vs konsisten menolak (`stop tenang 10–15 mnt`), plus strip buku catatan durasi `> 30 mnt / cepat lelah` (`s04`).
   - `procedure-pair-12.svg`: Dua panel besar berdampingan: Kiri (`1. Porsi kecil bertahap` dengan mangkuk porsi ramah + tanda `+`); Kanan (`2. Solid first, fluid last`: panah padat menuju gelas minum di akhir) (`s05`).
   - `procedure-pair-34.svg`: Dua panel besar berdampingan: Kiri (`3. Makan mandiri` dengan alas makan terbentang & sendok); Kanan (`4. Lap mulut setelah selesai` dengan stempel Coral dicoret ~~`Lap tiap suap`~~) (`s06`).
   - `biomechanics-909090.svg`: Rantai biomekanik vertikal 4 simpul (`Panggul → Batang tubuh → Kepala → Rahang, bibir & lidah`) di kiri berdampingan dengan diagram 3 sudut `90° · 90° · 90°` + telapak menapak di kanan (`s07`).
   - `home-footrest-hacks.svg`: Blueprint kursi makan polos tanpa merek dengan 3 sorotan solusi hemat rumah: `Tinggi tray sejajar siku–dada bawah`, `Gulungan handuk padat di pinggul`, dan `Kotak kokoh / boks penyangga terikat aman` (`s08`).
3. **Ikon Lucide (`stroke-width: 2px`, dalam chip tint-100):** `clock`, `calendar`, `timer`, `utensils`, `armchair`, `shield-check`, `check-circle-2`, `book-open`, `arrow-right`, `layers`.

### Panduan Pelafalan Istilah Medis & Bahasa Inggris

| Tertulis | Cara Pelafalan Natural (Bahasa Indonesia / HeyGen Orca · Putri) | Catatan |
| :--- | :--- | :--- |
| **feeding rules** | *"fi-ding ruls"* | Lancar natural (`s02`) |
| **PFD** | *"pe-ef-de"* | Akronim *Pediatric Feeding Disorder* (`s03`) |
| **Goday** | *"GO-dai"* | Nama penulis utama konsensus PFD 2019 (`s03`) |
| **inefficient oral feeding** | *"in-e-FI-syen O-ral FI-ding"* | Pelan jernih diikuti arti bahasa Indonesianya (`s03`) |
| **solid first fluid last** | *"so-lid fers flu-id last"* | Jeda mikro antar frasa (`s05`) |
| **footrest** | *"fut-rest"* | Natural setelah boks penyangga (`s08`) |
| **Schedule Builder** | *"ske-jul bil-der"* | Widget interaktif di bawah bacaan (`s09`) |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

### Profil Vokal & Delivery
- **Persona:** Presenter edukasi parenting yang hangat, luwes, dan membebaskan stres meja makan, berbicara akrab kepada **"Bunda dan Ayah"** tentang **"si kecil"**.
- **Tempo Target:** **~132,3 WPM efektif** (~136 WPM bicara aktif + jeda antar-scene), renyah dan visual di analogi kursi bar pembuka (`s01`), sedikit melambat (~126 WPM) saat menyebut konsensus PFD Goday 2019 (`s03`), patokan stop sepuluh sampai lima belas menit (`s04`), dan sudut sembilan puluh derajat (`s07`).
- **Dinamika Emosi:**
  - `s01`: Akrab, imajinatif hangat (*"Bayangkan Bunda sedang makan sup hangat di kursi bar yang sangat tinggi..."*).
  - `s02`–`s04`: Jernih, terstruktur, tegas lembut pada alasan klinis batas 30 menit.
  - `s05`–`s06`: Praktis, melegakan, penuh tips mikro yang langsung terasa di meja makan.
  - `s07`–`s08`: Logis dan membebaskan (*"tanpa membeli kursi makan bermerek mahal"*).
  - `s09`: Mengajak aksi ringan malam ini dan membuka rasa penasaran ke Lesson `4.2`.

### Spesifikasi Generate VO Wajib (HeyGen TTS · `hf-media` · Engine `Orca`)

- **Engine TTS Wajib:** **HeyGen TTS bawaan HyperFrames (`hf-media`, engine `Orca`)**
- **Bahasa & Suara Wajib:** **Bahasa Indonesia (`id`), `Putri - Soft & Friendly`**
- **Input Naskah:** `videos/l-4-1/vo-script.txt` (pecah tepat **9 paragraf = `s01`–`s09`**, 100% plain text TTS-safe bebas markdown, angka mentah, dan simbol)
- **Output Wajib per Scene:** `public/videos/l-4-1/assets/audio/vo-s01.mp3`..`vo-s09.mp3` beserta word-level timestamps `vo-s01.transcript.json`..`vo-s09.transcript.json`
- **Urutan Produksi Terkunci:** **(1) Generate VO dulu** untuk seluruh 9 scene + ukur durasi aktual tiap clip via `ffprobe` → **(2) Susun Storyboard & Word-Level Beat Sheet (`STORYBOARD-BEATS.md`)** yang memetakan **hampir setiap `1–3 kata` (`0.3–1.2 detik`)** ke visual *Hyper-Editing / Rapid Cuts* → **(3) Bangun komposisi HTML/GSAP** dengan Track 2 `voiceover` sudah terpasang sejak preview pertama.
- **Catatan Intonasi & Pelafalan (QC Audio / Talent Opsional):** *"Bacakan dalam Bahasa Indonesia yang hangat, akrab, dan mengalir seperti presenter parenting tepercaya untuk Bunda dan Ayah. Tempo nyaman sekitar 132 sampai 136 kata per menit dengan jeda bernapas alami antar-paragraf. Mulai dengan nada bercerita visual yang akrab saat mengajak membayangkan makan sup hangat di kursi bar tinggi. Lafalkan feeding rules (fi-ding ruls), PFD (pe-ef-de), Goday (GO-dai), inefficient oral feeding (in-e-FI-syen O-ral FI-ding), solid first fluid last (so-lid fers flu-id last), footrest (fut-rest), dan Schedule Builder (ske-jul bil-der) dengan jernih dan mengalir."*

### Arahan Musik Bed (BGM) & Ducking
- **Karakter Musik:** *Calm Practical Rhythm*, **98–104 BPM**, *warm acoustic marimba* + *felt piano* lembut + *plucked acoustic guitar* ringan + *shaker* halus.
- **Aturan Mixing & Ducking:**
  - **Saat VO aktif:** Ducking **`-16` s.d. `-18 dB`** (`data-volume="0.18"` s.d. `"0.21"`).
  - **Swell antar-Act (`0:26`, `1:39`, `2:24`) & Outro (`3:29–3:35`):** Naik lembut ke **`-10 dB`** (`data-volume="0.32"` s.d. `"0.36"`).
  - **Khusus `s07` (prinsip biomekanik):** Tipiskan perkusi agar alur stabilitas panggul–rahang terdengar sangat jernih.

### Palet SFX Mikro Halus
- `sfx-wood-pop.wav`: Ketukan marimba hangat untuk munculnya 3 pilar, kartu prosedur, dan 4 titik tumpu (`-18 dB`).
- `sfx-timer-chime.wav`: Denting pengatur waktu halus pada `30 mnt` & `10–15 mnt` (`s03`–`s04`, `-18 dB`).
- `sfx-stamp-soft.wav`: Klik datar halus saat stempel `Lap tiap suap` dicoret (`s06`, `-19 dB`).
- `sfx-snap-lock.wav`: Klik ergonomis lembut saat 4 titik tumpu `90–90–90` dan *footrest* terkunci (`s07`–`s08`, `-17 dB`).
- `sfx-check-bell.wav`: Denting hangat saat Schedule Builder menyala (`s09`, `-16 dB`).
- `sfx-soft-whoosh.wav`: Sapuan angin sangat halus antar-scene (`-22 dB`).

---

## 3. Naskah VO Lengkap: Director's Read (Beranotasi)

> **Sinkronisasi 100%:** Seluruh kata lisan (tanpa `[...]` dan `**`) identik 100% (**474 kata**) karakter-demi-karakter dengan [vo-script.txt](file:///Users/temamumtaza/Documents/kidomido-course/kidomido-course-anti-gtm/videos/l-4-1/vo-script.txt).

### [s01 · 0:00–0:26] Hook Analogi: Makan Sup Hangat di Kursi Bar Tanpa Pijakan *(57 kata)*
[hangat, mengajak membayangkan dengan hidup] Bayangkan Bunda sedang makan **sup hangat** di **kursi bar yang sangat tinggi** sampai kedua kaki **menggantung di udara tanpa pijakan**. Baru **lima menit** saja pinggul terasa pegal dan badan condong mencari tumpuan. [empatik, klik] Persis itulah yang dialami balita setiap kali makan di **kursi tanpa pijakan kaki**. Di pembuka **Modul empat** ini, kita membenahi **prosedur dan ergonomi meja makan**.

### [s02 · 0:26–0:50] Peta Tiga Pilar Feeding Rules & Fokus Baru Modul 4 *(54 kata)*
[presenter jernih, terstruktur] Aturan makan atau **feeding rules** dari **Ikatan Dokter Anak Indonesia** tersusun atas **tiga pilar**: **Jadwal**, **Lingkungan**, dan **Prosedur**. Di Modul dua kita sudah merapikan ritme jadwal teratur dan menenangkan lingkungan meja makan. [fokus, antusias hangat] Sekarang kita fokus pada bagian yang paling sering terlewat: **batas durasi tiga puluh menit**, **empat detail mikro prosedur**, dan **posisi duduk ergonomis**.

### [s03 · 0:50–1:14] Alasan Klinis Batas Maksimal 30 Menit (Konsensus PFD Goday 2019) *(53 kata)*
[tegas lembut, meyakinkan] Mari lihat alasan klinis di balik batas **maksimal tiga puluh menit**. Konsensus internasional **gangguan makan anak** oleh **Goday tahun dua ribu sembilan belas** mencatat durasi makan **lewat tiga puluh menit** sebagai tanda **proses makan yang sudah tidak efisien**. Sesi yang terus molor hanya membuat anak kelelahan dan membuyarkan sinyal lapar menuju jadwal berikutnya.

### [s04 · 1:14–1:39] Stop Tenang Menit 10–15 & Catatan Durasi Evaluasi *(56 kata)*
[tenang, praktis, lalu protektif ringan] Batas **tiga puluh menit** berlaku selama si kecil masih aktif makan. Apabila selama **sepuluh sampai lima belas menit** pertama ia konsisten menolak, **tutup sesi dengan tenang** tanpa marah atau membujuk. [jeda 0.3s] Bila anak terus butuh **lebih dari tiga puluh menit** untuk menghabiskan porsi kecil atau tampak **cepat lelah mengunyah**, catat durasinya di buku catatan untuk bahan evaluasi.

### [s05 · 1:39–2:03] Pilar Prosedur (1 & 2): Porsi Kecil & Solid First, Fluid Last *(54 kata)*
[ringan, solutif] Sekarang lihat **empat detail mikro** pada **Pilar Prosedur** yang langsung mengubah suasana makan. Pertama, sajikan **porsi kecil** lebih dulu agar mangkuk tidak mengintimidasi; Bunda dan Ayah selalu bisa menambah bila ia masih mau. [jeda 0.3s] Kedua, terapkan urutan **makanan padat dulu baru minum**, atau **solid first fluid last**, supaya lambung mungil anak tidak keburu penuh cairan.

### [s06 · 2:03–2:24] Pilar Prosedur (3 & 4): Eksplorasi Makan Mandiri & Lap Mulut di Akhir *(47 kata)*
[hangat, membebaskan] Ketiga, beri ruang **bereksplorasi makan sendiri** memakai sendok atau tangan meski meja agak berantakan; siapkan **alas makan** sejak awal supaya orang tua lebih santai. [jeda 0.3s] Keempat, **lap mulut baru setelah sesi makan selesai**. Mengelap bibir setiap habis satu suapan justru memutus fokus sensori anak dan mengganggu irama kunyahnya.

### [s07 · 2:24–2:50] Biomekanik Postur & Ergonomi 4 Titik Tumpu 90–90–90 *(57 kata)*
[logis, jelas, terstruktur] Kini kembali ke kursi makan. Secara **biomekanik**, kendali **rahang, bibir, dan lidah** bekerja jauh lebih mantap saat **panggul dan batang tubuh** duduk stabil. Terapkan ergonomi **empat titik tumpu sembilan puluh, sembilan puluh, sembilan puluh**: **punggung tegak bersandar** dengan kepala netral, sementara **pinggul, lutut, dan pergelangan kaki** masing-masing membentuk sudut **sembilan puluh derajat** dengan **telapak kaki menapak mantap**.

### [s08 · 2:50–3:13] Trik Praktis di Rumah Tanpa Kursi Mahal *(52 kata)*
[membebaskan, sangat membumi] Semua itu bisa ditata di rumah tanpa membeli **kursi makan bermerek mahal**. Pastikan **tinggi meja sejajar antara siku dan dada bawah** agar bahu rileks. Bila dudukan masih longgar, selipkan **gulungan handuk padat** di samping pinggul dan punggung. Tambahkan **kotak kokoh atau boks penyangga** yang diikat aman sebagai **pijakan kaki** di bawah telapak kaki.

### [s09 · 3:13–3:35] Aksi Malam Ini & Jembatan ke Lesson 4.2 *(44 kata)*
[hangat, mendorong langkah nyata] Sebelum makan malam nanti, **cek pijakan kursi** si kecil dan atur jam harian seragam lewat **alat penyusun jadwal** di bawah bacaan ini agar semua pengasuh satu suara. Begitu posisi duduk dan prosedur rapi, di **Lesson empat titik dua** kita **membagi peran** saat sendok mulai ditolak.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s09`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Deep Navy → `s02` Off-white → `s03` Deep Slate → `s04` Dark Navy → `s05` Deep Teal → `s06` Off-white → `s07` Dark Navy → `s08` Off-white → `s09` Deep Navy. *(0 permukaan sama berurutan, ≥ 2–3 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` · Hook Analogi: Makan Sup Hangat di Kursi Bar Tanpa Pijakan
- **Timing & Act:** `0:00–0:26` (`26s` · frame `0–780`) · Act 1: Empati Sensori & Pembuka Modul 4
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#0F1A30`.
  2. Mesh Glow: Radial glow Kidomido Red `#FF5757` (`opacity 0.16`, kiri) + Teal `#12977A` (`opacity 0.16`, kanan bawah).
  3. Kedalaman: Angka hantu `"04.1"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Atas (`y: 78px`): pill `MODUL 4 · 4.1` (`#12977A` teks putih) + `logo-mark.svg` (kanan atas).
  - Kiri (`x: 120–840`): `barstool-dangling-hook.svg` (kursi bar tinggi polos bergoyang ringan, garis panah Coral menunjuk ruang kosong di bawah kaki tanpa pijakan + `illo-bowl.svg` mengepul hangat).
  - Kanan (`x: 890–1800`): slab pill miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Tiga pilar Feeding Rules dan ergonomi duduk`**, diikuti 2 chip transisi Teal (`Prosedur meja makan`, `Pijakan kaki stabil`).
- **Visual Hero:** Kursi bar tinggi bergoyang tanpa pijakan yang terkunci mantap saat batang pijakan Teal meluncur masuk di bawah kaki.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"makan sup hangat di kursi bar yang sangat tinggi sampai kedua kaki menggantung di udara tanpa pijakan"* → Sketsa kursi bar & mangkuk hangat muncul; zona kosong bawah berkedip Coral `"Tanpa pijakan"`.
  - Saat VO: *"Baru lima menit saja pinggul terasa pegal dan badan condong mencari tumpuan"* → Penanda `5 menit → pinggul pegal` memantul.
  - Saat VO: *"Persis itulah yang dialami balita setiap kali makan di kursi tanpa pijakan kaki"* → Garis koneksi menyambungkan kursi bar ke siluet kursi makan balita.
  - Saat VO: *"pembuka Modul empat ini, kita membenahi prosedur dan ergonomi meja makan"* → Slab judul & 2 chip fokus Teal mengunci rapi.
- **Detail Visual Pelengkap:** Sub-tag mikro `Modul 4 · Tatalaksana praktis di rumah` hadir tenang di bawah judul.
- **Sitasi Mikro di Layar:** Tidak ada (hook analogi pembuka Modul 4).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.03`. **Transisi keluar (`25.2s–26.0s`):** 2 chip fokus meluas menyapu panggung berubah menjadi kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** BGM `98–104 BPM`; `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s02`.

---

### Scene `s02` · Peta Tiga Pilar Feeding Rules & Fokus Baru Modul 4
- **Timing & Act:** `0:26–0:50` (`24s` · frame `780–1500`) · Act 1: Peta 3 Pilar IDAI Tanpa Pengulangan
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Pattern: Dot-grid halus Slate `#E8EBF2` (`spacing 36px`).
  3. Kedalaman: Teks hantu `"3 PILAR"` (`Fredoka 700`, `300px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 88px`): slab miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Tiga pilar Feeding Rules IDAI`**.
  - Tengah (`y: 230–845`): `three-pillars-bridge.svg`: 3 kolom kartu putih tinggi (`500px`, gap `50px`, border keliling `2px`, nol left-border stripe):
    1. **`01 · Jadwal`** (`calendar`, chip `#E8EBF2`): tag tenang `Ritme dirapikan di Modul 2` + sorotan baru **`Batas 30 menit`**.
    2. **`02 · Lingkungan`** (`shield-check`, chip `#E8EBF2`): tag tenang `Suasana tenang dari Modul 2`.
    3. **`03 · Prosedur`** (`utensils`, chip `#FFF2C7`): sorotan penuh **`4 detail mikro + ergonomi duduk`**.
- **Visual Hero:** 3 kolom pilar IDAI yang langsung menyorot 3 fokus baru Lesson `4.1` (`Batas 30 mnt`, `4 Detail Prosedur`, `Ergonomi 90–90–90`).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"feeding rules dari Ikatan Dokter Anak Indonesia tersusun atas tiga pilar: Jadwal, Lingkungan, dan Prosedur"* → 3 kolom pilar naik berurutan (`stagger 0.3s`).
  - Saat VO: *"Di Modul dua kita sudah merapikan ritme jadwal teratur dan menenangkan lingkungan meja makan"* → Badge centang halus `Modul 2 ✓` menyala di Kolom 1 dan 2.
  - Saat VO: *"batas durasi tiga puluh menit, empat detail mikro prosedur, dan posisi duduk ergonomis"* → 3 chip fokus Teal/Yellow memantul terang di bagian bawah.
- **Detail Visual Pelengkap:** Lencana atribusi rapi `IDAI (2015, 2016) · UKK NPM IDAI · Bernard-Bonnin (2006)` tampil di atas 3 pilar.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (Hanindita dkk., 2015; Galuh & Prawitasari, 2016) · Bernard-Bonnin (2006)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`49.2s–50.0s`):** chip `Batas 30 menit` melebar horizontal menjadi penggaris durasi di atas Deep Slate `s03`.
- **Cue Musik & SFX:** 3× `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s03`.

---

### Scene `s03` · Alasan Klinis Batas Maksimal 30 Menit (Konsensus PFD Goday 2019)
- **Timing & Act:** `0:50–1:14` (`24s` · frame `1500–2220`) · Act 2: Batas Durasi & Aturan Berhenti
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Slate `#45557A`.
  2. Tekstur: Garis penggaris milimeter tipis putih (`opacity 0.08`).
  3. Kedalaman: Angka hantu `"30:00"` (`Fredoka 700 tabular-nums`, `340px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 86px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Alasan klinis batas maksimal 30 menit`**.
  - Tengah (`y: 250–515`): `mealtime-ruler-30m.svg`: bilah durasi `0 → 30 mnt` (Teal) diikuti zona bahaya `> 30 mnt` (Alert Crimson `#D93B3B`) berlabel **`Inefficient oral feeding`**.
  - Bawah (`y: 565–870`): kartu bukti putih besar (`1660×285px`, `rx: 22px`, border keliling `2px` `#FDECEC`, nol left-border stripe) dengan chip `timer`:
    - Judul: **`Konsensus internasional PFD (Goday et al., 2019 · 15 pakar)`**.
    - Kutipan mikro: *"Prolonged mealtime duration (> 30 minutes) = inefficient oral feeding"* + 2 dampak nyata (`Anak kelelahan`, `Sinyal lapar jadwal berikutnya buyar`).
- **Visual Hero:** Penggaris durasi `0–30–60 mnt` dengan jarum bergerak melewati garis `30 mnt` memicu nyala zona merah konsensus PFD.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"batas maksimal tiga puluh menit"* → Bilah Teal terisi mantap tepat di garis `30 MNT`.
  - Saat VO: *"Konsensus internasional gangguan makan anak oleh Goday tahun dua ribu sembilan belas mencatat durasi makan lewat tiga puluh menit sebagai tanda proses makan yang sudah tidak efisien"* → Zona merah `> 30 mnt` & kartu Goday (2019) menyala tegas.
  - Saat VO: *"membuat anak kelelahan dan membuyarkan sinyal lapar menuju jadwal berikutnya"* → 2 chip dampak Coral pop-in di kanan kartu.
- **Detail Visual Pelengkap:** Tag jurnal mikro `JPGN 2019 · PMC6314510` hadir rapi di sudut kartu bukti.
- **Sitasi Mikro di Layar:** `Sumber: Goday et al., JPGN (2019, PMC6314510, Konsensus 15 pakar PFD)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`1:13.2–1:14.0`):** garis batas `30 mnt` melingkar menjadi stopwatch di panggung Dark Navy `s04`.
- **Cue Musik & SFX:** `sfx-timer-chime.wav` pada garis `30 mnt`; `sfx-soft-whoosh.wav` ke `s04`.

---

### Scene `s04` · Stop Tenang Menit 10–15 & Catatan Durasi Evaluasi
- **Timing & Act:** `1:14–1:39` (`25s` · frame `2220–2970`) · Act 2: Aturan Stop Netral & Catatan Durasi
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow **Star Yellow** `#FCBF10` (`opacity 0.16`, kiri) + **Teal** `#12977A` (`opacity 0.14`, kanan).
  3. Kedalaman: Angka hantu `"10–15"` (`Fredoka 700 tabular-nums`, `310px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 80px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`Aturan berhenti tenang di menit 10 sampai 15`**.
  - Kiri (`x: 120–810, y: 230–840`): `stop-window-10to15.svg` (stopwatch melingkar: busur Teal `0–30 mnt · Aktif makan` vs jendela Star Yellow `10–15 mnt · Stop tenang bila tetap menolak`).
  - Kanan (`x: 870–1800, y: 230–840`): 2 kartu tersusun vertikal (`#1A2744`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu Atas (Border `#FCBF10`):** **`Konsisten menolak di 10–15 menit pertama?`** → *Tawarkan netral tanpa marah atau bujukan, lalu tutup sesi dengan tenang (IDAI 2015 & 2016)*.
    2. **Kartu Bawah (Border `#5B6B8F`, ikon `book-open`):** **`Catatan observasi durasi di rumah`** → *Terus butuh > 30 menit untuk porsi kecil atau cepat lelah mengunyah? Catat durasinya di buku catatan untuk bahan evaluasi*.
- **Visual Hero:** Stopwatch melingkar yang membedakan jelas `30 mnt (aktif makan)` vs `10–15 mnt (stop menolak)` + kartu buku catatan durasi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Batas tiga puluh menit berlaku selama si kecil masih aktif makan"* → Busur Teal `0–30 mnt` menyala penuh.
  - Saat VO: *"sepuluh sampai lima belas menit pertama ia konsisten menolak, tutup sesi dengan tenang"* → Sektor Star Yellow `10–15 mnt` terkunci bersama Kartu Atas.
  - Saat VO: *"lebih dari tiga puluh menit untuk menghabiskan porsi kecil atau tampak cepat lelah mengunyah, catat durasinya di buku catatan"* → Kartu Bawah dengan ikon `book-open` menyala rapi.
- **Detail Visual Pelengkap:** Penanda mikro `30 mnt bukan kewajiban menahan anak yang menolak` meluruskan salah kaprah umum.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (2015 & 2016) · Goday et al. (2019)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`1:38.2–1:39.0`):** stopwatch meluas penuh menyapu layar menjadi Color-block Deep Teal `s05`.
- **Cue Musik & SFX:** `sfx-timer-chime.wav` pada `10–15 mnt`; `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s05`.

---

### Scene `s05` · Pilar Prosedur (1 & 2): Porsi Kecil & Solid First, Fluid Last
- **Timing & Act:** `1:39–2:03` (`24s` · frame `2970–3690`) · Act 2: Empat Detail Mikro Pilar Prosedur (1–2)
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Teal `#0E7C64`.
  2. Pattern: Dot-grid halus putih (`opacity 0.08`, spacing `44px`).
  3. Kedalaman: Teks hantu `"PROSEDUR"` (`Fredoka 700`, `220px`, putih `opacity 0.06`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 82px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Pilar 3 · Empat detail mikro prosedur (1 dan 2)`**.
  - Tengah (`y: 225–865`): `procedure-pair-12.svg`: 2 kartu putih besar berdampingan (`780×610px`, `#FFFFFF`, `rx: 24px`, border keliling `2px` `#D5F1E8`, nol left-border stripe):
    1. **Kartu Kiri (`01 · Porsi kecil lebih dulu`):** `illo-bowl.svg` porsi ramah + tombol `+ Tambah bila masih mau` → *"Mangkuk terasa ramah dan tidak mengintimidasi"*.
    2. **Kartu Kanan (`02 · Solid first, fluid last`):** Diagram alur besar `Makanan padat` → panah Teal → `Minum utama di akhir` → *"Lambung mungil tidak keburu penuh cairan"*.
- **Visual Hero:** Animasi porsi kecil bertambah bila diminta di kiri, dan urutan padat-dulu baru gelas minum di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sajikan porsi kecil lebih dulu agar mangkuk tidak mengintimidasi; Bunda dan Ayah selalu bisa menambah bila ia masih mau"* → Kartu Kiri memantul dengan ikon mangkuk porsi ramah & simbol `+`.
  - Saat VO: *"urutan makanan padat dulu baru minum, atau solid first fluid last, supaya lambung mungil anak tidak keburu penuh cairan"* → Kartu Kanan menyala, panah padat → minum meluncur penuh.
- **Detail Visual Pelengkap:** Sub-note mikro Kartu Kanan `Seteguk air secukupnya boleh bila perlu membasahi tenggorokan (IDAI 2016)`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (Galuh & Prawitasari, 2016; Hanindita dkk., 2015)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`2:02.2–2:03.0`):** kedua kartu bergeser ke kiri membuka detail 3 & 4 di kanvas terang Off-white `s06`.
- **Cue Musik & SFX:** 2× `sfx-wood-pop.wav`; `sfx-soft-whoosh.wav` ke `s06`.

---

### Scene `s06` · Pilar Prosedur (3 & 4): Eksplorasi Makan Mandiri & Lap Mulut di Akhir
- **Timing & Act:** `2:03–2:24` (`21s` · frame `3690–4320`) · Act 2: Empat Detail Mikro Pilar Prosedur (3–4)
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Sapuan Latar: Wash lembut Teal tint `#D5F1E8` (`opacity 0.50`, kiri) + Coral tint `#FFE4E0` (`opacity 0.45`, kanan).
  3. Kedalaman: Angka hantu `"3 · 4"` (`Fredoka 700 tabular-nums`, `320px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 82px`): slab pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`Pilar 3 · Empat detail mikro prosedur (3 dan 4)`**.
  - Tengah (`y: 225–865`): `procedure-pair-34.svg`: 2 kartu putih besar berdampingan (`780×610px`, `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    1. **Kartu Kiri (Border `#12977A`, `03 · Ruang eksplorasi makan mandiri`):** Ikon sendok & alas makan terbentang → *"Pegang sendok atau tangan sendiri meski agak berantakan · Siapkan alas makan sejak awal"*.
    2. **Kartu Kanan (Border `#FF5757`, `04 · Lap mulut setelah sesi selesai`):** Stempel Coral dicoret ~~`Lap bibir setiap satu suapan`~~ → pill Teal **`Bersihkan hanya setelah selesai`** *(jaga fokus sensori & irama kunyah)*.
- **Visual Hero:** Alas makan terbentang rapi di kiri dan coretan tegas pada kebiasaan mengelap bibir tiap suap di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bereksplorasi makan sendiri memakai sendok atau tangan meski meja agak berantakan; siapkan alas makan sejak awal"* → Kartu Kiri menyala, alas makan membentang lembut.
  - Saat VO: *"lap mulut baru setelah sesi makan selesai. Mengelap bibir setiap habis satu suapan justru memutus fokus sensori anak"* → Stempel `Lap tiap suap` dicoret rapi; pill Teal `Setelah selesai` memantul kuat.
- **Detail Visual Pelengkap:** Chip mikro di Kartu Kiri `Melatih koordinasi tangan-mulut sesuai usia (IDAI 2015 & 2016)`.
- **Sitasi Mikro di Layar:** `Sumber: IDAI (Hanindita dkk., 2015; Galuh & Prawitasari, 2016)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`2:23.2–2:24.0`):** garis tepi alas makan melipat vertikal membentuk sandaran kursi makan di Dark Navy `s07`.
- **Cue Musik & SFX:** `sfx-wood-pop.wav`; `sfx-stamp-soft.wav` pada coretan lap tiap suap; `sfx-soft-whoosh.wav` ke `s07`.

---

### Scene `s07` · Biomekanik Postur & Ergonomi 4 Titik Tumpu 90–90–90
- **Timing & Act:** `2:24–2:50` (`26s` · frame `4320–5100`) · Act 3: Ergonomi Duduk 90–90–90
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Dark Navy `#0F1A30`.
  2. Glow: Radial glow Teal `#12977A` (`opacity 0.16`, kanan) + Slate `#5B6B8F` (`opacity 0.16`, kiri).
  3. Kedalaman: Angka hantu `"90·90·90"` (`Fredoka 700 tabular-nums`, `280px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Biomekanik postur dan empat titik tumpu 90–90–90`**.
  - Kiri (`x: 110–820, y: 225–860`): rantai biomekanik vertikal 4 simpul (`1. Stabilitas panggul` → `2. Batang tubuh` → `3. Kepala netral` → `4. Kendali rahang, bibir & lidah`) berlabel `Proximal stability → distal mobility (Redstone & West, 2004)`.
  - Kanan (`x: 870–1810, y: 225–860`): `biomechanics-909090.svg`: skema geometris postur duduk kursi makan (tanpa wajah manusia) dengan punggung tegak bersandar dan **3 busur sudut `90°` menyala** di **pinggul**, **lutut**, dan **pergelangan kaki** + **telapak kaki menapak mantap**.
- **Visual Hero:** Rantai 4 simpul menyala dari bawah ke atas mengunci 3 sudut `90°` sekaligus pada skema kursi makan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"kendali rahang, bibir, dan lidah bekerja jauh lebih mantap saat panggul dan batang tubuh duduk stabil"* → 4 simpul biomekanik kiri menyala berurutan naik.
  - Saat VO: *"empat titik tumpu sembilan puluh, sembilan puluh, sembilan puluh: punggung tegak bersandar dengan kepala netral"* → Sandaran tegak & garis kepala netral kanan menyala.
  - Saat VO: *"pinggul, lutut, dan pergelangan kaki masing-masing membentuk sudut sembilan puluh derajat dengan telapak kaki menapak mantap"* → Tiga busur `90°` dan bidang pijakan kaki menyala Star Yellow & Teal.
- **Detail Visual Pelengkap:** Chip jujur mikro `Adaptasi prinsip kontrol postur makan (Redstone & West, 2004; Wilson et al., 2021)` di dasar panel kiri.
- **Sitasi Mikro di Layar:** `Sumber: Redstone & West, Pediatr Nurs (2004, PMID 15185730) · Wilson et al. (2021, PMC8585681)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift fokus ke kanan. **Transisi keluar (`2:49.2–2:50.0`):** skema kursi makan kanan bergeser ke kiri menjadi blueprint solusi rumah di Off-white `s08`.
- **Cue Musik & SFX:** Perkusi menipis untuk fokus; 4× `sfx-snap-lock.wav`; `sfx-soft-whoosh.wav` ke `s08`.

---

### Scene `s08` · Trik Praktis di Rumah Tanpa Kursi Mahal
- **Timing & Act:** `2:50–3:13` (`23s` · frame `5100–5790`) · Act 3: Modifikasi Kursi Hemat di Rumah
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Off-white `#F6F7F4`.
  2. Grid Blueprint: Grid tipis Teal tint `#D5F1E8` (`opacity 0.55`, spacing `40px`).
  3. Kedalaman: Teks hantu `"FOOTREST"` (`Fredoka 700`, `220px`, Navy `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 78px`): slab pill miring `-2deg` Teal `#12977A` teks putih: **`Trik menata kursi makan di rumah tanpa beli mahal`**.
  - Kiri (`x: 110–810`): `home-footrest-hacks.svg`: blueprint kursi makan polos tanpa merek dengan 3 sorotan modifikasi rumah bernomor `1–3`.
  - Kanan (`x: 870–1810`): 3 kartu putih horizontal (`#FFFFFF`, `rx: 20px`, border keliling `2px`, nol left-border stripe):
    1. **`01 · Tinggi meja sejajar siku sampai dada bawah`** (Border `#12977A`): *Bahu tetap rileks saat menyendok*.
    2. **`02 · Gulungan handuk padat di samping pinggul`** (Border `#5B6B8F`): *Menstabilkan dudukan kursi yang masih longgar*.
    3. **`03 · Kotak kokoh atau boks penyangga terikat aman`** (Border `#FCBF10`): *Solusi footrest agar telapak kaki menapak mantap*.
- **Visual Hero:** Animasi gulungan handuk menyelip di pinggul dan kotak kokoh mengunci pas di bawah kaki kursi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Semua itu bisa ditata di rumah tanpa membeli kursi makan bermerek mahal"* → Stempel label harga mahal dicoret lembut; blueprint polos muncul.
  - Saat VO: *"tinggi meja sejajar antara siku dan dada bawah agar bahu rileks"* → Garis ukur *tray* & Kartu `01` menyala.
  - Saat VO: *"selipkan gulungan handuk padat di samping pinggul dan punggung"* → Ikon gulungan handuk & Kartu `02` menyala.
  - Saat VO: *"kotak kokoh atau boks penyangga yang diikat aman sebagai pijakan kaki di bawah telapak kaki"* → Blok pijakan Star Yellow terkunci di kaki kursi bersama Kartu `03`.
- **Detail Visual Pelengkap:** Sub-note mikro `Alternatif lain: tali elastis lebar khusus pijakan kaki kursi makan` melengkapi Kartu `03`.
- **Sitasi Mikro di Layar:** `Panduan ergonomi rumah praktis · Berlandaskan prinsip kontrol postur makan (Redstone & West, 2004)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift `scale 1.00→1.02`. **Transisi keluar (`3:12.2–3:13.0`):** ketiga kartu berputar 3D flip membuka panggung penutup Deep Navy `s09`.
- **Cue Musik & SFX:** 3× `sfx-snap-lock.wav`; `sfx-soft-whoosh.wav` ke `s09`.

---

### Scene `s09` · Aksi Malam Ini & Jembatan ke Lesson 4.2
- **Timing & Act:** `3:13–3:35` (`22s` · frame `5790–6450`) · Act 4: Aksi Malam Ini & Jembatan Lesson 4.2
- **Stage & Layer Permukaan (3 lapis):**
  1. Dasar: Deep Navy `#1A2744`.
  2. Dual Bloom: Radial glow Teal `#12977A` (`opacity 0.24`, kiri) + Star Yellow `#FCBF10` (`opacity 0.14`, kanan).
  3. Kedalaman: Teks hantu `"4.2 →"` (`Fredoka 700 tabular-nums`, `320px`, putih `opacity 0.05`).
- **Komposisi Layar (`1920×1080`):**
  - Atas (`y: 104px`): `logo-mark.svg` Kidomido.
  - Tengah-atas (`y: 230–460`): 2 kartu aksi malam ini sejajar (`770×205px`, `#0F1A30`, border keliling `2px` `#12977A`, `rx: 22px`):
    - Kiri (`armchair`): **`Cek pijakan kaki kursi makan malam ini`** (`90–90–90 + footrest`).
    - Kanan (`calendar`): **`Susun jam seragam di Schedule Builder`** (`Tepat di bawah bacaan · Semua pengasuh satu suara`).
  - Tengah-bawah (`y: 520–810`): kartu preview lebar `#0F1A30` (`border 2px solid #FCBF10`, `rx: 26px`) bertajuk **`Berikutnya · Lesson 4.2: Membagi peran saat sendok mulai ditolak`** (`sDOR & 7 langkah tenang`) + `illo-heart.svg`.
- **Visual Hero:** Kartu aksi Schedule Builder tercentang hangat lalu fokus mengalir ke kartu pratinjau Lesson `4.2`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cek pijakan kursi si kecil dan atur jam harian seragam lewat alat penyusun jadwal di bawah bacaan ini"* → Dua kartu aksi atas menyala & tercentang berurutan.
  - Saat VO: *"Lesson empat titik dua kita membagi peran saat sendok mulai ditolak"* → Kartu pratinjau Lesson `4.2` menyala terang; hold bersih `2.5s`.
- **Detail Visual Pelengkap:** Tag mikro pada kartu Lesson `4.2`: `Division of Responsibility (sDOR) · Izin stop dini · Extinction burst`.
- **Sitasi Mikro di Layar:** Tidak ada (penutup & jembatan ke Lesson `4.2`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang `scale 1.02→1.00`, berhenti stabil pada *end card*.
- **Cue Musik & SFX:** `3:29.0` BGM swell ke `0.36`, resolve chord & fade out di `3:33.5–3:35.0`; `sfx-check-bell.wav`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video (`sXX`) | Cocok dengan MDX / Evidence | Sumber Primer & Kekuatan Bukti |
| :--- | :--- | :--- |
| Pembagian 3 Pilar *Feeding Rules* (**Jadwal, Lingkungan, Prosedur**), porsi kecil, *solid first fluid last*, alas makan, lap mulut hanya setelah selesai, stop netral **10–15 menit** (`s02`, `s04`–`s06`) | 100% cocok (`04-01` & `M4-C01`) | **IDAI (2015 & 2016)** (`idai-2015-gtm`, `idai-2016-sulit-makan`) & **Bernard-Bonnin (2006)** (`edukasi_klinis`) |
| Durasi makan **`> 30 menit`** = tanda ***inefficient oral feeding*** (`s03`, `s04`) | 100% cocok (`04-01` & `M4-C01`) | **Goday et al. (2019)**, *JPGN* `PMC6314510` (konsensus 15 pakar multidisiplin PFD) (`pedoman`) |
| Rantai biomekanik *proximal stability* (panggul → batang tubuh → kepala → rahang) & panduan praktis 4 titik tumpu **`90–90–90`** + *footrest* hemat rumah (`s07`, `s08`) | 100% cocok (`04-01` & `M4-C01`) | **Redstone & West (2004)** (`PMID 15185730`) & **Wilson et al. (2021)** (`PMC8585681`) |

### Daftar Larangan (Do Not Say / Do Not Show · Wajib Dipatuhi)
- **Dilarang** mengulang lagi daftar `3× utama + 2× selingan`, `hanya air putih`, `susu 500–600 mL`, atau daftar `TV, ponsel, mainan, jalan keliling` (sudah tuntas di Modul 2; cukup pengait 1 kalimat di `s02`).
- **Dilarang** menempel blok 3 tanda umum rujukan dokter + batas 2 minggu (milik eksklusif Lesson `5.1`); cukup 1 kalimat organik mencatat durasi `> 30 menit` / cepat lelah di `s04`.
- **Dilarang** mengklaim ada RCT tunggal *high chair* pada batita sehat atau mengatribusikan istilah `"90–90–90"` sebagai kutipan verbatim abstrak Redstone & West (2004).
- **Dilarang** menyebut merek kursi makan/perlengkapan komersial, atau menampilkan maskot, wajah manusia, emoji, generative raster image, maupun *left-border stripe*.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Poster / Thumbnail (`public/videos/l-4-1.jpg` · `1920×1080`)
- **Latar:** Dark Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Star Yellow `#FCBF10` tipis di kiri-bawah; angka hantu `"90°"` (`Fredoka 700 tabular-nums`, putih `opacity 0.06`).
- **Kiri (`x: 110..1040`):**
  - Badge pill Teal tint `#D5F1E8` (`Poppins 600 · 28px`, `#0E7C64`): `"MODUL 4 · 4.1"`
  - Judul besar 2 baris (`Fredoka 700 · 86px`, putih, *sentence case*): `"Tiga pilar Feeding Rules"` / slab pill miring `-2.5deg` Teal `#12977A` `"dan ergonomi duduk"`
  - Sub-label (`Poppins 500 · 32px`, `#FFF2C7`): `"Batas 30 menit · Solid first · 4 titik tumpu 90–90–90"`
  - Pojok kiri bawah: `logo-mark.svg` versi terang.
- **Kanan (`x: 1100..1810`):** Blueprint flat-vector *high chair* polos ber-4 titik tumpu Teal/Yellow di samping penggaris waktu `≤ 30 menit` & `Stop 10–15 menit` (nol wajah/maskot, nol emoji, nol merek).

### Peta Saran `<Timestamp>` untuk Integrasi MDX (`04-01-tiga-pilar-feeding-rules.mdx`)

| Timestamp | Label Saran | Sub-bab / Blok MDX Tujuan |
| :--- | :--- | :--- |
| `<Timestamp t="0:26" label="Peta 3 Pilar Feeding Rules IDAI" />` | Pengait Modul 2 & 3 fokus baru | `## Tiga Pilar Feeding Rules IDAI` |
| `<Timestamp t="0:50" label="Alasan klinis batas 30 menit (Goday 2019)" />` | Inefficient oral feeding > 30 mnt | `### 1. Pilar Jadwal dan Batas Durasi 30 Menit` |
| `<Timestamp t="1:14" label="Aturan stop tenang 10–15 menit & catat durasi" />` | Stop netral bila konsisten menolak | Garis waktu satu sesi makan |
| `<Timestamp t="1:39" label="Pilar Prosedur 1–2: porsi kecil & solid first" />` | Urutan makanan padat sebelum minum | `### 3. Pilar Prosedur di Meja Makan` |
| `<Timestamp t="2:03" label="Pilar Prosedur 3–4: makan mandiri & lap di akhir" />` | Alas makan & kenyamanan sensori | `### 3. Pilar Prosedur di Meja Makan` |
| `<Timestamp t="2:24" label="Biomekanik postur & 4 titik tumpu 90–90–90" />` | Stabilitas panggul hingga rahang | `## Ergonomi Duduk di High Chair (4 Titik Tumpu 90–90–90)` |
| `<Timestamp t="2:50" label="Trik footrest & gulungan handuk tanpa kursi mahal" />` | Modifikasi praktis di rumah | `### Cara Praktis Mengatur High Chair di Rumah` |
| `<Timestamp t="3:13" label="Cek kursi malam ini & Schedule Builder" />` | Aksi cepat & jadwal pengasuh | `## Susun Jadwal Harian Si Kecil Sekarang` |
