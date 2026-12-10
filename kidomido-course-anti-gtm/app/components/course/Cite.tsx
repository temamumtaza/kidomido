"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ExternalLink, BookOpenCheck, X } from "lucide-react";
import { useLessonContext } from "./LessonContext";

const EVIDENCE_LABEL: Record<string, string> = {
  pedoman: "Pedoman Resmi",
  systematic_review: "Tinjauan Sistematis",
  rct: "Uji Acak Terkontrol (RCT)",
  kohort: "Studi Kohort",
  observasional: "Studi Observasional",
  edukasi_klinis: "Edukasi Klinis",
};

export function Cite({ id, label }: { id: string; label?: string }) {
  const ctx = useLessonContext();
  const source = ctx?.getSource(id);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const popId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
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

  const idx = ctx ? ctx.sources.findIndex((s) => s.id === id) + 1 : 0;
  const chipLabel =
    label ??
    (source
      ? `${source.publisher.split("(")[0].trim().slice(0, 18)}, ${source.year}`
      : idx > 0
        ? `[${idx}]`
        : `[${id}]`);

  return (
    <span ref={ref} className="relative inline-block align-baseline mx-0.5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-full bg-[#E6F2FC] px-2 py-0.5 text-xs font-semibold text-[#1D6FB8] hover:bg-[#1D6FB8] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#4E9FE5]"
      >
        <BookOpenCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{chipLabel}</span>
      </button>

      {open && (
        <span
          id={popId}
          role="dialog"
          aria-label="Detail sumber sitasi"
          className="absolute bottom-full left-1/2 z-40 mb-2 w-72 sm:w-80 -translate-x-1/2 rounded-2xl border border-[#E7E4DA] bg-white p-4 text-left shadow-xl"
        >
          <span className="flex items-start justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center rounded-full bg-[#E6F2FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D6FB8]">
              {source?.evidence_type
                ? EVIDENCE_LABEL[source.evidence_type] ?? "Sumber Ilmiah"
                : "Sumber Ilmiah"}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup popover sumber"
              className="rounded-lg p-0.5 text-[#4A546B] hover:bg-[#F8F7F3]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </span>

          {source ? (
            <>
              <span className="block font-display text-sm font-bold text-[#1A2744] leading-snug mb-1">
                {source.title}
              </span>
              <span className="block text-xs text-[#4A546B] mb-2.5">
                {source.publisher} ({source.year})
                {source.verified ? " · Terverifikasi" : " · Perlu Verifikasi"}
              </span>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D6FB8] hover:underline"
              >
                <span>Buka sumber asli</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </>
          ) : (
            <span className="block text-xs text-[#4A546B]">
              ID sumber <code>{id}</code> belum terdaftar di frontmatter lesson ini.
            </span>
          )}
        </span>
      )}
    </span>
  );
}
