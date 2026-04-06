// @ts-nocheck
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { BaseSectionProps } from '../shared/types'
import { FAQ_QUESTIONS, FAQ_OPTIONS } from './constants'
import { useTranslations } from 'next-intl'

export function QuestionsSection({
  onComplete,
  fontSize,
  ProgressIndicator,
  AccessibilityControls
}: BaseSectionProps) {
  const t = useTranslations('assessments.faq.sections.questions')
  const [answers, setAnswers] = useState<Record<string, number | null>>({})

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const calculateScore = () => {
    return Object.values(answers).reduce((sum, value) => sum + (value || 0), 0)
  }

  const handleSubmit = () => {
    const score = calculateScore()
    onComplete(score)
  }

  const allAnswered = FAQ_QUESTIONS.every(q => answers[q.id] !== null && answers[q.id] !== undefined)
  const answeredCount = Object.values(answers).filter(a => a !== null && a !== undefined).length

  return (
    <div className="space-y-6">
      {ProgressIndicator && <ProgressIndicator />}
      {AccessibilityControls && (
        <AccessibilityControls instructions={t('instructions')} />
      )}

      <div className="space-y-6">
        <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg border-2 border-purple-200 dark:border-purple-700">
          <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2" style={{ fontSize: `${fontSize * 1.1}px` }}>
            {t('title')}
          </h3>
          <p className="text-purple-800 dark:text-purple-200 mb-4" style={{ fontSize: `${fontSize * 0.95}px` }}>
            {t('description')}
          </p>
          <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
            <div className="font-semibold">{t('progress')}:</div>
            <div className="text-lg">{answeredCount}/{FAQ_QUESTIONS.length}</div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-300 dark:border-blue-700">
          <p className="text-blue-900 dark:text-blue-100 text-sm font-medium mb-2" style={{ fontSize: `${fontSize * 0.9}px` }}>
            {t('informantNote')}
          </p>
          <p className="text-blue-800 dark:text-blue-200 text-sm" style={{ fontSize: `${fontSize * 0.85}px` }}>
            {t('informantInstructions')}
          </p>
        </div>

        <div className="space-y-6">
          {FAQ_QUESTIONS.map((question, index) => (
            <Card
              key={question.id}
              className={`p-6 transition-all ${
                answers[question.id] !== null && answers[question.id] !== undefined
                  ? 'bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-300 dark:border-purple-700'
                  : 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <div className="flex-1 pt-1">
                    <div className="text-xs uppercase tracking-wide text-purple-600 dark:text-purple-400 font-semibold mb-1">
                      {t(`domains.${question.domain}`)}
                    </div>
                    <p className="text-gray-900 dark:text-gray-100 font-medium" style={{ fontSize: `${fontSize}px` }}>
                      {t(`items.${question.id}.activity`)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-11">
                  {FAQ_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(question.id, option.value)}
                      className={`text-left p-4 rounded-lg border-2 transition-all ${
                        answers[question.id] === option.value
                          ? 'bg-purple-100 dark:bg-purple-900/40 border-purple-500 dark:border-purple-500'
                          : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-600'
                      }`}
                    >
                      <div className="font-semibold text-sm mb-1" style={{ fontSize: `${fontSize * 0.9}px` }}>
                        {t(`options.${option.value}.label`)}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400" style={{ fontSize: `${fontSize * 0.75}px` }}>
                        {t(`options.${option.value}.description`)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-300 dark:border-yellow-700">
          <p className="text-yellow-900 dark:text-yellow-100 text-sm" style={{ fontSize: `${fontSize * 0.9}px` }}>
            {t('reminder')}
          </p>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="bg-purple-600 hover:bg-purple-700 text-white"
            size="lg"
            style={{ fontSize: `${fontSize}px` }}
          >
            {t('complete')}
          </Button>
        </div>
      </div>
    </div>
  )
}
