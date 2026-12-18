"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";

export default function DaftarAkunPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [unverifiedConflict, setUnverifiedConflict] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setUnverifiedConflict(false);
    setResendMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        email?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        if (data.code === "UNVERIFIED_ACCOUNT") {
          setUnverifiedConflict(true);
        }
        setError(data.error || "Pendaftaran belum berhasil. Coba lagi sebentar ya, Bunda.");
        setSubmitting(false);
        return;
      }

      setRegisteredEmail(data.email || email.trim());
      setSuccessMessage(
        data.message ||
          "Akun berhasil dibuat. Periksa kotak masuk email Bunda untuk tautan verifikasi."
      );
      setSubmitting(false);
    } catch {
      setError("Koneksi terputus. Periksa jaringan internet lalu coba lagi ya, Bunda.");
      setSubmitting(false);
    }
  }

  async function handleResend(targetEmail: string) {
    if (!targetEmail) return;
    setResending(true);
    setResendMessage("");
    setError("");
    try {
      const res = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal mengirim ulang email verifikasi.");
      } else {
        setResendMessage(
          data.message || "Tautan verifikasi baru telah dikirim ke email Bunda."
        );
      }
    } catch {
      setError("Koneksi terputus saat mengirim ulang verifikasi.");
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="auth" />

      <main className="flex-1 mx-auto w-full max-w-md px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
          {registeredEmail ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                    Periksa Email Bunda
                  </p>
                  <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                    Akun berhasil dibuat
                  </h1>
                </div>
              </div>

              <p className="text-sm text-[#4A546B] leading-relaxed">{successMessage}</p>

              <div className="rounded-2xl bg-[#F6F7F4] p-4 text-xs text-[#4A546B] space-y-1">
                <div>
                  <span className="text-[#5B6B8F]">Email terdaftar: </span>
                  <strong className="text-[#1A2744]">{registeredEmail}</strong>
                </div>
                <p className="text-[#5B6B8F]">
                  Tautan verifikasi dikirim dari <code>noreply@kidomido.id</code> dan berlaku 24 jam.
                </p>
              </div>

              {resendMessage && (
                <div className="rounded-xl border border-[#12977A]/30 bg-[#D5F1E8]/50 px-3.5 py-2.5 text-xs text-[#0B6652]">
                  {resendMessage}
                </div>
              )}

              {error && (
                <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs text-[#B82B2B]">
                  {error}
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/login"
                  className="km-btn-primary inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm no-underline"
                >
                  <span>Ke Halaman Masuk</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  disabled={resending}
                  onClick={() => void handleResend(registeredEmail)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E5DD] bg-white px-4 font-display text-xs font-semibold text-[#1A2744] hover:bg-[#F6F7F4] cursor-pointer disabled:opacity-60"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{resending ? "Mengirim..." : "Kirim Ulang"}</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
                  <UserPlus className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                    Ruang Member Kidomido
                  </p>
                  <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                    Daftar Akun Baru
                  </h1>
                </div>
              </div>

              <p className="text-sm text-[#4A546B] leading-relaxed mb-6">
                Buat akun Kidomido Bunda untuk menyimpan riwayat kelas dan progres belajar. Kami akan mengirim tautan verifikasi ke email aktif Bunda.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                  >
                    Nama Lengkap Bunda atau Ayah
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Bunda Rina"
                    className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                  >
                    Alamat Email Aktif
                  </label>
                  <input
                    id="reg-email"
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
                    htmlFor="reg-phone"
                    className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                  >
                    Nomor WhatsApp{" "}
                    <span className="font-normal text-[#5B6B8F]">(opsional)</span>
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                  >
                    Password (minimal 8 karakter)
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Buat password akun Bunda"
                      className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 pr-11 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#5B6B8F] hover:bg-[#EFEEE8] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B82B2B] leading-relaxed space-y-2">
                    <p>{error}</p>
                    {unverifiedConflict && (
                      <button
                        type="button"
                        disabled={resending}
                        onClick={() => void handleResend(email.trim())}
                        className="inline-flex items-center gap-1.5 font-display font-bold text-[#0E7C64] hover:underline cursor-pointer"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {resending ? "Mengirim ulang..." : "Kirim Ulang Email Verifikasi"}
                        </span>
                      </button>
                    )}
                  </div>
                )}

                {resendMessage && (
                  <div className="rounded-xl border border-[#12977A]/30 bg-[#D5F1E8]/50 px-3.5 py-2.5 text-xs text-[#0B6652]">
                    {resendMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="km-btn-primary w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Mendaftarkan akun...</span>
                    </>
                  ) : (
                    <>
                      <span>Daftar &amp; Kirim Email Verifikasi</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[#EFEEE8] space-y-3">
                <div className="flex items-start gap-2 text-xs text-[#5B6B8F] leading-relaxed">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
                  <span>
                    Jika Bunda sudah membeli Kursus Anti-GTM, akun otomatis dibuat saat pembayaran lunas dan password sementara dikirim ke email pembelian.
                  </span>
                </div>
                <p className="text-xs text-[#4A546B] text-center">
                  Sudah punya akun?{" "}
                  <Link
                    href="/login"
                    className="font-display font-semibold text-[#0E7C64] hover:underline no-underline"
                  >
                    Masuk ke Kelasku
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </main>

      <LmsFooter />
    </div>
  );
}
