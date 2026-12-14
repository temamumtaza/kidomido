import {headers} from "next/headers";
import type { Metadata } from "next";
import {account} from "@/lib/shop";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "./globals.css";
import { CourseProvider } from "./components/course/CourseContext";



export const metadata: Metadata = {
  title: "KidoMido — Kursus Anti-GTM Berbasis Bukti Ilmiah",
  description:
    "Panduan lengkap untuk Bunda dan Ayah membedah akar GTM, membangun fondasi MPASI WHO & IDAI, menerapkan Feeding Rules, dan mengenali Red Flags — hangat, terstruktur, tanpa drama.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const marketing=(await headers()).get("x-km-area")==="marketing";
  const user=marketing?null:await account();
  return (
    <html lang="id" style={{"--font-poppins":"Poppins"} as React.CSSProperties}>
      <body className="min-h-screen antialiased bg-[#F6F7F4] text-[#1A2744]">
        {!marketing&&<div className="bg-[#1A2744] text-white text-xs print:hidden"><div className="mx-auto max-w-6xl flex items-center justify-between gap-3 py-2 px-4">
 <span>Demo privat · Tanpa tagihan</span>
 {user?<form action="/aksi" method="post" className="flex items-center gap-4">
 <a href={user.email===process.env.ADMIN_EMAIL?"/penjualan":"/dashboard"}>{user.email===process.env.ADMIN_EMAIL?"Penjualan":"Kelasku"}</a>
 <button className="underline cursor-pointer" name="action" value="logout">Keluar</button></form>:<a className="underline" href="/masuk">Masuk / Daftar</a>}
 </div></div>}
 <CourseProvider key={user?.uid||"guest"} uid={user?.uid||"guest"} plan={user?.plan} owned={!!user?.receipt}>{children}</CourseProvider>
      </body>
    </html>
  );
}
