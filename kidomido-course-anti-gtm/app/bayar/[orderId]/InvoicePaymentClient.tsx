"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FlaskConical,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { trackMetaPixel } from "@/app/components/course/MetaPixel";
import {
  SUPPORT_EMAIL,
  formatWhatsAppDisplay,
  getSupportEmailHref,
  getWhatsAppSupportUrl,
} from "@/lib/support";

declare global {
  interface Window {
    snap?: {
      embed?: (
        token: string,
        options: {
          embedId: string;
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
      pay: (
        token: string,
        callbacks?: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

interface OrderApiData {
  orderId: string;
  customerName: string;
  maskedEmail: string;
  maskedPhone: string;
  courseSlug: string;
  planTier: string;
  planLabel: string;
  extraTools: boolean;
  amount: number;
  status: string;
  midtransEnv: string;
  midtransPaymentType: string;
  welcomeEmailSent: boolean;
  invoiceEmailSent: boolean;
  invoiceEmailSentAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  paidAt: string | null;
  snapToken: string;
  snapRedirectUrl: string;
  snapScriptUrl: string;
  clientKey: string;
  lmsLoginUrl: string;
  environmentMismatch: boolean;
}

function formatRp(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

function formatWib(iso: string | null): string {
  if (!iso) return "";
  try {
    return (
      new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(iso)) + " WIB"
    );
  } catch {
    return "";
  }
}

function formatCountdown(msLeft: number): string {
  if (msLeft <= 0) return "00:00:00";
  const totalSec = Math.floor(msLeft / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function formatPaymentTypeLabel(code: string): string {
  const map: Record<string, string> = {
    qris: "QRIS",
    gopay: "GoPay / QRIS",
    bank_transfer: "Transfer Virtual Account",
    echannel: "Mandiri Bill Payment",
    permata: "Permata Virtual Account",
    cstore: "Gerai Retail",
    credit_card: "Kartu Kredit / Debit",
    shopeepay: "ShopeePay",
  };
  return map[code] || code;
}

function loadMidtransSnapScript(url: string, clientKey: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    const existing = document.getElementById("midtrans-snap-js") as HTMLScriptElement | null;
    if (existing) {
      const sameSrc = existing.src === url;
      const sameKey = (existing.getAttribute("data-client-key") || "") === clientKey;
      if (sameSrc && sameKey && window.snap?.embed) {
        return resolve(true);
      }
      if (!sameSrc || !sameKey) {
        existing.remove();
      } else {
        existing.addEventListener("load", () => resolve(Boolean(window.snap?.embed)), {
          once: true,
        });
        existing.addEventListener("error", () => resolve(false), { once: true });
        return;
      }
    }
    const script = document.createElement("script");
    script.id = "midtrans-snap-js";
    script.src = url;
    if (clientKey) script.setAttribute("data-client-key", clientKey);
    script.async = true;
    script.onload = () => resolve(Boolean(window.snap?.embed));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function InvoicePaymentClient({
  orderId,
  initialToken,
  fromMidtrans,
}: {
  orderId: string;
  initialToken: string;
  fromMidtrans: boolean;
}) {
  const router = useRouter();
  const [order, setOrder] = useState<OrderApiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [actionNotice, setActionNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const [embedReady, setEmbedReady] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [msLeft, setMsLeft] = useState<number | null>(null);
  const [lastCheckedLabel, setLastCheckedLabel] = useState("");

  const embeddedTokenRef = useRef<string>("");
  const trackedPurchaseRef = useRef<boolean>(false);

  const fetchOrderStatus = useCallback(
    async (manual = false) => {
      if (manual) {
        setChecking(true);
        setActionError("");
      }
      try {
        const qs = initialToken ? `?t=${encodeURIComponent(initialToken)}` : "";
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}${qs}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as OrderApiData & { error?: string };
        if (!res.ok) {
          setLoadError(
            data.error || "Tagihan tidak dapat dibuka. Periksa kembali tautan dari email."
          );
          setLoading(false);
          setChecking(false);
          return null;
        }

        setOrder(data);
        setLoadError("");
        setLoading(false);
        setChecking(false);
        setLastCheckedLabel(
          new Intl.DateTimeFormat("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );

        if (data.status === "paid" && !trackedPurchaseRef.current) {
          trackedPurchaseRef.current = true;
          trackMetaPixel(
            "Purchase",
            {
              currency: "IDR",
              value: data.amount,
              content_ids: [data.courseSlug],
              content_type: "product",
              order_id: data.orderId,
            },
            data.orderId
          );
        }

        if (manual) {
          if (data.status === "paid") {
            setActionNotice("Pembayaran telah diterima dan akses kelas sudah aktif.");
          } else if (data.status === "pending") {
            setActionNotice(
              "Status terbaru: masih menunggu pembayaran. Jika baru saja transfer atau scan QRIS, tunggu beberapa detik lalu cek ulang."
            );
          }
        }
        return data;
      } catch {
        setLoading(false);
        setChecking(false);
        if (manual) {
          setActionError("Koneksi terputus saat mengecek status. Coba lagi sebentar.");
        } else if (!order) {
          setLoadError("Koneksi terputus saat memuat tagihan. Muat ulang halaman ini.");
        }
        return null;
      }
    },
    [orderId, initialToken, order]
  );

  // Initial fetch
  useEffect(() => {
    void fetchOrderStatus(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, initialToken]);

  // Smart background polling while pending + immediate check when returning from m-banking app
  useEffect(() => {
    if (!order || order.status !== "pending") return;

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchOrderStatus(false);
      }
    }, 6000);

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void fetchOrderStatus(false);
      }
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [order?.status, fetchOrderStatus]);

  // Countdown ticker to expiresAt
  useEffect(() => {
    if (!order?.expiresAt || order.status !== "pending") {
      setMsLeft(null);
      return;
    }
    const targetMs = new Date(order.expiresAt).getTime();
    const tick = () => {
      const diff = targetMs - Date.now();
      setMsLeft(Math.max(0, diff));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [order?.expiresAt, order?.status]);

  // Resend cooldown ticker
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [resendCooldown]);

  // Mount Midtrans Snap Embed directly inside the page (ZERO double popup!)
  useEffect(() => {
    if (!order || order.status !== "pending" || !order.snapToken || !order.clientKey) {
      return;
    }
    if (embeddedTokenRef.current === order.snapToken) {
      return;
    }

    let cancelled = false;

    async function mountEmbed() {
      const ready = await loadMidtransSnapScript(order!.snapScriptUrl, order!.clientKey);
      if (cancelled) return;

      const container = document.getElementById("midtrans-snap-embed");
      if (!ready || !window.snap?.embed || !container) {
        setEmbedFailed(true);
        return;
      }

      // Guard against duplicate embed mounts
      if (embeddedTokenRef.current === order!.snapToken) return;
      embeddedTokenRef.current = order!.snapToken;
      container.innerHTML = "";
      setEmbedFailed(false);
      setEmbedReady(true);

      try {
        window.snap.embed(order!.snapToken, {
          embedId: "midtrans-snap-embed",
          onSuccess: () => {
            void fetchOrderStatus(true);
          },
          onPending: () => {
            void fetchOrderStatus(false);
          },
          onError: () => {
            void fetchOrderStatus(false);
          },
          onClose: () => {
            void fetchOrderStatus(false);
          },
        });
      } catch {
        embeddedTokenRef.current = "";
        setEmbedFailed(true);
      }
    }

    void mountEmbed();
    return () => {
      cancelled = true;
    };
  }, [
    order?.status,
    order?.snapToken,
    order?.snapScriptUrl,
    order?.clientKey,
    fetchOrderStatus,
  ]);

  async function handleCopyOrderId() {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopiedOrder(true);
      setTimeout(() => setCopiedOrder(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  }

  async function handleCopyPersistentLink() {
    try {
      const url = window.location.href.split("&from=")[0];
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  }

  async function handleResendEmail() {
    setResending(true);
    setActionError("");
    setActionNotice("");
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(orderId)}/resend-invoice`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: initialToken }),
        }
      );
      const data = (await res.json()) as { ok?: boolean; maskedEmail?: string; error?: string };
      if (!res.ok || !data.ok) {
        setActionError(data.error || "Gagal mengirim ulang email tagihan.");
      } else {
        setActionNotice(
          `Email tagihan berhasil dikirim ulang ke ${data.maskedEmail || order?.maskedEmail}.`
        );
        setResendCooldown(60);
      }
    } catch {
      setActionError("Koneksi terputus saat mengirim ulang email.");
    } finally {
      setResending(false);
    }
  }

  async function handleCancelOrder() {
    setCancelling(true);
    setActionError("");
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: initialToken }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        alreadyPaid?: boolean;
        error?: string;
      };
      if (data.alreadyPaid) {
        setConfirmCancel(false);
        setCancelling(false);
        await fetchOrderStatus(true);
        return;
      }
      if (!res.ok || !data.ok) {
        setActionError(data.error || "Gagal membatalkan tagihan.");
        setCancelling(false);
        return;
      }
      router.push(`/checkout/${order?.courseSlug || "anti-gtm"}`);
    } catch {
      setActionError("Koneksi terputus saat membatalkan tagihan.");
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-8 text-center shadow-sm">
          <Loader2 className="h-7 w-7 animate-spin text-[#12977A] mx-auto mb-3" />
          <p className="font-display text-base font-semibold text-[#1A2744]">
            Memuat tagihan dan status pembayaran...
          </p>
          <p className="text-xs text-[#5B6B8F] mt-1">No. Pesanan: {orderId}</p>
        </div>
      </main>
    );
  }

  if (loadError || !order) {
    return (
      <main className="mx-auto max-w-xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FDECEC] text-[#B82B2B]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-xl font-bold text-[#1A2744]">
                Tagihan tidak dapat diakses
              </h1>
              <p className="text-sm text-[#4A546B] mt-1 leading-relaxed">
                {loadError || "Tautan tagihan tidak ditemukan atau sudah tidak berlaku."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/checkout/anti-gtm"
              className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <span>Kembali ke Halaman Pendaftaran</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppSupportUrl(
                `Halo Admin Kidomido, saya butuh bantuan membuka tagihan ${orderId}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Hubungi Admin Kidomido
            </a>
          </div>
        </div>
      </main>
    );
  }

  const isPaid = order.status === "paid";
  const isPending = order.status === "pending";
  const isClosed = !isPaid && !isPending;
  const isSandbox = order.midtransEnv === "sandbox";

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-7 sm:py-10">
      {/* Sandbox Mode Notice */}
      {isSandbox && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#F3D58D] bg-[#FFF2C7] px-4 py-3 text-xs sm:text-sm text-[#8A5F00]">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>Mode Uji Coba Midtrans Sandbox:</strong> Gunakan{" "}
              <a
                href="https://simulator.sandbox.midtrans.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline"
              >
                Midtrans Payment Simulator
              </a>{" "}
              untuk menyimulasikan pembayaran QRIS atau Virtual Account.
            </span>
          </div>
        </div>
      )}

      {/* 3-Step Indicator */}
      <nav aria-label="Tahapan pendaftaran" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
          <li className="inline-flex items-center gap-2 rounded-full bg-[#D5F1E8] px-3.5 py-1.5 font-display font-semibold text-[#0E7C64]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Data Pembeli</span>
          </li>
          <li className="text-[#9AA6BE]" aria-hidden="true">
            /
          </li>
          <li
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display font-semibold ${
              isPaid
                ? "bg-[#D5F1E8] text-[#0E7C64]"
                : isPending
                  ? "bg-[#1A2744] text-white"
                  : "bg-[#FDECEC] text-[#B82B2B]"
            }`}
          >
            {isPaid ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#12977A] text-[11px] font-bold text-white">
                2
              </span>
            )}
            <span>Pembayaran</span>
          </li>
          <li className="text-[#9AA6BE]" aria-hidden="true">
            /
          </li>
          <li
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display font-semibold ${
              isPaid
                ? "bg-[#12977A] text-white"
                : "border border-[#E7E5DD] bg-white text-[#5B6B8F]"
            }`}
          >
            {isPaid ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7F4] text-[11px] font-bold text-[#5B6B8F]">
                3
              </span>
            )}
            <span>Akses Aktif</span>
          </li>
        </ol>
      </nav>

      {/* STATE 1: PAID */}
      {isPaid && (
        <section className="mx-auto max-w-2xl rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3.5 mb-6">
            <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Pembayaran Dikonfirmasi
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Selamat datang di Kidomido
              </h1>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F6F7F4] p-4 sm:p-5 text-sm text-[#4A546B] mb-6 space-y-2">
            <div className="flex justify-between gap-3">
              <span className="text-[#5B6B8F]">Nomor Pesanan</span>
              <strong className="font-mono text-[#1A2744]">{order.orderId}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#5B6B8F]">Paket</span>
              <strong className="text-right text-[#1A2744]">{order.planLabel}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#5B6B8F]">Total Dibayar</span>
              <strong className="text-[#0E7C64] tabular-nums">{formatRp(order.amount)}</strong>
            </div>
            {order.midtransPaymentType && (
              <div className="flex justify-between gap-3">
                <span className="text-[#5B6B8F]">Metode</span>
                <strong className="text-[#1A2744]">
                  {formatPaymentTypeLabel(order.midtransPaymentType)}
                </strong>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <span className="text-[#5B6B8F]">Email Akun</span>
              <strong className="text-[#1A2744]">{order.maskedEmail}</strong>
            </div>
            {order.paidAt && (
              <div className="flex justify-between gap-3">
                <span className="text-[#5B6B8F]">Waktu Lunas</span>
                <strong className="text-[#1A2744]">{formatWib(order.paidAt)}</strong>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#D5F1E8] bg-[#D5F1E8]/40 p-4 sm:p-5 mb-6">
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
              <div className="text-sm text-[#1A2744] leading-relaxed">
                <strong className="font-display block mb-1.5">
                  Langkah Masuk ke Ruang Belajar:
                </strong>
                <ol className="list-decimal pl-5 space-y-1.5 text-[#4A546B]">
                  <li>
                    Buka kotak masuk (atau folder Spam/Promosi) email{" "}
                    <strong className="text-[#1A2744]">{order.maskedEmail}</strong> untuk melihat{" "}
                    <strong className="text-[#1A2744]">password sementara</strong>.
                  </li>
                  <li>
                    Klik tombol <strong>Masuk ke Ruang Belajar</strong> di bawah lalu login memakai email dan password sementara tersebut.
                  </li>
                  <li>
                    Saat login pertama, sistem akan meminta Bunda dan Ayah membuat password pribadi baru agar akun aman.
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={order.lmsLoginUrl}
              className="km-btn-primary inline-flex min-h-[50px] items-center gap-2 rounded-xl px-6 text-sm no-underline"
            >
              <span>Masuk ke Ruang Belajar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={getWhatsAppSupportUrl(
                `Halo Admin Kidomido, pesanan saya ${order.orderId} sudah lunas dan saya butuh bantuan masuk akun.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Butuh Bantuan Login?
            </a>
          </div>
        </section>
      )}

      {/* STATE 2: EXPIRED / CANCELLED / FAILED */}
      {isClosed && (
        <section className="mx-auto max-w-xl rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FDECEC] text-[#B82B2B]">
              <XCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#B82B2B]">
                {order.status === "cancel" ? "Tagihan Dibatalkan" : "Tagihan Kedaluwarsa"}
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                {order.status === "cancel"
                  ? "Pesanan ini telah dibatalkan"
                  : "Batas waktu pembayaran telah berakhir"}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed">
            Tidak ada dana yang terpotong untuk pesanan <code className="font-mono text-[#1A2744]">{order.orderId}</code>. Bunda dan Ayah dapat membuat pesanan baru kapan saja untuk melanjutkan pendaftaran.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/checkout/${order.courseSlug}?paket=${order.planTier === "basic" ? "basic" : "extra"}`}
              className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <span>Buat Pesanan Baru</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppSupportUrl(
                `Halo Admin Kidomido, tagihan ${order.orderId} kedaluwarsa tapi saya merasa sudah membayar. Mohon dicek.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Sudah Terlanjur Transfer? Hubungi Admin
            </a>
          </div>
        </section>
      )}

      {/* STATE 3: PENDING (PERSISTENT PAYMENT & LIVE STATUS CHECKER) */}
      {isPending && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Left: Embedded Midtrans Snap Payment Panel (ZERO popup!) */}
          <section className="lg:col-span-7 space-y-4">
            <div className="rounded-3xl border border-[#E7E5DD] bg-white p-4 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#EFEEE8]">
                <div>
                  <h1 className="font-display text-xl font-bold text-[#1A2744]">
                    Pilih Metode &amp; Selesaikan Pembayaran
                  </h1>
                  <p className="text-xs text-[#5B6B8F] mt-0.5">
                    {fromMidtrans
                      ? "Jika sudah membayar, klik Cek Status Pembayaran di bawah."
                      : "QRIS, GoPay, dan Virtual Account tampil langsung di halaman ini tanpa jendela popup."}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2C7] px-3 py-1 font-display text-xs font-semibold text-[#8A5F00]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Menunggu Pembayaran</span>
                </span>
              </div>

              {order.environmentMismatch ? (
                <div className="rounded-2xl border border-[#F3D58D] bg-[#FFF2C7]/60 p-5 text-sm text-[#8A5F00] space-y-3">
                  <p>
                    Tagihan ini dibuat pada mode pembayaran berbeda ({order.midtransEnv}). Silakan buat pesanan baru untuk melanjutkan pembayaran.
                  </p>
                  <Link
                    href={`/checkout/${order.courseSlug}`}
                    className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm no-underline"
                  >
                    <span>Buat Pesanan Baru</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Midtrans Snap Embed Container */}
                  <div className="relative rounded-2xl border border-[#EFEEE8] bg-[#F6F7F4]/50 overflow-hidden min-h-[580px]">
                    {!embedReady && !embedFailed && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <Loader2 className="h-7 w-7 animate-spin text-[#12977A] mb-3" />
                        <p className="font-display text-sm font-semibold text-[#1A2744]">
                          Memuat metode pembayaran Midtrans...
                        </p>
                        <p className="text-xs text-[#5B6B8F] mt-1">
                          QRIS · GoPay · Virtual Account BCA, BNI, BRI, Mandiri, BSI, Permata
                        </p>
                      </div>
                    )}
                    <div
                      id="midtrans-snap-embed"
                      className="w-full min-h-[580px]"
                    />
                  </div>

                  {/* Fallback if iframe blocked by exotic in-app WebView */}
                  {(embedFailed || order.snapRedirectUrl) && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6B8F]">
                      <span>
                        {embedFailed
                          ? "Browser ini membatasi tampilan pembayaran tertanam."
                          : "Tampilan pembayaran kurang pas di layar HP?"}
                      </span>
                      {order.snapRedirectUrl && (
                        <a
                          href={order.snapRedirectUrl}
                          className="inline-flex items-center gap-1 font-display font-semibold text-[#0E7C64] hover:underline"
                        >
                          <span>Buka halaman Midtrans penuh</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Live Status Check Action Bar */}
            <div className="rounded-2xl border border-[#E7E5DD] bg-white p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#1A2744]">
                    Sudah transfer atau scan QRIS?
                  </p>
                  <p className="text-xs text-[#5B6B8F]">
                    Status dicek otomatis setiap beberapa detik
                    {lastCheckedLabel ? ` (terakhir diperiksa ${lastCheckedLabel})` : ""}.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={checking}
                  onClick={() => void fetchOrderStatus(true)}
                  className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${checking ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{checking ? "Mengecek..." : "Cek Status Sekarang"}</span>
                </button>
              </div>

              {actionNotice && (
                <div className="rounded-xl bg-[#D5F1E8]/50 border border-[#12977A]/25 px-3.5 py-2.5 text-xs text-[#0B6652]">
                  {actionNotice}
                </div>
              )}
              {actionError && (
                <div className="rounded-xl bg-[#FDECEC] border border-[#D93B3B]/25 px-3.5 py-2.5 text-xs text-[#B82B2B]">
                  {actionError}
                </div>
              )}
            </div>
          </section>

          {/* Right: Persistent Invoice Summary & Controls */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-sm space-y-4">
              {/* Countdown */}
              {msLeft !== null && (
                <div className="rounded-2xl bg-[#1A2744] p-4 text-white flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-[11px] font-semibold uppercase tracking-wider text-[#D5F1E8]">
                      Batas Waktu Pembayaran
                    </p>
                    <p className="text-xs text-[#C7D1E6] mt-0.5">
                      {formatWib(order.expiresAt)}
                    </p>
                  </div>
                  <span className="font-display text-xl font-bold tabular-nums text-[#FFF2C7]">
                    {formatCountdown(msLeft)}
                  </span>
                </div>
              )}

              {/* Detail Tagihan */}
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B6B8F]">No. Pesanan</span>
                  <button
                    type="button"
                    onClick={handleCopyOrderId}
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-[#1A2744] hover:text-[#0E7C64] cursor-pointer"
                    title="Salin nomor pesanan"
                  >
                    <span>{order.orderId}</span>
                    {copiedOrder ? (
                      <Check className="h-3.5 w-3.5 text-[#12977A]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#5B6B8F]" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="text-[#5B6B8F]">Paket</span>
                  <span className="text-right font-semibold text-[#1A2744]">
                    {order.planLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#5B6B8F]">Email Akun</span>
                  <span className="font-medium text-[#1A2744]">{order.maskedEmail}</span>
                </div>

                {order.maskedPhone && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#5B6B8F]">WhatsApp</span>
                    <span className="font-medium text-[#1A2744]">{order.maskedPhone}</span>
                  </div>
                )}

                <div className="border-t border-[#EFEEE8] pt-3 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#1A2744]">
                    Total Tagihan
                  </span>
                  <span className="font-display text-2xl font-bold text-[#0E7C64] tabular-nums">
                    {formatRp(order.amount)}
                  </span>
                </div>
              </div>

              {/* Persistent Link & Email Box */}
              <div className="rounded-2xl bg-[#F6F7F4] p-4 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-[#4A546B] leading-relaxed">
                  <Mail className="h-4 w-4 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
                  <span>
                    {order.invoiceEmailSent
                      ? `Tautan tagihan ini juga sudah kami kirim ke ${order.maskedEmail}. Bunda dan Ayah dapat menutup halaman ini lalu membukanya kembali dari email kapan saja.`
                      : `Simpan tautan halaman ini atau kirim ke email ${order.maskedEmail} agar mudah dibuka ulang.`}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyPersistentLink}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-white px-3 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#EFEEE8]/60 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#12977A]" aria-hidden="true" />
                        <span>Tautan Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Tautan</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={resending || resendCooldown > 0}
                    onClick={handleResendEmail}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-white px-3 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#EFEEE8]/60 cursor-pointer disabled:opacity-55"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {resending
                        ? "Mengirim..."
                        : resendCooldown > 0
                          ? `Tunggu ${resendCooldown} dtk`
                          : "Kirim ke Email"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Cancel & Change Package */}
              <div className="border-t border-[#EFEEE8] pt-3">
                {!confirmCancel ? (
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    className="w-full min-h-[42px] rounded-xl text-xs font-display font-semibold text-[#5B6B8F] hover:bg-[#F6F7F4] hover:text-[#1A2744] transition-colors cursor-pointer"
                  >
                    Salah pilih paket? Batalkan &amp; ganti paket
                  </button>
                ) : (
                  <div className="rounded-2xl border border-[#D93B3B]/25 bg-[#FDECEC]/60 p-3.5 space-y-2.5">
                    <p className="text-xs text-[#B82B2B] leading-relaxed">
                      Batalkan tagihan ini agar Bunda dan Ayah bisa memilih paket lain? Pastikan belum menyelesaikan transfer untuk tagihan ini.
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={cancelling}
                        onClick={handleCancelOrder}
                        className="flex-1 min-h-[40px] rounded-xl bg-[#B82B2B] px-3 font-display text-xs font-semibold text-white hover:bg-[#991F1F] cursor-pointer disabled:opacity-60"
                      >
                        {cancelling ? "Membatalkan..." : "Ya, Batalkan Tagihan"}
                      </button>
                      <button
                        type="button"
                        disabled={cancelling}
                        onClick={() => setConfirmCancel(false)}
                        className="min-h-[40px] rounded-xl border border-[#E7E5DD] bg-white px-3 font-display text-xs font-semibold text-[#1A2744] cursor-pointer"
                      >
                        Tidak Jadi
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2 pt-1 text-[11px] text-[#5B6B8F] leading-relaxed">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
                <span>
                  Diproses oleh <strong>PT Infinity Grup Indonesia</strong> melalui Midtrans. Butuh bantuan?{" "}
                  <a
                    href={getWhatsAppSupportUrl(
                      `Halo Admin Kidomido, saya butuh bantuan untuk tagihan ${order.orderId}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0E7C64] hover:underline"
                  >
                    WhatsApp Admin ({formatWhatsAppDisplay()})
                  </a>{" "}
                  atau{" "}
                  <a
                    href={getSupportEmailHref(`Bantuan Tagihan ${order.orderId}`)}
                    className="font-semibold text-[#0E7C64] hover:underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
