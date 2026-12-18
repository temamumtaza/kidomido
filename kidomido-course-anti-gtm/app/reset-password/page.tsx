"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("Tautan atur ulang password tidak valid atau terpotong.");
      return;
    }
    if (newPassword.trim().length < 8) {
      setError("Password baru minimal 8 karakter.");
      return;
    }
    if (newPassword.trim() !== confirmPassword.trim()) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          newPassword: newPassword.trim(),
          confirmPassword: confirmPassword.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal memperbarui password.");
        setSubmitting(false);
        return;
      }
      setDone(true);
      setSubmitting(false);
    } catch {
      setError("Koneksi terputus. Coba lagi sebentar ya.");
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-[#D5F1E8]/60 border border-[#12977A]/25 p-5 space-y-3">
        <div className="flex items-center gap-2 text-[#0B6652] font-display font-bold text-base">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Password Berhasil Diperbarui</span>
        </div>
        <p className="text-sm text-[#1A2744] leading-relaxed">
          Password baru Bunda dan Ayah sudah aktif. Silakan masuk kembali ke ruang belajar Kidomido.
        </p>
        <Link
          href="/login"
          className="km-btn-primary mt-2 w-full inline-flex min-h-[46px] items-center justify-center rounded-xl px-5 text-sm no-underline"
        >
          Masuk Sekarang
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!token && (
        <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B82B2B]">
          Token reset tidak ditemukan di URL. Buka langsung tautan dari email atau minta tautan baru di{" "}
          <Link href="/lupa-password" className="underline font-semibold">
            Lupa Password
          </Link>
          .
        </div>
      )}

      <div>
        <label
          htmlFor="reset-new-pw"
          className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
        >
          Password Baru (minimal 8 karakter)
        </label>
        <div className="relative">
          <input
            id="reset-new-pw"
            type={show ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimal 8 karakter"
            className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 pr-11 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Sembunyikan password" : "Lihat password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#5B6B8F] hover:bg-[#EFEEE8] cursor-pointer"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div>
        <label
          htmlFor="reset-confirm-pw"
          className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
        >
          Ulangi Password Baru
        </label>
        <input
          id="reset-confirm-pw"
          type={show ? "text" : "password"}
          required
          minLength={8}
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Ketik ulang password baru"
          className="w-full min-h-[46px] rounded-xl border border-[#E7E5DD] bg-[#F6F7F4]/60 px-3.5 text-base text-[#1A2744] focus:border-[#12977A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-[#D93B3B]/30 bg-[#FDECEC] px-3.5 py-2.5 text-xs font-medium text-[#B82B2B]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || !token}
        className="km-btn-primary w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Memperbarui password...</span>
          </>
        ) : (
          <span>Simpan Password Baru</span>
        )}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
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
                Keamanan Akun
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Atur Ulang Password
              </h1>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="py-6 text-center text-sm text-[#5B6B8F]">
                Memuat formulir...
              </div>
            }
          >
            <ResetPasswordForm />
          </Suspense>
        </div>
      </main>
      <LmsFooter />
    </div>
  );
}
