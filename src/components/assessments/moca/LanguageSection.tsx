// @ts-nocheck
import {useState} from 'react'
import {Button}from '@/components/ui/button'
import {Input}from '@/components/ui/input'
import {Label}from '@/components/ui/label'
import {Textarea}from '@/components/ui/textarea'
import {Volume2}from 'lucide-react'
import {SectionProps}from './types'
import {AssessmentSectionWrapper}from '../shared'

export function LanguageSection({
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
    sentence1: '',
    sentence2: '',
    fluency: ''
  })

  const handleSubmit = () => {
    let score = 0

    const correctSentence1 = 'I only know that John is the one to help today'
    if (responses.sentence1.toLowerCase().trim() === correctSentence1.toLowerCase()) score++

    const correctSentence2 = 'The cat always hid under the couch when dogs were in the room'
    if (responses.sentence2.toLowerCase().trim() === correctSentence2.toLowerCase()) score++

    const fluencyWords = responses.fluency.split(/[\s,]+/).filter(word => word.trim() !== '')
    if (fluencyWords.length >= 11) score++

    onComplete(score)
  }

  const isFormComplete =
    responses.sentence1.trim() !== '' &&
    responses.sentence2.trim() !== '' &&
    responses.fluency.trim() !== ''

  const answeredCount = Object.values(responses).filter(value => value.trim() !== '').length
  const progressText = `Progress: ${answeredCount} of 3 answered`
  const fluencyWords = responses.fluency.split(/[\s,]+/).filter(word => word.trim() !== '')

  return (
    <AssessmentSectionWrapper
      sectionNumber="5/8"
      title="Language"
      subtitle="Sentence repetition and verbal fluency (3 points)"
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
              htmlFor="sentence1"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              1. Repeat this sentence exactly
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText('I only know that John is the one to help today')}
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 font-medium text-center" style={{fontSize: `${fontSize * 0.89}px`}}>
              &quot;I only know that John is the one to help today.&quot;
            </p>
            <p className="text-gray-600 text-xs text-center mt-2" style={{fontSize: `${fontSize * 0.67}px`}}>
              Repeat exactly as read – only one attempt
            </p>
          </div>
          <Input
            id="sentence1"
            value={responses.sentence1}
            onChange={(e) => setResponses(prev => ({...prev, sentence1: e.target.value }))}
            placeholder="Type the sentence exactly as you heard it"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="sentence2"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              2. Repeat this sentence exactly
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => speakText('The cat always hid under the couch when dogs were in the room')}
                className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Volume2 className="w-3.5 h-3.5 mr-1"/>
                Listen
              </Button>
            )}
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 font-medium text-center" style={{fontSize: `${fontSize * 0.89}px`}}>
              &quot;The cat always hid under the couch when dogs were in the room.&quot;
            </p>
            <p className="text-gray-600 text-xs text-center mt-2" style={{fontSize: `${fontSize * 0.67}px`}}>
              Repeat exactly as read – only one attempt
            </p>
          </div>
          <Input
            id="sentence2"
            value={responses.sentence2}
            onChange={(e) => setResponses(prev => ({...prev, sentence2: e.target.value }))}
            placeholder="Type the sentence exactly as you heard it"
            className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="fluency"
              className="font-medium text-gray-900"
              style={{fontSize: `${fontSize * 0.89}px`}}
            >
              3. Name as many words beginning with the letter &quot;F&quot; in one minute
            </Label>
            {speakText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  speakText('Say as many words as you can that start with the letter F in one minute.')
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
              List words that begin with the letter &quot;F&quot; (no names or numbers)
            </p>
            <p className="text-gray-600 text-xs" style={{fontSize: `${fontSize * 0.67}px`}}>
              You need at least 11 words to score a point
            </p>
          </div>
          <Textarea
            id="fluency"
            value={responses.fluency}
            onChange={(e) => setResponses(prev => ({...prev, fluency: e.target.value }))}
            placeholder="Type words separated by commas or spaces (e.g., fast, fun, friend...)"
            className="p-3 border-gray-300 min-h-[100px] focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
            style={{fontSize: `${fontSize}px`}}
          />
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600" style={{fontSize: `${fontSize * 0.78}px`}}>
              Word count: {fluencyWords.length}
            </p>
            <p
              className={`text-sm font-medium ${
                fluencyWords.length >= 11 ? 'text-green-600' : 'text-gray-500'
              }`}
              style={{fontSize: `${fontSize * 0.78}px`}}
            >
              {fluencyWords.length >= 11 ? '✓ Goal reached (11+)' : `${Math.max(0, 11 - fluencyWords.length)} more needed`}
            </p>
          </div>
        </div>
      </div>
    </AssessmentSectionWrapper>
  )
}
