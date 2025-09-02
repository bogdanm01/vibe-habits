# Level Up: Rut-Breaker App for Men

A gamified habit-building app that helps men escape life ruts through progressive habit formation, starting with sleep habits and gradually adding exercise, deep work, and reading as users build consistent streaks.

## Key Features

- **Progressive Habit System** - Users start with a single focus (sleep tracking) and unlock new habits only after maintaining streaks
- **Daily Tracking Interface** - Clean checklist design with habit-specific metrics (sleep hours, workout completion, etc.)
- **Gamified Motivation** - Level progression, streak counters, milestone badges, and weekly reflection prompts
- **Reset Mechanism** - Configurable regression when streaks break to maintain accountability
- **Simple Onboarding** - Quick motivation selection and introduction to the leveling concept

## User Flow

```mermaid
graph TD
    Start[User Opens App] --> FirstTime{First Time User?}
    FirstTime -->|Yes| Onboarding[Onboarding Process]
    FirstTime -->|No| Dashboard[Main Dashboard]
    
    Onboarding --> SetupSleep[Setup Sleep Tracking]
    SetupSleep --> Dashboard
    
    Dashboard --> ViewHabits[View Available Habits]
    Dashboard --> CheckStreak[Check Current Streaks]
    Dashboard --> ViewLevel[View Current Level]
    Dashboard --> ViewBadges[View Earned Badges]
    
    ViewHabits --> TrackSleep[Track Sleep Habit]
    
    TrackSleep --> EnterSleepData[Enter Sleep Hours]
    EnterSleepData --> UpdateStreak[Update Sleep Streak]
    UpdateStreak --> CheckMilestone{Reached Milestone?}
    
    CheckMilestone -->|Yes| UnlockNew{Unlock New Habit?}
    CheckMilestone -->|No| Dashboard
    
    UnlockNew -->|Yes| WhichHabit{Which Habit?}
    UnlockNew -->|No| EarnBadge[Earn Milestone Badge]
    EarnBadge --> Dashboard
    
    WhichHabit -->|Exercise| UnlockExercise[Unlock Exercise Tracking]
    WhichHabit -->|Deep Work| UnlockDeepWork[Unlock Deep Work Tracking]
    WhichHabit -->|Reading| UnlockReading[Unlock Reading Tracking]
    
    UnlockExercise --> UpdateLevel[Update User Level]
    UnlockDeepWork --> UpdateLevel
    UnlockReading --> UpdateLevel
    
    UpdateLevel --> Dashboard
    
    ViewHabits --> TrackExercise[Track Exercise Habit]
    ViewHabits --> TrackDeepWork[Track Deep Work Habit]
    ViewHabits --> TrackReading[Track Reading Habit]
    
    TrackExercise --> LogWorkout[Log Workout Details]
    LogWorkout --> UpdateExStreak[Update Exercise Streak]
    UpdateExStreak --> CheckMilestone
    
    TrackDeepWork --> LogFocusTime[Log Focus Time]
    LogFocusTime --> UpdateDWStreak[Update Deep Work Streak]
    UpdateDWStreak --> CheckMilestone
    
    TrackReading --> LogReadingTime[Log Reading Time]
    LogReadingTime --> UpdateReadStreak[Update Reading Streak]
    UpdateReadStreak --> CheckMilestone
    
    Dashboard --> BreakStreak{Streak Broken?}
    BreakStreak -->|Yes| ResetMechanism[Apply Reset Mechanism]
    BreakStreak -->|No| ContinueProgress[Continue Progress]
    
    ResetMechanism --> ConfigureReset[Configure Regression Level]
    ConfigureReset --> AdjustLevel[Adjust User Level]
    AdjustLevel --> Dashboard
    
    ContinueProgress --> WeeklyCheck{End of Week?}
    WeeklyCheck -->|Yes| WeeklyReflection[Prompt Weekly Reflection]
    WeeklyCheck -->|No| Dashboard
    
    WeeklyReflection --> SubmitReflection[Submit Reflection]
    SubmitReflection --> Dashboard
```
