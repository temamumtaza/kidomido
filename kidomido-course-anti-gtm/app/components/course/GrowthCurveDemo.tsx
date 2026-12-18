"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";

type ScenarioKey = "normal" | "flat" | "drop";

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    badge: string;
    badgeTone: string;
    points: string;
    dots: [number, number][];
    stroke: string;
    summary: string;
  }
> = {
  normal: {
    label: "Mengikuti jalur kurva",
    badge: "Tumbuh baik",
    badgeTone: "bg-[#D5F1E8] text-[#0E7C64]",
    points: "80,195 160,175 240,156 320,140 400,126 480,114",
    dots: [
      [80, 195],
      [160, 175],
      [240, 156],
      [320, 140],
      [400, 126],
      [480, 114],
    ],
    stroke: "#12977A",
    summary:
      "Berat badan terus naik konsisten mengikuti pitanya sendiri (misalnya di sekitar garis median/P50). Meski porsi makan kadang naik-turun, pertumbuhan tetap terjaga baik.",
  },
  flat: {
    label: "Garis mulai mendatar",
    badge: "Waspada weight faltering",
    badgeTone: "bg-[#FFF2C7] text-[#C99300]",
    points: "80,195 160,175 240,162 320,160 400,159 480,158",
    dots: [
      [80, 195],
      [160, 175],
      [240, 162],
      [320, 160],
      [400, 159],
      [480, 158],
    ],
    stroke: "#C99300",
    summary:
      "Kenaikan berat badan melambat hingga mendatar (weight increment di bawah kecepatan tumbuh ideal WHO). Segera evaluasi asupan padat gizi, cek pola makan, dan diskusikan ke dokter anak sebelum memburuk.",
  },
  drop: {
    label: "Turun memotong garis Z-score / persentil",
    badge: "Red Flag · Segera ke Sp.A",
    badgeTone: "bg-[#FDECEC] text-[#B82B2B]",
    points: "80,150 160,145 240,158 320,178 400,198 480,214",
    dots: [
      [80, 150],
      [160, 145],
      [240, 158],
      [320, 178],
      [400, 198],
      [480, 214],
    ],
    stroke: "#D93B3B",
    summary:
      "Kurva memotong garis Z-score ke bawah atau turun ≥ 1–3 ruang persentil sesuai berat lahir (NICE NG75: bayi lahir kecil < P9 cukup turun ≥ 1 ruang; berat lahir P9–P91 turun ≥ 2 ruang; > P91 turun ≥ 3 ruang). Ini merupakan tanda bahaya (Red Flag) gagal tumbuh yang wajib dievaluasi dokter spesialis anak untuk menyingkirkan penyebab medis dan menyusun rencana catch-up growth.",
  },
};

export function GrowthCurveDemo({
  initialScenario = "normal",
}: {
  initialScenario?: ScenarioKey;
}) {
  const [scenario, setScenario] = useState<ScenarioKey>(initialScenario);
  const current = SCENARIOS[scenario];

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8EBF2] text-[#45557A]">
            <TrendingUp className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B8F]">
              DEMO EDUKATIF KURVA PERTUMBUHAN (DATA CONTOH)
            </span>
            <h4 className="font-display text-lg font-bold text-[#1A2744]">
              Cara membaca arah garis berat badan di KMS / WHO
            </h4>
          </div>
        </div>
        <span className={`rounded-full px-3.5 py-1 font-display text-xs font-bold ${current.badgeTone}`}>
          {current.badge}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setScenario(key)}
            className={`min-h-[40px] rounded-full px-4 text-xs sm:text-sm font-display font-semibold transition-colors ${
              scenario === key
                ? "bg-[#1A2744] text-white"
                : "bg-[#F6F7F4] text-[#4A546B] hover:bg-[#E8EBF2]"
            }`}
          >
            {SCENARIOS[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[#F6F7F4] p-4 overflow-x-auto">
        <svg
          viewBox="0 0 540 260"
          className="w-full max-w-[540px] mx-auto h-auto"
          role="img"
          aria-label={`Ilustrasi pola kurva pertumbuhan: ${current.label}`}
        >
          {/* Reference WHO-style centile guide curves (illustrative) */}
          <path d="M60 155 Q 260 110 500 72" fill="none" stroke="#12977A" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.5" />
          <path d="M60 198 Q 260 150 500 112" fill="none" stroke="#12977A" strokeWidth="2" opacity="0.65" />
          <path d="M60 226 Q 260 186 500 156" fill="none" stroke="#FCBF10" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.85" />
          <path d="M60 246 Q 260 218 500 196" fill="none" stroke="#D93B3B" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.7" />

          {/* Axes */}
          <line x1="60" y1="30" x2="60" y2="238" stroke="#1A2744" strokeWidth="2" opacity="0.3" />
          <line x1="60" y1="238" x2="510" y2="238" stroke="#1A2744" strokeWidth="2" opacity="0.3" />

          {/* Reference labels */}
          <text x="506" y="75" fontSize="11" fill="#0E7C64" fontWeight="600">+1 SD</text>
          <text x="506" y="116" fontSize="11" fill="#0E7C64" fontWeight="700">0 SD</text>
          <text x="506" y="160" fontSize="11" fill="#C99300" fontWeight="600">-1 SD</text>
          <text x="506" y="200" fontSize="11" fill="#B82B2B" fontWeight="700">-2 SD</text>

          {/* X-axis months */}
          {["6 bln", "8 bln", "10 bln", "12 bln", "14 bln", "16 bln"].map((m, i) => (
            <text
              key={m}
              x={80 + i * 80}
              y="254"
              textAnchor="middle"
              fontSize="11"
              fill="#4A546B"
            >
              {m}
            </text>
          ))}

          {/* Active child trajectory */}
          <polyline
            fill="none"
            stroke={current.stroke}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={current.points}
          />
          {current.dots.map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="6"
              fill="#FFFFFF"
              stroke={current.stroke}
              strokeWidth="3.5"
            />
          ))}
        </svg>
      </div>

      <p className="mt-4 text-sm text-[#1A2744] leading-relaxed mb-2!">
        {current.summary}
      </p>
      <p className="text-[11px] text-[#8A91A3] mb-0!">
        Catatan: Grafik di atas adalah ilustrasi edukatif berdasar pola standar pertumbuhan WHO (bukan kurva diagnostik aktual). Selalu plot berat badan anak menggunakan Buku KIA atau aplikasi resmi WHO Anthro / PrimaKu bersama tenaga kesehatan.
      </p>
    </section>
  );
}
