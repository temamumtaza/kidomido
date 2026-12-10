"use client";

import React, { createContext, useCallback, useContext, useRef } from "react";
import type { CourseSource } from "@/lib/curriculum";

interface LessonContextValue {
  lessonId: string;
  sources: CourseSource[];
  getSource: (id: string) => CourseSource | undefined;
  registerSeekHandler: (fn: (seconds: number) => void) => void;
  seekTo: (seconds: number) => void;
}

const LessonContext = createContext<LessonContextValue | null>(null);

export function LessonProvider({
  lessonId,
  sources,
  children,
}: {
  lessonId: string;
  sources: CourseSource[];
  children: React.ReactNode;
}) {
  const seekRef = useRef<((seconds: number) => void) | null>(null);

  const registerSeekHandler = useCallback((fn: (seconds: number) => void) => {
    seekRef.current = fn;
  }, []);

  const seekTo = useCallback((seconds: number) => {
    if (seekRef.current) {
      seekRef.current(seconds);
    }
  }, []);

  const getSource = useCallback(
    (id: string) => sources.find((s) => s.id === id),
    [sources]
  );

  return (
    <LessonContext.Provider
      value={{ lessonId, sources, getSource, registerSeekHandler, seekTo }}
    >
      {children}
    </LessonContext.Provider>
  );
}

export function useLessonContext() {
  return useContext(LessonContext);
}
