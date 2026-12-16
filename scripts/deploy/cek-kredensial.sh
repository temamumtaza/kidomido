#!/usr/bin/env bash
# Periksa env Kidomido tanpa menampilkan nilai. Hanya nama dan panjang.
# Pemakaian: ./scripts/cek-kredensial.sh [path/ke/env]
set -euo pipefail

ENV_FILE="${1:-$HOME/.config/kidomido/production.env}"

if [ ! -f "$ENV_FILE" ]; then
  echo "Berkas tidak ditemukan: $ENV_FILE" >&2
  echo "Jalankan ./setup.sh dulu." >&2
  exit 1
fi

echo "Berkas: $ENV_FILE"
while IFS='=' read -r kunci nilai || [ -n "$kunci" ]; do
  case "$kunci" in ''|'#'*) continue ;; esac
  if [ -n "${nilai:-}" ]; then
    printf '%-36s ADA    (%s karakter)\n' "$kunci" "${#nilai}"
  else
    printf '%-36s KOSONG\n' "$kunci"
  fi
done < "$ENV_FILE"
