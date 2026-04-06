/**
 * Routine Session Component
 * Perform a custom routine with exercise tracking
 * Phase 3: Customization & Personalization
 */

'use client'

import React, {useEffect, useState} from 'react'
import {useCustomRoutines} from '@/hooks/useCustomRoutines'
import {useTranslatedActivities} from '@/lib/get-translated-activities'
import {RoutineSessionHistory} from '@/types/custom-routine'
import {ExertionLevel} from '@/types/exercise-session'
import {Button} from '@/components/ui/button'
import {Progress} from '@/components/ui/progress'
import {Badge} from '@/components/ui/badge'
import {Textarea} from '@/components/ui/textarea'
import {Label} from '@/components/ui/label'
import {AlertCircle, ArrowRight, CheckCircle2, Clock, Eye, List, Play, SkipForward} from 'lucide-react'
import {YouTubePlayer} from '@/components/youtube-player'
import {Dialog, DialogContent, DialogHeader} from '@/components/ui/dialog'
import {DifficultyIndicator} from '@/components/physical/difficulty-indicator'
import {BackButton} from "@/components/ui/back-button";
import {useParams} from "next/navigation";

interface RoutineSessionProps {
  routineId: string
  onComplete?: () => void
}

export function RoutineSession({ routineId, onComplete }: RoutineSessionProps) {

  const params = useParams<{ id: string; locale: string }>()
  const locale = params.locale
  const basePhysicalPath = locale ? `/${locale}/physical` : "/physical"

  const { getRoutine, recordSession } = useCustomRoutines()
  const routine = getRoutine(routineId)

  // Get translated activities
  const translatedActivities = useTranslatedActivities()

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [completedExercises, setCompletedExercises] = useState<number[]>([])
  const [sessionStartTime] = useState(new Date().toISOString())
  const [isResting, setIsResting] = useState(false)
  const [restTimeRemaining, setRestTimeRemaining] = useState(0)
  const [showSummary, setShowSummary] = useState(false)
  const [effortRating, setEffortRating] = useState<ExertionLevel | null>(null)
  const [sessionNotes, setSessionNotes] = useState('')
  const [previewExerciseIndex, setPreviewExerciseIndex] = useState<number | null>(null)

  // Get current exercise info
  const currentExercise = routine?.exercises[currentExerciseIndex]
  const currentActivity = currentExercise
      ? translatedActivities.find((a) => a.id === currentExercise.activityId)
    : null

  // Calculate progress
  const totalExercises = routine?.exercises.length || 0
  const completedCount = completedExercises.length
  const progressPercentage = totalExercises > 0 ? (completedCount / totalExercises) * 100 : 0

  /**
   * Rest timer countdown
   */
  useEffect(() => {
    if (isResting && restTimeRemaining > 0) {
      const timer = setInterval(() => {
        setRestTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsResting(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [isResting, restTimeRemaining])

  /**
   * Mark current exercise as complete and move to next
   */
  const handleCompleteExercise = () => {
    const exerciseId = currentExerciseIndex
    setCompletedExercises([...completedExercises, exerciseId])

    // Check if this was the last exercise
    if (currentExerciseIndex === totalExercises - 1) {
      // Show summary
      setShowSummary(true)
    } else {
      // Start rest period if configured
      const restTime = currentExercise?.restBetweenSets || 60
      setRestTimeRemaining(restTime)
      setIsResting(true)
    }
  }

  /**
   * Skip rest period
   */
  const handleSkipRest = () => {
    setIsResting(false)
    setRestTimeRemaining(0)
    setCurrentExerciseIndex(currentExerciseIndex + 1)
  }

  /**
   * Move to next exercise after rest
   */
  useEffect(() => {
    if (!isResting && restTimeRemaining === 0 && completedExercises.includes(currentExerciseIndex)) {
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1)
      }
    }
  }, [isResting, restTimeRemaining, completedExercises, currentExerciseIndex, totalExercises])

  /**
   * Skip to next exercise without completing
   */
  const handleSkipExercise = () => {
    if (currentExerciseIndex < totalExercises - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
      setIsResting(false)
      setRestTimeRemaining(0)
    }
  }

  /**
   * Finish routine session
   */
  const handleFinishSession = () => {
    if (!routine || !effortRating) return

    const sessionEndTime = new Date().toISOString()
    const sessionDuration = Math.round(
      (new Date(sessionEndTime).getTime() - new Date(sessionStartTime).getTime()) / 1000 / 60
    )

    const sessionHistory: Omit<RoutineSessionHistory, 'id'> = {
      routineId: routine.id,
      routineName: routine.name,
      startTime: sessionStartTime,
      endTime: sessionEndTime,
      duration: sessionDuration,
      exercisesCompleted: completedExercises.length,
      totalExercises: totalExercises,
      completionPercentage: Math.round((completedExercises.length / totalExercises) * 100),
      averageEffort: effortRating,
      notes: sessionNotes || undefined,
    }

    recordSession(sessionHistory)
    onComplete?.()
  }

  if (!routine) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-12 text-center">
          <div className="h-16 w-16 rounded-2xl bg-red-600/10 mx-auto mb-4 flex items-center justify-center">
            <AlertCircle className="h-8 w-8 text-red-600"/>
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Routine Not Found</h3>
          <p className="text-slate-600">The requested routine could not be found.</p>
        </div>
    )
  }

  // Show summary screen
  if (showSummary) {
    return (
        <div className="max-w-2xl mx-auto rounded-3xl border border-slate-200 bg-white shadow-sm p-8">
          <div className="space-y-6">
            <div className="text-center">
              <div className="h-16 w-16 rounded-2xl bg-green-600/10 mx-auto mb-4 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Routine Complete!</h2>
              <p className="text-slate-600">Great work completing your routine</p>
          </div>

          {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1">{completedExercises.length}</p>
              <p className="text-sm text-slate-600">Exercises</p>
            </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1">
                {Math.round(
                  (new Date().getTime() - new Date(sessionStartTime).getTime()) / 1000 / 60
                )}
              </p>
              <p className="text-sm text-slate-600">Minutes</p>
            </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                <p className="text-3xl font-bold text-slate-900 mb-1">
                {Math.round((completedExercises.length / totalExercises) * 100)}%
              </p>
              <p className="text-sm text-slate-600">Completed</p>
            </div>
          </div>

          {/* Effort Rating */}
          <div className="space-y-3">
            <Label id="effort-rating-label" className="text-base font-semibold">How was the effort? (1-10) *</Label>
            <div
              role="radiogroup"
              aria-labelledby="effort-rating-label"
              className="grid grid-cols-10 gap-2"
            >
              {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as ExertionLevel[]).map((level) => (
                <Button
                  key={level}
                  role="radio"
                  aria-checked={effortRating === level}
                  variant={effortRating === level ? 'default' : 'outline'}
                  onClick={() => setEffortRating(level)}
                  className={`aspect-square p-0 rounded-xl ${effortRating === level ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
                >
                  {level}
                </Button>
              ))}
            </div>
            {effortRating && (
              <p className="text-sm text-slate-600">
                {effortRating <= 2 && 'Very light effort'}
                {effortRating >= 3 && effortRating <= 4 && 'Light effort'}
                {effortRating >= 5 && effortRating <= 6 && 'Moderate effort'}
                {effortRating >= 7 && effortRating <= 8 && 'Hard effort'}
                {effortRating >= 9 && 'Very hard effort'}
              </p>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="session-notes" className="text-base font-semibold">Session Notes (Optional)</Label>
            <Textarea
              id="session-notes"
              value={sessionNotes}
              onChange={(e) => setSessionNotes(e.target.value)}
              placeholder="How did you feel? Any modifications made?"
              rows={3}
              className="rounded-xl"
            />
          </div>

          {/* Finish Button */}
          <Button
            onClick={handleFinishSession}
            disabled={!effortRating}
            className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl"
            size="lg"
          >
            <CheckCircle2 className="h-5 w-5 mr-2" />
            Finish Session
          </Button>
          </div>
        </div>
    )
  }

  // Show rest screen
  if (isResting) {
    return (
        <div className="max-w-2xl mx-auto rounded-3xl border border-slate-200 bg-white shadow-sm p-12 text-center">
          <div className="h-16 w-16 rounded-2xl bg-blue-600/10 mx-auto mb-4 flex items-center justify-center">
            <Clock className="h-8 w-8 text-blue-600" aria-hidden="true"/>
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-2">Rest Time</h3>
          <p className="text-slate-600 mb-8">Take a break before the next exercise</p>

          <div
              className="text-7xl font-bold text-blue-600 mb-8"
              role="timer"
              aria-live="polite"
              aria-atomic="true"
              aria-label={`${Math.floor(restTimeRemaining / 60)} minutes and ${restTimeRemaining % 60} seconds remaining`}
          >
            {Math.floor(restTimeRemaining / 60)}:{(restTimeRemaining % 60).toString().padStart(2, '0')}
          </div>

          <Button
              onClick={handleSkipRest}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 rounded-xl"
              aria-label="Skip rest period and continue to next exercise"
          >
            Skip Rest <ArrowRight className="h-5 w-5 ml-2" aria-hidden="true"/>
          </Button>
        </div>
    )
  }

  // Get preview exercise
  const previewExercise = previewExerciseIndex !== null ? routine?.exercises[previewExerciseIndex] : null
  const previewActivity = previewExercise
      ? translatedActivities.find((a) => a.id === previewExercise.activityId)
      : null
  const activityForPreview = previewActivity ?? currentActivity

  // Main exercise screen
  return (
      <div className="space-y-6">

        <BackButton
            href={basePhysicalPath}
        >
          Go back
        </BackButton>
      {/* Progress Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{routine.name}</h2>
              <p className="text-slate-600 mt-1">
                Exercise {currentExerciseIndex + 1} of {totalExercises}
              </p>
            </div>
          </div>
        </div>

      {/* Current Exercise */}
      {currentActivity && currentExercise && (
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column - Video and Exercise Info */}
            <div className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-[1fr,auto] items-start">
                {/* Video */}
                {currentActivity.videoUrl && (
                    <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-200">
                  <YouTubePlayer videoId={currentActivity.videoUrl} title={currentActivity.title} />
                    </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="text-base px-3 py-1">
                    <Clock className="h-4 w-4 mr-2 text-blue-600"/>
                    {currentActivity.duration} min
                  </Badge>
                  <DifficultyIndicator level={currentActivity.difficulty}/>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{currentActivity.title}</h3>

                <p className="text-slate-700 leading-relaxed">
                  {currentActivity.longDescription}
                </p>
              </div>

              {/* Exercise Configuration */}
              {/*<div className="space-y-6 my-4 pb-8 border-b md:border-none">*/}
              {/*  <div className="space-y-4">*/}
              {/*    <div className="flex items-center gap-3">*/}
              {/*      <div className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center">*/}
              {/*        <CheckCircle2 className="h-5 w-5 text-blue-600"/>*/}
              {/*      </div>*/}
              {/*      <h3 className="text-lg font-semibold text-slate-900">Exercise Details</h3>*/}
              {/*    </div>*/}
              {/*    <div className="flex flex-wrap gap-2">*/}
              {/*      {currentExercise.sets && (*/}
              {/*          <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
              {/*            {currentExercise.sets} sets*/}
              {/*          </Badge>*/}
              {/*      )}*/}
              {/*      {currentExercise.repetitions && (*/}
              {/*          <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
              {/*            {currentExercise.repetitions} reps*/}
              {/*          </Badge>*/}
              {/*    )}*/}
              {/*    {currentExercise.duration && (*/}
              {/*        <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
              {/*          {currentExercise.duration} min*/}
              {/*        </Badge>*/}
              {/*    )}*/}
              {/*    </div>*/}
              {/*  </div>*/}
              {/*</div>*/}
            </div>

            {/* Right Column - Exercise List */}
            <aside className="space-y-6">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
                    <List className="h-6 w-6 text-blue-600"/>
                  </div>
                  <div>
                    <p className="text-xs uppercase font-semibold tracking-wide text-blue-600">
                      Progress
                    </p>
                    <h2 className="text-2xl font-bold text-slate-900">Routine Exercises</h2>
                  </div>
                </div>

                <div className="space-y-2 mb-10">
                  <Progress value={progressPercentage} className="h-2"
                            aria-label={`Routine progress: ${Math.round(progressPercentage)} percent complete`}/>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>{completedCount} of {totalExercises} exercises completed</span>
                    <span>{totalExercises - completedCount} remaining</span>
                  </div>
                </div>
                {/* Screen reader status updates */}
                <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                  {completedExercises.includes(currentExerciseIndex)
                      ? `Exercise ${currentExerciseIndex + 1} completed. ${totalExercises - completedExercises.length} exercises remaining.`
                      : `Exercise ${currentExerciseIndex + 1} of ${totalExercises} in progress`}
                </div>

                <div className="space-y-3">
                  {routine.exercises.map((exercise, index) => {
                    const activity = translatedActivities.find((a) => a.id === exercise.activityId)
                    if (!activity) return null

                    const isCompleted = completedExercises.includes(index)
                    const isCurrent = index === currentExerciseIndex

                    return (
                        <div
                            key={index}
                            className={`rounded-2xl border-2 p-4 transition-all cursor-pointer hover:shadow-md ${
                                isCurrent
                                    ? 'border-blue-500 bg-blue-50'
                                    : isCompleted
                                        ? 'border-slate-200 bg-slate-50'
                                        : 'border-slate-200 bg-white'
                            }`}
                            onClick={() => setPreviewExerciseIndex(index)}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              {isCompleted ? (
                                  <div className="h-8 w-8 rounded-full bg-slate-400 flex items-center justify-center">
                                    <CheckCircle2 className="h-5 w-5 text-white"/>
                                  </div>
                              ) : isCurrent ? (
                                  <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                                    <Play className="h-5 w-5 text-white"/>
                                  </div>
                              ) : (
                                  <div
                                      className="h-8 w-8 rounded-full border-2 border-slate-300 flex items-center justify-center text-slate-600 font-semibold text-sm">
                                    {index + 1}
                                  </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className={`font-semibold ${
                                    isCurrent ? 'text-blue-900' : isCompleted ? 'text-slate-600' : 'text-slate-900'
                                }`}>
                              {activity.title}
                                </h3>
                                <Eye className="h-4 w-4 text-slate-400 flex-shrink-0"/>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {exercise.sets && (
                                    <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                                      {exercise.sets} sets
                                    </Badge>
                                )}
                                {exercise.repetitions && (
                                    <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                                      {exercise.repetitions} reps
                                    </Badge>
                                )}
                                {exercise.duration && (
                                    <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                                      <Clock className="h-3 w-3 mr-1"/>
                                      {exercise.duration} min
                                    </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                    )
                  })}
                </div>
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                      onClick={handleCompleteExercise}
                      size="lg"
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <CheckCircle2 className="h-5 w-5 mr-2"/>
                    Complete Exercise
                  </Button>
                  <Button
                      onClick={handleSkipExercise}
                      variant="outline"
                      size="lg"
                      disabled={currentExerciseIndex === totalExercises - 1}
                      aria-label="Skip to next exercise"
                  >
                    <SkipForward className="h-5 w-5"/>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
      )}

        {/* Exercise Preview Dialog */}
        <Dialog open={previewExerciseIndex !== null && !!activityForPreview}
                onOpenChange={() => setPreviewExerciseIndex(null)}>
          {activityForPreview && (
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto py-8">
            <DialogHeader>
              <div className="flex flex-wrap gap-3 mb-2">
                <Badge variant="outline" className="text-base px-3 py-1">
                  <Clock className="h-4 w-4 mr-2 text-blue-600"/>
                  {activityForPreview.duration} min
                </Badge>
                <DifficultyIndicator level={activityForPreview.difficulty}/>
              </div>
              {/* Video */}
              {previewActivity && previewActivity.videoUrl && (
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200">
                    <YouTubePlayer videoId={previewActivity.videoUrl} title={previewActivity.title}/>
                  </div>
              )}
            </DialogHeader>
            {previewActivity && previewExercise && (
                <div className="space-y-2 mt-4">

                  <div className="text-2xl font-bold">{previewActivity?.title}</div>

                  {/* Description */}
                  <p className="text-slate-700 leading-relaxed">{previewActivity.longDescription}</p>

                  {/* Exercise Details */}
                  {/*<div className="space-y-4">*/}
                  {/*  <div className="flex items-center gap-3">*/}
                  {/*    <div className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center">*/}
                  {/*      <CheckCircle2 className="h-5 w-5 text-blue-600"/>*/}
                  {/*    </div>*/}
                  {/*    <h3 className="text-lg font-semibold text-slate-900">Exercise Details</h3>*/}
                  {/*  </div>*/}
                  {/*  <div className="flex flex-wrap gap-2">*/}
                  {/*    {previewExercise.sets && (*/}
                  {/*        <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
                  {/*          {previewExercise.sets} sets*/}
                  {/*        </Badge>*/}
                  {/*    )}*/}
                  {/*    {previewExercise.repetitions && (*/}
                  {/*        <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
                  {/*          {previewExercise.repetitions} reps*/}
                  {/*        </Badge>*/}
                  {/*    )}*/}
                  {/*    {previewExercise.duration && (*/}
                  {/*        <Badge variant="secondary" className="bg-slate-100 text-slate-700">*/}
                  {/*          {previewExercise.duration} min*/}
                  {/*        </Badge>*/}
                  {/*    )}*/}
                  {/*  </div>*/}
                  {/*</div>*/}

                  {/* Custom Notes */}
                  {/*{previewExercise.notes && (*/}
                  {/*    <div className="space-y-4">*/}
                  {/*      <div className="flex items-center gap-3">*/}
                  {/*        <div className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center">*/}
                  {/*          <List className="h-5 w-5 text-blue-600"/>*/}
                  {/*        </div>*/}
                  {/*        <h3 className="text-lg font-semibold text-slate-900">Notes</h3>*/}
                  {/*      </div>*/}
                  {/*      <p className="text-slate-700 leading-relaxed">{previewExercise.notes}</p>*/}
                  {/*    </div>*/}
                  {/*)}*/}
                </div>
            )}
          </DialogContent>
          )}
        </Dialog>
    </div>
  )
}
