"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CourseState,
  DEFAULT_COURSE_STATE,
  FoodJournalEntry,
  QuizScoreRecord,
  localCourseStorage,
} from "@/lib/storage";

export interface AuthUserClient {
  email: string;
  name: string;
  mustSetPassword: boolean;
  ownedCourses: string[];
  extraToolsCourses: string[];
}

interface CourseContextValue {
  state: CourseState;
  hydrated: boolean;
  authLoading: boolean;
  authUser: AuthUserClient | null;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
  isLessonCompleted: (lessonId: string) => boolean;
  toggleLessonComplete: (lessonId: string) => void;
  markVisited: (lessonId: string, moduleSlug: string, slug: string) => void;
  saveQuizScore: (quizId: string, score: number, total: number) => void;
  toggleChecklistItem: (checklistId: string, itemId: string) => void;
  resetChecklist: (checklistId: string) => void;
  saveNote: (lessonId: string, note: string) => void;
  addFoodJournalEntry: (entry: Omit<FoodJournalEntry, "id">) => void;
  deleteFoodJournalEntry: (id: string) => void;
  setCertificateName: (name: string) => void;
  isCourseOwned: (courseSlug: string) => boolean;
  hasExtraTools: (courseSlug: string) => boolean;
  setCourseOwned: (courseSlug: string, owned: boolean) => void;
  isWaitlisted: (courseSlug: string) => boolean;
  toggleWaitlist: (courseSlug: string) => void;
  setWaitlistContact: (contact: string) => void;
  isToolHidden: (toolId: string) => boolean;
  toggleToolHidden: (toolId: string) => void;
  resetHiddenTools: () => void;
}

const CourseContext = createContext<CourseContextValue | null>(null);

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [state, setState] = useState<CourseState>(DEFAULT_COURSE_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authUser, setAuthUser] = useState<AuthUserClient | null>(null);

  const authUserRef = useRef<AuthUserClient | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleServerSync = useCallback((nextState: CourseState) => {
    if (!authUserRef.current) return;
    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      void fetch("/api/me/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completedLessons: nextState.completedLessons,
          lastVisited: nextState.lastVisited,
          quizScores: nextState.quizScores,
          checklists: nextState.checklists,
          notes: nextState.notes,
          foodJournal: nextState.foodJournal,
          certificateName: nextState.certificateName,
          hiddenTools: nextState.hiddenTools,
        }),
      }).catch(() => {});
    }, 600);
  }, []);

  const refreshAuth = useCallback(async () => {
    setAuthLoading(true);
    try {
      const res = await fetch("/api/me/state", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AuthUserClient | null;
          state?: Partial<CourseState> | null;
        };
        if (data.authenticated && data.user) {
          authUserRef.current = data.user;
          setAuthUser(data.user);
          setState((prev) => {
            const merged: CourseState = {
              ...prev,
              ...(data.state ?? {}),
              ownedCourses: data.user?.ownedCourses ?? [],
              extraToolsCourses: data.user?.extraToolsCourses ?? [],
              waitlistCourses: prev.waitlistCourses,
              waitlistContact: prev.waitlistContact,
            };
            localCourseStorage.save(merged);
            return merged;
          });
          setAuthLoading(false);
          return;
        }
      }
      authUserRef.current = null;
      setAuthUser(null);
      setState((prev) => ({
        ...prev,
        ownedCourses: [],
        extraToolsCourses: [],
      }));
    } catch {
      authUserRef.current = null;
      setAuthUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    const local = localCourseStorage.load();
    setState(local);
    setHydrated(true);
    void refreshAuth();
  }, [refreshAuth]);

  // Mandatory first-login password setup guard:
  // If user logged in with temporary purchase password, force /atur-password before accessing LMS pages.
  useEffect(() => {
    if (!authUser?.mustSetPassword || !pathname) return;
    const isProtectedMemberRoute =
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/alat") ||
      pathname.startsWith("/sertifikat") ||
      pathname.startsWith("/kelas/anti-gtm");
    if (isProtectedMemberRoute && pathname !== "/atur-password") {
      router.replace("/atur-password");
    }
  }, [authUser, pathname, router]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors on logout
    }
    authUserRef.current = null;
    setAuthUser(null);
    setState((prev) => ({
      ...prev,
      ownedCourses: [],
      extraToolsCourses: [],
    }));
    router.replace("/login");
  }, [router]);

  const updateState = useCallback(
    (updater: (prev: CourseState) => CourseState) => {
      setState((prev) => {
        const next = updater(prev);
        localCourseStorage.save(next);
        scheduleServerSync(next);
        return next;
      });
    },
    [scheduleServerSync]
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => state.completedLessons.includes(lessonId),
    [state.completedLessons]
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((id) => id !== lessonId)
            : [...prev.completedLessons, lessonId],
        };
      });
    },
    [updateState]
  );

  const markVisited = useCallback(
    (lessonId: string, moduleSlug: string, slug: string) => {
      updateState((prev) => {
        if (
          prev.lastVisited?.lessonId === lessonId &&
          prev.lastVisited?.slug === slug
        ) {
          return prev;
        }
        return {
          ...prev,
          lastVisited: {
            lessonId,
            moduleSlug,
            slug,
            visitedAt: new Date().toISOString(),
          },
        };
      });
    },
    [updateState]
  );

  const saveQuizScore = useCallback(
    (quizId: string, score: number, total: number) => {
      const ratio = total > 0 ? score / total : 0;
      const record: QuizScoreRecord = {
        score,
        total,
        passed: ratio >= 0.75,
        completedAt: new Date().toISOString(),
      };
      updateState((prev) => ({
        ...prev,
        quizScores: { ...prev.quizScores, [quizId]: record },
      }));
    },
    [updateState]
  );

  const toggleChecklistItem = useCallback(
    (checklistId: string, itemId: string) => {
      updateState((prev) => {
        const current = prev.checklists[checklistId] ?? [];
        const exists = current.includes(itemId);
        return {
          ...prev,
          checklists: {
            ...prev.checklists,
            [checklistId]: exists
              ? current.filter((x) => x !== itemId)
              : [...current, itemId],
          },
        };
      });
    },
    [updateState]
  );

  const resetChecklist = useCallback(
    (checklistId: string) => {
      updateState((prev) => ({
        ...prev,
        checklists: { ...prev.checklists, [checklistId]: [] },
      }));
    },
    [updateState]
  );

  const saveNote = useCallback(
    (lessonId: string, note: string) => {
      updateState((prev) => ({
        ...prev,
        notes: { ...prev.notes, [lessonId]: note },
      }));
    },
    [updateState]
  );

  const addFoodJournalEntry = useCallback(
    (entry: Omit<FoodJournalEntry, "id">) => {
      const id = `fj-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      updateState((prev) => ({
        ...prev,
        foodJournal: [{ ...entry, id }, ...prev.foodJournal],
      }));
    },
    [updateState]
  );

  const deleteFoodJournalEntry = useCallback(
    (id: string) => {
      updateState((prev) => ({
        ...prev,
        foodJournal: prev.foodJournal.filter((e) => e.id !== id),
      }));
    },
    [updateState]
  );

  const setCertificateName = useCallback(
    (certificateName: string) => {
      updateState((prev) => ({ ...prev, certificateName }));
    },
    [updateState]
  );

  const isCourseOwned = useCallback(
    (courseSlug: string) => state.ownedCourses.includes(courseSlug),
    [state.ownedCourses]
  );

  const hasExtraTools = useCallback(
    (courseSlug: string) => state.extraToolsCourses.includes(courseSlug),
    [state.extraToolsCourses]
  );

  // Entitlements are strictly server-authoritative in production (no-op on client)
  const setCourseOwned = useCallback((_courseSlug: string, _owned: boolean) => {
    // Server webhook grants entitlements after Midtrans settlement
  }, []);

  const isWaitlisted = useCallback(
    (courseSlug: string) => state.waitlistCourses.includes(courseSlug),
    [state.waitlistCourses]
  );

  const toggleWaitlist = useCallback(
    (courseSlug: string) => {
      updateState((prev) => {
        const exists = prev.waitlistCourses.includes(courseSlug);
        return {
          ...prev,
          waitlistCourses: exists
            ? prev.waitlistCourses.filter((s) => s !== courseSlug)
            : [...prev.waitlistCourses, courseSlug],
        };
      });
    },
    [updateState]
  );

  const setWaitlistContact = useCallback(
    (waitlistContact: string) => {
      updateState((prev) => ({ ...prev, waitlistContact }));
    },
    [updateState]
  );

  const isToolHidden = useCallback(
    (toolId: string) => state.hiddenTools.includes(toolId),
    [state.hiddenTools]
  );

  const toggleToolHidden = useCallback(
    (toolId: string) => {
      updateState((prev) => {
        const exists = prev.hiddenTools.includes(toolId);
        return {
          ...prev,
          hiddenTools: exists
            ? prev.hiddenTools.filter((id) => id !== toolId)
            : [...prev.hiddenTools, toolId],
        };
      });
    },
    [updateState]
  );

  const resetHiddenTools = useCallback(() => {
    updateState((prev) => ({ ...prev, hiddenTools: [] }));
  }, [updateState]);

  return (
    <CourseContext.Provider
      value={{
        state,
        hydrated,
        authLoading,
        authUser,
        refreshAuth,
        logout,
        isLessonCompleted,
        toggleLessonComplete,
        markVisited,
        saveQuizScore,
        toggleChecklistItem,
        resetChecklist,
        saveNote,
        addFoodJournalEntry,
        deleteFoodJournalEntry,
        setCertificateName,
        isCourseOwned,
        hasExtraTools,
        setCourseOwned,
        isWaitlisted,
        toggleWaitlist,
        setWaitlistContact,
        isToolHidden,
        toggleToolHidden,
        resetHiddenTools,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) {
    throw new Error("useCourse must be used within CourseProvider");
  }
  return ctx;
}
