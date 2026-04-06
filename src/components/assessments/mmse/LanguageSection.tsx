// @ts-nocheck
import {useEffect, useState} from 'react'
import {useTranslations} from 'next-intl'
import {Button} from '@/components/ui/button'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {ArrowLeft, ArrowRight, Hand, SkipForward, Volume2} from 'lucide-react'
import {SectionProps} from './types'
import {AssessmentProgressIndicator} from '@/components/ui/assessment-progress-indicator'
import Image from "next/image";

export function LanguageSection({
  onComplete,
  onBack,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator: CustomProgressIndicator,
  AccessibilityControls: CustomAccessibilityControls,
  sections
}: SectionProps) {
  const t = useTranslations('assessments.mmse.language')
  const tCommon = useTranslations('common')

  // Scroll to top when section loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const [responses, setResponses] = useState({
    object1: '',
    object2: '',
    phrase: '',
    step1Completed: false,
    step2Completed: false,
    step3Completed: false,
    closeEyesCompleted: false,
    sentence: ''
  })

  const handleSubmit = () => {
    let score = 0

    // Get translated valid answers
    const object1Answers = t.raw('object1Answers') as string[]
    const object2Answers = t.raw('object2Answers') as string[]
    const targetPhrase = t('targetPhrase')

    // Naming objects (2 points)
    const obj1 = responses.object1.trim().toLowerCase()
    if (object1Answers.some(answer => obj1.includes(answer.toLowerCase()))) score++

    const obj2 = responses.object2.trim().toLowerCase()
    if (object2Answers.some(answer => obj2.includes(answer.toLowerCase()))) score++

    // Repetition (1 point)
    if (responses.phrase.trim().toLowerCase() === targetPhrase.toLowerCase()) score++

    // 3-step command (3 points)
    if (responses.step1Completed) score++
    if (responses.step2Completed) score++
    if (responses.step3Completed) score++

    // Read and obey (1 point)
    if (responses.closeEyesCompleted) score++

    // Write a sentence (1 point)
    if (responses.sentence.trim().length > 0) score++

    onComplete(score)
  }

  const containerStyle = {
    fontSize: `${fontSize}px`,
    '--font-size-multiplier': fontSize / 18
  } as React.CSSProperties

  const isFormComplete =
    responses.object1.trim() !== '' &&
    responses.object2.trim() !== '' &&
    responses.phrase.trim() !== '' &&
    responses.step1Completed &&
    responses.step2Completed &&
    responses.step3Completed &&
    responses.sentence.trim() !== ''

  return (
    <div className="max-w-3xl mx-auto" style={containerStyle}>
      {CustomProgressIndicator && <CustomProgressIndicator />}
      {!CustomProgressIndicator && (
        <AssessmentProgressIndicator
          currentStep="language"
          sections={sections}
        />
      )}

      {CustomAccessibilityControls && (
        <div className="mb-6">
          <CustomAccessibilityControls />
        </div>
      )}

      <Card className="border-gray-200">
        <CardHeader className="border-b border-gray-100 px-8 py-4">
          <div className="flex items-start gap-4">
            <div className="bg-gray-100 text-gray-700 rounded-lg w-12 h-12 flex items-center justify-center font-medium flex-shrink-0" style={{ fontSize: `${fontSize * 0.78}px` }}>
              5/6
            </div>
            <div className="flex-1">
              <CardTitle className="text-gray-900 font-semibold mb-1" style={{ fontSize: `${fontSize * 1.11}px` }}>
                {t('title')}
              </CardTitle>
              <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
                {t('subtitle')}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-8 py-4">
          {/* Naming Task */}
          <div className="space-y-4 pb-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize}px` }}>
              {t('task1Title')}
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="object1"
                  className="font-medium text-gray-900"
                  style={{ fontSize: `${fontSize * 0.78}px` }}
                >
                  {t('object1Label')}
                </Label>
                {speakText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakText(t('object1Label'))}
                    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    aria-label="Read question"
                  >
                    <Volume2 className="w-3.5 h-3.5 mr-1" />
                    Listen
                  </Button>
                )}
              </div>
              <Image src={"/mmse/watch.jpg"} alt="Watch" width={900} height={900} className="mb-4 w-full rounded" />
              <Input
                id="object1"
                value={responses.object1}
                onChange={(e) => setResponses(prev => ({ ...prev, object1: e.target.value }))}
                placeholder={t('object1Placeholder')}
                className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
                style={{ fontSize: `${fontSize}px`, minHeight: `${fontSize * 2.5}px` }}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="object2"
                  className="font-medium text-gray-900"
                  style={{ fontSize: `${fontSize * 0.78}px` }}
                >
                  {t('object2Label')}
                </Label>
                {speakText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakText(t('object2Label'))}
                    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    aria-label="Read question"
                  >
                    <Volume2 className="w-3.5 h-3.5 mr-1" />
                    Listen
                  </Button>
                )}
              </div>
              <Image src={"/mmse/pencil.jpg"} alt="Pencil" width={900} height={900} className="mb-4 w-full rounded" />
              <Input
                id="object2"
                value={responses.object2}
                onChange={(e) => setResponses(prev => ({ ...prev, object2: e.target.value }))}
                placeholder={t('object2Placeholder')}
                className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
                style={{ fontSize: `${fontSize}px`, minHeight: `${fontSize * 2.5}px` }}
              />
            </div>
          </div>

          {/* Repetition Task */}
          <div className="space-y-4 pb-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize}px` }}>
              {t('task2Title')}
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="phrase"
                  className="font-medium text-gray-900"
                  style={{ fontSize: `${fontSize * 0.78}px` }}
                >
                  {t('phraseLabel')}
                </Label>
                {speakText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakText(t('phraseLabel'))}
                    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    aria-label="Read phrase"
                  >
                    <Volume2 className="w-3.5 h-3.5 mr-1" />
                    Listen
                  </Button>
                )}
              </div>
              <Input
                id="phrase"
                value={responses.phrase}
                onChange={(e) => setResponses(prev => ({ ...prev, phrase: e.target.value }))}
                placeholder={t('phrasePlaceholder')}
                className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
                style={{ fontSize: `${fontSize}px`, minHeight: `${fontSize * 2.5}px` }}
              />
            </div>
          </div>

          {/* 3-Step Command */}
          <div className="space-y-4 pb-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize}px` }}>
              {t('task3Title')}
            </h3>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 mb-4" style={{ fontSize: `${fontSize * 0.78}px` }}>
                {t('commandsIntro')}
              </p>
              <ol className="space-y-3">
                <li className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="step1"
                    checked={responses.step1Completed}
                    onChange={(e) => setResponses(prev => ({ ...prev, step1Completed: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                  />
                  <Label htmlFor="step1" className="flex items-center gap-2 cursor-pointer" style={{ fontSize: `${fontSize * 0.78}px` }}>
                    <Hand className="w-4 h-4 text-gray-600" />
                    {t('step1Label')}
                  </Label>
                </li>
                <li className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="step2"
                    checked={responses.step2Completed}
                    onChange={(e) => setResponses(prev => ({ ...prev, step2Completed: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                  />
                  <Label htmlFor="step2" className="flex items-center gap-2 cursor-pointer" style={{ fontSize: `${fontSize * 0.78}px` }}>
                    <Hand className="w-4 h-4 text-gray-600" />
                    {t('step2Label')}
                  </Label>
                </li>
                <li className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="step3"
                    checked={responses.step3Completed}
                    onChange={(e) => setResponses(prev => ({ ...prev, step3Completed: e.target.checked }))}
                    className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                  />
                  <Label htmlFor="step3" className="flex items-center gap-2 cursor-pointer" style={{ fontSize: `${fontSize * 0.78}px` }}>
                    <Hand className="w-4 h-4 text-gray-600" />
                    {t('step3Label')}
                  </Label>
                </li>
              </ol>
            </div>
          </div>

          {/* Read and Obey */}
          {/*<div className="space-y-4 pb-4 border-b border-gray-100">*/}
          {/*  <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize}px` }}>*/}
          {/*    4. Read and Follow This Instruction*/}
          {/*  </h3>*/}

          {/*  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">*/}
          {/*    <div className="text-center mb-4">*/}
          {/*      <p className="font-bold text-gray-900" style={{ fontSize: `${fontSize * 1.33}px` }}>*/}
          {/*        CLOSE YOUR EYES*/}
          {/*      </p>*/}
          {/*    </div>*/}
          {/*    <div className="flex items-center justify-center gap-3">*/}
          {/*      <input*/}
          {/*        type="checkbox"*/}
          {/*        id="closeEyes"*/}
          {/*        checked={responses.closeEyesCompleted}*/}
          {/*        onChange={(e) => setResponses(prev => ({ ...prev, closeEyesCompleted: e.target.checked }))}*/}
          {/*        className="w-5 h-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900"*/}
          {/*      />*/}
          {/*      <Label htmlFor="closeEyes" className="flex items-center gap-2 cursor-pointer" style={{ fontSize: `${fontSize * 0.78}px` }}>*/}
          {/*        <Eye className="w-4 h-4 text-gray-600" />*/}
          {/*        I closed my eyes*/}
          {/*      </Label>*/}
          {/*    </div>*/}
          {/*  </div>*/}
          {/*</div>*/}

          {/* Write a Sentence */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize}px` }}>
              {t('task5Title')}
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="sentence"
                  className="font-medium text-gray-900"
                  style={{ fontSize: `${fontSize * 0.78}px` }}
                >
                  {t('sentenceLabel')}
                </Label>
                {speakText && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakText(t('sentenceLabel'))}
                    className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    aria-label="Read instructions"
                  >
                    <Volume2 className="w-3.5 h-3.5 mr-1" />
                    Listen
                  </Button>
                )}
              </div>
              <Textarea
                id="sentence"
                value={responses.sentence}
                onChange={(e) => setResponses(prev => ({ ...prev, sentence: e.target.value }))}
                placeholder={t('sentencePlaceholder')}
                className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400 min-h-[100px]"
                style={{ fontSize: `${fontSize}px` }}
              />
            </div>
          </div>

          <div className="pt-2 pb-4 border-t border-gray-100">
            <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {t('progress', {
                completed: [
                  responses.object1.trim() !== '',
                  responses.object2.trim() !== '',
                  responses.phrase.trim() !== '',
                  responses.step1Completed,
                  responses.step2Completed,
                  responses.step3Completed,
                  responses.sentence.trim() !== ''
                ].filter(Boolean).length
              })}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {onBack && (
              <Button
                onClick={onBack}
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
              onClick={handleSubmit}
              disabled={!isFormComplete && !isPracticeMode}
              className={`flex-1 py-5 font-medium transition-all ${
                isFormComplete || isPracticeMode
                  ? 'bg-gray-900 hover:bg-gray-800 text-white shadow-sm'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              size="lg"
              style={{ fontSize: `${fontSize}px` }}
            >
              <span>{tCommon('continue')}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {isPracticeMode && onSkip && (
              <Button
                onClick={onSkip}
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
              {tCommon('practiceModeNote')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
