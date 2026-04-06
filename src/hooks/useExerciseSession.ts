"use client"

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  ExerciseSessionData,
  SessionStatus,
  SafetyAlert,
  ExerciseSessionConfig,
  DEFAULT_SESSION_CONFIG,
  ExertionLevel,
  FormCheckResponse,
} from '@/types/exercise-session'
import { PhysicalActivity } from '@/types/physical-activity'

export function useExerciseSession(activity: PhysicalActivity, config: ExerciseSessionConfig = DEFAULT_SESSION_CONFIG) {
  const [session, setSession] = useState<ExerciseSessionData | null>(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)
  const pauseTimeRef = useRef<number>(0)
  const lastRestReminderRef = useRef<number>(0)
  const lastHydrationReminderRef = useRef<number>(0)
  const lastFormCheckRef = useRef<number>(0)

  // Initialize session
  const startSession = useCallback(() => {
    const now = Date.now()
    const newSession: ExerciseSessionData = {
      id: `session-${now}`,
      activityId: activity.id,
      activity,
      startTime: now,
      duration: 0,
      status: config.requireWarmup ? 'warming-up' : 'in-progress',
      completionPercentage: 0,
      segments: [],
      formChecks: [],
      safetyAlerts: [],
      pausedDuration: 0,
      completed: false,
    }

    setSession(newSession)
    startTimeRef.current = now
    lastRestReminderRef.current = now
    lastHydrationReminderRef.current = now
    lastFormCheckRef.current = now
    setElapsedTime(0)
    setIsPaused(false)

    // Start timer
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)

    // Save to localStorage
    saveSession(newSession)
  }, [activity, config.requireWarmup])

  // Pause session
  const pauseSession = useCallback(() => {
    if (!session || isPaused) return

    setIsPaused(true)
    pauseTimeRef.current = Date.now()

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    setSession((prev) => {
      if (!prev) return null
      const updated = { ...prev, status: 'paused' as SessionStatus }
      saveSession(updated)
      return updated
    })
  }, [session, isPaused])

  // Resume session
  const resumeSession = useCallback(() => {
    if (!session || !isPaused) return

    const pauseDuration = Math.floor((Date.now() - pauseTimeRef.current) / 1000)

    setSession((prev) => {
      if (!prev) return null
      const updated = {
        ...prev,
        status: 'in-progress' as SessionStatus,
        pausedDuration: prev.pausedDuration + pauseDuration,
      }
      saveSession(updated)
      return updated
    })

    setIsPaused(false)

    // Restart timer
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1)
    }, 1000)
  }, [session, isPaused])

  // Complete session
  const completeSession = useCallback((exertionLevel?: ExertionLevel, notes?: string) => {
    if (!session) return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const now = Date.now()
    const completedSession: ExerciseSessionData = {
      ...session,
      endTime: now,
      duration: elapsedTime,
      status: 'completed',
      completionPercentage: 100,
      exertionLevel,
      notes,
      completed: true,
    }

    setSession(completedSession)
    saveSession(completedSession)
    saveToHistory(completedSession)

    return completedSession
  }, [session, elapsedTime])

  // Emergency stop
  const emergencyStop = useCallback(() => {
    if (!session) return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const alert: SafetyAlert = {
      id: `alert-${Date.now()}`,
      timestamp: Date.now(),
      type: 'emergency',
      severity: 'critical',
      message: 'Emergency stop activated. Please rest and seek assistance if needed.',
      dismissed: false,
    }

    const stoppedSession: ExerciseSessionData = {
      ...session,
      endTime: Date.now(),
      duration: elapsedTime,
      status: 'stopped',
      safetyAlerts: [...session.safetyAlerts, alert],
      completed: false,
    }

    setSession(stoppedSession)
    saveSession(stoppedSession)
    saveToHistory(stoppedSession)

    return stoppedSession
  }, [session, elapsedTime])

  // Add safety alert
  const addSafetyAlert = useCallback((alert: Omit<SafetyAlert, 'id' | 'timestamp' | 'dismissed'>) => {
    const newAlert: SafetyAlert = {
      ...alert,
      id: `alert-${Date.now()}`,
      timestamp: Date.now(),
      dismissed: false,
    }

    setSession((prev) => {
      if (!prev) return null
      const updated = {
        ...prev,
        safetyAlerts: [...prev.safetyAlerts, newAlert],
      }
      saveSession(updated)
      return updated
    })

    return newAlert
  }, [])

  // Dismiss alert
  const dismissAlert = useCallback((alertId: string) => {
    setSession((prev) => {
      if (!prev) return null
      const updated = {
        ...prev,
        safetyAlerts: prev.safetyAlerts.map((alert) =>
          alert.id === alertId
            ? { ...alert, dismissed: true, dismissedAt: Date.now() }
            : alert
        ),
      }
      saveSession(updated)
      return updated
    })
  }, [])

  // Add form check
  const addFormCheck = useCallback((formCheck: Omit<FormCheckResponse, 'timestamp'>) => {
    const newFormCheck: FormCheckResponse = {
      ...formCheck,
      timestamp: Date.now(),
    }

    setSession((prev) => {
      if (!prev) return null
      const updated = {
        ...prev,
        formChecks: [...prev.formChecks, newFormCheck],
      }
      saveSession(updated)
      return updated
    })

    lastFormCheckRef.current = Date.now()
  }, [])

  // Update session status
  const updateStatus = useCallback((status: SessionStatus) => {
    setSession((prev) => {
      if (!prev) return null
      const updated = { ...prev, status }
      saveSession(updated)
      return updated
    })
  }, [])

  // Check for safety reminders
  useEffect(() => {
    if (!session || isPaused || session.status !== 'in-progress') return

    const now = Date.now()
    const elapsedMinutes = elapsedTime / 60

    // Rest reminder
    if (
      config.showRestReminders &&
      now - lastRestReminderRef.current >= config.restReminderInterval * 60 * 1000
    ) {
      addSafetyAlert({
        type: 'rest-reminder',
        severity: 'info',
        message: `Take a moment to rest. You've been exercising for ${Math.floor(elapsedMinutes)} minutes.`,
      })
      lastRestReminderRef.current = now
    }

    // Hydration reminder
    if (
      config.showHydrationReminders &&
      now - lastHydrationReminderRef.current >= config.hydrationReminderInterval * 60 * 1000
    ) {
      addSafetyAlert({
        type: 'hydration',
        severity: 'info',
        message: 'Remember to drink water to stay hydrated.',
      })
      lastHydrationReminderRef.current = now
    }

    // Form check reminder
    if (
      config.showFormChecks &&
      now - lastFormCheckRef.current >= config.formCheckInterval * 60 * 1000
    ) {
      addSafetyAlert({
        type: 'form-check',
        severity: 'info',
        message: 'Pause and check your form. Are you maintaining proper posture?',
      })
      lastFormCheckRef.current = now
    }

    // Max duration warning
    if (
      config.maxSessionDuration &&
      elapsedMinutes >= config.maxSessionDuration
    ) {
      addSafetyAlert({
        type: 'time-limit',
        severity: 'warning',
        message: `You've reached the recommended session duration of ${config.maxSessionDuration} minutes. Consider finishing soon.`,
      })
    }
  }, [session, isPaused, elapsedTime, config, addSafetyAlert])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  // Get active (non-dismissed) alerts
  const activeAlerts = session?.safetyAlerts.filter((alert) => !alert.dismissed) || []

  return {
    session,
    elapsedTime,
    isPaused,
    activeAlerts,
    startSession,
    pauseSession,
    resumeSession,
    completeSession,
    emergencyStop,
    addSafetyAlert,
    dismissAlert,
    addFormCheck,
    updateStatus,
    formattedTime: formatTime(elapsedTime),
  }
}

// Helper functions
function formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function saveSession(session: ExerciseSessionData) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('current-exercise-session', JSON.stringify(session))
  }
}

function saveToHistory(session: ExerciseSessionData) {
  if (typeof window !== 'undefined') {
    const history = JSON.parse(localStorage.getItem('exercise-session-history') || '[]')
    history.unshift(session)
    // Keep last 100 sessions
    const trimmedHistory = history.slice(0, 100)
    localStorage.setItem('exercise-session-history', JSON.stringify(trimmedHistory))
  }
}
