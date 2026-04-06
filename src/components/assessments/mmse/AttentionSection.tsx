// @ts-nocheck
import {useState} from 'react'
import {useTranslations} from 'next-intl'
import {SectionProps} from './types'
import {AssessmentProgressIndicator} from '@/components/ui/assessment-progress-indicator'
import {AssessmentSectionWrapper, QuestionInput} from '../shared'

export function AttentionSection({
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
    step1: '',
    step2: '',
    step3: '',
    step4: '',
    step5: ''
  })

  const expectedAnswers = [93, 86, 79, 72, 65]
  const tolerance = 1

  const handleSubmit = () => {
    let score = 0

    // Check each answer with tolerance of ±1
    const answers = [
      responses.step1,
      responses.step2,
      responses.step3,
      responses.step4,
      responses.step5
    ]

    answers.forEach((answer, index) => {
      const numAnswer = parseInt(answer)
      if (!isNaN(numAnswer)) {
        const expected = expectedAnswers[index]
        if (Math.abs(numAnswer - expected) <= tolerance) {
          score++
        }
      }
    })

    onComplete(score)
  }

  const isFormComplete = Object.values(responses).every(value => value.trim() !== '')

  const questions = [
    {id: 'step1', label: t('attention.questions.step1'), expected: 93},
    {id: 'step2', label: t('attention.questions.step2'), expected: 86},
    {id: 'step3', label: t('attention.questions.step3'), expected: 79},
    {id: 'step4', label: t('attention.questions.step4'), expected: 72},
    {id: 'step5', label: t('attention.questions.step5'), expected: 65}
  ]

  const progressText = t('attention.progress', {answered: Object.values(responses).filter(v => v.trim() !== '').length})

  return (
    <div className="max-w-3xl mx-auto">
      {CustomProgressIndicator && <CustomProgressIndicator />}
      {!CustomProgressIndicator && (
        <AssessmentProgressIndicator
          currentStep="attention"
          sections={sections}
        />
      )}

      {CustomAccessibilityControls && (
        <div className="mb-6">
          <CustomAccessibilityControls />
        </div>
      )}

      <AssessmentSectionWrapper
        sectionNumber={t('common.sectionNumber', { current: 3, total: 6 })}
        title={t('attention.title')}
        subtitle={t('attention.subtitle')}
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
          {questions.map(({ id, label }) => (
            <QuestionInput
              key={id}
              id={id}
              label={label}
              value={responses[id as keyof typeof responses]}
              onChange={(value) => setResponses(prev => ({ ...prev, [id]: value }))}
              placeholder={t('attention.placeholder')}
              fontSize={fontSize}
              speakText={speakText}
              type="number"
            />
          ))}
        </div>
      </AssessmentSectionWrapper>
    </div>
  )
}
