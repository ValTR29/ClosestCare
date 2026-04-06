// @ts-nocheck
'use client'
// @ts-nocheck

import React, {useState} from 'react'
import {useRouter, useSearchParams} from 'next/navigation'
import {AssessmentConfig, BaseAssessmentResult} from './types'
import {AssessmentResultsPage} from './AssessmentResultsPage'

interface AssessmentPageWrapperProps<TResult extends BaseAssessmentResult> {
  config: AssessmentConfig<TResult>
  AssessmentComponent: React.ComponentType<{
    onComplete: (result: TResult) => void
    onExit: () => void
    isPracticeMode?: boolean
  }>
  backUrl?: string
}

/**
 * Generic wrapper component for assessment pages.
 * Handles the flow: Assessment -> Results
 *
 * This component manages:
 * - State for assessment results
 * - Timing (start/end)
 * - Navigation between assessment and results
 * - Retaking the assessment
 */
export function AssessmentPageWrapper<TResult extends BaseAssessmentResult>({
  config,
  AssessmentComponent,
  backUrl = '/assessment'
}: AssessmentPageWrapperProps<TResult>) {

  const router = useRouter()
  const searchParams = useSearchParams()
  const [assessmentResult, setAssessmentResult] = useState<TResult | null>(null)
  const [startTime] = useState(new Date())
  const [endTime, setEndTime] = useState(new Date())

  // Check if practice mode is enabled via query parameter
  const isPracticeMode = searchParams.get('practice') === 'true'

  const handleComplete = (result: TResult) => {
    setEndTime(new Date())
    setAssessmentResult(result)
  }

  const handleRetake = () => {
    setAssessmentResult(null)
  }

  const handleExit = () => {
    router.push(backUrl)
  }

  if (assessmentResult) {
    return (
      <AssessmentResultsPage
        result={assessmentResult}
        config={config}
        startTime={startTime}
        endTime={endTime}
        onRetake={handleRetake}
        backUrl={backUrl}
      />
    )
  }

  return (
      <AssessmentComponent
          onComplete={handleComplete}
          onExit={handleExit}
          isPracticeMode={isPracticeMode}
      />
  )
}
