import React from "react";
import {
  CalendarClock,
  CheckSquare,
  ClipboardList,
  Download,
  ShieldAlert,
} from "lucide-react";

const WORKSHEET_PDFS = [
  {
    href: "/api/downloads/food-journal-7-hari.pdf",
    title: "Food Journal 7 Hari & Skala BAB (mBSFS-C)",
    desc: "Lembar catat 3 lapis (asupan, reaksi 48–72 jam, respons anak) siap dibawa ke Sp.A.",
    pages: "2 hal A4",
    icon: ClipboardList,
    chipClass: "bg-[#D5F1E8] text-[#0E7C64]",
  },
  {
    href: "/api/downloads/checklist-red-flags.pdf",
    title: "Checklist Red Flags Pertumbuhan & Klinis",
    desc: "Triase tenang acuan PMK No. 2/2020 (P5 WHO 2009), NICE NG75, dan 2 kelompok Kerzner (2015).",
    pages: "2 hal A4",
    icon: ShieldAlert,
    chipClass: "bg-[#FDECEC] text-[#B82B2B]",
  },
  {
    href: "/api/downloads/jadwal-makan-per-usia.pdf",
    title: "Jadwal Makan, Porsi & Tekstur (6–23 Bulan)",
    desc: "Panduan tempel kulkas lengkap dengan 3 Pilar Feeding Rules IDAI & grid rutinitas harian.",
    pages: "2 hal A4",
    icon: CalendarClock,
    chipClass: "bg-[#FFF2C7] text-[#8A5F00]",
  },
  {
    href: "/api/downloads/rencana-aksi-14-hari.pdf",
    title: "Tracker Rencana Aksi 14 Hari Anti-GTM",
    desc: "Peta bertahap 4 fase dua minggu, komposisi menu IDAI (2020), & matriks evaluasi Hari ke-14.",
    pages: "2 hal A4",
    icon: CheckSquare,
    chipClass: "bg-[#E8EBF2] text-[#45557A]",
  },
];

export function WorksheetDownloadsCard() {
  return (
    <section
      aria-labelledby="worksheet-pdf-heading"
      className="no-print mt-6 rounded-3xl border border-[#E7E5DD] bg-white p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C64]">
            LEMBAR KERJA CETAK · A4 SIAP PRINT
          </span>
          <h2
            id="worksheet-pdf-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#1A2744] mt-1"
          >
            Paket 4 Worksheet PDF Kidomido
          </h2>
          <p className="text-sm text-[#4A546B] mt-1">
            Unduh dan cetak untuk ditempel di kulkas atau dibawa langsung saat kontrol ke Dokter Spesialis Anak.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WORKSHEET_PDFS.map((doc) => {
          const Icon = doc.icon;
          return (
            <article
              key={doc.href}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E5DD] bg-[#F6F7F4] p-4 sm:p-5"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${doc.chipClass}`}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#5B6B8F]">
                    {doc.pages} · PDF
                  </span>
                  <h3 className="font-display text-base font-bold text-[#1A2744] mt-0.5">
                    {doc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <a
                  href={doc.href}
                  download
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#12977A] hover:bg-[#0E7C64] px-5 font-display text-sm font-semibold text-white transition-colors no-underline"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh PDF A4</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
