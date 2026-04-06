// @ts-nocheck
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { RotateCcw } from 'lucide-react'
import { SectionProps } from './types'
import { AssessmentProgressIndicator } from '@/components/ui/assessment-progress-indicator'
import { REGISTERED_WORDS } from './constants'
import { AssessmentSectionWrapper, QuestionInput, WordMemoryDisplay } from '../shared'

export function RegistrationSection({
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
  const [attempt, setAttempt] = useState(1)
  const [responses, setResponses] = useState({
    word1: '',
    word2: '',
    word3: ''
  })
  const [showWords, setShowWords] = useState(true)

  const handleSubmit = () => {
    let score = 0

    // Check each word (case-insensitive)
    if (responses.word1.trim().toLowerCase() === registeredWords[0].toLowerCase()) score++
    if (responses.word2.trim().toLowerCase() === registeredWords[1].toLowerCase()) score++
    if (responses.word3.trim().toLowerCase() === registeredWords[2].toLowerCase()) score++

    // Allow up to 3 attempts if not all correct
    if (score < 3 && attempt < 3) {
      setAttempt(attempt + 1)
      setResponses({ word1: '', word2: '', word3: '' })
      setShowWords(true)
    } else {
      onComplete(score)
    }
  }

  const handleContinue = () => {
    if (showWords) {
      setShowWords(false)
    } else {
      handleSubmit()
    }
  }

  const isFormComplete = Object.values(responses).every(value => value.trim() !== '')

  const progressText = t('registration.progress', { answered: Object.values(responses).filter(v => v.trim() !== '').length })

  return (
    <div className="max-w-3xl mx-auto">
      {CustomProgressIndicator && <CustomProgressIndicator />}
      {!CustomProgressIndicator && (
        <AssessmentProgressIndicator
          currentStep="registration"
          sections={sections}
        />
      )}

      {CustomAccessibilityControls && (
        <div className="mb-6">
          <CustomAccessibilityControls />
        </div>
      )}

      <AssessmentSectionWrapper
        sectionNumber={t('common.sectionNumber', { current: 2, total: 6 })}
        title={t('registration.title')}
        subtitle={t('registration.subtitle', { points: 3, attempt })}
        onComplete={handleContinue}
        onBack={onBack}
        onSkip={onSkip}
        isFormComplete={showWords || isFormComplete}
        isPracticeMode={isPracticeMode}
        fontSize={fontSize}
        showProgressTracker={!showWords}
        progressText={progressText}
        continueLabel={showWords ? t('common.continue') : t('common.submit')}
        backLabel={t('common.back')}
        skipLabel={t('common.skip')}
      >
        {showWords ? (
          <WordMemoryDisplay
            words={registeredWords}
            showWords={showWords}
            onSpeak={speakText}
            fontSize={fontSize}
            continueLabel={t('common.continue')}
            layout="vertical"
            rememberText={t('registration.rememberText')}
            memorizeText={t('registration.memorizeText')}
            hiddenText={t('registration.hiddenText')}
            readCountText={t('registration.readCountText')}
          />
        ) : (
          <>
            <div className="space-y-5">
              <QuestionInput
                id="word1"
                label={t('registration.firstWord')}
                value={responses.word1}
                onChange={(value) => setResponses(prev => ({ ...prev, word1: value }))}
                placeholder={t('registration.placeholderFirst')}
                fontSize={fontSize}
                speakText={speakText}
              />

              <QuestionInput
                id="word2"
                label={t('registration.secondWord')}
                value={responses.word2}
                onChange={(value) => setResponses(prev => ({ ...prev, word2: value }))}
                placeholder={t('registration.placeholderSecond')}
                fontSize={fontSize}
                speakText={speakText}
              />

              <QuestionInput
                id="word3"
                label={t('registration.thirdWord')}
                value={responses.word3}
                onChange={(value) => setResponses(prev => ({ ...prev, word3: value }))}
                placeholder={t('registration.placeholderThird')}
                fontSize={fontSize}
                speakText={speakText}
              />

              {attempt > 1 && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <RotateCcw className="h-4 w-4" />
                    <p style={{ fontSize: `${fontSize * 0.78}px` }}>
                      {t('registration.attemptMessage', { attempt })}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </AssessmentSectionWrapper>
    </div>
  )
}
