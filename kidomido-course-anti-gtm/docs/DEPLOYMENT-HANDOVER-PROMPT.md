# Kidomido — Handover Prompt untuk Deployment Agent (Landing Page, LMS, Midtrans, Meta Ads & Coolify)

Dokumen ini adalah **prompt serah-terima siap copy-paste** untuk **Deployment / Backend / DevOps Agent** yang bertanggung jawab men-deploy ekosistem web **Kidomido Kelas Parenting** ke produksi pada:
- **Landing Page Utama & Landing Page Produk:** `https://kidomido.id`
- **Member Area / LMS:** `https://learn.kidomido.id`
- **Infrastruktur:** VPS via **Coolify**
- **Pembayaran & Growth:** **Midtrans** (Sandbox → Production) + **Meta Ads** (Meta Pixel + Conversions API / CAPI)

> **Cara Pakai:** Salin seluruh isi blok **Bagian 1** di bawah dan tempel langsung sebagai prompt pembuka di sesi Deployment Agent. Jika Deployment Agent membutuhkan aset UI baru, perubahan tampilan, copywriting medis/legal, atau sinkronisasi konten/video, arahkan kembali ke **Course & Design Agent** mengikuti **Bagian 2 (Protokol Kolaborasi)**.

---

## Bagian 1 — Prompt Serah-Terima Siap Copy-Paste (Paste Utuh ke Deployment Agent)

```markdown
# HANDOVER BRIEF — DEPLOYMENT PRODUKSI KIDOMIDO (LANDING PAGE + LMS + MIDTRANS + META ADS + COOLIFY)

## 0. PERAN & MISI KAMU
Kamu adalah **Deployment, Backend, Payment & Growth Tracking Engineer** untuk **Kidomido Kelas Parenting**.
Tugasmu men-deploy aplikasi web yang SUDAH SELESAI desain & kontennya ke produksi melalui **VPS Coolify**, memisahkan domain marketing (`kidomido.id` + landing page spesifik per produk) dan domain LMS member (`learn.kidomido.id`), serta mengintegrasikan **Auth/Session + Database sinkronisasi progres + Midtrans Checkout/Webhook + Meta Ads (Pixel & Conversions API / CAPI)**.

Kamu memiliki akses ke **Midtrans**, **Meta Ads / Business Manager**, **DNS domain `kidomido.id`**, dan **VPS Coolify**.

---

## 1. ATURAN PALING KERAS — NOL PERUBAHAN TAMPILAN (PIXEL-PERFECT UI LOCK)
1. **TAMPILAN TIDAK BOLEH BERUBAH SAMA SEKALI** dari hasil yang sudah dibangun oleh Course & Design Agent di branch `main` (`kidomido-course-anti-gtm/`).
2. **DILARANG KERAS** menulis ulang frontend ke template lain, mengganti warna, tipografi, border-radius, spasi, layout kartu, komponen MDX, maupun gaya visual. Wajib mempertahankan **100% kode Next.js 15 App Router + React 19 + Tailwind CSS v4** eksisting di `kidomido-course-anti-gtm/`.
3. **Referensi Visual Resmi (jika perlu membuat halaman operasional baru seperti `/login`, `/checkout`, `/order/status`, atau halaman legal `/syarat-ketentuan`, `/kebijakan-privasi`, `/kebijakan-pengembalian`):**
   - Wajib mengikuti 100% token di `kidomido-course-anti-gtm/app/globals.css` dan `design-system/`:
     - Kanvas `#F6F7F4`, kartu putih `#FFFFFF` (`rounded-2xl border border-[#E7E5DD]`), teks Navy `#1A2744`, label Slate `#5B6B8F`, **satu CTA primer Teal `#12977A`** (hover `#0E7C64`, class `.km-btn-primary`), aksen Coral `#FF5757`, Yellow `#FCBF10`, Alert Crimson `#D93B3B` khusus error/Red Flags.
     - Tipografi: **Fredoka** (`public/fonts/Fredoka.woff2`, `.font-display`) untuk judul/tombol/angka (`tabular-nums`) + **Poppins** (`next/font/google`) untuk body/label.
     - **DILARANG KERAS:** maskot, wajah manusia, emoji, atau garis tepi kiri tebal (*left-border stripe*).
4. **Hanya 5 hal ini yang boleh kamu ubah di lapisan frontend:**
   - Routing & link lintas domain (`kidomido.id` ↔ `learn.kidomido.id`).
   - Menghapus tombol demo/simulasi lokal dan menyambungkan CTA beli ke checkout Midtrans asli.
   - Mengganti adapter penyimpanan `localStorage` (`lib/storage.ts` & `CourseContext.tsx`) ke API + Database server-side.
   - Menambahkan halaman operasional minimal (`/login`, `/checkout` atau modal Snap, `/order/[orderId]`, & halaman legal wajib Midtrans/Meta).
   - Menambahkan skrip tracking Meta Pixel + UTM capture tanpa mengubah layout.

---

## 2. SUMBER KODE & PERINGATAN BRANCH GIT
- **Repositori GitHub:** `https://github.com/temamumtaza/kidomido`
- **SINGLE SOURCE OF TRUTH (WAJIB DIPAKAI):** Branch **`main`** (folder aplikasi: `kidomido-course-anti-gtm/`, desain acuan: `design-system/`).
- **PERINGATAN PENTING soal `origin/feature/go-lms`:** Di repo terdapat branch eksperimen lama `origin/feature/go-lms`. **JANGAN** mengambil tampilan UI, komponen, atau file konten MDX dari `feature/go-lms` karena sudah jauh tertinggal di belakang `main` (sebelum kurikulum final 21 unit, sebelum polish 9 widget interaktif, sebelum standar penulisan `Kidomido`, dan sebelum pembersihan QA). Jika kamu ingin melihat referensi logika backend/OTP/Midtrans dari sana boleh dibaca sekilas, tetapi **seluruh UI & konten produksi WAJIB bersumber 100% dari branch `main`**.
- **Aturan Kerja Git:** Buat branch baru dari `main` (mis. `deploy/production`), JANGAN mengedit isi `content/`, `research/`, `videos/`, `design-system/`, atau `docs/` tanpa koordinasi, dan JANGAN pernah menaruh API key/secret di dalam git.

---

## 3. ARSITEKTUR 2 DOMAIN & PEMISAHAN ROUTE (TANPA UBAH UI)

Aplikasi tunggal Next.js (`kidomido-course-anti-gtm/`) bisa dijalankan sebagai satu deployment Next.js multi-host via `middleware.ts` (host-based routing) **atau** dua service Coolify dari kode yang sama — pilih yang paling bersih & andal di Coolify, dengan peta URL persis berikut:

### A. Domain Marketing & Sales — `https://kidomido.id` (`www.kidomido.id` → 301 ke `kidomido.id`)
1. **`https://kidomido.id/`** — **Landing Page Utama & Katalog Multi-Kelas**
   - Render persis UI `app/page.tsx` + `CourseCatalogSection.tsx` (`1` kelas aktif: Kursus Anti-GTM; `5` kelas mendatang: *Segera Hadir* + Waitlist).
2. **Landing Page Spesifik Tiap Produk (Dedicated Product Landing Pages):**
   - **`https://kidomido.id/kelas/anti-gtm`** *(buat juga alias/redirect bersih dari `https://kidomido.id/anti-gtm` → `/kelas/anti-gtm` agar ramah iklan Meta Ads!)*
     - Render **PERSIS VIEW B ("Tampilan Belum Beli / Sales Page Kursus Anti-GTM")** dari `app/kelas/anti-gtm/AntiGtmAccessBox.tsx` (manfaat, silabus 5 modul, pratinjau gratis Lesson `0.0` & `1.1`, pedoman ilmiah WHO/IDAI/AAP, FAQ, harga `Rp 249.000` coret `Rp 399.000`, & CTA Beli → Midtrans Checkout).
     - **PENTING:** Di domain `kidomido.id`, halaman ini SELALU menampilkan VIEW B (sales page), bukan VIEW A (member curriculum).
   - **`https://kidomido.id/kelas/[courseSlug]`** — Landing Page produk *Coming Soon* (masing-masing sudah punya halaman dedicated di `app/kelas/[courseSlug]/page.tsx` + `ComingSoonWaitlistCard.tsx`):
     - `https://kidomido.id/kelas/mpasi-pertama`
     - `https://kidomido.id/kelas/tidur-nyenyak`
     - `https://kidomido.id/kelas/bicara-dini`
     - `https://kidomido.id/kelas/toilet-training`
     - `https://kidomido.id/kelas/emosi-disiplin-positif`
     - Hubungkan form Waitlist di `ComingSoonWaitlistCard.tsx` ke database (`waitlist_leads`) + event Meta `Lead`!
   - **Skalabilitas Produk Baru:** Setiap produk masa depan yang ditambahkan ke `lib/catalog.ts` otomatis punya dedicated landing page sendiri di `https://kidomido.id/kelas/<slug>` (plus shortlink `/<slug>` untuk iklan Meta Ads).
3. **Free Preview / Lead Magnet (Publik Tanpa Bayar):**
   - Lesson `0.0` (`/kelas/anti-gtm/modul-00/trailer-cara-belajar`, `freePreview: true`), Lesson `1.1` (`/kelas/anti-gtm/modul-01/apa-itu-gtm`, `freePreview: true`), dan `kalkulator-susu` (`freePreview: true` di `lib/tools-registry.ts`) **HARUS tetap bisa diakses publik tanpa bayar** (baik langsung di `learn.kidomido.id` dalam mode Free Preview tanpa paywall, maupun di-link dari `kidomido.id/kelas/anti-gtm`) karena berfungsi sebagai preview gratis untuk konversi Meta Ads.
4. **Halaman Legal & Transparansi Wajib Verifikasi Midtrans & Meta Business:**
   - `/syarat-ketentuan`, `/kebijakan-privasi`, `/kebijakan-pengembalian`, `/kontak` (tambahkan link rapi di footer tanpa mengubah struktur hero/section utama).

### B. Domain Member Area / LMS — `https://learn.kidomido.id`
- **`https://learn.kidomido.id/`** → redirect ke `/dashboard` (jika sudah login) atau `/login` (jika belum login).
- **`https://learn.kidomido.id/login`** → Halaman login member (rekomendasi: **Email OTP / Magic Link** via SMTP/Resend yang ramah ibu-ibu di HP tanpa hafal password; boleh tambah Google OAuth jika diinginkan).
- **`https://learn.kidomido.id/dashboard`** → **Kelasku** (persis UI `app/dashboard/page.tsx`: hanya menampilkan kartu kelas yang ada di `ownedCourses` user dari DB; jika belum punya kelas, arahkan ke `https://kidomido.id/#katalog`).
- **`https://learn.kidomido.id/kelas/anti-gtm`** → **VIEW A ("Owned Course Home / Kurikulum Kursus Anti-GTM")** dari `AntiGtmAccessBox.tsx` (daftar modul, progres per unit, tombol Lanjutkan Belajar, akses Alat Praktik, Daftar Pustaka, & Sertifikat). Jika user belum memiliki entitlement `anti-gtm`, redirect ke `https://kidomido.id/kelas/anti-gtm` atau tampilkan paywall beli.
- **`https://learn.kidomido.id/kelas/anti-gtm/[modul]/[lesson]`** → **Ruang Belajar (`21 unit`: 11 video inti + 10 panduan interaktif)** (persis UI `LessonShell.tsx` + `VideoPlayer.tsx` + 28 komponen MDX).
  - **PROTEKSI SERVER-SIDE WAJIB:** Lesson `0.0` & `1.1` (`freePreview: true`) boleh dibaca publik. Lesson **`1.2` s.d. `6.0` WAJIB dilindungi di level server** (Server Component / API gate — JANGAN mengirim isi MDX berbayar ke HTML/RSC payload bagi user yang tidak memiliki entitlement `anti-gtm`!).
- **`https://learn.kidomido.id/alat`** & **`/kelas/anti-gtm/alat`** → **Alat Praktik Harian Adaptif** (`AdaptiveToolsHub.tsx`: aktif/nonaktif otomatis mengikuti `ownedCourses` user + preferensi `hiddenTools` tersimpan ke DB).
  - **PROTEKSI UNDUHAN PDF:** 4 Worksheet PDF A4 (`public/downloads/{food-journal-7-hari,checklist-red-flags,jadwal-makan-per-usia,rencana-aksi-14-hari}.pdf`) WAJIB disajikan lewat endpoint terproteksi (mis. `/api/downloads/[filename]`) yang mengecek entitlement `anti-gtm` (pindahkan dari `public/downloads/` ke folder privat server agar tidak bisa diunduh lewat URL statis bebas, sambil memperbarui `href` di `WorksheetDownloadsCard.tsx` & `06-00-rencana-aksi-14-hari-posttest.mdx`—atau intercept via middleware!).
- **`https://learn.kidomido.id/kelas/anti-gtm/sumber`** → Daftar Pustaka 106 sumber (`SourcesBrowser.tsx`, khusus member `anti-gtm`).
- **`https://learn.kidomido.id/sertifikat`** → Sertifikat Kelulusan (`app/sertifikat/page.tsx`, verifikasi server-side bahwa skor `posttest-gtm` ≥ 75%, terbitkan ID sertifikat unik + endpoint publik opsional `/verifikasi/[certId]` untuk validasi keaslian).
- **`https://learn.kidomido.id/hf-player`** → Player iframe untuk komposisi HTML HyperFrames (`app/hf-player/page.tsx`).

### C. Penyesuaian Navigasi Lintas Domain (`CourseHeader.tsx`)
- Di `kidomido.id`: tombol `Katalog` → `/`, `Kelasku` / `Mulai belajar` → `https://learn.kidomido.id/dashboard` (atau `/login`), `Alat Praktik` → `https://learn.kidomido.id/alat`, `Sertifikat` → `https://learn.kidomido.id/sertifikat`.
- Di `learn.kidomido.id`: `Katalog` → `https://kidomido.id/`, navigasi internal (`/dashboard`, `/alat`, `/sertifikat`, `/kelas/anti-gtm/...`) tetap di `learn.kidomido.id` + tombol akun/logout ringan yang menyatu dengan header eksisting.

---

## 4. PETA TITIK INTEGRASI EKSAK DI CODEBASE

### A. Daftar Tombol Demo/Simulasi yang WAJIB Dihapus & Diganti Integrasi Nyata
| File & Baris | Kondisi Saat Ini (Demo) | Pengganti Produksi |
| :--- | :--- | :--- |
| `lib/storage.ts:51` | `ownedCourses: ["anti-gtm"]` default | Wajib `[]` default; diisi HANYA dari API `/api/me/state` berdasarkan entitlement DB! |
| `app/dashboard/page.tsx:73,84` | Tombol simulasi `setCourseOwned(true/false)` | Hapus kontrol demo; tampilkan kelas asli milik user & CTA ke `https://kidomido.id/#katalog`. |
| `app/kelas/anti-gtm/AntiGtmAccessBox.tsx:143–146` | Tombol `"Lihat tampilan belum beli"` (VIEW A) | Hapus di produksi (`learn.kidomido.id` hanya render VIEW A untuk member berhak). |
| `app/kelas/anti-gtm/AntiGtmAccessBox.tsx:508` | Tombol beli memanggil `setCourseOwned("anti-gtm", true)` | Sambungkan ke alur **Checkout Midtrans** (form nama/email/WA → create order → Midtrans Snap) + trigger Meta `InitiateCheckout`. |
| `app/components/course/LessonShell.tsx:330–334,455,503` | Tombol `"Buka Akses Kelas Anti-GTM (Simulasi Beli)"` | Arahkan ke halaman checkout / `https://kidomido.id/kelas/anti-gtm` + tambahkan server-side gate untuk MDX `1.2`–`6.0`. |
| `app/alat/AdaptiveToolsHub.tsx:300,382` | Tombol simulasi buka akses kelas | Arahkan ke `https://kidomido.id/kelas/<courseSlug>` untuk membeli kelas terkait. |

### B. Kontrak Database & Sinkronisasi State (`lib/storage.ts` & `CourseContext.tsx`)
Aplikasi sudah memiliki boundary `CourseStorageAdapter` (`load()` / `save()`) dengan skema penuh `CourseState`:
- `completedLessons: string[]` (ID unit mis. `"0.0"`, `"1.1"`, ..., `"6.0"`)
- `lastVisited?: { lessonId, moduleSlug, slug, visitedAt }`
- `quizScores: Record<string, { score, total, passed, completedAt }>` (termasuk `"pretest-gtm"` & `"posttest-gtm"`)
- `checklists: Record<string, string[]>`
- `notes: Record<string, string>`
- `foodJournal: FoodJournalEntry[]` (entri jurnal 7 hari + skala BAB mBSFS-C)
- `certificateName: string`
- `ownedCourses: string[]` (**READ-ONLY dari client!** Hanya boleh diubah oleh server saat Midtrans webhook `settlement`/`capture` atau oleh admin)
- `waitlistCourses: string[]` & `waitlistContact: string`
- `hiddenTools: string[]`

Implementasikan sinkronisasi API (mis. `GET /api/me/state`, `PATCH /api/me/state`, `POST /api/me/food-journal`, `POST /api/waitlist`) dengan debounce/optimistic update sehingga progress Bunda/Ayah tersinkron mulus antara HP dan laptop!

---

## 5. INTEGRASI MIDTRANS (SANDBOX → PRODUCTION)
1. **Model Produk & Harga (Server-Side Authoritative):**
   - Beli satuan (*a la carte*), bayar sekali akses selamanya (tanpa langganan).
   - Produk aktif pertama: `slug: "anti-gtm"`, harga normal `Rp 399.000`, harga jual aktif `Rp 249.000` (simpan tabel `products` di DB; **DILARANG** menerima nominal harga dari request client!).
   - Siapkan skema promo/kupon opsional yang divalidasi di server.
2. **Checkout Flow (Midtrans Snap):**
   - Input minimal yang ramah HP: Nama Lengkap, Email (wajib valid — jadi akun member & penerima akses), Nomor WhatsApp (opsional/wajib untuk pengingat & Meta CAPI `ph`).
   - Buat record `orders` (`status: pending`, simpan juga `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `fbp`, `fbc`, `client_ip`, `user_agent`).
   - Minta Snap Token dari Midtrans (`QRIS`, `Bank Transfer VA`, `GoPay`, `ShopeePay`, `Kartu Kredit/Debit` sesuai channel aktif akun Midtrans).
3. **Webhook Settlement & Auto-Provisioning (Idempotent):**
   - Endpoint `POST /api/webhooks/midtrans`:
     - Verifikasi wajib `signature_key === SHA512(order_id + status_code + gross_amount + MIDTRANS_SERVER_KEY)`.
     - Validasi `gross_amount` cocok dengan order di DB.
     - Tangani idempotensi (webhook ganda untuk `order_id` sama tidak boleh menggandakan entitlement atau event `Purchase`).
     - Saat `transaction_status === "settlement"` atau (`"capture"` & `fraud_status === "accept"`):
       1. Update `orders.status = "paid"`.
       2. Upsert `users` by email & insert `entitlements (user_id, course_slug = "anti-gtm")`.
       3. Kirim email konfirmasi pembayaran + link akses langsung ke `https://learn.kidomido.id/login` (atau magic login link one-time berbatas waktu).
       4. Tembak **Meta Conversions API `Purchase`** dari server (dengan `event_id = order_id`!).
     - Tangani juga `expire`, `cancel`, `deny`, `refund` (cabut entitlement jika refund).
4. **Isolasi Environment:** Pisahkan penuh env `MIDTRANS_IS_PRODUCTION=false|true`, `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, dan script URL Snap (`app.sandbox.midtrans.com` vs `app.midtrans.com`).

---

## 6. INTEGRASI META ADS (META PIXEL + CONVERSIONS API / CAPI)
1. **Domain Verification:** Pasang meta tag / DNS TXT verifikasi domain `kidomido.id` di Meta Business Manager.
2. **Hybrid Browser Pixel + Server CAPI dengan Deduplikasi 100% (`event_id`):**
   - **`PageView`:** Semua halaman publik di `kidomido.id`.
   - **`ViewContent`:** Landing produk `/kelas/anti-gtm` & `/kelas/[courseSlug]` (`content_ids: [slug]`, `content_type: "product"`, `value`, `currency: "IDR"`).
   - **`Lead`:** Submit Waitlist kelas *Coming Soon* atau klik masuk Free Preview (`0.0` / `1.1`).
   - **`InitiateCheckout`:** Klik tombol Beli / buka Midtrans Snap (`content_ids: ["anti-gtm"]`, `value: 249000`, `currency: "IDR"`, `event_id` unik).
   - **`Purchase` (KRUSIAL UNTUK ROAS):**
     - Kirim **server-side via Meta Graph CAPI** langsung dari Midtrans settlement webhook (tahan ad-blocker & browser ditutup setelah bayar QRIS!) dengan `event_id = order_id`, `value`, `currency: "IDR"`, `content_ids: ["anti-gtm"]`, `action_source: "website"`.
     - Di halaman sukses `/order/[orderId]` (jika user kembali ke browser), tembak browser Pixel `Purchase` dengan **`event_id = order_id` yang sama persis** agar Meta melakukan deduplikasi bersih (nol double-counting!).
     - Kirim parameter match quality lengkap: `em` (lowercase + trim + SHA-256), `ph` (format `628...` + SHA-256), `fn` (SHA-256), `fbp`, `fbc`, `client_ip_address`, `client_user_agent`.
3. **UTM & Atribusi:** Tangkap parameter `utm_*` & `fbclid` pada kunjungan pertama (simpan cookie first-party 30 hari) lalu lampirkan ke setiap record `orders` & `waitlist_leads`.

---

## 7. DEPLOYMENT VPS VIA COOLIFY & STRATEGI ASSET VIDEO
1. **Konfigurasi Coolify:**
   - Setup aplikasi dari GitHub `temamumtaza/kidomido` (branch deployment), `Dockerfile` multi-stage Node 22 Alpine (`next.config.ts` boleh ditambah `output: "standalone"` untuk image ramping).
   - Database PostgreSQL managed di Coolify (dengan jadwal backup harian otomatis).
   - Domain & SSL Let's Encrypt otomatis via Traefik/Coolify:
     - `kidomido.id` (dan redirect 301 `www.kidomido.id` → `kidomido.id`)
     - `learn.kidomido.id`
   - Endpoint healthcheck `GET /api/health` (cek koneksi DB, return `200 OK`).
   - Semua secret (`MIDTRANS_*`, `META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`, `DATABASE_URL`, `AUTH_SECRET`, `SMTP_*`/`RESEND_API_KEY`) WAJIB disimpan di Coolify Environment Secrets — **0 secret di git**.
2. **Security Headers & Kompatibilitas HyperFrames Player (WAJIB DIPERHATIKAN!):**
   - `app/components/course/VideoPlayer.tsx` merender player HTML generatif lewat `<iframe src="/hf-player?src=...">` dan `app/hf-player/page.tsx` memuat GSAP 3.15 dari `https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js`.
   - Maka WAJIB set:
     - `X-Frame-Options: SAMEORIGIN` (**JANGAN `DENY`**, nanti video player HTML mati!)
     - `Content-Security-Policy` mengizinkan `frame-ancestors 'self'`, `script-src` untuk `cdn.jsdelivr.net`, Midtrans Snap (`app.sandbox.midtrans.com` / `app.midtrans.com`), dan Meta Pixel (`connect.facebook.net`), serta `frame-src 'self' https://app.sandbox.midtrans.com https://app.midtrans.com`.
3. **Strategi Asset Video (`/videos/*`):**
   - Kursus Anti-GTM memiliki **11 video inti** (`l-0-0`, `l-1-1`, `l-1-2`, `l-2-1`, `l-2-2`, `l-2-3`, `l-3-1`, `l-3-2`, `l-4-1`, `l-4-2`, `l-5-1`). Saat ini `public/videos/l-1-1/` sudah ada; 10 video lainnya (`.mp4`, `.jpg`, `.vtt`, & folder HTML) akan masuk bertahap dari tim produksi video.
   - Siapkan penyimpanan yang mudah di-upload/sync tanpa membebani repo Git (persistent volume VPS atau S3/Cloudflare R2/MinIO di Coolify) yang melayani:
     - HTTP `Range` request (`206 Partial Content`) agar seeking MP4 lancar di Safari iOS & Android!
     - `l-0-0` & `l-1-1` publik (Free Preview); `l-1-2` s.d. `l-5-1` terproteksi (cookie session / signed URL berbatas waktu).

---

## 8. PROTOKOL KOLABORASI DENGAN COURSE & DESIGN AGENT
Jika selama pengerjaan kamu menemukan kebutuhan di luar ranah infra/backend/payment/tracking, **JANGAN mengarang atau mengubah UI/konten sendiri** — kembalikan permintaan ringkas ke user untuk diteruskan ke **Course & Design Agent** dengan format:
- **Butuh apa:** (mis. komponen UI baru / aset SVG / teks halaman legal / revisi teks MDX / file video baru)
- **Lokasi file/route target:**
- **Alasan teknis / syarat Midtrans atau Meta:**

### Pembagian Batas Kerja yang Jelas
- **Wewenang Deployment Agent (Kamu):** Coolify/Docker/VPS, DNS & SSL (`kidomido.id` & `learn.kidomido.id`), Auth/OTP, DB & API sinkronisasi `CourseState`, Paywall & proteksi PDF/video server-side, Midtrans Checkout + Webhook, Email transaksional, Meta Pixel + CAPI + UTM, logging/monitoring/backup.
- **Wewenang Course & Design Agent (Jangan Diubah Sendiri):** Desain visual & layout komponen, `design-system/`, seluruh isi 21 file `content/**/*.mdx`, `research/`, 4 PDF worksheet (`scripts/generate-worksheets.mjs`), 11 paket video (`videos/`), dan klaim medis/pedoman ilmiah.

---

## 9. DEFINITION OF DONE (CHECKLIST WAJIB SEBELUM GO-LIVE)
1. **Audit Visual 100% Identik:** Screenshot desktop (`1440px`) & mobile (`390px`) untuk `kidomido.id/`, `kidomido.id/kelas/anti-gtm`, `learn.kidomido.id/dashboard`, `learn.kidomido.id/kelas/anti-gtm`, halaman lesson, `/alat`, & `/sertifikat` identik 100% dengan build `main` (nol pergeseran warna/font/layout).
2. **Keamanan & Access Gate:**
   - User belum beli **BISA** mengakses `0.0`, `1.1`, & `kalkulator-susu` (`freePreview: true`).
   - User belum beli **TIDAK BISA** mengakses isi MDX `1.2`–`6.0` (termasuk lewat inspect source/network RSC!) dan **TIDAK BISA** mengunduh 4 PDF worksheet.
   - Tidak ada tombol demo/simulasi beli tersisa di produksi.
3. **E2E Midtrans Sandbox → Production:** Checkout → bayar (QRIS/VA) → webhook tersignature valid → entitlement aktif otomatis → email akses terkirim → login `learn.kidomido.id` → seluruh 21 unit & 4 PDF terbuka + progress/Food Journal tersimpan di DB & sinkron saat dibuka di browser/perangkat lain.
4. **Meta Events Manager Verification:** Test Events lolos tanpa error untuk `PageView`, `ViewContent`, `Lead`, `InitiateCheckout`, dan `Purchase` (terverifikasi deduplikasi Browser + CAPI dengan `event_id = order_id` & Event Match Quality tinggi).
5. **Infra & Keandalan Coolify:** HTTPS valid di `kidomido.id` & `learn.kidomido.id`, `www` redirect 301, `/api/health` 200 OK, `/hf-player` iframe & MP4 range-seeking berjalan lancar di Safari iOS + Chrome Android, backup DB otomatis aktif, dan `0` secret di git.

**Langkah Pertama Kamu Sekarang:**
1. Clone `https://github.com/temamumtaza/kidomido` branch `main` dan audit lingkungan Coolify, DNS, Midtrans, dan Meta Ads yang tersedia.
2. Sajikan **Arsitektur & Rencana Eksekusi Singkat** (stack backend/DB, strategi multi-host `kidomido.id` vs `learn.kidomido.id`, mekanisme auth OTP/email, dan daftar env vars yang dibutuhkan) untuk disetujui user sebelum mulai menulis kode/deploy.
```

---

## Bagian 2 — Ringkasan Kontrak untuk Course & Design Agent (Kita)

Saat Deployment Agent mengirim permintaan balik lewat user, kita siap segera menyuplai:
- Komponen UI operasional tambahan (mis. form login OTP, modal checkout, halaman status order, halaman legal) yang 100% mematuhi Master Design System v1.1 "Teal Kalem".
- Copywriting resmi halaman legal (`/syarat-ketentuan`, `/kebijakan-privasi`, `/kebijakan-pengembalian`) dan template email transaksional bernada hangat Kidomido ("Bunda dan Ayah").
- Paket video final (`.mp4`, `.jpg`, `.vtt`, & folder HTML) untuk `l-0-0` s.d. `l-5-1` seiring proses produksi selesai satu per satu.
- Penambahan produk baru di `lib/catalog.ts` & `lib/tools-registry.ts` saat kelas berikutnya siap dibuka.
