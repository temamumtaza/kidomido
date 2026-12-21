import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CourseProvider } from "./components/course/CourseContext";
import { MetaPixel } from "./components/course/MetaPixel";
import {
  DEFAULT_OG_IMAGE,
  PUBLIC_ROBOTS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kidomido Teman Parenting | Katalog Kursus Parenting Ilmiah",
  description:
    "Platform kelas parenting Indonesia yang merujuk pedoman resmi WHO, IDAI, AAP, dan AAPD. Beli terpisah per kelas sesuai fase tumbuh kembang si kecil, dimulai dari Kursus Anti-GTM.",
  robots: PUBLIC_ROBOTS,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Kidomido Teman Parenting | Katalog Kursus Parenting Ilmiah",
    description:
      "Platform kelas parenting Indonesia yang merujuk pedoman resmi WHO, IDAI, AAP, dan AAPD. Beli terpisah per kelas sesuai fase tumbuh kembang si kecil, dimulai dari Kursus Anti-GTM.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kidomido Teman Parenting | Katalog Kursus Parenting Ilmiah",
    description:
      "Platform kelas parenting Indonesia yang merujuk pedoman resmi WHO, IDAI, AAP, dan AAPD. Beli terpisah per kelas sesuai fase tumbuh kembang si kecil, dimulai dari Kursus Anti-GTM.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="min-h-screen antialiased bg-[#F6F7F4] text-[#1A2744]">
        <MetaPixel />
        <CourseProvider>{children}</CourseProvider>
      </body>
    </html>
  );
}
