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
  title: "Kidomido | Kursus Anti-GTM Sesuai Pedoman WHO & IDAI",
  description:
    "Panduan lengkap untuk Bunda dan Ayah memahami akar GTM, menyusun MPASI sesuai pedoman WHO dan IDAI, menerapkan Feeding Rules, serta mengenali Red Flags secara tenang dan terstruktur.",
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
