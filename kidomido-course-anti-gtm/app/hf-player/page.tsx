"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

interface SceneClip {
  id: string;
  el: HTMLElement;
  start: number;
  duration: number;
}

interface AudioClip {
  el: HTMLAudioElement;
  start: number;
  duration: number;
  mediaStart: number;
  volume: number;
  fadeIn: number;
  fadeOut: number;
}

function loadGsap(): Promise<void> {
  return new Promise((resolve, reject) => {
    const w = window as unknown as { gsap?: unknown };
    if (w.gsap) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Gagal memuat GSAP runtime"));
    document.head.appendChild(script);
  });
}

function resolveRelativeUrl(baseDir: string, rel: string): string {
  if (!rel || /^(https?:|data:|\/)/i.test(rel)) return rel;
  return `${baseDir}${rel}`;
}

function rewriteCssUrls(css: string, baseDir: string): string {
  return css.replace(/url\((['"]?)([^'")]+)\1\)/g, (_m, q, u) => {
    const resolved = resolveRelativeUrl(baseDir, u.trim());
    return `url(${q}${resolved}${q})`;
  });
}

function HyperFramesRunnerInner() {
  const params = useSearchParams();
  const src = params.get("src") ?? "";
  const stageOuterRef = useRef<HTMLDivElement>(null);
  const stageMountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!src) {
      setStatus("error");
      window.parent?.postMessage({ source: "kidomido-hf-player", type: "error" }, "*");
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let playing = false;
    let currentTime = 0;
    let duration = 0;
    let rate = 1;
    let muted = false;
    let lastTs = 0;
    let scenes: SceneClip[] = [];
    let audios: AudioClip[] = [];

    const fitScale = () => {
      const outer = stageOuterRef.current;
      const mount = stageMountRef.current;
      if (!outer || !mount) return;
      const sx = outer.clientWidth / 1920;
      const sy = outer.clientHeight / 1080;
      const scale = Math.min(sx, sy);
      mount.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };

    const syncAt = (t: number, isPlaying: boolean) => {
      const timelines =
        (window as unknown as { __timelines?: Record<string, { seek: (v: number) => void }> })
          .__timelines ?? {};

      for (const sc of scenes) {
        const active = t >= sc.start && t < sc.start + sc.duration;
        sc.el.style.visibility = active ? "visible" : "hidden";
        sc.el.style.opacity = active ? "1" : "0";
        if (active && timelines[sc.id]) {
          timelines[sc.id].seek(Math.max(0, t - sc.start));
        }
      }

      for (const a of audios) {
        const inRange = t >= a.start && t < a.start + a.duration;
        if (!inRange || !isPlaying) {
          if (!a.el.paused) a.el.pause();
          continue;
        }
        const localT = t - a.start;
        const targetMediaT = a.mediaStart + localT;
        if (Math.abs(a.el.currentTime - targetMediaT) > 0.28) {
          try {
            a.el.currentTime = targetMediaT;
          } catch {
            // ignore before audio metadata ready
          }
        }
        let vol = a.volume;
        if (a.fadeIn > 0 && localT < a.fadeIn) {
          vol *= localT / a.fadeIn;
        }
        const rem = a.duration - localT;
        if (a.fadeOut > 0 && rem < a.fadeOut) {
          vol *= Math.max(0, rem / a.fadeOut);
        }
        a.el.volume = muted ? 0 : Math.min(1, Math.max(0, vol));
        a.el.playbackRate = rate;
        if (a.el.paused) {
          a.el.play().catch(() => {});
        }
      }
    };

    const emitTime = () => {
      window.parent?.postMessage(
        {
          source: "kidomido-hf-player",
          type: "time",
          currentTime,
          duration,
          playing,
        },
        "*"
      );
    };

    const tick = (ts: number) => {
      if (cancelled) return;
      if (playing) {
        if (lastTs > 0) {
          const dt = ((ts - lastTs) / 1000) * rate;
          currentTime += dt;
          if (duration > 0 && currentTime >= duration) {
            currentTime = duration;
            playing = false;
            syncAt(currentTime, false);
            emitTime();
          } else {
            syncAt(currentTime, true);
            emitTime();
          }
        }
        lastTs = ts;
      } else {
        lastTs = 0;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMsg = (e: MessageEvent) => {
      const data = e.data;
      if (!data || data.target !== "kidomido-hf-player") return;
      if (data.type === "play") {
        if (duration > 0 && currentTime >= duration) currentTime = 0;
        playing = true;
        lastTs = performance.now();
        syncAt(currentTime, true);
        emitTime();
      } else if (data.type === "pause") {
        playing = false;
        syncAt(currentTime, false);
        emitTime();
      } else if (data.type === "seek") {
        currentTime = Math.max(0, Math.min(duration || 9999, Number(data.time) || 0));
        if (data.play) playing = true;
        lastTs = performance.now();
        syncAt(currentTime, playing);
        emitTime();
      } else if (data.type === "rate") {
        rate = Number(data.rate) || 1;
      } else if (data.type === "mute") {
        muted = Boolean(data.muted);
        syncAt(currentTime, playing);
      }
    };

    window.addEventListener("message", onMsg);
    window.addEventListener("resize", fitScale);

    (async () => {
      try {
        await loadGsap();
        const res = await fetch(src);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        if (cancelled) return;

        const baseDir = src.slice(0, src.lastIndexOf("/") + 1);
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        const root = doc.getElementById("root");
        if (!root) throw new Error("Missing #root in HyperFrames composition");

        duration = Number(root.getAttribute("data-duration") || "0");

        const mount = stageMountRef.current;
        if (!mount) return;
        mount.innerHTML = "";
        (window as unknown as { __timelines: Record<string, unknown> }).__timelines = {};

        // Inject root styles
        doc.querySelectorAll("style").forEach((st) => {
          const el = document.createElement("style");
          el.textContent = rewriteCssUrls(st.textContent || "", baseDir);
          mount.appendChild(el);
        });

        const stageWrap = document.createElement("div");
        stageWrap.style.position = "relative";
        stageWrap.style.width = "1920px";
        stageWrap.style.height = "1080px";
        stageWrap.style.overflow = "hidden";
        stageWrap.style.background = "#0F1A30";
        mount.appendChild(stageWrap);

        // Mount audio tracks
        const audioNodes = Array.from(root.querySelectorAll("audio"));
        audios = audioNodes.map((node) => {
          const a = document.createElement("audio");
          a.preload = "auto";
          a.src = resolveRelativeUrl(baseDir, node.getAttribute("src") || "");
          stageWrap.appendChild(a);
          return {
            el: a,
            start: Number(node.getAttribute("data-start") || "0"),
            duration: Number(node.getAttribute("data-duration") || "0"),
            mediaStart: Number(node.getAttribute("data-media-start") || "0"),
            volume: Number(node.getAttribute("data-volume") || "1"),
            fadeIn: Number(node.getAttribute("data-fade-in") || "0"),
            fadeOut: Number(node.getAttribute("data-fade-out") || "0"),
          };
        });

        // Load and hydrate sub-compositions
        const compNodes = Array.from(root.querySelectorAll("[data-composition-src]"));
        const builtScenes: SceneClip[] = [];

        for (const cNode of compNodes) {
          const compId = cNode.getAttribute("data-composition-id") || cNode.id;
          const compSrc = resolveRelativeUrl(
            baseDir,
            cNode.getAttribute("data-composition-src") || ""
          );
          const start = Number(cNode.getAttribute("data-start") || "0");
          const dur = Number(cNode.getAttribute("data-duration") || "0");

          const compRes = await fetch(compSrc);
          if (!compRes.ok) continue;
          const compText = await compRes.text();
          if (cancelled) return;

          const compDoc = parser.parseFromString(compText, "text/html");
          const tpl = compDoc.querySelector("template");
          const contentRoot = tpl ? tpl.content : compDoc.body;

          const clipHost = document.createElement("div");
          clipHost.style.position = "absolute";
          clipHost.style.inset = "0";
          clipHost.style.width = "1920px";
          clipHost.style.height = "1080px";
          clipHost.style.visibility = "hidden";
          clipHost.style.opacity = "0";

          // Scope styles inside clipHost and fix asset URLs
          contentRoot.querySelectorAll("style").forEach((st) => {
            const s = document.createElement("style");
            const scoped = rewriteCssUrls(st.textContent || "", baseDir).replaceAll(
              "#root",
              `[data-scene-host="${compId}"]`
            );
            s.textContent = scoped;
            clipHost.appendChild(s);
          });

          const inner = contentRoot.querySelector("#root");
          if (inner) {
            const clone = inner.cloneNode(true) as HTMLElement;
            clone.removeAttribute("id");
            clone.setAttribute("data-scene-host", compId);
            clone.querySelectorAll("img").forEach((img) => {
              const s = img.getAttribute("src");
              if (s) img.setAttribute("src", resolveRelativeUrl(baseDir, s));
            });
            clipHost.appendChild(clone);
          }

          stageWrap.appendChild(clipHost);

          // Execute composition script in scoped IIFE to register window.__timelines[compId]
          const scriptEl = contentRoot.querySelector("script");
          if (scriptEl?.textContent) {
            const fn = new Function(scriptEl.textContent);
            fn();
          }

          builtScenes.push({ id: compId, el: clipHost, start, duration: dur });
        }

        scenes = builtScenes;
        fitScale();
        syncAt(0.05, false);
        setStatus("ready");
        window.parent?.postMessage(
          { source: "kidomido-hf-player", type: "ready", duration },
          "*"
        );
        rafId = requestAnimationFrame(tick);
      } catch {
        if (!cancelled) {
          setStatus("error");
          window.parent?.postMessage(
            { source: "kidomido-hf-player", type: "error" },
            "*"
          );
        }
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("message", onMsg);
      window.removeEventListener("resize", fitScale);
      audios.forEach((a) => a.el.pause());
    };
  }, [src]);

  return (
    <div
      ref={stageOuterRef}
      className="relative h-screen w-screen overflow-hidden bg-[#0F1A30]"
    >
      <div
        ref={stageMountRef}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "1920px",
          height: "1080px",
          transformOrigin: "center center",
        }}
      />
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0F1A30] text-white font-display text-sm">
          Memuat video interaktif KidoMido...
        </div>
      )}
    </div>
  );
}

export default function HyperFramesPlayerPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center bg-[#0F1A30] text-white font-display text-sm">
          Memuat...
        </div>
      }
    >
      <HyperFramesRunnerInner />
    </Suspense>
  );
}
