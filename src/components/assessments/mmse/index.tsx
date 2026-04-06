// @ts-nocheck
'use client'

import { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { BaseAssessment } from '../shared/BaseAssessment'
import { BaseSectionInfo, BaseSectionProps } from '../shared/types'
import { MMSEProps, MMSEResult } from './types'
import { MAX_SCORE } from './constants'
import { OrientationSection } from './OrientationSection'
import { RegistrationSection } from './RegistrationSection'
import { AttentionSection } from './AttentionSection'
import { RecallSection } from './RecallSection'
import { LanguageSection } from './LanguageSection'
import { VisuospatialSection } from './VisuospatialSection'

export function MMSETest(props: MMSEProps) {
  const t = useTranslations('assessments.mmse')

  // Define sections with translations
  const SECTIONS = useMemo(() => [
    {
      id: 'orientation',
      name: t('sections.orientation.name'),
      description: t('sections.orientation.description'),
      maxScore: 10
    },
    {
      id: 'registration',
      name: t('sections.registration.name'),
      description: t('sections.registration.description'),
      maxScore: 3
    },
    {
      id: 'attention',
      name: t('sections.attention.name'),
      description: t('sections.attention.description'),
      maxScore: 5
    },
    {
      id: 'recall',
      name: t('sections.recall.name'),
      description: t('sections.recall.description'),
      maxScore: 3
    },
    {
      id: 'language',
      name: t('sections.language.name'),
      description: t('sections.language.description'),
      maxScore: 8
    },
    {
      id: 'visuospatial',
      name: t('sections.visuospatial.name'),
      description: t('sections.visuospatial.description'),
      maxScore: 1
    }
  ], [t])

  // Interpretation logic
  const getInterpretation = (totalScore: number): string => {
    if (totalScore >= 24) {
      return 'Normal cognitive function. Score within normal limits.'
    } else if (totalScore >= 18) {
      return 'Mild cognitive impairment. Consider further evaluation.'
    } else if (totalScore >= 12) {
      return 'Moderate cognitive impairment. Further assessment recommended.'
    } else {
      return 'Significant cognitive concerns. Comprehensive evaluation needed.'
    }
  }

  // Create result object
  const createResult = (
    scores: Record<string, number>,
    _lastSectionId: string,
    _lastScore: number,
    totalScore: number,
    interpretation: string,
    maxScore: number
  ): MMSEResult => {
    const percentage = Math.round((totalScore / maxScore) * 100)

    let recommendations: string[] = []
    if (totalScore >= 24) {
      recommendations = [
        'Continue current healthy lifestyle habits',
        'Maintain mentally stimulating activities',
        'Keep physically active and socially engaged',
        'Consider annual cognitive wellness checks'
      ]
    } else if (totalScore >= 18) {
      recommendations = [
        'Consult with healthcare provider for further assessment',
        'Engage in brain-healthy activities regularly',
        'Monitor cognitive function over time',
        'Address any underlying health conditions'
      ]
    } else if (totalScore >= 12) {
      recommendations = [
        'Schedule comprehensive cognitive evaluation',
        'Discuss treatment options with healthcare provider',
        'Consider neuropsychological testing',
        'Seek support from family and caregivers'
      ]
    } else {
      recommendations = [
        'Seek immediate medical evaluation',
        'Consider referral to specialist (neurologist, geriatrician)',
        'Comprehensive neuropsychological assessment recommended',
        'Discuss care planning with healthcare team'
      ]
    }

    return {
      sections: scores,
      totalScore,
      maxScore,
      percentage,
      interpretation,
      recommendations
    }
  }

  // Render section based on ID
  const renderSection = (section: BaseSectionInfo, sectionProps: BaseSectionProps) => {
    switch (section.id) {
      case 'orientation':
        return <OrientationSection {...sectionProps} />
      case 'registration':
        return <RegistrationSection {...sectionProps} />
      case 'attention':
        return <AttentionSection {...sectionProps} />
      case 'recall':
        return <RecallSection {...sectionProps} />
      case 'language':
        return <LanguageSection {...sectionProps} />
      case 'visuospatial':
        return <VisuospatialSection {...sectionProps} />
      default:
        return null
    }
  }

  return (
    <BaseAssessment
      assessmentKey="mmse"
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
export type { MMSEResult, MMSEProps } from './types'
export { MAX_SCORE } from './constants'
