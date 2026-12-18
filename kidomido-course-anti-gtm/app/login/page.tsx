"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { useCourse } from "@/app/components/course/CourseContext";
import { getMarketingHref } from "@/lib/domains";

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth } = useCourse();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mustSetPassword?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal masuk. Periksa kembali email dan password Bunda dan Ayah.");
        setSubmitting(false);
        return;
      }

      await refreshAuth();

      if (data.mustSetPassword) {
        router.replace("/atur-password");
      } else {
        router.replace("/dashboard");
      }
    } catch {
      setError("Koneksi terputus. Coba lagi sebentar ya, Bunda dan Ayah.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="auth" />

      <main className="mx-auto max-w-md px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Ruang Member Kidomido
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Masuk ke Kelasku
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed mb-6">
            Gunakan email yang dipakai saat pembelian kelas. Jika ini login pertama, masukkan{" "}
            <strong className="text-[#1A2744]">password sementara</strong> yang dikirim ke email Bunda dan Ayah setelah pembayaran berhasil.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Alamat Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5B6B8F]"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bunda@email.com"
                  className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 pl-10 pr-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="font-display text-xs font-semibold text-[#1A2744]"
                >
                  Password
                </label>
                <Link
                  href="/lupa-password"
                  className="font-display text-xs font-semibold text-[#0E7C64] hover:underline no-underline"
                >
                  Lupa password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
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
              <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B82B2B] leading-relaxed">
                {error}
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
                  <span>Memeriksa akun...</span>
                </>
              ) : (
                <>
                  <span>Masuk ke Ruang Belajar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#EFEEE8] space-y-3">
            <div className="flex items-start gap-2 text-xs text-[#5B6B8F] leading-relaxed">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A] mt-0.5" aria-hidden="true" />
              <span>
                Hanya email yang sudah memiliki kelas aktif yang dapat masuk. Progres belajar &amp; Food Journal tersimpan otomatis di akun Bunda dan Ayah.
              </span>
            </div>
            <p className="text-xs text-[#4A546B] text-center">
              Belum memiliki kelas?{" "}
              <a
                href={getMarketingHref("/kelas/anti-gtm")}
                className="font-display font-semibold text-[#0E7C64] hover:underline no-underline"
              >
                Lihat Kursus Anti-GTM
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
