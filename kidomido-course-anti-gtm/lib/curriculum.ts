export type ModuleColorKey = "navy" | "blue" | "teal" | "coral" | "yellow" | "crimson";

export interface CourseSource {
  id: string;
  title: string;
  publisher: string;
  year: number | string;
  url: string;
  accessed?: string;
  verified?: boolean;
  evidence_type?:
    | "pedoman"
    | "systematic_review"
    | "rct"
    | "kohort"
    | "observasional"
    | "edukasi_klinis";
}

export interface VideoAssetConfig {
  html?: string;
  mp4?: string;
  poster?: string;
  captions?: string;
}

export interface LessonMeta {
  id: string;
  module: number;
  moduleSlug: string;
  slug: string;
  fileName: string;
  title: string;
  subtitle: string;
  durationRead: string;
  durationVideo: string;
  freePreview?: boolean;
  isMedical?: boolean;
  video: VideoAssetConfig;
}

export interface ModuleMeta {
  number: number;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  color: ModuleColorKey;
  lessons: LessonMeta[];
}

export interface LessonFrontmatter {
  id: string;
  module: number;
  moduleSlug?: string;
  slug?: string;
  title: string;
  subtitle: string;
  duration_read: string;
  duration_video: string;
  free_preview?: boolean;
  video?: VideoAssetConfig;
  objectives?: string[];
  key_takeaways?: string[];
  evidence_level?: string;
  reviewed_by?: string;
  sources?: CourseSource[];
}

export const COURSE_MODULES: ModuleMeta[] = [
  {
    number: 0,
    slug: "modul-00",
    code: "00",
    title: "Trailer & Cara Belajar",
    shortTitle: "Orientasi",
    description:
      "Kenali alur 5 modul KidoMido Anti-GTM, batas edukasi vs konsultasi medis, dan pemetaan awal kondisi makan si kecil.",
    color: "navy",
    lessons: [
      {
        id: "0.0",
        module: 0,
        moduleSlug: "modul-00",
        slug: "trailer-cara-belajar",
        fileName: "00-00-trailer-cara-belajar.mdx",
        title: "Trailer & Cara Belajar",
        subtitle: "Peta perjalanan belajar, disclaimer medis, dan pre-test singkat",
        durationRead: "5 menit",
        durationVideo: "2:47",
        freePreview: true,
        video: {
          html: "/videos/l-0-0/index.html",
          mp4: "/videos/l-0-0.mp4",
          poster: "/videos/l-0-0.jpg",
          captions: "/videos/l-0-0.vtt",
        },
      },
    ],
  },
  {
    number: 1,
    slug: "modul-01",
    code: "01",
    title: "Problem, Realitas di Rumah & Data Ilmiah GTM",
    shortTitle: "Fenomena & Data GTM",
    description:
      "Memahami apa itu GTM secara objektif, mengenali tiga jebakan pengasuhan tersering, serta data ilmiah di balik urgency penanganan GTM.",
    color: "blue",
    lessons: [
      {
        id: "1.1",
        module: 1,
        moduleSlug: "modul-01",
        slug: "apa-itu-gtm",
        fileName: "01-01-apa-itu-gtm.mdx",
        title: "Apa itu GTM? Normal vs Bermasalah",
        subtitle: "Definisi operasional GTM dan bedanya dengan fase food neophobia",
        durationRead: "7 menit",
        durationVideo: "3:30",
        freePreview: true,
        video: {
          html: "/videos/l-1-1/index.html",
          mp4: "/videos/l-1-1.mp4",
          poster: "/videos/l-1-1.jpg",
          captions: "/videos/l-1-1.vtt",
        },
      },
      {
        id: "1.2",
        module: 1,
        moduleSlug: "modul-01",
        slug: "tiga-jebakan-pengasuhan",
        fileName: "01-02-tiga-jebakan-pengasuhan.mdx",
        title: "Tiga Jebakan Pengasuhan",
        subtitle: "Suap paksa, makan sambil distraksi, dan kompensasi susu berlebih",
        durationRead: "8 menit",
        durationVideo: "4:15",
        video: {
          html: "/videos/l-1-2/index.html",
          mp4: "/videos/l-1-2.mp4",
          poster: "/videos/l-1-2.jpg",
          captions: "/videos/l-1-2.vtt",
        },
      },
      {
        id: "1.3",
        module: 1,
        moduleSlug: "modul-01",
        slug: "data-epidemiologi-gtm",
        fileName: "01-03-data-epidemiologi-gtm.mdx",
        title: "Data Epidemiologi & Kenapa GTM Serius",
        subtitle: "Prevalensi, jendela kritis 6–23 bulan, growth faltering & dampak kognitif",
        durationRead: "8 menit",
        durationVideo: "4:00",
        video: {
          html: "/videos/l-1-3/index.html",
          mp4: "/videos/l-1-3.mp4",
          poster: "/videos/l-1-3.jpg",
          captions: "/videos/l-1-3.vtt",
        },
      },
      {
        id: "1.4",
        module: 1,
        moduleSlug: "modul-01",
        slug: "screen-time-makan-pasif",
        fileName: "01-04-screen-time-makan-pasif.mdx",
        title: "Screen Time & Makan Pasif",
        subtitle: "Korelasi durasi layar dengan GTM dan mekanisme mindless eating",
        durationRead: "7 menit",
        durationVideo: "3:45",
        video: {
          html: "/videos/l-1-4/index.html",
          mp4: "/videos/l-1-4.mp4",
          poster: "/videos/l-1-4.jpg",
          captions: "/videos/l-1-4.vtt",
        },
      },
      {
        id: "1.5",
        module: 1,
        moduleSlug: "modul-01",
        slug: "data-feeding-rules-indonesia",
        fileName: "01-05-data-feeding-rules-indonesia.mdx",
        title: "Feeding Rules: Data Penerapannya di Indonesia",
        subtitle: "Apa kata penelitian lokal tentang aturan makan dan status gizi anak",
        durationRead: "7 menit",
        durationVideo: "3:30",
        video: {
          html: "/videos/l-1-5/index.html",
          mp4: "/videos/l-1-5.mp4",
          poster: "/videos/l-1-5.jpg",
          captions: "/videos/l-1-5.vtt",
        },
      },
    ],
  },
  {
    number: 2,
    slug: "modul-02",
    code: "02",
    title: "Membedah Akar Masalah",
    shortTitle: "Detektif Akar GTM",
    description:
      "Menjadi detektif tenang untuk memetakan faktor medis, saluran cerna, 11 pemicu non-medis, regulasi lapar–kenyang, klasifikasi klinis, dan oromotor.",
    color: "teal",
    lessons: [
      {
        id: "2.1",
        module: 2,
        moduleSlug: "modul-02",
        slug: "anemia-defisiensi-besi",
        fileName: "02-01-anemia-defisiensi-besi.mdx",
        title: "Anemia Defisiensi Besi & Hormon Lapar",
        subtitle: "Mengapa kekurangan zat besi membuat nafsu makan si kecil turun",
        durationRead: "9 menit",
        durationVideo: "4:30",
        isMedical: true,
        video: {
          html: "/videos/l-2-1/index.html",
          mp4: "/videos/l-2-1.mp4",
          poster: "/videos/l-2-1.jpg",
          captions: "/videos/l-2-1.vtt",
        },
      },
      {
        id: "2.2",
        module: 2,
        moduleSlug: "modul-02",
        slug: "alergi-susu-sapi-konstipasi",
        fileName: "02-02-alergi-susu-sapi-konstipasi.mdx",
        title: "Alergi Susu Sapi & Konstipasi Fungsional",
        subtitle: "Gejala saluran cerna tipe lambat dan siklus menahan BAB pemicu cepat kenyang",
        durationRead: "10 menit",
        durationVideo: "4:45",
        isMedical: true,
        video: {
          html: "/videos/l-2-2/index.html",
          mp4: "/videos/l-2-2.mp4",
          poster: "/videos/l-2-2.jpg",
          captions: "/videos/l-2-2.vtt",
        },
      },
      {
        id: "2.3",
        module: 2,
        moduleSlug: "modul-02",
        slug: "gerd-refluks-overfeeding-susu",
        fileName: "02-03-gerd-refluks-overfeeding-susu.mdx",
        title: "GERD/Refluks & Overfeeding Susu",
        subtitle: "Membedakan gumoh normal vs nyeri refluks serta bahaya susu berlebih",
        durationRead: "8 menit",
        durationVideo: "4:00",
        isMedical: true,
        video: {
          html: "/videos/l-2-3/index.html",
          mp4: "/videos/l-2-3.mp4",
          poster: "/videos/l-2-3.jpg",
          captions: "/videos/l-2-3.vtt",
        },
      },
      {
        id: "2.4",
        module: 2,
        moduleSlug: "modul-02",
        slug: "isk-fimosis-laringomalasia",
        fileName: "02-04-isk-fimosis-laringomalasia.mdx",
        title: "ISK/Fimosis & Laringomalasia",
        subtitle: "Penyebab medis yang gejalanya samar dan sering terlewat",
        durationRead: "9 menit",
        durationVideo: "4:30",
        isMedical: true,
        video: {
          html: "/videos/l-2-4/index.html",
          mp4: "/videos/l-2-4.mp4",
          poster: "/videos/l-2-4.jpg",
          captions: "/videos/l-2-4.vtt",
        },
      },
      {
        id: "2.5",
        module: 2,
        moduleSlug: "modul-02",
        slug: "matriks-pemicu-non-medis",
        fileName: "02-05-matriks-pemicu-non-medis.mdx",
        title: "Matriks Pemicu Non-Medis",
        subtitle: "11 penyebab GTM sehari-hari di rumah dan arah solusi praktisnya",
        durationRead: "11 menit",
        durationVideo: "5:00",
        isMedical: true,
        video: {
          html: "/videos/l-2-5/index.html",
          mp4: "/videos/l-2-5.mp4",
          poster: "/videos/l-2-5.jpg",
          captions: "/videos/l-2-5.vtt",
        },
      },
      {
        id: "2.6",
        module: 2,
        moduleSlug: "modul-02",
        slug: "sinyal-lapar-kenyang",
        fileName: "02-06-sinyal-lapar-kenyang.mdx",
        title: "Sinyal Lapar-Kenyang yang Rusak",
        subtitle: "Grazing, kontrol berlebih, dan bukti bahwa self-regulation bisa dilatih ulang",
        durationRead: "8 menit",
        durationVideo: "4:00",
        isMedical: true,
        video: {
          html: "/videos/l-2-6/index.html",
          mp4: "/videos/l-2-6.mp4",
          poster: "/videos/l-2-6.jpg",
          captions: "/videos/l-2-6.vtt",
        },
      },
      {
        id: "2.7",
        module: 2,
        moduleSlug: "modul-02",
        slug: "klasifikasi-klinis-pfd",
        fileName: "02-07-klasifikasi-klinis-pfd.mdx",
        title: "Klasifikasi Klinis & Picky vs Problem Feeder",
        subtitle: "Kerangka Chatoor, Kerzner, Goday (PFD), dan kuesioner reflektif SOS",
        durationRead: "12 menit",
        durationVideo: "5:30",
        isMedical: true,
        video: {
          html: "/videos/l-2-7/index.html",
          mp4: "/videos/l-2-7.mp4",
          poster: "/videos/l-2-7.jpg",
          captions: "/videos/l-2-7.vtt",
        },
      },
      {
        id: "2.8",
        module: 2,
        moduleSlug: "modul-02",
        slug: "oromotor-tekstur-gigi",
        fileName: "02-08-oromotor-tekstur-gigi.mdx",
        title: "Oromotor, Tekstur & Kesehatan Gigi-Mulut",
        subtitle: "Jendela kritis ≤9 bulan, pertumbuhan rahang, dan nyeri gigi tersembunyi",
        durationRead: "9 menit",
        durationVideo: "4:15",
        isMedical: true,
        video: {
          html: "/videos/l-2-8/index.html",
          mp4: "/videos/l-2-8.mp4",
          poster: "/videos/l-2-8.jpg",
          captions: "/videos/l-2-8.vtt",
        },
      },
    ],
  },
  {
    number: 3,
    slug: "modul-03",
    code: "03",
    title: "Fondasi MPASI & Pencegahan Sejak Dini",
    shortTitle: "Fondasi MPASI",
    description:
      "Menyusun teknik MPASI sesuai standar emas WHO & IDAI: 4 pilar, tangga tekstur & porsi, kepadatan energi, dan pengenalan alergen dini.",
    color: "coral",
    lessons: [
      {
        id: "3.1",
        module: 3,
        moduleSlug: "modul-03",
        slug: "empat-pilar-mpasi",
        fileName: "03-01-empat-pilar-mpasi.mdx",
        title: "Empat Pilar MPASI WHO & IDAI",
        subtitle: "Timely, Adequate, Safe, Properly Fed & tanda kesiapan oromotor 6 bulan",
        durationRead: "8 menit",
        durationVideo: "3:45",
        video: {
          html: "/videos/l-3-1/index.html",
          mp4: "/videos/l-3-1.mp4",
          poster: "/videos/l-3-1.jpg",
          captions: "/videos/l-3-1.vtt",
        },
      },
      {
        id: "3.2",
        module: 3,
        moduleSlug: "modul-03",
        slug: "tangga-tekstur-porsi",
        fileName: "03-02-tangga-tekstur-porsi.mdx",
        title: "Tangga Tekstur, Frekuensi & Porsi per Usia",
        subtitle: "Panduan praktis 6–8 bulan, 9–11 bulan, dan 12–23 bulan",
        durationRead: "9 menit",
        durationVideo: "4:15",
        video: {
          html: "/videos/l-3-2/index.html",
          mp4: "/videos/l-3-2.mp4",
          poster: "/videos/l-3-2.jpg",
          captions: "/videos/l-3-2.vtt",
        },
      },
      {
        id: "3.3",
        module: 3,
        moduleSlug: "modul-03",
        slug: "kepadatan-energi-komposisi",
        fileName: "03-03-kepadatan-energi-komposisi.mdx",
        title: "Kepadatan Energi & Komposisi Menu",
        subtitle: "Proporsi makronutrien IDAI dan risiko double protein ekstrem",
        durationRead: "8 menit",
        durationVideo: "4:00",
        video: {
          html: "/videos/l-3-3/index.html",
          mp4: "/videos/l-3-3.mp4",
          poster: "/videos/l-3-3.jpg",
          captions: "/videos/l-3-3.vtt",
        },
      },
      {
        id: "3.4",
        module: 3,
        moduleSlug: "modul-03",
        slug: "pengenalan-alergen-dini",
        fileName: "03-04-pengenalan-alergen-dini.mdx",
        title: "Pengenalan Alergen Dini",
        subtitle: "Bukti studi LEAP, LEAP-On, EAT & panduan AAP/APAPARI",
        durationRead: "9 menit",
        durationVideo: "4:30",
        video: {
          html: "/videos/l-3-4/index.html",
          mp4: "/videos/l-3-4.mp4",
          poster: "/videos/l-3-4.jpg",
          captions: "/videos/l-3-4.vtt",
        },
      },
    ],
  },
  {
    number: 4,
    slug: "modul-04",
    code: "04",
    title: "Tatalaksana Praktis di Rumah",
    shortTitle: "Praktik Meja Makan",
    description:
      "Panduan operasional harian: Feeding Rules, ergonomi duduk, sDOR + protokol 7 langkah, Food Journaling + mBSFS-C, Food Chaining, dan oromotor.",
    color: "yellow",
    lessons: [
      {
        id: "4.1",
        module: 4,
        moduleSlug: "modul-04",
        slug: "tiga-pilar-feeding-rules",
        fileName: "04-01-tiga-pilar-feeding-rules.mdx",
        title: "Tiga Pilar Feeding Rules & Ergonomi Duduk",
        subtitle: "Jadwal, lingkungan, prosedur 30 menit, dan postur high chair stabil",
        durationRead: "9 menit",
        durationVideo: "4:30",
        video: {
          html: "/videos/l-4-1/index.html",
          mp4: "/videos/l-4-1.mp4",
          poster: "/videos/l-4-1.jpg",
          captions: "/videos/l-4-1.vtt",
        },
      },
      {
        id: "4.2",
        module: 4,
        moduleSlug: "modul-04",
        slug: "sdor-protokol-7-langkah",
        fileName: "04-02-sdor-protokol-7-langkah.mdx",
        title: "Division of Responsibility + Protokol 7 Langkah",
        subtitle: "Membagi peran tanpa konflik dan langkah tenang saat anak menolak makan",
        durationRead: "10 menit",
        durationVideo: "5:00",
        video: {
          html: "/videos/l-4-2/index.html",
          mp4: "/videos/l-4-2.mp4",
          poster: "/videos/l-4-2.jpg",
          captions: "/videos/l-4-2.vtt",
        },
      },
      {
        id: "4.3",
        module: 4,
        moduleSlug: "modul-04",
        slug: "food-journaling-mbsfs",
        fileName: "04-03-food-journaling-mbsfs.mdx",
        title: "Food Journaling & Skala BAB mBSFS-C",
        subtitle: "Mencatat data emas harian untuk evaluasi mandiri dan konsultasi dokter",
        durationRead: "8 menit",
        durationVideo: "4:00",
        video: {
          html: "/videos/l-4-3/index.html",
          mp4: "/videos/l-4-3.mp4",
          poster: "/videos/l-4-3.jpg",
          captions: "/videos/l-4-3.vtt",
        },
      },
      {
        id: "4.4",
        module: 4,
        moduleSlug: "modul-04",
        slug: "food-chaining-paparan-berulang",
        fileName: "04-04-food-chaining-paparan-berulang.mdx",
        title: "Food Chaining & Paparan Berulang",
        subtitle: "Memperluas variasi makanan secara bertahap tanpa tekanan",
        durationRead: "9 menit",
        durationVideo: "4:30",
        video: {
          html: "/videos/l-4-4/index.html",
          mp4: "/videos/l-4-4.mp4",
          poster: "/videos/l-4-4.jpg",
          captions: "/videos/l-4-4.vtt",
        },
      },
      {
        id: "4.5",
        module: 4,
        moduleSlug: "modul-04",
        slug: "latihan-oromotor-gigi",
        fileName: "04-05-latihan-oromotor-gigi.mdx",
        title: "Latihan Oromotor & Kebersihan Gigi-Mulut",
        subtitle: "Stimulasi mengunyah aman dan pencegahan karies dini (ECC)",
        durationRead: "8 menit",
        durationVideo: "4:00",
        video: {
          html: "/videos/l-4-5/index.html",
          mp4: "/videos/l-4-5.mp4",
          poster: "/videos/l-4-5.jpg",
          captions: "/videos/l-4-5.vtt",
        },
      },
    ],
  },
  {
    number: 5,
    slug: "modul-05",
    code: "05",
    title: "Red Flags, Evaluasi Pertumbuhan & Kapan Rujuk",
    shortTitle: "Red Flags & Rujukan",
    description:
      "Menetapkan batas klinis yang jelas: membaca kurva WHO/KMS, Red Flags pertumbuhan & klinis, Dental Home, dan jalur kolaborasi multidisiplin.",
    color: "crimson",
    lessons: [
      {
        id: "5.1",
        module: 5,
        moduleSlug: "modul-05",
        slug: "red-flags-pertumbuhan-klinis",
        fileName: "05-01-red-flags-pertumbuhan-klinis.mdx",
        title: "Red Flags Pertumbuhan & Klinis",
        subtitle: "Cara membaca kurva WHO/KMS dan mengenali tanda bahaya klinis",
        durationRead: "10 menit",
        durationVideo: "5:00",
        isMedical: true,
        video: {
          html: "/videos/l-5-1/index.html",
          mp4: "/videos/l-5-1.mp4",
          poster: "/videos/l-5-1.jpg",
          captions: "/videos/l-5-1.vtt",
        },
      },
      {
        id: "5.2",
        module: 5,
        moduleSlug: "modul-05",
        slug: "evaluasi-gigi-dental-home",
        fileName: "05-02-evaluasi-gigi-dental-home.mdx",
        title: "Evaluasi Gigi & Rongga Mulut (Dental Home)",
        subtitle: "Mengapa kunjungan pertama dokter gigi dimulai sebelum usia 12 bulan",
        durationRead: "7 menit",
        durationVideo: "3:30",
        isMedical: true,
        video: {
          html: "/videos/l-5-2/index.html",
          mp4: "/videos/l-5-2.mp4",
          poster: "/videos/l-5-2.jpg",
          captions: "/videos/l-5-2.vtt",
        },
      },
      {
        id: "5.3",
        module: 5,
        moduleSlug: "modul-05",
        slug: "jalur-kolaborasi-multidisiplin",
        fileName: "05-03-jalur-kolaborasi-multidisiplin.mdx",
        title: "Jalur Kolaborasi Multidisiplin",
        subtitle: "Siapa ditemui untuk masalah apa dan cara menyiapkan bekal konsultasi",
        durationRead: "8 menit",
        durationVideo: "4:00",
        isMedical: true,
        video: {
          html: "/videos/l-5-3/index.html",
          mp4: "/videos/l-5-3.mp4",
          poster: "/videos/l-5-3.jpg",
          captions: "/videos/l-5-3.vtt",
        },
      },
    ],
  },
  {
    number: 6,
    slug: "penutup",
    code: "END",
    title: "Penutup: Rencana Aksi 14 Hari, Post-Test & Sertifikat",
    shortTitle: "Aksi 14 Hari & Sertifikat",
    description:
      "Menyusun rencana praktik bertahap 14 hari di rumah, mengerjakan Post-test kelulusan, dan mengunduh worksheet serta sertifikat KidoMido.",
    color: "teal",
    lessons: [
      {
        id: "6.0",
        module: 6,
        moduleSlug: "penutup",
        slug: "rencana-aksi-14-hari-posttest",
        fileName: "06-00-rencana-aksi-14-hari-posttest.mdx",
        title: "Rencana Aksi 14 Hari + Post-Test + Sertifikat",
        subtitle: "Langkah terukur 2 minggu pertama dan evaluasi akhir pemahaman",
        durationRead: "8 menit",
        durationVideo: "3:00",
        video: {
          html: "/videos/l-6-0/index.html",
          mp4: "/videos/l-6-0.mp4",
          poster: "/videos/l-6-0.jpg",
          captions: "/videos/l-6-0.vtt",
        },
      },
    ],
  },
];

export function getAllLessons(): LessonMeta[] {
  return COURSE_MODULES.flatMap((m) => m.lessons);
}

export function getModuleBySlug(moduleSlug: string): ModuleMeta | undefined {
  return COURSE_MODULES.find((m) => m.slug === moduleSlug);
}

export function getLessonMeta(
  moduleSlug: string,
  lessonSlug: string
): LessonMeta | undefined {
  return getAllLessons().find(
    (l) => l.moduleSlug === moduleSlug && l.slug === lessonSlug
  );
}

export function getAdjacentLessons(lessonId: string): {
  prev: LessonMeta | null;
  next: LessonMeta | null;
} {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

export function lessonHref(lesson: Pick<LessonMeta, "moduleSlug" | "slug">): string {
  return `/kelas/anti-gtm/${lesson.moduleSlug}/${lesson.slug}`;
}
