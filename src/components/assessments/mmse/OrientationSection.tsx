// @ts-nocheck
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SectionProps } from './types'
import { AssessmentProgressIndicator } from '@/components/ui/assessment-progress-indicator'
import { AssessmentSectionWrapper, QuestionInput } from '../shared'

export function OrientationSection({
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
  const t = useTranslations('assessments.mmse')
  const [responses, setResponses] = useState({
    year: '',
    season: '',
    date: '',
    day: '',
    month: '',
    country: '',
    state: '',
    city: '',
    building: '',
    floor: ''
  })

  const handleSubmit = () => {
    const currentDate = new Date()
    let score = 0

    // Time orientation (5 points)
    if (responses.year === currentDate.getFullYear().toString()) score++
    if (responses.month === (currentDate.getMonth() + 1).toString() ||
        responses.month.toLowerCase() === currentDate.toLocaleString('default', { month: 'long' }).toLowerCase()) score++
    if (Math.abs(parseInt(responses.date) - currentDate.getDate()) <= 1) score++
    if (responses.day.toLowerCase() === currentDate.toLocaleString('default', { weekday: 'long' }).toLowerCase()) score++

    const season = getSeason(currentDate)
    if (responses.season.toLowerCase() === season.toLowerCase()) score++

    // Place orientation (5 points)
    if (responses.country.trim()) score++
    if (responses.state.trim()) score++
    if (responses.city.trim()) score++
    if (responses.building.trim()) score++
    if (responses.floor.trim()) score++

    onComplete(score)
  }

  const getSeason = (date: Date) => {
    const month = date.getMonth() + 1
    if (month >= 3 && month <= 5) return 'spring'
    if (month >= 6 && month <= 8) return 'summer'
    if (month >= 9 && month <= 11) return 'fall'
    return 'winter'
  }

  const isFormComplete = Object.values(responses).every(value => value.trim() !== '')

  const questions = [
    { id: 'year', label: t('orientation.questions.year'), placeholder: t('orientation.placeholders.year') },
    { id: 'season', label: t('orientation.questions.season'), placeholder: t('orientation.placeholders.season') },
    { id: 'date', label: t('orientation.questions.date'), placeholder: t('orientation.placeholders.date') },
    { id: 'day', label: t('orientation.questions.day'), placeholder: t('orientation.placeholders.day') },
    { id: 'month', label: t('orientation.questions.month'), placeholder: t('orientation.placeholders.month') },
    { id: 'country', label: t('orientation.questions.country'), placeholder: t('orientation.placeholders.country') },
    { id: 'state', label: t('orientation.questions.state'), placeholder: t('orientation.placeholders.state') },
    { id: 'city', label: t('orientation.questions.city'), placeholder: t('orientation.placeholders.city') },
    { id: 'building', label: t('orientation.questions.building'), placeholder: t('orientation.placeholders.building') },
    { id: 'floor', label: t('orientation.questions.floor'), placeholder: t('orientation.placeholders.floor') }
  ]

  const progressText = t('orientation.progress', { answered: Object.values(responses).filter(v => v.trim() !== '').length, total: 10 })

  return (
    <div className="max-w-3xl mx-auto">
      {CustomProgressIndicator && <CustomProgressIndicator />}
      {!CustomProgressIndicator && (
        <AssessmentProgressIndicator
          currentStep="orientation"
          sections={sections}
        />
      )}

      {CustomAccessibilityControls && (
        <div className="mb-6">
          <CustomAccessibilityControls />
        </div>
      )}

      <AssessmentSectionWrapper
        sectionNumber={t('common.sectionNumber', { current: 1, total: 6 })}
        title={t('orientation.title')}
        subtitle={t('orientation.subtitle')}
        onComplete={handleSubmit}
        onBack={onBack}
        onSkip={onSkip}
        isFormComplete={isFormComplete}
        isPracticeMode={isPracticeMode}
        fontSize={fontSize}
        showProgressTracker
        progressText={progressText}
        continueLabel={t('common.continue')}
        backLabel={t('common.back')}
        skipLabel={t('common.skip')}
      >
        <div className="space-y-5">
          {questions.map(({ id, label, placeholder }) => (
            <QuestionInput
              key={id}
              id={id}
              label={label}
              value={responses[id as keyof typeof responses]}
              onChange={(value) => setResponses(prev => ({ ...prev, [id]: value }))}
              placeholder={placeholder}
              fontSize={fontSize}
              speakText={speakText}
            />
          ))}
        </div>
      </AssessmentSectionWrapper>
    </div>
  )
}
