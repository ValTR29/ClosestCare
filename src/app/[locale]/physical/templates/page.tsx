/**
 * Routine Templates Page
 * Browse and use pre-built exercise routine templates
 */

"use client"

import {RoutineTemplateBrowser} from '@/components/physical/routine-template-browser'
import {Clock, Dumbbell, Folder, Target} from 'lucide-react'
import {useParams} from 'next/navigation'
import {SkipLinks} from '@/components/ui/skip-links'
import {BackToTopButton} from '@/components/back-to-top-button'
import {BackButton} from '@/components/ui/back-button'
import {useTranslations} from 'next-intl'

export default function RoutineTemplatesPage() {
  const params = useParams<{ locale: string }>()
  const t = useTranslations('routine-templates')

  return (
      <div className="min-h-screen px-4">
      <SkipLinks />

        {/* Header Section */}
        <div className="container mx-auto px-4 md:py-6 pt-12">
          <div className="flex flex-col gap-4 pt-4">
            <BackButton
                href={`/${params.locale}/physical`}
            >
              {t('back')}
            </BackButton>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{t('hero.title')}</h1>
            </div>
            <p className="text-slate-600 max-w-3xl">
              {t('hero.subtitle')}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <main className="container mx-auto py-8" id="main-content">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-3">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
                <p className="text-3xl font-bold text-slate-900 mb-1">16+</p>
                <p className="text-sm text-slate-600">{t('stats.templates')}</p>
            </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-3">
                <Folder className="h-6 w-6 text-blue-600" />
              </div>
                <p className="text-3xl font-bold text-slate-900 mb-1">6</p>
                <p className="text-sm text-slate-600">{t('stats.categories')}</p>
            </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-3">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
                <p className="text-3xl font-bold text-slate-900 mb-1">10-45</p>
                <p className="text-sm text-slate-600">{t('stats.minWorkouts')}</p>
            </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center mb-3">
                <Dumbbell className="h-6 w-6 text-blue-600" />
              </div>
                <p className="text-3xl font-bold text-slate-900 mb-1">{t('stats.all')}</p>
                <p className="text-sm text-slate-600">{t('stats.fitnessLevels')}</p>
            </div>
          </div>
        </div>

          <RoutineTemplateBrowser/>
        </main>

      <BackToTopButton />
    </div>
  )
}
