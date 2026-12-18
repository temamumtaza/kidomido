"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  Flame,
  MessageCircle,
  ShieldCheck,
  Unlock,
} from "lucide-react";

import { getWhatsAppSupportUrl } from "@/lib/support";

interface CountdownParts {
  hours: string;
  minutes: string;
  seconds: string;
  ready: boolean;
}

const STORAGE_KEY = "kidomido_promo_deadline_v1";
// 2 hours 47 minutes 18 seconds evergreen promo window when no fixed ISO deadline is configured
const EVERGREEN_WINDOW_MS = (2 * 3600 + 47 * 60 + 18) * 1000;

function computeParts(targetMs: number, nowMs: number): CountdownParts {
  const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const h = Math.floor(diffSec / 3600);
  const m = Math.floor((diffSec % 3600) / 60);
  const s = diffSec % 60;
  return {
    hours: String(h).padStart(2, "0"),
    minutes: String(m).padStart(2, "0"),
    seconds: String(s).padStart(2, "0"),
    ready: true,
  };
}

export function usePromoCountdown(): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>({
    hours: "02",
    minutes: "47",
    seconds: "18",
    ready: false,
  });

  useEffect(() => {
    const envIso = (process.env.NEXT_PUBLIC_PROMO_END_ISO || "").trim();
    const parsedEnv = envIso ? Date.parse(envIso) : NaN;

    const getTarget = (): number => {
      const now = Date.now();
      if (!Number.isNaN(parsedEnv) && parsedEnv > now) {
        return parsedEnv;
      }
      try {
        const saved = Number(window.sessionStorage.getItem(STORAGE_KEY) || "0");
        if (saved > now + 60_000) {
          return saved;
        }
        const next = now + EVERGREEN_WINDOW_MS;
        window.sessionStorage.setItem(STORAGE_KEY, String(next));
        return next;
      } catch {
        return now + EVERGREEN_WINDOW_MS;
      }
    };

    let target = getTarget();
    setParts(computeParts(target, Date.now()));

    const timer = window.setInterval(() => {
      const now = Date.now();
      if (target <= now) {
        if (!Number.isNaN(parsedEnv)) {
          setParts({ hours: "00", minutes: "00", seconds: "00", ready: true });
          return;
        }
        target = now + EVERGREEN_WINDOW_MS;
        try {
          window.sessionStorage.setItem(STORAGE_KEY, String(target));
        } catch {
          // ignore storage errors
        }
      }
      setParts(computeParts(target, now));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return parts;
}

export function PromoAnnouncementBar({
  href = "#paket",
  ctaLabel = "Lihat Paket Anti-GTM",
  message = "Promo Harga Perdana Anti-GTM: Hemat s.d. 57% (Mulai Rp 109.000)",
  sticky = true,
}: {
  href?: string;
  ctaLabel?: string;
  message?: string;
  sticky?: boolean;
}) {
  const { hours, minutes, seconds } = usePromoCountdown();

  return (
    <div
      className={`no-print bg-[#1A2744]/95 backdrop-blur-md text-white border-b border-white/15 ${
        sticky ? "sticky top-0 z-40 shadow-[0_6px_20px_rgba(26,39,68,0.18)]" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1.5 text-xs">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5757] px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-white shrink-0">
            <Flame className="h-3 w-3" aria-hidden="true" />
            <span>PROMO PERDANA</span>
          </span>
          <span className="font-medium text-[#E8EBF2] leading-snug">
            {message}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#FCBF10] font-display font-semibold">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xs:inline">Berakhir dalam</span>
            <span
              className="inline-flex items-center gap-0.5 tabular-nums font-bold text-white"
              aria-label={`Promo berakhir dalam ${hours} jam ${minutes} menit ${seconds} detik`}
            >
              <span className="rounded bg-white/15 px-1.5 py-0.5">{hours}</span>
              <span>:</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5">{minutes}</span>
              <span>:</span>
              <span className="rounded bg-white/15 px-1.5 py-0.5">{seconds}</span>
            </span>
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1 rounded-full bg-[#FCBF10] px-3 py-1 font-display text-[11px] font-bold text-[#1A2744] hover:bg-[#ffd047] transition-colors no-underline"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function InlinePromoTimer({ label = "Harga promo rilis perdana berakhir dalam" }: { label?: string }) {
  const { hours, minutes, seconds } = usePromoCountdown();

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[#FF5757]/25 bg-[#FFE4E0]/70 px-4 py-2.5 text-xs">
      <span className="inline-flex items-center gap-1.5 font-display font-bold text-[#C9332B]">
        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}:</span>
      </span>
      <span className="inline-flex items-center gap-1 font-display font-bold tabular-nums text-white">
        <span className="rounded-lg bg-[#1A2744] px-2 py-1">{hours}j</span>
        <span className="text-[#1A2744]">:</span>
        <span className="rounded-lg bg-[#1A2744] px-2 py-1">{minutes}m</span>
        <span className="text-[#1A2744]">:</span>
        <span className="rounded-lg bg-[#FF5757] px-2 py-1">{seconds}d</span>
      </span>
    </div>
  );
}

export function WhatsAppHelpButton({
  message,
  label = "Tanya Admin via WhatsApp",
  variant = "outline",
  className = "",
}: {
  message?: string;
  label?: string;
  variant?: "outline" | "soft" | "dark";
  className?: string;
}) {
  const styles =
    variant === "dark"
      ? "border border-white/25 bg-white/10 text-white hover:bg-white/20"
      : variant === "soft"
        ? "bg-[#D5F1E8] text-[#0E7C64] hover:bg-[#12977A] hover:text-white border border-[#12977A]/25"
        : "border border-[#E7E5DD] bg-white text-[#1A2744] hover:border-[#12977A]/40 hover:bg-[#F6F7F4]";

  return (
    <a
      href={getWhatsAppSupportUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 font-display text-xs sm:text-sm font-semibold transition-colors no-underline ${styles} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function StickyOfferBar({
  basicAmount,
  extraAmount,
  originalExtraAmount = 299_000,
  onOpenCheckout,
}: {
  basicAmount: number;
  extraAmount: number;
  originalExtraAmount?: number;
  onOpenCheckout: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 440);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Penawaran cepat Kursus Anti-GTM"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E5DD] bg-white/95 backdrop-blur-md shadow-[0_-8px_28px_rgba(26,39,68,0.12)]"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#FFE4E0] px-2 py-0.5 font-display text-[10px] font-bold text-[#C9332B]">
              HEMAT 57%
            </span>
            <span className="font-display text-xs sm:text-sm font-bold text-[#1A2744] truncate">
              Kursus Anti-GTM
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
            <span className="font-display text-sm sm:text-base font-bold tabular-nums text-[#0E7C64]">
              Mulai Rp {basicAmount.toLocaleString("id-ID")}
            </span>
            <span className="text-[11px] text-[#8A91A3] line-through tabular-nums">
              Rp {originalExtraAmount.toLocaleString("id-ID")}
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-[#5B6B8F]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#12977A]" aria-hidden="true" />
              <span>Lengkap + Tools Rp {extraAmount.toLocaleString("id-ID")} · Garansi 7 Hari</span>
            </span>
          </div>
        </div>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCheckout}
            className="km-btn-primary inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 sm:px-5 text-xs sm:text-sm cursor-pointer"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
            <span>Ambil Paket Lengkap</span>
          </button>
        </div>
      </div>
    </div>
  );
}
