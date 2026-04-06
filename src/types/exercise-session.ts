import { PhysicalActivity } from './physical-activity'

export type SessionStatus = 'not-started' | 'warming-up' | 'in-progress' | 'resting' | 'paused' | 'completed' | 'stopped'

export type ExertionLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10

export interface ExerciseSessionConfig {
  showRestReminders: boolean
  restReminderInterval: number // minutes
  showHydrationReminders: boolean
  hydrationReminderInterval: number // minutes
  showFormChecks: boolean
  formCheckInterval: number // minutes
  enableEmergencyStop: boolean
  maxSessionDuration: number // minutes
  requireWarmup: boolean
  requireCooldown: boolean
}

export interface SessionSegment {
  id: string
  type: 'warmup' | 'exercise' | 'rest' | 'cooldown'
  startTime: number
  endTime?: number
  duration: number // seconds
  notes?: string
}

export interface FormCheckResponse {
  timestamp: number
  passed: boolean
  issues?: string[]
  notes?: string
}

export interface SafetyAlert {
  id: string
  timestamp: number
  type: 'rest-reminder' | 'hydration' | 'form-check' | 'time-limit' | 'emergency' | 'posture-check'
  severity: 'info' | 'warning' | 'critical'
  message: string
  dismissed: boolean
  dismissedAt?: number
}

export interface ExerciseSessionData {
  id: string
  activityId: number
  activity: PhysicalActivity
  userId?: string
  startTime: number
  endTime?: number
  duration: number // seconds
  status: SessionStatus
  completionPercentage: number
  segments: SessionSegment[]
  exertionLevel?: ExertionLevel
  heartRateData?: number[] // if connected to wearable
  formChecks: FormCheckResponse[]
  safetyAlerts: SafetyAlert[]
  pausedDuration: number // seconds
  caloriesBurned?: number
  notes?: string
  modificationsMade?: string[]
  completed: boolean
}

export interface ExerciseProgress {
  activityId: number
  totalSessions: number
  lastSessionDate: number
  totalDuration: number // minutes
  averageExertionLevel: number
  streak: number // consecutive days
  completionRate: number // percentage
  improvements: string[]
  challenges: string[]
}

export interface SessionSummary {
  session: ExerciseSessionData
  achievements: string[]
  recommendations: string[]
  nextSteps: string[]
}

export const DEFAULT_SESSION_CONFIG: ExerciseSessionConfig = {
  showRestReminders: true,
  restReminderInterval: 5,
  showHydrationReminders: true,
  hydrationReminderInterval: 10,
  showFormChecks: true,
  formCheckInterval: 3,
  enableEmergencyStop: true,
  maxSessionDuration: 60,
  requireWarmup: true,
  requireCooldown: true,
}
