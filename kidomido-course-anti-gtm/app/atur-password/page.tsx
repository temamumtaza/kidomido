"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";
import { useCourse } from "@/app/components/course/CourseContext";

export default function AturPasswordPage() {
  const router = useRouter();
  const { authUser, refreshAuth } = useCourse();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (newPassword.trim().length < 8) {
      setError("Password baru minimal 8 karakter ya, Bunda dan Ayah.");
      return;
    }
    if (newPassword.trim() !== confirmPassword.trim()) {
      setError("Konfirmasi password belum cocok.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newPassword: newPassword.trim(),
          confirmPassword: confirmPassword.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal menyimpan password baru.");
        setSubmitting(false);
        return;
      }
      await refreshAuth();
      router.replace("/dashboard");
    } catch {
      setError("Koneksi terputus. Coba lagi sebentar ya.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="auth" />

      <main className="mx-auto max-w-md px-4 sm:px-6 py-12">
        <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Langkah Keamanan Login Pertama
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Buat Password Baru
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed mb-6">
            Selamat datang{authUser?.email ? `, ${authUser.email}` : ""}. Sebelum mulai belajar, ganti password sementara dari email dengan password pribadi yang mudah diingat Bunda dan Ayah.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="new-pw"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Password Baru (minimal 8 karakter)
              </label>
              <div className="relative">
                <input
                  id="new-pw"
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
                htmlFor="confirm-pw"
                className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
              >
                Ulangi Password Baru
              </label>
              <input
                id="confirm-pw"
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
              disabled={submitting}
              className="km-btn-primary w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 text-sm cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Menyimpan password...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan Password &amp; Mulai Belajar</span>
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <LmsFooter />
    </div>
  );
}
