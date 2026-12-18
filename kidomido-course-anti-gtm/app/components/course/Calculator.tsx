"use client";

import React, { useState } from "react";
import { Calculator as CalcIcon } from "lucide-react";

export function Calculator({
  mode = "milk-limit",
}: {
  mode?: "milk-limit" | "mpasi-energy" | "meal-spacing";
}) {
  const [ageGroup, setAgeGroup] = useState<"6-8" | "9-11" | "12-23" | "24+">("12-23");
  const [milkMl, setMilkMl] = useState(500);
  const [gapHours, setGapHours] = useState(2.5);
  const [hasCaloricDrinkBetween, setHasCaloricDrinkBetween] = useState(false);

  if (mode === "mpasi-energy") {
    const map = {
      "6-8": {
        kcal: "200 kkal/hari",
        meals: "2–3× makan utama + 1–2× selingan",
        volume: "Mulai 2–3 sdm bertahap hingga ~125 mL (½ mangkuk 250 mL)",
        texture: "Bubur kental / lumat (puree/mashed)",
        ratio: "ASI/susu masih menjadi sumber energi utama (~70%), MPASI ~30%",
      },
      "9-11": {
        kcal: "300 kkal/hari",
        meals: "3–4× makan utama + 1–2× selingan",
        volume: "~125 mL (½ mangkuk 250 mL) sesuai tabel IDAI",
        texture: "Cincang halus, cincang kasar & finger food lunak",
        ratio: "Proporsi seimbang: ~50% MPASI dan ~50% ASI/susu",
      },
      "12-23": {
        kcal: "550 kkal/hari",
        meals: "3–4× makan utama + 1–2× selingan",
        volume: "~150–250 mL (¾ hingga 1 mangkuk 250 mL)",
        texture: "Makanan keluarga dicincang/dihaluskan seperlunya",
        ratio: "70% dari makanan padat (MPASI/keluarga), 30% dari ASI/susu",
      },
      "24+": {
        kcal: "Sesuai kebutuhan balita aktif (~1.000–1.350 kkal/hari total)",
        meals: "3× makan utama + 2× selingan terjadwal",
        volume: "Porsi piring keluarga disesuaikan sinyal lapar–kenyang",
        texture: "Makanan keluarga penuh",
        ratio: "Makanan padat utama; susu sebagai pelengkap (500–600 mL/hari IDAI; batas konservatif < 500 mL/hari ESPGHAN)",
      },
    }[ageGroup];

    return (
      <section className="my-7 rounded-3xl border border-[#E7E4DA] bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE8DB] text-[#C76428]">
            <CalcIcon className="h-5 w-5" />
          </span>
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C76428]">
              KALKULATOR TARGET MPASI (WHO & IDAI)
            </span>
            <h4 className="font-display text-lg font-bold text-[#1A2744]">
              Target energi, frekuensi, dan volume per usia
            </h4>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {(["6-8", "9-11", "12-23", "24+"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setAgeGroup(g)}
              className={`rounded-full px-4 py-2 font-display text-sm font-bold transition-colors ${
                ageGroup === g
                  ? "bg-[#1A2744] text-[#F5C842]"
                  : "bg-[#F8F7F3] text-[#4A546B] hover:text-[#1A2744]"
              }`}
            >
              {g === "24+" ? "≥ 24 bulan" : `${g} bulan`}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#FFF5D6] p-4">
            <div className="text-xs font-semibold text-[#8A5F00]">Target Energi MPASI</div>
            <div className="font-display text-xl font-bold tabular-nums text-[#1A2744] mt-1">
              {map.kcal}
            </div>
          </div>
          <div className="rounded-2xl bg-[#D5F1E8] p-4">
            <div className="text-xs font-semibold text-[#0E7C64]">Frekuensi Harian</div>
            <div className="font-display text-base font-bold text-[#0D1629] mt-1">
              {map.meals}
            </div>
          </div>
          <div className="rounded-2xl bg-[#E6F2FC] p-4">
            <div className="text-xs font-semibold text-[#1D6FB8]">Perkiraan Volume / Sesi</div>
            <div className="text-sm font-medium text-[#1A2744] mt-1">{map.volume}</div>
          </div>
          <div className="rounded-2xl bg-[#F8F7F3] p-4">
            <div className="text-xs font-semibold text-[#4A546B]">Tekstur & Rasio</div>
            <div className="text-sm font-medium text-[#1A2744] mt-1">
              {map.texture}. <span className="text-[#4A546B]">{map.ratio}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (mode === "meal-spacing") {
    const status =
      hasCaloricDrinkBetween
        ? {
            tone: "bg-[#FDECEC] border-[#D93B3B]/35",
            title: "Waspada pola grazing (ngemil/minum berkalori di sela jadwal)",
            desc: "Camilan padat (biskuit, kue, potongan roti) maupun minuman berkalori (susu, jus, teh manis) di sela jam makan menciptakan rasa kenyang semu sebelum anak duduk di meja makan. Ganti sela jadwal dengan air putih saja.",
          }
        : gapHours < 2
          ? {
              tone: "bg-[#FFF2C7] border-[#FCBF10]/40",
              title: "Jarak terlalu dekat (< 2 jam)",
              desc: "Lambung anak kemungkinan belum cukup kosong untuk memunculkan sinyal lapar alami. Coba renggangkan jeda ke 2–3 jam (kecuali penyesuaian khusus small eater).",
            }
          : gapHours <= 3
            ? {
                tone: "bg-[#D5F1E8] border-[#12977A]/30",
                title: "Jarak ideal (2–3 jam)",
                desc: "Rentang ini memberi kesempatan sinyal lapar alami muncul tanpa membuat anak terlalu lapar dan rewel.",
              }
            : {
                tone: "bg-[#FFF2C7] border-[#FCBF10]/40",
                title: "Jarak cukup panjang (> 3 jam)",
                desc: "Jeda lebih dari 3 jam membuat sebagian batita berisiko telanjur terlalu lapar, lelah, atau mengantuk saat tiba di meja makan. Perhatikan sinyal lapar lebih dini agar jadwal makan utama dan selingan tetap nyaman.",
              };

    return (
      <section className="my-7 rounded-3xl border border-[#E7E4DA] bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#D5F1E8] text-[#0E7C64]">
            <CalcIcon className="h-5 w-5" />
          </span>
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#0E7C64]">
              SIMULATOR JARAK MAKAN
            </span>
            <h4 className="font-display text-lg font-bold text-[#1A2744]">
              Cek kesiapan sinyal lapar si kecil
            </h4>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-medium mb-1">
              <span>Jeda dari makan/susu terakhir:</span>
              <span className="font-display font-bold tabular-nums text-[#1A2744]">
                {gapHours.toFixed(1).replace(".", ",")} jam
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={gapHours}
              onChange={(e) => setGapHours(Number(e.target.value))}
              className="w-full accent-[#12977A]"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={hasCaloricDrinkBetween}
              onChange={(e) => setHasCaloricDrinkBetween(e.target.checked)}
              className="h-4 w-4 accent-[#1A2744]"
            />
            <span>Ada camilan / susu / jus di sela waktu tersebut</span>
          </label>

          <div className={`rounded-2xl border p-4 ${status.tone}`}>
            <div className="font-display text-base font-bold text-[#1A2744] mb-1">
              {status.title}
            </div>
            <p className="text-sm text-[#1E2A45] mb-0!">{status.desc}</p>
          </div>
        </div>
      </section>
    );
  }

  // Default: milk-limit calculator (for toddlers >= 12 months)
  const overIdai = milkMl > 600;
  const nearLimit = milkMl >= 500 && milkMl <= 600;

  return (
    <section className="my-7 rounded-3xl border border-[#E7E4DA] bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F2FC] text-[#1D6FB8]">
          <CalcIcon className="h-5 w-5" />
        </span>
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#1D6FB8]">
            KALKULATOR BATAS SUSU HARIAN (BATITA ≥ 12 BULAN)
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            Apakah susu harian si kecil sudah berlebih?
          </h4>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm font-medium mb-1.5">
          <span>Total susu (UHT / formula / susu sapi) per hari:</span>
          <span className="font-display text-xl font-bold tabular-nums text-[#1A2744]">
            {milkMl} mL
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1200}
          step={50}
          value={milkMl}
          onChange={(e) => setMilkMl(Number(e.target.value))}
          aria-label="Total konsumsi susu harian dalam mililiter"
          className="w-full accent-[#1D6FB8]"
        />
        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1 text-[11px] text-[#4A546B] tabular-nums mt-1">
          <span>0 mL</span>
          <span>ESPGHAN (2014): &lt;500 mL</span>
          <span>IDAI (2015): 500–600 mL</span>
          <span>RWJF-HER/AAP (2019): 473–710 mL (16–24 oz)</span>
        </div>
      </div>

      <div
        className={`rounded-2xl border p-4 ${
          overIdai
            ? "bg-[#FDECEC] border-[#D93B3B]/35"
            : nearLimit
              ? "bg-[#FFF2C7] border-[#FCBF10]/40"
              : "bg-[#D5F1E8] border-[#12977A]/30"
        }`}
      >
        <div className="font-display text-base font-bold text-[#1A2744] mb-1">
          {overIdai
            ? "Melebihi batas anjuran IDAI (> 600 mL/hari)"
            : nearLimit
              ? "Mendekati batas atas IDAI (500–600 mL/hari)"
              : "Dalam rentang aman untuk batita ≥ 12 bulan"}
        </div>
        <p className="text-sm text-[#1E2A45] leading-relaxed mb-0!">
          {overIdai
            ? "Asupan susu lebih dari 600 mL/hari pada batita berisiko membuat lambung penuh cairan, menekan rasa lapar untuk makanan padat, dan meningkatkan risiko Anemia Defisiensi Besi (ADB). Kurangi porsinya secara bertahap dan utamakan makanan padat lebih dulu."
            : nearLimit
              ? "Jumlah ini masih berada di rentang IDAI (500–600 mL/hari), tetapi sudah sedikit di atas batas konservatif ESPGHAN (< 500 mL/hari). Berikan susu di luar jadwal makan utama (2–3×/hari) agar tidak menggeser nafsu makan padat."
              : "Susu tetap berfungsi sebagai pelengkap, sementara kebutuhan energi utama batita dipenuhi dari makanan padat bergizi seimbang. Pastikan pemberian susu tetap di luar jam makan utama."}
        </p>
      </div>

      <div className="mt-3 rounded-2xl border border-[#E7E4DA] bg-[#F8F7F3] p-3.5 text-xs text-[#4A546B] leading-relaxed">
        <strong className="text-[#1A2744]">Acuan pedoman batas susu batita (≥ 12 bulan):</strong>{" "}
        IDAI (2015) menganjurkan 500–600 mL/hari; ESPGHAN (2014) menetapkan batas lebih konservatif di &lt; 500 mL/hari; RWJF-HER/AAP (2019) memberi rentang 473–710 mL/hari (16–24 oz), dengan 473 mL (16 oz, RWJF-HER 2017) sebagai batas bawah konservatif dan 710 mL (24 oz) sebagai batas atas. Untuk bayi &lt; 12 bulan, susu sapi murni belum dianjurkan sebagai minuman utama. Catatan: WHO (2023) tidak menetapkan batas mL/hari baku (angka 200–500 mL sebelumnya berasal dari WHO 2005 khusus anak non-ASI).
      </div>
    </section>
  );
}
