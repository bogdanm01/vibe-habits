import React from "react";
import { View, Text } from "react-native";
import { Flame } from "lucide-react-native";

interface StreakIndicatorProps {
  streak?: number;
  size?: "small" | "medium" | "large";
  showIcon?: boolean;
  color?: string;
}

/**
 * Visual indicator showing the current streak for a habit.
 * Displays the number of consecutive days completed and a visual element (fire emoji or flame icon)
 * that grows with the streak length.
 */
const StreakIndicator = ({
  streak = 0,
  size = "medium",
  showIcon = true,
  color = "#FF6B00",
}: StreakIndicatorProps) => {
  // Determine size classes based on the size prop
  const containerClasses = {
    small: "h-8 px-2",
    medium: "h-10 px-3",
    large: "h-12 px-4",
  }[size];

  const textClasses = {
    small: "text-xs",
    medium: "text-sm",
    large: "text-base font-bold",
  }[size];

  const iconSize = {
    small: 14,
    medium: 18,
    large: 24,
  }[size];

  // Determine flame color intensity based on streak length
  const getFlameOpacity = () => {
    if (streak <= 0) return 0.3;
    if (streak < 3) return 0.5;
    if (streak < 7) return 0.8;
    return 1;
  };

  return (
    <View
      className={`bg-white flex-row items-center rounded-full ${containerClasses}`}
    >
      {showIcon && (
        <View className="mr-1.5">
          <Flame size={iconSize} color={color} opacity={getFlameOpacity()} />
        </View>
      )}
      <Text className={`${textClasses} text-gray-800`}>
        {streak} {streak === 1 ? "day" : "days"}
      </Text>
    </View>
  );
};

export default StreakIndicator;
