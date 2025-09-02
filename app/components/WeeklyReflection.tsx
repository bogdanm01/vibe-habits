import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";
import { Star, Calendar, TrendingUp } from "lucide-react-native";
import { useAppContext } from "../context/AppContext";
import { getCurrentWeek } from "../lib/dataService";

interface WeeklyReflectionProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function WeeklyReflection({ isVisible, onClose }: WeeklyReflectionProps) {
  const { state, dispatch } = useAppContext();
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [productivity, setProductivity] = useState(3);
  const [notes, setNotes] = useState("");

  if (!isVisible) return null;

  const { weekStart, weekEnd } = getCurrentWeek();

  const handleSubmit = () => {
    if (notes.trim().length < 10) {
      Alert.alert(
        "Reflection Too Short",
        "Please write at least 10 characters about your week to submit your reflection."
      );
      return;
    }

    const reflection = {
      id: Date.now().toString(),
      weekStart,
      weekEnd,
      mood,
      energy,
      productivity,
      notes: notes.trim(),
      submitted: true,
      submittedDate: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_WEEKLY_REFLECTION', payload: reflection });
    
    // Add XP bonus for weekly reflection
    dispatch({ type: 'ADD_XP', payload: 25 });
    
    Alert.alert(
      "Reflection Submitted!",
      "Great job reflecting on your week! You earned 25 XP.",
      [{ text: "Continue", onPress: onClose }]
    );
  };

  const getRatingLabel = (rating: number, type: 'mood' | 'energy' | 'productivity') => {
    const labels = {
      mood: ['Terrible', 'Bad', 'Okay', 'Good', 'Excellent'],
      energy: ['Exhausted', 'Tired', 'Normal', 'Energetic', 'Supercharged'],
      productivity: ['Unproductive', 'Slow', 'Average', 'Productive', 'Super Productive'],
    };
    return labels[type][rating - 1];
  };

  const getRatingColor = (rating: number) => {
    if (rating <= 2) return "#ef4444";
    if (rating <= 3) return "#f59e0b";
    if (rating <= 4) return "#10b981";
    return "#3b82f6";
  };

  return (
    <View className="absolute inset-0 bg-black bg-opacity-50 flex-1 justify-center items-center z-50">
      <View className="bg-slate-900 rounded-2xl mx-4 max-h-[90%] w-full">
        {/* Header */}
        <View className="p-6 border-b border-slate-700">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-2xl font-bold text-white">Weekly Reflection</Text>
            <TouchableOpacity onPress={onClose}>
              <Text className="text-slate-400 text-lg">✕</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-slate-300">
            Reflect on your week and earn bonus XP
          </Text>
          <View className="flex-row items-center mt-2">
            <Calendar size={16} color="#94a3b8" />
            <Text className="text-slate-400 ml-2">
              {new Date(weekStart).toLocaleDateString()} - {new Date(weekEnd).toLocaleDateString()}
            </Text>
          </View>
        </View>

        <ScrollView className="flex-1 p-6">
          {/* Mood Rating */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-3">
              How was your mood this week?
            </Text>
            <View className="flex-row justify-between">
              {[1, 2, 3, 4, 5].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  onPress={() => setMood(rating)}
                  className={`w-12 h-12 rounded-full items-center justify-center ${
                    mood >= rating ? "bg-amber-500" : "bg-slate-700"
                  }`}
                >
                  <Text className="text-white text-lg">😊</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text className="text-center text-slate-300 mt-2">
              {getRatingLabel(mood, 'mood')}
            </Text>
          </View>

          {/* Energy Rating */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-3">
              How was your energy level?
            </Text>
            <View className="flex-row justify-between">
              {[1, 2, 3, 4, 5].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  onPress={() => setEnergy(rating)}
                  className={`w-12 h-12 rounded-full items-center justify-center ${
                    energy >= rating ? "bg-green-500" : "bg-slate-700"
                  }`}
                >
                  <Text className="text-white text-lg">⚡</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text className="text-center text-slate-300 mt-2">
              {getRatingLabel(energy, 'energy')}
            </Text>
          </View>

          {/* Productivity Rating */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-3">
              How productive were you?
            </Text>
            <View className="flex-row justify-between">
              {[1, 2, 3, 4, 5].map((rating) => (
                <TouchableOpacity
                  key={rating}
                  onPress={() => setProductivity(rating)}
                  className={`w-12 h-12 rounded-full items-center justify-center ${
                    productivity >= rating ? "bg-blue-500" : "bg-slate-700"
                  }`}
                >
                  <Text className="text-white text-lg">🎯</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text className="text-center text-slate-300 mt-2">
              {getRatingLabel(productivity, 'productivity')}
            </Text>
          </View>

          {/* Notes */}
          <View className="mb-6">
            <Text className="text-lg font-semibold text-white mb-3">
              What went well this week?
            </Text>
            <TextInput
              className="bg-slate-800 text-white p-4 rounded-xl border border-slate-600 min-h-[100]"
              value={notes}
              onChangeText={setNotes}
              placeholder="Reflect on your achievements, challenges, and what you learned..."
              placeholderTextColor="#94a3b8"
              multiline
              textAlignVertical="top"
            />
            <Text className="text-slate-400 text-sm mt-2 text-right">
              {notes.length}/500 characters
            </Text>
          </View>

          {/* Weekly Stats */}
          <View className="mb-6 bg-slate-800 rounded-xl p-4">
            <Text className="text-lg font-semibold text-white mb-3">Weekly Summary</Text>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-slate-300">Habits completed:</Text>
                <Text className="text-white font-semibold">
                  {state.habits.filter(h => h.isUnlocked).length} unlocked
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-slate-300">Best streak:</Text>
                <Text className="text-white font-semibold">
                  {Math.max(...state.habits.map(h => h.streak))} days
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-slate-300">XP gained:</Text>
                <Text className="text-white font-semibold">
                  {state.user.xp} total
                </Text>
              </View>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className={`p-4 rounded-xl items-center mb-6 ${
              notes.trim().length >= 10 ? "bg-blue-600" : "bg-slate-700"
            }`}
            onPress={handleSubmit}
            disabled={notes.trim().length < 10}
          >
            <View className="flex-row items-center">
              <Star size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Submit Reflection (+25 XP)
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}
