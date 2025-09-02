import React from "react";
import { View, Text } from "react-native";
import { Lock, CheckCircle, Star } from "lucide-react-native";

interface HabitStatus {
  name: string;
  unlocked: boolean;
}

interface LevelProgressProps {
  level: number;
  unlockedHabits: HabitStatus[];
  lockedHabits: HabitStatus[];
  progress: number; // Current XP
  xpRequired: number; // XP needed for next level
}

export default function LevelProgress({
  level,
  unlockedHabits,
  lockedHabits,
  progress,
  xpRequired,
}: LevelProgressProps) {
  // Calculate progress percentage to next level
  const progressPercentage = xpRequired > 0 ? Math.min((progress / xpRequired) * 100, 100) : 100;

  const getLevelName = (level: number) => {
    switch (level) {
      case 1: return "Sleep Tracker";
      case 2: return "Fitness Enthusiast";
      case 3: return "Focus Master";
      case 4: return "Knowledge Seeker";
      case 5: return "Rut Breaker";
      default: return "Level " + level;
    }
  };

  const getLevelDescription = (level: number) => {
    switch (level) {
      case 1: return "Master the foundation of good habits";
      case 2: return "Add exercise to your routine";
      case 3: return "Develop deep work capabilities";
      case 4: return "Expand your mind through reading";
      case 5: return "Master of consistent habit formation";
      default: return "Keep building momentum!";
    }
  };

  return (
    <View className="w-full p-4 bg-slate-800 rounded-xl">
      {/* Level indicator */}
      <View className="flex-row items-center justify-between mb-3">
        <View>
          <Text className="text-2xl font-bold text-white">Level {level}</Text>
          <Text className="text-slate-300 text-sm">{getLevelName(level)}</Text>
        </View>
        <View className="bg-amber-500 px-3 py-1 rounded-full">
          <Text className="text-sm font-semibold text-slate-900">
            {progress} XP
          </Text>
        </View>
      </View>

      {/* Level description */}
      <Text className="text-slate-300 text-sm mb-4">
        {getLevelDescription(level)}
      </Text>

      {/* Progress bar */}
      {xpRequired > 0 && (
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-sm text-slate-300">Progress to Level {level + 1}</Text>
            <Text className="text-sm text-slate-300">{progress}/{xpRequired} XP</Text>
          </View>
          <View className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <View
              className="h-full bg-amber-500 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </View>
        </View>
      )}

      {/* Habits list */}
      <View className="space-y-2">
        <Text className="text-sm text-slate-300 mb-2">Habits:</Text>
        {unlockedHabits.map((habit, index) => (
          <View key={index} className="flex-row items-center">
            <CheckCircle size={18} color="#f59e0b" className="mr-2" />
            <Text className="text-white text-sm">{habit.name}</Text>
          </View>
        ))}
        {lockedHabits.map((habit, index) => (
          <View key={`locked-${index}`} className="flex-row items-center">
            <Lock size={18} color="#94a3b8" className="mr-2" />
            <Text className="text-slate-400 text-sm">{habit.name}</Text>
          </View>
        ))}
      </View>

      {/* Next unlock info */}
      <View className="mt-4 pt-3 border-t border-slate-700">
        {xpRequired > 0 ? (
          <Text className="text-sm text-slate-300">
            {xpRequired - progress > 0
              ? `${xpRequired - progress} more XP to reach Level ${level + 1}`
              : "You're ready to level up!"}
          </Text>
        ) : (
          <View className="flex-row items-center justify-center">
            <Star size={16} color="#f59e0b" />
            <Text className="text-amber-500 text-sm font-medium ml-2">
              Maximum level reached!
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
