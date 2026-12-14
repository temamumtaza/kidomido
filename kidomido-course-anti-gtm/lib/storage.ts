"use client";

export interface QuizScoreRecord {
  score: number;
  total: number;
  passed: boolean;
  completedAt: string;
}

export interface FoodJournalEntry {
  id: string;
  date: string;
  time: string;
  mealType: "Pagi" | "Siang" | "Sore" | "Selingan" | "Susu";
  durationMin: number;
  menu: string;
  texture: string;
  intakePercent: number;
  milkMl: number;
  stoolType: 0 | 1 | 2 | 3 | 4 | 5;
  reaction: string;
  mood: "Tenang" | "Menolak" | "Mengemut" | "Rewel/Tantrum";
}

export interface CourseState {
  completedLessons: string[];
  lastVisited?: {
    lessonId: string;
    moduleSlug: string;
    slug: string;
    visitedAt: string;
  };
  quizScores: Record<string, QuizScoreRecord>;
  checklists: Record<string, string[]>;
  notes: Record<string, string>;
  foodJournal: FoodJournalEntry[];
  certificateName: string;
  ownedCourses: string[];
  waitlistCourses: string[];
  waitlistContact: string;
  hiddenTools: string[];
}

export const DEFAULT_COURSE_STATE: CourseState = {
  completedLessons: [],
  quizScores: {},
  checklists: {},
  notes: {},
  foodJournal: [],
  certificateName: "",
  ownedCourses: [],
  waitlistCourses: [],
  waitlistContact: "",
  hiddenTools: [],
};

const STORAGE_KEY = "kidomido_course_anti_gtm_v1";

/**
 * Storage adapter boundary so localStorage can be swapped
 * cleanly to an authenticated API backend in a future version.
 */
export interface CourseStorageAdapter {
  load(): CourseState;
  save(state: CourseState): void;
}

export const localCourseStorage = (uid:string): CourseStorageAdapter => ({
  load(): CourseState {
    if (typeof window === "undefined") return DEFAULT_COURSE_STATE;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY+uid);
      if (!raw) return DEFAULT_COURSE_STATE;
      const parsed = JSON.parse(raw) as Partial<CourseState>;
      return {
        ...DEFAULT_COURSE_STATE,
        ...parsed,
        completedLessons: Array.isArray(parsed.completedLessons)
          ? parsed.completedLessons
          : [],
        quizScores: parsed.quizScores ?? {},
        checklists: parsed.checklists ?? {},
        notes: parsed.notes ?? {},
        foodJournal: Array.isArray(parsed.foodJournal) ? parsed.foodJournal : [],
        certificateName:
          typeof parsed.certificateName === "string"
            ? parsed.certificateName
            : "",
        ownedCourses: Array.isArray(parsed.ownedCourses)
          ? parsed.ownedCourses
          : DEFAULT_COURSE_STATE.ownedCourses,
        waitlistCourses: Array.isArray(parsed.waitlistCourses)
          ? parsed.waitlistCourses
          : [],
        waitlistContact:
          typeof parsed.waitlistContact === "string"
            ? parsed.waitlistContact
            : "",
        hiddenTools: Array.isArray(parsed.hiddenTools)
          ? parsed.hiddenTools
          : [],
      };
    } catch {
      return DEFAULT_COURSE_STATE;
    }
  },
  save(state: CourseState): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY+uid, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  },
});
