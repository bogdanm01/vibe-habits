import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Image } from "expo-image";
import { ChevronRight, Check, Moon, Sun, Clock } from "lucide-react-native";
import { useRouter } from "expo-router";

interface OnboardingProps {
  onComplete?: () => void;
  isVisible?: boolean;
}

const Onboarding = ({
  onComplete = () => {},
  isVisible = true,
}: OnboardingProps) => {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [motivation, setMotivation] = useState("");
  const [bedtime, setBedtime] = useState("10:00 PM");
  const [wakeupTime, setWakeupTime] = useState("6:00 AM");

  if (!isVisible) return null;

  const handleComplete = () => {
    onComplete();
    router.replace("/");
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const motivationOptions = [
    "Get more energy",
    "Feel motivated again",
    "Break out of my routine",
    "Improve my health",
    "Be more productive",
    "Other",
  ];

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View className="flex-1 items-center justify-center px-6">
            <Image
              source="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80"
              className="w-40 h-40 rounded-full mb-8"
              contentFit="cover"
            />
            <Text className="text-3xl font-bold text-center mb-4">
              Welcome to Level Up
            </Text>
            <Text className="text-lg text-center mb-8 text-gray-600">
              Your journey to breaking out of life's rut starts with small,
              consistent habits.
            </Text>
            <Text className="text-base text-center mb-8 text-gray-500">
              We'll help you build momentum by focusing on one habit at a time,
              starting with sleep.
            </Text>
            <TouchableOpacity
              onPress={handleNext}
              className="bg-blue-600 py-4 px-8 rounded-full flex-row items-center"
            >
              <Text className="text-white font-semibold text-lg mr-2">
                Get Started
              </Text>
              <ChevronRight size={20} color="white" />
            </TouchableOpacity>
          </View>
        );

      case 1:
        return (
          <View className="flex-1 px-6 py-8">
            <Text className="text-2xl font-bold mb-6">
              What's your motivation?
            </Text>
            <Text className="text-base mb-8 text-gray-600">
              Understanding your "why" will help us personalize your journey.
            </Text>

            <ScrollView className="mb-8">
              {motivationOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  className={`border border-gray-300 rounded-xl p-4 mb-3 flex-row justify-between items-center ${motivation === option ? "bg-blue-50 border-blue-500" : ""}`}
                  onPress={() => setMotivation(option)}
                >
                  <Text
                    className={`text-lg ${motivation === option ? "text-blue-600 font-medium" : "text-gray-800"}`}
                  >
                    {option}
                  </Text>
                  {motivation === option && <Check size={20} color="#2563eb" />}
                </TouchableOpacity>
              ))}

              {motivation === "Other" && (
                <TextInput
                  className="border border-gray-300 rounded-xl p-4 mt-2 text-base"
                  placeholder="Tell us your motivation..."
                  multiline
                  numberOfLines={3}
                />
              )}
            </ScrollView>

            <TouchableOpacity
              onPress={handleNext}
              className={`py-4 px-8 rounded-full flex-row items-center justify-center ${motivation ? "bg-blue-600" : "bg-gray-300"}`}
              disabled={!motivation}
            >
              <Text className="text-white font-semibold text-lg mr-2">
                Continue
              </Text>
              <ChevronRight size={20} color="white" />
            </TouchableOpacity>
          </View>
        );

      case 2:
        return (
          <View className="flex-1 px-6 py-8">
            <Text className="text-2xl font-bold mb-4">The Level Up System</Text>

            <View className="bg-blue-50 rounded-xl p-5 mb-6">
              <Text className="text-lg font-semibold mb-2 text-blue-800">
                How it works:
              </Text>
              <Text className="text-base mb-3 text-gray-700">
                You'll start with one foundational habit: Sleep.
              </Text>
              <Text className="text-base mb-3 text-gray-700">
                After maintaining a 7-day streak, you'll unlock the next habit.
              </Text>
              <Text className="text-base mb-3 text-gray-700">
                Each new level adds another habit while maintaining previous
                ones.
              </Text>
              <Text className="text-base text-gray-700">
                Breaking streaks may cause you to regress a level.
              </Text>
            </View>

            <View className="mb-8">
              <View className="flex-row items-center mb-4">
                <View className="bg-blue-600 w-10 h-10 rounded-full items-center justify-center mr-3">
                  <Text className="text-white font-bold text-lg">1</Text>
                </View>
                <Text className="text-lg font-medium">Sleep Habit</Text>
                <View className="ml-auto bg-green-100 px-3 py-1 rounded-full">
                  <Text className="text-green-800 font-medium">Unlocked</Text>
                </View>
              </View>

              <View className="flex-row items-center mb-4">
                <View className="bg-gray-300 w-10 h-10 rounded-full items-center justify-center mr-3">
                  <Text className="text-gray-600 font-bold text-lg">2</Text>
                </View>
                <Text className="text-lg font-medium text-gray-500">
                  Exercise Habit
                </Text>
                <View className="ml-auto bg-gray-100 px-3 py-1 rounded-full">
                  <Text className="text-gray-500 font-medium">Locked</Text>
                </View>
              </View>

              <View className="flex-row items-center mb-4">
                <View className="bg-gray-300 w-10 h-10 rounded-full items-center justify-center mr-3">
                  <Text className="text-gray-600 font-bold text-lg">3</Text>
                </View>
                <Text className="text-lg font-medium text-gray-500">
                  Deep Work Habit
                </Text>
                <View className="ml-auto bg-gray-100 px-3 py-1 rounded-full">
                  <Text className="text-gray-500 font-medium">Locked</Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="bg-gray-300 w-10 h-10 rounded-full items-center justify-center mr-3">
                  <Text className="text-gray-600 font-bold text-lg">4</Text>
                </View>
                <Text className="text-lg font-medium text-gray-500">
                  Reading Habit
                </Text>
                <View className="ml-auto bg-gray-100 px-3 py-1 rounded-full">
                  <Text className="text-gray-500 font-medium">Locked</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleNext}
              className="bg-blue-600 py-4 px-8 rounded-full flex-row items-center justify-center"
            >
              <Text className="text-white font-semibold text-lg mr-2">
                I Understand
              </Text>
              <ChevronRight size={20} color="white" />
            </TouchableOpacity>
          </View>
        );

      case 3:
        return (
          <View className="flex-1 px-6 py-8">
            <Text className="text-2xl font-bold mb-4">
              Set Up Your Sleep Habit
            </Text>
            <Text className="text-base mb-6 text-gray-600">
              Quality sleep is the foundation of all other habits. Let's set
              your ideal sleep schedule.
            </Text>

            <View className="bg-indigo-50 rounded-xl p-5 mb-8">
              <View className="flex-row items-center mb-6">
                <Moon size={24} color="#4338ca" />
                <Text className="text-lg font-medium ml-3">Bedtime</Text>
                <TouchableOpacity
                  className="ml-auto bg-white border border-indigo-200 rounded-lg px-4 py-2"
                  onPress={() => {}}
                >
                  <Text className="text-indigo-700 font-medium">{bedtime}</Text>
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center mb-6">
                <Sun size={24} color="#4338ca" />
                <Text className="text-lg font-medium ml-3">Wake-up time</Text>
                <TouchableOpacity
                  className="ml-auto bg-white border border-indigo-200 rounded-lg px-4 py-2"
                  onPress={() => {}}
                >
                  <Text className="text-indigo-700 font-medium">
                    {wakeupTime}
                  </Text>
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center">
                <Clock size={24} color="#4338ca" />
                <Text className="text-lg font-medium ml-3">Sleep duration</Text>
                <View className="ml-auto bg-indigo-100 rounded-lg px-4 py-2">
                  <Text className="text-indigo-700 font-medium">8 hours</Text>
                </View>
              </View>
            </View>

            <View className="mb-8">
              <Text className="text-lg font-semibold mb-3">
                Your first goal:
              </Text>
              <View className="bg-green-50 border border-green-200 rounded-xl p-4">
                <Text className="text-base text-green-800">
                  Maintain your sleep schedule for 7 consecutive days to unlock
                  the Exercise habit.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleComplete}
              className="bg-blue-600 py-4 px-8 rounded-full items-center justify-center"
            >
              <Text className="text-white font-semibold text-lg">
                Start My Journey
              </Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-white">
      {step > 0 && (
        <View className="px-6 pt-12 pb-4 flex-row items-center">
          <TouchableOpacity onPress={() => setStep(step - 1)} className="p-2">
            <Text className="text-blue-600 font-medium">Back</Text>
          </TouchableOpacity>

          <View className="flex-row flex-1 justify-center">
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                className={`h-2 w-2 rounded-full mx-1 ${i <= step ? "bg-blue-600" : "bg-gray-300"}`}
              />
            ))}
          </View>

          <View style={{ width: 40 }} />
        </View>
      )}

      {renderStep()}
    </View>
  );
};

export default Onboarding;
