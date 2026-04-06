// @ts-nocheck
'use client'

import { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { BaseAssessment } from '../shared/BaseAssessment'
import { BaseSectionInfo, BaseSectionProps } from '../shared/types'
import { MoCAProps, MoCAResult } from './types'
import { MAX_SCORE } from './constants'
import { VisuospatialSection } from './VisuospatialSection'
import { NamingSection } from './NamingSection'
import { MemorySection } from './MemorySection'
import { AttentionSection } from './AttentionSection'
import { LanguageSection } from './LanguageSection'
import { AbstractionSection } from './AbstractionSection'
import { DelayedRecallSection } from './DelayedRecallSection'
import { OrientationSection } from './OrientationSection'

export function MoCATest(props: MoCAProps) {
  const t = useTranslations('assessments.moca')

  // Define sections with translations
  const SECTIONS = useMemo(() => [
    { id: 'visuospatial', name: t('sections.visuospatial.name'), description: t('sections.visuospatial.description'), maxScore: 5 },
    { id: 'naming', name: t('sections.naming.name'), description: t('sections.naming.description'), maxScore: 3 },
    { id: 'memory', name: t('sections.memory.name'), description: t('sections.memory.description'), maxScore: 0 },
    { id: 'attention', name: t('sections.attention.name'), description: t('sections.attention.description'), maxScore: 6 },
    { id: 'language', name: t('sections.language.name'), description: t('sections.language.description'), maxScore: 3 },
    { id: 'abstraction', name: t('sections.abstraction.name'), description: t('sections.abstraction.description'), maxScore: 2 },
    { id: 'delayedRecall', name: t('sections.delayedRecall.name'), description: t('sections.delayedRecall.description'), maxScore: 5 },
    { id: 'orientation', name: t('sections.orientation.name'), description: t('sections.orientation.description'), maxScore: 6 }
  ], [t])

  // Interpretation logic
  const getInterpretation = (totalScore: number): string => {
    if (totalScore >= 26) return 'Normal cognitive function'
    if (totalScore >= 18) return 'Mild cognitive impairment'
    return 'Significant cognitive impairment - clinical evaluation recommended'
  }

  // Create result object
  const createResult = (
    scores: Record<string, number>,
    _lastSectionId: string,
    _lastScore: number,
    totalScore: number,
    interpretation: string,
    maxScore: number
  ): MoCAResult => {
    return {
      sections: {
        visuospatial: scores.visuospatial ?? 0,
        naming: scores.naming ?? 0,
        memory: scores.memory ?? 0,
        attention: scores.attention ?? 0,
        language: scores.language ?? 0,
        abstraction: scores.abstraction ?? 0,
        delayedRecall: scores.delayedRecall ?? 0,
        orientation: scores.orientation ?? 0
      },
      totalScore,
      maxScore,
      interpretation
    }
  }

  // Render section based on ID
  const renderSection = (section: BaseSectionInfo, sectionProps: BaseSectionProps) => {
    switch (section.id) {
      case 'visuospatial':
        return <VisuospatialSection {...sectionProps} />
      case 'naming':
        return <NamingSection {...sectionProps} />
      case 'memory':
        return <MemorySection {...sectionProps} />
      case 'attention':
        return <AttentionSection {...sectionProps} />
      case 'language':
        return <LanguageSection {...sectionProps} />
      case 'abstraction':
        return <AbstractionSection {...sectionProps} />
      case 'delayedRecall':
        return <DelayedRecallSection {...sectionProps} />
      case 'orientation':
        return <OrientationSection {...sectionProps} />
      default:
        return null
    }
  }

  return (
    <BaseAssessment
      assessmentKey="moca"
      sections={SECTIONS}
      renderSection={renderSection}
      getInterpretation={getInterpretation}
      createResult={createResult}
      maxScore={MAX_SCORE}
      estimatedTime={15}
      {...props}
    />
  )
}

// Re-export types and constants for convenience
export type { MoCAResult, MoCAProps } from './types'
export { MAX_SCORE } from './constants'
