import React from "react";
import { Quote as QuoteIcon } from "lucide-react";

export function Quote({
  by,
  source,
  year,
  children,
}: {
  by: string;
  source?: string;
  year?: string | number;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-6 rounded-2xl bg-[#1A2744] p-6 text-white shadow-md relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#2DC995]/20"
        aria-hidden="true"
      />
      <QuoteIcon className="h-7 w-7 text-[#F5C842] mb-3" aria-hidden="true" />
      <blockquote className="font-display text-lg sm:text-xl font-semibold leading-snug text-white mb-3 [&>p]:mb-0">
        {children}
      </blockquote>
      <figcaption className="text-xs sm:text-sm font-medium text-[#D5F1E8]">
        <span className="font-semibold text-white">{by}</span>
        {source ? `, ${source}` : ""}
        {year ? ` (${year})` : ""}
      </figcaption>
    </figure>
  );
}
