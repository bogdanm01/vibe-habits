# Level Up: Rut-Breaker App

A gamified habit-building app that helps men escape life ruts through progressive habit formation, starting with sleep habits and gradually adding exercise, deep work, and reading as users build consistent streaks.

## 🚀 Features

- **Progressive Habit System** - Start with sleep tracking and unlock new habits through consistent streaks
- **Gamified Motivation** - Level progression, XP system, streak counters, and milestone badges
- **Smart Habit Unlocking** - New habits unlock automatically when you maintain streaks
- **Weekly Reflections** - Earn bonus XP by reflecting on your week
- **Flexible Reset System** - Choose how to reset when streaks break
- **Beautiful Dark UI** - Modern, clean interface designed for focus

## 🎯 How It Works

### Habit Progression
1. **Level 1**: Sleep tracking (unlocked immediately)
2. **Level 2**: Exercise habit (unlocks after 7-day sleep streak)
3. **Level 3**: Deep work habit (unlocks after 14-day exercise streak)
4. **Level 4**: Reading habit (unlocks after 21-day deep work streak)
5. **Level 5**: Master status (unlocks after 30-day reading streak)

### XP System
- **Daily Habit Completion**: 10 XP per habit
- **Streak Bonus**: +5 XP per consecutive day (max +50 XP)
- **Weekly Reflection**: +25 XP
- **Milestone Achievement**: +100 XP

### Streak Management
- **Grace Period**: 1 missed day = warning, 2+ missed days = streak break
- **Reset Options**: 
  - Reset to previous level
  - Full reset to level 1
  - Keep level, reset streaks only

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web
npm run web
```

### Project Structure
```
app/
├── components/          # React components
│   ├── HabitTracker.tsx    # Main habit tracking interface
│   ├── LevelProgress.tsx   # Level and XP display
│   ├── Onboarding.tsx      # First-time user setup
│   ├── StreakIndicator.tsx # Streak visualization
│   └── WeeklyReflection.tsx # Weekly reflection modal
├── context/            # React context for state management
│   └── AppContext.tsx      # Global app state
├── lib/                # Utility functions and data
│   ├── types.ts            # TypeScript type definitions
│   └── dataService.ts      # Business logic and data management
├── _layout.tsx         # App layout and navigation
└── index.tsx           # Main dashboard screen
```

### Key Technologies
- **React Native** with Expo
- **TypeScript** for type safety
- **NativeWind** (Tailwind CSS) for styling
- **AsyncStorage** for local data persistence
- **React Context** for state management

## 📱 Usage

### Getting Started
1. Open the app for the first time
2. Choose your motivation for building habits
3. Set up your sleep schedule
4. Start tracking your sleep habit

### Daily Routine
1. **Complete Habits**: Tap on unlocked habits to log your progress
2. **Track Streaks**: Watch your streaks grow with consistent completion
3. **Earn XP**: Gain experience points for completing habits and maintaining streaks
4. **Level Up**: Unlock new habits as you progress through levels

### Weekly Reflection
- Every Saturday, you'll be prompted to reflect on your week
- Rate your mood, energy, and productivity
- Write notes about your achievements and challenges
- Earn 25 bonus XP for completing reflections

### Managing Setbacks
- If you miss a day, you'll get a warning
- After missing multiple days, you can choose how to reset
- Options include resetting to previous level, full reset, or just resetting streaks

## 🎨 Customization

### Adding New Habits
To add new habits, modify the `DEFAULT_HABITS` array in `app/lib/dataService.ts`:

```typescript
{
  id: "meditation",
  type: "meditation",
  name: "Daily Meditation",
  description: "Practice mindfulness and meditation",
  goal: "10+ minutes of meditation",
  unlockCondition: 28, // Unlocks after 28-day reading streak
  isUnlocked: false,
  isCompleted: false,
  streak: 0,
  maxStreak: 0,
  totalCompletions: 0,
}
```

### Modifying XP Requirements
Adjust level progression by modifying the `LEVELS` array in `app/lib/dataService.ts`.

### Changing Streak Requirements
Update the `unlockCondition` values in habits to change when new habits unlock.

## 🚀 Future Enhancements

- **Social Features**: Share progress with friends, join challenges
- **Advanced Analytics**: Detailed progress charts and insights
- **Custom Habits**: Allow users to create their own habits
- **Notifications**: Smart reminders and motivation messages
- **Data Export**: Backup and export habit data
- **Web Dashboard**: Comprehensive web interface for detailed tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by the concept of progressive habit formation
- Built with modern React Native and TypeScript best practices
- UI design focused on reducing cognitive load and increasing motivation
