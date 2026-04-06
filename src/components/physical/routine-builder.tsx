/**
 * Custom Routine Builder Component
 * Phase 3: Customization & Personalization
 */

'use client'

import React, {useEffect, useState} from 'react'
import {useCustomRoutines} from '@/hooks/useCustomRoutines'
import {useTranslatedActivities} from '@/lib/get-translated-activities'
import {
  DayOfWeek,
  DEFAULT_ROUTINE_CONFIG,
  ROUTINE_LIMITS,
  RoutineDifficulty,
  RoutineExercise,
  RoutineSchedule,
} from '@/types/custom-routine'
import {Button} from '@/components/ui/button'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from '@/components/ui/select'
import {Badge} from '@/components/ui/badge'
import {Checkbox} from '@/components/ui/checkbox'
import {Calendar, ChevronDown, ChevronUp, Clock, GripVertical, Plus, Save, Trash2, X,} from 'lucide-react'
import {useRouter} from 'next/navigation'

interface RoutineBuilderProps {
  /** Existing routine ID if editing */
  routineId?: string
  /** Callback when routine is saved */
  onSave?: (routineId: string) => void
  /** Callback when builder is cancelled */
  onCancel?: () => void
}

export function RoutineBuilder({ routineId, onSave, onCancel }: RoutineBuilderProps) {
  const router = useRouter()
  const { createRoutine, updateRoutine, getRoutine, calculateEstimatedDuration } = useCustomRoutines()

  // Get translated activities
  const translatedActivities = useTranslatedActivities()

  // Form state
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [difficulty, setDifficulty] = useState<RoutineDifficulty>('beginner')
  const [exercises, setExercises] = useState<RoutineExercise[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [schedule, setSchedule] = useState<RoutineSchedule | undefined>()
  const [errors, setErrors] = useState<Record<string, string>>({})

  // UI state
  const [showExerciseSelector, setShowExerciseSelector] = useState(false)
  const [showScheduleConfig, setShowScheduleConfig] = useState(false)

  // Load existing routine if editing
  useEffect(() => {
    if (routineId) {
      const routine = getRoutine(routineId)
      if (routine) {
        setName(routine.name)
        setDescription(routine.description || '')
        setDifficulty(routine.difficulty)
        setExercises(routine.exercises)
        setTags(routine.tags || [])
        setSchedule(routine.schedule)
      }
    }
  }, [routineId, getRoutine])

  /**
   * Validate form
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!name.trim()) {
      newErrors.name = 'Routine name is required'
    } else if (name.length > ROUTINE_LIMITS.maxNameLength) {
      newErrors.name = `Name must be ${ROUTINE_LIMITS.maxNameLength} characters or less`
    }

    if (description && description.length > ROUTINE_LIMITS.maxDescriptionLength) {
      newErrors.description = `Description must be ${ROUTINE_LIMITS.maxDescriptionLength} characters or less`
    }

    if (exercises.length === 0) {
      newErrors.exercises = 'Add at least one exercise to the routine'
    } else if (exercises.length > ROUTINE_LIMITS.maxExercises) {
      newErrors.exercises = `Maximum ${ROUTINE_LIMITS.maxExercises} exercises allowed`
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Add an exercise to the routine
   */
  const addExercise = (activityId: number) => {
    if (exercises.length >= ROUTINE_LIMITS.maxExercises) {
      setErrors({ exercises: `Maximum ${ROUTINE_LIMITS.maxExercises} exercises allowed` })
      return
    }

    const newExercise: RoutineExercise = {
      activityId,
      order: exercises.length,
      sets: DEFAULT_ROUTINE_CONFIG.sets,
      repetitions: DEFAULT_ROUTINE_CONFIG.repetitions,
      restBetweenSets: DEFAULT_ROUTINE_CONFIG.restBetweenSets,
    }

    setExercises([...exercises, newExercise])
    setShowExerciseSelector(false)
    setErrors({ ...errors, exercises: '' })
  }

  /**
   * Remove an exercise from the routine
   */
  const removeExercise = (index: number) => {
    const updated = exercises.filter((_, i) => i !== index)
    // Re-order remaining exercises
    setExercises(updated.map((ex, i) => ({ ...ex, order: i })))
  }

  /**
   * Move exercise up in order
   */
  const moveExerciseUp = (index: number) => {
    if (index === 0) return
    const updated = [...exercises]
    ;[updated[index - 1], updated[index]] = [updated[index], updated[index - 1]]
    setExercises(updated.map((ex, i) => ({ ...ex, order: i })))
  }

  /**
   * Move exercise down in order
   */
  const moveExerciseDown = (index: number) => {
    if (index === exercises.length - 1) return
    const updated = [...exercises]
    ;[updated[index], updated[index + 1]] = [updated[index + 1], updated[index]]
    setExercises(updated.map((ex, i) => ({ ...ex, order: i })))
  }

  /**
   * Update exercise configuration
   */
  const updateExercise = (index: number, updates: Partial<RoutineExercise>) => {
    const updated = [...exercises]
    updated[index] = { ...updated[index], ...updates }
    setExercises(updated)
  }

  /**
   * Save the routine
   */
  const handleSave = () => {
    if (!validate()) return

    const estimatedDuration = calculateEstimatedDuration(exercises)

    const routineData = {
      name: name.trim(),
      description: description.trim() || undefined,
      difficulty,
      exercises,
      estimatedDuration: Math.round(estimatedDuration),
      tags: tags.length > 0 ? tags : undefined,
      schedule,
    }

    if (routineId) {
      // Update existing routine
      updateRoutine(routineId, routineData)
      onSave?.(routineId)
    } else {
      // Create new routine
      const newRoutine = createRoutine(routineData)
      onSave?.(newRoutine.id)
    }
  }

  const estimatedDuration = calculateEstimatedDuration(exercises)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle>{routineId ? 'Edit Routine' : 'Create Custom Routine'}</CardTitle>
          <CardDescription>
            Build a personalized exercise routine tailored to your needs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="routine-name">Routine Name *</Label>
            <Input
              id="routine-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Morning Strength Routine"
              maxLength={ROUTINE_LIMITS.maxNameLength}
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={!!errors.name}
              aria-required="true"
            />
            {errors.name && (
              <p id="name-error" className="text-sm text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="routine-description">Description (Optional)</Label>
            <Textarea
              id="routine-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the purpose and goals of this routine..."
              maxLength={ROUTINE_LIMITS.maxDescriptionLength}
              rows={3}
              aria-describedby={errors.description ? 'description-error' : undefined}
              aria-invalid={!!errors.description}
            />
            {errors.description && (
              <p id="description-error" className="text-sm text-red-600" role="alert">
                {errors.description}
              </p>
            )}
          </div>

          {/* Difficulty */}
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty Level</Label>
            <Select value={difficulty} onValueChange={(v) => setDifficulty(v as RoutineDifficulty)}>
              <SelectTrigger id="difficulty">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Estimated Duration */}
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Clock className="h-4 w-4" />
            <span>Estimated Duration: {Math.round(estimatedDuration)} minutes</span>
          </div>
        </CardContent>
      </Card>

      {/* Exercises */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Exercises</CardTitle>
              <CardDescription>Add and configure exercises for your routine</CardDescription>
            </div>
            <Button onClick={() => setShowExerciseSelector(true)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Exercise
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {errors.exercises && (
            <p id="exercises-error" className="text-sm text-red-600 bg-red-50 p-3 rounded" role="alert">
              {errors.exercises}
            </p>
          )}

          {exercises.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p>No exercises added yet</p>
              <p className="text-sm">Click &quot;Add Exercise&quot; to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {exercises.map((exercise, index) => {
                const activity = translatedActivities.find((a) => a.id === exercise.activityId)
                if (!activity) return null

                return (
                  <ExerciseCard
                    key={index}
                    exercise={exercise}
                    activity={activity}
                    index={index}
                    totalExercises={exercises.length}
                    onUpdate={(updates) => updateExercise(index, updates)}
                    onRemove={() => removeExercise(index)}
                    onMoveUp={() => moveExerciseUp(index)}
                    onMoveDown={() => moveExerciseDown(index)}
                  />
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Schedule (Optional) */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Schedule (Optional)</CardTitle>
              <CardDescription>Set when you want to perform this routine</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowScheduleConfig(!showScheduleConfig)}
            >
              <Calendar className="h-4 w-4 mr-2" />
              {showScheduleConfig ? 'Hide' : 'Configure'} Schedule
            </Button>
          </div>
        </CardHeader>
        {showScheduleConfig && (
          <CardContent>
            <ScheduleConfig schedule={schedule} onChange={setSchedule} />
          </CardContent>
        )}
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => {
            onCancel?.()
            router.back()
          }}
        >
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Routine
        </Button>
      </div>

      {/* Exercise Selector Modal */}
      {showExerciseSelector && (
        <ExerciseSelector
          selectedIds={exercises.map((e) => e.activityId)}
          onSelect={addExercise}
          onClose={() => setShowExerciseSelector(false)}
        />
      )}
    </div>
  )
}

/**
 * Exercise card component for routine builder
 */
interface ExerciseCardProps {
  exercise: RoutineExercise
  activity: any
  index: number
  totalExercises: number
  onUpdate: (updates: Partial<RoutineExercise>) => void
  onRemove: () => void
  onMoveUp: () => void
  onMoveDown: () => void
}

function ExerciseCard({
  exercise,
  activity,
  index,
  totalExercises,
  onUpdate,
  onRemove,
  onMoveUp,
  onMoveDown,
}: ExerciseCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-4">
        {/* Drag handle and order controls */}
        <div className="flex flex-col items-center gap-1">
          <GripVertical className="h-5 w-5 text-slate-400" />
          <div className="flex flex-col gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-11 w-11 p-0"
              onClick={onMoveUp}
              disabled={index === 0}
              aria-label="Move exercise up in order"
            >
              <ChevronUp className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-11 w-11 p-0"
              onClick={onMoveDown}
              disabled={index === totalExercises - 1}
              aria-label="Move exercise down in order"
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Exercise info and configuration */}
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">{activity.title}</h4>
              <p className="text-sm text-slate-600">{activity.description}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemove}
              className="text-red-600 hover:text-red-700"
              aria-label="Remove exercise from routine"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Duration (min)</Label>
              <Input
                type="number"
                min="1"
                max="60"
                value={exercise.duration || ''}
                onChange={(e) => onUpdate({ duration: parseInt(e.target.value) || undefined })}
                placeholder={activity.duration?.toString() || '10'}
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Sets</Label>
              <Input
                type="number"
                min="1"
                max="10"
                value={exercise.sets || ''}
                onChange={(e) => onUpdate({ sets: parseInt(e.target.value) || undefined })}
                placeholder="3"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Reps</Label>
              <Input
                type="number"
                min="1"
                max="100"
                value={exercise.repetitions || ''}
                onChange={(e) => onUpdate({ repetitions: parseInt(e.target.value) || undefined })}
                placeholder="10"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs">Rest (sec)</Label>
              <Input
                type="number"
                min="0"
                max="300"
                value={exercise.restBetweenSets || ''}
                onChange={(e) => onUpdate({ restBetweenSets: parseInt(e.target.value) || undefined })}
                placeholder="60"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <Label className="text-xs">Notes (Optional)</Label>
            <Input
              value={exercise.notes || ''}
              onChange={(e) => onUpdate({ notes: e.target.value || undefined })}
              placeholder="Add any specific instructions..."
              maxLength={ROUTINE_LIMITS.maxNotesLength}
            />
          </div>
        </div>
      </div>
    </Card>
  )
}

/**
 * Exercise selector modal
 */
interface ExerciseSelectorProps {
  selectedIds: number[]
  onSelect: (activityId: number) => void
  onClose: () => void
}

function ExerciseSelector({ selectedIds, onSelect, onClose }: ExerciseSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('')

  // Get translated activities
  const translatedActivities = useTranslatedActivities()

  const filteredActivities = translatedActivities.filter((activity) => {
    if (selectedIds.includes(activity.id)) return false
    if (searchQuery && !activity.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    return true
  })

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Select Exercise</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close exercise selector">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exercises..."
            className="mt-4"
          />
        </CardHeader>
        <CardContent className="overflow-y-auto flex-1">
          <div className="space-y-2">
            {filteredActivities.map((activity) => (
              <Button
                key={activity.id}
                variant="outline"
                className="w-full justify-start text-left h-auto py-3"
                onClick={() => onSelect(activity.id)}
              >
                <div>
                  <p className="font-semibold">{activity.title}</p>
                  <p className="text-sm text-slate-600">{activity.description}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{activity.duration} min</Badge>
                    <Badge variant="outline">{activity.difficulty}</Badge>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

/**
 * Schedule configuration component
 */
interface ScheduleConfigProps {
  schedule?: RoutineSchedule
  onChange: (schedule: RoutineSchedule | undefined) => void
}

function ScheduleConfig({ schedule, onChange }: ScheduleConfigProps) {
  const days: { value: DayOfWeek; label: string }[] = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' },
  ]

  const toggleDay = (day: DayOfWeek) => {
    const currentDays = schedule?.days || []
    const newDays = currentDays.includes(day)
      ? currentDays.filter((d) => d !== day)
      : [...currentDays, day]

    onChange({
      days: newDays,
      enableReminders: schedule?.enableReminders || false,
      preferredTime: schedule?.preferredTime,
      reminderMinutes: schedule?.reminderMinutes,
    })
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Select Days</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {days.map((day) => (
            <div key={day.value} className="flex items-center gap-2">
              <Checkbox
                id={`day-${day.value}`}
                checked={schedule?.days.includes(day.value) || false}
                onCheckedChange={() => toggleDay(day.value)}
              />
              <Label htmlFor={`day-${day.value}`} className="cursor-pointer">
                {day.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="preferred-time">Preferred Time (Optional)</Label>
        <Input
          id="preferred-time"
          type="time"
          value={schedule?.preferredTime || ''}
          onChange={(e) =>
            onChange({
              ...schedule,
              days: schedule?.days || [],
              enableReminders: schedule?.enableReminders || false,
              preferredTime: e.target.value || undefined,
            })
          }
        />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="enable-reminders"
          checked={schedule?.enableReminders || false}
          onCheckedChange={(checked) =>
            onChange({
              ...schedule,
              days: schedule?.days || [],
              enableReminders: checked as boolean,
              reminderMinutes: schedule?.reminderMinutes || DEFAULT_ROUTINE_CONFIG.reminderMinutes,
            })
          }
        />
        <Label htmlFor="enable-reminders" className="cursor-pointer">
          Enable reminders
        </Label>
      </div>

      {schedule?.enableReminders && (
        <div className="space-y-2">
          <Label htmlFor="reminder-minutes">Remind me (minutes before)</Label>
          <Input
            id="reminder-minutes"
            type="number"
            min="5"
            max="120"
            value={schedule.reminderMinutes || DEFAULT_ROUTINE_CONFIG.reminderMinutes}
            onChange={(e) =>
              onChange({
                ...schedule,
                reminderMinutes: parseInt(e.target.value) || DEFAULT_ROUTINE_CONFIG.reminderMinutes,
              })
            }
          />
        </div>
      )}
    </div>
  )
}
