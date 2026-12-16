"use client";

import React, { useState } from "react";
import { ClipboardCheck, AlertCircle } from "lucide-react";

export interface AssessmentQuestion {
  id: string;
  text: string;
  weight?: number;
  redFlag?: boolean;
}

export interface AssessmentBand {
  minScore: number;
  label: string;
  tone: "teal" | "yellow" | "crimson";
  summary: string;
}

export function SelfAssessment({
  title,
  disclaimer = "Alat refleksi ini bersifat edukatif dan BUKAN alat diagnosis medis. Untuk evaluasi klinis pasti, selalu konsultasikan ke dokter spesialis anak (Sp.A).",
  questions,
  bands,
}: {
  id?: string;
  title: string;
  disclaimer?: string;
  questions: AssessmentQuestion[];
  bands: AssessmentBand[];
}) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (qId: string) => {
    setSelected((prev) =>
      prev.includes(qId) ? prev.filter((x) => x !== qId) : [...prev, qId]
    );
  };

  const score = questions.reduce(
    (sum, q) => sum + (selected.includes(q.id) ? (q.weight ?? 1) : 0),
    0
  );
  const hasRedFlag = questions.some((q) => q.redFlag && selected.includes(q.id));

  const sortedBands = [...bands].sort((a, b) => b.minScore - a.minScore);
  const scoreBand =
    sortedBands.find((b) => score >= b.minScore) ?? sortedBands[sortedBands.length - 1];
  const crimsonBand = sortedBands.find((b) => b.tone === "crimson");
  const yellowBand = sortedBands.find((b) => b.tone === "yellow");

  let activeBand: AssessmentBand | undefined = scoreBand;
  if (hasRedFlag) {
    if (score >= 5 && crimsonBand) {
      activeBand = crimsonBand;
    } else if (scoreBand?.tone === "teal") {
      activeBand = yellowBand ?? crimsonBand ?? scoreBand;
    }
  }

  const toneStyle = {
    teal: "bg-[#D5F1E8] border border-[#12977A]/30 text-[#0F1A30]",
    yellow: "bg-[#FFF2C7] border border-[#FCBF10]/40 text-[#1A2744]",
    crimson: "bg-[#FDECEC] border border-[#D93B3B]/35 text-[#B82B2B]",
  }[activeBand?.tone ?? "teal"];

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex items-center gap-3 mb-2">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8EBF2] text-[#1A2744]">
          <ClipboardCheck className="h-5 w-5" />
        </span>
        <h4 className="font-display text-lg font-bold text-[#1A2744]">
          {title}
        </h4>
      </div>

      <p className="mb-4 flex items-start gap-2 rounded-2xl bg-[#F6F7F4] p-3.5 text-xs text-[#4A546B] leading-relaxed">
        <AlertCircle className="h-4 w-4 shrink-0 text-[#5B6B8F] mt-0.5" />
        <span>{disclaimer}</span>
      </p>

      <div className="space-y-2 mb-5">
        {questions.map((q) => {
          const on = selected.includes(q.id);
          return (
            <label
              key={q.id}
              className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-sm transition-colors ${
                on
                  ? "border-[#12977A] bg-[#D5F1E8]/45 font-medium text-[#1A2744]"
                  : "border-[#E7E5DD] bg-white hover:bg-[#F6F7F4]"
              }`}
            >
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(q.id)}
                className="mt-1 h-4 w-4 accent-[#12977A]"
              />
              <span>{q.text}</span>
            </label>
          );
        })}
      </div>

      {activeBand && (
        <div className={`rounded-2xl p-4 ${toneStyle}`}>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-display text-base font-bold">
              {activeBand.label}
            </span>
            <span className="rounded-full bg-white/80 px-3 py-0.5 text-xs font-bold tabular-nums text-[#1A2744]">
              Skor: {score}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-0!">{activeBand.summary}</p>
        </div>
      )}
    </section>
  );
}
