'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FAQTest } from '@/components/assessments/faq'
import { FAQResult } from '@/components/assessments/faq/types'
import { AssessmentResultsPage } from '@/components/assessments/shared/AssessmentResultsPage'
import { useTranslations } from 'next-intl'

export const dynamic = 'force-dynamic'

export default function FAQPage() {
  const router = useRouter()
  const t = useTranslations('assessments.faq')
  const [result, setResult] = useState<FAQResult | null>(null)

  const faqConfig = {
    title: t('title'),
    description: t('description'),
    maxScore: 30,
    sections: [
      { id: 'questions', name: t('sections.questions.name'), maxScore: 30 }
    ]
  }

  if (result) {
    return (
      <AssessmentResultsPage
        result={result}
        assessmentConfig={faqConfig}
        onRetake={() => setResult(null)}
        onExit={() => router.push('/assessment')}
      />
    )
  }

  return (
    <FAQTest
      onComplete={setResult}
      onExit={() => router.push('/assessment')}
    />
  )
}
