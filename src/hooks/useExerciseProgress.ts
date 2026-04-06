"use client"

import { useState, useEffect, useCallback } from 'react'
import { ExerciseSessionData, ExerciseProgress } from '@/types/exercise-session'

export function useExerciseProgress() {
  const [sessions, setSessions] = useState<ExerciseSessionData[]>([])
  const [progress, setProgress] = useState<Map<number, ExerciseProgress>>(new Map())

  // Load sessions from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return

    const history = JSON.parse(localStorage.getItem('exercise-session-history') || '[]')
    setSessions(history)

    // Calculate progress for each activity
    const progressMap = new Map<number, ExerciseProgress>()

    history.forEach((session: ExerciseSessionData) => {
      if (!session.completed) return

      const actId = session.activityId
      const existing = progressMap.get(actId)

      if (!existing) {
        progressMap.set(actId, {
          activityId: actId,
          totalSessions: 1,
          lastSessionDate: session.endTime || session.startTime,
          totalDuration: Math.floor(session.duration / 60),
          averageExertionLevel: session.exertionLevel || 0,
          streak: calculateStreak([session]),
          completionRate: 100,
          improvements: [],
          challenges: [],
        })
      } else {
        const activitySessions = history.filter(
          (s: ExerciseSessionData) => s.activityId === actId && s.completed
        )

        const totalExertion = activitySessions.reduce(
          (sum: number, s: ExerciseSessionData) => sum + (s.exertionLevel || 0),
          0
        )

        progressMap.set(actId, {
          ...existing,
          totalSessions: activitySessions.length,
          lastSessionDate: Math.max(
            ...activitySessions.map((s: ExerciseSessionData) => s.endTime || s.startTime)
          ),
          totalDuration: activitySessions.reduce(
            (sum: number, s: ExerciseSessionData) => sum + Math.floor(s.duration / 60),
            0
          ),
          averageExertionLevel:
            totalExertion / activitySessions.length || 0,
          streak: calculateStreak(activitySessions),
          completionRate: calculateCompletionRate(activitySessions),
        })
      }
    })

    setProgress(progressMap)
  }, [])

  // Get progress for specific activity
  const getActivityProgress = useCallback(
    (actId: number): ExerciseProgress | null => {
      return progress.get(actId) || null
    },
    [progress]
  )

  // Get sessions for specific activity
  const getActivitySessions = useCallback(
    (actId: number): ExerciseSessionData[] => {
      return sessions.filter((s) => s.activityId === actId)
    },
    [sessions]
  )

  // Get recent sessions (last N days)
  const getRecentSessions = useCallback(
    (days: number = 7): ExerciseSessionData[] => {
      const cutoff = Date.now() - days * 24 * 60 * 60 * 1000
      return sessions.filter((s) => (s.endTime || s.startTime) >= cutoff)
    },
    [sessions]
  )

  // Get total stats
  const getTotalStats = useCallback(() => {
    const completed = sessions.filter((s) => s.completed)

    return {
      totalSessions: completed.length,
      totalDuration: completed.reduce((sum, s) => sum + Math.floor(s.duration / 60), 0),
      averageExertionLevel:
        completed.reduce((sum, s) => sum + (s.exertionLevel || 0), 0) / completed.length || 0,
      uniqueActivities: new Set(completed.map((s) => s.activityId)).size,
      thisWeek: getRecentSessions(7).length,
      thisMonth: getRecentSessions(30).length,
    }
  }, [sessions, getRecentSessions])

  // Get streak info
  const getCurrentStreak = useCallback((): number => {
    if (sessions.length === 0) return 0

    const sorted = [...sessions]
      .filter((s) => s.completed)
      .sort((a, b) => (b.endTime || b.startTime) - (a.endTime || a.startTime))

    return calculateStreak(sorted)
  }, [sessions])

  // Get activity completion trends
  const getCompletionTrend = useCallback(
    (actId: number, days: number = 30): number[] => {
      const cutoff = Date.now() - days * 24 * 60 * 60 * 1000
      const activitySessions = sessions.filter(
        (s) => s.activityId === actId && (s.endTime || s.startTime) >= cutoff
      )

      const dailyCompletions: number[] = []
      for (let i = 0; i < days; i++) {
        const dayStart = Date.now() - (days - i) * 24 * 60 * 60 * 1000
        const dayEnd = dayStart + 24 * 60 * 60 * 1000

        const count = activitySessions.filter((s) => {
          const time = s.endTime || s.startTime
          return time >= dayStart && time < dayEnd
        }).length

        dailyCompletions.push(count)
      }

      return dailyCompletions
    },
    [sessions]
  )

  return {
    sessions,
    progress,
    getActivityProgress,
    getActivitySessions,
    getRecentSessions,
    getTotalStats,
    getCurrentStreak,
    getCompletionTrend,
  }
}

// Helper functions
function calculateStreak(sessions: ExerciseSessionData[]): number {
  if (sessions.length === 0) return 0

  const sorted = [...sessions]
    .filter((s) => s.completed)
    .sort((a, b) => (b.endTime || b.startTime) - (a.endTime || a.startTime))

  if (sorted.length === 0) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const lastSessionDate = new Date(sorted[0].endTime || sorted[0].startTime)
  lastSessionDate.setHours(0, 0, 0, 0)

  const daysDiff = Math.floor((today.getTime() - lastSessionDate.getTime()) / (1000 * 60 * 60 * 24))

  // If last session was more than 1 day ago, streak is broken
  if (daysDiff > 1) return 0

  let streak = 0
  let currentDate = new Date(today)

  for (let i = 0; i < sorted.length; i++) {
    const sessionDate = new Date(sorted[i].endTime || sorted[i].startTime)
    sessionDate.setHours(0, 0, 0, 0)

    const diff = Math.floor(
      (currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (diff === 0 || diff === 1) {
      streak++
      currentDate = sessionDate
    } else {
      break
    }
  }

  return streak
}

function calculateCompletionRate(sessions: ExerciseSessionData[]): number {
  if (sessions.length === 0) return 0

  const completed = sessions.filter((s) => s.completed && s.completionPercentage === 100)
  return Math.round((completed.length / sessions.length) * 100)
}
