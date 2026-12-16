import { NextResponse } from "next/server";
import { getAntiGtmPricing } from "@/lib/server/midtrans";

export const dynamic = "force-dynamic";

export async function GET() {
  const catalog = await getAntiGtmPricing();
  return NextResponse.json(catalog, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
