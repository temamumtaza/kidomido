import { NextRequest, NextResponse } from "next/server";
import {
  LMS_BASE_URL,
  MARKETING_BASE_URL,
  MARKETING_HOST,
  isLmsHost,
  isMarketingHost,
} from "@/lib/domains";

const LMS_ONLY_PATHS = [
  "/login",
  "/daftar",
  "/verifikasi-email",
  "/atur-password",
  "/lupa-password",
  "/reset-password",
  "/dashboard",
  "/belajar",
  "/alat",
  "/sertifikat",
  "/kelas/anti-gtm/alat",
  "/kelas/anti-gtm/sumber",
];

const MARKETING_ONLY_PATHS = [
  "/checkout",
  "/bayar",
  "/syarat-ketentuan",
  "/kebijakan-privasi",
  "/kebijakan-pengembalian",
  "/kontak",
];

const NOINDEX_HEADER_VALUE = "noindex, nofollow";

function withNoIndex(res: NextResponse): NextResponse {
  res.headers.set("X-Robots-Tag", NOINDEX_HEADER_VALUE);
  return res;
}

function isPrivateOrNoIndexPath(pathname: string): boolean {
  return (
    pathname === "/checkout" ||
    pathname.startsWith("/checkout/") ||
    pathname === "/bayar" ||
    pathname.startsWith("/bayar/") ||
    pathname === "/hf-player" ||
    pathname.startsWith("/hf-player/") ||
    LMS_ONLY_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ||
    pathname.startsWith("/kelas/anti-gtm/modul-") ||
    pathname.startsWith("/kelas/anti-gtm/penutup")
  );
}

export function middleware(req: NextRequest) {
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").toLowerCase();
  const hostNoPort = host.split(":")[0];
  const { pathname, search } = req.nextUrl;

  // API & healthz should never be indexed
  if (pathname.startsWith("/api/") || pathname === "/healthz") {
    return withNoIndex(NextResponse.next());
  }

  // Never intercept Next internals or static assets
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/brand/") ||
    pathname.startsWith("/fonts/") ||
    pathname.startsWith("/videos/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Canonicalize www.kidomido.id -> kidomido.id (301)
  if (hostNoPort === `www.${MARKETING_HOST}`) {
    return NextResponse.redirect(`${MARKETING_BASE_URL}${pathname}${search}`, 301);
  }

  // Shortlink /anti-gtm -> /kelas/anti-gtm (friendly for Meta Ads URLs)
  if (pathname === "/anti-gtm") {
    const target = isMarketingHost(hostNoPort)
      ? `${MARKETING_BASE_URL}/kelas/anti-gtm${search}`
      : new URL(`/kelas/anti-gtm${search}`, req.url);
    return NextResponse.redirect(target, 308);
  }

  const requestHeaders = new Headers(req.headers);

  // Split-domain enforcement when live on kidomido.id / learn.kidomido.id
  if (isMarketingHost(hostNoPort)) {
    requestHeaders.set("x-km-surface", "marketing");

    // Redirect LMS-only member paths cleanly to learn.kidomido.id
    if (
      LMS_ONLY_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ||
      pathname.startsWith("/kelas/anti-gtm/modul-") ||
      pathname.startsWith("/kelas/anti-gtm/penutup")
    ) {
      return withNoIndex(
        NextResponse.redirect(`${LMS_BASE_URL}${pathname}${search}`, 307)
      );
    }

    const res = NextResponse.next({ request: { headers: requestHeaders } });
    // Checkout, persistent invoice, and internal player pages must never be cached or indexed
    if (
      pathname === "/checkout" ||
      pathname.startsWith("/checkout/") ||
      pathname === "/bayar" ||
      pathname.startsWith("/bayar/") ||
      pathname === "/hf-player" ||
      pathname.startsWith("/hf-player/")
    ) {
      res.headers.set("Cache-Control", "private, no-store");
      res.headers.set("X-Robots-Tag", NOINDEX_HEADER_VALUE);
    } else if (
      pathname === "/" ||
      pathname === "/kelas/anti-gtm" ||
      pathname.startsWith("/kelas/")
    ) {
      // Public marketing pages are safe for short Cloudflare edge caching
      res.headers.set("Cache-Control", "public, s-maxage=120, stale-while-revalidate=600");
    }
    return res;
  }

  if (isLmsHost(hostNoPort)) {
    requestHeaders.set("x-km-surface", "lms");

    // Root of learn.kidomido.id -> /dashboard (always noindex)
    if (pathname === "/") {
      return withNoIndex(NextResponse.redirect(new URL("/dashboard", req.url), 307));
    }

    // Legacy /kelas/anti-gtm on learn.kidomido.id -> /belajar/anti-gtm
    if (pathname === "/kelas/anti-gtm") {
      return withNoIndex(
        NextResponse.redirect(new URL("/belajar/anti-gtm", req.url), 307)
      );
    }

    // Other product landing pages (/kelas/mpasi-pertama, etc.) belong on kidomido.id
    if (
      pathname.startsWith("/kelas/") &&
      !pathname.startsWith("/kelas/anti-gtm/")
    ) {
      return withNoIndex(
        NextResponse.redirect(`${MARKETING_BASE_URL}${pathname}${search}`, 307)
      );
    }

    // Redirect checkout/legal/coming-soon sales pages cleanly to kidomido.id
    if (
      MARKETING_ONLY_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
    ) {
      return withNoIndex(
        NextResponse.redirect(`${MARKETING_BASE_URL}${pathname}${search}`, 307)
      );
    }

    const res = NextResponse.next({ request: { headers: requestHeaders } });
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("X-Robots-Tag", NOINDEX_HEADER_VALUE);
    return res;
  }

  // Single-host mode (localhost, LAN IP, staging)
  requestHeaders.set("x-km-surface", "hybrid");
  const res = NextResponse.next({ request: { headers: requestHeaders } });
  if (isPrivateOrNoIndexPath(pathname)) {
    res.headers.set("X-Robots-Tag", NOINDEX_HEADER_VALUE);
  }
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|woff2|mp3|mp4|vtt|json)$).*)",
  ],
};
