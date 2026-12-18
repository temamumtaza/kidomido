"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { trackMetaPixel } from "./MetaPixel";
import {
  formatWhatsAppDisplay,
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

export interface LivePricingData {
  basic: {
    tier: "basic" | "extra";
    title: string;
    shortLabel: string;
    amount: number;
    originalAmount: number;
    extraTools: boolean;
  };
  extra: {
    tier: "basic" | "extra";
    title: string;
    shortLabel: string;
    amount: number;
    originalAmount: number;
    extraTools: boolean;
  };
  clientKey: string;
  snapScriptUrl: string;
  checkoutEnabled: boolean;
}

const FALLBACK_PRICING: LivePricingData = {
  basic: {
    tier: "basic",
    title: "Kursus Anti-GTM Kidomido (Paket Belajar)",
    shortLabel: "Paket Belajar",
    amount: 109_000,
    originalAmount: 249_000,
    extraTools: false,
  },
  extra: {
    tier: "extra",
    title: "Kursus Anti-GTM Kidomido + Ekstra Tools",
    shortLabel: "Paket Lengkap + Ekstra Tools",
    amount: 129_000,
    originalAmount: 299_000,
    extraTools: true,
  },
  clientKey: "",
  snapScriptUrl: "https://app.midtrans.com/snap/snap.js",
  checkoutEnabled: true,
};

function formatRp(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

function loadMidtransSnapScript(url: string, clientKey: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.snap) return resolve(true);
    const existing = document.getElementById("midtrans-snap-js");
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.snap)));
      return;
    }
    const script = document.createElement("script");
    script.id = "midtrans-snap-js";
    script.src = url;
    if (clientKey) script.setAttribute("data-client-key", clientKey);
    script.async = true;
    script.onload = () => resolve(Boolean(window.snap));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutModal({
  open,
  onClose,
  initialPlan = "extra",
  pricing: initialPricing,
}: {
  open: boolean;
  onClose: () => void;
  initialPlan?: "basic" | "extra";
  pricing?: LivePricingData | null;
}) {
  const [pricing, setPricing] = useState<LivePricingData>(
    initialPricing || FALLBACK_PRICING
  );
  const [plan, setPlan] = useState<"basic" | "extra">(initialPlan);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setPlan(initialPlan);
  }, [initialPlan]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch("/api/pricing")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: LivePricingData | null) => {
        if (active && data?.basic && data?.extra) {
          setPricing(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open]);

  if (!open) return null;

  const activePlan = plan === "extra" ? pricing.extra : pricing.basic;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout/midtrans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: "anti-gtm",
          plan,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          paymentMethod: "all",
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        orderId?: string;
        snapToken?: string;
        redirectUrl?: string;
        checkoutEventId?: string;
        amount?: number;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal memproses pesanan. Coba lagi sebentar ya.");
        setSubmitting(false);
        return;
      }

      trackMetaPixel(
        "InitiateCheckout",
        {
          currency: "IDR",
          value: data.amount ?? activePlan.amount,
          content_ids: ["anti-gtm"],
          content_type: "product",
          content_name: activePlan.title,
        },
        data.checkoutEventId
      );

      // Prefer Midtrans Snap inline popup when clientKey available; fallback to redirectUrl
      if (data.snapToken && pricing.clientKey) {
        const snapReady = await loadMidtransSnapScript(
          pricing.snapScriptUrl,
          pricing.clientKey
        );
        if (snapReady && window.snap) {
          setSubmitting(false);
          window.snap.pay(data.snapToken, {
            onSuccess: () => {
              window.location.href = `/checkout/selesai?order_id=${encodeURIComponent(
                data.orderId || ""
              )}`;
            },
            onPending: () => {
              window.location.href = `/checkout/selesai?order_id=${encodeURIComponent(
                data.orderId || ""
              )}`;
            },
            onError: () => {
              window.location.href = `/checkout/gagal?order_id=${encodeURIComponent(
                data.orderId || ""
              )}`;
            },
            onClose: () => {
              setSubmitting(false);
            },
          });
          return;
        }
      }

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
        return;
      }

      setError("Tautan pembayaran tidak tersedia. Silakan coba lagi.");
      setSubmitting(false);
    } catch {
      setError("Koneksi terputus. Periksa jaringan internet Bunda dan Ayah lalu coba lagi.");
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1A30]/60 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[#E7E5DD] bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#EFEEE8] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D5F1E8] text-[#0E7C64]">
              <CreditCard className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="checkout-modal-title"
                className="font-display text-lg font-bold text-[#1A2744]"
              >
                Daftar Kursus Anti-GTM
              </h2>
              <p className="text-xs text-[#5B6B8F]">
                Bayar sekali · Akses selamanya · Tanpa langganan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela checkout"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E5DD] text-[#5B6B8F] hover:bg-[#F6F7F4] hover:text-[#1A2744] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {/* Pilihan Varian Harga Live Midtrans */}
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F] mb-2.5">
              Pilih Paket Kelas
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPlan("basic")}
                className={`text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                  plan === "basic"
                    ? "border-[#12977A] bg-[#D5F1E8]/35 ring-2 ring-[#12977A]/20"
                    : "border-[#E7E5DD] bg-white hover:border-[#12977A]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-sm font-bold text-[#1A2744]">
                    Paket Belajar
                  </span>
                  {plan === "basic" && (
                    <CheckCircle2 className="h-4 w-4 text-[#12977A] shrink-0" />
                  )}
                </div>
                <p className="font-display text-lg font-bold text-[#1A2744] tabular-nums mt-1">
                  {formatRp(pricing.basic.amount)}
                </p>
                <p className="text-[11px] text-[#5B6B8F] mt-1 leading-snug">
                  21 unit materi, 11 video inti, kuis, 106 sumber ilmiah, &amp; Sertifikat.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPlan("extra")}
                className={`relative text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                  plan === "extra"
                    ? "border-[#12977A] bg-[#D5F1E8]/40 ring-2 ring-[#12977A]/25"
                    : "border-[#E7E5DD] bg-white hover:border-[#12977A]/50"
                }`}
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2C7] px-2 py-0.5 font-display text-[10px] font-semibold text-[#8A5F00] mb-1">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  Rekomendasi Kidomido
                </span>
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-sm font-bold text-[#1A2744]">
                    + Ekstra Tools
                  </span>
                  {plan === "extra" && (
                    <CheckCircle2 className="h-4 w-4 text-[#12977A] shrink-0" />
                  )}
                </div>
                <p className="font-display text-lg font-bold text-[#0E7C64] tabular-nums mt-1">
                  {formatRp(pricing.extra.amount)}
                </p>
                <p className="text-[11px] text-[#5B6B8F] mt-1 leading-snug">
                  Semua Paket Belajar + 6 Alat Interaktif (Food Journal, Jadwal, Red Flags) + 4 Worksheet PDF A4.
                </p>
              </button>
            </div>
          </div>

          {/* Data Pembeli */}
          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="checkout-name"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Nama Lengkap Bunda atau Ayah
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Bunda Rina"
                className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-email"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Alamat Email Aktif{" "}
                <span className="font-normal text-[#5B6B8F]">
                  (akses &amp; password sementara dikirim ke sini)
                </span>
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="bunda@email.com"
                className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
              />
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Nomor WhatsApp{" "}
                <span className="font-normal text-[#5B6B8F]">(opsional, untuk bantuan)</span>
              </label>
              <input
                id="checkout-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B82B2B]">
              {error}
            </div>
          )}

          {/* Ringkasan & Tombol Bayar */}
          <div className="rounded-2xl bg-[#F6F7F4] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#5B6B8F]">{activePlan.shortLabel}</p>
              <p className="font-display text-xl font-bold text-[#1A2744] tabular-nums">
                {formatRp(activePlan.amount)}
              </p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="km-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Menyiapkan...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Lanjut Bayar</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2 text-[11px] text-[#5B6B8F] leading-relaxed">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>
                <strong>Garansi Kepuasan 7 Hari</strong> · Pembayaran aman via <strong>Midtrans</strong> (QRIS, GoPay, VA BCA/BNI/BRI/Mandiri/BSI/CIMB/Permata). Begitu lunas, detail login &amp; password sementara otomatis terkirim ke email Bunda dan Ayah.
              </span>
            </div>
            <p className="text-[11px] text-[#5B6B8F] text-center">
              Butuh bantuan saat bayar?{" "}
              <a
                href={getWhatsAppSupportUrl(
                  "Halo Admin Kidomido, saya butuh bantuan saat checkout Kursus Anti-GTM."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display font-bold text-[#0E7C64] hover:underline"
              >
                Chat WhatsApp Admin ({formatWhatsAppDisplay()})
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
