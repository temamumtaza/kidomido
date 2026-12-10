"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  CourseState,
  DEFAULT_COURSE_STATE,
  FoodJournalEntry,
  QuizScoreRecord,
  localCourseStorage,
} from "@/lib/storage";

interface CourseContextValue {
  state: CourseState;
  hydrated: boolean;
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
  const [state, setState] = useState<CourseState>(DEFAULT_COURSE_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(localCourseStorage.load());
    setHydrated(true);
  }, []);

  const updateState = useCallback((updater: (prev: CourseState) => CourseState) => {
    setState((prev) => {
      const next = updater(prev);
      localCourseStorage.save(next);
      return next;
    });
  }, []);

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

  const setCourseOwned = useCallback(
    (courseSlug: string, owned: boolean) => {
      updateState((prev) => {
        const exists = prev.ownedCourses.includes(courseSlug);
        if (owned && !exists) {
          return { ...prev, ownedCourses: [...prev.ownedCourses, courseSlug] };
        }
        if (!owned && exists) {
          return {
            ...prev,
            ownedCourses: prev.ownedCourses.filter((s) => s !== courseSlug),
          };
        }
        return prev;
      });
    },
    [updateState]
  );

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
