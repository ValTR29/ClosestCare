"use client"

import { useState } from 'react'
import { ExerciseSessionData, ExertionLevel } from '@/types/exercise-session'
import { PhysicalActivity } from '@/types/physical-activity'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Heart,
} from 'lucide-react'

interface SessionSummaryDialogProps {
  session: ExerciseSessionData
  activity: PhysicalActivity
  onClose: () => void
  onComplete: (exertionLevel: ExertionLevel, notes?: string) => void
}

export function SessionSummaryDialog({
  session,
  activity,
  onClose,
  onComplete,
}: SessionSummaryDialogProps) {
  const [exertionLevel, setExertionLevel] = useState<ExertionLevel | null>(null)
  const [notes, setNotes] = useState('')

  const formattedDuration = formatDuration(session.duration || 0)
  const formChecks = session.formChecks || []
  const passedFormChecks = formChecks.filter((check) => check.passed).length
  const safetyAlerts = session.safetyAlerts || []

  const handleComplete = () => {
    if (exertionLevel) {
      onComplete(exertionLevel, notes.trim() || undefined)
      onClose() // Close the dialog after completing
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-blue-600" />
            Session Complete!
          </DialogTitle>
          <DialogDescription>Review your exercise session</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Activity Info */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">{activity.title}</h3>
            <p className="text-sm text-gray-700">{activity.description}</p>
          </div>

          {/* Session Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border rounded-lg p-4 text-center">
              <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{formattedDuration}</div>
              <div className="text-xs text-gray-600">Duration</div>
            </div>

            <div className="bg-white border rounded-lg p-4 text-center">
              <CheckCircle2 className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">
                {passedFormChecks}/{formChecks.length}
              </div>
              <div className="text-xs text-gray-600">Form Checks</div>
            </div>

            <div className="bg-white border rounded-lg p-4 text-center">
              <AlertTriangle className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{safetyAlerts.length}</div>
              <div className="text-xs text-gray-600">Alerts</div>
            </div>

            <div className="bg-white border rounded-lg p-4 text-center">
              <TrendingUp className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">{activity.difficulty}</div>
              <div className="text-xs text-gray-600">Difficulty</div>
            </div>
          </div>

          {/* Rate Your Effort */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold">
              How hard did you work? (1 = Very Easy, 10 = Maximum Effort)
            </label>
            <div className="grid grid-cols-10 gap-2">
              {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as ExertionLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() => setExertionLevel(level)}
                  className={`aspect-square rounded-lg border-2 font-bold transition-all ${
                    exertionLevel === level
                      ? 'bg-blue-600 text-white border-blue-600 scale-110'
                      : 'bg-white hover:bg-gray-50 border-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Very Easy</span>
              <span>Moderate</span>
              <span>Maximum</span>
            </div>
          </div>

          {/* Effort Level Guidance */}
          {exertionLevel && (
            <div
              className={`rounded-lg p-4 ${
                exertionLevel <= 3
                  ? 'bg-blue-50 border border-blue-300'
                  : exertionLevel <= 6
                  ? 'bg-blue-100 border border-blue-400'
                  : exertionLevel <= 8
                  ? 'bg-blue-200 border border-blue-500'
                  : 'bg-blue-300 border border-blue-600'
              }`}
            >
              <div className="flex items-start gap-2">
                <Heart
                  className={`h-5 w-5 mt-0.5 ${
                    exertionLevel <= 3
                      ? 'text-blue-600'
                      : exertionLevel <= 6
                      ? 'text-blue-700'
                      : exertionLevel <= 8
                      ? 'text-blue-800'
                      : 'text-blue-900'
                  }`}
                />
                <div className="text-sm">
                  {exertionLevel <= 3 && (
                    <>
                      <strong>Light Intensity:</strong> You might want to increase the
                      challenge next time for better fitness gains.
                    </>
                  )}
                  {exertionLevel > 3 && exertionLevel <= 6 && (
                    <>
                      <strong>Moderate Intensity:</strong> Great job! This is ideal for
                      building endurance and strength safely.
                    </>
                  )}
                  {exertionLevel > 6 && exertionLevel <= 8 && (
                    <>
                      <strong>Vigorous Intensity:</strong> Excellent effort! Make sure
                      to rest adequately before your next session.
                    </>
                  )}
                  {exertionLevel > 8 && (
                    <>
                      <strong>Very High Intensity:</strong> Outstanding! Be careful not
                      to overdo it. Listen to your body and rest well.
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Additional Notes */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did you feel? Any modifications you made? Pain or discomfort?"
              className="w-full min-h-[100px] p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Achievements */}
          {/*<div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">*/}
          {/*  <div className="flex items-center gap-2 mb-3">*/}
          {/*    <Star className="h-5 w-5 text-blue-600" />*/}
          {/*    <h4 className="font-semibold">Achievements</h4>*/}
          {/*  </div>*/}
          {/*  <ul className="space-y-2 text-sm">*/}
          {/*    <li className="flex items-start gap-2">*/}
          {/*      <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />*/}
          {/*      <span>Completed {formattedDuration} of exercise</span>*/}
          {/*    </li>*/}
          {/*    {formChecks.length > 0 && (*/}
          {/*      <li className="flex items-start gap-2">*/}
          {/*        <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />*/}
          {/*        <span>Performed {formChecks.length} form checks</span>*/}
          {/*      </li>*/}
          {/*    )}*/}
          {/*    {passedFormChecks === formChecks.length && formChecks.length > 0 && (*/}
          {/*      <li className="flex items-start gap-2">*/}
          {/*        <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />*/}
          {/*        <span>Maintained excellent form throughout!</span>*/}
          {/*      </li>*/}
          {/*    )}*/}
          {/*    <li className="flex items-start gap-2">*/}
          {/*      <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />*/}
          {/*      <span>Stayed safe and listened to your body</span>*/}
          {/*    </li>*/}
          {/*  </ul>*/}
          {/*</div>*/}
        </div>

        <div className="flex gap-3 justify-end">
          <Button onClick={onClose} variant="outline">
            Cancel
          </Button>
          <Button
            onClick={handleComplete}
            disabled={!exertionLevel}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Complete Session
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  if (mins === 0) {
    return `${secs}s`
  }

  if (secs === 0) {
    return `${mins}m`
  }

  return `${mins}m ${secs}s`
}
