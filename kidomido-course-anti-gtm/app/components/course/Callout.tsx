import React from "react";
import {
  Info,
  Lightbulb,
  AlertTriangle,
  ShieldAlert,
  Stethoscope,
  FileWarning,
  HeartHandshake,
} from "lucide-react";

export type CalloutType =
  | "info"
  | "tip"
  | "warning"
  | "danger"
  | "doctor"
  | "disclaimer"
  | "story";

/**
 * Follows Kidomido Master Design System v1.1 "Teal Kalem":
 * Rounded surface with soft navy shadow & 100-tint circular icon chip, without left-border stripes.
 */
const STYLES: Record<
  CalloutType,
  {
    wrapper: string;
    chip: string;
    title: string;
    defaultTitle: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  info: {
    wrapper: "bg-[#E8EBF2]/75 border-[#5B6B8F]/20 text-[#1A2744]",
    chip: "bg-white text-[#45557A] shadow-xs",
    title: "text-[#1A2744]",
    defaultTitle: "Catatan ilmiah",
    Icon: Info,
  },
  tip: {
    wrapper: "bg-[#D5F1E8]/75 border-[#12977A]/20 text-[#1A2744]",
    chip: "bg-white text-[#0E7C64] shadow-xs",
    title: "text-[#0F1A30]",
    defaultTitle: "Coba di rumah",
    Icon: Lightbulb,
  },
  warning: {
    wrapper: "bg-[#FFF2C7]/85 border-[#FCBF10]/35 text-[#1A2744]",
    chip: "bg-white text-[#C99300] shadow-xs",
    title: "text-[#1A2744]",
    defaultTitle: "Perlu diperhatikan",
    Icon: AlertTriangle,
  },
  danger: {
    wrapper: "bg-[#FDECEC] border-[#D93B3B]/30 text-[#1A2744]",
    chip: "bg-[#D93B3B] text-white shadow-xs",
    title: "text-[#B82B2B]",
    defaultTitle: "Tanda bahaya",
    Icon: ShieldAlert,
  },
  doctor: {
    wrapper: "bg-[#FDECEC] border-[#D93B3B]/40 text-[#1A2744]",
    chip: "bg-[#D93B3B] text-white shadow-xs",
    title: "text-[#B82B2B]",
    defaultTitle: "Kapan harus ke dokter?",
    Icon: Stethoscope,
  },
  disclaimer: {
    wrapper: "bg-white border-[#E7E5DD] text-[#1A2744]",
    chip: "bg-[#E8EBF2] text-[#1A2744]",
    title: "text-[#1A2744]",
    defaultTitle: "Catatan medis penting",
    Icon: FileWarning,
  },
  story: {
    wrapper: "bg-[#FFF2C7]/55 border-[#FCBF10]/30 text-[#1A2744]",
    chip: "bg-white text-[#E5483F] shadow-xs",
    title: "text-[#1A2744]",
    defaultTitle: "Realitas di meja makan",
    Icon: HeartHandshake,
  },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  const cfg = STYLES[type] ?? STYLES.info;
  const Icon = cfg.Icon;

  return (
    <aside
      role={type === "doctor" || type === "danger" ? "alert" : "note"}
      className={`my-6 rounded-[20px] border p-5 shadow-[0_2px_8px_rgba(26,39,68,0.06)] ${cfg.wrapper}`}
    >
      <div className="flex items-start gap-4">
        <span
          className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${cfg.chip}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className={`font-display text-base font-bold mb-1.5 ${cfg.title}`}>
            {title ?? cfg.defaultTitle}
          </p>
          <div className="text-[0.95rem] text-[#1A2744]/90 leading-relaxed [&>p:last-child]:mb-0 [&>ul:last-child]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
