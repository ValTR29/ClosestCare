// @ts-nocheck
'use client'

import { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { BaseAssessment } from '../shared/BaseAssessment'
import { BaseSectionInfo, BaseSectionProps } from '../shared/types'
import { FAQProps, FAQResult } from './types'
import { MAX_SCORE } from './constants'
import { QuestionsSection } from './QuestionsSection'

export function FAQTest(props: FAQProps) {
  const t = useTranslations('assessments.faq')

  // Single section assessment
  const SECTIONS = useMemo(() => [
    {
      id: 'questions',
      name: t('sections.questions.name'),
      description: t('sections.questions.description'),
      maxScore: MAX_SCORE
    }
  ], [t])

  // Interpretation logic based on FAQ standard cutoffs
  const getInterpretation = (totalScore: number): string => {
    if (totalScore >= 9) {
      return t('interpretations.dementia')
    } else if (totalScore >= 5) {
      return t('interpretations.impaired')
    } else {
      return t('interpretations.normal')
    }
  }

  // Get severity level
  const getSeverity = (totalScore: number): 'normal' | 'impaired' | 'dementia' => {
    if (totalScore >= 9) return 'dementia'
    if (totalScore >= 5) return 'impaired'
    return 'normal'
  }

  // Create result object
  const createResult = (
    scores: Record<string, number>,
    _lastSectionId: string,
    _lastScore: number,
    totalScore: number,
    interpretation: string,
    maxScore: number
  ): FAQResult => {
    return {
      sections: {
        questions: scores.questions ?? 0
      },
      totalScore,
      maxScore,
      interpretation,
      severity: getSeverity(totalScore),
      timestamp: new Date()
    }
  }

  // Render section
  const renderSection = (section: BaseSectionInfo, sectionProps: BaseSectionProps) => {
    if (section.id === 'questions') {
      return <QuestionsSection {...sectionProps} />
    }
    return null
  }

  return (
    <BaseAssessment
      assessmentKey="faq"
      sections={SECTIONS}
      renderSection={renderSection}
      getInterpretation={getInterpretation}
      createResult={createResult}
      maxScore={MAX_SCORE}
      estimatedTime={10}
      {...props}
    />
  )
}

// Re-export types and constants for convenience
export type { FAQResult, FAQProps } from './types'
export { MAX_SCORE } from './constants'
