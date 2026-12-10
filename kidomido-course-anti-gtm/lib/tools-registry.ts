export type ToolWidgetKey =
  | "food-journal"
  | "kalkulator-susu"
  | "kalkulator-mpasi"
  | "jadwal-makan"
  | "red-flag-checker"
  | "food-chaining"
  | "worksheet-pdf";

export interface CourseToolItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  courseSlug: string;
  courseTitle: string;
  ageRange: string;
  category: string;
  status: "available" | "coming_soon";
  freePreview?: boolean;
  widgetKey?: ToolWidgetKey;
  illustration?: string;
}

export const COURSE_TOOLS: CourseToolItem[] = [
  /* === KURSUS ANTI-GTM (TERSEDIA) === */
  {
    id: "food-journal",
    title: "Food Journal 7 Hari & Skala BAB (mBSFS-C)",
    shortLabel: "Food Journal",
    description:
      "Catat menu, tekstur, durasi sesi, volume susu, skor BAB anak, dan reaksi 48–72 jam — siap ekspor CSV atau cetak PDF ke dokter.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "6–36 Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "food-journal",
  },
  {
    id: "kalkulator-susu",
    title: "Kalkulator Batas Susu Harian",
    shortLabel: "Kalkulator Susu",
    description:
      "Cek proporsi susu harian sesuai usia (IDAI 500–600 mL, ESPGHAN < 500 mL) agar tidak menekan nafsu makan padat.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "6–36 Bulan",
    category: "Makan & Gizi",
    status: "available",
    freePreview: true,
    widgetKey: "kalkulator-susu",
  },
  {
    id: "kalkulator-mpasi",
    title: "Target Energi & Porsi MPASI",
    shortLabel: "Target Energi MPASI",
    description:
      "Hitung kebutuhan energi MPASI harian (200 / 300 / 550 kkal) dan proporsi karbohidrat, protein hewani, serta lemak sehat IDAI.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "6–23 Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "kalkulator-mpasi",
  },
  {
    id: "jadwal-makan",
    title: "Penyusun Jadwal Makan–Susu–Tidur",
    shortLabel: "Penyusun Jadwal",
    description:
      "Susun ritme 3× makan utama + 2× selingan dengan jeda lapar alami 2–3 jam agar sinyal lapar si kecil pulih.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "6–36 Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "jadwal-makan",
  },
  {
    id: "red-flag-checker",
    title: "Red Flag Checker (Pertumbuhan & Klinis)",
    shortLabel: "Red Flag Checker",
    description:
      "Skrining tenang berbasis PMK No. 2/2020 (P5 WHO 2009), NICE NG75, dan 2 kelompok tanda bahaya Kerzner (2015).",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "0–36 Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "red-flag-checker",
  },
  {
    id: "food-chaining",
    title: "Penyusun Jembatan Food Chaining",
    shortLabel: "Food Chaining",
    description:
      "Rancang jembatan bertahap dari makanan yang sudah diterima si kecil menuju makanan target dengan mengubah 1 sifat sensori per langkah.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "12–36+ Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "food-chaining",
  },
  {
    id: "worksheet-pdf",
    title: "Paket 4 Worksheet PDF Siap Cetak (A4)",
    shortLabel: "Worksheet PDF (4)",
    description:
      "Unduh versi cetak Food Journal 7 Hari, Checklist Red Flags, Jadwal Makan per Usia, dan Tracker Rencana Aksi 14 Hari.",
    courseSlug: "anti-gtm",
    courseTitle: "Kursus Anti-GTM",
    ageRange: "6–36 Bulan",
    category: "Makan & Gizi",
    status: "available",
    widgetKey: "worksheet-pdf",
  },

  /* === ALAT DI KELAS LAIN (SEGERA HADIR / TERKUNCI) === */
  {
    id: "mpasi-meal-planner",
    title: "Perencana Menu MPASI 6–12 Bulan & Ceklis Alergen",
    shortLabel: "Perencana MPASI",
    description:
      "Template perencana menu mingguan kaya zat besi heme beserta pelacak pengenalan 9 alergen utama yang aman.",
    courseSlug: "mpasi-pertama",
    courseTitle: "Fondasi MPASI Pertama",
    ageRange: "5–12 Bulan",
    category: "Makan & Gizi",
    status: "coming_soon",
    illustration: "/brand/illo-sprout.svg",
  },
  {
    id: "sleep-wake-log",
    title: "Jurnal Pola Tidur 7 Hari & Kalkulator Wake Window",
    shortLabel: "Jurnal Tidur",
    description:
      "Catat durasi tidur siang-malam, cek jendela bangun sesuai usia, dan siapkan ringkasan pola tidur untuk kontrol dokter.",
    courseSlug: "tidur-nyenyak",
    courseTitle: "Tidur Nyenyak",
    ageRange: "0–24 Bulan",
    category: "Tidur & Rutinitas",
    status: "coming_soon",
    illustration: "/brand/illo-moon.svg",
  },
  {
    id: "speech-milestone-tracker",
    title: "Pelacak Kosakata & Ceklis Milestone Bicara",
    shortLabel: "Pelacak Bicara",
    description:
      "Pantau perkembangan prabahasa hingga kalimat 2–3 kata berbasis panduan CDC/IDAI dan skrining dini speech delay.",
    courseSlug: "bicara-dini",
    courseTitle: "Stimulasi Bicara Dini",
    ageRange: "0–36 Bulan",
    category: "Komunikasi & Bahasa",
    status: "coming_soon",
    illustration: "/brand/illo-speech.svg",
  },
  {
    id: "potty-readiness-log",
    title: "Ceklis Kesiapan 3 Dimensi & Log Toilet Training",
    shortLabel: "Log Toilet Training",
    description:
      "Evaluasi kesiapan fisik-emosional sebelum lepas popok dan catat pola berkemih/BAB harian tanpa tekanan.",
    courseSlug: "toilet-training",
    courseTitle: "Toilet Training",
    ageRange: "18–36 Bulan",
    category: "Kemandirian",
    status: "coming_soon",
    illustration: "/brand/illo-potty.svg",
  },
  {
    id: "tantrum-calm-tracker",
    title: "Peta Pemicu Tantrum & Kartu Skrip Co-Regulation",
    shortLabel: "Peta Tantrum",
    description:
      "Kenali pola pemicu ledakan emosi harian dan simpan skrip respons tegas-hangat siap baca saat situasi genting.",
    courseSlug: "emosi-disiplin-positif",
    courseTitle: "Emosi & Disiplin Positif",
    ageRange: "1–5 Tahun",
    category: "Emosi & Perilaku",
    status: "coming_soon",
    illustration: "/brand/illo-heart.svg",
  },
];
