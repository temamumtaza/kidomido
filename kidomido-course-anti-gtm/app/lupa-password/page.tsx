"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Loader2, Mail } from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";

export default function LupaPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentMessage, setSentMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Gagal memproses permintaan. Coba lagi sebentar ya.");
        setSubmitting(false);
        return;
      }

      setSentMessage(
        data.message ||
          "Jika email tersebut terdaftar sebagai member aktif Kidomido, tautan atur ulang password telah kami kirim."
      );
      setSubmitting(false);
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
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6B8F] hover:text-[#1A2744] no-underline mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke halaman Masuk</span>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EBF2] text-[#45557A]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#5B6B8F]">
                Pemulihan Akun
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Lupa Password
              </h1>
            </div>
          </div>

          {sentMessage ? (
            <div className="rounded-2xl bg-[#D5F1E8]/60 border border-[#12977A]/25 p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#0B6652] font-display font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Permintaan Diproses</span>
              </div>
              <p className="text-sm text-[#1A2744] leading-relaxed">{sentMessage}</p>
              <Link
                href="/login"
                className="km-btn-primary mt-2 w-full inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 text-sm no-underline"
              >
                Kembali ke Halaman Masuk
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#4A546B] leading-relaxed mb-6">
                Masukkan email yang Bunda dan Ayah gunakan saat membeli kelas Kidomido. Kami akan mengirimkan tautan satu kali pakai (berlaku 30 menit) untuk membuat password baru.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="block font-display text-xs font-semibold text-[#1A2744] mb-1.5"
                  >
                    Alamat Email Pembelian
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="bunda@email.com"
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
                      <span>Mengirim tautan...</span>
                    </>
                  ) : (
                    <span>Kirim Tautan Atur Ulang Password</span>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
      <LmsFooter />
    </div>
  );
}
