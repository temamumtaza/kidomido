#!/usr/bin/env python3
"""Sinkronkan env Kidomido dari Mac ke aplikasi Coolify.

Tanpa argumen: dry-run, hanya menampilkan nama variabel yang akan dikirim.
--apply   : benar-benar mengirim lewat API Coolify.
--deploy  : setelah --apply, picu deploy aplikasi.
--env PATH: berkas env lain (default ~/.config/kidomido/production.env).

Nilai kredensial tidak pernah dicetak. Variabel COOLIFY_* khusus Mac dan
tidak disinkronkan. Variabel kosong dilewati agar tidak menimpa env yang
sudah terpasang di Coolify.
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.request

# Cloudflare di depan Coolify memblokir user-agent script (Error 1010).
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
)


def baca_env(path):
    hasil = {}
    with open(path, encoding="utf-8") as berkas:
        for baris in berkas:
            baris = baris.strip()
            if not baris or baris.startswith("#") or "=" not in baris:
                continue
            kunci, nilai = baris.split("=", 1)
            hasil[kunci.strip()] = nilai.strip().strip('"').strip("'")
    return hasil


def panggil(metode, url, token, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    permintaan = urllib.request.Request(url, data=data, method=metode)
    permintaan.add_header("Authorization", f"Bearer {token}")
    permintaan.add_header("User-Agent", USER_AGENT)
    permintaan.add_header("Accept", "application/json")
    if data is not None:
        permintaan.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(permintaan, timeout=30) as respons:
            return respons.status, respons.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as galat:
        return galat.code, galat.read().decode("utf-8", "replace")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="kirim ke Coolify")
    parser.add_argument("--deploy", action="store_true", help="picu deploy setelah sinkron")
    parser.add_argument(
        "--env",
        default=os.path.expanduser("~/.config/kidomido/production.env"),
        help="path berkas env",
    )
    args = parser.parse_args()

    if not os.path.isfile(args.env):
        print(f"Berkas tidak ditemukan: {args.env}. Jalankan ./setup.sh dulu.", file=sys.stderr)
        return 1

    env = baca_env(args.env)
    url_dasar = env.get("COOLIFY_URL", "").rstrip("/")
    app_uuid = env.get("COOLIFY_APP_UUID", "")
    token = env.get("COOLIFY_API_TOKEN", "")

    kirim = {
        kunci: nilai
        for kunci, nilai in env.items()
        if nilai and not kunci.startswith("COOLIFY_")
    }
    kosong = [k for k, v in env.items() if not v and not k.startswith("COOLIFY_")]

    print(f"Aplikasi Coolify: {app_uuid or '(COOLIFY_APP_UUID kosong)'}")
    print(f"Akan disinkronkan ({len(kirim)}): {', '.join(sorted(kirim)) or '-'}")
    print(f"Dilewati karena kosong ({len(kosong)}): {', '.join(sorted(kosong)) or '-'}")

    if not args.apply:
        print("\nDry-run. Tambahkan --apply untuk mengirim.")
        return 0

    if not url_dasar or not app_uuid or not token:
        print(
            "COOLIFY_URL, COOLIFY_APP_UUID, dan COOLIFY_API_TOKEN harus terisi "
            f"di {args.env} sebelum --apply.",
            file=sys.stderr,
        )
        return 1

    gagal = []
    for kunci in sorted(kirim):
        payload = {"key": kunci, "value": kirim[kunci], "is_preview": False}
        status, _ = panggil(
            "PATCH", f"{url_dasar}/api/v1/applications/{app_uuid}/envs", token, payload
        )
        if status == 404:  # belum ada, buat baru
            status, _ = panggil(
                "POST", f"{url_dasar}/api/v1/applications/{app_uuid}/envs", token, payload
            )
        if 200 <= status < 300:
            print(f"OK    {kunci}")
        else:
            print(f"GAGAL {kunci} (HTTP {status})")
            gagal.append(kunci)

    if gagal:
        print(f"\n{len(gagal)} variabel gagal. Periksa token dan izinnya di Coolify.", file=sys.stderr)
        return 1

    if args.deploy:
        status, _ = panggil(
            "GET", f"{url_dasar}/api/v1/deploy?uuid={app_uuid}&force=false", token
        )
        print(f"Deploy dipicu: HTTP {status}")
        return 0 if 200 <= status < 300 else 1

    print("\nSelesai. Env baru berlaku setelah aplikasi di-deploy ulang.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
