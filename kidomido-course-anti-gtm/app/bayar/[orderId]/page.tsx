import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { ORDER_AUTH_COOKIE_NAME } from "@/lib/server/identity";
import { InvoicePaymentClient } from "./InvoicePaymentClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tagihan & Status Pembayaran · Kidomido",
  description:
    "Halaman tagihan persisten dan pengecekan status pembayaran resmi Kidomido Kelas Parenting.",
  robots: {
    index: false,
    follow: false,
  },
};

async function resolveCookieToken(orderId: string): Promise<string> {
  try {
    const store = await cookies();
    const raw = store.get(ORDER_AUTH_COOKIE_NAME)?.value;
    if (!raw) return "";
    const parsed = JSON.parse(
      Buffer.from(raw, "base64url").toString("utf8")
    ) as Record<string, unknown>;
    const v = parsed?.[orderId];
    return typeof v === "string" ? v : "";
  } catch {
    return "";
  }
}

export default async function PersistentInvoicePage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ t?: string; from?: string }>;
}) {
  const { orderId } = await params;
  const sp = await searchParams;
  const token = (sp.t || "").trim() || (await resolveCookieToken(orderId));

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-product" />
      <InvoicePaymentClient
        orderId={orderId}
        initialToken={token}
        fromMidtrans={sp.from === "midtrans"}
      />
    </div>
  );
}
