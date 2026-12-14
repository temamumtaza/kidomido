# Kidomido preview privat

Gunakan Node.js 24, satu proses Next.js dan direktori SQLite persisten di luar web root. Akses server hanya untuk penguji. Jangan gunakan akun, data kesehatan atau uang asli.

1. Jalankan `npm ci`.
2. Ekspor ADMIN_EMAIL berupa email khusus demo huruf kecil, DATA_DIR untuk direktori privat, ENABLE_DEMO=1 dan PREVIEW_ORIGIN berisi origin HTTPS tanpa garis miring akhir bila memakai reverse proxy. Proxy harus menetapkan Host sesuai domain publik.
3. Sebelum membuka registrasi, jalankan `node scripts/admin-demo.mjs` sekali. Simpan kredensial yang dicetak secara privat. Gunakan database baru untuk demo baru.
4. Jalankan `npm run build` lalu `npm start`. Untuk reverse proxy, teruskan permintaan ke port 3000.
5. Buka /checkout, buat akun uji, lakukan simulasi, keluar, lalu masuk lagi. Periksa /dashboard dan /penjualan dengan peran terpisah. Progres tersimpan per akun di browser. Pesanan dan sesi tersimpan di SQLite.

## Sebelum menerima transaksi

Pisahkan sepenuhnya database produksi dan demo. Menghapus ENABLE_DEMO menghentikan transaksi baru namun akses simulasi lama tetap berlaku. Tambahkan verifikasi email, pemulihan akun, MFA admin, pembatasan trafik, pencadangan, audit akses, serta tinjauan klinis. Jangan gunakan email sebagai satu-satunya penentu peran pada produksi.

Buat pesanan pending di server dengan harga dan ID kelas dari katalog. Validasi notifikasi gateway memakai mekanisme resmi penyedia, cocokkan merchant, order, jumlah dan mata uang. Catat pembayaran dan hak akses dalam satu transaksi idempoten. Tangani kedaluwarsa, refund, pembayaran ganda dan rekonsiliasi biaya aktual. Halaman sukses membaca status dari server.

## Meta

Pixel belum aktif. Setelah persetujuan pemasaran dan pemeriksaan batasan sumber data Meta, batasi Pixel ke halaman pemasaran dan checkout yang diizinkan. Hindari pengiriman URL sensitif, data anak atau isi kelas. Gunakan ID produk netral. Kirim Purchase via Conversions API hanya setelah konfirmasi pembayaran yang terverifikasi jika diizinkan. Gunakan event_id sama untuk deduplikasi bila ada pengiriman browser dan server. Jangan kirim event dari demo, LMS, admin atau akun.

## Pemisahan situs

Arahkan DNS dan TLS untuk kidomido.id dan member.kidomido.id ke server yang sama. Teruskan Host asli. Middleware menempatkan halaman utama dan LP /kelas/{slug} di kidomido.id. Checkout, autentikasi, dashboard, unduhan dan pelajaran berada di member.kidomido.id. Halaman kelas setelah pembelian ada di /belajar/anti-gtm. Preview privat memakai satu origin. Jangan menggunakan data atau sesi demo di produksi.

## Sumber harga

Node 24 dapat menjalankan uji kontrak lokal dengan `node scripts/test-pricing.mjs`. Simulasi privat memerlukan ENABLE_DEMO=1 dan DEMO_PRICE_FIXTURE berupa JSON dengan kunci PROMO dan REGULAR, masing-masing berisi belajar, cetak dan lengkap dalam rupiah bulat. Jangan set variabel ini di server sandbox atau produksi. Tenggat contoh demo adalah 21 Desember 2026 pukul 00.00 WIB.

Untuk membaca harga dari Midtrans, gunakan secret server berikut per environment. Gunakan database terpisah. Jangan gunakan awalan NEXT_PUBLIC. Setiap variabel paket berisi order_id dari Payment Link FIXED_AMOUNT milik merchant yang sesuai, bukan payment_link_id atau URL publik. Lihat https://docs.midtrans.com/reference/get-payment-link-details.

- MIDTRANS_ENV diisi sandbox atau production
- MIDTRANS_SANDBOX_SERVER_KEY untuk sandbox atau MIDTRANS_PRODUCTION_SERVER_KEY untuk production. Nama lama MIDTRANS_SERVER_KEY hanya berlaku bila kedua variabel khusus ini tidak diatur.
- MIDTRANS_REGULAR_BELAJAR
- MIDTRANS_REGULAR_CETAK
- MIDTRANS_REGULAR_LENGKAP
- MIDTRANS_PROMO_END dengan format ISO 8601 termasuk zona waktu. Kosongkan untuk harga reguler.
- MIDTRANS_PROMO_BELAJAR, MIDTRANS_PROMO_CETAK dan MIDTRANS_PROMO_LENGKAP selama promo

Harga dibaca di server dari gross_amount. Jika harga gagal dibaca atau urutan paket tidak valid, pemesanan ditutup. Konfigurasi Midtrans mematikan simulasi. Integrasi ini hanya membaca harga. Snap untuk setiap pesanan, pencocokan akun, notifikasi terverifikasi dan aktivasi setelah pembayaran riil belum diaktifkan.
