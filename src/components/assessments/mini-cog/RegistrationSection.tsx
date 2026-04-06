// @ts-nocheck
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SectionProps } from './types'
import { AssessmentSectionWrapper, WordMemoryDisplay } from '../shared'

export function RegistrationSection({
  onComplete,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  registeredWords = [],
  ProgressIndicator,
  AccessibilityControls,
}: SectionProps) {
  const t = useTranslations('assessments.miniCog.sections.registration')
  const [showWords, setShowWords] = useState(true)
  const [readCount, setReadCount] = useState(0)

  const handleRead = () => {
    if (speakText) {
      speakText(registeredWords.join(', '))
    }
  }

  const handleContinue = () => {
    if (readCount < 1) {
      setShowWords(true)
      setReadCount(prev => prev + 1)
    } else {
      onComplete(0) // Registration doesn't score
    }
  }

  const handleHideWords = () => {
    setShowWords(false)
  }

  const sections = [
    { id: 'registration', name: t('title'), description: t('subtitle') },
    { id: 'clockDrawing', name: 'Clock Drawing', description: 'Draw a clock' },
    { id: 'recall', name: 'Recall', description: 'Remember words' }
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
        sectionNumber="1/3"
        title={t('title')}
        subtitle={t('subtitle')}
        onComplete={handleContinue}
        onSkip={onSkip}
        isFormComplete={true}
        isPracticeMode={isPracticeMode}
        fontSize={fontSize}
        continueLabel={readCount < 1 ? t('continueLabel') : t('nextLabel')}
        sections={sections}
        currentStep="registration"
        onSectionJump={onSectionJump}
      >
      <WordMemoryDisplay
        words={registeredWords}
        showWords={showWords}
        onContinue={showWords ? handleHideWords : handleRead}
        onSpeak={speakText}
        fontSize={fontSize}
        readCount={readCount}
        maxReads={2}
        continueLabel={showWords ? t('hideWordsLabel') : t('readAgainLabel')}
        layout="vertical"
        rememberText={t('rememberText')}
        hiddenText={t('hiddenText')}
        readCountText={t('readCountText')}
        memorizeText={t('memorizeText')}
      />
      </AssessmentSectionWrapper>
    </div>
  )
}
