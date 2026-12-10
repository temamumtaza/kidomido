"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { PlayCircle, BookMarked } from "lucide-react";
import { findGlossaryEntry } from "@/lib/glossary-data";
import { useLessonContext } from "./LessonContext";

export function Glossary({
  term,
  children,
}: {
  term: string;
  children?: React.ReactNode;
}) {
  const entry = findGlossaryEntry(term);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const tipId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span ref={ref} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={tipId}
        onClick={() => setOpen((v) => !v)}
        className="inline font-medium text-[#0E7C64] underline decoration-dotted decoration-2 underline-offset-4 hover:text-[#1A2744] focus:outline-none focus:ring-2 focus:ring-[#2DC995] rounded"
      >
        {children ?? term}
      </button>

      {open && (
        <span
          id={tipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-40 mb-2 w-72 -translate-x-1/2 rounded-2xl border border-[#12977A]/30 bg-[#0D1629] p-3.5 text-left text-white shadow-xl"
        >
          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2DC995] mb-1">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{entry?.category ?? "Glosarium"}</span>
          </span>
          <span className="block font-display text-sm font-bold text-white mb-1">
            {entry?.term ?? term}
          </span>
          <span className="block text-xs leading-relaxed text-[#E6EEF8]">
            {entry?.shortDef ??
              "Istilah klinis/gizi yang dibahas lebih lanjut di glosarium KidoMido."}
          </span>
        </span>
      )}
    </span>
  );
}

function parseTimestamp(t: string): number {
  const parts = t.trim().split(":").map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return parts[0] ?? 0;
}

export function Timestamp({ t, label }: { t: string; label?: string }) {
  const ctx = useLessonContext();
  const seconds = parseTimestamp(t);

  return (
    <button
      type="button"
      onClick={() => ctx?.seekTo(seconds)}
      className="inline-flex items-center gap-1.5 rounded-full bg-[#1A2744] px-2.5 py-0.5 text-xs font-display font-bold tabular-nums text-[#F5C842] hover:bg-[#12977A] hover:text-white transition-colors align-baseline mx-0.5"
      title={`Lompat ke menit ${t} di video`}
    >
      <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label ? `${t} · ${label}` : t}</span>
    </button>
  );
}
