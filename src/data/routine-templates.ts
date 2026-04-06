/**
 * Pre-built Routine Templates
 * Expert-designed exercise routines for various needs
 */

import {RoutineDifficulty} from '@/types/custom-routine'
import { ROUTINE_TEMPLATES_EN, ROUTINE_CATEGORIES_EN } from './routine-templates-en'
import { ROUTINE_TEMPLATES_PT_BR, ROUTINE_CATEGORIES_PT_BR } from './routine-templates-pt-BR'
import { ROUTINE_TEMPLATES_PT_PT, ROUTINE_CATEGORIES_PT_PT } from './routine-templates-pt-PT'

export type RoutineCategory =
  | 'flexibility'
  | 'strength'
  | 'balance'
  | 'cardio'
  | 'mobility'
  | 'rehabilitation'

export interface RoutineTemplate {
  id: string
  name: string
  description: string
  category: RoutineCategory
  difficulty: RoutineDifficulty
  duration: number
  exercises: Array<{
    activityId: number
    duration?: number
    sets?: number
    repetitions?: number
    restBetweenSets?: number
    notes?: string
  }>
  tags: string[]
  benefits: string[]
  recommendations: string[]
}

/**
 * Get routine templates for a specific locale
 */
export function getRoutineTemplates(locale: string = 'en'): RoutineTemplate[] {
  switch (locale) {
    case 'pt-BR':
      return ROUTINE_TEMPLATES_PT_BR
    case 'pt-PT':
      return ROUTINE_TEMPLATES_PT_PT
    case 'en':
    default:
      return ROUTINE_TEMPLATES_EN
  }
}

/**
 * Get routine categories for a specific locale
 */
export function getRoutineCategories(locale: string = 'en') {
  switch (locale) {
    case 'pt-BR':
      return ROUTINE_CATEGORIES_PT_BR
    case 'pt-PT':
      return ROUTINE_CATEGORIES_PT_PT
    case 'en':
    default:
      return ROUTINE_CATEGORIES_EN
  }
}

// Legacy export for backwards compatibility (defaults to English)
export const ROUTINE_TEMPLATES = ROUTINE_TEMPLATES_EN
export const ROUTINE_CATEGORIES = ROUTINE_CATEGORIES_EN
