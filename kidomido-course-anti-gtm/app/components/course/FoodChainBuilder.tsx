"use client";

import React, { useEffect, useState } from "react";
import { Link2, ArrowRight } from "lucide-react";

const STORAGE_KEY = "kidomido_food_chain_v1";

const PRESETS = [
  {
    label: "Tahu Goreng → Pepes Ikan Lembut",
    steps: [
      { food: "Tahu goreng potong dadu lembut", change: "Makanan diterima (Accepted)" },
      { food: "Tahu kukus lembut bumbu bawang", change: "Ubah cara masak (goreng → kukus), bentuk tetap" },
      { food: "Tahu kukus telur campur ikan halus", change: "Kenalkan aroma ikan halus, tekstur lembut tetap" },
      { food: "Pepes ikan lembut tanpa duri", change: "Target baru: protein ikan yang sudah familier" },
    ],
  },
  {
    label: "Kentang → Wortel Panggang",
    steps: [
      { food: "Kentang goreng / wedges lembut", change: "Makanan diterima (Accepted)" },
      { food: "Kentang panggang berbumbu ringan", change: "Ubah cara masak, bahan & bentuk tetap sama" },
      { food: "Ubi kuning panggang potongan stik", change: "Warna mendekati oranye, tekstur stik serupa" },
      { food: "Wortel panggang lembut potongan stik", change: "Target baru: warna & bentuk sudah familier" },
    ],
  },
  {
    label: "Pisang → Alpukat",
    steps: [
      { food: "Pisang matang potong lembut", change: "Makanan diterima (Accepted)" },
      { food: "Pisang tumbuk + sedikit alpukat", change: "Kenalkan rasa lemak lembut alpukat tipis" },
      { food: "Alpukat tumbuk + taburan sedikit pisang", change: "Proporsi alpukat lebih besar, tekstur tetap" },
      { food: "Potongan alpukat segar matang", change: "Target baru: rasa & tekstur sudah dikenal" },
    ],
  },
];

const CUSTOM_STEP_HINTS = [
  "Titik awal makanan favorit yang sudah diterima anak",
  "Ubah 1 sifat saja: cara masak, bentuk, bumbu, atau suhu",
  "Dekatkan rasa, warna, atau tekstur menuju makanan target",
  "Makanan target yang dikenalkan bertahap tanpa paksaan",
] as const;

export function FoodChainBuilder() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [accepted, setAccepted] = useState(PRESETS[0].steps[0].food);
  const [bridge1, setBridge1] = useState(PRESETS[0].steps[1].food);
  const [bridge2, setBridge2] = useState(PRESETS[0].steps[2].food);
  const [target, setTarget] = useState(PRESETS[0].steps[3].food);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (
          parsed &&
          typeof parsed === "object" &&
          "steps" in parsed &&
          Array.isArray((parsed as { steps: unknown }).steps)
        ) {
          const obj = parsed as { presetIdx?: unknown; steps: unknown[] };
          if (
            obj.steps.length === 4 &&
            obj.steps.every((s): s is string => typeof s === "string")
          ) {
            const validIdx =
              typeof obj.presetIdx === "number" &&
              obj.presetIdx >= 0 &&
              obj.presetIdx < PRESETS.length
                ? obj.presetIdx
                : 0;
            setPresetIdx(validIdx);
            setAccepted(obj.steps[0]);
            setBridge1(obj.steps[1]);
            setBridge2(obj.steps[2]);
            setTarget(obj.steps[3]);
          }
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          presetIdx,
          steps: [accepted, bridge1, bridge2, target],
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [hydrated, presetIdx, accepted, bridge1, bridge2, target]);

  const loadPreset = (idx: number) => {
    setPresetIdx(idx);
    setAccepted(PRESETS[idx].steps[0].food);
    setBridge1(PRESETS[idx].steps[1].food);
    setBridge2(PRESETS[idx].steps[2].food);
    setTarget(PRESETS[idx].steps[3].food);
  };

  const activePreset = PRESETS[presetIdx] ?? PRESETS[0];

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
            FOOD CHAINING BUILDER · TERSIMPAN DI PERANGKAT
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            Susun jembatan dari makanan favorit ke makanan target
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
        {chain.map((node, idx) => {
          const presetStep = activePreset.steps[idx];
          const changeLabel =
            node.value.trim() === presetStep.food
              ? presetStep.change
              : CUSTOM_STEP_HINTS[idx];

          return (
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
                <span className="mt-2 block rounded-lg border border-[#EFEEE8] bg-white/90 px-2.5 py-1.5 text-[11px] leading-snug text-[#4A546B]">
                  {changeLabel}
                </span>
              </div>
              {idx < chain.length - 1 && (
                <ArrowRight
                  className="hidden md:block h-4 w-4 shrink-0 text-[#5B6B8F]"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[#4A546B] mb-0!">
        Prinsip kunci: Ubah <strong>satu sifat saja</strong> per langkah (rasa, tekstur, bentuk, atau suhu) dan sajikan berulang 8–10 kali tanpa paksaan sebelum pindah ke jembatan berikutnya. Perubahan Bunda dan Ayah tersimpan otomatis di perangkat ini.
      </p>
    </section>
  );
}
