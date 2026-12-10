# Kontrak Riset & Verifikasi Bukti (Fase 1)

Setiap Agent Riset Modul (`M1` s.d. `M5`) wajib menulis file `research/modul-0X-evidence.md` dengan format terstruktur berikut sebelum satu pun kalimat `.mdx` atau naskah video ditulis.

## Format Wajib per Klaim

```markdown
### [ID Klaim, misal: M1-C01] Judul Singkat Klaim
- **Lesson Target:** 1.1
- **Klaim Kurikulum Awal:** (tulis ulang klaim dari Peta Kurikulum)
- **Sumber Primer:** Judul — Penulis/Institusi (Tahun)
- **URL:** https://...
- **Tanggal Akses:** 2026-12-XX
- **Status Verifikasi:** `verified` | `verified_with_correction` | `[[PERLU VERIFIKASI: alasan]]`
- **Kekuatan Bukti:** `pedoman_resmi` | `systematic_review` | `rct` | `kohort` | `observasional_cross_sectional` | `edukasi_klinis`
- **Detail Metodologi & Angka Asli:** n = ..., rentang usia = ..., desain = ..., hasil eksak = ...
- **Kutipan Pendek Terverifikasi (≤25 kata):** "..."
- **Catatan Kalibrasi untuk Penulis & Video:** (misal: wajib sebutkan studi potong-lintang = korelasi, bukan sebab-akibat; tambahkan data SKI 2023)
```

## Aturan Keras
1. Buka dan baca setiap sumber secara langsung sebelum menandai `verified`.
2. Jika URL rusak, ID PMC tidak cocok dengan judul, atau angka berbeda dari Peta Kurikulum → jangan disamarkan! Catat temuan aslinya di `verified_with_correction` atau tandai `[[PERLU VERIFIKASI: alasan]]` dan laporkan untuk masuk ke `qa/verification-log.md`.
3. Dilarang mengarang angka, kutipan, tahun, atau URL.
