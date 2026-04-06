// @ts-nocheck
'use client'

import { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { BaseAssessment } from '../shared/BaseAssessment'
import { BaseSectionInfo, BaseSectionProps } from '../shared/types'
import { MiniCogProps, MiniCogResult } from './types'
import { MAX_SCORE } from './constants'
import { RegistrationSection } from './RegistrationSection'
import { ClockDrawingSection } from './ClockDrawingSection'
import { RecallSection } from './RecallSection'

export function MiniCogTest(props: MiniCogProps) {
  const t = useTranslations('assessments.miniCog')

  // Define sections with translations
  const SECTIONS = useMemo(() => [
    { id: 'registration', name: t('sections.registration.name'), description: t('sections.registration.description'), maxScore: 0 },
    { id: 'clockDrawing', name: t('sections.clockDrawing.name'), description: t('sections.clockDrawing.description'), maxScore: 2 },
    { id: 'recall', name: t('sections.recall.name'), description: t('sections.recall.description'), maxScore: 3 }
  ], [t])

  // Interpretation logic
  const getInterpretation = (totalScore: number): string => {
    if (totalScore >= 4) return 'Normal cognitive screening - No significant cognitive impairment detected'
    if (totalScore >= 3) return 'Borderline result - Consider further evaluation if clinical concerns exist'
    return 'Abnormal screening - Further comprehensive cognitive evaluation recommended'
  }

  // Create result object
  const createResult = (
    scores: Record<string, number>,
    _lastSectionId: string,
    _lastScore: number,
    totalScore: number,
    interpretation: string,
    maxScore: number
  ): MiniCogResult => {
    return {
      sections: {
        registration: scores.registration ?? 0,
        clockDrawing: scores.clockDrawing ?? 0,
        recall: scores.recall ?? 0
      },
      totalScore,
      maxScore,
      interpretation
    }
  }

  // Render section based on ID
  const renderSection = (section: BaseSectionInfo, sectionProps: BaseSectionProps) => {
    switch (section.id) {
      case 'registration':
        return <RegistrationSection {...sectionProps} />
      case 'clockDrawing':
        return <ClockDrawingSection {...sectionProps} />
      case 'recall':
        return <RecallSection {...sectionProps} />
      default:
        return null
    }
  }

  return (
    <BaseAssessment
      assessmentKey="miniCog"
      sections={SECTIONS}
      renderSection={renderSection}
      getInterpretation={getInterpretation}
      createResult={createResult}
      maxScore={MAX_SCORE}
      estimatedTime={5}
      {...props}
    />
  )
}

// Re-export types and constants for convenience
export type { MiniCogResult, MiniCogProps } from './types'
export { MAX_SCORE } from './constants'
