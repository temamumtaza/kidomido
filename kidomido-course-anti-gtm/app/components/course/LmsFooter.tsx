import React from "react";
import { Mail } from "lucide-react";
import { getMarketingHref } from "@/lib/domains";
import { SUPPORT_EMAIL, getSupportEmailHref } from "@/lib/support";

export function LmsFooter() {
  return (
    <footer className="no-print mt-12 border-t border-[#E7E5DD] bg-white py-7 px-4 text-center text-xs text-[#4A546B]">
      <div className="mx-auto max-w-5xl space-y-2">
        <p className="font-display font-semibold text-[#1A2744]">
          Kidomido · Teman Parenting Ilmiah (@kidomido.id)
        </p>
        <p className="text-[#4A546B]">
          Butuh bantuan akun, kelas, atau pembayaran? Email ke{" "}
          <a
            href={getSupportEmailHref("Bantuan Ruang Belajar Kidomido")}
            className="inline-flex items-center gap-1 font-display font-semibold text-[#0E7C64] hover:underline"
          >
            <Mail className="h-3.5 w-3.5 inline" aria-hidden="true" />
            <span>{SUPPORT_EMAIL}</span>
          </a>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium text-[#5B6B8F] pt-1">
          <a
            href={getMarketingHref("/kontak")}
            className="hover:text-[#1A2744] no-underline"
          >
            Kontak &amp; Bantuan
          </a>
          <a
            href={getMarketingHref("/syarat-ketentuan")}
            className="hover:text-[#1A2744] no-underline"
          >
            Syarat &amp; Ketentuan
          </a>
          <a
            href={getMarketingHref("/kebijakan-privasi")}
            className="hover:text-[#1A2744] no-underline"
          >
            Kebijakan Privasi
          </a>
        </div>
      </div>
    </footer>
  );
}
