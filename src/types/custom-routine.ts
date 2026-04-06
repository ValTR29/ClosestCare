/**
 * Custom Exercise Routine Types
 * Phase 3: Customization & Personalization
 */

import type { PhysicalActivity } from '@/types/physical-activity'

/**
 * A single exercise within a routine with custom configuration
 */
export interface RoutineExercise {
  /** Reference to the physical activity */
  activityId: number
  /** Custom duration in minutes (overrides default) */
  duration?: number
  /** Custom number of sets */
  sets?: number
  /** Custom number of repetitions per set */
  repetitions?: number
  /** Rest time between sets in seconds */
  restBetweenSets?: number
  /** Custom notes or instructions for this exercise */
  notes?: string
  /** Order in the routine */
  order: number
}

/**
 * Days of the week for routine scheduling
 */
export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

/**
 * Schedule configuration for a routine
 */
export interface RoutineSchedule {
  /** Days when this routine should be performed */
  days: DayOfWeek[]
  /** Preferred time of day (24-hour format, e.g., "09:00") */
  preferredTime?: string
  /** Enable notifications/reminders */
  enableReminders: boolean
  /** Minutes before scheduled time to send reminder */
  reminderMinutes?: number
}

/**
 * Difficulty level for custom routines
 */
export type RoutineDifficulty = 'beginner' | 'intermediate' | 'advanced'

/**
 * Custom exercise routine
 */
export interface CustomRoutine {
  /** Unique identifier */
  id: string
  /** Routine name */
  name: string
  /** Optional description */
  description?: string
  /** List of exercises in the routine */
  exercises: RoutineExercise[]
  /** Estimated total duration in minutes */
  estimatedDuration: number
  /** Difficulty level */
  difficulty: RoutineDifficulty
  /** Schedule configuration */
  schedule?: RoutineSchedule
  /** When this routine was created */
  createdAt: string
  /** Last modified timestamp */
  updatedAt: string
  /** Whether this is a favorite routine */
  isFavorite: boolean
  /** Tags for categorization */
  tags?: string[]
  /** Number of times this routine has been completed */
  completionCount: number
  /** Last time this routine was performed */
  lastPerformed?: string
}

/**
 * Routine session history entry
 */
export interface RoutineSessionHistory {
  /** Session ID */
  id: string
  /** Routine ID */
  routineId: string
  /** Routine name (snapshot at time of session) */
  routineName: string
  /** Session start time */
  startTime: string
  /** Session end time */
  endTime: string
  /** Actual duration in minutes */
  duration: number
  /** Exercises completed */
  exercisesCompleted: number
  /** Total exercises in routine */
  totalExercises: number
  /** Completion percentage */
  completionPercentage: number
  /** Average effort level */
  averageEffort?: number
  /** Session notes */
  notes?: string
}

/**
 * Routine builder state
 */
export interface RoutineBuilderState {
  /** Current routine being built */
  routine: Partial<CustomRoutine>
  /** Available exercises to add */
  availableExercises: PhysicalActivity[]
  /** Selected exercises */
  selectedExercises: RoutineExercise[]
  /** Whether the builder is in edit mode */
  isEditing: boolean
  /** Validation errors */
  errors: Record<string, string>
}

/**
 * Routine filter options
 */
export interface RoutineFilterOptions {
  /** Filter by difficulty */
  difficulty?: RoutineDifficulty
  /** Filter by duration range (in minutes) */
  durationMin?: number
  durationMax?: number
  /** Filter by tags */
  tags?: string[]
  /** Show only favorites */
  favoritesOnly?: boolean
  /** Search by name */
  searchQuery?: string
}

/**
 * Routine statistics
 */
export interface RoutineStats {
  /** Total custom routines created */
  totalRoutines: number
  /** Total routine sessions completed */
  totalSessions: number
  /** Total minutes spent on routines */
  totalMinutes: number
  /** Most frequently performed routine */
  mostPerformedRoutine?: {
    id: string
    name: string
    count: number
  }
  /** Average completion rate */
  averageCompletionRate: number
  /** Current streak (consecutive days) */
  currentStreak: number
}

/**
 * Default routine configuration
 */
export const DEFAULT_ROUTINE_CONFIG = {
  sets: 3,
  repetitions: 10,
  restBetweenSets: 60, // seconds
  reminderMinutes: 30,
}

/**
 * Maximum limits for routines
 */
export const ROUTINE_LIMITS = {
  maxExercises: 10,
  maxNameLength: 50,
  maxDescriptionLength: 200,
  maxNotesLength: 500,
  minDuration: 5,
  maxDuration: 120,
}
