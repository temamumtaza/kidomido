# Kidomido — Design System & Platform Kelas Parenting (Kursus Anti-GTM)

Repositori terpadu **Kidomido Kelas Parenting** berisi Master Design System v1.1 ("Teal Kalem"), platform web kursus multi-kelas (*a la carte*, beli terpisah per kelas), kurikulum & 21 unit belajar ringkas (**11 video inti `43:08` + 10 panduan interaktif**) berbasis 106 sumber ilmiah terverifikasi, 4 worksheet PDF siap cetak, paket brief produksi video & naskah VO bergaya *Hyper-Editing / Fast-Paced Rapid Cuts × Voice Guides, Visual Details*, Prompt Kit HyperFrames.app (10 Hukum · HeyGen TTS `hf-media` Orca `Putri – Soft & Friendly`), proyek video acuan `l-1-1`, serta aset konten media sosial.

---

## Struktur Branch

Seluruh aset disimpan dalam **branch terpisah sesuai domain kerja** dan tergabung utuh pada `main`:

| Branch | Cakupan | Folder Utama |
| :--- | :--- | :--- |
| **`main`** | Gabungan lengkap seluruh branch — siap clone dan dijalankan langsung | Semua folder di bawah |
| **`design-system`** | Master Design System Kidomido (Palette v1.1 "Teal Kalem", brand guidelines HTML standalone, token CSS, UI kits, aset SVG/PWA, Etsy kit) | `design-system/` |
| **`course-platform`** | Aplikasi web Next.js 15 App Router multi-kelas (`/` Katalog, `/dashboard` Kelasku, `/alat` Alat Praktik adaptif, `/kelas/[slug]`, `/sertifikat`), 28 komponen interaktif, generator & 4 worksheet PDF A4, & Handover Prompt Deployment (`docs/DEPLOYMENT-HANDOVER-PROMPT.md`) | `kidomido-course-anti-gtm/{app,lib,public,scripts,*.json,*.ts,*.mjs,ASSET-LICENSES.md,docs/DEPLOYMENT-HANDOVER-PROMPT.md}` |
| **`course-content`** | Peta Kurikulum acuan, 106 sumber ilmiah terverifikasi (`bibliography.json`), bukti riset M1–M5, 21 unit bacaan `.mdx`, Sales Syllabus, Style Guide, Glosarium, laporan audit akhir QA (`qa/learner-journey-audit-v2.md`, `qa/verification-log.md`), & aset konten promosi | `kidomido-course-anti-gtm/{content,research,qa,docs}` & `social-media/` |
| **`video-production`** | Playbook produksi video global + 11 paket video inti (`PRODUCTION-BRIEF.md` + `vo-script.txt`, *Hyper-Editing / Rapid Cuts*, **100% vektor SVG / Three.js — nol generative image**, *Voice Guides × Visual Details*, VO **HeyGen `hf-media` Orca `Putri – Soft & Friendly`** dulu → Storyboard → Komposisi) + Prompt Kit HyperFrames.app (10 Hukum) + proyek acuan visual & aset audio/SVG bersama (`public/videos/l-1-1/`) | `kidomido-course-anti-gtm/videos/`, `kidomido-course-anti-gtm/public/videos/l-1-1/`, & `kidomido-course-anti-gtm/docs/{VIDEO-PRODUCTION-INDEX,HYPERFRAMES-APP-PROMPT-KIT}.md` |

---

## Menjalankan Platform Web Secara Lokal

Prasyarat: Node.js 20+ dan npm.

```bash
cd kidomido-course-anti-gtm
npm install
npm run dev
```

Atau untuk mode produksi + akses jaringan lokal (HP di Wi-Fi yang sama):

```bash
cd kidomido-course-anti-gtm
npm run build
npm run start -- -H 0.0.0.0 -p 3000
```

### Rute Utama Platform
- `/` — **Katalog Kelas Multi-Kelas** (`1` tersedia: Kursus Anti-GTM; `5` terkunci *Segera Hadir* + Waitlist)
- `/dashboard` — **Kelasku** (hanya menampilkan kelas yang sudah dibeli)
- `/alat` — **Alat Praktik Harian Adaptif** (otomatis mengikuti kepemilikan kelas + saklar aktif/nonaktif per alat)
- `/kelas/anti-gtm` — **Halaman Utama Kursus Anti-GTM** (`Daftar Modul & Progres per Unit`, alat praktik kelas, daftar pustaka, sertifikat)
- `/kelas/anti-gtm/alat` — Alat praktik & 4 unduhan PDF khusus Kursus Anti-GTM
- `/kelas/anti-gtm/sumber` — Daftar pustaka 106 sumber terverifikasi khusus Kursus Anti-GTM
- `/kelas/anti-gtm/[modul]/[lesson]` — Ruang belajar (video + bacaan interaktif + kuis + catatan pribadi)
- `/sertifikat` — Sertifikat kelulusan (terbuka setelah lulus Post-test `6.0` ≥ 75%)

---

## Regenerasi 4 Worksheet PDF (A4)

```bash
cd kidomido-course-anti-gtm
node scripts/generate-worksheets.mjs
```

Output tersimpan di `kidomido-course-anti-gtm/public/downloads/`:
- `food-journal-7-hari.pdf`
- `checklist-red-flags.pdf`
- `jadwal-makan-per-usia.pdf`
- `rencana-aksi-14-hari.pdf`

---

## Catatan Medis & Etika Konten
Seluruh materi edukasi disusun mengacu pada pedoman resmi (WHO, IDAI, AAP, NASPGHAN/ESPGHAN, AAPD, IAUI, CDC) dan studi primer terverifikasi, namun **bersifat edukatif bagi orang tua dan bukan pengganti pemeriksaan medis langsung oleh Dokter Spesialis Anak (Sp.A)**. Status review klinis formal tercatat pada `kidomido-course-anti-gtm/qa/verification-log.md`.
