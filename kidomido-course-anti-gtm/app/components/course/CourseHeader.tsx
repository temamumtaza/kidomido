"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Award,
  LayoutDashboard,
  LogIn,
  LogOut,
  Wrench,
} from "lucide-react";
import { useCourse } from "./CourseContext";
import { getLmsHref, getMarketingHref } from "@/lib/domains";

export type HeaderVariant = "landing-main" | "landing-product" | "auth" | "lms";

export function CourseHeader({
  compact = false,
  variant = "lms",
  sticky,
}: {
  compact?: boolean;
  variant?: HeaderVariant;
  sticky?: boolean;
}) {
  const pathname = usePathname();
  const { authUser, logout } = useCourse();

  const isLms = variant === "lms";
  const isSticky = sticky ?? (variant !== "landing-main" && variant !== "landing-product");
  const logoHref = isLms ? "/dashboard" : getMarketingHref("/");

  const lmsNavLinks = [
    { href: "/dashboard", label: "Kelasku", Icon: LayoutDashboard, match: "dashboard" as const },
    { href: "/alat", label: "Alat Praktik", Icon: Wrench, match: "tools" as const },
    { href: "/sertifikat", label: "Sertifikat", Icon: Award, match: "certificate" as const },
  ];

  const isNavActive = (match: "dashboard" | "tools" | "certificate") => {
    if (!pathname) return false;
    if (match === "dashboard") {
      return (
        pathname === "/dashboard" ||
        pathname.startsWith("/belajar/") ||
        pathname.startsWith("/kelas/anti-gtm/sumber") ||
        pathname.startsWith("/kelas/anti-gtm/modul-") ||
        pathname.startsWith("/kelas/anti-gtm/penutup")
      );
    }
    if (match === "tools") {
      return pathname === "/alat" || pathname.endsWith("/alat");
    }
    return pathname === "/sertifikat" || pathname.startsWith("/sertifikat/");
  };

  return (
    <header
      className={`no-print border-b border-[#E7E5DD] bg-white/95 backdrop-blur-md ${
        isSticky ? "sticky top-0 z-30" : "relative z-20"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 ${
          compact ? "h-14 max-w-[1440px]" : "h-16 max-w-6xl"
        }`}
      >
        {/* Official Kidomido Lockup: static brand mark on product LP (no Home exit link for Paid Ads) */}
        {variant === "landing-product" ? (
          <div className="flex items-center gap-2.5 select-none">
            <img
              src="/brand/logo-mark.svg"
              alt="Logo Kidomido"
              className="h-9 w-9 shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-[#1A2744]">
                Kidomido
              </span>
              <span className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-[#5B6B8F] mt-0.5">
                KELAS PARENTING
              </span>
            </span>
          </div>
        ) : (
          <a
            href={logoHref}
            className="flex items-center gap-2.5 no-underline focus:outline-none focus:ring-2 focus:ring-[#12977A] rounded-xl"
          >
            <img
              src="/brand/logo-mark.svg"
              alt="Logo Kidomido"
              className="h-9 w-9 shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-[#1A2744]">
                Kidomido
              </span>
              <span className="font-display text-[9px] font-semibold uppercase tracking-[0.18em] text-[#5B6B8F] mt-0.5">
                KELAS PARENTING
              </span>
            </span>
          </a>
        )}

        {/* Desktop Nav — ONLY rendered inside LMS */}
        {isLms && (
          <nav aria-label="Navigasi ruang belajar" className="hidden md:flex items-center gap-1">
            {lmsNavLinks.map(({ href, label, Icon, match }) => {
              const active = isNavActive(match);
              return (
                <a
                  key={label}
                  href={href}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 font-display text-sm font-semibold transition-colors no-underline ${
                    active
                      ? "bg-[#D5F1E8] text-[#0E7C64]"
                      : "text-[#4A546B] hover:bg-[#F6F7F4] hover:text-[#1A2744]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>
        )}

        {/* Right Header Action by Surface */}
        {variant === "landing-main" && (
          <div className="flex items-center">
            <a
              href={getLmsHref("/login")}
              className="km-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-sm no-underline"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Masuk</span>
            </a>
          </div>
        )}

        {variant === "landing-product" && <div aria-hidden="true" />}

        {variant === "auth" && (
          <div className="flex items-center">
            <a
              href={getMarketingHref("/")}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-3.5 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#E8EBF2] transition-colors no-underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </a>
          </div>
        )}

        {isLms && (
          <div className="flex items-center gap-2">
            {authUser ? (
              <button
                type="button"
                onClick={() => void logout()}
                title={`Keluar (${authUser.email})`}
                aria-label="Keluar dari akun member"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-white px-3.5 font-display text-xs font-semibold text-[#5B6B8F] hover:bg-[#F6F7F4] hover:text-[#1A2744] transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            ) : (
              <a
                href="/login"
                className="km-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-sm no-underline"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Masuk</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Mobile Compact Nav Strip — ONLY rendered inside LMS */}
      {isLms && (
        <nav
          aria-label="Navigasi cepat mobile"
          className="flex md:hidden items-center justify-around border-t border-[#EFEEE8] bg-white px-2 py-1"
        >
          {lmsNavLinks.map(({ href, label, Icon, match }) => {
            const active = isNavActive(match);
            return (
              <a
                key={label}
                href={href}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 text-[11px] font-display font-semibold no-underline ${
                  active ? "text-[#0E7C64]" : "text-[#4A546B]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
