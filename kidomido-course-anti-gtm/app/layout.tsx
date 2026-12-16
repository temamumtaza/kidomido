import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CourseProvider } from "./components/course/CourseContext";
import { MetaPixel } from "./components/course/MetaPixel";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kidomido — Kursus Anti-GTM Berbasis Bukti Ilmiah",
  description:
    "Panduan lengkap untuk Bunda dan Ayah membedah akar GTM, membangun fondasi MPASI WHO & IDAI, menerapkan Feeding Rules, dan mengenali Red Flags — hangat, terstruktur, tanpa drama.",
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
