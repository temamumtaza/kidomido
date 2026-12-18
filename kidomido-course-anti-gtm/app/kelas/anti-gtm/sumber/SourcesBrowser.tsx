"use client";

import React, { useMemo, useState } from "react";
import { Search, ExternalLink, ShieldCheck } from "lucide-react";
import type { MasterSourceEntry } from "@/lib/mdx";

const EVIDENCE_TYPE_LABELS: Record<string, string> = {
  pedoman: "Pedoman Resmi",
  guideline: "Pedoman Resmi",
  systematic_review: "Tinjauan Sistematis",
  rct: "Uji Klinis (RCT)",
  kohort: "Studi Kohort",
  cohort: "Studi Kohort",
  observasional: "Studi Observasional",
  observational: "Studi Observasional",
  edukasi_klinis: "Edukasi Klinis",
  education: "Edukasi Resmi",
  review: "Tinjauan Klinis",
};

function formatEvidenceType(type: string): string {
  return EVIDENCE_TYPE_LABELS[type] ?? type.replace(/_/g, " ");
}

export function SourcesBrowser({ sources }: { sources: MasterSourceEntry[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sources.filter((s) => {
      const matchType = typeFilter === "all" || s.evidence_type === typeFilter;
      const matchQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.publisher.toLowerCase().includes(q) ||
        String(s.year).includes(q);
      return matchType && matchQuery;
    });
  }, [sources, query, typeFilter]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A91A3]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul pedoman, penulis, penerbit, atau tahun..."
            aria-label="Cari sumber ilmiah"
            className="w-full min-h-[48px] rounded-[14px] border border-[#E7E5DD] bg-white pl-10 pr-4 text-base text-[#1A2744] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#12977A]"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filter kekuatan bukti"
          className="min-h-[48px] rounded-[14px] border border-[#E7E5DD] bg-white px-4 font-display text-sm font-semibold text-[#1A2744]"
        >
          <option value="all">Semua jenis sumber</option>
          <option value="pedoman">Pedoman resmi</option>
          <option value="systematic_review">Tinjauan sistematis</option>
          <option value="rct">Uji acak terkontrol (RCT)</option>
          <option value="kohort">Studi kohort</option>
          <option value="observasional">Studi observasional</option>
          <option value="edukasi_klinis">Edukasi klinis</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="km-card p-8 text-center">
          <img
            src="/brand/illo-blocks.svg"
            alt=""
            className="mx-auto h-24 w-24 mb-3"
          />
          <p className="font-display text-base font-bold text-[#1A2744] mb-1">
            {sources.length === 0
              ? "Daftar pustaka belum tersedia saat ini"
              : "Tidak ada sumber yang cocok dengan kata kunci tersebut"}
          </p>
          <p className="text-xs text-[#4A546B]">
            Setiap sumber yang muncul di halaman ini wajib melewati verifikasi langsung URL, angka, dan metodologi aslinya.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((s) => (
            <article key={s.id} className="km-card p-5">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                {s.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D5F1E8] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#0E7C64]">
                    <ShieldCheck className="h-3 w-3" />
                    Terverifikasi
                  </span>
                )}
                {s.evidence_type && (
                  <span className="rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#45557A]">
                    {formatEvidenceType(s.evidence_type)}
                  </span>
                )}
                {s.lessons.length > 0 && (
                  <span className="rounded-full bg-[#FFF2C7] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#C99300]">
                    Lesson {s.lessons.join(", ")}
                  </span>
                )}
              </div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[#1A2744] mb-1">
                {s.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A546B] mb-2">
                {s.publisher} ({s.year})
                {s.accessed ? ` · Diakses ${s.accessed}` : ""}
              </p>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0E7C64] hover:underline"
              >
                <span>Buka tautan sumber asli</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
