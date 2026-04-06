"use client"

import { useState } from 'react'
import { FormCheckResponse } from '@/types/exercise-session'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'

interface FormCheckDialogProps {
  onClose: () => void
  onSubmit: (response: Omit<FormCheckResponse, 'timestamp'>) => void
}

const formCheckItems = [
  {
    id: 'posture',
    label: 'Posture',
    question: 'Is your back straight and shoulders relaxed?',
  },
  {
    id: 'knees',
    label: 'Knee Alignment',
    question: 'Are your knees aligned with your toes (not caving inward)?',
  },
  {
    id: 'core',
    label: 'Core Engagement',
    question: 'Are you engaging your core muscles?',
  },
  {
    id: 'breathing',
    label: 'Breathing',
    question: 'Are you breathing steadily and not holding your breath?',
  },
  {
    id: 'balance',
    label: 'Balance',
    question: 'Do you feel stable and balanced?',
  },
]

export function FormCheckDialog({ onClose, onSubmit }: FormCheckDialogProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})
  const [notes, setNotes] = useState('')

  const handleToggle = (id: string, value: boolean) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handleSubmit = () => {
    const issues = formCheckItems
      .filter((item) => checkedItems[item.id] === false)
      .map((item) => item.label)

    const passed = issues.length === 0

    onSubmit({
      passed,
      issues: issues.length > 0 ? issues : undefined,
      notes: notes.trim() || undefined,
    })
  }

  const allChecked = formCheckItems.every((item) => checkedItems[item.id] !== undefined)
  const hasIssues = formCheckItems.some((item) => checkedItems[item.id] === false)

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Form Check</DialogTitle>
          <DialogDescription>
            Pause and assess your exercise form. Answer the questions below honestly.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {formCheckItems.map((item) => (
            <div key={item.id} className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">{item.label}</h4>
              <p className="text-sm text-gray-600 mb-3">{item.question}</p>

              <div className="flex gap-2">
                <Button
                  onClick={() => handleToggle(item.id, true)}
                  variant={checkedItems[item.id] === true ? 'default' : 'outline'}
                  className={
                    checkedItems[item.id] === true
                      ? 'bg-green-600 hover:bg-green-700'
                      : ''
                  }
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Yes
                </Button>

                <Button
                  onClick={() => handleToggle(item.id, false)}
                  variant={checkedItems[item.id] === false ? 'default' : 'outline'}
                  className={
                    checkedItems[item.id] === false
                      ? 'bg-red-600 hover:bg-red-700'
                      : ''
                  }
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  No
                </Button>
              </div>
            </div>
          ))}

          {hasIssues && (
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-900">
                    Form Issues Detected
                  </h4>
                  <p className="text-sm text-yellow-800 mt-1">
                    Consider adjusting your form or taking a break. If you continue to
                    have issues, consult the exercise video or a professional.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any discomfort or observations..."
              className="w-full min-h-[80px] p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button onClick={onClose} variant="outline">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!allChecked}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Submit Form Check
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
