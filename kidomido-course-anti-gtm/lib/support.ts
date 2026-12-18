const RAW_WA_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281236440576"
)
  .replace(/[^\d]/g, "")
  .replace(/^0/, "62");

export const WHATSAPP_NUMBER_INTL = RAW_WA_NUMBER || "6281236440576";

export const SUPPORT_EMAIL =
  (process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "cs@kidomido.id").trim() || "cs@kidomido.id";

export function formatWhatsAppDisplay(intl: string = WHATSAPP_NUMBER_INTL): string {
  const local = intl.startsWith("62") ? `0${intl.slice(2)}` : intl;
  if (local.length >= 11) {
    return `${local.slice(0, 4)}-${local.slice(4, 8)}-${local.slice(8)}`;
  }
  return local;
}

export function getWhatsAppSupportUrl(
  message = "Halo Admin Kidomido, saya ingin bertanya tentang Kursus Anti-GTM."
): string {
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

export function getSupportEmailHref(subject?: string): string {
  if (subject) {
    return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  }
  return `mailto:${SUPPORT_EMAIL}`;
}
