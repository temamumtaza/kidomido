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
  durationVideo?: string;
  freePreview?: boolean;
  isMedical?: boolean;
  video?: VideoAssetConfig;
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
  duration_video?: string;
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
      "Kenali alur 5 modul Anti-GTM, batas materi edukasi dan konsultasi dokter, serta cek awal pola makan si kecil.",
    color: "navy",
    lessons: [
      {
        id: "0.0",
        module: 0,
        moduleSlug: "modul-00",
        slug: "trailer-cara-belajar",
        fileName: "00-00-trailer-cara-belajar.mdx",
        title: "Trailer & Cara Belajar",
        subtitle: "Alur 5 modul, batas edukasi vs konsultasi dokter, dan pre-test awal",
        durationRead: "5 menit",
        durationVideo: "2:51",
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
    title: "Memahami GTM & Kebiasaan di Rumah",
    shortTitle: "Memahami GTM",
    description:
      "Kenali apa itu GTM, tiga jebakan pengasuhan tersering, dan alasan pola makan perlu ditata sejak awal.",
    color: "blue",
    lessons: [
      {
        id: "1.1",
        module: 1,
        moduleSlug: "modul-01",
        slug: "apa-itu-gtm",
        fileName: "01-01-apa-itu-gtm.mdx",
        title: "Apa itu GTM? Normal vs Bermasalah",
        subtitle: "Batasan GTM dan bedanya dengan fase wajar food neophobia",
        durationRead: "7 menit",
        durationVideo: "3:22",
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
        subtitle: "Suap paksa, makan sambil distraksi, dan pemberian susu berlebih",
        durationRead: "8 menit",
        durationVideo: "3:02",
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
        title: "Kenapa GTM Perlu Ditangani Serius",
        subtitle: "Angka kejadian GTM, masa penting 6-23 bulan, dan risiko gagal tumbuh",
        durationRead: "8 menit",
      },
    ],
  },
  {
    number: 2,
    slug: "modul-02",
    code: "02",
    title: "Mencari Akar Penyebab GTM",
    shortTitle: "Akar Penyebab GTM",
    description:
      "Pahami penyebab GTM satu per satu, dari rasa, tekstur, layar, suasana pengasuh, sinyal lapar dan susu, sampai kondisi medis yang sering menyamar jadi GTM.",
    color: "teal",
    lessons: [
      {
        id: "2.1",
        module: 2,
        moduleSlug: "modul-02",
        slug: "rasa-tekstur-oromotor-gigi",
        fileName: "02-01-rasa-tekstur-oromotor-gigi.mdx",
        title: "Rasa, Tekstur, Oromotor & Tumbuh Gigi",
        subtitle: "Kenapa si kecil bosan, mengemut, kesulitan mengunyah, atau menolak makan saat tumbuh gigi",
        durationRead: "7 menit",
        durationVideo: "3:41",
        isMedical: false,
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
        slug: "suasana-screen-time-pengasuh",
        fileName: "02-02-suasana-screen-time-pengasuh.mdx",
        title: "Suasana Meja Makan, Screen Time & Pola Pengasuh",
        subtitle: "Dampak layar dan tekanan emosi saat makan, serta menyamakan aturan serumah",
        durationRead: "8 menit",
        durationVideo: "4:03",
        isMedical: false,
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
        slug: "sinyal-lapar-susu-perilaku",
        fileName: "02-03-sinyal-lapar-susu-perilaku.mdx",
        title: "Sinyal Lapar, Batas Susu & Pilih-Pilih Makan",
        subtitle: "Efek ngemil sela dan susu berlebih pada lapar, batas susu harian, serta bedanya picky eater dan problem feeder",
        durationRead: "8 menit",
        durationVideo: "3:58",
        isMedical: false,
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
        slug: "kondisi-kesehatan-pemicu-gtm",
        fileName: "02-04-kondisi-kesehatan-pemicu-gtm.mdx",
        title: "Kondisi Kesehatan yang Sering Menyamar Jadi GTM",
        subtitle: "Skrining awal 6 kondisi medis yang sering luput: ADB, alergi susu, sembelit, refluks, ISK/fimosis, dan laringomalasia",
        durationRead: "9 menit",
        isMedical: true,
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
      "Susun MPASI sesuai pedoman resmi WHO dan IDAI: 4 pilar, tangga tekstur dan porsi, kepadatan energi, serta pengenalan alergen dini.",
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
        durationVideo: "3:24",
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
        durationVideo: "3:40",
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
      },
    ],
  },
  {
    number: 4,
    slug: "modul-04",
    code: "04",
    title: "Praktik Harian di Meja Makan",
    shortTitle: "Praktik Meja Makan",
    description:
      "Langkah praktik di rumah: Feeding Rules, posisi duduk, sDOR dan 7 langkah saat menolak makan, Food Journaling, mBSFS-C, Food Chaining, serta latihan oromotor.",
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
        durationVideo: "3:35",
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
        title: "Pembagian Peran Makan (sDOR) & 7 Langkah Saat Anak Menolak",
        subtitle: "Membagi peran orang tua dan anak tanpa konflik saat sesi makan",
        durationRead: "10 menit",
        durationVideo: "3:32",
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
        subtitle: "Mencatat menu, durasi makan, dan konsistensi BAB untuk evaluasi harian dan bekal ke dokter",
        durationRead: "8 menit",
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
      },
    ],
  },
  {
    number: 5,
    slug: "modul-05",
    code: "05",
    title: "Tanda Bahaya (Red Flags), Kurva Tumbuh & Kapan ke Dokter",
    shortTitle: "Red Flags & Rujukan",
    description:
      "Kenali batas aman penanganan di rumah: membaca kurva WHO/KMS, tanda bahaya pertumbuhan dan klinis, Dental Home, serta peran tiap tenaga kesehatan.",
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
        durationVideo: "4:07",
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
        isMedical: true,
      },
      {
        id: "5.3",
        module: 5,
        moduleSlug: "modul-05",
        slug: "jalur-kolaborasi-multidisiplin",
        fileName: "05-03-jalur-kolaborasi-multidisiplin.mdx",
        title: "Memilih Tenaga Kesehatan & Bekal Konsultasi",
        subtitle: "Siapa ditemui untuk masalah apa dan cara menyiapkan bekal konsultasi",
        durationRead: "8 menit",
        isMedical: true,
      },
    ],
  },
  {
    number: 6,
    slug: "penutup",
    code: "END",
    title: "Rencana Aksi 14 Hari, Post-Test & Sertifikat",
    shortTitle: "Aksi 14 Hari & Sertifikat",
    description:
      "Susun rencana praktik bertahap 14 hari di rumah, kerjakan Post-test kelulusan, dan unduh lembar kerja serta sertifikat Kidomido.",
    color: "teal",
    lessons: [
      {
        id: "6.0",
        module: 6,
        moduleSlug: "penutup",
        slug: "rencana-aksi-14-hari-posttest",
        fileName: "06-00-rencana-aksi-14-hari-posttest.mdx",
        title: "Rencana Aksi 14 Hari, Post-Test & Sertifikat",
        subtitle: "Panduan praktik 2 minggu di rumah dan kuis kelulusan kelas",
        durationRead: "8 menit",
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
