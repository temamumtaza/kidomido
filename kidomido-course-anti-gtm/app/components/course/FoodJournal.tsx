"use client";

import React, { useState } from "react";
import { NotebookPen, Download, Printer, Trash2, Plus } from "lucide-react";
import { useCourse } from "./CourseContext";
import type { FoodJournalEntry } from "@/lib/storage";

export function FoodJournal() {
  const { state, addFoodJournalEntry, deleteFoodJournalEntry } = useCourse();

  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState("08:00");
  const [mealType, setMealType] = useState<FoodJournalEntry["mealType"]>("Pagi");
  const [durationMin, setDurationMin] = useState(20);
  const [menu, setMenu] = useState("");
  const [texture, setTexture] = useState("Cincang halus");
  const [intakePercent, setIntakePercent] = useState(60);
  const [milkMl, setMilkMl] = useState(0);
  const [stoolType, setStoolType] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [mood, setMood] = useState<FoodJournalEntry["mood"]>("Tenang");
  const [reaction, setReaction] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menu.trim()) return;
    addFoodJournalEntry({
      date,
      time,
      mealType,
      durationMin,
      menu: menu.trim(),
      texture,
      intakePercent,
      milkMl,
      stoolType,
      mood,
      reaction: reaction.trim(),
    });
    setMenu("");
    setReaction("");
    setMilkMl(0);
    setStoolType(0);
  };

  const exportCsv = () => {
    const header = [
      "Tanggal",
      "Jam",
      "Sesi",
      "Durasi (mnt)",
      "Menu",
      "Tekstur",
      "Asupan (%)",
      "Susu (mL)",
      "BAB mBSFS-C",
      "Respons",
      "Reaksi Fisik/Suasana/Catatan",
    ];
    const rows = state.foodJournal.map((e) => [
      e.date,
      e.time,
      e.mealType,
      String(e.durationMin),
      `"${e.menu.replaceAll('"', '""')}"`,
      `"${e.texture}"`,
      String(e.intakePercent),
      String(e.milkMl),
      e.stoolType ? `Tipe ${e.stoolType}` : "-",
      e.mood,
      `"${e.reaction.replaceAll('"', '""')}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kidomido-food-journal-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D5F1E8] text-[#0E7C64]">
            <NotebookPen className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
              FOOD JOURNAL DIGITAL · TERSIMPAN DI PERANGKAT
            </span>
            <h4 className="font-display text-lg font-bold text-[#1A2744]">
              Catatan makan harian & bekal konsultasi dokter
            </h4>
          </div>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportCsv}
            disabled={state.foodJournal.length === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-3.5 py-2 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#E8EBF2] disabled:opacity-45"
          >
            <Download className="h-4 w-4" />
            Ekspor CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-[#F6F7F4] px-3.5 py-2 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#E8EBF2]"
          >
            <Printer className="h-4 w-4" />
            Cetak / PDF
          </button>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="no-print grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl bg-[#F6F7F4] p-4 mb-6"
      >
        <label className="block text-xs font-semibold text-[#1A2744]">
          Tanggal
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          />
        </label>
        <label className="block text-xs font-semibold text-[#1A2744]">
          Jam & Sesi
          <div className="mt-1 flex gap-2">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-1/2 min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-2.5 text-base text-[#1A2744]"
            />
            <select
              value={mealType}
              onChange={(e) =>
                setMealType(e.target.value as FoodJournalEntry["mealType"])
              }
              className="w-1/2 min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-2.5 text-base text-[#1A2744]"
            >
              <option value="Pagi">Pagi</option>
              <option value="Siang">Siang</option>
              <option value="Sore">Sore</option>
              <option value="Selingan">Selingan</option>
              <option value="Susu">Susu</option>
            </select>
          </div>
        </label>
        <label className="block text-xs font-semibold text-[#1A2744]">
          Durasi makan (menit)
          <input
            type="number"
            min={1}
            max={90}
            value={durationMin}
            onChange={(e) => setDurationMin(Number(e.target.value))}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          />
        </label>

        <label className="block text-xs font-semibold text-[#1A2744] sm:col-span-2">
          Menu yang disajikan
          <input
            type="text"
            required
            placeholder="Contoh: Nasi tim hati ayam, wortel, minyak zaitun"
            value={menu}
            onChange={(e) => setMenu(e.target.value)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          />
        </label>

        <label className="block text-xs font-semibold text-[#1A2744]">
          Tekstur
          <select
            value={texture}
            onChange={(e) => setTexture(e.target.value)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          >
            <option>Bubur lumat</option>
            <option>Cincang halus</option>
            <option>Cincang kasar / Finger food</option>
            <option>Menu keluarga</option>
            <option>Cair / Susu</option>
          </select>
        </label>

        <label className="block text-xs font-semibold text-[#1A2744]">
          Perkiraan habis: <span className="tabular-nums font-bold">{intakePercent}%</span>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={intakePercent}
            onChange={(e) => setIntakePercent(Number(e.target.value))}
            className="mt-2.5 w-full accent-[#12977A]"
          />
        </label>

        <label className="block text-xs font-semibold text-[#1A2744]">
          Susu di sesi ini (mL)
          <input
            type="number"
            min={0}
            max={500}
            step={10}
            value={milkMl}
            onChange={(e) => setMilkMl(Number(e.target.value))}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          />
        </label>

        <label className="block text-xs font-semibold text-[#1A2744]">
          BAB (Skala mBSFS-C)
          <select
            value={stoolType}
            onChange={(e) =>
              setStoolType(Number(e.target.value) as 0 | 1 | 2 | 3 | 4 | 5)
            }
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          >
            <option value={0}>Belum BAB</option>
            <option value={1}>Tipe 1 (Keras terpisah)</option>
            <option value={2}>Tipe 2 (Berbenjol padat)</option>
            <option value={3}>Tipe 3 (Halus ideal)</option>
            <option value={4}>Tipe 4 (Sangat lembek)</option>
            <option value={5}>Tipe 5 (Cair/diare)</option>
          </select>
        </label>

        <label className="block text-xs font-semibold text-[#1A2744]">
          Respons anak
          <select
            value={mood}
            onChange={(e) =>
              setMood(e.target.value as FoodJournalEntry["mood"])
            }
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          >
            <option value="Tenang">Tenang</option>
            <option value="Menolak">Menolak / Mingkem</option>
            <option value="Mengemut">Mengemut</option>
            <option value="Rewel/Tantrum">Rewel / Tantrum</option>
          </select>
        </label>

        <label className="block text-xs font-semibold text-[#1A2744] sm:col-span-2">
          Catatan: Ruam, gumoh, kembung (48–72 jam pasca alergen), serta suasana makan &amp; respons pengasuh
          <input
            type="text"
            placeholder="Opsional: ruam, gumoh, kembung (48–72 jam), atau suasana makan & respons pengasuh"
            value={reaction}
            onChange={(e) => setReaction(e.target.value)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3 text-base text-[#1A2744]"
          />
        </label>

        <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
          <button
            type="submit"
            className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-sm"
          >
            <Plus className="h-4 w-4" />
            Simpan catatan makan
          </button>
        </div>
      </form>

      {state.foodJournal.length === 0 ? (
        <div className="rounded-2xl bg-[#F6F7F4] p-6 text-center">
          <img
            src="/brand/illo-journal.svg"
            alt="Ilustrasi buku jurnal makan Kidomido"
            className="mx-auto mb-3 h-24 w-24"
          />
          <p className="font-display text-base font-bold text-[#1A2744] mb-1!">
            Belum ada catatan hari ini
          </p>
          <p className="text-xs text-[#4A546B] mb-0!">
            Catat 1 menit saja setelah sesi makan, Bunda dan Ayah. Dalam 7 hari, pola makan si kecil akan terlihat jauh lebih jernih.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {state.foodJournal.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#EFEEE8] bg-[#F6F7F4]/55 p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-display text-xs font-bold tabular-nums text-[#5B6B8F]">
                    {item.date} · {item.time}
                  </span>
                  <span className="rounded-full bg-[#D5F1E8] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#0E7C64]">
                    {item.mealType} · {item.durationMin} mnt
                  </span>
                  <span className="rounded-full bg-[#FFF2C7] px-2.5 py-0.5 font-display text-[11px] font-semibold tabular-nums text-[#C99300]">
                    Habis {item.intakePercent}%
                  </span>
                  {item.milkMl > 0 && (
                    <span className="rounded-full bg-[#E8EBF2] px-2.5 py-0.5 font-display text-[11px] font-semibold tabular-nums text-[#45557A]">
                      Susu {item.milkMl} mL
                    </span>
                  )}
                  {item.stoolType > 0 && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#1A2744]">
                      BAB Tipe {item.stoolType}
                    </span>
                  )}
                </div>
                <div className="font-display text-sm font-bold text-[#1A2744]">
                  {item.menu}{" "}
                  <span className="font-normal text-[#4A546B]">
                    ({item.texture} · {item.mood})
                  </span>
                </div>
                {item.reaction && (
                  <p className="mt-1 text-xs text-[#4A546B] mb-0!">
                    Catatan: {item.reaction}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => deleteFoodJournalEntry(item.id)}
                aria-label="Hapus catatan"
                className="no-print inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#8A91A3] hover:bg-[#FDECEC] hover:text-[#D93B3B]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
