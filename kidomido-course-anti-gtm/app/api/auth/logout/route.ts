import { NextResponse } from "next/server";
import { clearSessionCookie, deleteCurrentSession } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  await deleteCurrentSession();
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
