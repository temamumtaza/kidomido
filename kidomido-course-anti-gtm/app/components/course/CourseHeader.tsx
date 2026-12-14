"use client";

import React from "react";
import {useCourse} from "./CourseContext";
import { usePathname } from "next/navigation";
import {
  Compass,
  Wrench,
  Award,
  LayoutDashboard,
  PlayCircle,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/katalog", label: "Katalog", Icon: Compass, match: "catalog" as const },
  { href: "/dashboard", label: "Kelasku", Icon: LayoutDashboard, match: "dashboard" as const },
  { href: "/alat", label: "Alat Praktik", Icon: Wrench, match: "tools" as const },
  { href: "/sertifikat", label: "Sertifikat", Icon: Award, match: "certificate" as const },
];

export function CourseHeader({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const {plan}=useCourse()
  const menu=NAV_LINKS.filter(l=>l.match!=="tools"||plan==="cetak"||plan==="lengkap")

  const isNavActive = (match: "catalog" | "dashboard" | "tools" | "certificate") => {
    if (!pathname) return false;
    if (match === "catalog") {
      return (
        pathname === "/" ||
        (pathname.startsWith("/kelas/") &&
          !pathname.startsWith("/kelas/anti-gtm/alat") &&
          !pathname.startsWith("/kelas/anti-gtm/sumber") &&
          pathname.split("/").length <= 3)
      );
    }
    if (match === "dashboard") {
      return (
        pathname === "/dashboard" ||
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
    <header className="no-print sticky top-0 z-30 border-b border-[#E7E5DD] bg-white/95 backdrop-blur-md">
      <div
        className={`mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 ${
          compact ? "h-14 max-w-[1440px]" : "h-16 max-w-6xl"
        }`}
      >
        {/* Official Kidomido Lockup: K lettermark + live Fredoka wordmark + KELAS PARENTING */}
        <a
          href="/dashboard"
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

        {/* Desktop Nav — Clean 4-item multi-course global bar */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {menu.map(({ href, label, Icon, match }) => {
            const active = isNavActive(match);
            return (
              <a
                key={href}
                href={href}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 font-display text-sm font-semibold transition-colors no-underline ${
                  active
                    ? "bg-[#D5F1E8] text-[#0E7C64]"
                    : "text-[#4A546B] hover:bg-[#F6F7F4] hover:text-[#1A2744]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{match==="tools"&&plan==="cetak"?"Worksheet":label}</span>
              </a>
            );
          })}
        </nav>

        {/* Single Teal Primary CTA */}
        <div className="flex items-center gap-2">
          <a
            href="/dashboard"
            className="km-btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-sm no-underline"
          >
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            <span>Mulai belajar</span>
          </a>
        </div>
      </div>

      {/* Mobile Compact Nav Strip */}
      <nav
        aria-label="Navigasi cepat mobile"
        className="flex md:hidden items-center justify-around border-t border-[#EFEEE8] bg-white px-2 py-1"
      >
        {menu.map(({ href, label, Icon, match }) => {
          const active = isNavActive(match);
          return (
            <a
              key={href}
              href={href}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-2.5 text-[11px] font-display font-semibold no-underline ${
                active ? "text-[#0E7C64]" : "text-[#4A546B]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{match==="tools"&&plan==="cetak"?"Worksheet":label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
