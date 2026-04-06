/**
 * Achievement System Types
 * Gamification elements for physical activities
 */

export type AchievementCategory = 'streak' | 'sessions' | 'duration' | 'routine' | 'milestone'

export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'platinum'

export interface Achievement {
  id: string
  title: string
  description: string
  category: AchievementCategory
  tier: AchievementTier
  icon: string
  requirement: number
  unlockedAt?: string
  progress?: number
}

export interface AchievementDefinition {
  id: string
  title: string
  description: string
  category: AchievementCategory
  tier: AchievementTier
  icon: string
  requirement: number
  checkUnlock: (stats: any) => boolean
  getProgress: (stats: any) => number
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // Streak Achievements
  {
    id: 'streak-3',
    title: 'Getting Started',
    description: 'Complete exercises for 3 days in a row',
    category: 'streak',
    tier: 'bronze',
    icon: '🔥',
    requirement: 3,
    checkUnlock: (stats) => stats.currentStreak >= 3,
    getProgress: (stats) => Math.min(stats.currentStreak, 3),
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Complete exercises for 7 days in a row',
    category: 'streak',
    tier: 'silver',
    icon: '🔥',
    requirement: 7,
    checkUnlock: (stats) => stats.currentStreak >= 7,
    getProgress: (stats) => Math.min(stats.currentStreak, 7),
  },
  {
    id: 'streak-30',
    title: 'Monthly Master',
    description: 'Complete exercises for 30 days in a row',
    category: 'streak',
    tier: 'gold',
    icon: '🔥',
    requirement: 30,
    checkUnlock: (stats) => stats.currentStreak >= 30,
    getProgress: (stats) => Math.min(stats.currentStreak, 30),
  },
  {
    id: 'streak-100',
    title: 'Century of Health',
    description: 'Complete exercises for 100 days in a row',
    category: 'streak',
    tier: 'platinum',
    icon: '🔥',
    requirement: 100,
    checkUnlock: (stats) => stats.currentStreak >= 100,
    getProgress: (stats) => Math.min(stats.currentStreak, 100),
  },

  // Session Count Achievements
  {
    id: 'sessions-10',
    title: 'First Steps',
    description: 'Complete 10 exercise sessions',
    category: 'sessions',
    tier: 'bronze',
    icon: '💪',
    requirement: 10,
    checkUnlock: (stats) => stats.totalSessions >= 10,
    getProgress: (stats) => Math.min(stats.totalSessions, 10),
  },
  {
    id: 'sessions-50',
    title: 'Committed',
    description: 'Complete 50 exercise sessions',
    category: 'sessions',
    tier: 'silver',
    icon: '💪',
    requirement: 50,
    checkUnlock: (stats) => stats.totalSessions >= 50,
    getProgress: (stats) => Math.min(stats.totalSessions, 50),
  },
  {
    id: 'sessions-100',
    title: 'Dedicated',
    description: 'Complete 100 exercise sessions',
    category: 'sessions',
    tier: 'gold',
    icon: '💪',
    requirement: 100,
    checkUnlock: (stats) => stats.totalSessions >= 100,
    getProgress: (stats) => Math.min(stats.totalSessions, 100),
  },
  {
    id: 'sessions-500',
    title: 'Fitness Legend',
    description: 'Complete 500 exercise sessions',
    category: 'sessions',
    tier: 'platinum',
    icon: '💪',
    requirement: 500,
    checkUnlock: (stats) => stats.totalSessions >= 500,
    getProgress: (stats) => Math.min(stats.totalSessions, 500),
  },

  // Duration Achievements
  {
    id: 'duration-60',
    title: 'First Hour',
    description: 'Accumulate 60 minutes of exercise',
    category: 'duration',
    tier: 'bronze',
    icon: '⏱️',
    requirement: 60,
    checkUnlock: (stats) => stats.totalMinutes >= 60,
    getProgress: (stats) => Math.min(stats.totalMinutes, 60),
  },
  {
    id: 'duration-600',
    title: '10 Hours Strong',
    description: 'Accumulate 600 minutes (10 hours) of exercise',
    category: 'duration',
    tier: 'silver',
    icon: '⏱️',
    requirement: 600,
    checkUnlock: (stats) => stats.totalMinutes >= 600,
    getProgress: (stats) => Math.min(stats.totalMinutes, 600),
  },
  {
    id: 'duration-3000',
    title: 'Marathon Achiever',
    description: 'Accumulate 3000 minutes (50 hours) of exercise',
    category: 'duration',
    tier: 'gold',
    icon: '⏱️',
    requirement: 3000,
    checkUnlock: (stats) => stats.totalMinutes >= 3000,
    getProgress: (stats) => Math.min(stats.totalMinutes, 3000),
  },
  {
    id: 'duration-10000',
    title: 'Endurance Expert',
    description: 'Accumulate 10000 minutes (166+ hours) of exercise',
    category: 'duration',
    tier: 'platinum',
    icon: '⏱️',
    requirement: 10000,
    checkUnlock: (stats) => stats.totalMinutes >= 10000,
    getProgress: (stats) => Math.min(stats.totalMinutes, 10000),
  },

  // Routine Achievements
  {
    id: 'routine-first',
    title: 'Routine Creator',
    description: 'Create your first custom routine',
    category: 'routine',
    tier: 'bronze',
    icon: '📋',
    requirement: 1,
    checkUnlock: (stats) => stats.totalRoutines >= 1,
    getProgress: (stats) => Math.min(stats.totalRoutines, 1),
  },
  {
    id: 'routine-5',
    title: 'Routine Master',
    description: 'Create 5 custom routines',
    category: 'routine',
    tier: 'silver',
    icon: '📋',
    requirement: 5,
    checkUnlock: (stats) => stats.totalRoutines >= 5,
    getProgress: (stats) => Math.min(stats.totalRoutines, 5),
  },
  {
    id: 'routine-complete-10',
    title: 'Routine Enthusiast',
    description: 'Complete 10 custom routine sessions',
    category: 'routine',
    tier: 'gold',
    icon: '✅',
    requirement: 10,
    checkUnlock: (stats) => stats.totalRoutineSessions >= 10,
    getProgress: (stats) => Math.min(stats.totalRoutineSessions, 10),
  },

  // Milestone Achievements
  {
    id: 'first-session',
    title: 'Journey Begins',
    description: 'Complete your first exercise session',
    category: 'milestone',
    tier: 'bronze',
    icon: '🌟',
    requirement: 1,
    checkUnlock: (stats) => stats.totalSessions >= 1,
    getProgress: (stats) => Math.min(stats.totalSessions, 1),
  },
  {
    id: 'weekly-goal',
    title: 'Weekly Champion',
    description: 'Complete 5 sessions in a single week',
    category: 'milestone',
    tier: 'silver',
    icon: '🏆',
    requirement: 5,
    checkUnlock: (stats) => stats.maxWeeklySessions >= 5,
    getProgress: (stats) => Math.min(stats.maxWeeklySessions || 0, 5),
  },
  {
    id: 'perfect-week',
    title: 'Perfect Week',
    description: 'Exercise every day for a week',
    category: 'milestone',
    tier: 'gold',
    icon: '🎯',
    requirement: 7,
    checkUnlock: (stats) => stats.currentStreak >= 7,
    getProgress: (stats) => Math.min(stats.currentStreak, 7),
  },
]

export const TIER_COLORS = {
  bronze: 'bg-orange-100 text-orange-800 border-orange-300',
  silver: 'bg-slate-100 text-slate-800 border-slate-300',
  gold: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  platinum: 'bg-purple-100 text-purple-800 border-purple-300',
}

export const TIER_LABELS = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum',
}
