"use client";

import React, { useState } from "react";
import { Link2, ArrowRight } from "lucide-react";

const PRESETS = [
  {
    label: "Kentang → Wortel Panggang",
    steps: [
      { food: "Kentang goreng / wedges lembut", change: "Makanan yang sudah diterima (Accepted)" },
      { food: "Kentang panggang berbumbu ringan", change: "Ubah cara masak, bentuk tetap sama" },
      { food: "Ubi kuning panggang potongan stik", change: "Warna mendekati oranye, tekstur serupa" },
      { food: "Wortel panggang lembut potongan stik", change: "Makanan target (Target food)" },
    ],
  },
  {
    label: "Nugget Ayam → Ikan Kukus",
    steps: [
      { food: "Nugget ayam homemade", change: "Makanan yang sudah diterima (Accepted)" },
      { food: "Nugget campuran ayam & ikan kakap", change: "Perkenalkan aroma ikan secara halus" },
      { food: "Bola-bola ikan panggang / goreng lembut", change: "Rasa ikan makin dominan, bentuk tetap ramah" },
      { food: "Fillet ikan kukus saus kaldu gurih", change: "Makanan target (Target food)" },
    ],
  },
  {
    label: "Pisang → Alpukat",
    steps: [
      { food: "Pisang potong lembut", change: "Makanan yang sudah diterima (Accepted)" },
      { food: "Pisang tumbuk + sedikit alpukat", change: "Kenalkan rasa lemak lembut alpukat" },
      { food: "Alpukat tumbuk + taburan sedikit pisang", change: "Proporsi alpukat lebih besar" },
      { food: "Potongan alpukat segar matang", change: "Makanan target (Target food)" },
    ],
  },
];

export function FoodChainBuilder() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [accepted, setAccepted] = useState(PRESETS[0].steps[0].food);
  const [bridge1, setBridge1] = useState(PRESETS[0].steps[1].food);
  const [bridge2, setBridge2] = useState(PRESETS[0].steps[2].food);
  const [target, setTarget] = useState(PRESETS[0].steps[3].food);

  const loadPreset = (idx: number) => {
    setPresetIdx(idx);
    setAccepted(PRESETS[idx].steps[0].food);
    setBridge1(PRESETS[idx].steps[1].food);
    setBridge2(PRESETS[idx].steps[2].food);
    setTarget(PRESETS[idx].steps[3].food);
  };

  const chain = [
    { step: "Mulai (Diterima)", value: accepted, set: setAccepted, tone: "bg-[#D5F1E8] text-[#0E7C64]" },
    { step: "Jembatan 1 (Ubah 1 sifat)", value: bridge1, set: setBridge1, tone: "bg-[#FFF2C7] text-[#C99300]" },
    { step: "Jembatan 2 (Dekati target)", value: bridge2, set: setBridge2, tone: "bg-[#E8EBF2] text-[#45557A]" },
    { step: "Target Baru", value: target, set: setTarget, tone: "bg-[#1A2744] text-white" },
  ];

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
          <Link2 className="h-5 w-5" />
        </span>
        <div>
          <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            FOOD CHAINING BUILDER
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            Susun Jembatan dari Makanan Favorit ke Makanan Target
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {PRESETS.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            onClick={() => loadPreset(idx)}
            className={`min-h-[40px] rounded-full px-3.5 text-xs font-display font-semibold transition-colors ${
              presetIdx === idx
                ? "bg-[#1A2744] text-white"
                : "bg-[#F6F7F4] text-[#4A546B] hover:bg-[#E8EBF2]"
            }`}
          >
            Contoh: {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-4 items-stretch">
        {chain.map((node, idx) => (
          <div key={node.step} className="flex items-center gap-2">
            <div className="flex-1 rounded-2xl border border-[#E7E5DD] bg-[#F6F7F4]/60 p-3.5 h-full flex flex-col">
              <span
                className={`self-start rounded-full px-2.5 py-0.5 font-display text-[11px] font-semibold mb-2 ${node.tone}`}
              >
                {node.step}
              </span>
              <input
                type="text"
                value={node.value}
                onChange={(e) => node.set(e.target.value)}
                aria-label={node.step}
                className="w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-sm font-medium text-[#1A2744]"
              />
            </div>
            {idx < chain.length - 1 && (
              <ArrowRight
                className="hidden md:block h-4 w-4 shrink-0 text-[#5B6B8F]"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#4A546B] mb-0!">
        Prinsip kunci: Ubah <strong>satu sifat saja</strong> per langkah (rasa, tekstur, bentuk, atau suhu) dan sajikan berulang 8–10 kali tanpa paksaan sebelum pindah ke jembatan berikutnya.
      </p>
    </section>
  );
}
