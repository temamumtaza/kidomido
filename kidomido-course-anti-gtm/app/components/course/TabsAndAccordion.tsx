"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({
  items,
  defaultId,
}: {
  items: TabItem[];
  defaultId?: string;
}) {
  const [active, setActive] = useState(defaultId ?? items[0]?.id ?? "");

  return (
    <div className="my-6 rounded-2xl border border-[#E7E4DA] bg-white overflow-hidden shadow-xs">
      <div
        role="tablist"
        className="flex flex-wrap gap-1.5 border-b border-[#E7E4DA] bg-[#F8F7F3] p-2"
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(item.id)}
              className={`rounded-xl px-4 py-2 text-sm font-display font-semibold transition-colors ${
                isActive
                  ? "bg-[#1A2744] text-white shadow-xs"
                  : "text-[#4A546B] hover:bg-white hover:text-[#1A2744]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="p-5 text-[0.96rem] leading-relaxed">
        {items.find((i) => i.id === active)?.content}
      </div>
    </div>
  );
}

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id ?? ""]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="my-6 space-y-2.5">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-[#E7E4DA] bg-white overflow-hidden shadow-xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1A2744] hover:bg-[#F8F7F3]/70 transition-colors"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#4A546B] transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E7E4DA] px-5 py-4 text-[0.95rem] text-[#1E2A45] leading-relaxed">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
