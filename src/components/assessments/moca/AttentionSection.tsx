// @ts-nocheck
import {useState} from 'react'
import {Button}from '@/components/ui/button'
import {Input}from '@/components/ui/input'
import {Label}from '@/components/ui/label'
import {Volume2}from 'lucide-react'
import {SectionProps}from './types'
import {AssessmentSectionWrapper}from '../shared'

export function AttentionSection({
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
    digitForward: '',
    digitBackward: '',
    vigilance: '',
    serial7s: ''
  })

  const handleSubmit = () => {
    let score = 0

    if (responses.digitForward.replace(/\s/g, '') === '21854') score++
    if (responses.digitBackward.replace(/\s/g, '') === '742') score++
    if (responses.vigilance.trim() !== '') score++

    const serial7Answers = responses.serial7s.split(',').map(s => s.trim())
    const correctAnswers = ['93', '86', '79', '72', '65']
    let serial7Score = 0
    serial7Answers.forEach((answer, index) => {
      if (answer === correctAnswers[index]) serial7Score++
    })
    score += Math.min(serial7Score, 3)

    onComplete(score)
  }

  const isFormComplete =
    responses.digitForward.trim() !== '' &&
    responses.digitBackward.trim() !== '' &&
    responses.vigilance.trim() !== '' &&
    responses.serial7s.trim() !== ''

  const answeredCount = Object.values(responses).filter(value => value.trim() !== '').length
  const progressText = `Progress: ${answeredCount} of 4 answered`

  return (
    <AssessmentSectionWrapper
      sectionNumber="4/8"
      title="Attention"
      subtitle="Focus and concentration tasks (6 points)"
      onComplete={handleSubmit}
      onBack={onBack}
      onSkip={onSkip}
      isFormComplete={isFormComplete}
      isPracticeMode={isPracticeMode}
      fontSize={fontSize}
      showProgressTracker
      progressText={progressText}
      ProgressIndicator={ProgressIndicator}
      AccessibilityControls={AccessibilityControls}
    >

      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="digitForward"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              1. Repeat these digits forward: 2 1 8 5 4
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText('2, 1, 8, 5, 4')}
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 text-sm mb-2" style={{fontSize: `${fontSize * 0.78}px`}}>
              Listen carefully and type the digits in the same order
            </p>
          </div>
          <Input
            id="digitForward"
            value={responses.digitForward}
            onChange={(e) => setResponses(prev => ({...prev, digitForward: e.target.value }))}
            placeholder="Enter digits (e.g., 2 1 8 5 4)"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="digitBackward"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              2. Repeat these digits backward: 7 4 2
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText('7, 4, 2')}
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 text-sm mb-2" style={{fontSize: `${fontSize * 0.78}px`}}>
              Listen carefully and type the digits in reverse order
            </p>
          </div>
          <Input
            id="digitBackward"
            value={responses.digitBackward}
            onChange={(e) => setResponses(prev => ({...prev, digitBackward: e.target.value }))}
            placeholder="Enter digits backward (e.g., 2 4 7)"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="vigilance"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              3. Tap when you hear the letter A
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  speakText('F B A C M N A A J K L B A F A K D E A A A J A M O F A A B')
                }
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 text-sm mb-2" style={{fontSize: `${fontSize * 0.78}px`}}>
              Sequence: F B A C M N A A J K L B A F A K D E A A A J A M O F A A B
            </p>
            <p className="text-gray-600 text-xs" style={{fontSize: `${fontSize * 0.67}px`}}>
              Type how many times you heard the letter A
            </p>
          </div>
          <Input
            id="vigilance"
            value={responses.vigilance}
            onChange={(e) => setResponses(prev => ({...prev, vigilance: e.target.value }))}
            placeholder="Enter count"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="serial7s"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              4. Subtract 7 from 100, then keep subtracting 7
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText('Start at one hundred and keep subtracting seven.')}
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 text-sm mb-2" style={{fontSize: `${fontSize * 0.78}px`}}>
              Example: 100, 93, 86, 79...
            </p>
            <p className="text-gray-600 text-xs" style={{fontSize: `${fontSize * 0.67}px`}}>
              Enter each answer separated by commas
            </p>
          </div>
          <Input
            id="serial7s"
            value={responses.serial7s}
            onChange={(e) => setResponses(prev => ({...prev, serial7s: e.target.value }))}
            placeholder="e.g., 93, 86, 79, 72, 65"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>
      </div>
    </AssessmentSectionWrapper>
  )
}
