"use client";

import React, { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useCourse } from "./CourseContext";

export interface ChecklistItem {
  id: string;
  label: string;
  hint?: string;
}

export function Checklist({
  id,
  title = "Coba di Rumah",
  items,
  persist = true,
}: {
  id: string;
  title?: string;
  items: ChecklistItem[];
  persist?: boolean;
}) {
  const { state, toggleChecklistItem, resetChecklist } = useCourse();
  const [localChecked, setLocalChecked] = useState<string[]>([]);

  const checked = persist ? (state.checklists[id] ?? []) : localChecked;

  const handleToggle = (itemId: string) => {
    if (persist) {
      toggleChecklistItem(id, itemId);
    } else {
      setLocalChecked((prev) =>
        prev.includes(itemId)
          ? prev.filter((x) => x !== itemId)
          : [...prev, itemId]
      );
    }
  };

  const handleReset = () => {
    if (persist) resetChecklist(id);
    else setLocalChecked([]);
  };

  const done = items.filter((i) => checked.includes(i.id)).length;
  const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;

  return (
    <section className="my-6 rounded-3xl border border-[#12977A]/30 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <span className="inline-flex rounded-full bg-[#D5F1E8] px-3 py-0.5 text-[11px] font-bold text-[#0E7C64] mb-1">
            CHECKLIST PRAKTIK {persist ? "· TERSIMPAN OTOMATIS" : ""}
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            {title}
          </h4>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold tabular-nums text-[#0E7C64]">
            {done}/{items.length} ({pct}%)
          </span>
          {done > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-full bg-[#F8F7F3] px-2.5 py-1 text-xs font-medium text-[#4A546B] hover:text-[#1A2744]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#EDEBE3]">
        <div
          className="h-full rounded-full bg-[#12977A] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="space-y-2.5 ml-0! list-none! pl-0!">
        {items.map((item) => {
          const isChecked = checked.includes(item.id);
          return (
            <li key={item.id} className="mb-0!">
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => handleToggle(item.id)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  isChecked
                    ? "border-[#12977A]/50 bg-[#D5F1E8]/45"
                    : "border-[#E7E4DA] bg-[#F8F7F3]/50 hover:border-[#12977A]/40"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                    isChecked
                      ? "border-[#12977A] bg-[#12977A] text-white"
                      : "border-[#1A2744]/35 bg-white"
                  }`}
                >
                  {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-sm font-medium ${
                      isChecked
                        ? "text-[#0E7C64] line-through"
                        : "text-[#1A2744]"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.hint && (
                    <span className="block text-xs text-[#4A546B] mt-0.5">
                      {item.hint}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
