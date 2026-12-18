"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { CourseHeader } from "@/app/components/course/CourseHeader";
import { trackMetaPixel } from "@/app/components/course/MetaPixel";
import { getLmsHref, getMarketingHref } from "@/lib/domains";

interface OrderStatusData {
  orderId: string;
  maskedEmail: string;
  courseSlug: string;
  planTier: string;
  extraTools: boolean;
  amount: number;
  status: string;
  welcomeEmailSent: boolean;
}

function CheckoutSuccessContent() {
  const sp = useSearchParams();
  const orderId = sp.get("order_id") || "";
  const [order, setOrder] = useState<OrderStatusData | null>(null);
  const [polls, setPolls] = useState(0);
  const trackedRef = useRef(false);

  useEffect(() => {
    if (!orderId) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | null = null;

    async function checkStatus(attempt: number) {
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
          cache: "no-store",
        });
        if (res.ok && active) {
          const data = (await res.json()) as OrderStatusData;
          setOrder(data);
          if (data.status === "paid") {
            if (!trackedRef.current) {
              trackedRef.current = true;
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
            return;
          }
        }
      } catch {
        // Retry silently
      }
      if (active && attempt < 15) {
        setPolls(attempt + 1);
        timer = setTimeout(() => checkStatus(attempt + 1), 2500);
      }
    }

    checkStatus(0);
    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [orderId]);

  const isPaid = order?.status === "paid";

  return (
    <div className="rounded-3xl border border-[#E7E5DD] bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
            isPaid ? "bg-[#D5F1E8] text-[#0E7C64]" : "bg-[#FFF2C7] text-[#8A5F00]"
          }`}
        >
          {isPaid ? (
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Clock className="h-6 w-6" aria-hidden="true" />
          )}
        </span>
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0E7C64]">
            {isPaid ? "Pembayaran Dikonfirmasi" : "Memverifikasi Pembayaran"}
          </p>
          <h1 className="font-display text-2xl font-bold text-[#1A2744]">
            {isPaid
              ? "Selamat datang di Kidomido"
              : "Menunggu konfirmasi Midtrans..."}
          </h1>
        </div>
      </div>

      {orderId && (
        <div className="rounded-2xl bg-[#F6F7F4] p-4 text-sm text-[#4A546B] mb-5 space-y-1">
          <div>
            <span className="text-xs text-[#5B6B8F]">Nomor Pesanan: </span>
            <strong className="font-mono text-[#1A2744]">{orderId}</strong>
          </div>
          {order && (
            <>
              <div>
                <span className="text-xs text-[#5B6B8F]">Paket: </span>
                <strong className="text-[#1A2744]">
                  {order.extraTools
                    ? "Kursus Anti-GTM + Ekstra Tools"
                    : "Kursus Anti-GTM (Paket Belajar)"}
                </strong>
              </div>
              <div>
                <span className="text-xs text-[#5B6B8F]">Email akun: </span>
                <strong className="text-[#1A2744]">{order.maskedEmail}</strong>
              </div>
            </>
          )}
        </div>
      )}

      <div className="rounded-2xl border border-[#D5F1E8] bg-[#D5F1E8]/40 p-4 mb-6">
        <div className="flex items-start gap-2.5">
          <Mail className="h-5 w-5 shrink-0 text-[#0E7C64] mt-0.5" aria-hidden="true" />
          <div className="text-sm text-[#1A2744] leading-relaxed">
            <strong className="font-display block mb-1">
              Langkah Masuk ke Ruang Belajar:
            </strong>
            <ol className="list-decimal pl-5 space-y-1 text-[#4A546B]">
              <li>
                Buka kotak masuk (atau folder Spam/Promosi) email pembelian Bunda dan Ayah untuk melihat{" "}
                <strong className="text-[#1A2744]">password sementara</strong>.
              </li>
              <li>
                Klik tombol <strong>Masuk ke Ruang Belajar</strong> di bawah dan login menggunakan email &amp; password sementara tersebut.
              </li>
              <li>
                Saat login pertama, sistem akan meminta Bunda dan Ayah membuat password pribadi yang baru agar akun aman.
              </li>
            </ol>
          </div>
        </div>
      </div>

      {!isPaid && polls > 0 && (
        <p className="text-xs text-[#5B6B8F] mb-5">
          Jika Bunda dan Ayah memilih Virtual Account dan belum menyelesaikan transfer, selesaikan pembayaran di aplikasi bank terlebih dahulu. Akses dan email password sementara akan langsung dikirim begitu pembayaran diterima Midtrans.
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <a
          href={getLmsHref("/login")}
          className="km-btn-primary inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm no-underline"
        >
          <span>Masuk ke Ruang Belajar</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href={getMarketingHref("/kontak")}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E7E5DD] bg-white px-5 font-display text-sm font-semibold text-[#1A2744] hover:bg-[#F6F7F4] no-underline"
        >
          <span>Hubungi Admin Kidomido</span>
        </a>
      </div>

      <div className="mt-6 pt-4 border-t border-[#EFEEE8] flex items-center gap-2 text-xs text-[#5B6B8F]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#12977A]" aria-hidden="true" />
        <span>
          Transaksi diproses oleh PT Infinity Grup Indonesia melalui Midtrans.
        </span>
      </div>
    </div>
  );
}

export default function CheckoutSelesaiPage() {
  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1A2744]">
      <CourseHeader variant="landing-main" />
      <main className="mx-auto max-w-xl px-4 sm:px-6 py-12">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-[#E7E5DD] bg-white p-8 text-center text-sm text-[#5B6B8F]">
              Memeriksa status pembayaran...
            </div>
          }
        >
          <CheckoutSuccessContent />
        </Suspense>
      </main>
    </div>
  );
}
