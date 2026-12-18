"use client";

import React, { useState } from "react";
import { MessageCircleQuestion, CheckCircle2, Info } from "lucide-react";

export interface CaseChoice {
  label: string;
  outcome: string;
  feedback: string;
  isRecommended?: boolean;
}

export function CaseStudy({
  title = "Studi Kasus: Apa yang Bunda dan Ayah lakukan?",
  scenario,
  choices,
}: {
  title?: string;
  scenario: string;
  choices: CaseChoice[];
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked !== null ? choices[picked] : null;

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex items-center gap-3 mb-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8EBF2] text-[#45557A]">
          <MessageCircleQuestion className="h-5 w-5" />
        </span>
        <div>
          <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B8F]">
            SIMULASI KEPUTUSAN
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            {title}
          </h4>
        </div>
      </div>

      <p className="rounded-2xl bg-[#F6F7F4] p-4 text-sm sm:text-[0.96rem] text-[#1A2744] leading-relaxed mb-4">
        {scenario}
      </p>

      <div className="grid gap-2.5">
        {choices.map((c, idx) => {
          const active = picked === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setPicked(idx)}
              className={`min-h-[48px] rounded-2xl border-2 px-4 py-3.5 text-left text-sm transition-all ${
                active
                  ? c.isRecommended
                    ? "border-[#12977A] bg-[#D5F1E8]/55 text-[#0F1A30] font-semibold"
                    : "border-[#FCBF10] bg-[#FFF2C7]/75 text-[#1A2744] font-semibold"
                  : "border-[#E7E5DD] bg-white hover:border-[#5B6B8F] text-[#1A2744]"
              }`}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1A2744] text-xs font-bold text-white mr-2.5">
                {String.fromCharCode(65 + idx)}
              </span>
              {c.label}
            </button>
          );
        })}
      </div>

      {current && (
        <div
          className={`mt-4 rounded-2xl border p-4 ${
            current.isRecommended
              ? "border-[#12977A]/30 bg-[#D5F1E8]/60"
              : "border-[#FCBF10]/40 bg-[#FFF2C7]/80"
          }`}
        >
          <div className="flex items-center gap-2 font-display text-sm font-bold text-[#1A2744] mb-1">
            {current.isRecommended ? (
              <CheckCircle2 className="h-4 w-4 text-[#0E7C64]" />
            ) : (
              <Info className="h-4 w-4 text-[#C99300]" />
            )}
            <span>{current.outcome}</span>
          </div>
          <p className="text-sm text-[#1A2744]/90 leading-relaxed mb-0!">
            {current.feedback}
          </p>
        </div>
      )}
    </section>
  );
}
