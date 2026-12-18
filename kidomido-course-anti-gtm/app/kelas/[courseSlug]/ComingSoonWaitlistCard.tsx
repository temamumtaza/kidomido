"use client";

import React, { useState } from "react";
import { Bell, BellRing, CheckCircle2, Lock } from "lucide-react";
import { useCourse } from "@/app/components/course/CourseContext";
import { trackMetaPixel } from "@/app/components/course/MetaPixel";

export function ComingSoonWaitlistCard({
  slug,
  shortTitle,
  priceLabel,
  accessModel,
  releaseNote,
  illustration,
  ageRange,
}: {
  slug: string;
  shortTitle: string;
  priceLabel: string;
  accessModel: string;
  releaseNote?: string;
  illustration: string;
  ageRange: string;
}) {
  const {
    state,
    hydrated,
    isWaitlisted,
    toggleWaitlist,
    setWaitlistContact,
  } = useCourse();

  const waitlisted = hydrated ? isWaitlisted(slug) : false;
  const [contactInput, setContactInput] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  const effectiveContact = contactInput || state.waitlistContact;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = effectiveContact.trim();
    if (cleaned) {
      setWaitlistContact(cleaned);
      try {
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseSlug: slug, contact: cleaned }),
        });
        const data = (await res.json().catch(() => ({}))) as { eventId?: string };
        trackMetaPixel(
          "Lead",
          { content_ids: [slug], content_type: "product" },
          data.eventId
        );
      } catch {
        // Fallback local save still succeeds cleanly
      }
    }
    if (!waitlisted) {
      toggleWaitlist(slug);
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="rounded-[28px] border border-[#E7E5DD] bg-[#F6F7F4] p-6 sm:p-7 shadow-[0_18px_48px_rgba(26,39,68,0.08)] max-w-md w-full">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A2744] px-3 py-1 font-display text-[11px] font-bold text-white">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>Terkunci · Segera Hadir</span>
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-[#5B6B8F]">
          {ageRange}
        </span>
      </div>

      <div className="relative mx-auto h-32 w-32 rounded-3xl bg-white p-3 shadow-xs mb-4 flex items-center justify-center">
        <img
          src={illustration}
          alt={`Ilustrasi ${shortTitle}`}
          className="h-full w-full object-contain opacity-85"
        />
        <span
          className="absolute -bottom-2 -right-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1A2744] text-white shadow-sm"
          aria-hidden="true"
        >
          <Lock className="h-4 w-4" />
        </span>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-xs mb-4">
        <div className="font-display text-base font-bold text-[#1A2744]">
          {priceLabel}
        </div>
        <div className="text-xs text-[#5B6B8F] mt-0.5">{accessModel}</div>
        {releaseNote && (
          <div className="mt-2 inline-flex rounded-full bg-[#FFF2C7] px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#8A5F00]">
            Status: {releaseNote}
          </div>
        )}
      </div>

      {waitlisted ? (
        <div className="rounded-2xl bg-[#D5F1E8] p-4 text-center">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#12977A] text-white mb-2">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="font-display text-sm font-bold text-[#0E7C64]">
            Bunda dan Ayah terdaftar di daftar tunggu
          </div>
          <p className="text-xs text-[#1A2744] mt-1 leading-relaxed">
            Kelas <strong>{shortTitle}</strong> tersimpan di daftar tunggu perangkat ini
            {state.waitlistContact ? ` (${state.waitlistContact})` : ""}.
          </p>
          <button
            type="button"
            onClick={() => toggleWaitlist(slug)}
            className="mt-3 font-display text-xs font-semibold text-[#0E7C64] hover:underline cursor-pointer"
          >
            Batalkan pengingat waitlist
          </button>
        </div>
      ) : (
        <form onSubmit={handleJoin} className="space-y-3">
          <div>
            <label
              htmlFor={`waitlist-contact-${slug}`}
              className="block font-display text-xs font-semibold text-[#1A2744] mb-1"
            >
              Email atau WhatsApp (opsional untuk pratinjau waitlist)
            </label>
            <input
              id={`waitlist-contact-${slug}`}
              type="text"
              value={effectiveContact}
              onChange={(e) => setContactInput(e.target.value)}
              placeholder="nama@email.com atau 08xx..."
              className="w-full min-h-[44px] rounded-xl border border-[#E7E5DD] bg-white px-3.5 text-sm text-[#1A2744] placeholder:text-[#8A91A3] focus:border-[#12977A] focus:outline-none focus:ring-2 focus:ring-[#12977A]/20"
            />
          </div>
          <button
            type="submit"
            className="km-btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] px-5 text-sm cursor-pointer"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span>Ingatkan Saya Saat Rilis</span>
          </button>
          <p className="text-[11px] text-[#7A849A] text-center">
            Tanpa kewajiban membeli. Kelas dibeli terpisah saat resmi dibuka.
          </p>
        </form>
      )}

      {savedToast && (
        <div
          role="status"
          className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#1A2744] px-3 py-2 text-xs font-display font-semibold text-[#FCBF10]"
        >
          <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pengingat waitlist tersimpan</span>
        </div>
      )}
    </div>
  );
}
