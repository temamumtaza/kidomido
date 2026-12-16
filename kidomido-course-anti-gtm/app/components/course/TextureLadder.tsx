"use client";

import React, { useState } from "react";

const STAGES = [
  {
    id: "6-8" as const,
    age: "6–8 Bulan",
    badge: "Tahap 1 · Lumat",
    color: "#E8935A",
    texture: "Bubur kental / lumat (puree / mashed) — tidak encer menetes dari sendok",
    freq: "2–3× makan utama + 1–2× selingan",
    energy: "200 kkal/hari",
    volume: "2–3 sdm bertahap hingga ~125 mL",
    goal: "Mengenal sendok, menutup bibir, dan menggeser makanan ke belakang untuk ditelan.",
  },
  {
    id: "9-11" as const,
    age: "9–11 Bulan",
    badge: "Tahap 2 · Cincang & Finger Food",
    color: "#F5C842",
    texture: "Cincang halus (minced), cincang kasar (chopped) & finger food lunak mudah digenggam",
    freq: "3–4× makan utama + 1–2× selingan",
    energy: "300 kkal/hari",
    volume: "~125 mL (½ mangkuk 250 mL) per sesi (IDAI)",
    goal: "Jendela kritis naik tekstur (sebelum 9–10 bulan) untuk melatih gerak lidah lateral dan mengunyah.",
  },
  {
    id: "12-23" as const,
    age: "12–23 Bulan",
    badge: "Tahap 3 · Menu Keluarga",
    color: "#12977A",
    texture: "Makanan keluarga yang dicincang/dipotong seperlunya",
    freq: "3–4× makan utama + 1–2× selingan",
    energy: "550 kkal/hari (70% MPASI : 30% ASI/susu)",
    volume: "~150–250 mL per sesi",
    goal: "Makan mandiri penuh bersama keluarga dengan gizi seimbang dan jadwal teratur.",
  },
];

export function TextureLadder({
  initialStage = "6-8",
}: {
  initialStage?: "6-8" | "9-11" | "12-23";
}) {
  const [selected, setSelected] = useState<"6-8" | "9-11" | "12-23">(initialStage);
  const current = STAGES.find((s) => s.id === selected) ?? STAGES[0];

  return (
    <section className="my-7 rounded-3xl border border-[#E7E4DA] bg-white p-5 sm:p-6 shadow-xs">
      <div className="mb-4">
        <span className="inline-flex rounded-full bg-[#FFF5D6] px-3 py-0.5 text-[11px] font-bold text-[#8A5F00] mb-1">
          TANGGA TEKSTUR MPASI INTERAKTIF
        </span>
        <h4 className="font-display text-lg font-bold text-[#1A2744]">
          Pilih Usia si Kecil untuk Melihat Tahap Tekstur & Porsi
        </h4>
      </div>

      <div className="grid grid-cols-3 gap-2.5 items-end mb-5 pt-2">
        {STAGES.map((st, idx) => {
          const active = st.id === selected;
          const heights = ["h-20", "h-28", "h-36"];
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setSelected(st.id)}
              className={`${heights[idx]} rounded-t-2xl p-3 text-left flex flex-col justify-between transition-all border-2 ${
                active
                  ? "border-[#1A2744] shadow-md -translate-y-1"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
              style={{ backgroundColor: st.color }}
            >
              <span className="text-[11px] font-bold text-[#0D1629]/80">
                Tahap {idx + 1}
              </span>
              <span className="font-display text-sm sm:text-base font-bold text-[#0D1629] leading-tight">
                {st.age}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#F8F7F3] p-4 sm:p-5 space-y-2.5 text-sm">
        <div className="inline-flex rounded-full bg-[#1A2744] px-3 py-1 font-display text-xs font-bold text-[#F5C842]">
          {current.badge} · {current.age}
        </div>
        <p className="mb-0!">
          <strong>Tekstur:</strong> {current.texture}
        </p>
        <p className="mb-0!">
          <strong>Frekuensi:</strong> {current.freq}
        </p>
        <p className="mb-0!">
          <strong>Target Energi & Volume:</strong> {current.energy} · {current.volume}
        </p>
        <p className="mb-0! text-[#0E7C64] font-medium">
          <strong>Fokus Oromotor:</strong> {current.goal}
        </p>
      </div>
    </section>
  );
}
