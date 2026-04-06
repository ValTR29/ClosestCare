// @ts-nocheck
import { useState } from 'react'
import { SectionProps } from './types'
import { REGISTERED_WORDS } from './constants'
import { AssessmentSectionWrapper, WordMemoryDisplay } from '../shared'

export function MemorySection({
  onComplete,
  onBack,
  onSkip,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator,
  AccessibilityControls
}: SectionProps) {
  const [showWords, setShowWords] = useState(true)
  const [readCount, setReadCount] = useState(0)

  const handleContinue = () => {
    if (readCount < 2) {
      setShowWords(true)
      setReadCount(prev => prev + 1)
    } else {
      onComplete(0) // Memory registration doesn't score, just prepares for delayed recall
    }
  }

  const handleRead = () => {
    if (speakText) {
      speakText(REGISTERED_WORDS.join(', '))
    }
    setShowWords(false)
  }

  // If showing words, always show continue button
  // If words hidden and read count < 1, allow another read
  const showContinueInWrapper = !showWords && readCount >= 1

  return (
    <AssessmentSectionWrapper
      sectionNumber="3/8"
      title="Memory Registration"
      subtitle="Remember these words for later recall"
      onComplete={handleContinue}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={showContinueInWrapper}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      continueLabel={readCount < 1 ? 'Read Again' : 'Continue'}
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      <WordMemoryDisplay
        words={REGISTERED_WORDS}
        showWords={showWords}
        onContinue={showWords ? () => setShowWords(false) : handleRead}
        onSpeak={speakText}
        fontSize={fontSize}
        readCount={readCount}
        maxReads={2}
        continueLabel={showWords ? 'Hide Words' : 'Show Words Again'}
        layout="vertical"
      />

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-amber-800 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
          <strong>Note:</strong> You will be asked to recall these words later in the assessment.
        </p>
      </div>
    </AssessmentSectionWrapper>
  )
}
