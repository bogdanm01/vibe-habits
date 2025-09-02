import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, User, HabitEntry, WeeklyReflection, Badge } from '../lib/types';
import { DEFAULT_HABITS, LEVELS, BADGES, calculateXP, calculateLevel, checkHabitUnlock, checkMilestones } from '../lib/dataService';

// App state interface
interface AppState {
  user: User;
  habits: Habit[];
  habitEntries: HabitEntry[];
  weeklyReflections: WeeklyReflection[];
  badges: Badge[];
  isLoading: boolean;
  currentDate: string;
}

// Action types
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User }
  | { type: 'UPDATE_HABITS'; payload: Habit[] }
  | { type: 'ADD_HABIT_ENTRY'; payload: HabitEntry }
  | { type: 'UPDATE_STREAKS'; payload: { habitId: string; streak: number }[] }
  | { type: 'UNLOCK_HABIT'; payload: string }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'LEVEL_UP'; payload: number }
  | { type: 'UNLOCK_BADGE'; payload: string }
  | { type: 'ADD_WEEKLY_REFLECTION'; payload: WeeklyReflection }
  | { type: 'RESET_STREAK'; payload: { habitId: string; resetType: 'previous' | 'full' | 'streak-only' } }
  | { type: 'SET_CURRENT_DATE'; payload: string };

// Initial state
const initialState: AppState = {
  user: {
    id: '1',
    name: 'User',
    level: 1,
    xp: 0,
    totalStreak: 0,
    currentStreak: 0,
    motivation: '',
    joinedDate: new Date().toISOString().split('T')[0],
    lastActiveDate: new Date().toISOString().split('T')[0],
  },
  habits: DEFAULT_HABITS,
  habitEntries: [],
  weeklyReflections: [],
  badges: BADGES,
  isLoading: true,
  currentDate: new Date().toISOString().split('T')[0],
};

// Reducer function
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'UPDATE_HABITS':
      return { ...state, habits: action.payload };
    
    case 'ADD_HABIT_ENTRY':
      const newEntries = [...state.habitEntries, action.payload];
      return { ...state, habitEntries: newEntries };
    
    case 'UPDATE_STREAKS':
      const updatedHabits = state.habits.map(habit => {
        const streakUpdate = action.payload.find(update => update.habitId === habit.id);
        if (streakUpdate) {
          return {
            ...habit,
            streak: streakUpdate.streak,
            maxStreak: Math.max(habit.maxStreak, streakUpdate.streak),
          };
        }
        return habit;
      });
      return { ...state, habits: updatedHabits };
    
    case 'UNLOCK_HABIT':
      const unlockedHabits = state.habits.map(habit => 
        habit.id === action.payload 
          ? { ...habit, isUnlocked: true }
          : habit
      );
      return { ...state, habits: unlockedHabits };
    
    case 'ADD_XP':
      const newXP = state.user.xp + action.payload;
      const newLevel = calculateLevel(newXP);
      return {
        ...state,
        user: {
          ...state.user,
          xp: newXP,
          level: newLevel,
        },
      };
    
    case 'LEVEL_UP':
      return {
        ...state,
        user: { ...state.user, level: action.payload },
      };
    
    case 'UNLOCK_BADGE':
      const updatedBadges = state.badges.map(badge =>
        badge.id === action.payload
          ? { ...badge, unlocked: true, unlockedDate: new Date().toISOString() }
          : badge
      );
      return { ...state, badges: updatedBadges };
    
    case 'ADD_WEEKLY_REFLECTION':
      return {
        ...state,
        weeklyReflections: [...state.weeklyReflections, action.payload],
      };
    
    case 'RESET_STREAK':
      const resetHabits = state.habits.map(habit => {
        if (habit.id === action.payload.habitId) {
          if (action.payload.resetType === 'full') {
            return { ...habit, streak: 0, isUnlocked: false };
          } else if (action.payload.resetType === 'previous') {
            return { ...habit, streak: 0 };
          } else {
            return { ...habit, streak: 0 };
          }
        }
        return habit;
      });
      return { ...state, habits: resetHabits };
    
    case 'SET_CURRENT_DATE':
      return { ...state, currentDate: action.payload };
    
    default:
      return state;
  }
}

// Context interface
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  completeHabit: (habitId: string, data: any) => void;
  checkAndUnlockHabits: () => void;
  checkMilestones: () => string[];
  getHabitStreak: (habitId: string) => number;
  isHabitCompletedToday: (habitId: string) => boolean;
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from storage on app start
  useEffect(() => {
    loadAppData();
  }, []);

  // Save data to storage whenever state changes
  useEffect(() => {
    saveAppData();
  }, [state]);

  // Load app data from AsyncStorage
  const loadAppData = async () => {
    try {
      const storedData = await AsyncStorage.getItem('rutBreakerAppData');
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        dispatch({ type: 'SET_USER', payload: parsedData.user || initialState.user });
        dispatch({ type: 'UPDATE_HABITS', payload: parsedData.habits || initialState.habits });
        dispatch({ type: 'SET_LOADING', payload: false });
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } catch (error) {
      console.error('Error loading app data:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Save app data to AsyncStorage
  const saveAppData = async () => {
    try {
      const dataToSave = {
        user: state.user,
        habits: state.habits,
        habitEntries: state.habitEntries,
        weeklyReflections: state.weeklyReflections,
        badges: state.badges,
      };
      await AsyncStorage.setItem('rutBreakerAppData', JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Error saving app data:', error);
    }
  };

  // Complete a habit
  const completeHabit = (habitId: string, data: any) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Create habit entry
    const entry: HabitEntry = {
      id: Date.now().toString(),
      habitId,
      date: today,
      data,
      completed: true,
      timestamp: Date.now(),
    };
    
    dispatch({ type: 'ADD_HABIT_ENTRY', payload: entry });
    
    // Update habit completion status
    const updatedHabits = state.habits.map(habit =>
      habit.id === habitId ? { ...habit, isCompleted: true } : habit
    );
    dispatch({ type: 'UPDATE_HABITS', payload: updatedHabits });
    
    // Calculate and add XP
    const habit = state.habits.find(h => h.id === habitId);
    if (habit) {
      const xpGained = calculateXP(true, habit.streak, false);
      dispatch({ type: 'ADD_XP', payload: xpGained });
    }
    
    // Update streaks
    updateStreaks();
  };

  // Update streaks for all habits
  const updateStreaks = () => {
    const updatedStreaks = state.habits.map(habit => ({
      habitId: habit.id,
      streak: getHabitStreak(habit.id),
    }));
    
    dispatch({ type: 'UPDATE_STREAKS', payload: updatedStreaks });
  };

  // Check and unlock new habits based on streaks
  const checkAndUnlockHabits = () => {
    const updatedHabits = state.habits.map(habit => {
      if (habit.isUnlocked) return habit;
      
      // Check if streak meets unlock condition
      if (habit.streak >= habit.unlockCondition) {
        return { ...habit, isUnlocked: true };
      }
      
      return habit;
    });
    
    dispatch({ type: 'UPDATE_HABITS', payload: updatedHabits });
  };

  // Check for milestone achievements
  const checkMilestones = (): string[] => {
    const milestones: string[] = [];
    
    state.habits.forEach(habit => {
      if (habit.streak === 7 && habit.streak > habit.maxStreak) {
        milestones.push(`${habit.name} 7-day streak!`);
      }
      if (habit.streak === 30 && habit.streak > habit.maxStreak) {
        milestones.push(`${habit.name} 30-day streak!`);
      }
    });
    
    return milestones;
  };

  // Get current streak for a habit
  const getHabitStreak = (habitId: string): number => {
    const habit = state.habits.find(h => h.id === habitId);
    return habit ? habit.streak : 0;
  };

  // Check if a habit was completed today
  const isHabitCompletedToday = (habitId: string): boolean => {
    const today = new Date().toISOString().split('T')[0];
    return state.habitEntries.some(
      entry => entry.habitId === habitId && entry.date === today && entry.completed
    );
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    completeHabit,
    checkAndUnlockHabits,
    checkMilestones,
    getHabitStreak,
    isHabitCompletedToday,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the app context
export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
