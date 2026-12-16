"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim();

export function trackMetaPixel(
  eventName: "PageView" | "ViewContent" | "Lead" | "InitiateCheckout" | "Purchase",
  params?: Record<string, unknown>,
  eventId?: string
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function" || !PIXEL_ID) {
    return;
  }
  if (eventId) {
    window.fbq("track", eventName, params ?? {}, { eventID: eventId });
  } else {
    window.fbq("track", eventName, params ?? {});
  }
}

function captureUtmCookie(): void {
  if (typeof window === "undefined") return;
  const sp = new URLSearchParams(window.location.search);
  const keys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
  ];
  const found: Record<string, string> = {};
  for (const k of keys) {
    const val = sp.get(k);
    if (val) found[k] = val.slice(0, 200);
  }
  if (Object.keys(found).length > 0) {
    const maxAge = 30 * 86_400;
    const isHttps = window.location.protocol === "https:";
    const domainPart = window.location.hostname.endsWith("kidomido.id")
      ? "; domain=.kidomido.id"
      : "";
    document.cookie = `km_utm=${encodeURIComponent(
      JSON.stringify(found)
    )}; path=/; max-age=${maxAge}; SameSite=Lax${isHttps ? "; Secure" : ""}${domainPart}`;
  }
}

export function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    captureUtmCookie();
    if (PIXEL_ID) {
      trackMetaPixel("PageView");
    }
  }, [pathname]);

  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="kidomido-meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
    </>
  );
}
