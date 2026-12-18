"use client";

import React, { useState } from "react";
import { ShieldAlert, CheckCircle2, Stethoscope } from "lucide-react";

const RED_FLAG_ITEMS = [
  { id: "growth", group: "Organik · Pertumbuhan", label: "Kurva berat badan di KMS/WHO mendatar, weight increment di bawah batas bawah (P5 WHO / PMK No. 2/2020), atau memotong garis Z-score ke bawah / turun ≥ 1–3 ruang persentil sesuai berat lahir (NICE NG75: bayi lahir kecil < P9 cukup turun ≥ 1 ruang)" },
  { id: "dysphagia", group: "Organik · Menelan", label: "Anak tampak kesulitan menelan (disfagia) atau makanan sering tersangkut" },
  { id: "aspiration", group: "Organik · Napas", label: "Batuk/tersedak berulang saat atau setelah makan, atau riwayat infeksi paru berulang (tanda aspirasi)" },
  { id: "cardioresp", group: "Organik · Napas", label: "Gejala kardiorespirasi kronis (bunyi napas stridor menetap, sesak, atau tampak kelelahan bernapas saat makan)" },
  { id: "pain", group: "Organik · Nyeri", label: "Nyeri jelas saat makan (menangis kesakitan atau melengkungkan punggung)" },
  { id: "vomit", group: "Organik · Cerna", label: "Muntah berulang/menyemprot, diare kronis atau berdarah, demam berulang, atau anak tampak lemas/pucat" },
  { id: "delay", group: "Organik · Tumbuh Kembang", label: "Ada tanda keterlambatan perkembangan motorik atau perkembangan global" },
  { id: "abrupt", group: "Perilaku · Trauma", label: "Berhenti makan secara mendadak setelah kejadian pemicu (misalnya tersedak berat, prosedur medis, atau sakit)" },
  { id: "gagging", group: "Perilaku · Refleks", label: "Refleks muntah antisipatif (baru melihat sendok atau makanan langsung mual/muntah)" },
  { id: "fixation", group: "Perilaku · Selektivitas", label: "Fiksasi makanan ekstrem (hanya mau sangat sedikit jenis makanan, menolak seluruh kelompok tekstur/gizi)" },
  { id: "harmful", group: "Perilaku · Interaksi", label: "Praktik pemberian makan disertai paksaan berat (noxious/forceful feeding) atau konflik meja makan yang sangat intens" },
];

export function RedFlagChecker() {
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const hasRedFlag = checked.length > 0;

  return (
    <section className="my-7 rounded-[20px] border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,39,68,0.07)]">
      <div className="flex items-center gap-3 mb-2">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDECEC] text-[#D93B3B]">
          <ShieldAlert className="h-5 w-5" />
        </span>
        <div>
          <span className="block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#B82B2B]">
            DAFTAR PERIKSA TANDA BAHAYA
          </span>
          <h4 className="font-display text-lg font-bold text-[#1A2744]">
            Red Flag Checker: Pantau di rumah atau segera ke dokter?
          </h4>
        </div>
      </div>

      <p className="text-xs text-[#4A546B] mb-4">
        Centang tanda yang sedang dialami si kecil saat ini. Alat ini bersifat skrining edukatif dan bukan pengganti pemeriksaan dokter.
      </p>

      <div className="space-y-2 mb-5">
        {RED_FLAG_ITEMS.map((item) => {
          const on = checked.includes(item.id);
          return (
            <label
              key={item.id}
              className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-sm transition-colors ${
                on
                  ? "border-[#D93B3B] bg-[#FDECEC] text-[#1A2744] font-medium"
                  : "border-[#E7E5DD] bg-[#F6F7F4]/50 hover:bg-white text-[#1A2744]"
              }`}
            >
              <input
                type="checkbox"
                checked={on}
                onChange={() => toggle(item.id)}
                className="mt-1 h-4 w-4 accent-[#D93B3B]"
              />
              <span className="flex-1">
                <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-display font-semibold text-[#5B6B8F] mr-2">
                  {item.group}
                </span>
                {item.label}
              </span>
            </label>
          );
        })}
      </div>

      <div
        role="status"
        className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 ${
          hasRedFlag
            ? "bg-[#FDECEC] border border-[#D93B3B]/40"
            : "bg-[#D5F1E8] border border-[#12977A]/30"
        }`}
      >
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            hasRedFlag
              ? "bg-[#D93B3B] text-white"
              : "bg-[#12977A] text-white"
          }`}
        >
          {hasRedFlag ? (
            <Stethoscope className="h-5 w-5" />
          ) : (
            <CheckCircle2 className="h-5 w-5" />
          )}
        </span>
        <div>
          <div
            className={`font-display text-base font-bold mb-1 ${
              hasRedFlag ? "text-[#B82B2B]" : "text-[#0E7C64]"
            }`}
          >
            {hasRedFlag
              ? `Terdeteksi ${checked.length} tanda bahaya: segera konsultasi ke Dokter Spesialis Anak (Sp.A)`
              : "Belum ada tanda bahaya terpilih. Bunda dan Ayah dapat memperbaiki pola makan di rumah sambil mengevaluasi secara berkala."}
          </div>
          <p className="text-sm text-[#1A2744] leading-relaxed mb-0!">
            {hasRedFlag
              ? "Bunda dan Ayah tidak perlu panik, tetapi jangan menunda pemeriksaan. Bawa Buku KIA (kurva pertumbuhan), catatan Food Journal 3–7 hari, dan rekaman video singkat sesi makan agar dokter bisa mengevaluasi akar masalahnya lebih cepat."
              : "Lanjutkan penerapan 3 Pilar Feeding Rules, sDOR, dan catat Food Journal 7–14 hari. Jika dalam 2 minggu tidak ada perbaikan atau muncul tanda bahaya di atas, jadwalkan konsultasi ke Sp.A."}
          </p>
        </div>
      </div>
    </section>
  );
}
