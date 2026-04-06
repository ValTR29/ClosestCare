// @ts-nocheck
'use client'
// @ts-nocheck

import React from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { CheckCircle, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { BaseAssessmentResult, AssessmentConfig } from './types'

interface AssessmentResultsPageProps<TResult extends BaseAssessmentResult> {
  result: TResult
  config: AssessmentConfig<TResult>
  startTime: Date
  endTime: Date
  onRetake?: () => void
  backUrl?: string
}

export function AssessmentResultsPage<TResult extends BaseAssessmentResult>({
  result,
  config,
  startTime,
  endTime,
  onRetake,
  backUrl = '/assessment'
}: AssessmentResultsPageProps<TResult>) {
  const router = useRouter()
  const t = useTranslations()
  const translateOrFallback = (
    key: string,
    fallback: string,
    values: Record<string, string | number> = {}
  ) => {
    try {
      return t(key, values)
    } catch {
      return fallback
    }
  }
  const percentage = Math.round((result.totalScore / result.maxScore) * 100)
  const duration = Math.round((endTime.getTime() - startTime.getTime()) / 1000 / 60)

  const interpretation = config.getInterpretation(result)
  const defaultSummaryCards = [
    {
      value: `${result.totalScore}/${result.maxScore}`,
      label: translateOrFallback('AssessmentResultsPage.summary.score', 'Your Score')
    },
    {
      value: `${percentage}%`,
      label: translateOrFallback('AssessmentResultsPage.summary.percentage', 'Percentage')
    },
    {
      value: duration,
      label: translateOrFallback('AssessmentResultsPage.summary.minutes', 'Minutes')
    }
  ]
  const summaryCards = config.getSummaryCards?.(result, duration) || defaultSummaryCards
  const scoreBreakdown = config.getScoreBreakdown?.(result)

  const headerTitle = translateOrFallback('AssessmentResultsPage.header.title', 'Assessment Completed')
  const headerDescription = translateOrFallback(
    'AssessmentResultsPage.header.description',
    `Thank you for completing the ${config.name}. Your results are ready for review.`,
    { assessment: config.name }
  )

  const breakdownTitle = translateOrFallback('AssessmentResultsPage.breakdown.title', 'Score Breakdown')
  const overallProgressLabel = translateOrFallback('AssessmentResultsPage.breakdown.overall', 'Overall Progress')
  const overallPointsLabel = translateOrFallback(
    'AssessmentResultsPage.breakdown.points',
    `${result.totalScore} / ${result.maxScore} points`,
    { score: result.totalScore, maxScore: result.maxScore }
  )

  const importantLabel = translateOrFallback('AssessmentResultsPage.important.title', 'Important:')
  const defaultImportantNotice = [
    `The ${config.name} is a screening tool and should be interpreted by a qualified healthcare professional.`,
    'These results are for informational purposes only and should not be used for self-diagnosis.',
    'Many factors can affect performance. If you have concerns about your cognitive health, please consult with a neuropsychologist or other qualified healthcare provider.'
  ].join(' ')
  const importantNotice = translateOrFallback(
    `${config.translationKey}.results.importantNotice`,
    config.importantNotice || defaultImportantNotice,
    { assessment: config.name }
  )

  const interpretationTitle = translateOrFallback(
    `${config.translationKey}.results.interpretations.${interpretation.level}.title`,
    interpretation.title
  )
  const interpretationDescription = translateOrFallback(
    `${config.translationKey}.results.interpretations.${interpretation.level}.description`,
    interpretation.description
  )
  const recommendationsTitle = translateOrFallback(
    'AssessmentResultsPage.interpretation.recommendations',
    'Recommendations:'
  )
  const interpretationRecommendations =
    interpretation.recommendations?.map((rec, index) =>
      translateOrFallback(
        `${config.translationKey}.results.interpretations.${interpretation.level}.recommendations.${index}`,
        rec
      )
    ) ?? []

  const summaryCardsToRender = summaryCards.map((card, index) => ({
    ...card,
    label: translateOrFallback(
      `${config.translationKey}.results.summary.${index}.label`,
      card.label
    )
  }))

  const scoreBreakdownToRender = scoreBreakdown?.map((item, index) => ({
    ...item,
    label: translateOrFallback(
      `${config.translationKey}.results.scoreBreakdown.${index}.label`,
      item.label
    ),
    description: item.description
      ? translateOrFallback(
        `${config.translationKey}.results.scoreBreakdown.${index}.description`,
        item.description
      )
      : undefined
  }))

  const retakeLabel = translateOrFallback('AssessmentResultsPage.actions.retake', 'Take Again')
  const exitLabel = translateOrFallback('AssessmentResultsPage.actions.exit', 'Back to Assessments')

  const handleRetake = () => {
    if (onRetake) {
      onRetake()
    } else {
      window.location.reload()
    }
  }

  const handleExit = () => {
    router.push(backUrl)
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Completion Header */}
        <Card className="border-blue-200 bg-white">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="flex items-center gap-3 text-2xl text-gray-900">
              <div className="bg-blue-100 p-2 rounded-full">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              {headerTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-lg">
              {headerDescription}
            </p>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {summaryCardsToRender.map((card, index) => (
            <Card key={index} className="border-gray-200">
              <CardContent className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {card.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">{card.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Score Breakdown */}
        {scoreBreakdown && scoreBreakdown.length > 0 && (
          <Card className="border-gray-200">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <TrendingUp className="h-5 w-5 text-gray-700" />
                {breakdownTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-gray-700">{overallProgressLabel}</span>
                  <span className="font-semibold text-gray-900">
                    {overallPointsLabel}
                  </span>
                </div>
                <Progress value={percentage} className="h-3" />
              </div>

              <div className="space-y-3 pt-4">
                {scoreBreakdownToRender?.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                      <span className="text-sm text-gray-900 font-medium">{item.label}</span>
                      {item.description && (
                        <p className="text-xs text-gray-500">{item.description}</p>
                      )}
                    </div>
                    <span className="font-semibold text-gray-900">
                      {item.score}/{item.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Custom Results Section */}
        {config.renderCustomResults?.(result)}

        {/* Interpretation */}
        <Card className={`border-2`}>
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-xl">
              {interpretationTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base">
              {interpretationDescription}
            </p>
            <div className="space-y-2">
              <h4 className="font-semibold">{recommendationsTitle}</h4>
              <ul className="space-y-2">
                {interpretationRecommendations.map((rec, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="mt-1">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <Alert className="border-gray-200">
          <AlertDescription className="text-gray-700">
            <strong>{importantLabel}</strong>{' '}
            {importantNotice}
          </AlertDescription>
        </Alert>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button
            onClick={handleRetake}
            variant="outline"
            size="lg"
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            {retakeLabel}
          </Button>
          <Button
            onClick={handleExit}
            size="lg"
            className="bg-gray-900 hover:bg-gray-800 text-white"
          >
            {exitLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
