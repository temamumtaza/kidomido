# Production Brief — Lesson 2.5: Matriks Pemicu Non-Medis

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video Lesson `2.5` Kursus Anti-GTM KidoMido. Seluruh klaim dan angka telah disinkronkan 100% dengan `content/modul-02/02-05-matriks-pemicu-non-medis.mdx` dan `research/modul-02-evidence.md` (`M2-C09`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `2.5` · `videos/l-2-5/` (HTML: `/videos/l-2-5/index.html`, MP4: `/videos/l-2-5.mp4`, Poster: `/videos/l-2-5.jpg`, Captions: `/videos/l-2-5.vtt`) |
| **Judul & Subjudul** | **Matriks Pemicu Non-Medis** — *11 penyebab GTM sehari-hari di rumah dan arah solusi praktisnya* |
| **Sumber MDX & Evidence** | `content/modul-02/02-05-matriks-pemicu-non-medis.mdx` · `research/modul-02-evidence.md` (`M2-C09`) · 12 sumber terverifikasi (`rsa-ugm-2025-gtm`, `wilson-2021-oral-sensorimotor`, `idai-2015-gtm`, `dewi-2025-screentime-gtm`, `aap-healthychildren-2025-teething`, `fda-2024-teething-benzocaine`, `satter-sdor`, `aapd-2025-ecc-policy`, `idai-2020-nutrisi-bayi-batita`, `coulthard-2018-sensory-play`, `goday-2019-pfd-consensus`, `kerzner-2015-feeding-difficulties`) |
| **Target Durasi & Frame** | **4:59** (`299 detik`, `8.970 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **647 kata** (plain text di `videos/l-2-5/vo-script.txt`), ritme hangat **~129,8 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **11 Scene** (`s01`–`s11`), 4 Act terstruktur |
| **Arc Emosi** | Empati lega ("dokter bilang sehat, tapi kenapa masih GTM?") → Keteraturan detektif (4 klaster memetakan 11 pemicu tanpa kewalahan) → Kewaspadaan aman berbasis sains (luruskan mitos *pocketing*, larangan benzokain/lidokain, protokol gigi AAPD) → Kendali tenang (sDOR & Audit 3 Hari) → Kesiapsiagaan klinis (Alert Crimson) → Antusiasme lanjut ke Lesson 2.6 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk headline kinetik, angka, & slab pill · **Poppins** (`400`–`600`) untuk body label, kartu matriks, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe* / bilah aksen vertikal di sisi kiri kartu).** Seluruh kartu menggunakan sudut membulat penuh (`rx: 20–24px`), border keliling tipis seragam (`1.5–2px`) atau permukaan tint penuh, dan header pill/chip melayang.

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark sudut kanan-atas penutup (`s11`) & thumbnail poster (opacity `0.9`, ukuran `56×56px`).
  - `illo-bowl.svg` — referensi geometri mangkuk pembuka (`s01`) & mangkuk porsi mungil *small eater* (`s07`).
  - `illo-journal.svg` — referensi buku catatan untuk Audit 3 Hari (`s09`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `radar-4-klaster.svg` — cincin radar konsentris 4 kuadran dengan 11 titik sinyal bernomor `01–11`.
  2. `pie-makronutrien-idai.svg` — donat makronutrien terukur (`35–60%` Karbo, `10–15%` Protein, `30–45%` Lemak sehat) + ikon tetes minyak & mangkuk santan + 3 rempah geometris minimalis (bawang, daun salam, batang serai).
  3. `gauge-wilson-52.svg` — cincin data `52% (11/21)` Cerebral Palsy vs `1 studi kasus` tipikal + stempel silang `"0 studi pocketing"`.
  4. `teething-gum-arc.svg` — lengkung gusi abstrak geometris (tanpa wajah) + siluet 20 gigi sulung + kain lipat dingin (biru-teal sejuk, bukan es batu beku) + *teether* cincin karet padat + siluet tube gel bertanda silang Crimson (`Benzokain / Lidokain`).
  5. `toothbrush-dosage-aapd.svg` — kepala sikat gigi flat-vector dengan perbandingan skala visual takaran pasta `1.000 ppm`: titik sebutir beras (`<3 thn`) vs bulatan kacang polong (`3–6 thn`) + ikon perisai kalender `≤12 bln`.
  6. `sensory-fruit-tray.svg` — nampan eksplorasi sensori berisi 4 siluet buah geometris (stroberi, jeruk, pisang, alpukat) + gelombang taktil konsentris.
  7. `circadian-clock-bowl.svg` — dial jam 12 jam bersegmen jeda `2–3 jam` + mangkuk mungil padat energi bertanda bintang kuning.
  8. `sdor-balance-scale.svg` — neraca keseimbangan presisi (`What · When · Where` di piringan Teal vs `Whether · How Much` di piringan Navy) + ikon dua sendok sejajar + siluet layar gawai dicoret.
  9. `triage-compass-dual.svg` — kompas dua jalur cepat (`Diemut` vs `Dilepeh`) + 3 chip angka Audit 3 Hari.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, warna gelap/brand, ditempatkan di dalam chip lingkaran/squircle tint-100: `#D5F1E8`, `#FFF2C7`, `#FFE4E0`, `#E8EBF2`, `#FDECEC`): `Utensils`, `Sparkles`, `Search`, `ShieldAlert`, `Ban`, `Check`, `Clock`, `Scale`, `SmartphoneOff`, `Compass`, `Stethoscope`, `AlertTriangle`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *GTM* | **ge-te-em** | Jeda mikro natural sebelum/sesudah |
| *MPASI* | **em-pe-a-si** | Bukan "empasi" terlalu cepat |
| *finger food* | **FING-ger fud** | Ringan, natural |
| *pocketing* | **PO-ke-ting** | Tekankan suku kata pertama |
| *scoping review* | **SKO-ping ri-VYU** | Tempo tenang |
| *cerebral palsy* | **se-RE-bral POL-si** | Jelas dan berwibawa |
| *teething* | **TI-thing** | Lembut pada bunyi *th* |
| *benzokain* (*benzocaine*) | **ben-zo-KA-in** | Tegas saat peringatan bahaya |
| *lidokain* (*lidocaine*) | **li-do-KA-in** | Tegas, tidak tergesa |
| *methemoglobinemia* | **met-he-mo-glo-bi-NE-mi-a** | Pecah ritme perlahan agar jernih di telinga orang tua |
| *ppm* | **pe-pe-em** | Diikuti konteks "fluoride seribu pe-pe-em" |
| *messy play* | **ME-si plei** | Ceria dan hangat |
| *grazing* | **GREI-zing** | Jelas, jangan terdengar seperti "grazing" Indonesia |
| *small eater* | **smol I-ter** | Ramah, tanpa nada stigma |
| *screen time* | **skrin taim** | Natural |
| *Division of Responsibility* | **di-VI-syen of ri-spon-si-BI-li-ti** | Tenang, artikulasi rapi |
| *AAP / FDA / AAPD / IDAI* | **a-a-pe** / **ef-de-a** / **a-a-pe-de** / **i-da-i** | Eja huruf konsisten |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Mentor parenting medis yang **hangat, tenang, empatik, dan meyakinkan** — seperti Dokter Spesialis Anak yang sedang berbincang akrab dari hati ke hati di ruang praktik. Hindari nada iklan berlebihan, hindari nada menggurui atau menyalahkan. Sapaan konsisten **"Bunda, Ayah"** / **"Bunda dan Ayah"** dan **"si kecil"**.
- **Target Mixing & Loudness:** VO pada **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`), EQ lembut *high-pass* `80 Hz`, *presence boost* tipis `+1,5 dB` di `3,2 kHz` agar artikulasi istilah medis jernih.
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-2-5/vo-script.txt --out videos/l-2-5/assets/vo.wav --instructions "Speak in warm, calm, empathetic Indonesian like a trusted pediatrician mentoring parents (Bunda dan Ayah). Keep a steady conversational rhythm around 130 words per minute with gentle natural pauses between paragraphs. Pronounce medical and English terms clearly and unhurriedly: pocketing (PO-ke-ting), cerebral palsy (se-RE-bral POL-si), benzokain (ben-zo-KA-in), lidokain (li-do-KA-in), methemoglobinemia (met-he-mo-glo-bi-NE-mi-a), messy play (ME-si plei), grazing (GREI-zing), small eater (smol I-ter), screen time (skrin taim), Division of Responsibility. Use a slightly firmer, protective tone during the benzocaine warning and doctor red flags without sounding scary."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `88 BPM`, kunci **G Mayor** (*warm acoustic-editorial*), instrumen *felt piano*, *muted acoustic marimba*, petikan *nylon guitar* lembut, dan *soft upright bass* hangat.
  - **Dinamika & Ducking:** Musik bed di-duck otomatis **`-17 dB`** di bawah VO (`-31 LUFS` selama bicara), naik halus *swell* `+4 dB` selama jeda transisi `0.6–0.9s`.
  - **Modulasi Babak:**
    - `s01`–`s02`: marimba + felt piano ringan (penasaran yang menenangkan).
    - `s03`–`s04`: masuk ritme petikan gitar halus (eksplorasi detektif).
    - `s05` (peringatan benzokain): bass ditahan, marimba berhenti sebentar diganti *warm low pad* tenang serius, lalu kembali terang di `s06`.
    - `s07`–`s09`: ritme kembali ceria-terstruktur (solusi praktis).
    - `s10` (Alert Crimson): seluruh instrumen perkusi keluar; hanya *subtle cello/pad pulse* rendah yang protektif (bukan horor).
    - `s11`: *warm major chord resolution* + *marimba resolve* menuju penutup.
- **Katalog SFX Mikro Halus (semua di bawah `-18 dB` relatif VO — nol buzzer/klakson kasar):**
  - `sfx_radar_ping.wav` — ping kaca lembut saat 4 klaster menyala (`s01`→`s02`).
  - `sfx_wood_tick.wav` — ketukan kayu marimba mikro saat setiap angka pemicu `#01–#11` muncul.
  - `sfx_soft_whoosh.wav` — sapuan kertas/udara halus saat transisi morfik antar scene.
  - `sfx_caution_pulse.wav` — dua denyut bass lembut (bukan sirine!) saat kartu peringatan benzokain (`s05`) & blok dokter (`s10`).
  - `sfx_chime_clear.wav` — denting hangat saat prinsip sDOR (`s08`) & tombol jembatan (`s11`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (647 kata) dengan plain text di `videos/l-2-5/vo-script.txt`. Tanda `[...]` adalah arahan delivery talent/TTS dan tanda **bold** adalah kata pemicu *kinetic pop* di layar.

### [s01 · 0:00–0:18] Pembuka Empati & Disclaimer Medis *(38 kata)*
[hangat, empatik, sedikit tersenyum] Bunda, Ayah, sudah cek ke dokter dan si kecil **sehat**, [jeda 0.3s] tapi di rumah masih **mingkem**, **mengemut**, atau **melepeh**? [jeda 0.4s] [menenangkan] Tenang dulu. [sedikit lebih mantap, jernih] Ingat ya, materi ini adalah **edukasi orang tua**, bukan pengganti pemeriksaan dokter spesialis anak maupun dokter gigi anak.

### [s02 · 0:18–0:41] Peta Radar 4 Klaster & 11 Pemicu *(50 kata)*
[cerah, terstruktur] Saat penyebab medis bersih, sebagian besar GTM harian di rumah berkumpul pada **sebelas pemicu non-medis** dalam **empat klaster detektif**: **Menu dan Rasa**, **Oral dan Sensori**, **Jadwal dan Fisik**, serta **Emosi dan Lingkungan**. [jeda 0.4s] [lega] Tidak perlu membenahi semuanya sekaligus. Cukup kenali **satu sampai tiga pemicu dominan** lewat **Matriks Interaktif** di bacaan nanti.

### [s03 · 0:41–1:19] Klaster 1 — Menu & Rasa (#1 Bosan, #2 Hambar) *(83 kata)*
[hangat, informatif] Klaster pertama, **Menu dan Rasa**. Pertama, **bosan dengan menu monoton**. Edukasi RSA UGM menyarankan variasi karbohidrat, lauk hewani, warna, dan tekstur, ditambah **finger food aman** mulai **sembilan sampai sebelas bulan** sesuai anjuran IDAI. [jeda 0.4s] Kedua, **rasa MPASI terlalu hambar**. Panduan IDAI menekankan variasi rasa dan kecukupan **lemak tiga puluh sampai empat puluh lima persen kalori**, seperti satu sendok teh minyak atau santan. [penekanan jujur, akrab] Sebagai **kiat kuliner dapur Nusantara** tanpa gula garam berlebih, Bunda dan Ayah juga bisa memakai bawang, daun salam, serai, atau kaldu rumahan.

### [s04 · 1:19–1:50] Klaster 2a — Pemicu #3 Diemut (Pocketing) & Audit Wilson 2021 *(67 kata)*
[transisi rapi, rasa ingin tahu] Masuk klaster kedua, **Oral dan Sensori**. Pemicu ketiga, makanan **diemut atau pocketing**. [sedikit tegas, meluruskan] Hati-hati klaim bahwa tekstur renyah sudah terbukti klinis menyembuhkan pocketing. Scoping review **Wilson** terhadap **dua puluh satu studi** mencatat **lima puluh dua persen** risetnya berfokus pada anak **cerebral palsy**, tidak meneliti pocketing secara khusus, dan **belum ada pedoman konsensus baku**. [jeda 0.3s] [praktis, menenangkan] Jadi cek lapar, sesuaikan tekstur, dan perkecil suapan adalah **strategi praktis harian**, bukan terapi ajaib.

### [s05 · 1:50–2:22] Klaster 2b — Pemicu #4 Tumbuh Gigi & Larangan Benzokain/Lidokain *(69 kata)*
[lembut] Pemicu keempat, **tumbuh gigi**. Gigi pertama biasanya muncul usia **enam sampai sepuluh bulan** dan lengkap **dua puluh gigi** di usia **tiga tahun**. Cara aman dari AAP dan FDA adalah **kain lembap dingin** yang **bukan beku keras**, mainan gigit karet padat, dan pijat gusi jari bersih. [jeda 0.4s] [tegas, protektif, tempo melambat sedikit] **Peringatan keras**: hindari **gel benzokain** karena berisiko memicu **methemoglobinemia fatal**, serta hindari **lidokain topikal**. [jeda 0.3s] Dan ingat, tumbuh gigi **tidak menyebabkan demam tinggi maupun diare**.

### [s06 · 2:22–2:58] Klaster 2c — Pemicu #5 Nyeri Gigi (ECC) & #6 Sensori (Messy Play) *(78 kata)*
[kembali jernih, praktis] Pemicu kelima, **mulut kotor** dan **nyeri karies dini**. Kebijakan **AAPD** merekomendasikan sikat gigi **dua kali sehari** memakai pasta berfluoride **seribu ppm** sejak gigi pertama tumbuh, takaran **sebutir beras** di bawah tiga tahun dan **kacang polong** untuk tiga sampai enam tahun, plus kunjungan dokter gigi pertama maksimal usia **dua belas bulan**. [jeda 0.4s] [hangat, ceria] Pemicu keenam, **kurang stimulasi sensori**. Pada uji pilot **Coulthard** terhadap **delapan puluh tiga anak**, bermain sensori atau **messy play** di luar jam makan membantu meningkatkan penerimaan terhadap **buah**.

### [s07 · 2:58–3:22] Klaster 3 — Jadwal & Fisik (#7 Kenyang/Lapar/Ngantuk, #8 Small Eater) *(52 kata)*
[ritme ringan, rapi] Klaster ketiga, **Jadwal dan Fisik**. Pemicu ketujuh, anak **masih kenyang, terlalu lapar, atau mengantuk** karena jadwal acak dan kebiasaan **grazing** yang menurut konsensus **Goday** memicu **rasa kenyang semu**. [jeda 0.4s] Pemicu kedelapan, tipe **small eater**. **Kerzner** menjelaskan ada anak aktif sehat berporsi kecil; fokuslah pada **porsi mungil padat energi** sambil memantau kurva berat badan.

### [s08 · 3:22–3:56] Klaster 4 — Emosi & Lingkungan (#9 Otonomi, #10 Layar, #11 sDOR) *(73 kata)*
[empatik, membebaskan] Klaster keempat, **Emosi dan Lingkungan**. Pemicu kesembilan, **ingin makan sendiri**; IDAI berpesan, **dorong anak makan mandiri**, misalnya memakai **dua sendok**. [jeda 0.3s] Pemicu kesepuluh, **distraksi layar**; studi potong-lintang **Dewi** pada delapan puluh tiga batita melihat **korelasi kuat** screen time dengan GTM, jadi **matikan gawai** saat makan. [jeda 0.3s] Pemicu kesebelas, **trauma dipaksa makan**. Pulihkan lewat prinsip **Division of Responsibility** dari Ellyn Satter: orang tua atur **menu, jadwal, dan tempat**, sedangkan anak menentukan **mau makan dan seberapa banyak**.

### [s09 · 3:56–4:16] Kompas Cepat Diemut vs Dilepeh & Audit 3 Hari *(43 kata)*
[praktis, percaya diri] Di meja makan, pakai **kompas cepat**. Jika **diemut**, cek lapar, tekstur, dan porsi suapan. Jika **dilepeh**, cek suhu, rasa, nyeri mulut, atau sinyal kenyang. [jeda 0.4s] Minggu ini, buka **Matriks Interaktif** di bawah, pilih maksimal **dua pemicu**, dan coba **satu penyesuaian tenang selama tiga hari**.

### [s10 · 4:16–4:47] Kapan Harus ke Dokter? (Blok Alert Crimson) *(67 kata)*
[serius, jernih, protektif tanpa menakuti] **Kapan harus ke dokter anak atau dokter gigi anak?** Jangan tunda bila anak yang dikira tumbuh gigi mengalami **demam tinggi, diare, atau lemas**; terlihat **bercak putih kapur**, lubang gigi, gusi bengkak, atau **meringis saat mengunyah**; kebiasaan mengemut terjadi **hampir setiap makan** disertai tersedak, muntah, gagal naik tekstur, atau durasi **lebih dari tiga puluh menit**; serta bila sudah ditata **dua minggu** tapi tak membaik atau **berat badan mendatar**.

### [s11 · 4:47–4:59] Penutup & Jembatan ke Lesson 2.6 *(27 kata)*
[hangat, penuh semangat] Kini **sebelas pemicu harian** sudah terang benderang. Jelajahi **Matriks Interaktif** di halaman bacaan, lalu kita lanjut ke **Lesson dua titik enam** tentang memulihkan **sinyal lapar dan kenyang**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s11`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Color-block Warm Yellow → `s04` Dark Navy → `s05` Off-white → `s06` Color-block Deep Teal → `s07` Dark Navy → `s08` Off-white → `s09` Color-block Slate → `s10` Alert Crimson → `s11` Dark Navy. *(0 permukaan berulang berturut-turut, ≥2 lapis per scene, 0 left-border stripe, 0 fade-slide generik).*

---

### Scene `s01` — Pembuka Empati & Disclaimer Medis
- **Timing & Act:** `0:00–0:18` (`18s`) · Act 1: Membuka Lensa Non-Medis (Hook)
- **Stage & Layer Permukaan:**
  - Lapis 1: Base **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual radial mesh glow lembut (**Teal** `#12977A` opacity `0.18` di kiri-atas; **Star Yellow** `#FCBF10` opacity `0.12` di kanan-bawah) + garis radar halus concentric `#1A2744` (`stroke 1px`, opacity `0.5`).
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `02.5 · NON-MEDIS` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`, rata tengah vertikal).
  - Tengah-atas (`y: 160`): badge modul `MODUL 2 · LESSON 2.5` (pill `#1A2744`, stroke `#12977A`, teks `#D5F1E8`).
  - Tengah (`x: 960, y: 470`): Visual Hero mangkuk + 3 tanda perilaku + centang medis.
  - Bawah (`y: 860`): kartu disclaimer horizontal lebar `1260px` (`rx: 18px`, fill `#1A2744`, stroke keliling `1.5px` `#5B6B8F`, tanpa left-border stripe) dengan chip Lucide `Stethoscope` (`#E8EBF2` fill, `#1A2744` stroke).
- **Visual Hero:** Flat-vector mangkuk hangat (`#FFFFFF` & `#D5F1E8`, refer `illo-bowl.svg`) dengan stempel centang Teal `#12977A` `"Medis: Sehat ✓"` di sebelah kiri, terhubung panah melengkung ke 3 chip miring `-2deg` Coral `#FFE4E0` bertuliskan `Mingkem`, `Mengemut`, `Melepeh`. Nol maskot, nol wajah.
- **Teks On-Screen & Kinetic Word-Sync (`Fredoka` + `Poppins`):**
  - Saat VO: *"sudah cek ke dokter dan si kecil sehat"* → Stempel Teal `"Medis: Sehat ✓"` memantul masuk (`scale 0.6→1`, `back.out(1.7)`).
  - Saat VO: *"masih mingkem, mengemut, atau melepeh?"* → 3 chip Coral muncul berurutan (`stagger 0.25s`, rotasi `-2.5deg` / `+1.5deg` / `-2deg`).
  - Saat VO: *"Tenang dulu."* → Slab pill judul miring `-2deg` Star Yellow `#FCBF10` (`#1A2744` teks): **`Matriks Pemicu Non-Medis`**.
  - Saat VO: *"materi ini adalah edukasi orang tua, bukan pengganti..."* → Bar disclaimer bawah menyala halus: `"Edukasi orang tua — bukan pengganti pemeriksaan langsung Sp.A / Sp.KGA"`.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka & disclaimer Lesson 2.5)*
- **Gerak Kamera & Transisi Morfik:** `#world` drift halus `scale 1.00→1.03` sepanjang `18s`. **Transisi keluar (`17.2s–18.0s`):** cincin radar dari pusat mangkuk memancarkan gelombang ping Off-white `#F6F7F4` yang membesar radial (`clip-path: circle`) dan langsung terbelah 4 garis sumbu membentuk radar `s02`.
- **Cue Musik & SFX:** Felt piano + marimba `88 BPM` masuk hangat di `0:00`, duck `-17 dB` di `0:01`; `sfx_wood_tick` pada 3 chip perilaku; `sfx_radar_ping` mengiringi transisi radial ke `s02`.

---

### Scene `s02` — Peta Radar 4 Klaster & 11 Pemicu
- **Timing & Act:** `0:18–0:41` (`23s`) · Act 1: Peta Besar Detektif
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Pola dot-grid **Slate Tint** `#E8EBF2` (`jarak 36px`, radius `2px`) + 2 garis diagonal putus-putus halus dari pusat layar.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `11 PEMICU` (`Fredoka 700`, `250px`, `#1A2744`, `opacity 0.06`).
  - Poros tengah (`x: 960, y: 500`): lingkaran hub Navy `#1A2744` radius `120px`, angka besar `11` (`Fredoka 700 tabular-nums`, `#FCBF10`) + label `"Pemicu Non-Medis"`.
  - Empat kartu klaster simetris di 4 kuadran (`560×245px`, `rx: 22px`, border keliling `2px`, nol left-border stripe):
    - Kiri-atas: **Klaster 1 · Menu & Rasa (2)** (`#FFF2C7` / stroke `#FCBF10`) — `#01 Bosan monoton`, `#02 Rasa hambar`.
    - Kanan-atas: **Klaster 2 · Oral & Sensori (4)** (`#D5F1E8` / stroke `#12977A`) — `#03 Diemut`, `#04 Tumbuh gigi`, `#05 Nyeri gigi`, `#06 Kurang sensori`.
    - Kiri-bawah: **Klaster 3 · Jadwal & Fisik (2)** (`#E8EBF2` / stroke `#5B6B8F`) — `#07 Kenyang/lapar/ngantuk`, `#08 Small eater`.
    - Kanan-bawah: **Klaster 4 · Emosi & Lingkungan (3)** (`#FFE4E0` / stroke `#FF5757`) — `#09 Ingin makan sendiri`, `#10 Layar/mainan`, `#11 Trauma dipaksa`.
  - Kaki layar (`y: 925`): pill Teal `#0E7C64` teks putih `"Audit 1–3 pemicu dominan · Cek Matriks Interaktif di bacaan"`.
- **Visual Hero:** `radar-4-klaster.svg` — 4 kuadran terkoneksi garis radial dinamis (`stroke-dashoffset` draw-on) dari hub `11` ke tiap klaster.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sebelas pemicu non-medis dalam empat klaster detektif"* → Hub tengah `11` menyala, 4 garis radial melesat keluar.
  - Saat VO: *"Menu dan Rasa"* → Kuadran 1 pop-in (`scale 0.92→1`).
  - Saat VO: *"Oral dan Sensori"* → Kuadran 2 pop-in.
  - Saat VO: *"Jadwal dan Fisik"* → Kuadran 3 pop-in.
  - Saat VO: *"Emosi dan Lingkungan"* → Kuadran 4 pop-in.
  - Saat VO: *"satu sampai tiga pemicu dominan lewat Matriks Interaktif"* → Sorotan cincin kuning mengelilingi 2 item contoh + pill bawah melesat masuk.
- **Sitasi Mikro (`source_on_screen`):** `Ringkasan bukti: IDAI, RSA UGM, AAP, AAPD, FDA, Ellyn Satter, Goday (2019), Kerzner (2015), Wilson (2021), Coulthard (2018)` (`Poppins 24px`, `#45557A`, pojok kiri bawah `x: 120, y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus ke arah kuadran kiri-atas. **Transisi keluar (`40.2s–41.0s`):** kartu **Klaster 1 · Menu & Rasa** (`#FFF2C7`) membesar secara mulus (*zoom-expand*) hingga bidang kuning hangatnya mengisi seluruh kanvas `1920×1080` untuk `s03`.
- **Cue Musik & SFX:** Gitar nylon lembut masuk; 4× `sfx_wood_tick` sinkron tiap klaster muncul; `sfx_soft_whoosh` saat zoom-expand ke `s03`.

---

### Scene `s03` — Klaster 1: Menu & Rasa (#1 Bosan Monoton & #2 Rasa Hambar)
- **Timing & Act:** `0:41–1:19` (`38s`) · Act 2: Bedah 4 Klaster Non-Medis
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Warm Yellow Cream** `#FFF2C7`.
  - Lapis 2: Grid arsitektur halus **Star Yellow** `#FCBF10` (`opacity 0.22`) + lengkung pita aksen Navy `#1A2744` di sisi atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `KLASTER 01` (`Fredoka 700`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: `KLASTER 1 · MENU & RASA (#01 & #02)`.
  - Split dua panel putih bersih (`#FFFFFF`, `rx: 24px`, border keliling `2px` `#FCBF10`, tanpa left-border stripe):
    - **Panel Kiri (`760×640px`) — `#01 Bosan Menu Monoton`:** 4 chip variasi (`Karbohidrat`, `Lauk Hewani`, `Warna Sayur`, `Tekstur`) + badge Teal `Finger Food Aman: 9–11 bln (IDAI)`.
    - **Panel Kanan (`860×640px`) — `#02 Rasa MPASI Terlalu Hambar`:** Donat makronutrien IDAI 2020 (`35–60%` Karbo Slate, `10–15%` Protein Coral, **`30–45%` Lemak Sehat** Star Yellow bersinar) + contoh `"1 sdt minyak/mentega · 50 g santan"` + box terpisah bernada Teal tint `#D5F1E8` berlabel eksplisit **`Kiat Kuliner Dapur Nusantara`** (bawang, daun salam, serai, kaldu rumahan — tanpa gula/garam berlebih).
- **Visual Hero:** `pie-makronutrien-idai.svg` dengan segmen lemak `30–45%` mengembang keluar `14px` saat disebut, didampingi 3 ikon rempah flat-vector minimalis dalam chip `#D5F1E8`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"bosan dengan menu monoton"* → Panel Kiri menyala, 4 chip variasi berotasi masuk.
  - Saat VO: *"finger food aman mulai sembilan sampai sebelas bulan"* → Badge Teal `9–11 bln · Finger Food` memantul.
  - Saat VO: *"lemak tiga puluh sampai empat puluh lima persen kalori"* → Segmen donat `30–45%` membesar + angka `tabular-nums` **`30–45%`** di tengah donat berkedip lembut.
  - Saat VO: *"Sebagai kiat kuliner dapur Nusantara"* → Kartu `#D5F1E8` berstempel **`Kiat Praktis Kuliner`** (memisahkan tegas dari kutipan IDAI) menyala dengan 3 ikon rempah.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: RSA UGM (2025); IDAI (2020) — lemak 30–45% kalori & variasi rasa/penampilan; rempah = kiat kuliner praktis` (`Poppins 24px`, `#1A2744`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift horizontal lambat dari panel kiri ke kanan (`translateX 0→-18px`). **Transisi keluar (`1:18.2–1:19.0`):** cincin donat `30–45%` di panel kanan berputar 180° menjadi lensa kaca pembesar Navy `#1A2744` yang membesar penuh menutupi layar ke panggung gelap `s04`.
- **Cue Musik & SFX:** Musik bed mengalir ceria-rapi; `sfx_wood_tick` pada chip variasi & rempah; `sfx_soft_whoosh` saat lensa Navy menyapu ke `s04`.

---

### Scene `s04` — Klaster 2a: Pemicu #3 Diemut (*Pocketing*) & Luruskan Bukti Wilson 2021
- **Timing & Act:** `1:19–1:50` (`31s`) · Act 2: Bedah Klaster Oral & Sensori
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Blueprint grid halus **Teal** `#12977A` (`opacity 0.12`) + radial spotlight gelap `#0F1A30` di tepi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `POCKETING` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2.5deg` Teal `#12977A`: `KLASTER 2 · #03 MAKANAN DIEMUT (POCKETING)`.
  - **Sisi Kiri (`840px`) — Audit Bukti Ilmiah (`Wilson et al., 2021`):**
    - Stempel Coral `#FFE4E0` dicoret rapi: `"Mitos: Tekstur renyah terbukti klinis sembuhkan pocketing"`.
    - Cincin gauge `gauge-wilson-52.svg`: angka kinetik **`52%`** (`11/21 studi`) khusus **Cerebral Palsy** + chip kecil `1 studi kasus anak tipikal (n = 1)` + chip Slate `"0 bahas pocketing · Belum ada konsensus baku"`.
  - **Sisi Kanan (`760px`) — Strategi Praktis Harian (Tanpa Klaim Ajaib):**
    - 3 kartu langkah warna Navy-terang (`#233356`, border keliling `1.5px` `#12977A`, chip angka Star Yellow): `1. Cek rasa lapar & jeda 2–3 jam`, `2. Evaluasi kesiapan tekstur`, `3. Perkecil ukuran suapan`.
- **Visual Hero:** `gauge-wilson-52.svg` (cincin arc SVG `stroke-dasharray` berputar mengisi `52%` warna Star Yellow `#FCBF10`, dengan porsi tipis `4.7%` warna Teal mewakili `1/21` studi tipikal).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Hati-hati klaim bahwa tekstur renyah sudah terbukti klinis..."* → Stempel Coral muncul lalu garis silang rapi menyapu di atasnya.
  - Saat VO: *"Wilson terhadap dua puluh satu studi mencatat lima puluh dua persen... cerebral palsy"* → Arc gauge beranimasi `0% → 52%`, label `11 dari 21 studi · Cerebral Palsy` pop-in.
  - Saat VO: *"tidak meneliti pocketing secara khusus, dan belum ada pedoman konsensus baku"* → 2 chip fakta Slate terkunci di bawah gauge.
  - Saat VO: *"cek lapar, sesuaikan tekstur, dan perkecil suapan adalah strategi praktis harian"* → 3 kartu kanan menyala berurutan + pill Teal `"Strategi Praktis ≠ Terapi Ajaib"`.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Wilson, Simione & Polley, Int J Lang Commun Disord 2021 (PMC8585681; scoping review 21 studi)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Subtle zoom-in ke angka `52%` lalu pan ke panel kanan. **Transisi keluar (`1:49.2–1:50.0`):** busur lengkung gauge `52%` melebar dan mendatar menjadi kurva lengkung gusi merah-muda lembut di atas panggung terang Off-white `s05`.
- **Cue Musik & SFX:** Ritme sedikit melambat saat fakta audit `52%` muncul; `sfx_wood_tick` pada 3 langkah praktis; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Klaster 2b: Pemicu #4 Tumbuh Gigi (*Teething*) — Aman vs Larangan Keras
- **Timing & Act:** `1:50–2:22` (`32s`) · Act 2: Keamanan Tumbuh Gigi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split latar mikro — halo **Teal Tint** `#D5F1E8` (`opacity 0.45`) di kiri vs bidang **Crimson Tint** `#FDECEC` (`opacity 0.6`) di kanan, dipisahkan garis vertikal putus-putus `#5B6B8F`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TEETHING` (`Fredoka 700`, `230px`, `#1A2744`, `opacity 0.06`).
  - Top bar timeline ramping (`y: 130`): lengkung `teething-gum-arc.svg` + 2 milestone `tabular-nums`: `6–10 bln (Gigi Pertama)` → `3 thn (20 Gigi Sulung Lengkap)`.
  - **Kolom Kiri (`780px`, Panel Aman — Border keliling `#12977A`, fill `#FFFFFF`, nol left-border stripe):**
    - Header pill Teal `"AMAN · AAP 2025 & FDA 2024"`
    - 3 baris ikon Lucide `Check`: (1) **Kain lembap dingin** (*bukan beku keras!*), (2) ***Teether* karet padat lembut** (bukan isi cairan / kalung amber), (3) **Pijat gusi dengan jari bersih**.
  - **Kolom Kanan (`780px`, Panel Peringatan Keras — Border keliling `2px` `#D93B3B`, fill `#FFFFFF`, header `#B82B2B`):**
    - Header pill Alert Crimson `"LARANGAN KERAS · AAP & FDA"`
    - 2 kartu bahaya tint `#FDECEC` dengan ikon `Ban` merah: **Gel Benzokain** → sublabel tegas `Risiko methemoglobinemia fatal (oksigen darah turun)`; **Lidokain Topikal** → sublabel `Risiko kejang & gangguan jantung`.
    - Banner tegas di dasar kolom kanan (`#1A2744` teks `#FCBF10`): **`Tumbuh Gigi ≠ Demam Tinggi / Diare`**.
- **Visual Hero:** `teething-gum-arc.svg` + perbandingan berdampingan kain lembap dingin vs siluet tube gel bertanda silang Crimson.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam sampai sepuluh bulan dan lengkap dua puluh gigi di usia tiga tahun"* → Garis timeline atas tergambar mulus, angka `6–10 bln` dan `20 gigi` menyala.
  - Saat VO: *"kain lembap dingin yang bukan beku keras, mainan gigit karet padat, dan pijat gusi"* → 3 item kolom kiri tercentang berurutan (`stagger 0.35s`).
  - Saat VO: *"Peringatan keras: hindari gel benzokain... methemoglobinemia fatal, serta... lidokain topikal"* → Kolom kanan bergetar mikro protektif (`2px`), kartu Benzokain & Lidokain pop-in, kata **`methemoglobinemia`** disorot merah tua.
  - Saat VO: *"tumbuh gigi tidak menyebabkan demam tinggi maupun diare"* → Banner Navy bawah melesat masuk dengan tanda `≠` besar Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAP Section on Oral Health (HealthyChildren.org, 2025) & U.S. FDA Consumer Updates (2024)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift ringan dari kiri (aman) ke kanan (peringatan). **Transisi keluar (`2:21.2–2:22.0`):** siluet satu gigi sulung di puncak timeline membesar menjadi ikon enamel perisai putih yang menyapu layar menjadi color-block Deep Teal `s06`.
- **Cue Musik & SFX:** Saat kata *"Peringatan keras"*, marimba & gitar berhenti sejenak, diganti *low warm pad* + `sfx_caution_pulse`; kembali hangat saat masuk `s06`.

---

### Scene `s06` — Klaster 2c: Pemicu #5 Nyeri Gigi (ECC — AAPD 2025) & #6 Stimulasi Sensori (*Messy Play*)
- **Timing & Act:** `2:22–2:58` (`36s`) · Act 2: Kebersihan Gigi & Jembatan Sensori
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola cross-grid halus `#12977A` (`opacity 0.35`) + lingkaran glow lembut `#D5F1E8` (`opacity 0.10`) di belakang dua kartu instrumen.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `1000 PPM` (`Fredoka 700`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Dua kartu putih elegan (`#FFFFFF`, `rx: 24px`, elevasi lembut, nol left-border stripe):
    - **Kartu Kiri (`840×700px`) — `#05 Cegah Karies Dini (ECC · AAPD 2025)`:**
      - Badge miring `-2deg` Navy `#1A2744`: **`2×/hari · 1.000 ppm Fluoride`**.
      - Ilustrasi `toothbrush-dosage-aapd.svg`: dua kepala sikat berdampingan — `< 3 thn: Sebutir Beras (smear)` vs `3–6 thn: Kacang Polong`.
      - Chip kalender Star Yellow `#FFF2C7`: **`Dental Home ≤ 12 Bulan`** (maks 6 bln pasca gigi pertama) + catatan kaki mikro `Hindari gula <2 thn & botol malam >12 bln`.
    - **Kartu Kanan (`740×700px`) — `#06 Stimulasi Sensori (Messy Play)`:**
      - Badge miring `+2deg` Star Yellow `#FCBF10`: **`Pilot RCT · Coulthard et al. (2018)`**.
      - Ilustrasi `sensory-fruit-tray.svg` (4 buah geometris) + 2 chip data: **`n = 83 anak`** (`18 bln–4 thn · 5 mgg`) & **`Penerimaan BUAH meningkat ↑`**.
      - Tag transparansi Slate `#E8EBF2`: `"Uji pilot ini khusus mengukur penerimaan buah (di luar jam makan)"`.
- **Visual Hero:** `toothbrush-dosage-aapd.svg` (skala rasio sebutir beras vs kacang polong akurat secara visual) dan `sensory-fruit-tray.svg`.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sikat gigi dua kali sehari memakai pasta berfluoride seribu ppm"* → Badge `2×/hari · 1.000 ppm` menyala.
  - Saat VO: *"takaran sebutir beras di bawah tiga tahun dan kacang polong untuk tiga sampai enam tahun"* → Kedua kepala sikat muncul berurutan dengan zoom-pulse pada takaran pasta.
  - Saat VO: *"kunjungan dokter gigi pertama maksimal usia dua belas bulan"* → Chip kalender `≤ 12 Bulan` pop-in.
  - Saat VO: *"uji pilot Coulthard terhadap delapan puluh tiga anak... messy play... penerimaan terhadap buah"* → Kartu kanan menyala, 4 buah di nampan memantul lembut, badge **`BUAH ↑`** + tag transparansi muncul bersamaan.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: AAPD Policy on ECC (revisi 2025); Coulthard et al., Appetite 2018 (PMID 29017905; n = 83, khusus buah)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang dari kartu kiri ke kanan. **Transisi keluar (`2:57.2–2:58.0`):** nampan bulat `sensory-fruit-tray.svg` berputar dan bermorfosis menjadi wajah dial jam sirkadian Navy `#0F1A30` yang membesar memenuhi `s07`.
- **Cue Musik & SFX:** Musik bed kembali hangat-terang; `sfx_wood_tick` pada 2 takaran pasta; `sfx_chime_clear` saat buah & `n = 83` muncul; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Klaster 3: Jadwal & Fisik (#7 Kenyang/Lapar/Ngantuk & #8 *Small Eater*)
- **Timing & Act:** `2:58–3:22` (`24s`) · Act 2: Ritme Tubuh & Kapasitas Porsi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Horizon glow lembut **Slate** `#45557A` (`opacity 0.25`) di bawah + garis orbit lingkaran tipis `#5B6B8F` (`opacity 0.2`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `KLASTER 03` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Slate `#5B6B8F` teks putih: `KLASTER 3 · JADWAL & FISIK (#07 & #08)`.
  - **Sisi Kiri (`800px`) — `#07 Jadwal Acak & Grazing`:**
    - `circadian-clock-bowl.svg` sisi jam: busur jeda sehat `2–3 jam` (Teal) dikotori titik-titik Coral acak bertuliskan `Grazing` → panah ke pill Coral **`Kenyang Semu (False Satiety)`** + ikon bulan kecil `Jangan mepet jam tidur`.
  - **Sisi Kanan (`780px`) — `#08 Tipe Small Eater`:**
    - Mangkuk porsi kecil bersinar Star Yellow `#FCBF10` dengan 3 lencana mini gizi padat: `Karbo`, `Protein Hewani`, `Lemak Sehat`.
    - Label Teal `#D5F1E8`: `"Aktif sehat · Spektrum Limited Appetite (Kerzner 2015)"` + chip `"Porsi Mungil Padat Energi · Pantau Kurva BB"`.
- **Visual Hero:** `circadian-clock-bowl.svg` — dial jam berdetak halus di kiri berpasangan dengan mangkuk padat energi yang bercahaya lembut di kanan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"masih kenyang, terlalu lapar, atau mengantuk... grazing... rasa kenyang semu"* → Titik-titik Coral berhamburan di dial jam, pill `Kenyang Semu` menyala.
  - Saat VO: *"tipe small eater. Kerzner menjelaskan ada anak aktif sehat berporsi kecil"* → Mangkuk kecil di kanan terangkat lembut, lencana `Aktif & Sehat` menyala.
  - Saat VO: *"porsi mungil padat energi sambil memantau kurva berat badan"* → 3 bintang energi jatuh masuk ke mangkuk kecil + ikon grafik naik kecil.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Goday et al., JPGN 2019 (PMC6314510); Kerzner et al., Pediatrics 2015 (PMID 25560449)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift halus ke kanan. **Transisi keluar (`3:21.2–3:22.0`):** mangkuk kecil di kanan membelah dua secara simetris menjadi dua sendok dan poros neraca keseimbangan di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** Ritme gitar & marimba steady; `sfx_wood_tick` pada 3 bintang energi; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Klaster 4: Emosi & Lingkungan (#9 Otonomi, #10 Layar, #11 Trauma → sDOR)
- **Timing & Act:** `3:22–3:56` (`34s`) · Act 2: Mengembalikan Rasa Aman Meja Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Radial halo lembut **Coral Tint** `#FFE4E0` (`opacity 0.45`) di kanan + grid tipis `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `sDOR` (`Fredoka 700`, `280px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Kidomido Red `#FF5757` teks putih: `KLASTER 4 · EMOSI & LINGKUNGAN (#09–#11)`.
  - Baris atas (2 kartu berdampingan, `rx: 20px`, border keliling `1.8px`, nol left-border stripe):
    - **Kiri (`780×240px`) — `#09 Ingin Makan Sendiri (9–18 bln)`:** Ikon 2 sendok sejajar + kutipan ringkas `"Dorong anak untuk makan sendiri" (IDAI 2015)`.
    - **Kanan (`780×240px`) — `#10 Distraksi Layar & Mainan`:** Chip Lucide `SmartphoneOff` Coral + angka `r = 0,751 (n = 83)` + label `"Korelasi potong-lintang kuat → matikan layar"`.
  - Baris bawah hero (`1600×360px`) — **`#11 Trauma Dipaksa → Prinsip sDOR (Ellyn Satter)`:**
    - `sdor-balance-scale.svg` di tengah:
      - Piringan Kiri (Teal `#12977A`): **`TUGAS ORANG TUA`** → 3 pill putih: **`WHAT`** (Menu), **`WHEN`** (Jadwal), **`WHERE`** (Tempat Tenang).
      - Piringan Kanan (Navy `#1A2744`): **`TUGAS ANAK`** → 2 pill Star Yellow: **`WHETHER`** (Mau/Tidak), **`HOW MUCH`** (Seberapa Banyak).
    - Catatan kaki mikro lembut: `"Saat peralihan awal, perilaku uji batas kadang naik sebentar sebelum mereda"`.
- **Visual Hero:** `sdor-balance-scale.svg` yang awalnya miring berat ke kiri (tekanan), lalu berayun lembut menuju posisi horizontal seimbang sempurna saat kata *"Division of Responsibility"* terucap.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"ingin makan sendiri; IDAI berpesan, dorong anak makan mandiri... dua sendok"* → Kartu `#09` menyala, 2 sendok bergerak sinkron.
  - Saat VO: *"distraksi layar; studi potong-lintang Dewi... matikan gawai"* → Kartu `#10` menyala, ikon layar padam dengan garis miring rapi.
  - Saat VO: *"Division of Responsibility dari Ellyn Satter"* → Neraca `sDOR` bergerak dari miring ke seimbang horizontal.
  - Saat VO: *"orang tua atur menu, jadwal, dan tempat"* → 3 pill `WHAT · WHEN · WHERE` menyala berurutan.
  - Saat VO: *"anak menentukan mau makan dan seberapa banyak"* → 2 pill `WHETHER · HOW MUCH` menyala Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: IDAI (2015); Dewi et al., Suara Forikes 2025 (n = 83, r = 0,751, potong-lintang); Ellyn Satter Institute (2026)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Zoom-in halus pada neraca yang seimbang. **Transisi keluar (`3:55.2–3:56.0`):** poros tengah neraca sDOR berputar menjadi jarum kompas `triage-compass-dual.svg` sambil latar menyapu menjadi Color-block Slate `#45557A` untuk `s09`.
- **Cue Musik & SFX:** `sfx_chime_clear` saat neraca seimbang; `sfx_soft_whoosh` ke `s09`.

---

### Scene `s09` — Kompas Cepat Diemut vs Dilepeh & Audit 3 Hari
- **Timing & Act:** `3:56–4:16` (`20s`) · Act 3: Aksi Tenang di Meja Makan
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis diagonal halus `#5B6B8F` (`opacity 0.25`) + cahaya radial lembut `#FFFFFF` (`opacity 0.06`) di pusat.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `3 HARI` (`Fredoka 700`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 140–520`): Dua jalur kompas sejajar (`770×340px`, fill `#FFFFFF`, `rx: 22px`, nol left-border stripe):
    - **Jalur A — Makanan Diemut** (Header pill Navy `#1A2744` teks `#FCBF10`): 3 chip horizontal `1. Cek Jeda Lapar` → `2. Cek Tekstur` → `3. Perkecil Suapan`.
    - **Jalur B — Makanan Dilepeh** (Header pill Teal `#12977A` teks `#FFFFFF`): 3 chip horizontal `1. Cek Suhu & Rasa` → `2. Intip Nyeri Mulut` → `3. Hormati Sinyal Kenyang`.
  - Bawah (`y: 570–880`): Pita aksi horizontal lebar `1580px` (`rx: 22px`, fill `#1A2744`, border keliling `2px` `#FCBF10`) — **`Audit Detektif Tenang 3 Hari`**: 3 kartu langkah (`01 Buka Matriks Interaktif`, `02 Pilih Maks 2 Pemicu`, `03 Coba 1 Penyesuaian · 3 Hari`).
- **Visual Hero:** `triage-compass-dual.svg` + 3 stepping stones Audit 3 Hari.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Jika diemut, cek lapar, tekstur, dan porsi suapan"* → 3 chip Jalur A menyala bergantian (`stagger 0.2s`).
  - Saat VO: *"Jika dilepeh, cek suhu, rasa, nyeri mulut, atau sinyal kenyang"* → 3 chip Jalur B menyala bergantian.
  - Saat VO: *"buka Matriks Interaktif di bawah, pilih maksimal dua pemicu, dan coba satu penyesuaian tenang selama tiga hari"* → 3 stepping stones bawah memantul masuk berurutan dengan angka `01 · 02 · 03` Star Yellow.
- **Sitasi Mikro (`source_on_screen`):** `Adaptasi praktis berbasis bukti Lesson 2.5 (cek Matriks Interaktif & Simulasi Detektif di halaman bacaan)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift vertikal perlahan ke bawah. **Transisi keluar (`4:15.2–4:16.0`):** sudut kartu *"Intip Nyeri Mulut"* memancarkan denyut cincin Alert Crimson `#B82B2B` yang menyapu penuh menjadi panggung klinis `s10`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada langkah `01–03`; `sfx_caution_pulse` lembut membuka `s10`.

---

### Scene `s10` — Kapan Harus ke Dokter? (Blok Alert Crimson)
- **Timing & Act:** `4:16–4:47` (`31s`) · Act 4: Keselamatan Klinis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B` sebagai panggung utama (kontras tegas namun terukur, bukan merah neon agresif).
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + bingkai kartu dalam tint lembut `#FDECEC` / `#FFFFFF` agar keterbacaan teks maksimal.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `CEK DOKTER` (`Fredoka 700`, `200px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` dengan chip ikon Lucide `AlertTriangle`: **`KAPAN HARUS KE Sp.A / Sp.KGA?`**
  - Grid `2 × 2` kartu alarm bersih (`780×265px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#FDECEC`, **tanpa left-border stripe** — memakai chip ikon bundar `#FDECEC` stroke `#D93B3B` di kiri-atas tiap kartu):
    - **Kartu 1 (`Thermometer`):** `Tumbuh Gigi + Demam Tinggi / Diare / Lemas` — *"Bukan tumbuh gigi normal; cek infeksi medis (AAP 2025)"*.
    - **Kartu 2 (`Search`):** `Bercak Putih Kapur / Lubang / Gusi Bengkak / Meringis` — *"Curiga karies dini (ECC) atau nyeri rongga mulut (AAPD 2025)"*.
    - **Kartu 3 (`Clock`):** `Mengemut Hampir Setiap Makan + Tersedak / Muntah / >30 Menit` — *"Atau gagal naik tekstur → evaluasi oromotor"*.
    - **Kartu 4 (`TrendingDown`):** `Sudah Ditata 2 Minggu Tak Membaik / BB Mendatar` — *"Evaluasi menyeluruh ke Dokter Spesialis Anak (Sp.A)"*.
- **Visual Hero:** 4 kartu alarm simetris berikon Lucide 2px dalam chip bundar `#FDECEC` dengan animasi ping lembut saat tiap kriteria dibacakan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"demam tinggi, diare, atau lemas"* → Kartu 1 pop-in + chip merah berdenyut halus 1×.
  - Saat VO: *"bercak putih kapur, lubang gigi, gusi bengkak, atau meringis saat mengunyah"* → Kartu 2 pop-in.
  - Saat VO: *"mengemut terjadi hampir setiap makan disertai tersedak, muntah, gagal naik tekstur, atau durasi lebih dari tiga puluh menit"* → Kartu 3 pop-in, angka **`> 30 mnt`** disorot bold.
  - Saat VO: *"sudah ditata dua minggu tapi tak membaik atau berat badan mendatar"* → Kartu 4 pop-in, angka **`2 minggu`** disorot bold.
- **Sitasi Mikro (`source_on_screen`):** `Rujukan keselamatan klinis: AAP (2025), AAPD (2025), Goday et al. (2019), & konsensus evaluasi Sp.A / Sp.KGA` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`, tenang dan berwibawa). **Transisi keluar (`4:46.2–4:47.0`):** keempat kartu alarm melipat rapi ke pusat membentuk perisai lalu berputar **3D flip** (`rotateY 0→180deg`) membuka panggung penutup Dark Navy `s11`.
- **Cue Musik & SFX:** Perkusi off; *subtle warm low cello pad* sepanjang `s10`; 4× ketukan lembut teredam sinkron tiap kartu; *resolve* hangat saat flip ke `s11`.

---

### Scene `s11` — Penutup & Jembatan ke Lesson 2.6
- **Timing & Act:** `4:47–4:59` (`12s`) · Act 4: Penutup & Langkah Lanjut
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Dual radial glow **Teal** `#12977A` (`opacity 0.22`) di kiri-bawah & **Star Yellow** `#FCBF10` (`opacity 0.14`) di kanan-atas.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `NEXT 2.6` (`Fredoka 700`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas (`y: 250`): Headline kinetik besar `Fredoka 700`, `68px`, `#FFFFFF`: **`11 Pemicu Harian Kini Terbaca Jelas`** (kata `11 Pemicu Harian` warna `#FCBF10`).
  - Tengah-bawah (`y: 470`): Dua kartu langkah berikutnya berdampingan (`rx: 22px`, border keliling `1.5px`):
    - Kiri (`#0E7C64` fill): **`Buka Matriks Interaktif & Simulasi Detektif`** (`di halaman bacaan + Kuis 2.5`).
    - Kanan (`#0F1A30` fill, border `#12977A`): **`Lanjut: Lesson 2.6 →`** — *Sinyal Lapar-Kenyang yang Rusak* (ikon gelombang mini Teal).
- **Visual Hero:** 11 titik mini menyala membentuk senyum busur abstrak di atas judul, lalu kartu jembatan Lesson 2.6 menampilkan preview mini gelombang lapar–kenyang.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"sebelas pemicu harian sudah terang benderang"* → Headline utama pop-in.
  - Saat VO: *"Jelajahi Matriks Interaktif di halaman bacaan"* → Kartu kiri menyala.
  - Saat VO: *"Lesson dua titik enam tentang memulihkan sinyal lapar dan kenyang"* → Kartu kanan menyala + gelombang mini beranimasi halus.
- **Sitasi Mikro (`source_on_screen`):** `—` *(ringkasan & jembatan ke Lesson 2.6)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* `0.8s` di akhir sebelum fade audio rapi.
- **Cue Musik & SFX:** *Warm G-Major chord resolve* + `sfx_chime_clear` di `4:55`; musik tail berakhir halus di `4:59`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| 11 pemicu non-medis dalam 4 klaster + rujukan Matriks Interaktif | Ya (100% cocok Diagram & `<ProblemSolutionMatrix />`) | Sintesis 12 sumber terverifikasi (`M2-C09`) | Arahkan pilih 1–3 pemicu dominan (Audit 3 Hari: maks 2 pemicu) agar orang tua tidak kewalahan |
| *Finger food* aman usia **9–11 bulan**; lemak **30–45%** total kalori (50 g santan / 1 sdt minyak atau mentega); variasi penampilan & rasa | Ya | `idai-2020-nutrisi-bayi-batita` (`edukasi_klinis`) | **Wajib pisahkan:** rempah dapur Nusantara (bawang, daun salam, serai, kaldu) dibingkai sebagai **kiat kuliner praktis**, BUKAN kutipan verbatim IDAI 2020 |
| *Scoping review* **21 studi**, **52% (11/21)** pada anak *cerebral palsy*, hanya **1 studi kasus** anak tipikal, **0 kali** bahas *pocketing*/renyah, belum ada konsensus baku | Ya | `wilson-2021-oral-sensorimotor` (`PMC8585681`, `systematic_review`) | Tegaskan evaluasi tekstur & suap kecil adalah **strategi praktis harian**, bukan klaim terapi klinis ajaib untuk *pocketing* |
| Gigi pertama **6–10 bulan** (AAP) / 4–7 bln (FDA), lengkap **20 gigi** di usia **3 tahun** | Ya | `aap-healthychildren-2025-teething` (`edukasi_klinis`) & `fda-2024-teething-benzocaine` (`pedoman`) | Kain lembap dingin **bukan beku keras**, *teether* karet padat (bukan cairan/kalung amber) |
| Larangan keras gel **benzokain** (risiko ***methemoglobinemia*** fatal) & **lidokain topikal**; tumbuh gigi **TIDAK** menyebabkan demam tinggi atau diare | Ya | `aap-healthychildren-2025-teething` & `fda-2024-teething-benzocaine` (`pedoman`) | Wajib tampil jelas di VO dan visual Alert `s05` & `s10` |
| Sikat gigi **2×/hari**, pasta fluoride **1.000 ppm** sejak gigi pertama; sebutir beras (`<3 thn`) & kacang polong (`3–6 thn`); ***dental home* ≤ 12 bulan** | Ya | `aapd-2025-ecc-policy` (`pedoman`, revisi 2025) | Hindari gula tambahan `<2 thn`, jus `<1 thn`, botol susu malam `>12 bln` |
| Pilot RCT *messy play* **`n = 83` selesai** (100 direkrut), usia **18 bln–4 thn**, **5 minggu** → tingkatkan penerimaan **buah** | Ya | `coulthard-2018-sensory-play` (`PMID 29017905`, `rct` pilot) | **Hanya** menyebut penerimaan/kesenangan **buah** (bukan sayur, bukan penurunan skor *food neophobia* langsung) |
| *Grazing* memicu ***false sense of satiety*** (rasa kenyang semu) | Ya | `goday-2019-pfd-consensus` (`PMC6314510`, `pedoman`) | Jembatan alami menuju pendalaman di Lesson 2.6 |
| Tipe *small eater* = spektrum *limited appetite* / *misperceived* | Ya | `kerzner-2015-feeding-difficulties` (`PMID 25560449`, `edukasi_klinis`) | Porsi kecil padat energi & gizi + pantau kurva BB |
| *"Dorong anak untuk makan sendiri"* (otonomi 9–18 bln) | Ya | `idai-2015-gtm` (`edukasi_klinis`) | Teknik dua sendok & *finger food* sebagai elaborasi praktis |
| Korelasi kuat *screen time* & GTM (`r = 0,751; n = 83; p = 0,000`) | Ya | `dewi-2025-screentime-gtm` (`observasional`, potong-lintang) | Sebut eksplisit **studi potong-lintang / korelasi** (bukan sebab-akibat tunggal) |
| Prinsip **sDOR**: orang tua (`what, when, where`) vs anak (`whether, how much`) | Ya | `satter-sdor` (`edukasi_klinis`, 2026) | Sertakan catatan lembut bahwa perilaku uji batas bisa naik sementara di awal peralihan |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **JANGAN** mengklaim tekstur renyah "terbukti secara klinis menyembuhkan *pocketing*" berdasarkan Wilson et al. (2021; `PMC8585681`).
2. **JANGAN** mengklaim uji pilot Coulthard et al. (2018; `n = 83`) membuktikan *messy play* meningkatkan konsumsi **sayur** atau menurunkan skor *food neophobia* secara langsung — uji pilot itu khusus mengukur penerimaan **buah**.
3. **JANGAN** menyebut frasa *"bumbu aromatik"* sebagai kutipan resmi atau verbatim dari IDAI (2020) — pisahkan tegas antara anjuran IDAI (lemak 30–45% kalori & variasi tampilan/rasa) vs kiat kuliner dapur Nusantara.
4. **JANGAN** menampilkan benda beku keras (es batu / *frozen teether* padat), kalung *amber*/manik, gel benzokain, lidokain, *belladonna*, atau alkohol sebagai solusi tumbuh gigi; dan **JANGAN** menyebut demam tinggi/diare sebagai hal wajar tumbuh gigi.
5. **JANGAN** menyarankan pasta gigi non-fluoride sampai usia 3–4 tahun (bertentangan dengan AAPD 2025 `1.000 ppm` sejak gigi pertama).
6. **JANGAN** menyebut atau menampilkan **merek komersial apa pun** (merek pasta gigi, *teether*, minyak/mentega, biskuit, susu, atau obat).
7. **JANGAN** menampilkan maskot, wajah/karakter manusia, emoji, atau garis tepi kiri (*left-border stripe*) pada kartu UI.

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-2-5.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan dan angka hantu `11` raksasa (`opacity 0.08`).
- **Zona Kiri (`x: 110–980`):**
  - Pill atas: `MODUL 2 · LESSON 2.5` (Teal `#12977A` teks putih, `Poppins 600 28px`).
  - Judul utama (`Fredoka 700`, `104px`, 3 baris, terbaca jelas pada ukuran mini `320×180`):
    - Baris 1: **`11 PEMICU`** (`#FCBF10`)
    - Baris 2: **`NON-MEDIS`** (`#FFFFFF`)
    - Baris 3: **`GTM DI RUMAH`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFE4E0` fill, `#B82B2B` teks, `Poppins 600 30px`): `4 Klaster · Solusi Aman Berbasis Bukti`.
- **Zona Kanan (`x: 1020–1810`):** Flat-vector `radar-4-klaster.svg` versi poster kontras tinggi — lingkaran hub Navy `11` dikelilingi 4 chip klaster warna solid (`#FCBF10`, `#12977A`, `#5B6B8F`, `#FF5757`) dengan ikon Lucide 2px (`Utensils`, `Sparkles`, `Clock`, `Scale`).
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-02/02-05-matriks-pemicu-non-medis.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Peta Radar 4 Klaster Pemicu Non-Medis` | `<Timestamp t="0:18" label="Peta 4 Klaster & 11 Pemicu" />` | Pengenalan peta radar 4 kuadran sebelum Matriks Interaktif |
| `## Klaster 1: Menu & Rasa` | `<Timestamp t="0:41" label="Klaster 1: Menu Monoton & Rasa Hambar" />` | Variasi menu, lemak 30–45% IDAI, & kiat kuliner Nusantara |
| `### 3. Makanan Diemut (Pocketing)` | `<Timestamp t="1:19" label="Audit Bukti Pocketing (Wilson 2021)" />` | Luruskan 52% studi *cerebral palsy* vs strategi praktis rumah |
| `### 4. Tumbuh Gigi (Teething)` | `<Timestamp t="1:50" label="Tumbuh Gigi Aman & Larangan Benzokain" />` | Solusi dingin tak beku keras + peringatan AAP/FDA |
| `### 5. Mulut Kotor dan Nyeri Gigi (ECC)` | `<Timestamp t="2:22" label="Protokol Sikat Gigi AAPD 2025 & Messy Play" />` | Pasta 1.000 ppm, dental home ≤12 bln, & pilot Coulthard 2018 |
| `## Klaster 3 & 4: Jadwal, Tipe Small Eater...` | `<Timestamp t="2:58" label="Klaster 3 & 4: Jadwal, Small Eater & sDOR" />` | Grazing, small eater, otonomi, layar, & neraca sDOR |
| `Coba di Rumah: Audit 3 Hari` | `<Timestamp t="3:56" label="Kompas Diemut vs Dilepeh & Audit 3 Hari" />` | Triase cepat di meja makan + 3 langkah audit tenang |
| `Kapan Harus ke Dokter?` | `<Timestamp t="4:16" label="4 Tanda Harus ke Sp.A / Sp.KGA" />` | Blok Alert Crimson keselamatan klinis |
