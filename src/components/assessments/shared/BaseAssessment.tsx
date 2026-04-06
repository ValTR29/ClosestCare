// @ts-nocheck
'use client'

import { ReactNode, useMemo } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useAssessment } from '@/hooks/useAssessment'
import { useAccessibility } from '@/hooks/useAccessibility'
import { AssessmentOnboarding } from '../assessment-onboarding'
import { AssessmentHeader } from './AssessmentHeader'
import { AssessmentProgressIndicator } from '@/components/ui/assessment-progress-indicator'
import { AccessibilityControls } from './AccessibilityControls'
import { BaseSectionInfo, BaseSectionProps } from './types'

export interface BaseAssessmentComponentProps<T extends BaseSectionInfo> {
  // Required
  assessmentKey: string
  sections: T[]
  renderSection: (section: T, sectionProps: BaseSectionProps) => ReactNode
  getInterpretation: (totalScore: number, scores: Record<string, number>) => string
  createResult: (
    scores: Record<string, number>,
    lastSectionId: string,
    lastScore: number,
    totalScore: number,
    interpretation: string,
    maxScore: number
  ) => any
  maxScore: number

  // Optional from parent
  onComplete: (result: any) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string

  // Customization
  estimatedTime?: number
  backUrl?: string
  accessibilityOptions?: {
    defaultFontSize?: number
    minFontSize?: number
    maxFontSize?: number
  }
}

export function BaseAssessment<T extends BaseSectionInfo>({
  assessmentKey,
  sections,
  renderSection,
  getInterpretation,
  createResult,
  maxScore,
  onComplete,
  onExit,
  skipIntro = false,
  isPracticeMode: initialPracticeMode = false,
  assessmentTitle,
  estimatedTime,
  backUrl = '/assessment',
  accessibilityOptions = {}
}: BaseAssessmentComponentProps<T>) {
  const t = useTranslations(`assessments.${assessmentKey}`)
  const locale = useLocale()

  // Use custom hooks
  const assessment = useAssessment({
    sections,
    onComplete,
    skipIntro,
    initialPracticeMode,
    getInterpretation,
    maxScore,
    createResult
  })

  const accessibility = useAccessibility(accessibilityOptions)

  // Get registered words if they exist in translations
  const registeredWords = useMemo(() => {
    try {
      return t.has('registeredWords') ? (t.raw('registeredWords') as string[]) : undefined
    } catch {
      return undefined
    }
  }, [t])

  // Get sample questions if they exist in translations
  const sampleQuestions = useMemo(() => {
    try {
      return t.has('sampleQuestions') ? (t.raw('sampleQuestions') as string[]) : []
    } catch {
      return []
    }
  }, [t])

  // Build section props to pass to each section
  const sectionProps: BaseSectionProps = useMemo(() => ({
    onComplete: (score: number) => {
      if (assessment.currentSection) {
        assessment.handleSectionComplete(assessment.currentSection.id, score)
      }
    },
    onBack: assessment.currentSectionIndex > 0 ? assessment.handleBack : undefined,
    onSkip: assessment.isPracticeMode ? assessment.handleSkip : undefined,
    onSectionJump: assessment.isPracticeMode ? assessment.handleSectionJump : undefined,
    isPracticeMode: assessment.isPracticeMode,
    fontSize: accessibility.fontSize,
    speakText: (text: string) => accessibility.speakText(text, locale),
    sections,
    registeredWords,
    ProgressIndicator: () => (
      <AssessmentProgressIndicator
        currentStep={assessment.currentSection?.id || ''}
        sections={sections}
      />
    ),
    AccessibilityControls: ({ instructions }: { instructions?: string }) => (
      <AccessibilityControls
        instructions={instructions || 'Complete the assessment section'}
        fontSize={accessibility.fontSize}
        onFontSizeChange={accessibility.setFontSize}
        onSpeak={(text: string) => accessibility.speakText(text, locale)}
      />
    )
  }), [
    assessment.currentSection,
    assessment.currentSectionIndex,
    assessment.isPracticeMode,
    assessment.handleSectionComplete,
    assessment.handleBack,
    assessment.handleSkip,
    assessment.handleSectionJump,
    accessibility.fontSize,
    accessibility.setFontSize,
    accessibility.speakText,
    sections,
    registeredWords,
    locale
  ])

  // Show onboarding screen
  if (assessment.currentSectionIndex === -1) {
    return (
      <AssessmentOnboarding
        assessmentTitle={assessmentTitle || t('title')}
        description={t('description')}
        estimatedTime={estimatedTime || (t.has('estimatedTime') ? Number(t('estimatedTime')) : 15)}
        totalQuestions={sections.length}
        sampleQuestions={sampleQuestions}
        onStartAssessment={assessment.handleStartAssessment}
        onPracticeMode={assessment.handlePracticeMode}
        backUrl={backUrl}
        maxScore={maxScore}
        sections={sections.map(s => ({
          id: s.id,
          name: s.name,
          description: s.description || '',
          maxScore: s.maxScore
        }))}
      />
    )
  }

  // Render current section
  if (!assessment.currentSection) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen">
      <AssessmentHeader
        title={assessmentTitle || t('title')}
        onExit={onExit}
      />

      <div className="container mx-auto px-4 pt-8 pb-16">
        {renderSection(assessment.currentSection, sectionProps)}
      </div>
    </div>
  )
}
