import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import {
  Clock,
  CheckCircle,
  X,
  ChevronDown,
  ChevronUp,
  Lock,
  Zap,
} from "lucide-react-native";
import StreakIndicator from "./StreakIndicator";
import { Habit, HabitType } from "../lib/types";

type HabitTrackerProps = {
  habits: Habit[];
  onHabitComplete: (habitId: string, data: any) => void;
  userLevel: number;
};

export default function HabitTracker({
  habits,
  onHabitComplete,
  userLevel,
}: HabitTrackerProps) {
  const [expandedHabit, setExpandedHabit] = useState<string | null>(null);

  // Sleep tracking state
  const [bedtime, setBedtime] = useState("22:00");
  const [wakeupTime, setWakeupTime] = useState("06:30");
  const [sleepQuality, setSleepQuality] = useState(3);

  // Exercise tracking state
  const [workoutType, setWorkoutType] = useState("cardio");
  const [workoutDuration, setWorkoutDuration] = useState("30");
  const [workoutIntensity, setWorkoutIntensity] = useState("moderate");

  // Deep work tracking state
  const [focusMinutes, setFocusMinutes] = useState("25");
  const [focusQuality, setFocusQuality] = useState(3);
  const [taskCompleted, setTaskCompleted] = useState("");

  // Reading tracking state
  const [readingMinutes, setReadingMinutes] = useState("30");
  const [readingPages, setReadingPages] = useState("0");
  const [bookTitle, setBookTitle] = useState("");

  const toggleExpand = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (habit && habit.isUnlocked) {
      setExpandedHabit(expandedHabit === habitId ? null : habitId);
    }
  };

  const calculateSleepHours = () => {
    try {
      const [bedHours, bedMinutes] = bedtime.split(":").map(Number);
      const [wakeHours, wakeMinutes] = wakeupTime.split(":").map(Number);

      let hours = wakeHours - bedHours;
      let minutes = wakeMinutes - bedMinutes;

      if (hours < 0) hours += 24; // Handle overnight sleep
      if (minutes < 0) {
        hours -= 1;
        minutes += 60;
      }

      return `${hours}h ${minutes}m`;
    } catch (e) {
      return "Invalid time";
    }
  };

  const validateHabitData = (habit: Habit, data: any): boolean => {
    switch (habit.type) {
      case "sleep":
        const sleepHours = calculateSleepHours();
        if (sleepHours === "Invalid time") {
          Alert.alert("Invalid Time", "Please enter valid bed and wake times.");
          return false;
        }
        const hours = parseInt(sleepHours.split("h")[0]);
        if (hours < 4 || hours > 12) {
          Alert.alert("Sleep Duration", "Please enter a realistic sleep duration (4-12 hours).");
          return false;
        }
        break;
      
      case "exercise":
        if (!workoutDuration || parseInt(workoutDuration) < 10) {
          Alert.alert("Workout Duration", "Please enter a workout duration of at least 10 minutes.");
          return false;
        }
        break;
      
      case "deepWork":
        if (!focusMinutes || parseInt(focusMinutes) < 15) {
          Alert.alert("Focus Time", "Please enter a focus time of at least 15 minutes.");
          return false;
        }
        break;
      
      case "reading":
        if (!readingMinutes || parseInt(readingMinutes) < 10) {
          Alert.alert("Reading Time", "Please enter a reading time of at least 10 minutes.");
          return false;
        }
        break;
    }
    return true;
  };

  const handleHabitComplete = (habit: Habit) => {
    let data: any = {};
    
    switch (habit.type) {
      case "sleep":
        data = {
          bedtime,
          wakeupTime,
          sleepHours: calculateSleepHours(),
          quality: sleepQuality,
        };
        break;
      
      case "exercise":
        data = {
          type: workoutType,
          duration: parseInt(workoutDuration),
          intensity: workoutIntensity,
        };
        break;
      
      case "deepWork":
        data = {
          minutes: parseInt(focusMinutes),
          quality: focusQuality,
          taskCompleted,
        };
        break;
      
      case "reading":
        data = {
          minutes: parseInt(readingMinutes),
          pages: parseInt(readingPages) || 0,
          bookTitle,
        };
        break;
    }
    
    if (validateHabitData(habit, data)) {
      onHabitComplete(habit.id, data);
      setExpandedHabit(null);
      
      // Reset form data
      if (habit.type === "sleep") {
        setBedtime("22:00");
        setWakeupTime("06:30");
        setSleepQuality(3);
      }
    }
  };

  const renderHabitContent = (habit: Habit) => {
    if (expandedHabit !== habit.id) return null;

    switch (habit.type) {
      case "sleep":
        return (
          <View className="p-4 bg-slate-700 rounded-b-lg">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Bedtime:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-24 text-center"
                value={bedtime}
                onChangeText={setBedtime}
                placeholder="HH:MM"
                placeholderTextColor="#94a3b8"
                keyboardType="numbers-and-punctuation"
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Wake-up time:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-24 text-center"
                value={wakeupTime}
                onChangeText={setWakeupTime}
                placeholder="HH:MM"
                placeholderTextColor="#94a3b8"
                keyboardType="numbers-and-punctuation"
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Sleep quality:</Text>
              <View className="flex-row space-x-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <TouchableOpacity
                    key={rating}
                    onPress={() => setSleepQuality(rating)}
                    className={`w-8 h-8 rounded-full items-center justify-center ${
                      sleepQuality >= rating ? "bg-amber-500" : "bg-slate-600"
                    }`}
                  >
                    <Text className="text-white text-sm">⭐</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Total sleep:</Text>
              <Text className="font-bold text-white">{calculateSleepHours()}</Text>
            </View>

            <TouchableOpacity
              className="bg-blue-500 p-3 rounded-lg w-full items-center mt-2"
              onPress={() => handleHabitComplete(habit)}
            >
              <Text className="text-white font-bold">Log Sleep</Text>
            </TouchableOpacity>
          </View>
        );

      case "exercise":
        return (
          <View className="p-4 bg-slate-700 rounded-b-lg">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Workout type:</Text>
              <View className="flex-row space-x-2">
                {["cardio", "strength", "flexibility", "sports"].map((type) => (
                  <TouchableOpacity
                    key={type}
                    onPress={() => setWorkoutType(type)}
                    className={`px-3 py-1 rounded-full ${
                      workoutType === type ? "bg-green-500" : "bg-slate-600"
                    }`}
                  >
                    <Text className={`text-xs ${workoutType === type ? "text-white" : "text-slate-300"}`}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Duration (min):</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-20 text-center"
                value={workoutDuration}
                onChangeText={setWorkoutDuration}
                placeholder="30"
                placeholderTextColor="#94a3b8"
                keyboardType="number-pad"
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Intensity:</Text>
              <View className="flex-row space-x-2">
                {["light", "moderate", "intense"].map((intensity) => (
                  <TouchableOpacity
                    key={intensity}
                    onPress={() => setWorkoutIntensity(intensity)}
                    className={`px-3 py-1 rounded-full ${
                      workoutIntensity === intensity ? "bg-orange-500" : "bg-slate-600"
                    }`}
                  >
                    <Text className={`text-xs ${workoutIntensity === intensity ? "text-white" : "text-slate-300"}`}>
                      {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity
              className="bg-green-500 p-3 rounded-lg w-full items-center mt-2"
              onPress={() => handleHabitComplete(habit)}
            >
              <Text className="text-white font-bold">Log Workout</Text>
            </TouchableOpacity>
          </View>
        );

      case "deepWork":
        return (
          <View className="p-4 bg-slate-700 rounded-b-lg">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Focus minutes:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-20 text-center"
                value={focusMinutes}
                onChangeText={setFocusMinutes}
                placeholder="25"
                placeholderTextColor="#94a3b8"
                keyboardType="number-pad"
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Focus quality:</Text>
              <View className="flex-row space-x-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <TouchableOpacity
                    key={rating}
                    onPress={() => setFocusQuality(rating)}
                    className={`w-8 h-8 rounded-full items-center justify-center ${
                      focusQuality >= rating ? "bg-amber-500" : "bg-slate-600"
                    }`}
                  >
                    <Text className="text-white text-sm">🎯</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-slate-200 mb-2">Task completed:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-full"
                value={taskCompleted}
                onChangeText={setTaskCompleted}
                placeholder="What did you accomplish?"
                placeholderTextColor="#94a3b8"
                multiline
              />
            </View>

            <TouchableOpacity
              className="bg-amber-500 p-3 rounded-lg w-full items-center mt-2"
              onPress={() => handleHabitComplete(habit)}
            >
              <Text className="text-white font-bold">Log Deep Work</Text>
            </TouchableOpacity>
          </View>
        );

      case "reading":
        return (
          <View className="p-4 bg-slate-700 rounded-b-lg">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Minutes read:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-20 text-center"
                value={readingMinutes}
                onChangeText={setReadingMinutes}
                placeholder="30"
                placeholderTextColor="#94a3b8"
                keyboardType="number-pad"
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-slate-200">Pages read:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-20 text-center"
                value={readingPages}
                onChangeText={setReadingPages}
                placeholder="0"
                placeholderTextColor="#94a3b8"
                keyboardType="number-pad"
              />
            </View>

            <View className="mb-4">
              <Text className="text-slate-200 mb-2">Book title:</Text>
              <TextInput
                className="bg-slate-600 text-white p-2 rounded border border-slate-500 w-full"
                value={bookTitle}
                onChangeText={setBookTitle}
                placeholder="What are you reading?"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <TouchableOpacity
              className="bg-indigo-500 p-3 rounded-lg w-full items-center mt-2"
              onPress={() => handleHabitComplete(habit)}
            >
              <Text className="text-white font-bold">Log Reading</Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return null;
    }
  };

  const getHabitIcon = (type: HabitType) => {
    switch (type) {
      case "sleep":
        return <Clock size={20} color="#4F46E5" />;
      case "exercise":
        return <CheckCircle size={20} color="#10B981" />;
      case "deepWork":
        return <Clock size={20} color="#F59E0B" />;
      case "reading":
        return <CheckCircle size={20} color="#6366F1" />;
      default:
        return <X size={20} color="#EF4444" />;
    }
  };

  const getHabitStatus = (habit: Habit) => {
    if (habit.isCompleted) {
      return "bg-green-500";
    } else if (habit.isUnlocked) {
      return "bg-slate-700";
    } else {
      return "bg-slate-800 opacity-50";
    }
  };

  return (
    <View className="bg-slate-800 rounded-xl shadow-md p-4 w-full">
      <Text className="text-xl font-bold mb-4 text-white">Daily Habits</Text>

      <ScrollView className="w-full">
        {habits.map((habit) => (
          <View
            key={habit.id}
            className={`mb-3 rounded-lg border ${
              habit.isUnlocked ? "border-slate-600" : "border-slate-700"
            }`}
          >
            <TouchableOpacity
              className={`flex-row justify-between items-center p-4 ${
                expandedHabit === habit.id ? "rounded-t-lg" : "rounded-lg"
              } ${getHabitStatus(habit)}`}
              onPress={() => toggleExpand(habit.id)}
              disabled={!habit.isUnlocked}
            >
              <View className="flex-row items-center">
                {getHabitIcon(habit.type)}
                <View className="ml-3">
                  <Text className={`font-medium ${habit.isUnlocked ? "text-white" : "text-slate-400"}`}>
                    {habit.name}
                  </Text>
                  <Text className={`text-xs ${habit.isUnlocked ? "text-slate-300" : "text-slate-500"}`}>
                    {habit.goal}
                  </Text>
                </View>
                {!habit.isUnlocked && (
                  <View className="ml-2 px-2 py-1 bg-slate-700 rounded">
                    <Lock size={12} color="#94a3b8" />
                  </View>
                )}
              </View>

              <View className="flex-row items-center">
                <StreakIndicator streak={habit.streak} />
                {habit.isUnlocked &&
                  (expandedHabit === habit.id ? (
                    <ChevronUp size={20} color="#e2e8f0" />
                  ) : (
                    <ChevronDown size={20} color="#e2e8f0" />
                  ))}
              </View>
            </TouchableOpacity>

            {renderHabitContent(habit)}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
