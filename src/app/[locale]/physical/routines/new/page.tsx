/**
 * Create New Routine Page
 * Phase 3: Customization & Personalization
 */

'use client'

import React from 'react'
import { RoutineBuilder } from '@/components/physical/routine-builder'
import { useRouter, useParams } from 'next/navigation'

export default function NewRoutinePage() {
  const router = useRouter()
  const params = useParams<{ locale: string }>()

  const handleSave = (routineId: string) => {
    // Navigate back to routines page after save
    const basePath = `/${params.locale}/physical/routines`
    const targetUrl = routineId ? `${basePath}?created=${routineId}` : basePath
    router.push(targetUrl)
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <RoutineBuilder onSave={handleSave} onCancel={handleCancel} />
    </main>
  )
}
