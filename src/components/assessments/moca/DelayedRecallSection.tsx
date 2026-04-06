// @ts-nocheck
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SectionProps } from './types'
import { REGISTERED_WORDS } from './constants'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function DelayedRecallSection({
  onComplete,
  onBack,
  onSkip,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator,
  AccessibilityControls
}: SectionProps) {
  const [responses, setResponses] = useState({
    word1: '',
    word2: '',
    word3: '',
    word4: '',
    word5: ''
  })

  const [showCues, setShowCues] = useState(false)

  const handleSubmit = () => {
    let score = 0
    const responseValues = Object.values(responses)

    // Check each registered word against responses
    REGISTERED_WORDS.forEach((word) => {
      if (responseValues.some(response =>
        response.toLowerCase().trim() === word.toLowerCase()
      )) {
        score++
      }
    })

    onComplete(score)
  }

  const filledCount = Object.values(responses).filter(r => r.trim() !== '').length
  const progressText = `Recalled: ${filledCount} of 5 words`

  return (
    <AssessmentSectionWrapper
      sectionNumber="7/8"
      title="Delayed Recall"
      subtitle="Remember the words from earlier (5 points)"
      onComplete={handleSubmit}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={filledCount > 0}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      showProgressTracker
      progressText={progressText}
      continueLabel="Continue"
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      {/*<div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">*/}
      {/*  <div className="text-center mb-4">*/}
      {/*    <p className="text-gray-700 font-medium mb-2" style={{ fontSize: `${fontSize * 0.89}px` }}>*/}
      {/*      Recall the 5 words from the beginning*/}
      {/*    </p>*/}
      {/*    <p className="text-gray-600 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>*/}
      {/*      Type the words in any order. Try to recall without looking at cues.*/}
      {/*    </p>*/}
      {/*  </div>*/}
      {/*</div>*/}

      <div className="space-y-5">
        {Object.keys(responses).map((key, index) => (
          <QuestionInput
            key={key}
            id={key}
            label={`Word ${index + 1}:`}
            value={responses[key as keyof typeof responses]}
            onChange={(value) => setResponses(prev => ({ ...prev, [key]: value }))}
            placeholder={`Enter word ${index + 1}`}
            fontSize={fontSize}
            speakText={speakText}
          />
        ))}
      </div>

      {!showCues && (
        <div className="mt-6">
          <Button
            onClick={() => setShowCues(true)}
            variant="outline"
            className="w-full border-blue-300 text-blue-700 hover:bg-blue-50"
            style={{ fontSize: `${fontSize * 0.89}px` }}
          >
            Show Category Cues (for words you cannot recall)
          </Button>
        </div>
      )}

      {showCues && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-6">
          <p className="text-amber-800 font-medium mb-2" style={{ fontSize: `${fontSize * 0.89}px` }}>
            Category Cues:
          </p>
          <ul className="text-amber-700 text-sm space-y-1" style={{ fontSize: `${fontSize * 0.78}px` }}>
            <li>• Face, Velvet, Church, Daisy, Red</li>
          </ul>
          <p className="text-amber-800 text-xs mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
            Note: Words recalled with cues do not earn points.
          </p>
        </div>
      )}
    </AssessmentSectionWrapper>
  )
}
