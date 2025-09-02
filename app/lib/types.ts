export type HabitType = "sleep" | "exercise" | "deepWork" | "reading";

export interface Habit {
  id: string;
  type: HabitType;
  name: string;
  description: string;
  goal: string;
  unlockCondition: number; // days required to unlock
  isUnlocked: boolean;
  isCompleted: boolean;
  streak: number;
  maxStreak: number;
  totalCompletions: number;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: string;
  data: any;
  completed: boolean;
  timestamp: number;
}

export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  totalStreak: number;
  currentStreak: number;
  motivation: string;
  joinedDate: string;
  lastActiveDate: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  requirement: string;
}

export interface WeeklyReflection {
  id: string;
  weekStart: string;
  weekEnd: string;
  mood: number; // 1-5 scale
  energy: number; // 1-5 scale
  productivity: number; // 1-5 scale
  notes: string;
  submitted: boolean;
  submittedDate?: string;
}

export interface Level {
  level: number;
  name: string;
  description: string;
  xpRequired: number;
  habits: HabitType[];
  badge?: string;
}

export interface StreakBreak {
  habitId: string;
  breakDate: string;
  previousStreak: number;
  resetType: "previous" | "full" | "streak-only";
}
