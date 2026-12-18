"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { trackMetaPixel } from "@/app/components/course/MetaPixel";
import { getLmsHref } from "@/lib/domains";
import {
  SUPPORT_EMAIL,
  formatWhatsAppDisplay,
  getSupportEmailHref,
  getWhatsAppSupportUrl,
} from "@/lib/support";
import type { AntiGtmPricingCatalog } from "@/lib/server/midtrans";

function formatRp(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

interface ConflictState {
  code: "ALREADY_ENROLLED" | "PENDING_PLAN_CONFLICT" | "PENDING_OTHER_CONTACT";
  message: string;
  maskedEmail?: string;
  maskedPhone?: string;
  loginUrl?: string;
  forgotPasswordUrl?: string;
  existingOrderId?: string;
  existingPlanLabel?: string;
  existingAmount?: number;
  existingInvoiceUrl?: string;
}

export function CheckoutFormClient({
  courseSlug,
  initialPlan,
  pricing,
}: {
  courseSlug: string;
  initialPlan: "basic" | "extra";
  pricing: AntiGtmPricingCatalog;
}) {
  const router = useRouter();
  const [plan, setPlan] = useState<"basic" | "extra">(initialPlan);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState<ConflictState | null>(null);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const activePlan = plan === "extra" ? pricing.extra : pricing.basic;
  const isSandbox = pricing.midtransEnv === "sandbox";

  async function submitCheckout(replacePending = false) {
    setError("");
    setConflict(null);
    setResendMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout/midtrans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug,
          plan,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          paymentMethod: "all",
          replacePending,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        resumed?: boolean;
        orderId?: string;
        amount?: number;
        invoiceUrl?: string;
        checkoutEventId?: string;
        code?: ConflictState["code"];
        error?: string;
        maskedEmail?: string;
        maskedPhone?: string;
        loginUrl?: string;
        forgotPasswordUrl?: string;
        existingOrderId?: string;
        existingPlanLabel?: string;
        existingAmount?: number;
        existingInvoiceUrl?: string;
      };

      if (!res.ok || !data.ok) {
        if (
          data.code === "ALREADY_ENROLLED" ||
          data.code === "PENDING_PLAN_CONFLICT" ||
          data.code === "PENDING_OTHER_CONTACT"
        ) {
          setConflict({
            code: data.code,
            message: data.error || "Terdeteksi pendaftaran sebelumnya.",
            maskedEmail: data.maskedEmail,
            maskedPhone: data.maskedPhone,
            loginUrl: data.loginUrl,
            forgotPasswordUrl: data.forgotPasswordUrl,
            existingOrderId: data.existingOrderId,
            existingPlanLabel: data.existingPlanLabel,
            existingAmount: data.existingAmount,
            existingInvoiceUrl: data.existingInvoiceUrl,
          });
        } else {
          setError(data.error || "Gagal memproses pesanan. Coba lagi sebentar ya.");
        }
        setSubmitting(false);
        return;
      }

      if (!data.resumed && data.checkoutEventId) {
        trackMetaPixel(
          "InitiateCheckout",
          {
            currency: "IDR",
            value: data.amount ?? activePlan.amount,
            content_ids: [courseSlug],
            content_type: "product",
            content_name: activePlan.title,
          },
          data.checkoutEventId
        );
      }

      if (data.invoiceUrl) {
        router.push(data.invoiceUrl);
        return;
      }

      setError("Halaman tagihan tidak tersedia. Muat ulang halaman lalu coba lagi.");
      setSubmitting(false);
    } catch {
      setError("Koneksi terputus. Periksa jaringan internet Bunda dan Ayah lalu coba lagi.");
      setSubmitting(false);
    }
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submitCheckout(false);
  }

  async function handleResendExistingInvoice() {
    if (!conflict?.existingOrderId) return;
    setResending(true);
    setResendMessage("");
    setError("");
    try {
      const res = await fetch(
        `/api/orders/${encodeURIComponent(conflict.existingOrderId)}/resend-invoice`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email.trim(),
            phone: phone.trim(),
          }),
        }
      );
      const data = (await res.json()) as { ok?: boolean; maskedEmail?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal mengirim ulang email tagihan.");
      } else {
        setResendMessage(
          `Tautan tagihan berhasil dikirim ulang ke ${data.maskedEmail || conflict.maskedEmail || "email terdaftar"}. Periksa kotak masuk atau folder Spam/Promosi.`
        );
      }
    } catch {
      setError("Koneksi terputus saat mengirim ulang email tagihan.");
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 py-7 sm:py-10">
      {/* Mode Sandbox Banner */}
      {isSandbox && (
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#F3D58D] bg-[#FFF2C7] px-4 py-3 text-xs sm:text-sm font-medium text-[#8A5F00]">
          <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            <strong>Mode Uji Coba Midtrans Sandbox:</strong> Transaksi tidak memotong saldo sungguhan. Gunakan simulator pembayaran Sandbox di halaman berikutnya.
          </span>
        </div>
      )}

      {/* 3-Step Indicator */}
      <nav aria-label="Tahapan pendaftaran" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
          <li className="inline-flex items-center gap-2 rounded-full bg-[#1A2744] px-3.5 py-1.5 font-display font-semibold text-white">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#12977A] text-[11px] font-bold">
              1
            </span>
            <span>Data Pembeli</span>
          </li>
          <li className="text-[#9AA6BE]" aria-hidden="true">
            /
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-[#E7E5DD] bg-white px-3.5 py-1.5 font-display font-medium text-[#5B6B8F]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7F4] text-[11px] font-bold text-[#5B6B8F]">
              2
            </span>
            <span>Pembayaran</span>
          </li>
          <li className="text-[#9AA6BE]" aria-hidden="true">
            /
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-[#E7E5DD] bg-white px-3.5 py-1.5 font-display font-medium text-[#5B6B8F]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7F4] text-[11px] font-bold text-[#5B6B8F]">
              3
            </span>
            <span>Akses Aktif</span>
          </li>
        </ol>
      </nav>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Form */}
        <section className="lg:col-span-7 rounded-3xl border border-[#E7E5DD] bg-white p-5 sm:p-7 shadow-sm">
          <div className="mb-6">
            <h1 className="font-display text-2xl sm:text-[26px] font-bold text-[#1A2744] leading-tight">
              Daftar Kursus Anti-GTM
            </h1>
            <p className="mt-1.5 text-sm text-[#5B6B8F]">
              Isi data di bawah untuk membuat tagihan resmi. Tautan pembayaran dan status pesanan otomatis dikirim ke email Bunda dan Ayah.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            {/* Pilihan Paket */}
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F] mb-2.5">
                1. Pilih Paket Belajar
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setPlan("basic");
                    setConflict(null);
                  }}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer min-h-[44px] ${
                    plan === "basic"
                      ? "border-[#12977A] bg-[#D5F1E8]/35 ring-2 ring-[#12977A]/20"
                      : "border-[#E7E5DD] bg-white hover:border-[#12977A]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#1A2744]">
                      Paket Belajar
                    </span>
                    {plan === "basic" && (
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#12977A] shrink-0" />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold text-[#1A2744] tabular-nums">
                      {formatRp(pricing.basic.amount)}
                    </span>
                    <span className="text-xs text-[#7B879F] line-through tabular-nums">
                      {formatRp(pricing.basic.originalAmount)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5B6B8F] mt-1.5 leading-relaxed">
                    21 unit materi, 11 video inti, kuis evaluasi, 106 sumber ilmiah, dan sertifikat.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPlan("extra");
                    setConflict(null);
                  }}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer min-h-[44px] ${
                    plan === "extra"
                      ? "border-[#12977A] bg-[#D5F1E8]/40 ring-2 ring-[#12977A]/25"
                      : "border-[#E7E5DD] bg-white hover:border-[#12977A]/50"
                  }`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF2C7] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#8A5F00] mb-1.5">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Rekomendasi Kidomido
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#1A2744]">
                      Paket Lengkap + Ekstra Tools
                    </span>
                    {plan === "extra" && (
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#12977A] shrink-0" />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold text-[#0E7C64] tabular-nums">
                      {formatRp(pricing.extra.amount)}
                    </span>
                    <span className="text-xs text-[#7B879F] line-through tabular-nums">
                      {formatRp(pricing.extra.originalAmount)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5B6B8F] mt-1.5 leading-relaxed">
                    Semua Paket Belajar + 6 Alat Praktik Harian di HP + 4 Worksheet PDF A4 siap cetak.
                  </p>
                </button>
              </div>
            </div>

            {/* Data Pembeli */}
            <div className="space-y-4">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F]">
                2. Data Pemilik Akun
              </p>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                >
                  Nama Lengkap Bunda atau Ayah <span className="text-[#B82B2B]">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Bunda Rina"
                  className="w-full min-h-[48px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-4 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                >
                  Alamat Email Aktif <span className="text-[#B82B2B]">*</span>
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bunda@email.com"
                  className="w-full min-h-[48px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-4 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                />
                <p className="mt-1 text-xs text-[#5B6B8F]">
                  Tautan tagihan dan password sementara ruang belajar dikirim ke email ini.
                </p>
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                >
                  Nomor WhatsApp Aktif <span className="text-[#B82B2B]">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="081234567890"
                  className="w-full min-h-[48px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-4 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                />
                <p className="mt-1 text-xs text-[#5B6B8F]">
                  Dipakai untuk mencegah pendaftaran ganda di kelas yang sama serta bantuan kendala transaksi.
                </p>
              </div>
            </div>

            {/* Error alert */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-[#D93B3B]/30 bg-[#FDECEC] px-4 py-3 text-sm text-[#B82B2B]"
              >
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {/* Resend success notice */}
            {resendMessage && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#12977A]/30 bg-[#D5F1E8]/50 px-4 py-3 text-sm text-[#0B6652]">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{resendMessage}</span>
              </div>
            )}

            {/* Structured Anti-Duplicate Conflict Cards */}
            {conflict?.code === "ALREADY_ENROLLED" && (
              <div className="rounded-2xl border border-[#12977A]/35 bg-[#D5F1E8]/40 p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <KeyRound className="h-5 w-5 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#1A2744]">
                      Akses Kursus Anti-GTM sudah aktif
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                      {conflict.message}
                      {conflict.maskedEmail ? ` Akun terdaftar: ${conflict.maskedEmail}.` : ""} Agar tidak membayar dua kali, silakan langsung masuk ke ruang belajar.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={conflict.loginUrl || getLmsHref("/login")}
                    className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm no-underline"
                  >
                    <span>Masuk ke Ruang Belajar</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={conflict.forgotPasswordUrl || getLmsHref("/lupa-password")}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E7E5DD] bg-white px-4 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
                  >
                    Lupa Password
                  </a>
                </div>
              </div>
            )}

            {conflict?.code === "PENDING_PLAN_CONFLICT" && (
              <div className="rounded-2xl border border-[#F3D58D] bg-[#FFF2C7]/55 p-4 sm:p-5 space-y-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#1A2744]">
                    Masih ada tagihan aktif untuk paket lain
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                    Tagihan <strong>{conflict.existingPlanLabel}</strong>{" "}
                    {typeof conflict.existingAmount === "number"
                      ? `(${formatRp(conflict.existingAmount)}) `
                      : ""}
                    dengan nomor <code className="font-mono text-[#1A2744]">{conflict.existingOrderId}</code> masih menunggu pembayaran. Pilih salah satu langkah berikut:
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {conflict.existingInvoiceUrl && (
                    <button
                      type="button"
                      onClick={() => router.push(conflict.existingInvoiceUrl!)}
                      className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm cursor-pointer"
                    >
                      <span>Lanjutkan Tagihan Sebelumnya</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => submitCheckout(true)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1A2744]/20 bg-white px-4 font-display text-xs sm:text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Batalkan Lama &amp; Ganti ke {activePlan.shortLabel}</span>
                  </button>
                </div>
              </div>
            )}

            {conflict?.code === "PENDING_OTHER_CONTACT" && (
              <div className="rounded-2xl border border-[#F3D58D] bg-[#FFF2C7]/55 p-4 sm:p-5 space-y-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#1A2744]">
                    Tagihan aktif sudah dibuat sebelumnya
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A546B] mt-1 leading-relaxed">
                    Sudah ada tagihan yang menunggu pembayaran untuk Kursus Anti-GTM menggunakan email atau nomor WhatsApp ini (terdaftar di <strong>{conflict.maskedEmail}</strong>). Demi keamanan data, tautan tagihan hanya bisa dikirim ke email terdaftar tersebut.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    disabled={resending}
                    onClick={handleResendExistingInvoice}
                    className="km-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 text-xs sm:text-sm cursor-pointer disabled:opacity-60"
                  >
                    {resending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Mengirim...</span>
                      </>
                    ) : (
                      <>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Kirim Ulang Tautan Tagihan ke Email Terdaftar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="km-btn-primary w-full inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl px-6 text-base cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>Menyiapkan halaman pembayaran...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Lanjut ke Pembayaran · {formatRp(activePlan.amount)}</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 rounded-3xl border border-[#E7E5DD] bg-white p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F]">
              Ringkasan Pesanan
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-[#1A2744]">
              {activePlan.title}
            </h2>
            <p className="text-xs text-[#5B6B8F] mt-0.5">
              Bayar sekali · Akses selamanya · Tanpa langganan bulanan
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-[#4A546B]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>5 Modul + 21 Unit (11 Video Inti + 10 Panduan Interaktif)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>Pre-test, Kuis Evaluasi, Post-test &amp; Sertifikat</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>106 Referensi Ilmiah Terverifikasi (WHO, IDAI, AAP)</span>
            </li>
            {activePlan.extraTools && (
              <>
                <li className="flex items-start gap-2.5 font-medium text-[#1A2744]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
                  <span>6 Alat Praktik Harian Interaktif di HP</span>
                </li>
                <li className="flex items-start gap-2.5 font-medium text-[#1A2744]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
                  <span>4 Worksheet PDF A4 Siap Cetak</span>
                </li>
              </>
            )}
          </ul>

          <div className="border-t border-[#EFEEE8] pt-4 space-y-2">
            <div className="flex items-center justify-between text-sm text-[#5B6B8F]">
              <span>Harga normal</span>
              <span className="line-through tabular-nums">
                {formatRp(activePlan.originalAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#1A2744]">
                Total Tagihan
              </span>
              <span className="font-display text-2xl font-bold text-[#0E7C64] tabular-nums">
                {formatRp(activePlan.amount)}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F6F7F4] p-4 space-y-2.5 text-xs text-[#4A546B] leading-relaxed">
            <div className="flex items-start gap-2">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>
                <strong>Garansi Kepuasan 7 Hari:</strong> 100% uang kembali bila materi dirasa tidak membantu sesuai kebijakan pengembalian.
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="h-4.5 w-4.5 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>
                <strong>Tagihan Persisten via Email:</strong> Bunda dan Ayah menerima tautan tagihan yang bisa dibuka ulang kapan saja selama 24 jam.
              </span>
            </div>
            <p className="text-[11px] text-[#5B6B8F] pt-1 border-t border-[#E7E5DD]">
              Pembayaran diproses aman oleh Midtrans (PT Infinity Grup Indonesia): QRIS, GoPay, BCA VA, BNI VA, BRI VA, Mandiri, BSI, CIMB, Permata.
            </p>
          </div>

          <p className="text-xs text-[#5B6B8F] text-center">
            Ada kendala saat mendaftar?{" "}
            <a
              href={getWhatsAppSupportUrl(
                "Halo Admin Kidomido, saya butuh bantuan saat mendaftar Kursus Anti-GTM."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-bold text-[#0E7C64] hover:underline"
            >
              Chat Admin ({formatWhatsAppDisplay()})
            </a>{" "}
            atau email ke{" "}
            <a
              href={getSupportEmailHref("Bantuan Pendaftaran Kursus Anti-GTM")}
              className="font-display font-semibold text-[#0E7C64] hover:underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </aside>
      </div>
    </main>
  );
}
