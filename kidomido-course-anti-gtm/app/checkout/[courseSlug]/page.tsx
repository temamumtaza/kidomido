import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { getAntiGtmPricing } from "@/lib/server/midtrans";
import { CheckoutFormClient } from "./CheckoutFormClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Kursus Anti-GTM · Kidomido",
  description:
    "Lengkapi data pendaftaran Kursus Anti-GTM Kidomido. Tagihan persisten dan detail akses belajar otomatis dikirim ke email Bunda dan Ayah.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CourseCheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ courseSlug: string }>;
  searchParams: Promise<{ paket?: string }>;
}) {
  const { courseSlug } = await params;
  const sp = await searchParams;

  if (courseSlug !== "anti-gtm") {
    notFound();
  }

  const pricing = await getAntiGtmPricing();
  const initialPlan: "basic" | "extra" = sp.paket === "basic" ? "basic" : "extra";

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-product" />
      <CheckoutFormClient
        courseSlug={courseSlug}
        initialPlan={initialPlan}
        pricing={pricing}
      />
    </div>
  );
}
