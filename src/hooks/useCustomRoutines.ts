/**
 * Custom Routines Management Hook
 * Phase 3: Customization & Personalization
 */

import { useState, useEffect, useCallback } from 'react'
import {
  CustomRoutine,
  RoutineSessionHistory,
  RoutineFilterOptions,
  RoutineStats,
  RoutineExercise,
} from '@/types/custom-routine'

const STORAGE_KEY = 'custom-routines'
const HISTORY_KEY = 'routine-session-history'
const MAX_HISTORY_ITEMS = 100

/**
 * Hook for managing custom exercise routines
 */
export function useCustomRoutines() {
  const [routines, setRoutines] = useState<CustomRoutine[]>([])
  const [sessionHistory, setSessionHistory] = useState<RoutineSessionHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load routines and history from localStorage on mount
  useEffect(() => {
    try {
      const storedRoutines = localStorage.getItem(STORAGE_KEY)
      const storedHistory = localStorage.getItem(HISTORY_KEY)

      if (storedRoutines) {
        const parsedRoutines = JSON.parse(storedRoutines)
        // Deduplicate routines by ID (keep first occurrence)
        const uniqueRoutines = parsedRoutines.filter((routine: CustomRoutine, index: number, self: CustomRoutine[]) =>
          index === self.findIndex((r) => r.id === routine.id)
        )
        setRoutines(uniqueRoutines)

        // If we removed duplicates, update localStorage
        if (uniqueRoutines.length !== parsedRoutines.length) {
          console.log(`Removed ${parsedRoutines.length - uniqueRoutines.length} duplicate routines`)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(uniqueRoutines))
        }
      }

      if (storedHistory) {
        setSessionHistory(JSON.parse(storedHistory))
      }
    } catch (error) {
      console.error('Error loading custom routines:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Save routines to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(routines))
      } catch (error) {
        console.error('Error saving custom routines:', error)
      }
    }
  }, [routines, isLoading])

  // Save history to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(sessionHistory))
      } catch (error) {
        console.error('Error saving routine history:', error)
      }
    }
  }, [sessionHistory, isLoading])

  /**
   * Create a new custom routine
   */
  const createRoutine = useCallback(
    (routine: Omit<CustomRoutine, 'id' | 'createdAt' | 'updatedAt' | 'completionCount' | 'isFavorite'>) => {
      // Generate a unique ID using timestamp + random string + counter for uniqueness
      const timestamp = Date.now()
      const random = Math.random().toString(36).substring(2, 15)
      const id = `routine-${timestamp}-${random}`

      const newRoutine: CustomRoutine = {
        ...routine,
        id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completionCount: 0,
        isFavorite: false,
      }

      setRoutines((prev) => {
        // Additional safety check: ensure we're not adding a duplicate ID
        const isDuplicate = prev.some(r => r.id === newRoutine.id)
        if (isDuplicate) {
          console.warn('Duplicate routine ID detected, generating new ID')
          newRoutine.id = `routine-${Date.now()}-${Math.random().toString(36).substring(2, 15)}-${Math.random().toString(36).substring(2, 9)}`
        }
        return [...prev, newRoutine]
      })
      return newRoutine
    },
    []
  )

  /**
   * Update an existing routine
   */
  const updateRoutine = useCallback((id: string, updates: Partial<CustomRoutine>) => {
    setRoutines((prev) =>
      prev.map((routine) =>
        routine.id === id
          ? {
              ...routine,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : routine
      )
    )
  }, [])

  /**
   * Delete a routine
   */
  const deleteRoutine = useCallback((id: string) => {
    setRoutines((prev) => prev.filter((routine) => routine.id !== id))
  }, [])

  /**
   * Toggle favorite status
   */
  const toggleFavorite = useCallback((id: string) => {
    setRoutines((prev) =>
      prev.map((routine) =>
        routine.id === id
          ? {
              ...routine,
              isFavorite: !routine.isFavorite,
              updatedAt: new Date().toISOString(),
            }
          : routine
      )
    )
  }, [])

  /**
   * Duplicate a routine
   */
  const duplicateRoutine = useCallback((id: string) => {
    const routine = routines.find((r) => r.id === id)
    if (!routine) return null

    const timestamp = Date.now()
    const random = Math.random().toString(36).substring(2, 15)

    const duplicated: CustomRoutine = {
      ...routine,
      id: `routine-${timestamp}-${random}`,
      name: `${routine.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completionCount: 0,
      isFavorite: false,
    }

    setRoutines((prev) => [...prev, duplicated])
    return duplicated
  }, [routines])

  /**
   * Get a routine by ID
   */
  const getRoutine = useCallback(
    (id: string) => {
      return routines.find((routine) => routine.id === id)
    },
    [routines]
  )

  /**
   * Filter routines based on criteria
   */
  const filterRoutines = useCallback(
    (filters: RoutineFilterOptions) => {
      return routines.filter((routine) => {
        // Search query
        if (filters.searchQuery) {
          const query = filters.searchQuery.toLowerCase()
          if (!routine.name.toLowerCase().includes(query)) {
            return false
          }
        }

        // Difficulty
        if (filters.difficulty && routine.difficulty !== filters.difficulty) {
          return false
        }

        // Duration range
        if (filters.durationMin && routine.estimatedDuration < filters.durationMin) {
          return false
        }
        if (filters.durationMax && routine.estimatedDuration > filters.durationMax) {
          return false
        }

        // Tags
        if (filters.tags && filters.tags.length > 0) {
          if (!routine.tags || !filters.tags.some((tag) => routine.tags?.includes(tag))) {
            return false
          }
        }

        // Favorites only
        if (filters.favoritesOnly && !routine.isFavorite) {
          return false
        }

        return true
      })
    },
    [routines]
  )

  /**
   * Record a routine session
   */
  const recordSession = useCallback(
    (session: Omit<RoutineSessionHistory, 'id'>) => {
      const newSession: RoutineSessionHistory = {
        ...session,
        id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      }

      setSessionHistory((prev) => {
        const updated = [newSession, ...prev]
        // Keep only last MAX_HISTORY_ITEMS
        return updated.slice(0, MAX_HISTORY_ITEMS)
      })

      // Update routine completion count and last performed
      setRoutines((prev) =>
        prev.map((routine) =>
          routine.id === session.routineId
            ? {
                ...routine,
                completionCount: routine.completionCount + 1,
                lastPerformed: session.endTime,
                updatedAt: new Date().toISOString(),
              }
            : routine
        )
      )

      return newSession
    },
    []
  )

  /**
   * Get session history for a specific routine
   */
  const getRoutineHistory = useCallback(
    (routineId: string, limit?: number) => {
      const history = sessionHistory.filter((session) => session.routineId === routineId)
      return limit ? history.slice(0, limit) : history
    },
    [sessionHistory]
  )

  /**
   * Get recent session history (all routines)
   */
  const getRecentSessions = useCallback(
    (limit: number = 10) => {
      return sessionHistory.slice(0, limit)
    },
    [sessionHistory]
  )

  /**
   * Calculate statistics for all routines
   */
  const getStats = useCallback((): RoutineStats => {
    // Total minutes
    const totalMinutes = sessionHistory.reduce((sum, session) => sum + session.duration, 0)

    // Most performed routine
    const routineCounts = sessionHistory.reduce((acc, session) => {
      acc[session.routineId] = (acc[session.routineId] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const mostPerformedId = Object.entries(routineCounts).sort(([, a], [, b]) => b - a)[0]?.[0]
    const mostPerformedRoutine = mostPerformedId
      ? {
          id: mostPerformedId,
          name: routines.find((r) => r.id === mostPerformedId)?.name || 'Unknown',
          count: routineCounts[mostPerformedId],
        }
      : undefined

    // Average completion rate
    const completionRates = sessionHistory.map((s) => s.completionPercentage)
    const averageCompletionRate =
      completionRates.length > 0
        ? completionRates.reduce((sum, rate) => sum + rate, 0) / completionRates.length
        : 0

    // Current streak (consecutive days with sessions)
    const currentStreak = calculateStreak(sessionHistory)

    return {
      totalRoutines: routines.length,
      totalSessions: sessionHistory.length,
      totalMinutes,
      mostPerformedRoutine,
      averageCompletionRate,
      currentStreak,
    }
  }, [routines, sessionHistory])

  /**
   * Get scheduled routines for a specific day
   */
  const getScheduledRoutines = useCallback(
    (dayOfWeek: string) => {
      return routines.filter((routine) => routine.schedule?.days.includes(dayOfWeek as any))
    },
    [routines]
  )

  /**
   * Calculate estimated duration for a routine
   */
  const calculateEstimatedDuration = useCallback((exercises: RoutineExercise[]): number => {
    return exercises.reduce((total, exercise) => {
      // Default to 10 minutes if no duration specified
      const exerciseDuration = exercise.duration || 10
      const sets = exercise.sets || 1
      const restTime = exercise.restBetweenSets ? (exercise.restBetweenSets * (sets - 1)) / 60 : 0

      return total + exerciseDuration + restTime
    }, 0)
  }, [])

  return {
    // State
    routines,
    sessionHistory,
    isLoading,

    // Routine operations
    createRoutine,
    updateRoutine,
    deleteRoutine,
    duplicateRoutine,
    getRoutine,
    filterRoutines,
    toggleFavorite,

    // Session operations
    recordSession,
    getRoutineHistory,
    getRecentSessions,

    // Statistics and scheduling
    getStats,
    getScheduledRoutines,
    calculateEstimatedDuration,
  }
}

/**
 * Calculate streak of consecutive days with sessions
 */
function calculateStreak(sessions: RoutineSessionHistory[]): number {
  if (sessions.length === 0) return 0

  const sortedDates = sessions
    .map((s) => new Date(s.endTime).toDateString())
    .filter((date, index, array) => array.indexOf(date) === index) // Unique dates
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  let streak = 0
  let currentDate = new Date()
  currentDate.setHours(0, 0, 0, 0)

  for (const dateString of sortedDates) {
    const sessionDate = new Date(dateString)
    sessionDate.setHours(0, 0, 0, 0)

    const diffDays = Math.floor((currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === streak || (streak === 0 && diffDays <= 1)) {
      streak++
      currentDate = sessionDate
    } else {
      break
    }
  }

  return streak
}
