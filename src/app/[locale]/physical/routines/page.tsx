/**
 * Custom Routines Manager Page
 * Phase 3: Customization & Personalization
 */

"use client"

import React from 'react'
import { SavedRoutines } from '@/components/physical/saved-routines'
import { useParams } from 'next/navigation'
import { SkipLinks } from '@/components/ui/skip-links'
import { BackToTopButton } from '@/components/back-to-top-button'
import { BackButton } from '@/components/ui/back-button'
import { useTranslations } from 'next-intl'

export default function CustomRoutinesPage() {
  const params = useParams<{ locale: string }>()
  const t = useTranslations('custom-routines')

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
        <SavedRoutines />
      </main>

      <BackToTopButton />
    </div>
  )
}
