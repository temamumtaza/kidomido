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
