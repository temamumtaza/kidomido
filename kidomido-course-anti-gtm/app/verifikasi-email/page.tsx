"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { LmsFooter } from "@/app/components/course/LmsFooter";
import { getMarketingHref } from "@/lib/domains";

function VerifyEmailContent() {
  const sp = useSearchParams();
  const token = (sp.get("token") || "").trim();
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [message, setMessage] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Tautan verifikasi tidak lengkap. Buka tautan penuh dari email Kidomido.");
      return;
    }

    let active = true;
    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = (await res.json()) as {
          ok?: boolean;
          email?: string;
          message?: string;
          error?: string;
        };
        if (!active) return;
        if (res.ok && data.ok) {
          setStatus("ok");
          setVerifiedEmail(data.email || "");
          setMessage(
            data.message ||
              "Email akun Bunda berhasil diverifikasi. Sekarang Bunda dapat masuk ke ruang belajar."
          );
        } else {
          setStatus("error");
          setMessage(
            data.error ||
              "Tautan verifikasi sudah kedaluwarsa atau pernah digunakan."
          );
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus("error");
        setMessage("Koneksi terputus saat memverifikasi email. Muat ulang halaman ini.");
      });

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
      {status === "loading" && (
        <div className="text-center py-6 space-y-3">
          <Loader2 className="h-7 w-7 animate-spin text-[#12977A] mx-auto" />
          <p className="font-display text-base font-semibold text-[#1A2744]">
            Memverifikasi alamat email Bunda...
          </p>
        </div>
      )}

      {status === "ok" && (
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D5F1E8] text-[#0E7C64]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
                Verifikasi Berhasil
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Email akun Bunda sudah aktif
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed">
            {message}
            {verifiedEmail ? ` (${verifiedEmail})` : ""}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <span>Masuk ke Ruang Belajar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getMarketingHref("/kelas/anti-gtm")}
              className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Lihat Kursus Anti-GTM
            </a>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FDECEC] text-[#B82B2B]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#B82B2B]">
                Verifikasi Belum Berhasil
              </p>
              <h1 className="font-display text-2xl font-bold text-[#1A2744]">
                Tautan tidak dapat digunakan
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#4A546B] leading-relaxed">{message}</p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/daftar"
              className="km-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
            >
              <span>Kembali ke Pendaftaran</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[46px] items-center rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
            >
              Ke Halaman Masuk
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifikasiEmailPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="auth" />
      <main className="flex-1 mx-auto w-full max-w-md px-4 sm:px-6 py-12">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-[#E7E5DD] bg-white p-8 text-center text-sm text-[#5B6B8F]">
              Memverifikasi email...
            </div>
          }
        >
          <VerifyEmailContent />
        </Suspense>
      </main>
      <LmsFooter />
    </div>
  );
}
