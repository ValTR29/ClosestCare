/**
 * Routine Session Page
 * Perform a custom routine
 * Phase 3: Customization & Personalization
 */

'use client'

import React from 'react'
import { RoutineSession } from '@/components/physical/routine-session'
import { useRouter, useParams } from 'next/navigation'

export default function RoutineSessionPage() {
  const router = useRouter()
  const params = useParams<{ locale: string; id: string }>()

  const handleComplete = () => {
    // Navigate back to routines page after completion
    router.push(`/${params.locale}/physical/routines`)
  }

  return (
    <div className="min-h-screen px-4">
      <main className="container mx-auto py-8">
        <RoutineSession routineId={params.id} onComplete={handleComplete} />
      </main>
    </div>
  )
}
