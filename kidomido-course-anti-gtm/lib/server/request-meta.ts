import "server-only";
import type { NextRequest } from "next/server";

export interface RequestMeta {
  ip: string;
  userAgent: string;
  fbp: string;
  fbc: string;
  utm: Record<string, string>;
}

export function extractRequestMeta(req: NextRequest): RequestMeta {
  const cfIp = req.headers.get("cf-connecting-ip");
  const xff = req.headers.get("x-forwarded-for");
  const ip = (cfIp || (xff ? xff.split(",")[0] : "") || "").trim();
  const userAgent = (req.headers.get("user-agent") || "").trim();
  const fbp = req.cookies.get("_fbp")?.value || "";
  const fbc = req.cookies.get("_fbc")?.value || "";

  let utm: Record<string, string> = {};
  const rawUtm = req.cookies.get("km_utm")?.value;
  if (rawUtm) {
    try {
      const parsed = JSON.parse(decodeURIComponent(rawUtm)) as Record<string, unknown>;
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string" && v.length <= 200) {
          utm[k] = v;
        }
      }
    } catch {
      utm = {};
    }
  }

  return { ip, userAgent, fbp, fbc, utm };
}
