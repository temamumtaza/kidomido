export type CourseAvailability = "available" | "coming_soon";

export interface CatalogCourse {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: string;
  ageRange: string;
  status: CourseAvailability;
  illustration: string;
  chipClass: string;
  badgeLabel: string;
  modulesCount: number;
  lessonsCount: number;
  durationLabel: string;
  priceLabel: string;
  originalPriceLabel?: string;
  accessModel: string;
  detailHref: string;
  lmsHref?: string;
  previewHref?: string;
  releaseNote?: string;
  highlights: string[];
  plannedModules: {
    code: string;
    title: string;
    summary: string;
  }[];
  guidelines: string[];
}

export const CATALOG_COURSES: CatalogCourse[] = [
  {
    slug: "anti-gtm",
    title: "Kursus Anti-GTM: Panduan Praktis Mengatasi Gerakan Tutup Mulut",
    shortTitle: "Kursus Anti-GTM",
    subtitle: "Pahami akar medis dan non-medis hingga praktik meja makan tanpa paksaan",
    description:
      "Panduan lengkap yang disusun dari 106 sumber ilmiah WHO, IDAI, AAP, ESPGHAN, dan AAPD untuk membantu Bunda dan Ayah memahami penyebab GTM, menata jadwal dan tekstur, mempraktikkan sDOR, hingga mengenali Red Flags sejak dini.",
    category: "Makan & Gizi",
    ageRange: "6–36 Bulan",
    status: "available",
    illustration: "/brand/illo-bowl.svg",
    chipClass: "bg-[#D5F1E8] text-[#0E7C64]",
    badgeLabel: "Tersedia Sekarang",
    modulesCount: 5,
    lessonsCount: 21,
    durationLabel: "21 unit · 11 video + 10 panduan interaktif",
    priceLabel: "Mulai Rp 109.000",
    originalPriceLabel: "Rp 249.000",
    accessModel: "Beli terpisah · Akses selamanya",
    detailHref: "/kelas/anti-gtm",
    lmsHref: "/belajar/anti-gtm",
    highlights: [
      "5 Modul inti + Trailer & Rencana Aksi 14 Hari (21 unit ringkas: 11 video inti + 10 panduan interaktif)",
      "6 alat interaktif (Food Journal, mBSFS-C, Kalkulator Susu/MPASI, Jadwal, Food Chaining, Red Flag Checker)",
      "4 Worksheet PDF A4 siap cetak + 106 referensi ilmiah terverifikasi",
      "Pre-test, kuis per lesson, Post-test, & Sertifikat Kidomido",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Memahami GTM & Kebiasaan di Rumah",
        summary: "Batasan GTM, 3 jebakan pengasuhan tersering, dan pentingnya menata makan pada usia 6-23 bulan.",
      },
      {
        code: "02",
        title: "Mencari Akar Penyebab GTM",
        summary: "Rasa, tekstur, tumbuh gigi, suasana makan, screen time, sinyal lapar dan susu, sampai 6 kondisi medis yang menyamar jadi GTM.",
      },
      {
        code: "03",
        title: "Fondasi MPASI & Pencegahan Sejak Dini",
        summary: "4 Pilar MPASI WHO dan IDAI, tangga tekstur dan porsi, kepadatan energi, serta pengenalan alergen dini.",
      },
      {
        code: "04",
        title: "Praktik Harian di Meja Makan",
        summary: "3 Pilar Feeding Rules, posisi duduk, sDOR dan 7 langkah saat menolak makan, Food Journal, Food Chaining, serta latihan oromotor.",
      },
      {
        code: "05",
        title: "Tanda Bahaya (Red Flags), Kurva Tumbuh & Kapan ke Dokter",
        summary: "Kurva WHO/KIA, 2 kelompok Red Flags Kerzner, Dental Home, dan peran tiap tenaga kesehatan.",
      },
    ],
    guidelines: ["WHO (2023)", "IDAI", "AAP", "NASPGHAN & ESPGHAN", "AAPD", "IAUI", "CDC"],
  },
  {
    slug: "mpasi-pertama",
    title: "Panduan Memulai MPASI Pertama Usia 6–12 Bulan",
    shortTitle: "Fondasi MPASI Pertama",
    subtitle: "Persiapan kesiapan makan, tangga tekstur 6–12 bulan, dan menu padat zat besi",
    description:
      "Dirancang khusus untuk orang tua yang bersiap memasuki fase MPASI pertama agar tidak terjebak mitos menu tunggal, takut alergen, atau salah menaikkan tekstur sejak hari ke-180.",
    category: "Makan & Gizi",
    ageRange: "5–12 Bulan",
    status: "coming_soon",
    illustration: "/brand/illo-sprout.svg",
    chipClass: "bg-[#D5F1E8] text-[#0E7C64]",
    badgeLabel: "Segera Hadir",
    modulesCount: 4,
    lessonsCount: 18,
    durationLabel: "Estimasi 18 unit belajar",
    priceLabel: "Beli terpisah saat rilis",
    accessModel: "Pembelian satuan · Tanpa langganan",
    detailHref: "/kelas/mpasi-pertama",
    releaseNote: "Tahap kurasi materi & verifikasi klinis",
    highlights: [
      "Checklist kesiapan fisik & oromotor mulai MPASI 6 bulan",
      "Panduan praktis takaran zat besi heme, lemak sehat, & proporsi IDAI",
      "Protokol aman kenalkan 9 alergen utama bebas risiko tersedak",
      "Template perencana menu mingguan 6–8 & 9–11 bulan siap cetak",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Tanda Kesiapan & Peralatan Inti MPASI",
        summary: "Membedakan kesiapan fisik objektif vs sekadar 'bayi suka lihat orang makan' serta daftar perlengkapan yang benar-benar diperlukan.",
      },
      {
        code: "02",
        title: "Meracik Menu Lengkap & Padat Zat Besi",
        summary: "Cara menyusun menu keluarga versi lumat sejak hari pertama tanpa repot memasak terpisah setiap sesi.",
      },
      {
        code: "03",
        title: "Naik Tekstur Tepat Waktu & Cegah Tersedak",
        summary: "Membedakan gagging vs choking, ukuran potongan aman finger food, dan batas waktu naik tekstur sebelum usia 10 bulan.",
      },
      {
        code: "04",
        title: "Higiene Dapur, Penyimpanan & Pengenalan Alergen",
        summary: "Aturan suhu aman 5 derajat Celsius, food prep mingguan yang efisien, dan jadwal pengenalan alergen dini.",
      },
    ],
    guidelines: ["WHO (2023)", "IDAI", "AAP", "NIAID"],
  },
  {
    slug: "tidur-nyenyak",
    title: "Menata Pola Tidur Bayi & Batita Sesuai Usia",
    shortTitle: "Tidur Nyenyak",
    subtitle: "Pahami biologi tidur bayi-batita, safe sleep, dan rutinitas tidur lembut",
    description:
      "Membantu Bunda dan Ayah menata jam tidur siang dan malam secara realistis sesuai perkembangan otak si kecil, tanpa metode keras yang mengabaikan kebutuhan kelekatan anak.",
    category: "Tidur & Rutinitas",
    ageRange: "0–24 Bulan",
    status: "coming_soon",
    illustration: "/brand/illo-moon.svg",
    chipClass: "bg-[#E8EBF2] text-[#45557A]",
    badgeLabel: "Segera Hadir",
    modulesCount: 4,
    lessonsCount: 16,
    durationLabel: "Estimasi 16 unit belajar",
    priceLabel: "Beli terpisah saat rilis",
    accessModel: "Pembelian satuan · Tanpa langganan",
    detailHref: "/kelas/tidur-nyenyak",
    releaseNote: "Dalam tahap pengembangan kurikulum",
    highlights: [
      "Panduan keamanan tidur (Safe Sleep) terbaru sesuai pedoman AAP",
      "Peta kebutuhan durasi tidur & wake window sesuai usia 0–24 bulan",
      "Strategi menghadapi regresi tidur & terbangun malam berulang",
      "Jurnal pola tidur 7 hari + panduan evaluasi medis (mendengkur/apnea)",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Biologi Tidur Bayi & Keamanan Tidur (Safe Sleep)",
        summary: "Memahami siklus tidur ringan-dalam bayi dan standar lingkungan tidur aman di rumah.",
      },
      {
        code: "02",
        title: "Menata Ritme Siang, Cahaya & Jendela Bangun",
        summary: "Menyelaraskan paparan cahaya pagi, tidur siang terstruktur, dan tekanan tidur alami di malam hari.",
      },
      {
        code: "03",
        title: "Rutinitas Pengantar Tidur Lembut & Responsif",
        summary: "Membangun sinyal konsisten sebelum tidur tanpa drama berkepanjangan atau rasa bersalah.",
      },
      {
        code: "04",
        title: "Transisi Tidur & Red Flags Gangguan Tidur",
        summary: "Kapan bangun malam masih wajar dan kapan perlu konsultasi dokter (mendengkur persisten, bernapas lewat mulut).",
      },
    ],
    guidelines: ["AAP Safe Sleep", "WHO", "IDAI", "AASM"],
  },
  {
    slug: "bicara-dini",
    title: "Stimulasi Bicara & Bahasa Dini di Rumah",
    shortTitle: "Stimulasi Bicara Dini",
    subtitle: "Bangun fondasi komunikasi dua arah dan kenali red flags keterlambatan bicara",
    description:
      "Langkah praktis menstimulasi bahasa ekspresif dan reseptif melalui percakapan sehari-hari, baca buku bersama, pengelolaan screen time, hingga skrining tanda bahaya bicara.",
    category: "Komunikasi & Bahasa",
    ageRange: "0–36 Bulan",
    status: "coming_soon",
    illustration: "/brand/illo-speech.svg",
    chipClass: "bg-[#FFF2C7] text-[#8A5F00]",
    badgeLabel: "Segera Hadir",
    modulesCount: 5,
    lessonsCount: 20,
    durationLabel: "Estimasi 20 unit belajar",
    priceLabel: "Beli terpisah saat rilis",
    accessModel: "Pembelian satuan · Tanpa langganan",
    detailHref: "/kelas/bicara-dini",
    releaseNote: "Dalam tahap pengembangan kurikulum",
    highlights: [
      "Peta milestone prabahasa (kontak mata, menunjuk, babbling) hingga kalimat 2–3 kata",
      "Teknik percakapan serve-and-return & ekspansi kosakata di rutinitas rumah",
      "Fakta ilmiah pengaruh paparan layar pasif & rumah dwibahasa (bilingual)",
      "Checklist Red Flags komunikasi + jalur evaluasi THT, Sp.A, & Terapis Wicara",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Fondasi Prabahasa Sebelum Kata Pertama",
        summary: "Mengapa gestur, atensi bersama, dan pemahaman reseptif sama pentingnya dengan jumlah kata.",
      },
      {
        code: "02",
        title: "Strategi Stimulasi Bahasa di Momen Harian",
        summary: "Self-talk, parallel talk, menunggu giliran (wait time), dan membaca nyaring interaktif 10 menit/hari.",
      },
      {
        code: "03",
        title: "Screen Time, Rumah Dwibahasa & Mitos Bicara",
        summary: "Meluruskan anggapan 'nanti juga lancar sendiri' berdasarkan bukti perkembangan bahasa anak.",
      },
      {
        code: "04",
        title: "Red Flags Speech Delay & Alur Evaluasi Dini",
        summary: "Tanda bahaya per rentang usia (12, 18, 24, 36 bulan) dan peran cek pendengaran sebelum terapi.",
      },
    ],
    guidelines: ["CDC Milestones", "IDAI", "AAP", "ASHA"],
  },
  {
    slug: "toilet-training",
    title: "Toilet Training Bertahap Sesuai Kesiapan Anak",
    shortTitle: "Toilet Training",
    subtitle: "Lepas popok bertahap tanpa memicu fobia toilet atau sembelit fungsional",
    description:
      "Panduan terstruktur membaca tanda kesiapan kandung kemih, motorik, dan emosi anak agar transisi ke toilet berjalan aman serta bebas risiko menahan BAB (stool withholding).",
    category: "Kemandirian",
    ageRange: "18–36 Bulan",
    status: "coming_soon",
    illustration: "/brand/illo-potty.svg",
    chipClass: "bg-[#D5F1E8] text-[#0E7C64]",
    badgeLabel: "Segera Hadir",
    modulesCount: 4,
    lessonsCount: 14,
    durationLabel: "Estimasi 14 unit belajar",
    priceLabel: "Beli terpisah saat rilis",
    accessModel: "Pembelian satuan · Tanpa langganan",
    detailHref: "/kelas/toilet-training",
    releaseNote: "Dalam tahap perencanaan silabus",
    highlights: [
      "Checklist kesiapan 3 dimensi (fisik, kognitif, emosional), bukan patokan usia kaku",
      "Ergonomi duduk di toilet (footrest) agar BAB lancar tanpa mengejan keras",
      "Pencegahan stool withholding & regresi pasca-kecelakaan mengompol",
      "Panduan menyamakan bahasa dan respons netral antar pengasuh di rumah",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Apakah Si Kecil Sudah Siap? (Ceklis 3 Dimensi)",
        summary: "Mengenali sinyal kesiapan biologis dan emosional agar tidak memulai terlalu cepat dengan paksaan.",
      },
      {
        code: "02",
        title: "Menyiapkan Lingkungan, Potty & Ergonomi Duduk",
        summary: "Pemilihan potty atau toilet seat reducer + pijakan kaki untuk posisi anatomis usus yang nyaman.",
      },
      {
        code: "03",
        title: "Tahapan Transisi Harian & Respons Saat Kecelakaan",
        summary: "Rutinitas jeda ke toilet, cara merespons netral tanpa mempermalukan anak, dan transisi luar rumah.",
      },
      {
        code: "04",
        title: "Menghadapi Takut Toilet, Sembelit & Mengompol Malam",
        summary: "Mengatasi penolakan BAB di toilet dan membedakan mengompol malam yang masih fisiologis.",
      },
    ],
    guidelines: ["AAP", "IDAI", "NASPGHAN"],
  },
  {
    slug: "emosi-disiplin-positif",
    title: "Menghadapi Tantrum & Disiplin Positif untuk Balita",
    shortTitle: "Emosi & Disiplin Positif",
    subtitle: "Pahami perkembangan otak emosi balita, co-regulation, dan batas tegas tanpa teriak",
    description:
      "Membekali Bunda dan Ayah kerangka konkret menghadapi ledakan emosi balita di rumah maupun tempat umum, tetap berempati namun konsisten menjaga aturan yang jelas.",
    category: "Emosi & Perilaku",
    ageRange: "1–5 Tahun",
    status: "coming_soon",
    illustration: "/brand/illo-heart.svg",
    chipClass: "bg-[#FFE4E0] text-[#E5483F]",
    badgeLabel: "Segera Hadir",
    modulesCount: 5,
    lessonsCount: 22,
    durationLabel: "Estimasi 22 unit belajar",
    priceLabel: "Beli terpisah saat rilis",
    accessModel: "Pembelian satuan · Tanpa langganan",
    detailHref: "/kelas/emosi-disiplin-positif",
    releaseNote: "Dalam tahap perencanaan silabus",
    highlights: [
      "Peta perkembangan korteks prefrontal balita & pemicu tantrum harian",
      "Langkah cepat co-regulation orang tua agar tidak ikut terpancing marah",
      "Skrip batas tegas-hangat tanpa suap, ancaman, atau label negatif",
      "Strategi membangun kerja sama pada transisi sulit (mandi, tidur, beres mainan)",
    ],
    plannedModules: [
      {
        code: "01",
        title: "Memahami Otak Balita di Balik Tantrum",
        summary: "Membedakan tantrum regulasi emosi normal vs tantrum yang perlu evaluasi perilaku lebih lanjut.",
      },
      {
        code: "02",
        title: "Co-Regulation Saat Emosi Anak Meluap",
        summary: "Teknik regulasi napas orang tua dan respons aman di 60 detik pertama saat anak menangis hebat.",
      },
      {
        code: "03",
        title: "Menetapkan Batas yang Hangat dan Konsisten",
        summary: "Perbedaan permisif, otoriter, dan otoritatif serta contoh kalimat praktis sehari-hari.",
      },
      {
        code: "04",
        title: "Membangun Kebiasaan Kooperatif & Resolusi Konflik Saudara",
        summary: "Mengurangi drama transisi harian, memperbaiki hubungan pasca-konflik, dan melibatkan pasangan.",
      },
    ],
    guidelines: ["AAP Effective Discipline", "CDC Essentials", "WHO"],
  },
];

export function getCourseBySlug(slug: string): CatalogCourse | undefined {
  return CATALOG_COURSES.find((c) => c.slug === slug);
}

export function getAvailableCourses(): CatalogCourse[] {
  return CATALOG_COURSES.filter((c) => c.status === "available");
}

export function getComingSoonCourses(): CatalogCourse[] {
  return CATALOG_COURSES.filter((c) => c.status === "coming_soon");
}
