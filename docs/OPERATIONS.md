# Serah terima Kidomido · 14 Desember 2026

## Keputusan Tema

Jalur final adalah Cloudflare Tunnel → proxy Coolify → container aplikasi port internal 8080. Gunakan aplikasi yang ada. Jangan membuat aplikasi pengganti, menimpa env, atau memublikasikan port database. Port lama 8095 dan 8096 adalah rencana Compose terdahulu. Host dan port listener proxy aktual belum terverifikasi. Jangan mengasumsikan alamat host dari dalam container cloudflared.

Git menjadi acuan lintas agen. Branch implementasi feature/go-lms, direktori app/. Simpan perubahan dengan commit dan tulis bukti uji di sini. Jangan deploy dari direktori kerja sementara agen. Cocokkan SHA di Coolify dengan commit yang ingin dirilis. Mockup Next.js masih ada di branch demo/checkout-lms. Harga dua varian berasal dari Payment Link Midtrans yang diperiksa pada 14 Desember. Paket tengah serta timer pada prototipe tidak digunakan.

## Status dan batas akses

- Lokal diuji dengan Go 1.25 dan PostgreSQL 17. Halaman publik, dialog checkout, uji OTP dengan pengirim tiruan, akses materi, progress, hak PDF dan transaksi webhook dengan notifikasi tiruan. Build ARM64 bukan verifikasi di VPS.
- Pemeriksaan domain mendapati parkir Hostinger. Dua Payment Link publik menampilkan Rp109.000 dan Rp129.000. Tidak ada pembayaran yang dilakukan.
- Menurut serah terima, project Coolify sqwnhiwojkur749hqxwnnvdc dan aplikasi y22b89lmarqyxbw7clhp96jx memakai placeholder nginx:alpine yang belum di-deploy. Enam env Midtrans tersimpan di sana. Belum diverifikasi ulang dari mesin Cloud. Port 22 kedua rute SSH menolak koneksi sebelum autentikasi. Perlu jalur dari perangkat di tailnet atau koneksi Coolify resmi.
- Server Key sandbox sebelumnya ditolak 401. Jangan lakukan checkout sandbox sampai Tema memperbaiki dan Mindy menguji ulang kredensial lengkap. Tema merotasi kunci produksi sebelum rilis. Periksa hanya keberadaan nama env di Coolify. Jangan ekspor konfigurasi berisi secret.
- Tema memilih OTP email untuk login dan checkout. Gunakan SMTP yang sudah dilanggan Tema. Lihat konfigurasi SMTP di bawah. Tanpa konfigurasi, pengiriman dinonaktifkan. Gunakan akun email yang sama untuk pembelian dan akses member. Kode berlaku lima menit, sekali pakai, maksimal lima percobaan dan tiga pengiriman per alamat dalam sepuluh menit. Akun berbasis nomor lama tetap terpisah agar alamat yang belum diverifikasi tidak mengambil alih hak kelas. VideoSigner.SignedManifest harus memakai penyedia HLS eksternal dan URL bertanda tangan dengan validasi di origin termasuk segmen. Tanpa adapter video, permintaan video ditolak. Tidak ada OTP bypass. Meta belum terhubung.
- Sumber LMS adalah halaman React, komponen interaktif dan 27 MDX di kidomido-course-anti-gtm/. Pertahankan rute, struktur dan interaksi asli. Go memeriksa sesi serta paket untuk setiap halaman, modul JS, worksheet dan progres. Dashboard member, detail kelas, materi, alat, pustaka dan sertifikat menggunakan komponen asli. Dashboard penjualan belum dimigrasikan. Video belum terhubung dan materi masih memerlukan tinjauan Sp.A.
- Status selesai tiap unit tersimpan di PostgreSQL. Browser mencoba mengirim ulang perubahan saat kembali online. Skor kuis, catatan, jurnal, nama sertifikat dan posisi bacaan terakhir tetap lokal per akun di perangkat. Cache offline hanya untuk aset dan cuplikan publik. Jangan cache sesi, checkout, API, unduhan, progres, /course-ui/, halaman privat atau video.
- Belum ada bukti produksi live. Catat target, tanggal, SHA dan hasil verifikasi di sini sesudah deploy.

## Jalur rilis Coolify

1. Di Hostinger, Tema memasang james.ns.cloudflare.com dan molly.ns.cloudflare.com. Periksa delegasi DNS aktual dan status zone. Periksa keberadaan record proxied apex, www, staging dan member. Host member memerlukan DNS serta ingress tersendiri. Jangan arahkan staging ke data produksi.
2. Buka aplikasi Coolify yang ada, pertahankan UUID dan env. Periksa apakah tipe resource image mendukung penggantian sumber ke Git. Jika tidak, gunakan image versi dari commit Go yang dibangun di CI dan dipasang lewat digest pada resource yang sama. Jangan deploy placeholder. Repo temamumtaza/kidomido, base directory /app, Dockerfile /Dockerfile relatif terhadap base, port 8080, health GET /healthz. Gunakan PostgreSQL 17 internal dengan volume persisten, cadangan dan uji restore. Jalankan satu instance awal. Tabel dibuat saat startup.
3. Cek listener proxy dan jaringan dari lokasi cloudflared. Simpan versi konfigurasi tunnel dan verifikasi tidak ada perubahan paralel. Ubah hanya entri Kidomido yang relevan pada tunnel bersama temamumtaza-vps. Pertahankan Host asli, aturan non-Kidomido, urutan dan catch-all. Sesuaikan TLS/SNI dengan hostname dan sertifikat. Uji loop redirect serta resolusi backend sebelum mengalihkan trafik. Jangan mengaktifkan TRUST_CF sebelum origin dipastikan hanya menerima header IP yang sah dari proxy.
4. Set PUBLIC_URL=https://kidomido.id dan MEMBER_URL=https://member.kidomido.id tanpa slash akhir. Gunakan sesi host-only terpisah. Set DATABASE_URL dan SESSION_SECRET acak minimal 32 byte via runtime secrets. Aktifkan MIDTRANS_ENV sesuai environment. Pertahankan MIDTRANS_{PRODUCTION,SANDBOX}_{MERCHANT_ID,SERVER_KEY,CLIENT_KEY}. Snap redirect menggunakan Server Key hanya pada backend. Set MIDTRANS_PRODUCTION_LINK_BASIC=c13f1497-378a-4109-8295-34383b1d0905 dan MIDTRANS_PRODUCTION_LINK_EXTRA=b0ad66ea-59c8-4ffc-92fe-b50efd453e15. Sandbox perlu ID sendiri. Set CHECKOUT_ENABLED=false hingga pengujian dan gerbang rilis selesai. Jika nominal Midtrans berbeda, server menolak checkout. Jangan pakai tautan sekali pakai.
5. Periksa https://kidomido.id/healthz, /, /kelas/anti-gtm, https://member.kidomido.id/masuk dan akses tanpa sesi. Periksa POST /api/payments/midtrans/notification dengan signature invalid harus 403. /checkout/selesai dan /checkout/gagal tidak mengubah status apa pun. Setelah sandbox valid, uji settlement, duplikasi, kegagalan, dan rekonsiliasi order. Konfirmasi nomor merchant, origin dan hash build. Siapkan META_PIXEL_ID dan META_CAPI_ACCESS_TOKEN setelah kebijakan persetujuan dan pembatasan Meta dicek. Purchase hanya lewat outbox server setelah settlement dan persetujuan. Gunakan order ID yang sama untuk deduplikasi bila event yang sama dikirim lintas kanal.
6. Jika terjadi masalah, tutup checkout baru, pertahankan penerimaan notifikasi, kembalikan image sebelumnya melalui Coolify dan pulihkan hanya perubahan ingress Kidomido dari versi tersimpan. Pada deploy pertama tanpa versi baik, tahan trafik publik. Jangan hapus volume atau mengembalikan transaksi ke snapshot lama.

## Reproduksi lokal

Dari app/, gunakan Go 1.25.5 atau lebih baru. Siapkan TEST_DATABASE_URL untuk PostgreSQL 17 lokal khusus pengujian. Jalankan go test -count=1 ./... dan go vet ./.... Tes memakai schema acak, pengirim tiruan dan SHA512 sintetis. Tidak ada akses sandbox. Untuk menjalankan server, atur DATABASE_URL, PUBLIC_URL, SESSION_SECRET dan go run . . Gunakan HTTPS untuk sesi Secure.

Binary Go menyematkan aset runtime sehingga Coolify tetap membangun dari app/ tanpa server Node. Untuk perubahan UI atau materi gunakan Node 24 dan jalankan npm ci di app/ serta kidomido-course-anti-gtm/. Untuk template publik jalankan npx tailwindcss -i style.css -o static/main.css --minify dari app/. Untuk LMS jalankan node course-go/build.mjs dan npx tsc --noEmit dari kidomido-course-anti-gtm/. Commit sumber beserta keluaran app/course/ dan SVG di app/static/. Paket Belajar tidak menyertakan komponen alat premium. CSS dan React untuk kelas hanya dimuat di area member. Jangan sertakan kredensial atau data pengguna dalam build.

## Bukti uji Cloud

14 Desember 2026, cabang feature/go-lms. Docker lokal dengan PostgreSQL 17.12 lulus /healthz dan pemeriksaan internal. Jika builder Cloud menggunakan CA tambahan, pakai Docker BuildKit dengan --secret id=ca,src=/etc/ssl/certs/ca-certificates.crt hanya pada langkah download modul. Browser Chromium 390 × 844 menampilkan katalog, halaman penjualan, dialog checkout dan masuk. Transfer navigasi awal halaman Anti-GTM sekitar 49 KB tanpa Meta. Saat jaringan diputus, navigasi materi menampilkan cuplikan publik saja. Endpoint webhook menolak tanda tangan palsu. Tidak ada perubahan di VPS, DNS, Coolify atau Midtrans.

OTP email diuji lokal di PostgreSQL 17 dengan pengirim dan respons HTTP Resend tiruan. Belum ada pengiriman sungguhan atau verifikasi pengaturan Coolify.
Uji lokal Cloud dengan Go dan PostgreSQL mencakup 27 rute materi pada kedua paket, akses PDF dan alat, sesi, progres selesai dan pembatalannya. Chromium 390 px memuat 27 unit paket Lengkap, detail kelas, dashboard, alat, pustaka dan halaman sertifikat. Verifikasi progres dilakukan setelah mengosongkan localStorage. Akun demo otomatis hanya ada di salinan sementara khusus preview. Jangan menambahkan akses demo ke aplikasi produksi. Image Docker revisi ini belum diuji ulang karena keterbatasan ruang disk Cloud.

## OTP otomatis melalui SMTP

Kode dibuat dan diverifikasi aplikasi Go. PostgreSQL menyimpan HMAC kode, masa berlaku dan jumlah percobaan. Relay SMTP mengirimkan email saat pengguna meminta kode di login atau checkout. Tidak diperlukan worker tambahan atau cron.

Di Coolify pilih aplikasi Kidomido, Environment Variables, dan pasang variabel runtime berikut. Jangan masukkan password ke tahap build atau Git. Gunakan nilai persis dari panel penyedia SMTP. Nama layanan yang disampaikan Tema adalah Sumopo, detail host dan port belum dikonfirmasi.

| Nama | Nilai |
|---|---|
| EMAIL_PROVIDER | smtp |
| SMTP_HOST | Host SMTP tanpa protokol |
| SMTP_PORT | Port submission dari penyedia |
| SMTP_SECURITY | tls untuk TLS langsung, biasanya 465. starttls untuk STARTTLS wajib, biasanya 587 |
| SMTP_USERNAME | Username autentikasi SMTP |
| SMTP_PASSWORD | Secret SMTP khusus pengiriman |
| EMAIL_FROM | Alamat email pengirim yang diizinkan, tanpa nama tampilan |

SMTP mendukung AUTH PLAIN dan LOGIN di dalam TLS minimal 1.2. Jika konfigurasi SMTP tidak lengkap, pengiriman berhenti tanpa pindah ke Resend. Adapter Resend lama tetap tersedia untuk instalasi lama bila EMAIL_PROVIDER=resend atau kosong dan RESEND_API_KEY terpasang. Gunakan kredensial khusus transaksi, verifikasi domain pengirim dan periksa SPF, DKIM, DMARC sesuai panel penyedia. Jangan tambahkan dua record SPF pada nama yang sama.

Sesudah redeploy, periksa /healthz dan uji satu permintaan kode dengan alamat penguji yang disetujui. Pastikan email diterima, OTP hanya bisa digunakan sekali, serta akun yang sama dapat mengakses kelas sesudah pembayaran. Pantau kuota dan status pengiriman di dashboard SMTP. Respons sukses SMTP berarti relay menerima pesan, belum memastikan pesan masuk inbox.

Uji lokal cabang feature/go-lms pada 14 Desember 2026 memakai relay tiruan TLS dan STARTTLS, termasuk penolakan sertifikat tidak dipercaya dan koneksi tanpa TLS. Uji PostgreSQL memakai pengirim tiruan. Tidak ada email sungguhan atau perubahan Coolify.
