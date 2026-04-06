// @ts-nocheck
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SectionProps } from './types'
import { AssessmentProgressIndicator } from '@/components/ui/assessment-progress-indicator'
import { REGISTERED_WORDS } from './constants'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function RecallSection({
  onComplete,
  onBack,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator: CustomProgressIndicator,
  AccessibilityControls: CustomAccessibilityControls,
  registeredWords = REGISTERED_WORDS,
  sections
}: SectionProps) {
  const t = useTranslations('assessments.mmse')
  const [responses, setResponses] = useState({
    word1: '',
    word2: '',
    word3: ''
  })

  const handleSubmit = () => {
    let score = 0

    // Check each word (case-insensitive)
    if (responses.word1.trim().toLowerCase() === registeredWords[0].toLowerCase()) score++
    if (responses.word2.trim().toLowerCase() === registeredWords[1].toLowerCase()) score++
    if (responses.word3.trim().toLowerCase() === registeredWords[2].toLowerCase()) score++

    onComplete(score)
  }

  const isFormComplete = Object.values(responses).every(value => value.trim() !== '')

  const progressText = t('recall.progress', { answered: Object.values(responses).filter(v => v.trim() !== '').length })

  return (
    <div className="max-w-3xl mx-auto">
      {CustomProgressIndicator && <CustomProgressIndicator />}
      {!CustomProgressIndicator && (
        <AssessmentProgressIndicator
          currentStep="recall"
          sections={sections}
        />
      )}

      {CustomAccessibilityControls && (
        <div className="mb-6">
          <CustomAccessibilityControls />
        </div>
      )}

      <AssessmentSectionWrapper
        sectionNumber={t('common.sectionNumber', { current: 4, total: 6 })}
        title={t('recall.title')}
        subtitle={t('recall.subtitle')}
        onComplete={handleSubmit}
        onBack={onBack}
        onSkip={onSkip}
        isFormComplete={isFormComplete}
        isPracticeMode={isPracticeMode}
        fontSize={fontSize}
        showProgressTracker
        progressText={progressText}
        continueLabel={t('common.continue')}
        backLabel={t('common.back')}
        skipLabel={t('common.skip')}
      >
        <div className="space-y-5">
          <QuestionInput
            id="word1"
            label={t('recall.firstWord')}
            value={responses.word1}
            onChange={(value) => setResponses(prev => ({ ...prev, word1: value }))}
            placeholder={t('recall.placeholderFirst')}
            fontSize={fontSize}
            speakText={speakText}
          />

          <QuestionInput
            id="word2"
            label={t('recall.secondWord')}
            value={responses.word2}
            onChange={(value) => setResponses(prev => ({ ...prev, word2: value }))}
            placeholder={t('recall.placeholderSecond')}
            fontSize={fontSize}
            speakText={speakText}
          />

          <QuestionInput
            id="word3"
            label={t('recall.thirdWord')}
            value={responses.word3}
            onChange={(value) => setResponses(prev => ({ ...prev, word3: value }))}
            placeholder={t('recall.placeholderThird')}
            fontSize={fontSize}
            speakText={speakText}
          />
        </div>
      </AssessmentSectionWrapper>
    </div>
  )
}
