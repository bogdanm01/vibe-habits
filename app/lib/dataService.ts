import { Habit, HabitType, User, Badge, Level, HabitEntry, WeeklyReflection } from './types';

// Default habits configuration
export const DEFAULT_HABITS: Habit[] = [
  {
    id: "sleep",
    type: "sleep",
    name: "Sleep Schedule",
    description: "Maintain consistent sleep schedule",
    goal: "7-9 hours of quality sleep",
    unlockCondition: 0,
    isUnlocked: true,
    isCompleted: false,
    streak: 0,
    maxStreak: 0,
    totalCompletions: 0,
  },
  {
    id: "exercise",
    type: "exercise",
    name: "Daily Exercise",
    description: "Regular physical activity",
    goal: "3+ workouts per week, 30+ minutes",
    unlockCondition: 7,
    isUnlocked: false,
    isCompleted: false,
    streak: 0,
    maxStreak: 0,
    totalCompletions: 0,
  },
  {
    id: "deepWork",
    type: "deepWork",
    name: "Deep Work",
    description: "Focused work sessions",
    goal: "2+ sessions per day, 25+ minutes",
    unlockCondition: 14,
    isUnlocked: false,
    isCompleted: false,
    streak: 0,
    maxStreak: 0,
    totalCompletions: 0,
  },
  {
    id: "reading",
    type: "reading",
    name: "Reading",
    description: "Daily reading habit",
    goal: "30+ minutes of reading",
    unlockCondition: 21,
    isUnlocked: false,
    isCompleted: false,
    streak: 0,
    maxStreak: 0,
    totalCompletions: 0,
  },
];

// Level definitions
export const LEVELS: Level[] = [
  {
    level: 1,
    name: "Sleep Tracker",
    description: "Master the foundation of good habits",
    xpRequired: 0,
    habits: ["sleep"],
  },
  {
    level: 2,
    name: "Fitness Enthusiast",
    description: "Add exercise to your routine",
    xpRequired: 100,
    habits: ["sleep", "exercise"],
  },
  {
    level: 3,
    name: "Focus Master",
    description: "Develop deep work capabilities",
    xpRequired: 250,
    habits: ["sleep", "exercise", "deepWork"],
  },
  {
    level: 4,
    name: "Knowledge Seeker",
    description: "Expand your mind through reading",
    xpRequired: 500,
    habits: ["sleep", "exercise", "deepWork", "reading"],
  },
  {
    level: 5,
    name: "Rut Breaker",
    description: "Master of consistent habit formation",
    xpRequired: 1000,
    habits: ["sleep", "exercise", "deepWork", "reading"],
  },
];

// Badge definitions
export const BADGES: Badge[] = [
  {
    id: "sleep-master",
    name: "Sleep Master",
    description: "30-day sleep streak",
    icon: "🌙",
    unlocked: false,
    requirement: "30 consecutive days of sleep tracking",
  },
  {
    id: "fitness-warrior",
    name: "Fitness Warrior",
    description: "30-day exercise streak",
    icon: "💪",
    unlocked: false,
    requirement: "30 consecutive days of exercise",
  },
  {
    id: "focus-champion",
    name: "Focus Champion",
    description: "30-day deep work streak",
    icon: "🎯",
    unlocked: false,
    requirement: "30 consecutive days of deep work",
  },
  {
    id: "bookworm",
    name: "Bookworm",
    description: "30-day reading streak",
    icon: "📚",
    unlocked: false,
    requirement: "30 consecutive days of reading",
  },
  {
    id: "rut-breaker",
    name: "Rut Breaker",
    description: "All habits unlocked",
    icon: "🚀",
    unlocked: false,
    requirement: "Unlock all four habits",
  },
  {
    id: "consistency-king",
    name: "Consistency King",
    description: "100-day total streak",
    icon: "👑",
    unlocked: false,
    requirement: "100 consecutive days across all habits",
  },
];

// XP calculation functions
export const calculateXP = (habitCompleted: boolean, currentStreak: number, isMilestone: boolean): number => {
  let xp = 0;
  
  if (habitCompleted) {
    xp += 10; // Base XP for habit completion
    xp += Math.min(currentStreak * 5, 50); // Streak bonus (max 50 XP)
  }
  
  if (isMilestone) {
    xp += 100; // Milestone bonus
  }
  
  return xp;
};

export const calculateLevel = (xp: number): number => {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].xpRequired) {
      return LEVELS[i].level;
    }
  }
  return 1;
};

// Habit unlocking logic
export const checkHabitUnlock = (habits: Habit[], userLevel: number): Habit[] => {
  return habits.map(habit => {
    if (habit.isUnlocked) return habit;
    
    // Check if user meets unlock condition
    const shouldUnlock = habit.unlockCondition <= userLevel;
    return {
      ...habit,
      isUnlocked: shouldUnlock,
    };
  });
};

// Streak calculation
export const calculateStreak = (entries: HabitEntry[], habitId: string): number => {
  const today = new Date().toISOString().split('T')[0];
  const habitEntries = entries
    .filter(entry => entry.habitId === habitId && entry.completed)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  if (habitEntries.length === 0) return 0;
  
  let streak = 0;
  let currentDate = new Date(today);
  
  for (const entry of habitEntries) {
    const entryDate = new Date(entry.date);
    const daysDiff = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === streak) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
};

// Check for milestone achievements
export const checkMilestones = (habits: Habit[]): string[] => {
  const milestones: string[] = [];
  
  habits.forEach(habit => {
    if (habit.streak === 7 && habit.streak > habit.maxStreak) {
      milestones.push(`${habit.name} 7-day streak!`);
    }
    if (habit.streak === 30 && habit.streak > habit.maxStreak) {
      milestones.push(`${habit.name} 30-day streak!`);
    }
  });
  
  return milestones;
};

// Weekly reflection helper
export const getCurrentWeek = (): { weekStart: string; weekEnd: string } => {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  
  return {
    weekStart: startOfWeek.toISOString().split('T')[0],
    weekEnd: endOfWeek.toISOString().split('T')[0],
  };
};
