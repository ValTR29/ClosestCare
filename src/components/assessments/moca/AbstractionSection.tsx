// @ts-nocheck
import { useState } from 'react'
import { SectionProps } from './types'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function AbstractionSection({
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
    pair1: '',
    pair2: ''
  })

  const handleSubmit = () => {
    let score = 0

    // Train - Bicycle (accept: means of transportation, means of travelling, etc.)
    const pair1Lower = responses.pair1.toLowerCase()
    if (
      pair1Lower.includes('transport') ||
      pair1Lower.includes('travel') ||
      pair1Lower.includes('vehicle') ||
      pair1Lower.includes('movement')
    ) {
      score++
    }

    // Watch - Ruler (accept: measuring instruments, tools for measuring, etc.)
    const pair2Lower = responses.pair2.toLowerCase()
    if (
      pair2Lower.includes('measur') ||
      pair2Lower.includes('instrument') ||
      pair2Lower.includes('tool')
    ) {
      score++
    }

    onComplete(score)
  }

  const isFormComplete = responses.pair1.trim() !== '' && responses.pair2.trim() !== ''
  const progressText = `Completed: ${Object.values(responses).filter(r => r.trim() !== '').length} of 2 pairs`

  return (
    <AssessmentSectionWrapper
      sectionNumber="6/8"
      title="Abstraction"
      subtitle="Find similarities between word pairs (2 points)"
      onComplete={handleSubmit}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={isFormComplete}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      showProgressTracker
      progressText={progressText}
      continueLabel="Continue"
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      {/*<div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">*/}
      {/*  <p className="text-blue-900 font-semibold text-center" style={{ fontSize: `${fontSize * 1.11}px` }}>*/}
      {/*    Find the similarity between each pair of items*/}
      {/*  </p>*/}
      {/*  <p className="text-blue-700 text-center mt-2" style={{ fontSize: `${fontSize * 0.89}px` }}>*/}
      {/*    Think about what category or characteristic they share*/}
      {/*  </p>*/}
      {/*</div>*/}

      <div className="space-y-6">
        <QuestionInput
          id="pair1"
          label="1. What do a TRAIN and a BICYCLE have in common?"
          value={responses.pair1}
          onChange={(value) => setResponses(prev => ({ ...prev, pair1: value }))}
          placeholder="e.g., means of transportation"
          fontSize={fontSize}
          speakText={speakText}
          hint="Think about what they are both used for"
        />

        <QuestionInput
          id="pair2"
          label="2. What do a WATCH and a RULER have in common?"
          value={responses.pair2}
          onChange={(value) => setResponses(prev => ({ ...prev, pair2: value }))}
          placeholder="e.g., measuring instruments"
          fontSize={fontSize}
          speakText={speakText}
          hint="Think about what function they both serve"
        />
      </div>
    </AssessmentSectionWrapper>
  )
}
