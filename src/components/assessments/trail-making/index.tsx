// @ts-nocheck
'use client'
// @ts-nocheck

import {useEffect, useRef, useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Badge} from '@/components/ui/badge'
import {ArrowRight, CheckCircle, Timer} from 'lucide-react'
import {Circle, PartResult, PathPoint, Phase, TrailMakingProps, TrailMakingResult} from './types'
import {CIRCLE_RADIUS, MARGIN, MAX_SCORE, MIN_DISTANCE, PART_A_SEQUENCE, PART_B_SEQUENCE} from './constants'
import {AssessmentOnboarding} from '../assessment-onboarding'
import {AssessmentHeader} from '../shared/AssessmentHeader'
import {AssessmentProgressIndicator} from '@/components/ui/assessment-progress-indicator'
import {AccessibilityControls} from '../shared/AccessibilityControls'
import {InstructionBox} from '@/components/ui/instruction-box'
import {TrailCanvas} from './TrailCanvas'
import {useTranslations} from 'next-intl'

export function TrailMakingTest({
  onComplete,
  onExit,
  skipIntro = false,
  isPracticeMode: initialPracticeMode = false,
  assessmentTitle
}: TrailMakingProps) {
  const t = useTranslations('assessments.trailMaking')
  const title = assessmentTitle || t('title')

  // Create sections with translations
  const SECTIONS_TRANSLATED = [
    {
      id: 'part-a',
      name: t('sections.partA.name'),
      description: t('sections.partA.description'),
      maxScore: 1
    },
    {
      id: 'part-b',
      name: t('sections.partB.name'),
      description: t('sections.partB.description'),
      maxScore: 1
    }
  ]

  const [phase, setPhase] = useState<Phase>(skipIntro ? 'part-a' : 'intro')
  const [isPracticeMode, setIsPracticeMode] = useState(initialPracticeMode)
  const [circles, setCircles] = useState<Circle[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [startTime, setStartTime] = useState<number>(0)
  const [errors, setErrors] = useState(0)
  const [path, setPath] = useState<PathPoint[]>([])
  const [partAResult, setPartAResult] = useState<PartResult | null>(null)
  const [fontSize, setFontSize] = useState(18)
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Scroll to top when phase changes
  useEffect(() => {
    if (phase !== 'intro') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [phase])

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

  const generateCirclePositions = (sequence: string[]): Circle[] => {
    const width = 800
    const height = 500

    // Always use randomized positions - no circular layout
    const positions: Circle[] = []

    for (let i = 0; i < sequence.length; i++) {
      let x, y
      let attempts = 0
      const maxAttempts = 100

      do {
        x = MARGIN + Math.random() * (width - 2 * MARGIN)
        y = MARGIN + Math.random() * (height - 2 * MARGIN)
        attempts++
      } while (
        attempts < maxAttempts &&
        positions.some(pos => {
          const dx = pos.x - x
          const dy = pos.y - y
          return Math.sqrt(dx * dx + dy * dy) < MIN_DISTANCE
        })
      )

      positions.push({
        id: sequence[i],
        x,
        y,
        label: sequence[i],
        connected: false,
        isNext: i === 0
      })
    }

    return positions
  }

  const handleStartAssessment = () => {
    setIsPracticeMode(false)
    startPart('part-a')
  }

  const handlePracticeMode = () => {
    setIsPracticeMode(true)
    startPart('part-a')
  }

  const startPart = (part: 'part-a' | 'part-b') => {
    const sequence = part === 'part-a' ? PART_A_SEQUENCE : PART_B_SEQUENCE
    const newCircles = generateCirclePositions(sequence)

    setCircles(newCircles)
    setCurrentIndex(0)
    setErrors(0)
    setPath([])
    setStartTime(Date.now())
    setPhase(part)
  }

  const handleCircleClick = (x: number, y: number) => {
    const targetCircle = circles.find(circle => circle.isNext)
    if (!targetCircle) return

    const dx = targetCircle.x - x
    const dy = targetCircle.y - y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance <= CIRCLE_RADIUS + 5) {
      // Correct click
      const newPath = [...path, { x: targetCircle.x, y: targetCircle.y, timestamp: Date.now() }]
      setPath(newPath)

      const newCircles = circles.map(circle => ({
        ...circle,
        connected: circle.id === targetCircle.id ? true : circle.connected,
        isNext: false
      }))

      const nextIndex = currentIndex + 1
      if (nextIndex < circles.length) {
        newCircles[nextIndex].isNext = true
        setCurrentIndex(nextIndex)
        setCircles(newCircles)
      } else {
        // Part complete
        const completionTime = Date.now() - startTime
        const result: PartResult = {
          completionTime,
          errors,
          path: newPath,
          completed: true
        }

        if (phase === 'part-a') {
          setPartAResult(result)
          setPhase('part-a-complete')
        } else {
          // Part B complete - finish assessment
          completeAssessment(result)
        }
      }
    } else {
      // Error - clicked wrong location
      setErrors(errors + 1)
    }
  }

  const completeAssessment = (partBResult: PartResult) => {
    if (!partAResult) return

    const totalTime = partAResult.completionTime + partBResult.completionTime
    const totalErrors = partAResult.errors + partBResult.errors
    const bMinusA = partBResult.completionTime - partAResult.completionTime

    // Calculate scores (1 point per part for completion)
    const partAScore = partAResult.completed ? 1 : 0
    const partBScore = partBResult.completed ? 1 : 0
    const totalScore = partAScore + partBScore

    // Interpretation based on completion times
    const partATime = partAResult.completionTime / 1000
    const partBTime = partBResult.completionTime / 1000

    let interpretation = ''
    if (partATime <= 30 && partBTime <= 75) {
      interpretation = t('interpretations.excellent')
    } else if (partATime <= 40 && partBTime <= 120) {
      interpretation = t('interpretations.good')
    } else if (partATime <= 50 && partBTime <= 180) {
      interpretation = t('interpretations.average')
    } else if (partATime <= 70 && partBTime <= 300) {
      interpretation = t('interpretations.belowAverage')
    } else {
      interpretation = t('interpretations.significant')
    }

    const result: TrailMakingResult = {
      partA: partAResult,
      partB: partBResult,
      totalTime,
      totalErrors,
      bMinusA,
      interpretation,
      maxScore: MAX_SCORE,
      totalScore
    }

    setPhase('complete')
    onComplete(result)
  }

  const handleSectionJump = (sectionId: string) => {
    if (!isPracticeMode) return
    if (sectionId === 'part-a') {
      startPart('part-a')
    } else if (sectionId === 'part-b') {
      startPart('part-b')
    }
  }

  const ProgressIndicator = () => {
    if (phase === 'intro') return null

    const currentStep = phase === 'part-a' || phase === 'part-a-complete' ? 'part-a' : 'part-b'

    return (
      <AssessmentProgressIndicator
        currentStep={currentStep}
        sections={SECTIONS_TRANSLATED}
      />
    )
  }

  const AccessibilityControlsWrapper = () => {
    return (
      <AccessibilityControls
        instructions={t('accessibilityInstruction')}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        onSpeak={speakText}
      />
    )
  }

  // Show onboarding
  if (phase === 'intro') {
    return (
      <AssessmentOnboarding
        assessmentTitle={title}
        description={t('onboardingDescription')}
        estimatedTime={10}
        totalQuestions={SECTIONS_TRANSLATED.length}
        sampleQuestions={t.raw('onboardingSampleQuestions') as string[]}
        onStartAssessment={handleStartAssessment}
        onPracticeMode={handlePracticeMode}
        backUrl="/assessment"
        maxScore={MAX_SCORE}
        sections={SECTIONS_TRANSLATED}
        aboutContent={
          <div className="space-y-4 text-gray-700">
            <p>
              {t('about.intro')}
            </p>
            <p>
              <strong>Part A</strong> {t('about.partADescription')}
            </p>
            <p>
              <strong>Part B</strong> {t('about.partBDescription')}
            </p>
            <p>
              <strong>{t('about.clinicalRelevance')}</strong> {t('about.clinicalRelevanceText')}
            </p>
            <p>
              <strong>{t('about.instructionsLabel')}</strong> {t('about.instructionsText')}
            </p>
          </div>
        }
      />
    )
  }

  // Part A Complete - Transition screen
  if (phase === 'part-a-complete') {
    const partATime = partAResult ? Math.round(partAResult.completionTime / 1000) : 0

    return (
      <div className="min-h-screen">
        <AssessmentHeader
          title={title}
          onExit={onExit || (() => {})}
        />

        <div className="container mx-auto px-4 pt-8 pb-16 max-w-4xl">
          <div className="max-w-2xl mx-auto">
            <Card className="border-blue-200">
              <CardHeader className="text-center border-b border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <CheckCircle className="h-10 w-10 text-blue-600" />
                  </div>
                </div>
                <CardTitle className="text-2xl text-gray-900">{t('partAComplete')}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="text-center space-y-4">
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                    <div className="text-sm text-blue-700 font-medium mb-2">{t('completionTime')}</div>
                    <div className="text-4xl font-bold text-blue-600">{partATime}s</div>
                    {partAResult && partAResult.errors > 0 && (
                      <div className="text-sm text-blue-600 mt-2">{partAResult.errors} {t('errors')}</div>
                    )}
                  </div>

                  <InstructionBox icon={Timer} fontSize={fontSize}>
                    {t('partBInstruction')}
                  </InstructionBox>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={() => startPart('part-b')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6"
                    size="lg"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {t('continueToPartB')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setPhase('part-a')}
                      variant="outline"
                      className="flex-1 py-5 font-medium border-gray-300 text-gray-700 hover:bg-gray-50"
                      size="lg"
                      style={{ fontSize: `${fontSize * 0.89}px` }}
                    >
                      <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                      <span>{'Back'}</span>
                    </Button>

                    {isPracticeMode && (
                      <Button
                        onClick={() => {
                          completeAssessment({
                            completionTime: 0,
                            errors: 0,
                            path: [],
                            completed: false
                          })
                        }}
                        variant="outline"
                        className="flex-1 py-5 font-medium border-gray-300 text-gray-600 hover:bg-gray-50"
                        size="lg"
                        style={{ fontSize: `${fontSize * 0.89}px` }}
                      >
                        <span>{'Skip Part B'}</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Part A or Part B active
  if (phase === 'part-a' || phase === 'part-b') {
    const currentTime = startTime ? (Date.now() - startTime) / 1000 : 0
    const isComplete = currentIndex >= circles.length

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

        <div className="container mx-auto px-4 pt-8 pb-16 max-w-4xl">
          <div className="mb-6">
            <ProgressIndicator />
          </div>

          <div className="max-w-5xl mx-auto" style={containerStyle}>
            <div className="relative">
                <AccessibilityControlsWrapper />

              <Card className="border-gray-200">
                <CardHeader className="border-b border-gray-100 px-8 py-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-gray-900 font-semibold" style={{ fontSize: `${fontSize * 1.11}px` }}>
                      {phase === 'part-a' ? t('partATitle') : t('partBTitle')}
                    </CardTitle>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="flex items-center gap-1 bg-white border-gray-300">
                        <Timer className="h-3 w-3" />
                        <span style={{ fontSize: `${fontSize * 0.78}px` }}>{Math.round(currentTime)}s</span>
                      </Badge>
                      <Badge variant="outline" className="bg-white border-gray-300">
                        <span style={{ fontSize: `${fontSize * 0.78}px` }}>{currentIndex}/{circles.length}</span>
                      </Badge>
                      {errors > 0 && (
                        <Badge className="bg-orange-100 text-orange-700 border-orange-300">
                          <span style={{ fontSize: `${fontSize * 0.78}px` }}>{errors} {t('errors')}</span>
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 px-8 py-6">
                  {!isComplete && (
                    <InstructionBox icon={CheckCircle} fontSize={fontSize}>
                      {t('nextClick')} <strong>{circles[currentIndex]?.label}</strong>
                    </InstructionBox>
                  )}

                  {isComplete && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 text-center">
                      <p className="text-blue-700 font-semibold flex items-center justify-center gap-2" style={{ fontSize: `${fontSize * 1.11}px` }}>
                        <CheckCircle className="h-5 w-5" />
                        {t('completeTime')} {Math.round(currentTime)}s
                      </p>
                    </div>
                  )}

                  <TrailCanvas
                    circles={circles}
                    currentIndex={currentIndex}
                    path={path}
                    onCircleClick={handleCircleClick}
                    isComplete={isComplete}
                  />

                  {isPracticeMode && !isComplete && (
                    <p className="text-center text-gray-500 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
                      {t('practiceModeNote')}
                    </p>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                    <Button
                      onClick={() => {
                        if (phase === 'part-b') {
                          setPhase('part-a-complete')
                        } else {
                          setPhase('intro')
                        }
                      }}
                      variant="outline"
                      className="py-5 font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                      size="lg"
                      style={{ fontSize: `${fontSize * 0.78}px` }}
                    >
                      <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                      <span>{'Back'}</span>
                    </Button>

                    {isPracticeMode && (
                      <Button
                        onClick={() => {
                          if (phase === 'part-a') {
                            setPhase('part-a-complete')
                            setPartAResult({
                              completionTime: Date.now() - startTime,
                              errors: errors,
                              path: path,
                              completed: false
                            })
                          } else {
                            completeAssessment({
                              completionTime: Date.now() - startTime,
                              errors: errors,
                              path: path,
                              completed: false
                            })
                          }
                        }}
                        variant="outline"
                        className="flex-1 py-5 font-medium border-gray-300 text-gray-600 hover:bg-gray-50"
                        size="lg"
                        style={{ fontSize: `${fontSize * 0.78}px` }}
                      >
                        <span>{'Skip'}</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
