import React from "react";
import { ArrowRight } from "lucide-react";

export interface DiagramStep {
  title: string;
  detail?: string;
  tone?: "navy" | "teal" | "coral" | "blue" | "yellow" | "crimson";
}

const TONE_MAP: Record<NonNullable<DiagramStep["tone"]>, string> = {
  navy: "bg-[#1A2744] text-white border-[#1A2744]",
  teal: "bg-[#D5F1E8] text-[#0D1629] border-[#12977A]",
  coral: "bg-[#FFE8DB] text-[#0D1629] border-[#E8935A]",
  blue: "bg-[#E6F2FC] text-[#0D1629] border-[#4E9FE5]",
  yellow: "bg-[#FFF5D6] text-[#0D1629] border-[#F5C842]",
  crimson: "bg-[#FDECEC] text-[#9E2222] border-[#E5544B]",
};

export function Diagram({
  title,
  caption,
  steps,
  children,
}: {
  title: string;
  caption?: string;
  steps?: DiagramStep[];
  children?: React.ReactNode;
}) {
  return (
    <figure className="my-7 rounded-3xl border border-[#E7E4DA] bg-white p-5 sm:p-6 shadow-xs">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h4 className="font-display text-base sm:text-lg font-bold text-[#1A2744]">
          {title}
        </h4>
        <span className="rounded-full bg-[#F8F7F3] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#4A546B]">
          Diagram Visual
        </span>
      </div>

      {steps && steps.length > 0 ? (
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
          {steps.map((step, i) => (
            <React.Fragment key={`${step.title}-${i}`}>
              <div
                className={`flex-1 min-w-[140px] rounded-2xl border-2 p-3.5 ${
                  TONE_MAP[step.tone ?? "blue"]
                }`}
              >
                <div className="font-display text-sm font-bold leading-snug">
                  {step.title}
                </div>
                {step.detail && (
                  <p className="mt-1 text-xs opacity-90 leading-relaxed mb-0!">
                    {step.detail}
                  </p>
                )}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="flex justify-center sm:block text-[#4A546B]"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto flex justify-center py-2">{children}</div>
      )}

      {caption && (
        <figcaption className="mt-4 border-t border-[#E7E4DA] pt-3 text-xs text-[#4A546B] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
