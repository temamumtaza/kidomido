"use client";

import React, { useState } from "react";

export interface StoolTypeItem {
  type: 1 | 2 | 3 | 4 | 5;
  title: string;
  desc: string;
  status: string;
  tone: string;
}

const MBSFS_TYPES: StoolTypeItem[] = [
  {
    type: 1,
    title: "Tipe 1 — Butiran keras terpisah",
    desc: "Keras seperti kacang/kerikil dan sulit dikeluarkan.",
    status: "Cenderung konstipasi",
    tone: "bg-[#FDECEC] text-[#B82B2B]",
  },
  {
    type: 2,
    title: "Tipe 2 — Lonjong berbenjol padat",
    desc: "Berbentuk sosis tetapi menggumpal keras dan kasar.",
    status: "Cenderung konstipasi ringan",
    tone: "bg-[#FFF2C7] text-[#C99300]",
  },
  {
    type: 3,
    title: "Tipe 3 — Halus lembut seperti sosis",
    desc: "Lembut, mudah keluar tanpa mengejan menyakitkan.",
    status: "Konsistensi ideal",
    tone: "bg-[#D5F1E8] text-[#0E7C64]",
  },
  {
    type: 4,
    title: "Tipe 4 — Potongan sangat lunak / lembek",
    desc: "Sangat lembut dengan tepi tidak tegas, masih mudah keluar.",
    status: "Lembek (pantau frekuensi)",
    tone: "bg-[#E8EBF2] text-[#45557A]",
  },
  {
    type: 5,
    title: "Tipe 5 — Cair / berair",
    desc: "Sepenuhnya cair tanpa ampas padat.",
    status: "Cenderung diare — pantau hidrasi",
    tone: "bg-[#FDECEC] text-[#B82B2B]",
  },
];

function StoolSvg({ type }: { type: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <svg
      viewBox="0 0 120 70"
      className="h-14 w-24 shrink-0"
      role="img"
      aria-label={`Ilustrasi feses mBSFS-C Tipe ${type}`}
    >
      <rect x="2" y="2" width="116" height="66" rx="14" fill="#F6F7F4" />
      {type === 1 && (
        <g fill="#5B6B8F">
          <circle cx="30" cy="28" r="9" />
          <circle cx="54" cy="22" r="8" />
          <circle cx="80" cy="28" r="9" />
          <circle cx="42" cy="46" r="8" />
          <circle cx="70" cy="48" r="9" />
          <circle cx="94" cy="42" r="7" />
        </g>
      )}
      {type === 2 && (
        <g fill="#5B6B8F">
          <circle cx="28" cy="36" r="12" />
          <circle cx="46" cy="33" r="13" />
          <circle cx="64" cy="37" r="12" />
          <circle cx="82" cy="34" r="13" />
          <circle cx="96" cy="37" r="10" />
        </g>
      )}
      {type === 3 && (
        <path
          d="M22 40 C 38 22, 78 52, 98 32"
          fill="none"
          stroke="#12977A"
          strokeWidth="18"
          strokeLinecap="round"
        />
      )}
      {type === 4 && (
        <g fill="#5B6B8F" opacity="0.85">
          <ellipse cx="36" cy="36" rx="18" ry="11" />
          <ellipse cx="66" cy="32" rx="15" ry="10" />
          <ellipse cx="86" cy="42" rx="14" ry="9" />
        </g>
      )}
      {type === 5 && (
        <path
          d="M18 42 Q 40 28 62 40 T 104 38 Q 92 54 60 52 T 18 42 Z"
          fill="#D93B3B"
          opacity="0.75"
        />
      )}
    </svg>
  );
}

export function StoolScale({
  selectable = true,
  value,
  onSelect,
}: {
  selectable?: boolean;
  value?: number;
  onSelect?: (type: 1 | 2 | 3 | 4 | 5) => void;
}) {
  const [internal, setInternal] = useState<1 | 2 | 3 | 4 | 5>(3);
  const current = (value && value >= 1 && value <= 5 ? value : internal) as
    | 1
    | 2
    | 3
    | 4
    | 5;

  const pick = (t: 1 | 2 | 3 | 4 | 5) => {
    if (!selectable) return;
    setInternal(t);
    onSelect?.(t);
  };

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="mb-4">
        <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B8F]">
          SKALA KONSISTENSI BAB ANAK (mBSFS-C)
        </span>
        <h4 className="font-display text-lg font-bold text-[#1A2744]">
          Modified Bristol Stool Form Scale for Children (5 Tipe)
        </h4>
      </div>

      <div className="grid gap-2.5">
        {MBSFS_TYPES.map((item) => {
          const active = selectable && current === item.type;
          return (
            <button
              key={item.type}
              type="button"
              disabled={!selectable}
              onClick={() => pick(item.type)}
              className={`flex items-center gap-4 rounded-2xl border p-3 text-left transition-all ${
                active
                  ? "border-[#12977A] bg-[#D5F1E8]/35 shadow-xs"
                  : "border-[#E7E5DD] bg-white hover:bg-[#F6F7F4]"
              }`}
            >
              <StoolSvg type={item.type} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="font-display text-sm sm:text-base font-bold text-[#1A2744]">
                    {item.title}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-display font-semibold ${item.tone}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A546B] mb-0!">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-[#8A91A3] mb-0!">
        Ilustrasi ulang edukatif mengacu pada Modified Bristol Stool Form Scale for Children (Lane et al., J Pediatr 2011;159:437–441). Catat tipe feses pada Food Journal untuk membantu dokter mengevaluasi konstipasi atau alergi saluran cerna.
      </p>
    </section>
  );
}
