// @ts-nocheck
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SectionProps } from './types'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function RecallSection({
  onComplete,
  onBack,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  registeredWords = [],
  ProgressIndicator,
  AccessibilityControls,
}: SectionProps) {
  const t = useTranslations('assessments.miniCog.sections.recall')
  const [responses, setResponses] = useState({
    word1: '',
    word2: '',
    word3: ''
  })

  const handleSubmit = () => {
    let score = 0
    const responseValues = Object.values(responses)

    // Check each registered word against responses
    registeredWords.forEach((word) => {
      if (responseValues.some(response =>
        response.toLowerCase().trim() === word.toLowerCase()
      )) {
        score++
      }
    })

    onComplete(score)
  }

  const filledCount = Object.values(responses).filter(r => r.trim() !== '').length
  const progressText = t('progressText', { filled: filledCount, total: 3 })

  const sections = [
    { id: 'registration', name: 'Registration', description: 'Remember words' },
    { id: 'clockDrawing', name: 'Clock Drawing', description: 'Draw a clock' },
    { id: 'recall', name: t('title'), description: t('subtitle') }
  ]

  return (
    <div className="max-w-3xl mx-auto">
      {ProgressIndicator && <ProgressIndicator />}

      {AccessibilityControls && (
        <div className="mb-6">
          <AccessibilityControls />
        </div>
      )}

      <AssessmentSectionWrapper
        sectionNumber="3/3"
        title={t('title')}
        subtitle={t('subtitle')}
        onComplete={handleSubmit}
        onBack={onBack}
        onSkip={onSkip}
        isFormComplete={filledCount > 0}
        isPracticeMode={isPracticeMode}
        fontSize={fontSize}
        showProgressTracker
        progressText={progressText}
        continueLabel={t('continueLabel')}
        sections={sections}
        currentStep="recall"
        onSectionJump={onSectionJump}
      >
      <div className="space-y-5">
        <QuestionInput
          id="word1"
          label={`${t('firstWord')} ${t('wordLabel')}`}
          value={responses.word1}
          onChange={(value) => setResponses(prev => ({ ...prev, word1: value }))}
          placeholder={t('placeholders.word1')}
          fontSize={fontSize}
        />

        <QuestionInput
          id="word2"
          label={`${t('secondWord')} ${t('wordLabel')}`}
          value={responses.word2}
          onChange={(value) => setResponses(prev => ({ ...prev, word2: value }))}
          placeholder={t('placeholders.word2')}
          fontSize={fontSize}
        />

        <QuestionInput
          id="word3"
          label={`${t('thirdWord')} ${t('wordLabel')}`}
          value={responses.word3}
          onChange={(value) => setResponses(prev => ({ ...prev, word3: value }))}
          placeholder={t('placeholders.word3')}
          fontSize={fontSize}
        />
      </div>
      </AssessmentSectionWrapper>
    </div>
  )
}
