#!/usr/bin/env bash
# Cek akses SSH dan respons domain Kidomido.
set -uo pipefail

echo "== SSH kidomido-vps =="
if ssh -o BatchMode=yes -o ConnectTimeout=10 kidomido-vps 'echo ssh-ok; ls -d ~/kidomido 2>/dev/null || echo "direktori ~/kidomido belum ada"'; then
  :
else
  echo "SSH gagal. Periksa Tailscale aktif, atau coba: ssh kidomido-vps-publik"
fi

echo
echo "== https://kidomido.id =="
curl -sS -o /dev/null -w 'HTTP %{http_code}, redirect ke: %{redirect_url}\n' \
  --max-time 15 https://kidomido.id || echo "Domain belum menjawab dari aplikasi."
echo "Catatan: selama nameserver belum diganti dan aplikasi belum di-deploy,"
echo "hasil di atas memang belum menunjukkan aplikasi Kidomido."
