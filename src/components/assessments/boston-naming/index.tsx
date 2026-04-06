// @ts-nocheck
'use client'
// @ts-nocheck

import {useEffect, useRef, useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {ArrowLeft, ArrowRight, Lightbulb, SkipForward, Volume2} from 'lucide-react'
import {BostonNamingProps, BostonNamingResult, ItemResponse} from './types'
import {MAX_SCORE, NAMING_ITEMS} from './constants'
import {AssessmentOnboarding} from '../assessment-onboarding'
import {AssessmentHeader} from '../shared/AssessmentHeader'
import {AssessmentProgressIndicator} from '@/components/ui/assessment-progress-indicator'
import {AccessibilityControls} from '../shared/AccessibilityControls'
import {InstructionBox} from '@/components/ui/instruction-box'
import {useTranslations} from 'next-intl'

export function BostonNamingTest({
  onComplete,
  onExit,
  skipIntro = false,
  isPracticeMode: initialPracticeMode = false,
  assessmentTitle
}: BostonNamingProps) {
  const t = useTranslations('assessments.bostonNaming')
  const tCommon = useTranslations('common')
  const [currentItemIndex, setCurrentItemIndex] = useState(skipIntro ? 0 : -1)
  const [responses, setResponses] = useState<ItemResponse[]>([])
  const [currentResponse, setCurrentResponse] = useState('')
  const [cueLevel, setCueLevel] = useState<'none' | 'semantic' | 'phonemic'>('none')
  const [fontSize, setFontSize] = useState(18)
  const [isPracticeMode, setIsPracticeMode] = useState(initialPracticeMode)
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null)

  const title = assessmentTitle || t('title')

  // Create sections for progress indicator
  const SECTIONS = NAMING_ITEMS.map((item, index) => ({
    id: item.id,
    name: `${t('itemLabel')} ${index + 1}`,
    description: t('cardDescription'),
    maxScore: 1
  }))

  // Scroll to top when item changes
  useEffect(() => {
    if (currentItemIndex >= 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentItemIndex])

  useEffect(() => {
    return () => {
      if (speechSynthRef.current) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const speakText = (text: string) => {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    speechSynthRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  const handleStartAssessment = () => {
    setIsPracticeMode(false)
    setCurrentItemIndex(0)
  }

  const handlePracticeMode = () => {
    setIsPracticeMode(true)
    setCurrentItemIndex(0)
  }

  const handleSubmitResponse = () => {
    const currentItem = NAMING_ITEMS[currentItemIndex]
    const isCorrect = currentItem.alternativeNames.some(
      name => name.toLowerCase() === currentResponse.toLowerCase().trim()
    )

    // Scoring: 1 point for spontaneous or semantic cue, 0 for phonemic cue
    const score = isCorrect && cueLevel !== 'phonemic' ? 1 : 0

    const response: ItemResponse = {
      itemId: currentItem.id,
      response: currentResponse,
      correct: isCorrect,
      cueUsed: cueLevel,
      score
    }

    setResponses(prev => [...prev, response])
    setCurrentResponse('')
    setCueLevel('none')

    if (currentItemIndex < NAMING_ITEMS.length - 1) {
      setCurrentItemIndex(prev => prev + 1)
    } else {
      // Complete assessment
      const allResponses = [...responses, response]
      const totalScore = allResponses.reduce((sum, r) => sum + r.score, 0)
      const spontaneousCorrect = allResponses.filter(r => r.correct && r.cueUsed === 'none').length
      const semanticCueCorrect = allResponses.filter(r => r.correct && r.cueUsed === 'semantic').length
      const phonemicCueCorrect = allResponses.filter(r => r.correct && r.cueUsed === 'phonemic').length

      const result: BostonNamingResult = {
        sections: {
          items: totalScore
        },
        totalScore,
        maxScore: MAX_SCORE,
        spontaneousCorrect,
        semanticCueCorrect,
        phonemicCueCorrect,
        interpretation: getInterpretation(totalScore)
      }

      onComplete(result)
    }
  }

  const handleSemanticCue = () => {
    setCueLevel('semantic')
  }

  const handlePhonemicCue = () => {
    setCueLevel('phonemic')
  }

  const handleSkip = () => {
    handleSubmitResponse()
  }

  const getInterpretation = (score: number): string => {
    const percentage = (score / MAX_SCORE) * 100
    if (percentage >= 90) return 'Normal naming ability'
    if (percentage >= 75) return 'Mild naming difficulty'
    if (percentage >= 50) return 'Moderate naming difficulty'
    return 'Significant naming impairment'
  }

  const AccessibilityControlsWrapper = ({ instructions }: { instructions?: string }) => {
    return (
      <AccessibilityControls
        instructions={instructions}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        onSpeak={speakText}
      />
    )
  }

  const handleItemJump = (itemId: string) => {
    if (!SECTIONS) return
    const index = SECTIONS.findIndex(s => s.id === itemId)
    if (index !== -1) {
      setCurrentItemIndex(index)
      setCurrentResponse('')
      setCueLevel('none')
    }
  }

  const ProgressIndicator = () => {
    if (currentItemIndex < 0 || !SECTIONS) return null

    return (
      <AssessmentProgressIndicator
        currentStep={SECTIONS[currentItemIndex]?.id || ''}
        sections={SECTIONS}
      />
    )
  }

  // Show onboarding
  if (currentItemIndex === -1) {
    return (
      <AssessmentOnboarding
        assessmentTitle={title}
        description={t('description')}
        estimatedTime={15}
        totalQuestions={NAMING_ITEMS.length}
        sampleQuestions={t.raw('sampleQuestions') as string[]}
        onStartAssessment={handleStartAssessment}
        onPracticeMode={handlePracticeMode}
        backUrl="/assessment"
        maxScore={MAX_SCORE}
        sections={SECTIONS.map(s => ({
          id: s.id,
          name: s.name,
          description: s.description,
          maxScore: s.maxScore
        }))}
        aboutContent={
          <div className="space-y-4 text-gray-700">
            <p>
              {t('about.intro')}
            </p>
            <p>
              <strong>{t('about.whatToExpect')}</strong> {t('about.whatToExpectText', { count: NAMING_ITEMS.length })}
            </p>
            <p>
              <strong>{t('about.cuesAvailable')}</strong> {t('about.cuesAvailableText')}
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>{t('about.semanticCueInfo')}</strong></li>
              <li><strong>{t('about.phonemicCueInfo')}</strong></li>
            </ul>
            <p>
              <strong>{t('about.scoringInfo')}</strong> {t('about.scoringText')}
            </p>
            <p>
              <strong>{t('about.clinicalRelevance')}</strong> {t('about.clinicalRelevanceText')}
            </p>
          </div>
        }
      />
    )
  }

  const currentItem = NAMING_ITEMS[currentItemIndex]

  const containerStyle = {
    fontSize: `${fontSize}px`,
    '--font-size-multiplier': fontSize / 18
  } as React.CSSProperties

  return (
    <div className="min-h-screen">
      <AssessmentHeader
        title={title}
        onExit={onExit || (() => {})}
      />

      <div className="container mx-auto px-4 pt-8 pb-16">
        <div className="mb-6">
          <ProgressIndicator />
        </div>

        <div className="max-w-3xl mx-auto" style={containerStyle}>
          <div className="relative">
              <AccessibilityControlsWrapper />
            <Card className="border-gray-200">
              <CardHeader className="border-b border-gray-100 px-8 py-4">
                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 text-gray-700 rounded-lg w-12 h-12 flex items-center justify-center font-medium flex-shrink-0" style={{ fontSize: `${fontSize * 0.78}px` }}>
                    {currentItemIndex + 1}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-gray-900 font-semibold mb-1" style={{ fontSize: `${fontSize * 1.11}px` }}>
                      {t('cardTitle')}
                    </CardTitle>
                    <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
                      {t('cardDescription')}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 px-8 py-4">
                {/* Image Display */}
                <img
                    src={currentItem.imagePath}
                    alt="Object to name"
                    className="max-w-full max-h-full rounded-lg"
                />

                {/* Response Input */}
                <div className="space-y-3">
                  <Input
                    value={currentResponse}
                    onChange={(e) => setCurrentResponse(e.target.value)}
                    placeholder={t('placeholder')}
                    className="p-4 text-lg border-gray-300"
                    style={{ fontSize: `${fontSize}px` }}
                    onKeyPress={(e) => e.key === 'Enter' && currentResponse.trim() && handleSubmitResponse()}
                    autoFocus
                  />

                  {/* Cue Buttons */}
                  {cueLevel === 'none' && (
                    <div className="flex gap-3">
                      <Button
                        onClick={handleSemanticCue}
                        variant="outline"
                        className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
                        style={{ fontSize: `${fontSize * 0.89}px` }}
                      >
                        <Lightbulb className="w-4 h-4 mr-2" />
                        {t('semanticCue')}
                      </Button>
                      <Button
                        onClick={handlePhonemicCue}
                        variant="outline"
                        className="flex-1 border-blue-300 text-blue-700 hover:bg-blue-50"
                        style={{ fontSize: `${fontSize * 0.89}px` }}
                      >
                        <Volume2 className="w-4 h-4 mr-2" />
                        {t('phonemicCue')}
                      </Button>
                    </div>
                  )}

                  {/* Show Cues */}
                  {cueLevel === 'semantic' && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                      <p className="text-blue-700 font-medium" style={{ fontSize: `${fontSize * 0.89}px` }}>
                        <Lightbulb className="w-4 h-4 inline mr-2" />
                        {t('semanticCueLabel')} {t(`items.${currentItem.id}.semanticCue`)}
                      </p>
                    </div>
                  )}

                  {cueLevel === 'phonemic' && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                      <p className="text-blue-700 font-medium" style={{ fontSize: `${fontSize * 0.89}px` }}>
                        <Volume2 className="w-4 h-4 inline mr-2" />
                        {t('phonemicCueLabel')} {t(`items.${currentItem.id}.phonemicCue`)}
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-700 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
                    {t('scoringNote')}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {currentItemIndex > 0 && (
                    <Button
                      onClick={() => setCurrentItemIndex(prev => prev - 1)}
                      variant="outline"
                      className="py-5 font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                      size="lg"
                      style={{ fontSize: `${fontSize * 0.78}px` }}
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      <span>{tCommon('back')}</span>
                    </Button>
                  )}

                  <Button
                    onClick={handleSubmitResponse}
                    disabled={!currentResponse.trim() && !isPracticeMode}
                    className={`flex-1 py-5 font-medium transition-all ${
                      currentResponse.trim() || isPracticeMode
                        ? 'bg-gray-900 hover:bg-gray-800 text-white shadow-sm'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    size="lg"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    <span>{currentItemIndex === NAMING_ITEMS.length - 1 ? tCommon('complete') : tCommon('next')}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  {isPracticeMode && (
                    <Button
                      onClick={handleSkip}
                      variant="outline"
                      className="py-5 font-medium border-gray-300 text-gray-600 hover:bg-gray-50"
                      size="lg"
                      style={{ fontSize: `${fontSize * 0.78}px` }}
                    >
                      <span>{tCommon('skip')}</span>
                      <SkipForward className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>

                {isPracticeMode && (
                  <p className="text-center text-gray-500 mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
                    {t('practiceModeNote')}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Re-export types and constants for convenience
export type { BostonNamingResult, BostonNamingProps } from './types'
export { MAX_SCORE } from './constants'
