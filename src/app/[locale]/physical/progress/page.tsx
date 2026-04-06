"use client"

import { ProgressDashboard } from '@/components/physical/progress-dashboard'
import { TrendingUp } from 'lucide-react'
import { useParams } from 'next/navigation'
import { SkipLinks } from '@/components/ui/skip-links'
import { BackToTopButton } from '@/components/back-to-top-button'
import { BackButton } from '@/components/ui/back-button'
import { useTranslations } from 'next-intl'

export default function PhysicalProgressPage() {
  const params = useParams<{ locale: string }>()
  const t = useTranslations('progress-dashboard')

  return (
    <div className="min-h-screen">
      <SkipLinks />

      {/* Hero Section */}
      <section className="relative pt-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="mb-6">
            <BackButton
              href={`/${params.locale}/physical`}
              enableEscapeKey
            >
              {t('back')}
            </BackButton>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-16 w-16 rounded-2xl flex items-center justify-center bg-blue-600/10">
                <TrendingUp className="h-9 w-9 text-blue-600" />
              </div>
              <h1 className="text-5xl font-bold text-slate-900">{t('hero.title')}</h1>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              {t('hero.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative py-12" id="main-content">
        <div className="max-w-7xl mx-auto px-8">
          <ProgressDashboard />
        </div>
      </section>

      <BackToTopButton />
    </div>
  )
}
