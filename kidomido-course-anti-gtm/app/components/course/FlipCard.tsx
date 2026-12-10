"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";

export function FlipCard({
  front,
  back,
  frontLabel = "MITOS",
  backLabel = "FAKTA ILMIAH",
}: {
  front: string;
  back: string;
  frontLabel?: string;
  backLabel?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="my-5">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className={`w-full text-left rounded-2xl border-2 p-5 transition-all shadow-xs focus:outline-none focus:ring-2 focus:ring-[#4E9FE5] ${
          flipped
            ? "bg-[#D5F1E8]/60 border-[#12977A]"
            : "bg-[#FFE8DB]/55 border-[#E8935A] hover:border-[#C76428]"
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-bold tracking-wide ${
              flipped
                ? "bg-[#12977A] text-white"
                : "bg-[#C76428] text-white"
            }`}
          >
            {flipped ? backLabel : frontLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A2744]">
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{flipped ? "Lihat Mitos" : "Klik untuk Balik"}</span>
          </span>
        </div>

        <p className="font-display text-base sm:text-lg font-bold text-[#1A2744] leading-snug mb-0!">
          {flipped ? back : front}
        </p>
      </button>
    </div>
  );
}
