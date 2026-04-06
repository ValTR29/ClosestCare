/**
 * Achievement System Hook
 * Track and unlock achievements based on user activity
 */

'use client'

import {useState, useEffect, useCallback} from 'react'
import {getISOWeek, getISOWeekYear} from 'date-fns'
import {Achievement, ACHIEVEMENT_DEFINITIONS} from '@/types/achievements'
import {useExerciseProgress} from './useExerciseProgress'
import {useCustomRoutines} from './useCustomRoutines'

const STORAGE_KEY = 'achievements'

export function useAchievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [newlyUnlocked, setNewlyUnlocked] = useState<Achievement[]>([])

  const { sessions, getTotalStats, getCurrentStreak } = useExerciseProgress()
  const { getStats: getRoutineStats } = useCustomRoutines()

  // Load achievements from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setAchievements(JSON.parse(stored))
      } catch (error) {
        console.error('Failed to parse achievements:', error)
      }
    }
  }, [])

  // Save achievements to localStorage
  useEffect(() => {
    if (achievements.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(achievements))
    }
  }, [achievements])

  /**
   * Get combined stats for achievement checking
   */
  const getCombinedStats = useCallback(() => {
    const exerciseStats = getTotalStats()
    const routineStats = getRoutineStats()

    const completedSessions = sessions.filter((session) => session.completed)
    const weeklyCounts = completedSessions.reduce<Map<string, number>>((acc, session) => {
      const timestamp = session.endTime ?? session.startTime
      const date = new Date(timestamp)
      const key = `${getISOWeekYear(date)}-${getISOWeek(date)}`
      acc.set(key, (acc.get(key) || 0) + 1)
      return acc
    }, new Map())

    const maxWeeklySessions = weeklyCounts.size > 0 ? Math.max(...weeklyCounts.values()) : 0

    return {
      totalSessions: exerciseStats.totalSessions,
      totalMinutes: exerciseStats.totalDuration,
      currentStreak: getCurrentStreak(),
      totalRoutines: routineStats.totalRoutines,
      totalRoutineSessions: routineStats.totalSessions,
      maxWeeklySessions,
    }
  }, [getTotalStats, getRoutineStats, sessions, getCurrentStreak])

  /**
   * Check and unlock achievements
   */
  const checkAchievements = useCallback(() => {
    const stats = getCombinedStats()
    const newUnlocked: Achievement[] = []

    ACHIEVEMENT_DEFINITIONS.forEach((definition) => {
      // Check if already unlocked
      const existing = achievements.find((a) => a.id === definition.id)

      if (!existing && definition.checkUnlock(stats)) {
        // Achievement unlocked!
        const newAchievement: Achievement = {
          id: definition.id,
          title: definition.title,
          description: definition.description,
          category: definition.category,
          tier: definition.tier,
          icon: definition.icon,
          requirement: definition.requirement,
          unlockedAt: new Date().toISOString(),
          progress: definition.requirement,
        }
        newUnlocked.push(newAchievement)
      }
    })

    if (newUnlocked.length > 0) {
      setAchievements((prev) => [...prev, ...newUnlocked])
      setNewlyUnlocked(newUnlocked)

      // Clear newly unlocked after 5 seconds
      setTimeout(() => setNewlyUnlocked([]), 5000)
    }
  }, [achievements, getCombinedStats])

  /**
   * Get all achievements with progress
   */
  const getAllAchievements = useCallback(() => {
    const stats = getCombinedStats()

    return ACHIEVEMENT_DEFINITIONS.map((definition) => {
      const unlocked = achievements.find((a) => a.id === definition.id)

      if (unlocked) {
        return unlocked
      }

      // Not unlocked yet, show progress
      return {
        id: definition.id,
        title: definition.title,
        description: definition.description,
        category: definition.category,
        tier: definition.tier,
        icon: definition.icon,
        requirement: definition.requirement,
        progress: definition.getProgress(stats),
      }
    })
  }, [achievements, getCombinedStats])

  /**
   * Get unlocked achievements only
   */
  const getUnlockedAchievements = useCallback(() => {
    return achievements
  }, [achievements])

  /**
   * Get achievements by category
   */
  const getAchievementsByCategory = useCallback((category: string) => {
    return getAllAchievements().filter((a) => a.category === category)
  }, [getAllAchievements])

  /**
   * Get achievement progress percentage
   */
  const getProgressPercentage = useCallback((achievement: Achievement) => {
    if (achievement.unlockedAt) return 100
    return Math.round((achievement.progress || 0) / achievement.requirement * 100)
  }, [])

  /**
   * Get stats summary
   */
  const getAchievementStats = useCallback(() => {
    const all = getAllAchievements()
    const unlocked = achievements.length
    const total = all.length

    const byTier = {
      bronze: achievements.filter((a) => a.tier === 'bronze').length,
      silver: achievements.filter((a) => a.tier === 'silver').length,
      gold: achievements.filter((a) => a.tier === 'gold').length,
      platinum: achievements.filter((a) => a.tier === 'platinum').length,
    }

    return {
      unlocked,
      total,
      percentage: Math.round((unlocked / total) * 100),
      byTier,
    }
  }, [achievements, getAllAchievements])

  /**
   * Clear newly unlocked notifications
   */
  const clearNewlyUnlocked = useCallback(() => {
    setNewlyUnlocked([])
  }, [])

  return {
    achievements,
    newlyUnlocked,
    checkAchievements,
    getAllAchievements,
    getUnlockedAchievements,
    getAchievementsByCategory,
    getProgressPercentage,
    getAchievementStats,
    clearNewlyUnlocked,
  }
}
