/**
 * Edit Routine Page
 * Phase 3: Customization & Personalization
 */

'use client'

import React from 'react'
import { RoutineBuilder } from '@/components/physical/routine-builder'
import { useRouter, useParams } from 'next/navigation'

export default function EditRoutinePage() {
  const router = useRouter()
  const params = useParams<{ locale: string; id: string }>()

  const handleSave = () => {
    // Navigate back to routines page after save
    router.push(`/${params.locale}/physical/routines`)
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <RoutineBuilder routineId={params.id} onSave={handleSave} onCancel={handleCancel} />
    </main>
  )
}
