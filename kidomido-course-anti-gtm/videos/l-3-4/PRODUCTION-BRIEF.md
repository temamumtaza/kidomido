# Production Brief — Lesson 3.4: Pengenalan Alergen Dini

> **Paket Produksi Siap Eksekusi (HyperFrames / Motion Graphics · Palette v1.1 "Teal Kalem")**
> Dokumen ini adalah spesifikasi penyutradaraan, audio, koreografi visual, dan verifikasi medis lengkap untuk video penutup Modul 3 — Lesson `3.4` Kursus Anti-GTM KidoMido. Seluruh angka primer tiga uji acak terkontrol *NEJM* (**LEAP 2015**, **LEAP-On 2016**, **EAT 2016** — termasuk 3 koreksi kritis atas ringkasan sekunder 2022 & kejujuran hasil ITT primer EAT), panduan **AAP (2019)**, **NIAID (2017)**, **APAPARI (2017/2018)**, serta **Protokol Keamanan Ganda (Alergi Risiko Tinggi + Anti-Tersedak NIAID Appendix F)** telah disinkronkan 100% dengan `content/modul-03/03-04-pengenalan-alergen-dini.mdx` dan `research/modul-03-evidence.md` (`M3-C04`).

---

## 1. Kartu Produksi & Visual DNA

| Atribut | Spesifikasi |
| :--- | :--- |
| **ID Lesson / Folder** | `3.4` · `videos/l-3-4/` (HTML: `/videos/l-3-4/index.html`, MP4: `/videos/l-3-4.mp4`, Poster: `/videos/l-3-4.jpg`, Captions: `/videos/l-3-4.vtt`) |
| **Judul & Subjudul** | **Pengenalan Alergen Dini** — *Bukti studi LEAP, LEAP-On, EAT & panduan AAP/APAPARI* |
| **Sumber MDX & Evidence** | `content/modul-03/03-04-pengenalan-alergen-dini.mdx` · `research/modul-03-evidence.md` (`M3-C04`) · 8 sumber terverifikasi (`dutoit-2015-leap`, `dutoit-2016-leap-on`, `perkin-2016-eat`, `greer-2019-aap-atopic`, `togias-2017-niaid-peanut`, `tham-2018-apapari`, `trogen-2022-early-allergen`, `idai-2018-mpasi-booklet`) |
| **Target Durasi & Frame** | **4:40** (`280 detik`, `8.400 frame` @ `30 fps`, resolusi `1920×1080`, HTML + CSS + GSAP 3 `window.__timelines`) |
| **Jumlah Kata VO & Ritme** | **606 kata** (plain text di `videos/l-3-4/vo-script.txt`), ritme jernih-berwibawa **~129,9 WPM** (rentang target `128–132 WPM`) |
| **Jumlah Scene** | **10 Scene** (`s01`–`s10`), 4 Act terstruktur + selebrasi penutup Modul 3 menuju Modul 4 |
| **Arc Emosi** | Empati hangat ("nasihat lama bikin ragu di dapur") → Pencerahan ilmiah memahami *toleransi oral* → Kagum pada data primer LEAP & LEAP-On (*NEJM*) → Respek pada kejujuran ilmiah EAT (ITT vs *per-protocol*) → Tenang & terarah dengan stratifikasi risiko AAP/NIAID/APAPARI → Waspada-protektif pada **Protokol Anti-Tersedak NIAID** & tanda **anafilaksis** → Bangga menuntaskan Modul 3 & antusias masuk Modul 4 |
| **Palet Dominan (v1.1 "Teal Kalem")** | Navy `#1A2744` / `#0F1A30` · Teal `#12977A` / `#0E7C64` / `#D5F1E8` · Kidomido Red `#FF5757` / `#E5483F` / `#FFE4E0` · Star Yellow `#FCBF10` / `#FFF2C7` · Slate `#5B6B8F` / `#45557A` / `#E8EBF2` · Alert Crimson `#D93B3B` / `#B82B2B` / `#FDECEC` · Off-white `#F6F7F4` / `#FFFFFF` |
| **Tipografi** | **Fredoka** (`600`–`700`, `font-variant-numeric: tabular-nums`) untuk angka uji klinis (`86,1%`, `70,0%`, `81%`, `74%`, `P = 0,32`), batas usia anti-tersedak (`< 5 Thn`, `< 4 Thn`), & slab pill · **Poppins** (`400`–`600`) untuk protokol penyajian, stratifikasi risiko, & sitasi mikro (`24–28px`) |

### Daftar Aset SVG & Brand Wajib

> **ATURAN VISUAL KERAS (ZERO TOLERANCE):**
> **TANPA maskot, TANPA wajah atau karakter manusia, TANPA emoji, dan TANPA garis tepi kiri (*left-border stripe*).** Seluruh visual mekanisme *toleransi oral*, grafik LEAP/LEAP-On/EAT, protokol anti-tersedak NIAID, 6 kelompok alergen, dan kartu darurat anafilaksis wajib memakai **diagram data bersih, ikon pangan flat-vector geometris, dan chip Lucide 2px** dengan border keliling penuh (`rx: 18–24px`).

- **Aset Brand Eksisting (`/public/brand/`):**
  - `logo-mark.svg` — watermark pojok kanan-atas (`s10`) & thumbnail poster.
  - `illo-bowl.svg` — basis mangkuk campuran bubur + selai encer/bubuk kacang aman (`s06`, `s07`).
  - `illo-star.svg` — lencana penyelesaian Modul 3 (`s10`).
  - `illo-journal.svg` — simbol *Food Journal* pencatatan alergen baru (`s08`).
- **Aset Flat-Vector SVG Kustom Wajib Dibangun (`stroke-linecap: round`, `stroke-linejoin: round`):**
  1. `paradigm-flip-allergens.svg` — 4 ikon pangan flat-vector geometris (telur, ikan, udang, kacang) semula tertutup stempel Coral `"Tunggu > 1 Tahun"` yang berputar 180° menjadi stempel Teal `"Kenalkan Bertahap ~6 Bulan"`.
  2. `oral-tolerance-dual-path.svg` — diagram dua jalur skematis (tanpa tubuh/wajah manusia): jalur atas Teal (`Paparan Oral → Saluran Cerna` → sel imun mengenal `"Teman Aman" = Toleransi Oral`) vs jalur bawah Coral (`Penundaan Lama + Sawar Kulit Eksim` → partikel debu lingkungan memicu `"Sensitisasi Alergi"`).
  3. `leap-leapon-grouped-bars.svg` — grafik 4 pasang batang vertikal presisi (`Pantang s.d. 60 bln` Crimson vs `Konsumsi Dini` Teal):
     - `LEAP SPT Negatif`: `13,7%` vs `1,9%` (**`−86,1%`**, `P < 0,001`)
     - `LEAP SPT 1–4 mm`: `35,3%` vs `10,6%` (**`−70,0%`**, `P = 0,004`)
     - `LEAP Gabungan ITT`: `17,2%` vs `3,2%` (**`−81%`**)
     - `LEAP-On (Usia 6 Thn · Pasca 12 Bln Pantang)`: `18,6%` vs `4,8%` (**`74% Lebih Rendah`**, `P < 0,001`)
     - Plus header fakta primer: `n = 640 · Usia Acak ≥ 4 s.d. < 11 Bln (Median 7,8 Bln) vs Pantang 60 Bln (5 Thn)`.
  4. `eat-itt-vs-pp-panel.svg` — dua panel transparansi bukti **EAT (`n = 1.303`)**: kiri stempel Slate **`ITT Primer: TIDAK Signifikan (5,6% vs 7,1% · P = 0,32)`** (kepatuhan 6 alergen di 3 bln sulit) vs kanan stempel Teal **`Per-Protocol (≥ 2 g/mgg): Signifikan`** (`Alergi apa pun 2,4% vs 7,3%`, `Kacang 0% vs 2,5%`, `Telur matang 1,4% vs 5,5%`).
  5. `risk-stratification-asia.svg` — peta 2 jalur risiko (`NIAID 2017 · AAP 2019 · APAPARI 2017/2018`): kiri Teal (`Risiko Rendah & Sedang` → mulai di rumah ~6 bln + rutin `≥ 3×/minggu`) vs kanan Crimson-Yellow (`Risiko Tinggi: Eksim Berat / Alergi Telur` → **Wajib Skrining Sp.A Dulu** + kontrol eksim agresif).
  6. `niaid-choking-safety-board.svg` — papan keselamatan Crimson + Star Yellow kontras tinggi:
     - Lingkaran larangan tebal 1: **`0 KACANG UTUH (< 5 TAHUN)`**.
     - Lingkaran larangan tebal 2: **`0 GUMPALAN SELAI KACANG KENTAL DARI SENDOK (< 4 TAHUN)`**.
     - Kotak resep aman Teal: **`2 sdt selai smooth + 2–3 sdt air hangat/ASI/puree`** ATAU **`tepung/bubuk kacang halus`** + ikon panci matang **`Telur, Ikan, Seafood & Daging Matang Sempurna`**.
  7. `six-allergens-safe-grid.svg` — grid `2 × 3` ikon geometris 6 kelompok alergen (Telur, Ikan & *Seafood*, Kacang Halus, Gandum, Olahan Susu dalam Masakan, Kedelai & Wijen).
  8. `four-calm-steps-home.svg` — 4 kartu langkah tenang rumahan dengan ikon `illo-journal.svg` dan jadwal pagi/siang.
  9. `anaphylaxis-igd-grid.svg` — 4 kartu tanda reaksi segera (`Menit–2 Jam`) dengan banner tegas **`HENTIKAN MAKANAN & SEGERA KE IGD!`**.
  10. `module3-complete-gate.svg` — lencana emas `MODUL 3 TUNTAS ✓` (4 chip pelajaran 3.1–3.4) bermorfosis membuka gerbang `Modul 4 · Tatalaksana Praktis di Meja Makan`.
- **Ikon UI Standar:** **Lucide Icons** (`stroke-width: 2px`, dalam chip tint-100): `ShieldCheck`, `BarChart2`, `Scale`, `Ban`, `Flame`, `Sun`, `BookOpen`, `Repeat`, `AlertTriangle`, `Stethoscope`, `Award`, `ArrowRight`.

### Panduan Pelafalan Istilah Medis & Inggris

| Istilah | Pelafalan Panduan (Bahasa Indonesia Ramah Telinga) | Catatan |
| :--- | :--- | :--- |
| *toleransi oral* | **to-le-RAN-si O-ral** | Jernih dan tenang |
| *sensitisasi* | **sen-si-ti-SA-si** | Natural |
| *atopik* | **a-TO-pik** | Penyakit atopik / alergi |
| *LEAP* | **LIP** | Uji klinis *Learning Early About Peanut Allergy* |
| *LEAP-On* | **LIP-ON** | Studi lanjutan 12 bulan pantang |
| *Du Toit* | **du TOIT** (atau **du TWA**) | Konsisten **du TOIT** agar jelas |
| *EAT* | **IT** | Uji klinis *Enquiring About Tolerance* |
| *Perkin* | **PER-kin** | Penulis utama studi EAT |
| *intention-to-treat* | **in-TEN-syen tu TRIT** | Di VO ditulis `intention to treat` agar lancar |
| *per-protocol* | **per PRO-to-kol** | Muncul di layar mendampingi "subkelompok patuh" |
| *NIAID* | **NAI-ed** (atau **en-ai-ei-ai-di**) | Konsisten satu gaya (**NAI-ed** atau eja ringan **en-i-a-i-de**) |
| *AAP* | **a-a-pe** | *American Academy of Pediatrics* |
| *APAPARI* | **a-pa-PA-ri** | Konsensus alergi anak Asia-Pasifik |
| *anafilaksis* | **a-na-fi-LAK-sis** | Tegas saat menjelaskan tanda gawat darurat |
| *smooth / puree* | **smut** / **pyu-RE** | Di VO dipakai "selai kacang halus" & "puree" |
| *Food Journal* | **fud JUR-nal** | Konsisten menuju Modul 4 |

---

## 2. Arahan Suara (TTS / Voice Talent) & Desain Audio

- **Karakter Suara:** Hangat, berwibawa secara ilmiah, meyakinkan, dan sangat protektif di bagian keamanan, lalu ditutup dengan rasa bangga dan semangat menyongsong Modul 4 bersama **"Bunda dan Ayah"** dan **"si kecil"**. Kejujuran nada pada studi EAT (`s04`) dan ketegasan tenang pada **Protokol Anti-Tersedak NIAID** (`s06`) serta **Anafilaksis → IGD** (`s09`) adalah kunci kualitas audio video ini.
- **Target Mixing & Loudness:** VO **`-14 LUFS`** integrated (`true peak ≤ -1,0 dBTP`).
- **Perintah CLI OpenRouter TTS (Siap Copy-Paste):**

```bash
PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin:$PATH" node /Users/temamumtaza/Documents/Motion/kok-bisa-style/scripts/tts-openrouter.mjs --file videos/l-3-4/vo-script.txt --out videos/l-3-4/assets/vo.wav --instructions "Speak in warm, authoritative yet approachable Indonesian like an empathetic pediatric allergist closing Module 3 with parents (Bunda dan Ayah). Maintain a clear steady pace around 130 words per minute with deliberate pauses before key clinical statistics and safety warnings. Pronounce medical and English terms accurately: toleransi oral (to-le-RAN-si O-ral), LEAP (LIP), LEAP On (LIP-ON), Du Toit (du TOIT), EAT (IT), Perkin (PER-kin), intention to treat, NIAID (NAI-ed), AAP, APAPARI (a-pa-PA-ri), puree (pyu-RE), seafood, Food Journal, anafilaksis (a-na-fi-LAK-sis). Be candid and balanced when explaining the non-significant EAT intention-to-treat result, become unmistakably clear and protective during the NIAID anti-choking protocol (zero whole nuts under 5, zero thick peanut butter lumps under 4) and anaphylaxis emergency signs, and end with warm celebratory energy for completing Module 3."
```

- **Arahan Musik Bed:**
  - **Tempo & Nuansa:** `90 BPM`, kunci **C Mayor** (*confident-warm scientific resolution*), instrumen *felt piano*, *soft marimba*, *acoustic guitar arpeggio*, dan *warm strings swell* pada penutup Modul 3 (`s10`).
  - **Dinamika & Ducking:** Ducking **`-17 dB`** di bawah VO (`-16` s.d. `-18 dB`); *swell* `+3,5 dB` saat transisi ke data LEAP (`s02→s03`) dan `+5 dB` saat selebrasi tuntas Modul 3 (`s10`).
  - **Modulasi Babak:**
    - `s01`–`s02`: felt piano + pluck gitar ringan (membalik paradigma lama dengan lembut).
    - `s03`–`s05`: marimba & arpeggio teratur (menyajikan data *NEJM* LEAP, LEAP-On, EAT & panduan global secara jernih).
    - `s06` (Protokol Anti-Tersedak NIAID): ritme melambat fokus; *attentive warm low pad* tanpa perkusi ramai.
    - `s07`–`s08`: kembali segar dan praktis (6 kelompok alergen & 4 langkah tenang di rumah).
    - `s09` (Anafilaksis Alert Crimson): perkusi berhenti total; *calm low strings pad* siaga.
    - `s10`: *full warm C-Major chord swell* (selebrasi tuntas Modul 3 menuju Modul 4!).
- **Katalog SFX Mikro Halus (`≤ -18 dB` relatif VO):**
  - `sfx_card_flip.wav` — bunyi putar halus saat stempel lama terbalik menjadi paradigma baru (`s01`).
  - `sfx_bar_drop.wav` — 4 nada turun bersih saat batang alergi kacang turun drastis di LEAP & LEAP-On (`s03`).
  - `sfx_stamp_clear.wav` — stempel tegas pada `ITT Tidak Signifikan` (`s04`) & 2 larangan anti-tersedak NIAID (`s06`).
  - `sfx_chime_safe.wav` — denting bersih saat cara penyajian kacang encer/bubuk & 6 alergen aman muncul (`s06`, `s07`).
  - `sfx_caution_pulse.wav` — denyut protektif pada kartu anafilaksis (`s09`).
  - `sfx_module_complete.wav` — akor marimba hangat menandai tuntasnya Modul 3 (`s10`).

---

## 3. Naskah VO Lengkap — Director's Read (Beranotasi)

> **Catatan Sinkronisasi:** Seluruh kata yang diucapkan di bawah ini identik 100% (606 kata) dengan plain text di `videos/l-3-4/vo-script.txt`.

### [s01 · 0:00–0:29] Hook — Nasihat Lama "Tunggu Setahun" vs Paradigma Modern & Disclaimer *(63 kata)*
[hangat, menirukan nasihat akrab] Jangan kasih telur, ikan laut, atau kacang dulu, tunggu lewat setahun biar tidak alergi. [empatik] Nasihat lama ini masih bikin tangan ragu di dapur, Bunda dan Ayah. Padahal **kedokteran anak modern membalikkan paradigma itu**. [jernih] Di **Lesson tiga titik empat**, penutup Modul tiga, kita bedah **tiga uji klinis utama** dan **protokol keamanan ganda** pengenalan alergen dini. Materi ini **edukasi orang tua**, bukan pengganti dokter anak.

### [s02 · 0:29–0:56] Mekanisme *Toleransi Oral* & Pernyataan Resmi AAP (2019) *(59 kata)*
[terstruktur, mengalir] Mengapa menunda tidak mencegah alergi? Di tahun pertama, protein makanan yang masuk bertahap lewat saluran cerna melatih sistem imun mengenalinya sebagai teman aman, disebut **toleransi oral**. [kontras jernih] Sebaliknya, penundaan lama saat kulit eksim membuat partikel lingkungan memicu **sensitisasi** lewat sawar kulit rusak. **American Academy of Pediatrics** menegaskan **tidak ada bukti** menunda alergen melewati empat sampai enam bulan mencegah penyakit atopik.

### [s03 · 0:56–1:46] Uji Klinis LEAP (*NEJM* 2015) & LEAP-On (2016) — Angka Asli Presisi *(109 kata)*
[berwibawa, akurat] Simak angka asli **tiga uji acak New England Journal of Medicine**. Pertama, **uji LEAP oleh Du Toit** pada **enam ratus empat puluh bayi risiko tinggi**, yaitu eksim berat atau alergi telur, yang diacak **usia empat sampai kurang dari sebelas bulan dengan median tujuh koma delapan bulan**. Kelompok konsumsi kacang teratur dibandingkan **pantang sampai enam puluh bulan atau lima tahun**. [penekanan data] Hasilnya: alergi kacang turun **delapan puluh enam koma satu persen** pada tes tusuk kulit negatif, **tujuh puluh persen** pada tes positif ringan, dan **delapan puluh satu persen** gabungan utama. [jeda 0.3s] Uji lanjutan **LEAP On** membuktikan pasca dua belas bulan berhenti, alergi di enam tahun tetap **tujuh puluh empat persen lebih rendah**.

### [s04 · 1:46–2:21] Membaca Uji EAT (*NEJM* 2016, `n = 1.303`) Secara Jujur: ITT vs *Per-Protocol* *(76 kata)*
[objektif, transparan] Bagaimana populasi umum? **Uji EAT oleh Perkin** pada **seribu tiga ratus tiga bayi ASI** menguji enam alergen sejak tiga bulan, dan kita wajib jujur: **hasil utama intention to treat tidak signifikan secara statistik dengan nilai p nol koma tiga dua** karena sulitnya kepatuhan di tiga bulan. [jeda 0.3s] Namun pada **subkelompok patuh minimal dua gram per minggu**, alergi **kacang dan telur matang turun signifikan**. Pelajarannya: jangan terburu-buru di tiga bulan, mulai bertahap **sekitar enam bulan** lalu pertahankan rutin.

### [s05 · 2:21–3:00] Panduan NIAID (2017), AAP (2019) & Konteks Asia APAPARI (2017/2018) *(85 kata)*
[terstruktur, jernih] Panduan **NIAID**, **AAP**, dan konsensus Asia Pasifik **APAPARI dua ribu tujuh belas sampai dua ribu delapan belas** membagi langkah sesuai risiko. Meski alergi kacang di Asia lebih rendah daripada Barat, APAPARI tetap melarang penundaan di enam bulan. Bayi **risiko rendah dan sedang**, tanpa eksim atau eksim ringan sedang, mulai di rumah **sekitar enam bulan** lalu diulang **beberapa kali seminggu**, atau minimal **tiga kali seminggu** menurut NIAID. [penekanan protektif] Khusus bayi **risiko tinggi dengan eksim berat atau alergi telur**, **wajib skrining ke dokter anak dulu** sebelum mencoba kacang.

### [s06 · 3:00–3:30] PROTOKOL ANTI-TERSEDAK WAJIB NIAID (2017) & Pemasakan Matang Sempurna *(64 kata)*
[tegas, sangat jernih, protektif] **Patuhi protokol anti tersedak wajib NIAID ini**: **nol kacang utuh di bawah lima tahun**, dan **nol gumpalan selai kacang kental langsung dari sendok di bawah empat tahun**. [praktis, menenangkan] Sajikan aman dengan mengencerkan **dua sendok teh selai kacang halus** bersama **dua sampai tiga sendok teh air hangat, ASI, atau puree**, atau campurkan **tepung kacang halus ke bubur**. Seluruh telur, ikan, seafood, dan daging wajib **matang sempurna**.

### [s07 · 3:30–3:53] Peta Cepat 6 Kelompok Alergen Utama Sejak ~6 Bulan *(49 kata)*
[rapi, memberdayakan] **Enam kelompok alergen** aman dikenalkan sejak enam bulan sesuai tekstur usia: **telur matang padat**, **ikan dan seafood bebas duri**, **kacang encer atau bubuk**, **gandum lunak**, **olahan susu** seperti yogurt tawar atau keju dalam masakan bukan minuman susu sapi murni di bawah setahun, serta **tahu, tempe, atau pasta wijen encer**.

### [s08 · 3:53–4:07] Coba di Rumah — 4 Langkah Tenang Mengenalkan Alergen Baru *(30 kata)*
[praktis, ringan] Di rumah, jalankan **empat langkah tenang**: cek profil risiko kulit, kenalkan **pagi atau siang** saat sehat terpantau, beri porsi kecil sambil catat di **Food Journal**, lalu ulangi **beberapa kali seminggu**.

### [s09 · 4:07–4:25] Kenali Reaksi Alergi Segera & Anafilaksis → Segera ke IGD! *(39 kata)*
[serius, tegas, protektif] Waspadai reaksi alergi segera atau **anafilaksis** dalam menit hingga dua jam: **biduran luas atau bengkak bibir, mata, dan lidah**; **muntah berulang**; **batuk, mengi, sesak, atau suara serak**; atau **anak mendadak lemas dan pucat**. **Hentikan makanan dan segera ke IGD.**

### [s10 · 4:25–4:40] Selebrasi Tuntas Modul 3 & Jembatan ke Modul 4 *(32 kata)*
[hangat, bangga, menyemangati] **Selamat, Bunda dan Ayah!** **Modul tiga kini tuntas**: empat pilar, tangga tekstur, kepadatan energi, dan alergen dini. Kerjakan kuis di bawah, lalu lanjut ke **Modul empat** tentang **tatalaksana praktis di meja makan**.

---

## 4. Shot Sheet & Koreografi Visual Scene-by-Scene (`s01`–`s10`)

> **Kontrak Permukaan (Alternating Surface Rhythm):**
> `s01` Dark Navy → `s02` Off-white → `s03` Dark Navy → `s04` Color-block Slate → `s05` Off-white → `s06` Alert Crimson (dengan panel Star Yellow kontras tinggi) → `s07` Color-block Deep Teal → `s08` Off-white → `s09` Alert Crimson → `s10` Dark Navy. *(0 permukaan sama berurutan, ≥2 lapis per scene, 0 left-border stripe, 0 maskot/wajah manusia/emoji, 0 fade-slide generik).*

---

### Scene `s01` — Hook: Nasihat Lama "Tunggu Setahun" vs Paradigma Modern & Disclaimer
- **Timing & Act:** `0:00–0:29` (`29s`) · Act 1: Membalik Paradigma Lama
- **Stage & Layer Permukaan:**
  - Lapis 1: **Deep Navy** `#0F1A30`.
  - Lapis 2: Dual glow **Coral** `#FF5757` (`opacity 0.15`) kiri + **Teal** `#12977A` (`opacity 0.18`) kanan + dot-grid halus `#1A2744`.
- **Komposisi Layar (`1920×1080`, safe area `120px/80px`):**
  - Teks hantu latar: `03.4 · ALERGEN` (`Fredoka 700`, `200px`, `#FFFFFF`, `opacity 0.06`).
  - Atas (`y: 105`): pill `MODUL 3 · LESSON 3.4 (PENUTUP MODUL 3)` (`#12977A` teks putih) + slab judul miring `-2.5deg` Star Yellow `#FCBF10` teks `#1A2744`: **`Pengenalan Alergen Dini`**.
  - Tengah (`y: 335–750`): `paradigm-flip-allergens.svg` — 4 ubin pangan geometris (Telur, Ikan, Udang, Kacang) yang awalnya tersegel pita Coral `"Tunggu > 1 Tahun?"`, lalu berputar 3D serempak membuka pita Teal **`"Kenalkan Bertahap ~6 Bulan"`** + 2 chip (`3 Uji Klinis NEJM`, `Protokol Keamanan Ganda`).
  - Bawah (`y: 865`): kartu disclaimer `#1A2744` (border keliling `1.5px` `#5B6B8F`, `rx: 18px`, nol left-border stripe) + chip `Stethoscope`: `"Edukasi orang tua — bukan pengganti evaluasi Dokter Spesialis Anak (Sp.A)"`.
- **Visual Hero:** `paradigm-flip-allergens.svg` dengan animasi flip 3D yang membalik mitos lama.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Jangan kasih telur, ikan laut, atau kacang dulu, tunggu lewat setahun"* → 4 ubin pangan tersegel pita Coral muncul.
  - Saat VO: *"kedokteran anak modern membalikkan paradigma itu"* → 4 ubin berputar 180° menampakkan pita Teal `~6 Bulan`.
  - Saat VO: *"tiga uji klinis utama dan protokol keamanan ganda... bukan pengganti dokter anak"* → 2 chip + strip disclaimer bawah menyala tenang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(pembuka & disclaimer Lesson 3.4)*
- **Gerak Kamera & Transisi Morfik:** Drift halus `scale 1.00→1.03`. **Transisi keluar (`28.2s–29.0s`):** salah satu partikel protein dari ubin pangan meluncur ke kanan membentuk jalur saluran cerna geometris di atas kanvas terang Off-white `s02`.
- **Cue Musik & SFX:** Felt piano + gitar `90 BPM`; `sfx_card_flip` saat paradigma berbalik; `sfx_soft_whoosh` ke `s02`.

---

### Scene `s02` — Mekanisme *Toleransi Oral* & Pernyataan Resmi AAP (2019)
- **Timing & Act:** `0:29–0:56` (`27s`) · Act 1: Mengapa Penundaan Tidak Mencegah Alergi?
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split latar halus atas **Teal Tint** `#D5F1E8` (`opacity 0.45`) vs bawah **Coral Tint** `#FFE4E0` (`opacity 0.45`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `TOLERANSI` (`Fredoka 700`, `210px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`MEKANISME TOLERANSI ORAL VS SENSITISASI KULIT`**.
  - `oral-tolerance-dual-path.svg` — 2 jalur horizontal geometris (`#FFFFFF`, `rx: 20px`, border keliling `2px`, nol left-border stripe):
    - **Jalur Atas (Border `#12977A`):** Partikel protein pangan → `Saluran Cerna (Paparan Oral Bertahap)` → perisai imun hijau **`Toleransi Oral ("Teman Aman")`**.
    - **Jalur Bawah (Border `#FF5757`):** Penundaan lama + `Sawar Kulit Eksim Rusak` → partikel debu lingkungan → lonceng alarm Coral **`Sensitisasi Alergi`**.
  - **Kartu Kutipan AAP (2019) di Bawah (`y: 770`, fill `#1A2744`, `rx: 18px`, border keliling `#12977A`):** *"Tidak ada bukti menunda makanan alergenik (kacang, telur, ikan) melewati 4–6 bulan mencegah penyakit atopik"* — **AAP Clinical Report (Greer et al., 2019)**.
- **Visual Hero:** `oral-tolerance-dual-path.svg` dengan partikel geometris bergerak mulus di dua jalur kontras.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"protein makanan yang masuk bertahap lewat saluran cerna... teman aman, disebut toleransi oral"* → Jalur atas Teal menyala penuh.
  - Saat VO: *"penundaan lama saat kulit eksim membuat partikel lingkungan memicu sensitisasi lewat sawar kulit rusak"* → Jalur bawah Coral menyala.
  - Saat VO: *"American Academy of Pediatrics menegaskan tidak ada bukti menunda alergen melewati empat sampai enam bulan"* → Kartu kutipan AAP di bawah memantul masuk.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Trogen et al., Nutrients 2022 (mekanisme toleransi oral); Greer et al., AAP Pediatrics 2019` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang dari atas ke bawah. **Transisi keluar (`55.2s–56.0s`):** kartu Navy AAP di bawah meluas memenuhi layar menjadi panggung data gelap Navy `s03`.
- **Cue Musik & SFX:** `sfx_wood_tick` pada kedua jalur; `sfx_soft_whoosh` ke `s03`.

---

### Scene `s03` — Uji Klinis LEAP (*NEJM* 2015) & LEAP-On (2016): Angka Asli Presisi
- **Timing & Act:** `0:56–1:46` (`50s`) · Act 2: Bukti Emas *NEJM* Bayi Risiko Tinggi
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Analytical dot-grid `#5B6B8F` (`opacity 0.2`) + radial glow **Teal** `#12977A` (`opacity 0.16`) di kanan.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `−81% ITT` (`Fredoka 700 tabular-nums`, `240px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`UJI ACAK LEAP (NEJM 2015 · n = 640) & LEAP-ON (2016 · n = 550)`**.
  - **Strip Metodologi Presisi (`y: 195`, fill `#0F1A30`, border keliling `1.5px` `#12977A`, `rx: 14px`):** `Bayi Risiko Tinggi (Eksim Berat / Alergi Telur) · Usia Acak: ≥ 4 s.d. < 11 Bln (Median 7,8 Bln) · Konsumsi Teratur vs Pantang s.d. 60 Bln (5 Thn)` *(9,1% bayi SPT > 4 mm dieksklusi demi keamanan)*.
  - `leap-leapon-grouped-bars.svg` (`1600×570px`) — 4 pasangan batang (`Pantang` Crimson `#D93B3B` vs `Konsumsi Dini` Teal `#12977A`, angka `tabular-nums`):
    1. **`LEAP SPT Negatif (n = 530)`:** `13,7%` vs `1,9%` → pill Teal **`Turun 86,1%`** (`P < 0,001`).
    2. **`LEAP SPT Positif 1–4 mm (n = 98)`:** `35,3%` vs `10,6%` → pill Teal **`Turun 70,0%`** (`P = 0,004`).
    3. **`LEAP Gabungan ITT (n = 640)`:** `17,2%` vs `3,2%` → pill Teal **`Turun 81% ITT`**.
    4. **`LEAP-On (Usia 6 Thn · Pasca 12 Bln Pantang)`:** `18,6%` vs `4,8%` → pill Star Yellow **`74% Lebih Rendah`** (`P < 0,001`).
- **Visual Hero:** `leap-leapon-grouped-bars.svg` dengan animasi batang Teal yang tetap jauh lebih rendah di keempat kolom, diikuti pop-in pill penurunan persentase.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"enam ratus empat puluh bayi risiko tinggi... usia empat sampai kurang dari sebelas bulan dengan median tujuh koma delapan bulan... pantang sampai enam puluh bulan atau lima tahun"* → Strip metodologi presisi menyala tegas.
  - Saat VO: *"delapan puluh enam koma satu persen... tujuh puluh persen... delapan puluh satu persen"* → Pasangan batang 1, 2, dan 3 + pill persentase memantul berurutan.
  - Saat VO: *"LEAP On membuktikan pasca dua belas bulan berhenti, alergi di enam tahun tetap tujuh puluh empat persen lebih rendah"* → Pasangan batang 4 + pill kuning `74% Lebih Rendah` menyala.
- **Sitasi Mikro (`source_on_screen`):** `Sumber Primer: Du Toit et al., N Engl J Med 2015 (LEAP, PMID 25705822) & 2016 (LEAP-On, PMID 26942922)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan menyusuri 4 pasangan batang. **Transisi keluar (`1:45.2–1:46.0`):** batang ke-4 membelah horizontal menjadi dua kartu perbandingan transparan di atas Color-block Slate `s04`.
- **Cue Musik & SFX:** Marimba & arpeggio masuk; 4× `sfx_bar_drop`; `sfx_soft_whoosh` ke `s04`.

---

### Scene `s04` — Membaca Uji EAT (*NEJM* 2016, `n = 1.303`) Secara Jujur: ITT vs *Per-Protocol*
- **Timing & Act:** `1:46–2:21` (`35s`) · Act 2: Kejujuran Ilmiah Populasi Umum
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Slate** `#45557A`.
  - Lapis 2: Pola garis analitis halus `#5B6B8F` (`opacity 0.25`) + dua panel putih kontras tinggi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `EAT · 1.303` (`Fredoka 700 tabular-nums`, `220px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`UJI EAT (PERKIN ET AL., NEJM 2016 · n = 1.303 POPULASI UMUM)`**.
  - `eat-itt-vs-pp-panel.svg` — 2 panel sejajar (`770×520px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Panel Kiri (Border `#5B6B8F`) — `Analisis Primer ITT (Intention-to-Treat)`:**
      - Stempel jujur Slate `#E8EBF2` teks `#1A2744`: **`TIDAK Signifikan Secara Statistik (P = 0,32)`**.
      - Angka: `5,6%` (dini 3 bln) vs `7,1%` (standar ~6 bln) — *karena kepatuhan memberi 6 alergen sejak usia 3 bulan sangat sulit dicapai*.
    - **Panel Kanan (Border `#12977A`) — `Analisis Per-Protocol (Patuh ≥ 2 g/minggu)`:**
      - Stempel Teal `#D5F1E8` teks `#0E7C64`: **`Signifikan Lebih Rendah`**.
      - 3 angka bersih: `Alergi apa pun: 2,4% vs 7,3% (P = 0,01)` · **`Kacang: 0% vs 2,5% (P = 0,003)`** · **`Telur matang: 1,4% vs 5,5% (P = 0,009)`**.
  - **Banner Pelajaran Praktis di Bawah (`y: 805`, fill `#12977A`, `rx: 16px`):** **`Pelajaran bagi Orang Tua Indonesia:`** *Jangan terburu-buru di 3 bulan — mulai bertahap sekitar **6 bulan** (WHO/IDAI) lalu jaga konsisten!*
- **Visual Hero:** `eat-itt-vs-pp-panel.svg` — transparansi berdampingan antara hasil ITT non-signifikan dan *per-protocol* signifikan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"seribu tiga ratus tiga bayi ASI... hasil utama intention to treat tidak signifikan secara statistik dengan nilai p nol koma tiga dua"* → Panel kiri + stempel `TIDAK Signifikan (P = 0,32)` memantul tegas.
  - Saat VO: *"subkelompok patuh minimal dua gram per minggu, alergi kacang dan telur matang turun signifikan"* → Panel kanan menyala.
  - Saat VO: *"jangan terburu-buru di tiga bulan, mulai bertahap sekitar enam bulan lalu pertahankan rutin"* → Banner Teal bawah menyala penuh.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Perkin et al., N Engl J Med 2016 (EAT Trial, PMID 26943128; n = 1.303)` (`Poppins 24px`, `#E8EBF2`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut kiri ke kanan. **Transisi keluar (`2:20.2–2:21.0`):** banner hijau bawah meluas membuka kanvas terang Off-white `s05` dengan dua jalur stratifikasi risiko.
- **Cue Musik & SFX:** `sfx_stamp_clear` pada stempel jujur ITT; `sfx_wood_tick` pada panel kanan; `sfx_soft_whoosh` ke `s05`.

---

### Scene `s05` — Panduan NIAID (2017), AAP (2019) & Konteks Asia APAPARI (2017/2018)
- **Timing & Act:** `2:21–3:00` (`39s`) · Act 3: Strategi Personal Sesuai Profil Risiko
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Split lembut — kiri tint **Teal** `#D5F1E8` (`opacity 0.45`) vs kanan tint **Yellow-Crimson** `#FFF2C7` (`opacity 0.55`).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `RISIKO` (`Fredoka 700`, `240px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Navy `#1A2744` teks `#FCBF10`: **`PANDUAN NIAID (2017) · AAP (2019) · APAPARI (2017/2018)`**.
  - Sub-banner konteks Asia (`#E8EBF2`, `rx: 14px`): **`Konteks Asia (APAPARI 2017/2018):`** *Alergi kacang di Asia lebih rendah dibanding Barat, namun penundaan di usia 6 bulan tetap TIDAK dianjurkan*.
  - `risk-stratification-asia.svg` — 2 kartu vertikal sejajar (`770×560px`, fill `#FFFFFF`, `rx: 24px`, border keliling `2px`, nol left-border stripe):
    - **Kartu Kiri (Border `#12977A`) — `RISIKO RENDAH & SEDANG`:**
      - *Tanpa eksim, atau eksim ringan–sedang*.
      - Mulai kenalkan di rumah **sekitar usia 6 bulan** bersama MPASI.
      - Kunci toleransi: ulangi rutin **beberapa kali seminggu** (`≥ 3×/minggu` NIAID / CPS).
    - **Kartu Kanan (Border `#D93B3B`) — `RISIKO TINGGI (SKRINING Sp.A DULU!)`:**
      - **`Eksim Berat`** *(luas/persisten, butuh steroid resep)* dan/atau **`Riwayat Alergi Telur`**.
      - Banner Crimson `#B82B2B` teks putih: **`WAJIB KONSULTASI Sp.A / ALERGI LEBIH DULU`** *(kontrol eksim agresif + evaluasi tes alergi / provokasi terawasi sebelum kacang pertama)*.
- **Visual Hero:** `risk-stratification-asia.svg` — pembedaan visual super jelas antara jalur rumahan aman (Teal) vs jalur skrining dokter dulu (Crimson).
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"NIAID, AAP, dan konsensus Asia Pasifik APAPARI dua ribu tujuh belas sampai dua ribu delapan belas... alergi kacang di Asia lebih rendah"* → Header & sub-banner konteks Asia menyala.
  - Saat VO: *"risiko rendah dan sedang... mulai di rumah sekitar enam bulan lalu diulang beberapa kali seminggu, atau minimal tiga kali seminggu"* → Kartu kiri Teal pop-in.
  - Saat VO: *"risiko tinggi dengan eksim berat atau alergi telur, wajib skrining ke dokter anak dulu sebelum mencoba kacang"* → Kartu kanan + banner Crimson memantul tegas.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Togias et al., NIAID (2017); Greer et al., AAP (2019); Tham et al., APAPARI (2018; Epub Nov 2017); CPS (2021)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`2:59.2–3:00.0`):** banner Crimson di kartu kanan membesar memenuhi seluruh layar membuka panggung **Protokol Anti-Tersedak NIAID** `s06`!
- **Cue Musik & SFX:** `sfx_wood_tick`; `sfx_caution_pulse` lembut masuk `s06`; perkusi berhenti fokus.

---

### Scene `s06` — PROTOKOL ANTI-TERSEDAK WAJIB NIAID (2017) & Pemasakan Matang Sempurna
- **Timing & Act:** `3:00–3:30` (`30s`) · Act 3: Keselamatan Anti-Tersedak (Sorotan Utama!)
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B` (panggung keselamatan paling mencolok!).
  - Lapis 2: Pola garis diagonal peringatan lembut `#D93B3B` (`opacity 0.35`) + dua panel besar kontras **Star Yellow** `#FFF2C7` / `#FCBF10` dan satu panel solusi **Teal** `#D5F1E8`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `ANTI-TERSEDAK` (`Fredoka 700`, `180px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744` + chip `AlertTriangle`: **`PROTOKOL ANTI-TERSEDAK WAJIB (NIAID 2017 APPENDIX F)`**.
  - `niaid-choking-safety-board.svg`:
    - **Baris Atas (`y: 235–555`, 2 kartu larangan Star Yellow `#FFF2C7`, border keliling `3px` `#FCBF10`, `rx: 22px`, nol left-border stripe):**
      1. **Larangan 1 (Ikon `Ban` Crimson + kacang utuh dicoret tebal):** **`0 KACANG UTUH (< 5 TAHUN)`** — *"Whole nuts should not be given to children under 5 years of age" (NIAID 2017)*.
      2. **Larangan 2 (Ikon `Ban` Crimson + gumpalan selai di sendok dicoret tebal):** **`0 GUMPALAN SELAI KACANG KENTAL DARI SENDOK (< 4 TAHUN)`** — *"Berisiko menempel di langit-langit & menyumbat napas"*.
    - **Baris Bawah (`y: 590–900`, 2 kartu penyajian aman `#FFFFFF`, border keliling `2.5px` `#12977A`, `rx: 22px`):**
      1. **Cara Aman Kacang (Ikon `illo-bowl.svg` Teal):** **`2 sdt selai kacang halus (smooth)`** diencerkan **`2–3 sdt air hangat / ASI / puree`**, ATAU **`tepung/bubuk kacang halus`** dicampur merata ke bubur.
      2. **Pemasakan Sempurna (Ikon `Flame` Teal):** **`Telur, Ikan, Seafood & Daging WAJIB MATANG SEMPURNA`** *(nol telur mentah/½ matang — IDAI 2018)*.
- **Visual Hero:** `niaid-choking-safety-board.svg` — kontras visual tak terlupakan antara dua stempel larangan `< 5 Thn` / `< 4 Thn` beraksen Crimson-Yellow dengan resep pengenceran aman beraksen Teal.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"nol kacang utuh di bawah lima tahun"* → Kartu Larangan 1 + lingkaran silang menghantam tegas.
  - Saat VO: *"nol gumpalan selai kacang kental langsung dari sendok di bawah empat tahun"* → Kartu Larangan 2 menghantam tegas.
  - Saat VO: *"dua sendok teh selai kacang halus bersama dua sampai tiga sendok teh air hangat, ASI, atau puree, atau campurkan tepung kacang halus ke bubur"* → Kartu Aman 1 menyala terang.
  - Saat VO: *"telur, ikan, seafood, dan daging wajib matang sempurna"* → Kartu Aman 2 menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: Togias et al., NIAID Addendum Guidelines 2017 (Appendix F, PMC5226648); Booklet UKK NPM IDAI (2018)` (`Poppins 24px`, `#FFF2C7`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Fokus tenang ke bawah. **Transisi keluar (`3:29.2–3:30.0`):** kedua kartu aman berborder Teal di bawah meluas menyapu layar menjadi Color-block Deep Teal `s07`!
- **Cue Musik & SFX:** *Attentive low pad*; 2× `sfx_stamp_clear` pada larangan `<5` & `<4 thn`; `sfx_chime_safe` pada kartu penyajian aman; `sfx_soft_whoosh` ke `s07`.

---

### Scene `s07` — Peta Cepat 6 Kelompok Alergen Utama Sejak ~6 Bulan
- **Timing & Act:** `3:30–3:53` (`23s`) · Act 3: Referensi Praktis 6 Kelompok Alergen
- **Stage & Layer Permukaan:**
  - Lapis 1: Color-block **Deep Teal** `#0E7C64`.
  - Lapis 2: Pola grid halus `#12977A` (`opacity 0.35`) + 6 kartu putih rapi.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `6 ALERGEN` (`Fredoka 700`, `210px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` Star Yellow `#FCBF10` teks `#1A2744`: **`6 KELOMPOK ALERGEN AMAN SEJAK ~6 BULAN (SESUAI TEKSTUR)`**.
  - `six-allergens-safe-grid.svg` — Grid `2 × 3` (`510×275px`, fill `#FFFFFF`, `rx: 20px`, border keliling `1.8px` `#D5F1E8`, nol left-border stripe):
    1. **`1 · Telur`** — Matang padat (rebus/orak-arik lumat), nol mentah/½ matang.
    2. **`2 · Ikan & Seafood`** — Matang sempurna & bebas duri/cangkang.
    3. **`3 · Kacang`** — Selai *smooth* encer / bubuk halus (`<5 thn` nol utuh).
    4. **`4 · Gandum`** — Bubur gandum, pasta empuk, atau roti lembut lumat.
    5. **`5 · Olahan Susu`** — Yogurt tawar / keju pasteurisasi **dalam masakan** *(bukan minum susu sapi murni `< 12 bln`)*.
    6. **`6 · Kedelai & Wijen`** — Tahu/tempe matang lumat, pasta wijen (*tahini*) encer.
- **Visual Hero:** `six-allergens-safe-grid.svg` dengan 6 ikon flat-vector bersih yang menyala berurutan.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"telur matang padat... ikan dan seafood bebas duri... kacang encer atau bubuk... gandum lunak... olahan susu... bukan minuman susu sapi murni di bawah setahun... tahu, tempe, atau pasta wijen encer"* → Kartu `1` s.d. `6` memantul menyala sinkron satu per satu.
- **Sitasi Mikro (`source_on_screen`):** `Sumber: NIAID (2017); IDAI (2018); AAP (2019); APAPARI (2017/2018)` (`Poppins 24px`, `#D5F1E8`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Pan lembut baris atas ke baris bawah. **Transisi keluar (`3:52.2–3:53.0`):** keenam kartu meluncur rapat ke kiri berubah menjadi 4 kartu langkah harian di atas kanvas terang Off-white `s08`.
- **Cue Musik & SFX:** Musik kembali segar; 6× `sfx_chime_safe` sangat halus; `sfx_soft_whoosh` ke `s08`.

---

### Scene `s08` — Coba di Rumah: 4 Langkah Tenang Mengenalkan Alergen Baru
- **Timing & Act:** `3:53–4:07` (`14s`) · Act 3: Aksi Praktis Rumahan
- **Stage & Layer Permukaan:**
  - Lapis 1: **Off-white** `#F6F7F4`.
  - Lapis 2: Halo lembut **Teal Tint** `#D5F1E8` (`opacity 0.5`) + dot-grid halus `#E8EBF2`.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `4 LANGKAH` (`Fredoka 700`, `220px`, `#1A2744`, `opacity 0.06`).
  - Header pill miring `-2deg` Teal `#12977A` teks putih: **`COBA DI RUMAH · 4 LANGKAH TENANG ALERGEN BARU`**.
  - `four-calm-steps-home.svg` — 4 kartu sejajar (`370×500px`, fill `#FFFFFF`, `rx: 22px`, border keliling `2px` `#12977A`, nol left-border stripe):
    1. **`01 · Cek Risiko Kulit`** (`ShieldCheck`) — Eksim berat / alergi telur? Konsul Sp.A dulu.
    2. **`02 · Pagi / Siang Hari`** (`Sun`) — Saat si kecil sehat & aktif terpantau.
    3. **`03 · Porsi Kecil + Catat`** (`illo-journal.svg` / `BookOpen`) — Tulis di *Food Journal*.
    4. **`04 · Ulangi Rutin`** (`Repeat`) — Beberapa kali seminggu setelah aman agar toleransi terjaga.
- **Visual Hero:** 4 kartu langkah tenang dengan ikon `illo-journal.svg` berkilau di langkah ke-3.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"cek profil risiko kulit... pagi atau siang saat sehat terpantau... porsi kecil sambil catat di Food Journal... ulangi beberapa kali seminggu"* → Kartu `01` s.d. `04` menyala berurutan.
- **Sitasi Mikro (`source_on_screen`):** `Tersedia sebagai Ceklis Interaktif di halaman Lesson 3.4 (NIAID 2017; CPS 2021)` (`Poppins 24px`, `#45557A`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Drift tenang ke kanan. **Transisi keluar (`4:06.2–4:07.0`):** kartu langkah 2 (`Terpantau`) membesar menjadi jam `Menit–2 Jam` yang menyapu layar ke panggung darurat Alert Crimson `s09`.
- **Cue Musik & SFX:** 4× `sfx_wood_tick`; perkusi berhenti total masuk `s09`.

---

### Scene `s09` — Kenali Reaksi Alergi Segera & Anafilaksis → Segera ke IGD!
- **Timing & Act:** `4:07–4:25` (`18s`) · Act 4: Kesiapsiagaan Darurat Anafilaksis
- **Stage & Layer Permukaan:**
  - Lapis 1: **Alert Crimson Deep** `#B82B2B`.
  - Lapis 2: Grid geometris halus `#D93B3B` (`opacity 0.35`) + 4 kartu putih + banner darurat Star Yellow.
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `IGD` (`Fredoka 700`, `320px`, `#FFFFFF`, `opacity 0.06`).
  - Header pill miring `-2deg` `#FFFFFF` teks `#B82B2B` + chip `AlertTriangle`: **`TANDA REAKSI SEGERA / ANAFILAKSIS (MENIT – 2 JAM)`**.
  - `anaphylaxis-igd-grid.svg` — Grid `2 × 2` kartu alarm bersih (`780×220px`, fill `#FFFFFF`, `rx: 20px`, border keliling `2px` `#FDECEC`, nol left-border stripe):
    1. **Kulit & Wajah:** **`Biduran Luas / Bengkak Bibir, Mata, atau Lidah`**.
    2. **Pencernaan:** **`Muntah Menyemprot Berulang`**.
    3. **Pernapasan:** **`Batuk Terus, Mengi, Sesak, atau Suara Serak`**.
    4. **Sirkulasi / Kesadaran:** **`Mendadak Lemas, Pucat, atau Penurunan Kesadaran`**.
  - **Banner Tindakan Darurat di Bawah (`y: 805`, fill `#FCBF10`, border keliling `2.5px` `#FFFFFF`, `rx: 18px`):** **`HENTIKAN MAKANAN & SEGERA BAWA KE IGD TERDEKAT!`** *(teks Navy `#1A2744` tebal)*.
- **Visual Hero:** 4 kartu tanda anafilaksis berikon Lucide 2px + banner tindakan darurat kontras tinggi.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"biduran luas atau bengkak bibir, mata, dan lidah; muntah berulang; batuk, mengi, sesak, atau suara serak; atau anak mendadak lemas dan pucat"* → 4 kartu tanda darurat pop-in berurutan.
  - Saat VO: *"Hentikan makanan dan segera ke IGD"* → Banner Star Yellow bawah membesar tegas.
- **Sitasi Mikro (`source_on_screen`):** `Kesiapsiagaan reaksi alergi segera / anafilaksis — hentikan paparan & segera menuju IGD` (`Poppins 24px`, `#FDECEC`, `y: 1018`).
- **Gerak Kamera & Transisi Morfik:** Kamera stabil (`scale 1.00→1.015`). **Transisi keluar (`4:24.2–4:25.0`):** keempat kartu menyatu di tengah dan melakukan **3D flip** (`rotateY 0→180deg`) berubah menjadi lencana emas `"MODUL 3 TUNTAS ✓"` di atas panggung Dark Navy `s10`.
- **Cue Musik & SFX:** *Calm low strings pad*; `sfx_caution_pulse`; *full warm C-Major chord swell* menyambut `s10`!

---

### Scene `s10` — Selebrasi Tuntas Modul 3 & Jembatan ke Modul 4
- **Timing & Act:** `4:25–4:40` (`15s`) · Act 4: Penutup Modul 3 & Gerbang Modul 4
- **Stage & Layer Permukaan:**
  - Lapis 1: **Navy** `#1A2744`.
  - Lapis 2: Tri-tone celebratory glow lembut (**Teal** `#12977A` 20%, **Star Yellow** `#FCBF10` 18%, **Coral** `#FF5757` 12%).
- **Komposisi Layar (`1920×1080`):**
  - Teks hantu latar: `MODUL 4` (`Fredoka 700`, `250px`, `#FFFFFF`, `opacity 0.06`).
  - Pojok kanan-atas: `logo-mark.svg` KidoMido (`56×56px`).
  - Tengah-atas (`y: 185`): `module3-complete-gate.svg` — Lencana Star Yellow + `illo-star.svg` **`MODUL 3 TUNTAS ✓`** (`Fondasi MPASI & Pencegahan Sejak Dini`) + 4 chip tuntas (`3.1 Empat Pilar`, `3.2 Tangga Tekstur`, `3.3 Kepadatan Energi`, `3.4 Alergen Dini`).
  - Tengah-bawah (`y: 530`): Dua kartu langkah berikutnya sejajar (`rx: 22px`):
    - Kiri (`#0E7C64`): **`Selesaikan Kuis Lesson 3.4`** (`kunci pemahaman penutup Modul 3`).
    - Kanan (`#0F1A30`, border keliling `2px` `#FCBF10`): **`Mulai Modul 4 →`** — *Tatalaksana Praktis di Meja Makan (Feeding Rules, sDOR, Food Journal, Food Chaining)*.
- **Visual Hero:** `illo-star.svg` berputar halus saat 4 chip Modul 3 tercentang rapi dan gerbang Modul 4 menyala hangat.
- **Teks On-Screen & Kinetic Word-Sync:**
  - Saat VO: *"Selamat, Bunda dan Ayah! Modul tiga kini tuntas: empat pilar, tangga tekstur, kepadatan energi, dan alergen dini"* → Lencana `MODUL 3 TUNTAS ✓` & 4 chip memantul menyala.
  - Saat VO: *"Kerjakan kuis di bawah, lalu lanjut ke Modul empat tentang tatalaksana praktis di meja makan"* → Kartu kiri lalu kartu kanan `Modul 4` menyala terang.
- **Sitasi Mikro (`source_on_screen`):** `—` *(selebrasi penutup Modul 3 & jembatan ke Modul 4)*
- **Gerak Kamera & Transisi Morfik:** Hold bersih dengan *ambient glow breathing* hingga `4:40`.
- **Cue Musik & SFX:** `sfx_module_complete`; *warm C-Major chord resolve* berakhir bersih di `4:40`.

---

## 5. Guardrail Akurasi Medis & Tabel Verifikasi Angka

### Tabel Verifikasi Angka & Klaim

| Angka / Klaim di Video | Cocok dengan MDX? | Sumber Primer & Kekuatan Bukti | Catatan Kalibrasi |
| :--- | :--- | :--- | :--- |
| **LEAP (Du Toit et al., *NEJM* 2015, `n = 640` bayi risiko tinggi — eksim berat/alergi telur):** usia acak **`≥ 4 s.d. < 11 bulan` (median `7,8 bln`)** vs pantang sampai **`60 bln` (5 tahun)** → turun **`86,1%`** (SPT negatif: `13,7% vs 1,9%`, `P < 0,001`), **`70,0%`** (SPT positif 1–4 mm: `35,3% vs 10,6%`, `P = 0,004`), **`81%`** (gabungan ITT: `17,2% vs 3,2%`) | Ya | `dutoit-2015-leap` (`PMID 25705822`, `rct`) | **WAJIB:** Koreksi kesalahan ringkasan Trogen (2022) — BUKAN `4–6 bln` vs `> 12 bln`! Sebut `9,1%` bayi SPT `> 4 mm` dieksklusi demi keamanan |
| **LEAP-On (Du Toit et al., *NEJM* 2016, `n = 550` ITT):** pasca **12 bulan pantang** (usia 60→72 bln / 6 thn), alergi kacang tetap **`74%` lebih rendah** (`4,8% vs 18,6%`, `P < 0,001`) | Ya | `dutoit-2016-leap-on` (`PMID 26942922`, `rct`) | Eksak 100% sesuai data primer *NEJM* |
| **EAT (Perkin et al., *NEJM* 2016, `n = 1.303` bayi ASI populasi umum):** **ITT primer TIDAK signifikan (`5,6% vs 7,1%`, `P = 0,32`)**; signifikan pada ***per-protocol*** (`≥ 2 g/minggu`): alergi apa pun `2,4% vs 7,3%` (`P = 0,01`), kacang `0% vs 2,5%` (`P = 0,003`), telur matang `1,4% vs 5,5%` (`P = 0,009`) | Ya | `perkin-2016-eat` (`PMID 26943128`, `rct`) | **WAJIB JUJUR:** Tegaskan hasil ITT tidak signifikan karena kepatuhan 6 alergen di 3 bln sulit → perkuat pesan mulai bertahap `~6 bln` |
| **AAP (2019), NIAID (2017), APAPARI (2017/2018):** tidak ada bukti menunda mencegah atopi; risiko rendah–sedang mulai di rumah `~6 bln` & ulangi **beberapa kali seminggu** (`≥ 3×/minggu` NIAID/CPS); **risiko tinggi (eksim berat / alergi telur) wajib skrining Sp.A dulu** | Ya | `greer-2019-aap-atopic`, `togias-2017-niaid-peanut`, `tham-2018-apapari` (`pedoman`) | Tulis tahun APAPARI secara presisi (`2017/2018`: *Epub* Nov 2017, cetak Feb 2018) + konteks Asia |
| **Protokol Anti-Tersedak NIAID (2017 Appendix F) & IDAI (2018):** **`0` kacang utuh `< 5 tahun`**, **`0` gumpalan selai kacang kental langsung dari sendok `< 4 tahun`**; encerkan `2 sdt` selai *smooth* + `2–3 sdt` air hangat/ASI/puree atau bubuk kacang halus; **telur, ikan, *seafood*, daging matang sempurna** | Ya | `togias-2017-niaid-peanut` Appendix F (`pedoman`), `idai-2018-mpasi-booklet` (`pedoman`) | **WAJIB** tampil sangat mencolok di layar Crimson/Yellow (`s06`) |

### Daftar DO NOT SAY / DO NOT SHOW (Kepatuhan Wajib 100%)
1. **DILARANG** menyebut LEAP merandomisasi bayi usia `4–6 bulan` dibanding penundaan `> 12 bulan` — data primer *NEJM* 2015 adalah **`≥ 4 sampai < 11 bulan` (median `7,8 bulan`)** dibanding pantang sampai **`60 bulan` (5 tahun)**.
2. **DILARANG** menyembunyikan hasil ITT primer studi EAT yang **tidak signifikan (`P = 0,32`)** atau menganjurkan mulai MPASI/alergen pada usia 3 bulan di Indonesia.
3. **DILARANG** menyarankan orang tua bayi **eksim berat** atau **alergi telur** langsung mencoba kacang sendiri di rumah tanpa skrining/konsultasi Sp.A lebih dulu.
4. **DILARANG** menampilkan kacang utuh, selai kacang kental di atas sendok, atau telur setengah matang sebagai bentuk penyajian aman bagi bayi/batita.
5. **DILARANG** menganjurkan susu sapi murni sebagai minuman utama bayi `< 12 bulan` (produk olahan susu seperti yogurt *plain*/keju hanya dalam campuran MPASI).
6. **DILARANG** menyebut merek komersial (merek selai kacang, bubuk kacang, yogurt, keju, atau antihistamin/obat alergi).
7. **DILARANG** menampilkan maskot, wajah/karakter manusia (termasuk wajah bayi biduran/sesak), emoji, atau garis tepi kiri (*left-border stripe*).

---

## 6. Brief Thumbnail / Poster (`1920×1080`) & Peta Saran `<Timestamp>` MDX

### Brief Thumbnail / Poster (`/videos/l-3-4.jpg` · `1920×1080`)
- **Latar & Kontras:** Deep Navy `#0F1A30` dengan radial glow Teal `#12977A` di kanan-atas dan Alert Crimson `#D93B3B` lembut di kanan-bawah (menandai elemen keamanan ganda), plus angka hantu `−81%` (`opacity 0.08`).
- **Zona Kiri (`x: 110–990`):**
  - Pill atas: `MODUL 3 · LESSON 3.4` (Teal `#12977A` teks putih).
  - Judul utama (`Fredoka 700`, `94px`, 3 baris):
    - Baris 1: **`PENGENALAN`** (`#FCBF10`)
    - Baris 2: **`ALERGEN DINI`** (`#FFFFFF`)
    - Baris 3: **`YANG AMAN`** (`#D5F1E8`)
  - Sub-pill bawah miring `-2deg` (`#FFF2C7` fill, `#1A2744` teks): `LEAP −81% · Jujur Soal EAT · Protokol Anti-Tersedak`.
- **Zona Kanan (`x: 1020–1810`):** Visual hero gabungan batang LEAP (`17,2% → 3,2%`) berpasangan dengan lencana keselamatan kuning-crimson **`0 Kacang Utuh < 5 Thn`**.
- **Branding:** `logo-mark.svg` KidoMido di pojok kanan-atas (`64×64px`). **Nol wajah manusia, nol maskot, nol emoji.**

### Peta Saran `<Timestamp>` untuk `content/modul-03/03-04-pengenalan-alergen-dini.mdx`

| Bagian / Heading MDX | Saran Tag `<Timestamp />` | Konteks Sinkronisasi |
| :--- | :--- | :--- |
| `## Mengapa Penundaan Tidak Mencegah Alergi? Mengenal Toleransi Oral` | `<Timestamp t="0:29" label="Mekanisme Toleransi Oral vs Sensitisasi Kulit & AAP 2019" />` | Sebelum penjelasan toleransi oral & kutipan AAP (2019) |
| `## Tiga Uji Klinis Kunci: LEAP (2015), LEAP-On (2016), dan EAT (2016)` | `<Timestamp t="0:56" label="Data Primer LEAP (−81% ITT) & LEAP-On (−74%) di NEJM" />` | Sebelum diagram grafik batang LEAP & LEAP-On |
| `### 3. Uji Klinis EAT (Perkin dkk., NEJM 2016, n = 1.303 Populasi Umum)...` | `<Timestamp t="1:46" label="Membaca EAT Secara Jujur: ITT Tidak Signifikan vs Per-Protocol" />` | Kejujuran bukti populasi umum & alasan mulai ~6 bulan |
| `## Panduan Global & Konteks Asia: Risiko Rendah–Sedang vs Risiko Tinggi` | `<Timestamp t="2:21" label="Stratifikasi Risiko NIAID, AAP & Konteks Asia APAPARI" />` | Sebelum `<Tabs>` risiko rendah–sedang vs risiko tinggi |
| `## Protokol Keamanan Ganda: Alergi Risiko Tinggi & Anti-Tersedak (WAJIB BACA!)` | `<Timestamp t="3:00" label="Protokol Anti-Tersedak NIAID (< 5 Thn / < 4 Thn) & Anafilaksis" />` | Sebelum `<Callout type="doctor">` protokol keamanan ganda |
| `## Panduan Penyajian Aman 6 Kelompok Alergen Utama sejak ~6 Bulan` | `<Timestamp t="3:30" label="Peta 6 Kelompok Alergen Aman & 4 Langkah Tenang di Rumah" />` | Sebelum diagram 6 kelompok alergen & ceklis interaktif |
