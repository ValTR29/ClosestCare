/**
 * Routine Recommendation Engine
 * Smart suggestions based on user activity and preferences
 */

'use client'

import { useCallback } from 'react'
import { useExerciseProgress } from './useExerciseProgress'
import { useCustomRoutines } from './useCustomRoutines'
import { getRoutineTemplates, RoutineTemplate, RoutineCategory } from '@/data/routine-templates'
import { RoutineDifficulty } from '@/types/custom-routine'
import { useLocale } from './useLocale'

export interface UserProfile {
  fitnessLevel?: RoutineDifficulty
  preferredCategories?: RoutineCategory[]
  availableTime?: number // in minutes
  goals?: string[]
  healthConditions?: string[]
}

export interface RecommendationScore {
  template: RoutineTemplate
  score: number
  reasons: string[]
}

export function useRoutineRecommendations() {
  const { getTotalStats } = useExerciseProgress()
  const { routines } = useCustomRoutines()
  const { locale } = useLocale()
  const ROUTINE_TEMPLATES = getRoutineTemplates(locale)

  /**
   * Determine user's fitness level based on activity history
   */
  const inferFitnessLevel = useCallback((): RoutineDifficulty => {
    const stats = getTotalStats()

    if (stats.totalSessions === 0) return 'beginner'
    if (stats.totalSessions < 10) return 'beginner'
    if (stats.totalSessions < 50) return 'intermediate'
    return 'advanced'
  }, [getTotalStats])

  /**
   * Analyze user's preferred exercise categories
   */
  const analyzePreferences = useCallback((): RoutineCategory[] => {
    // In a real implementation, we'd analyze which activities the user does most
    // For now, return empty array (no preference detected)
    return []
  }, [])

  /**
   * Calculate recommendation score for a template
   */
  const calculateScore = useCallback((
    template: RoutineTemplate,
    profile: UserProfile
  ): RecommendationScore => {
    let score = 50 // Base score
    const reasons: string[] = []

    // Difficulty match
    const userLevel = profile.fitnessLevel || inferFitnessLevel()
    if (template.difficulty === userLevel) {
      score += 30
      reasons.push(`Matches your ${userLevel} fitness level`)
    } else if (template.difficulty === 'beginner' && userLevel === 'intermediate') {
      score += 10
      reasons.push('Good for active recovery')
    } else if (template.difficulty === 'intermediate' && userLevel === 'advanced') {
      score += 10
      reasons.push('Can be modified for your level')
    }

    // Category preference
    if (profile.preferredCategories && profile.preferredCategories.length > 0) {
      if (profile.preferredCategories.includes(template.category)) {
        score += 25
        reasons.push('Matches your preferred activity type')
      }
    }

    // Time availability
    if (profile.availableTime) {
      if (template.duration <= profile.availableTime) {
        score += 15
        reasons.push(`Fits your ${profile.availableTime}-minute schedule`)
      } else {
        score -= 20
      }
    }

    // Goals alignment
    if (profile.goals && profile.goals.length > 0) {
      const benefitsMatch = template.benefits.some((benefit) =>
        profile.goals!.some((goal) =>
          benefit.toLowerCase().includes(goal.toLowerCase()) ||
          goal.toLowerCase().includes(benefit.toLowerCase())
        )
      )
      if (benefitsMatch) {
        score += 20
        reasons.push('Aligns with your fitness goals')
      }
    }

    // Health conditions
    if (profile.healthConditions && profile.healthConditions.length > 0) {
      profile.healthConditions.forEach((condition) => {
        const conditionLower = condition.toLowerCase()
        if (template.tags.some((tag) => tag.includes(conditionLower))) {
          score += 25
          reasons.push(`Suitable for ${condition}`)
        }
      })
    }

    // Novelty bonus - not already created as custom routine
    const alreadyCreated = routines.some((r) =>
      r.name.toLowerCase().includes(template.name.toLowerCase())
    )
    if (!alreadyCreated) {
      score += 10
      reasons.push('New routine to try')
    } else {
      score -= 15
    }

    // Variety bonus - category not heavily used
    const userCategories = analyzePreferences()
    if (userCategories.length > 0 && !userCategories.includes(template.category)) {
      score += 15
      reasons.push('Adds variety to your routine')
    }

    return {
      template,
      score: Math.max(0, Math.min(100, score)),
      reasons,
    }
  }, [inferFitnessLevel, routines, analyzePreferences])

  /**
   * Get personalized recommendations
   */
  const getRecommendations = useCallback((
    profile: Partial<UserProfile> = {},
    limit: number = 6
  ): RecommendationScore[] => {
    const fullProfile: UserProfile = {
      fitnessLevel: profile.fitnessLevel || inferFitnessLevel(),
      preferredCategories: profile.preferredCategories || analyzePreferences(),
      availableTime: profile.availableTime,
      goals: profile.goals || [],
      healthConditions: profile.healthConditions || [],
    }

    const scored = ROUTINE_TEMPLATES.map((template) =>
      calculateScore(template, fullProfile)
    )

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score)

    return scored.slice(0, limit)
  }, [inferFitnessLevel, analyzePreferences, calculateScore])

  /**
   * Get recommendations by category
   */
  const getRecommendationsByCategory = useCallback((
    category: RoutineCategory,
    limit: number = 3
  ): RoutineTemplate[] => {
    return ROUTINE_TEMPLATES
      .filter((t) => t.category === category)
      .slice(0, limit)
  }, [ROUTINE_TEMPLATES])

  /**
   * Get recommendations by difficulty
   */
  const getRecommendationsByDifficulty = useCallback((
    difficulty: RoutineDifficulty,
    limit: number = 3
  ): RoutineTemplate[] => {
    return ROUTINE_TEMPLATES
      .filter((t) => t.difficulty === difficulty)
      .slice(0, limit)
  }, [ROUTINE_TEMPLATES])

  /**
   * Get beginner-friendly routines
   */
  const getBeginnerRoutines = useCallback((): RoutineTemplate[] => {
    return ROUTINE_TEMPLATES.filter((t) => t.difficulty === 'beginner')
  }, [ROUTINE_TEMPLATES])

  /**
   * Get quick routines (under 20 minutes)
   */
  const getQuickRoutines = useCallback((): RoutineTemplate[] => {
    return ROUTINE_TEMPLATES.filter((t) => t.duration <= 20)
  }, [ROUTINE_TEMPLATES])

  /**
   * Search templates
   */
  const searchTemplates = useCallback((query: string): RoutineTemplate[] => {
    const lowerQuery = query.toLowerCase()
    return ROUTINE_TEMPLATES.filter(
      (t) =>
        t.name.toLowerCase().includes(lowerQuery) ||
        t.description.toLowerCase().includes(lowerQuery) ||
        t.tags.some((tag) => tag.includes(lowerQuery)) ||
        t.benefits.some((benefit) => benefit.toLowerCase().includes(lowerQuery))
    )
  }, [ROUTINE_TEMPLATES])

  /**
   * Get template by ID
   */
  const getTemplate = useCallback((id: string): RoutineTemplate | undefined => {
    return ROUTINE_TEMPLATES.find((t) => t.id === id)
  }, [ROUTINE_TEMPLATES])

  /**
   * Get all templates
   */
  const getAllTemplates = useCallback((): RoutineTemplate[] => {
    return ROUTINE_TEMPLATES
  }, [ROUTINE_TEMPLATES])

  return {
    getRecommendations,
    getRecommendationsByCategory,
    getRecommendationsByDifficulty,
    getBeginnerRoutines,
    getQuickRoutines,
    searchTemplates,
    getTemplate,
    getAllTemplates,
    inferFitnessLevel,
  }
}
