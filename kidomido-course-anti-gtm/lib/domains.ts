/**
 * Multi-domain routing helpers for Kidomido:
 * - Marketing & product landing pages: https://kidomido.id
 * - Member Area / LMS:                 https://learn.kidomido.id
 * - Localhost / LAN / staging:         single-host mode (relative paths)
 */

export const MARKETING_BASE_URL = (
  process.env.NEXT_PUBLIC_MARKETING_URL || "https://kidomido.id"
).replace(/\/+$/, "");

export const LMS_BASE_URL = (
  process.env.NEXT_PUBLIC_LMS_URL || "https://learn.kidomido.id"
).replace(/\/+$/, "");

function extractHostname(urlOrHost: string): string {
  try {
    if (urlOrHost.includes("://")) {
      return new URL(urlOrHost).hostname.toLowerCase();
    }
    return urlOrHost.split(":")[0].toLowerCase();
  } catch {
    return urlOrHost.toLowerCase();
  }
}

export const MARKETING_HOST = extractHostname(MARKETING_BASE_URL);
export const LMS_HOST = extractHostname(LMS_BASE_URL);

export function isSplitDomainHost(host?: string | null): boolean {
  if (!host) return false;
  const h = extractHostname(host);
  return (
    h === MARKETING_HOST ||
    h === `www.${MARKETING_HOST}` ||
    h === LMS_HOST
  );
}

export function isLmsHost(host?: string | null): boolean {
  if (!host) return false;
  return extractHostname(host) === LMS_HOST;
}

export function isMarketingHost(host?: string | null): boolean {
  if (!host) return false;
  const h = extractHostname(host);
  return h === MARKETING_HOST || h === `www.${MARKETING_HOST}`;
}

/**
 * Build a URL targeting the Marketing domain when running on split-domain production,
 * or keep a relative path on localhost / LAN / staging.
 */
export function getMarketingHref(path: string, currentHost?: string | null): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const host =
    currentHost ??
    (typeof window !== "undefined" ? window.location.host : null);
  if (isLmsHost(host)) {
    return `${MARKETING_BASE_URL}${clean}`;
  }
  return clean;
}

/**
 * Build a URL targeting the LMS domain when running on split-domain production,
 * or keep a relative path on localhost / LAN / staging.
 */
export function getLmsHref(path: string, currentHost?: string | null): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const host =
    currentHost ??
    (typeof window !== "undefined" ? window.location.host : null);
  if (isMarketingHost(host)) {
    return `${LMS_BASE_URL}${clean}`;
  }
  return clean;
}
