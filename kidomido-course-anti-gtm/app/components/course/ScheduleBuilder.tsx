"use client";

import React, { useMemo, useState } from "react";
import { CalendarClock, Printer } from "lucide-react";

type AgePreset = "6-8" | "9-11" | "12-23";

interface Slot {
  offsetMin: number;
  label: string;
  detail: string;
  kind: "meal" | "snack" | "milk" | "nap";
}

const PRESETS: Record<AgePreset, Slot[]> = {
  "6-8": [
    { offsetMin: 0, label: "Bangun & ASI/Susu Pagi", detail: "Sesi menyusu pertama saat bangun", kind: "milk" },
    { offsetMin: 90, label: "MPASI Pagi (maks 30 mnt)", detail: "Bubur kental/lumat, 2–3 sdm bertahap", kind: "meal" },
    { offsetMin: 180, label: "Tidur Pagi", detail: "Istirahat cukup agar tidak rewel makan", kind: "nap" },
    { offsetMin: 270, label: "Selingan Pagi / ASI", detail: "Buah lumat atau ASI sesuai sinyal lapar", kind: "snack" },
    { offsetMin: 390, label: "MPASI Siang (maks 30 mnt)", detail: "Menu lengkap: karbo + prohe + lemak sehat", kind: "meal" },
    { offsetMin: 480, label: "Tidur Siang & ASI", detail: "Menyusu sebelum/sesudah tidur siang", kind: "nap" },
    { offsetMin: 630, label: "Selingan Sore", detail: "Selingan padat gizi (bukan camilan manis)", kind: "snack" },
    { offsetMin: 750, label: "MPASI Sore (opsional / bertahap)", detail: "Perhatikan tanda lapar, jangan saat ngantuk", kind: "meal" },
    { offsetMin: 840, label: "Sikat Gigi & Tidur Malam", detail: "ASI/susu sebelum tidur lalu bersihkan mulut", kind: "milk" },
  ],
  "9-11": [
    { offsetMin: 0, label: "Bangun & ASI/Susu", detail: "Beri jeda ≥ 1,5–2 jam menuju makan pagi", kind: "milk" },
    { offsetMin: 105, label: "Makan Pagi (maks 30 mnt)", detail: "Tekstur cincang halus/kasar + finger food", kind: "meal" },
    { offsetMin: 210, label: "Selingan Pagi & Tidur Pagi", detail: "Selingan padat energi, air putih di sela waktu", kind: "snack" },
    { offsetMin: 360, label: "Makan Siang (maks 30 mnt)", detail: "125 mL (½ mangkuk 250 mL), duduk di high chair + footrest", kind: "meal" },
    { offsetMin: 450, label: "ASI/Susu & Tidur Siang", detail: "Istirahat 1,5–2 jam", kind: "nap" },
    { offsetMin: 585, label: "Selingan Sore", detail: "Finger food lembut untuk latihan oromotor", kind: "snack" },
    { offsetMin: 705, label: "Makan Sore/Malam (maks 30 mnt)", detail: "Makan bersama keluarga tanpa layar", kind: "meal" },
    { offsetMin: 825, label: "ASI/Susu, Sikat Gigi & Tidur", detail: "Hindari tertidur dengan botol susu", kind: "milk" },
  ],
  "12-23": [
    { offsetMin: 0, label: "Bangun & Air Putih", detail: "Hindari susu besar langsung agar sarapan lahap", kind: "milk" },
    { offsetMin: 60, label: "Makan Pagi (maks 30 mnt)", detail: "Menu keluarga (70% energi dari makanan padat)", kind: "meal" },
    { offsetMin: 180, label: "Selingan Pagi + Susu #1", detail: "150–200 mL susu + buah/kudapan padat gizi", kind: "snack" },
    { offsetMin: 330, label: "Makan Siang (maks 30 mnt)", detail: "150–250 mL, solid first fluid last", kind: "meal" },
    { offsetMin: 420, label: "Tidur Siang", detail: "Jaga energi agar sesi sore tetap tenang", kind: "nap" },
    { offsetMin: 570, label: "Selingan Sore + Susu #2", detail: "Total susu harian tetap dijaga 500–600 mL", kind: "snack" },
    { offsetMin: 720, label: "Makan Malam Keluarga (maks 30 mnt)", detail: "Suasana netral, bebas TV/gawai, sDOR", kind: "meal" },
    { offsetMin: 840, label: "Sikat Gigi Berfluoride & Tidur", detail: "Stop botol/menyusu on-demand semalaman", kind: "nap" },
  ],
};

const KIND_CHIP: Record<Slot["kind"], string> = {
  meal: "bg-[#D5F1E8] text-[#0E7C64]",
  snack: "bg-[#FFF2C7] text-[#C99300]",
  milk: "bg-[#E8EBF2] text-[#45557A]",
  nap: "bg-[#F1F0EA] text-[#4A546B]",
};

function formatTime(baseHour: number, offsetMin: number): string {
  const total = (baseHour * 60 + offsetMin) % (24 * 60);
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function ScheduleBuilder({
  defaultAge = "12-23",
}: {
  defaultAge?: AgePreset;
}) {
  const [age, setAge] = useState<AgePreset>(defaultAge);
  const [wakeHour, setWakeHour] = useState(6);

  const slots = useMemo(
    () =>
      PRESETS[age].map((s) => ({
        ...s,
        time: formatTime(wakeHour, s.offsetMin),
      })),
    [age, wakeHour]
  );

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
            <CalendarClock className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              PENYUSUN JADWAL HARIAN
            </span>
            <h4 className="font-display text-lg font-bold text-[#1A2744]">
              Jadwal Makan, Susu & Tidur Teratur
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-4 py-2 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#E8EBF2]"
        >
          <Printer className="h-4 w-4" />
          Cetak jadwal
        </button>
      </div>

      <div className="no-print flex flex-wrap items-center gap-3 mb-5 rounded-2xl bg-[#F6F7F4] p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {(["6-8", "9-11", "12-23"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setAge(g)}
              className={`min-h-[40px] rounded-full px-4 text-sm font-display font-semibold transition-colors ${
                age === g
                  ? "bg-[#1A2744] text-white"
                  : "bg-white text-[#4A546B] hover:text-[#1A2744]"
              }`}
            >
              {g} bulan
            </button>
          ))}
        </div>

        <label className="ml-auto flex items-center gap-2 text-sm font-medium text-[#1A2744]">
          <span>Jam bangun:</span>
          <select
            value={wakeHour}
            onChange={(e) => setWakeHour(Number(e.target.value))}
            className="min-h-[40px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base font-display font-semibold text-[#1A2744]"
          >
            {[5, 6, 7, 8].map((h) => (
              <option key={h} value={h}>
                0{h}:00
              </option>
            ))}
          </select>
        </label>
      </div>

      <ol className="space-y-2.5 ml-0! list-none! pl-0!">
        {slots.map((s, idx) => (
          <li
            key={idx}
            className="mb-0! flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-2xl border border-[#EFEEE8] bg-[#F6F7F4]/60 p-3.5"
          >
            <span className="font-display text-base font-bold tabular-nums text-[#1A2744] w-16 shrink-0">
              {s.time}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-display text-sm sm:text-base font-semibold text-[#1A2744]">
                {s.label}
              </div>
              <div className="text-xs text-[#4A546B]">{s.detail}</div>
            </div>
            <span
              className={`self-start sm:self-center rounded-full px-3 py-1 text-xs font-display font-semibold ${KIND_CHIP[s.kind]}`}
            >
              {s.kind === "meal"
                ? "Makan utama"
                : s.kind === "snack"
                  ? "Selingan"
                  : s.kind === "milk"
                    ? "Susu/Rutinitas"
                    : "Tidur"}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-[#4A546B] mb-0!">
        Catatan: Di sela jam makan dan selingan, hanya berikan air putih agar sinyal lapar alami si kecil muncul tepat waktu.
      </p>
    </section>
  );
}
