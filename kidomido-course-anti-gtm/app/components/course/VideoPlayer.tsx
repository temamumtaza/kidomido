"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Subtitles,
  Maximize,
  Minimize2,
  X,
  Sparkles,
  Film,
  RotateCcw,
} from "lucide-react";
import type { VideoAssetConfig } from "@/lib/curriculum";
import { useLessonContext } from "./LessonContext";

interface VttCue {
  start: number;
  end: number;
  text: string;
}

function parseVttTime(s: string): number {
  const clean = s.trim().replace(",", ".");
  const parts = clean.split(":").map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return Number(clean) || 0;
}

function parseVtt(raw: string): VttCue[] {
  const blocks = raw.replace(/\r\n/g, "\n").split("\n\n");
  const cues: VttCue[] = [];
  for (const block of blocks) {
    const lines = block.trim().split("\n");
    const timeIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeIdx === -1) continue;
    const [a, b] = lines[timeIdx].split("-->");
    const text = lines
      .slice(timeIdx + 1)
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .trim();
    if (text) {
      cues.push({ start: parseVttTime(a), end: parseVttTime(b), text });
    }
  }
  return cues;
}

function fmtSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function VideoPlayer({
  video,
  title,
  fallbackDurationLabel,
}: {
  video: VideoAssetConfig;
  title: string;
  fallbackDurationLabel?: string;
}) {
  const lessonCtx = useLessonContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const mp4Ref = useRef<HTMLVideoElement>(null);

  const [mode, setMode] = useState<"html" | "mp4">(video.html ? "html" : "mp4");
  const [htmlReady, setHtmlReady] = useState(false);
  const [htmlUnavailable, setHtmlUnavailable] = useState(false);
  const [mp4Unavailable, setMp4Unavailable] = useState(false);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [showCaptions, setShowCaptions] = useState(true);
  const [cues, setCues] = useState<VttCue[]>([]);
  const [isSticky, setIsSticky] = useState(false);
  const [stickyDismissed, setStickyDismissed] = useState(false);

  // Load VTT captions if available
  useEffect(() => {
    if (!video.captions) return;
    let alive = true;
    fetch(video.captions)
      .then((r) => (r.ok ? r.text() : ""))
      .then((txt) => {
        if (alive && txt.includes("WEBVTT")) setCues(parseVtt(txt));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [video.captions]);

  // Sticky mini-player detection via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Listen to HyperFrames iframe runner status messages
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const data = e.data;
      if (!data || data.source !== "kidomido-hf-player") return;
      if (data.type === "ready") {
        setHtmlReady(true);
        setHtmlUnavailable(false);
        if (typeof data.duration === "number") setDuration(data.duration);
      } else if (data.type === "error") {
        setHtmlUnavailable(true);
        if (video.mp4) setMode("mp4");
      } else if (data.type === "time") {
        setCurrentTime(data.currentTime ?? 0);
        if (typeof data.duration === "number" && data.duration > 0) {
          setDuration(data.duration);
        }
        if (typeof data.playing === "boolean") setPlaying(data.playing);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [video.mp4]);

  const postToIframe = useCallback((payload: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(
      { target: "kidomido-hf-player", ...payload },
      "*"
    );
  }, []);

  const seekTo = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, duration > 0 ? Math.min(seconds, duration) : seconds);
      setCurrentTime(clamped);
      if (mode === "html" && !htmlUnavailable) {
        postToIframe({ type: "seek", time: clamped, play: true });
        setPlaying(true);
      } else if (mp4Ref.current) {
        mp4Ref.current.currentTime = clamped;
        mp4Ref.current.play().catch(() => {});
        setPlaying(true);
      }
      setStickyDismissed(false);
    },
    [duration, htmlUnavailable, mode, postToIframe]
  );

  // Register seek handler for <Timestamp t="1:24" />
  useEffect(() => {
    lessonCtx?.registerSeekHandler(seekTo);
  }, [lessonCtx, seekTo]);

  const togglePlay = () => {
    if (mode === "html" && !htmlUnavailable) {
      const next = !playing;
      setPlaying(next);
      postToIframe({ type: next ? "play" : "pause" });
    } else if (mp4Ref.current) {
      if (mp4Ref.current.paused) {
        mp4Ref.current.play().catch(() => {});
        setPlaying(true);
      } else {
        mp4Ref.current.pause();
        setPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (mode === "html") postToIframe({ type: "mute", muted: next });
    if (mp4Ref.current) mp4Ref.current.muted = next;
  };

  const cycleRate = () => {
    const speeds = [0.75, 1, 1.25, 1.5, 2];
    const next = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
    setRate(next);
    if (mode === "html") postToIframe({ type: "rate", rate: next });
    if (mp4Ref.current) mp4Ref.current.playbackRate = next;
  };

  const requestFullscreen = () => {
    const target = containerRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      target.requestFullscreen?.().catch(() => {});
    }
  };

  const activeCue =
    showCaptions && cues.length > 0
      ? cues.find((c) => currentTime >= c.start && currentTime <= c.end)
      : null;

  const bothUnavailable = htmlUnavailable && mp4Unavailable;

  return (
    <>
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-[20px] bg-[#0F1A30] shadow-[0_18px_48px_rgba(26,39,68,0.16)] border border-[#1A2744]"
      >
        {/* 16:9 Stage */}
        <div className="relative aspect-video w-full bg-[#0F1A30]">
          {mode === "html" && video.html && !htmlUnavailable ? (
            <iframe
              ref={iframeRef}
              src={`/hf-player?src=${encodeURIComponent(video.html)}`}
              title={`Video Interaktif HyperFrames: ${title}`}
              className="h-full w-full border-0"
              allow="autoplay; fullscreen"
            />
          ) : video.mp4 && !mp4Unavailable ? (
            <video
              ref={mp4Ref}
              src={video.mp4}
              poster={video.poster}
              className="h-full w-full object-contain bg-[#0F1A30]"
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setMp4Unavailable(true)}
              playsInline
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
              <img
                src="/brand/illo-video.svg"
                alt="Ilustrasi video kelas Kidomido"
                className="h-24 w-24 mb-3"
              />
              <p className="font-display text-lg font-bold mb-1">
                Video lesson ini sedang dalam tahap produksi (Fase 3)
              </p>
              <p className="text-xs sm:text-sm text-[#D5F1E8] max-w-md">
                {bothUnavailable
                  ? "Komposisi HyperFrames dan render MP4 akan otomatis tampil di sini setelah selesai diproduksi."
                  : `Target durasi video: ${fallbackDurationLabel ?? "3–5 menit"}.`}
              </p>
            </div>
          )}

          {/* Subtle poster overlay before first play on HTML mode */}
          {mode === "html" && !playing && currentTime === 0 && !htmlUnavailable && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Putar video ${title}`}
              className="group absolute inset-0 flex flex-col items-center justify-center bg-[#0F1A30]/45 transition-colors hover:bg-[#0F1A30]/30"
            >
              {video.poster && !htmlReady && (
                <img
                  src={video.poster}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                />
              )}
              <span className="relative z-10 flex h-18 w-18 items-center justify-center rounded-full bg-[#12977A] text-white shadow-[0_8px_28px_rgba(18,151,122,0.55)] transition-transform group-hover:scale-105">
                <Play className="h-8 w-8 fill-white ml-1" />
              </span>
              <span className="relative z-10 mt-3 rounded-full bg-[#1A2744]/90 px-4 py-1.5 font-display text-xs font-semibold text-[#FCBF10]">
                Putar Video Generatif · {fallbackDurationLabel ?? fmtSec(duration)}
              </span>
            </button>
          )}

          {/* Subtitle Overlay */}
          {activeCue && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center"
            >
              <span className="max-w-2xl rounded-xl bg-[#0F1A30]/88 px-4 py-2 text-center text-sm sm:text-base font-medium text-white shadow-lg">
                {activeCue.text}
              </span>
            </div>
          )}
        </div>

        {/* Custom Accessible Control Bar */}
        <div className="bg-[#1A2744] px-3.5 py-2.5 sm:px-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-display text-xs font-semibold tabular-nums text-[#D5F1E8] w-10">
              {fmtSec(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Garis waktu video"
              className="flex-1 h-2 accent-[#12977A] cursor-pointer"
            />
            <span className="font-display text-xs font-semibold tabular-nums text-[#E8EBF2] w-10 text-right">
              {duration > 0 ? fmtSec(duration) : (fallbackDurationLabel ?? "0:00")}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Jeda video" : "Putar video"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#12977A] hover:bg-[#0E7C64] text-white transition-colors"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => seekTo(0)}
                aria-label="Putar ulang dari awal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Nyalakan suara" : "Bisukan suara"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cycleRate}
                aria-label="Ubah kecepatan putar"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-white/10 px-3 font-display text-xs font-bold tabular-nums hover:bg-white/20"
              >
                {rate}×
              </button>
              {cues.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowCaptions((v) => !v)}
                  aria-pressed={showCaptions}
                  aria-label="Aktifkan atau matikan subtitle"
                  className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-3 font-display text-xs font-semibold ${
                    showCaptions
                      ? "bg-[#FCBF10] text-[#0F1A30]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <Subtitles className="h-4 w-4" />
                  <span className="hidden sm:inline">CC</span>
                </button>
              )}
              {video.html && video.mp4 && !htmlUnavailable && !mp4Unavailable && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === "html" ? "mp4" : "html"))}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/10 px-3 font-display text-xs font-semibold hover:bg-white/20"
                  title="Ganti mode HTML Generatif atau MP4"
                >
                  {mode === "html" ? (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-[#FCBF10]" />
                      <span className="hidden sm:inline">HTML</span>
                    </>
                  ) : (
                    <>
                      <Film className="h-3.5 w-3.5 text-[#D5F1E8]" />
                      <span className="hidden sm:inline">MP4</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={requestFullscreen}
                aria-label="Layar penuh"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Floating Mini-Player Bar when scrolling down the reading pane */}
      {isSticky && !stickyDismissed && !bothUnavailable && (
        <div
          role="region"
          aria-label="Mini player video"
          className="no-print fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-2xl bg-[#1A2744] px-4 py-3 text-white shadow-[0_18px_48px_rgba(15,26,48,0.35)] border border-white/15 max-w-[92vw] sm:max-w-sm"
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Jeda video" : "Putar video"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12977A] text-white"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <div className="min-w-0 flex-1">
            <div className="truncate font-display text-xs font-bold text-white">
              {title}
            </div>
            <div className="font-display text-[11px] tabular-nums text-[#FCBF10]">
              {fmtSec(currentTime)} / {duration > 0 ? fmtSec(duration) : (fallbackDurationLabel ?? "0:00")}
            </div>
          </div>
          <button
            type="button"
            onClick={() => containerRef.current?.scrollIntoView({ behavior: "smooth" })}
            aria-label="Kembali ke video utama"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"
            title="Kembali ke video di atas"
          >
            <Minimize2 className="h-4 w-4 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => setStickyDismissed(true)}
            aria-label="Tutup mini player"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
