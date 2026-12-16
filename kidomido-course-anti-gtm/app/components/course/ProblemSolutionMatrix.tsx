"use client";

import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

type Category = "Semua" | "Menu & Rasa" | "Oral & Sensori" | "Jadwal & Fisik" | "Emosi & Lingkungan";

interface TriggerRow {
  id: string;
  trigger: string;
  category: Exclude<Category, "Semua">;
  solution: string;
  sourceLabel: string;
}

const TRIGGERS: TriggerRow[] = [
  {
    id: "bosan",
    trigger: "Bosan / menu monoton",
    category: "Menu & Rasa",
    solution:
      "Naikkan tekstur sesuai kesiapan usia, variasikan finger food, sumber karbohidrat, protein hewani, dan tampilan visual piring.",
    sourceLabel: "RSA UGM",
  },
  {
    id: "diemut",
    trigger: "Makanan diemut (pocketing)",
    category: "Oral & Sensori",
    solution:
      "Evaluasi kesiapan naik/penyesuaian tekstur, sajikan porsi kecil bertahap agar tidak kelelahan mengunyah, dan latih keterampilan oromotor sesuai usia. Bila menetap disertai tersedak/muntah, konsultasikan evaluasi keterampilan makan.",
    sourceLabel: "IDAI / Wilson et al., 2021",
  },
  {
    id: "mandiri",
    trigger: "Ingin makan sendiri",
    category: "Emosi & Lingkungan",
    solution:
      "Dorong kemandirian (self-feeding) dengan sendok bayi atau finger food agar kebutuhan otonomi makan si kecil terpenuhi.",
    sourceLabel: "IDAI (2015)",
  },
  {
    id: "distraksi",
    trigger: "Distraksi layar (screen time / mainan)",
    category: "Emosi & Lingkungan",
    solution:
      "Matikan TV, jauhkan ponsel dan mainan saat makan, lalu bangun rutinitas makan bersama di meja makan bebas layar.",
    sourceLabel: "IDAI / WHO / AAP / Dewi et al., 2025",
  },
  {
    id: "teething",
    trigger: "Tumbuh gigi (teething)",
    category: "Oral & Sensori",
    solution:
      "Tawarkan kain lembap dingin (bukan benda beku keras) serta pijat gusi lembut. Hindari gel anestesi benzokain (risiko methemoglobinemia) dan lidokain. Catatan: tumbuh gigi bukan penyebab demam tinggi/diare.",
    sourceLabel: "AAP (2025) & FDA (2024)",
  },
  {
    id: "trauma",
    trigger: "Trauma dipaksa makan",
    category: "Emosi & Lingkungan",
    solution:
      "Hentikan suap paksa segera dan netralkan emosi di meja makan agar anak kembali merasa aman (pembagian peran makan resminya kita latih di Lesson 4.2).",
    sourceLabel: "IDAI / Wang et al., 2022",
  },
  {
    id: "mulut-kotor",
    trigger: "Mulut kotor / nyeri gigi",
    category: "Oral & Sensori",
    solution:
      "Cek apakah ada bercak putih kapur, plak, atau sariawan yang bikin ngilu saat mengunyah; rutinitas sikat gigi harian dibahas di Lesson 4.5 dan kunjungan dokter gigi di Lesson 5.2.",
    sourceLabel: "AAPD (2025)",
  },
  {
    id: "hambar",
    trigger: "Rasa MPASI terlalu hambar",
    category: "Menu & Rasa",
    solution:
      "Tambahkan lemak sehat (30–45% kalori MPASI seperti santan, minyak, mentega) dan variasikan rasa/penampilan menu keluarga termasuk rempah alami tanpa gula-garam berlebih.",
    sourceLabel: "IDAI (2020)",
  },
  {
    id: "sensori",
    trigger: "Kurang stimulasi sensori",
    category: "Oral & Sensori",
    solution:
      "Lakukan eksplorasi sensori / messy play di luar jam makan (buah atau bahan aman non-makanan) yang pada uji pilot terbukti membantu meningkatkan penerimaan dan kesenangan anak terhadap buah.",
    sourceLabel: "Coulthard et al., 2018",
  },
  {
    id: "jadwal",
    trigger: "Masih kenyang / terlalu lapar / mengantuk",
    category: "Jadwal & Fisik",
    solution:
      "Sesuaikan jam makan agar tidak mepet jam tidur dan pastikan si kecil datang tidak dalam kondisi masih kenyang camilan/susu (strategi jeda makan kita bedah di Lesson 2.3 & 4.1).",
    sourceLabel: "IDAI / Goday et al.",
  },
  {
    id: "small-eater",
    trigger: "Tipe small eater (porsi kecil)",
    category: "Jadwal & Fisik",
    solution:
      "Sajikan porsi kecil namun padat energi dan padat gizi secara terjadwal tanpa memaksa anak menghabiskan porsi besar.",
    sourceLabel: "Kerzner et al.",
  },
];

const CATS: Category[] = [
  "Semua",
  "Menu & Rasa",
  "Oral & Sensori",
  "Jadwal & Fisik",
  "Emosi & Lingkungan",
];

export function ProblemSolutionMatrix() {
  const [cat, setCat] = useState<Category>("Semua");
  const [selectedId, setSelectedId] = useState<string>(TRIGGERS[0].id);

  const visible =
    cat === "Semua" ? TRIGGERS : TRIGGERS.filter((t) => t.category === cat);

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF2C7] text-[#C99300]">
          <SlidersHorizontal className="h-5 w-5" />
        </span>
        <div>
          <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            MATRIKS INTERAKTIF · 11 PEMICU HARIAN
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            Pilih Situasi yang Paling Mirip dengan si Kecil
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`min-h-[40px] rounded-full px-4 text-xs sm:text-sm font-display font-semibold transition-colors ${
              cat === c
                ? "bg-[#1A2744] text-white"
                : "bg-[#F6F7F4] text-[#4A546B] hover:bg-[#E8EBF2]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {visible.map((row) => {
          const active = row.id === selectedId;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(row.id)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-[#12977A] bg-[#D5F1E8]/55 shadow-sm"
                  : "border-[#E7E5DD] bg-[#F6F7F4]/50 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-display font-semibold text-[#5B6B8F]">
                  {row.category}
                </span>
                <span className="text-[11px] font-medium text-[#4A546B]">
                  {row.sourceLabel}
                </span>
              </div>
              <div className="font-display text-base font-bold text-[#1A2744] mb-1.5">
                {row.trigger}
              </div>
              <p className="text-xs sm:text-sm text-[#4A546B] leading-relaxed mb-0!">
                <strong className="text-[#0E7C64]">Arah solusi: </strong>
                {row.solution}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
