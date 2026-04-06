"use client"

import React from 'react'
import { CheckCircle, Circle, Clock } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

export interface AssessmentStep {
  id: string
  label: string
  description?: string
  estimatedDuration?: number
}

export interface AssessmentProgressProps {
  steps: AssessmentStep[]
  currentStep: string
  completedSteps: string[]
  className?: string
  showEstimatedTime?: boolean
  variant?: 'horizontal' | 'vertical'
}

export function AssessmentProgress({
  steps,
  currentStep,
  completedSteps,
  className = '',
  showEstimatedTime = true,
  variant = 'horizontal'
}: AssessmentProgressProps) {
  const resolvedIndex = steps.findIndex(step => step.id === currentStep)
  const currentStepIndex = resolvedIndex >= 0 ? resolvedIndex : 0
  const progressPercentage = ((currentStepIndex + 1) / steps.length) * 100

  if (variant === 'vertical') {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Assessment Progress</h3>
            <Badge variant="outline" className="text-sm">
              {currentStepIndex + 1} of {steps.length}
            </Badge>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="space-y-3">
          {steps.map((step) => {
            const isCompleted = completedSteps.includes(step.id)
            const isCurrent = step.id === currentStep
            // const _isPending = !isCompleted && !isCurrent

            return (
              <div key={step.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {isCompleted ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : isCurrent ? (
                    <div className="h-5 w-5 rounded-full bg-secondary flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-white" />
                    </div>
                  ) : (
                    <Circle className="h-5 w-5 text-gray-300" />
                  )}
                </div>

                <div className="flex-grow">
                  <div className={`font-medium ${
                    isCompleted ? 'text-green-700' :
                    isCurrent ? 'text-primary' :
                    'text-gray-500'
                  }`}>
                    {step.label}
                  </div>
                  {step.description && (
                    <div className={`text-sm mt-1 ${
                      isCompleted ? 'text-green-600' :
                      isCurrent ? 'text-primary' :
                      'text-gray-400'
                    }`}>
                      {step.description}
                    </div>
                  )}
                  {showEstimatedTime && step.estimatedDuration && (
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      ~{step.estimatedDuration} min
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // Horizontal variant
  return (
    <div className={`w-full ${className}`}>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Progress</h3>
          <Badge variant="outline" className="text-sm">
            {currentStepIndex + 1} of {steps.length}
          </Badge>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {steps.map((step) => {
          const isCompleted = completedSteps.includes(step.id)
          const isCurrent = step.id === currentStep
          // const _isPending = !isCompleted && !isCurrent

          return (
            <div
              key={step.id}
              className={`p-3 rounded-lg border transition-all duration-200 ${
                isCompleted
                  ? 'bg-green-50 border-green-200'
                  : isCurrent
                  ? 'bg-secondary border'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-2 mb-1">
                {isCompleted ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : isCurrent ? (
                  <div className="h-4 w-4 rounded-full bg-secondary flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                ) : (
                  <Circle className="h-4 w-4 text-gray-300" />
                )}
                <span className={`text-sm font-medium ${
                  isCompleted ? 'text-green-700' :
                  isCurrent ? 'text-primary' :
                  'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
              {showEstimatedTime && step.estimatedDuration && (
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="h-3 w-3 mr-1" />
                  ~{step.estimatedDuration} min
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function AssessmentBreadcrumbs({
  steps,
  currentStep,
  completedSteps,
  className = ''
}: AssessmentProgressProps) {
  // const _currentStepIndex = steps.findIndex(step => step.id === currentStep)

  return (
    <nav className={`flex ${className}`} aria-label="Assessment progress">
      <ol role="list" className="flex items-center space-x-2">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id)
          const isCurrent = step.id === currentStep
          const isLast = index === steps.length - 1

          return (
            <li key={step.id} className="flex items-center">
              <div className="flex items-center">
                {isCompleted ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : isCurrent ? (
                  <div className="h-5 w-5 rounded-full bg-secondary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                ) : (
                  <Circle className="h-5 w-5 text-gray-300" />
                )}
                <span className={`ml-2 text-sm font-medium ${
                  isCompleted ? 'text-green-700' :
                  isCurrent ? 'text-primary' :
                  'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
              {!isLast && (
                <svg
                  className="ml-2 h-5 w-5 text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
