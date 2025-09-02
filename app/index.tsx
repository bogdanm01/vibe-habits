import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { User, Trophy, TrendingUp, RefreshCw, Calendar } from "lucide-react-native";

import HabitTracker from "./components/HabitTracker";
import LevelProgress from "./components/LevelProgress";
import Onboarding from "./components/Onboarding";
import WeeklyReflection from "./components/WeeklyReflection";
import { useAppContext } from "./context/AppContext";
import { getCurrentWeek } from "./lib/dataService";

export default function MainDashboard() {
  const { state, completeHabit, checkAndUnlockHabits, checkMilestones, dispatch } = useAppContext();
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(true);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [showMilestones, setShowMilestones] = useState<string[]>([]);
  const [showWeeklyReflection, setShowWeeklyReflection] = useState(false);

  // Check if user is first time user
  useEffect(() => {
    if (state.user.motivation) {
      setIsFirstTimeUser(false);
    }
  }, [state.user.motivation]);

  // Check for habit unlocks and milestones
  useEffect(() => {
    checkAndUnlockHabits();
    const milestones = checkMilestones();
    if (milestones.length > 0) {
      setShowMilestones(milestones);
      // Show milestone alert
      Alert.alert(
        "🎉 Milestone Achieved!",
        milestones.join("\n"),
        [{ text: "Awesome!", style: "default" }]
      );
    }
  }, [state.habits]);

  // Check if it's time for weekly reflection
  useEffect(() => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 6 = Saturday
    const isEndOfWeek = dayOfWeek === 6; // Saturday
    
    if (isEndOfWeek) {
      const { weekEnd } = getCurrentWeek();
      const lastReflection = state.weeklyReflections[state.weeklyReflections.length - 1];
      
      if (!lastReflection || lastReflection.weekEnd !== weekEnd) {
        // Show weekly reflection prompt
        setTimeout(() => {
          Alert.alert(
            "📝 Weekly Reflection Time!",
            "Take a moment to reflect on your week and earn bonus XP!",
            [
              { text: "Later", style: "cancel" },
              { text: "Reflect Now", onPress: () => setShowWeeklyReflection(true) }
            ]
          );
        }, 2000);
      }
    }
  }, [state.weeklyReflections]);

  const handleOnboardingComplete = () => {
    setIsFirstTimeUser(false);
    setOnboardingComplete(true);
  };

  const handleHabitComplete = (habitId: string, data: any) => {
    completeHabit(habitId, data);
    
    // Check if this unlocks a new habit
    const habit = state.habits.find(h => h.id === habitId);
    if (habit && habit.streak + 1 >= habit.unlockCondition && !habit.isUnlocked) {
      Alert.alert(
        "🚀 New Habit Unlocked!",
        `You've unlocked the ${habit.name} habit! Keep up the great work!`,
        [{ text: "Let's Go!", style: "default" }]
      );
    }
  };

  const handleStreakReset = (habitId: string) => {
    Alert.alert(
      "Reset Streak",
      "Choose how you want to reset your streak:",
      [
        {
          text: "Reset to Previous Level",
          onPress: () => {
            dispatch({ 
              type: 'RESET_STREAK', 
              payload: { habitId, resetType: 'previous' } 
            });
            Alert.alert("Streak Reset", "You've been reset to the previous level.");
          }
        },
        {
          text: "Full Reset",
          onPress: () => {
            dispatch({ 
              type: 'RESET_STREAK', 
              payload: { habitId, resetType: 'full' } 
            });
            Alert.alert("Streak Reset", "You've been reset to level 1. Fresh start!");
          }
        },
        {
          text: "Keep Level, Reset Streak Only",
          onPress: () => {
            dispatch({ 
              type: 'RESET_STREAK', 
              payload: { habitId, resetType: 'streak-only' } 
            });
            Alert.alert("Streak Reset", "Streak reset, but you keep your current level.");
          }
        },
        {
          text: "Cancel",
          style: "cancel"
        }
      ]
    );
  };

  if (isFirstTimeUser && !onboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (state.isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-slate-900 items-center justify-center">
        <Text className="text-white text-xl">Loading...</Text>
      </SafeAreaView>
    );
  }

  const unlockedHabits = state.habits.filter(h => h.isUnlocked);
  const lockedHabits = state.habits.filter(h => !h.isUnlocked);
  const completedToday = state.habits.filter(h => h.isUnlocked && h.isCompleted).length;
  const totalUnlocked = unlockedHabits.length;

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <StatusBar style="light" />
      <View className="flex-1 px-4 pt-4 pb-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-2xl font-bold text-white">Level Up</Text>
            <Text className="text-slate-400">
              Break the rut, build momentum
            </Text>
          </View>
          <TouchableOpacity className="w-10 h-10 rounded-full bg-slate-800 items-center justify-center">
            <User size={20} color="#e2e8f0" />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Level Progress Section */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-2">
              Your Progress
            </Text>
            <LevelProgress
              level={state.user.level}
              unlockedHabits={unlockedHabits.map(h => ({ name: h.name, unlocked: true }))}
              lockedHabits={lockedHabits.map(h => ({ name: h.name, unlocked: false }))}
              progress={state.user.xp}
              xpRequired={state.user.level < 5 ? 100 : 0}
            />
          </View>

          {/* Daily Progress Summary */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-2">
              Today's Progress
            </Text>
            <View className="bg-slate-800 rounded-xl p-4">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="text-white text-lg">
                  {completedToday}/{totalUnlocked} habits completed
                </Text>
                <View className="bg-green-500 px-3 py-1 rounded-full">
                  <Text className="text-white font-semibold">
                    {Math.round((completedToday / totalUnlocked) * 100)}%
                  </Text>
                </View>
              </View>
              <View className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <View
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${(completedToday / totalUnlocked) * 100}%` }}
                />
              </View>
            </View>
          </View>

          {/* Habit Tracker Section */}
          <View className="mb-6">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-lg font-semibold text-white">
                Today's Habits
              </Text>
              <TouchableOpacity
                onPress={() => setShowWeeklyReflection(true)}
                className="flex-row items-center bg-blue-600 px-3 py-1 rounded-full"
              >
                <Calendar size={16} color="white" />
                <Text className="text-white text-sm ml-1">Weekly Reflection</Text>
              </TouchableOpacity>
            </View>
            <HabitTracker
              habits={state.habits}
              onHabitComplete={handleHabitComplete}
              userLevel={state.user.level}
            />
          </View>

          {/* Stats Section */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-2">
              Your Stats
            </Text>
            <View className="flex-row space-x-3">
              <View className="flex-1 bg-slate-800 rounded-xl p-4 items-center">
                <Trophy size={24} color="#f59e0b" />
                <Text className="text-white text-lg font-bold mt-2">
                  {state.user.level}
                </Text>
                <Text className="text-slate-400 text-xs">Level</Text>
              </View>
              <View className="flex-1 bg-slate-800 rounded-xl p-4 items-center">
                <TrendingUp size={24} color="#10b981" />
                <Text className="text-white text-lg font-bold mt-2">
                  {state.user.xp}
                </Text>
                <Text className="text-slate-400 text-xs">XP</Text>
              </View>
              <View className="flex-1 bg-slate-800 rounded-xl p-4 items-center">
                <Text className="text-2xl">🔥</Text>
                <Text className="text-white text-lg font-bold mt-2">
                  {Math.max(...state.habits.map(h => h.streak))}
                </Text>
                <Text className="text-slate-400 text-xs">Best Streak</Text>
              </View>
            </View>
          </View>

          {/* Streak Management */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-2">
              Streak Management
            </Text>
            <View className="bg-slate-800 rounded-xl p-4">
              <Text className="text-slate-300 text-sm mb-3">
                Need a fresh start? Reset your streaks here.
              </Text>
              <View className="space-y-2">
                {state.habits.filter(h => h.isUnlocked && h.streak > 0).map((habit) => (
                  <View key={habit.id} className="flex-row justify-between items-center">
                    <View>
                      <Text className="text-white">{habit.name}</Text>
                      <Text className="text-slate-400 text-sm">{habit.streak} day streak</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleStreakReset(habit.id)}
                      className="flex-row items-center bg-red-600 px-3 py-1 rounded-full"
                    >
                      <RefreshCw size={14} color="white" />
                      <Text className="text-white text-xs ml-1">Reset</Text>
                    </TouchableOpacity>
                  </View>
                ))}
                {state.habits.filter(h => h.isUnlocked && h.streak > 0).length === 0 && (
                  <Text className="text-slate-400 text-center py-4">
                    No active streaks to reset
                  </Text>
                )}
              </View>
            </View>
          </View>

          {/* Badges Section */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-2">
              Your Badges
            </Text>
            <View className="bg-slate-800 rounded-xl p-4">
              {state.badges.filter(b => b.unlocked).length > 0 ? (
                <View className="flex-row flex-wrap">
                  {state.badges.filter(b => b.unlocked).map((badge) => (
                    <View key={badge.id} className="items-center mr-4 mb-2">
                      <Text className="text-2xl mb-1">{badge.icon}</Text>
                      <Text className="text-white text-xs text-center max-w-20">
                        {badge.name}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text className="text-slate-400 text-center">
                  Complete streaks to earn badges!
                </Text>
              )}
            </View>
          </View>

          {/* Motivation Quote */}
          <View className="bg-indigo-900 rounded-xl p-4 mb-6">
            <Text className="text-white italic text-center">
              "Small daily improvements are the key to staggering long-term results."
            </Text>
          </View>
        </ScrollView>

        {/* Weekly Reflection Modal */}
        <WeeklyReflection
          isVisible={showWeeklyReflection}
          onClose={() => setShowWeeklyReflection(false)}
        />
      </View>
    </SafeAreaView>
  );
}
