"use client"

import React, { useMemo, useState, useEffect } from 'react'
import GeoPattern from 'geopattern'

interface GeoPatternAvatarProps {
  identifier: string
  size?: number
  className?: string
  colors?: string[]
  pattern?: 'auto' | 'chevrons' | 'octagons' | 'overlappingCircles' | 'overlappingRings' | 'plaid' | 'plusSigns' | 'sineWaves' | 'squares' | 'tessellation' | 'triangles' | 'xes' | 'diamonds' | 'hexagons'
}

export function GeoPatternAvatar({
  identifier,
  size = 200,
  className = '',
  colors,
  pattern = 'auto'
}: GeoPatternAvatarProps) {
  const [patternSvg, setPatternSvg] = useState<string>('')
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const generatedPattern = useMemo(() => {
    if (!isClient) return ''

    const options: any = {}

    // Use vibrant assessment colors if no colors provided
    const defaultColors = colors || [
      '#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8', // Bright Blues
      '#34D399', '#10B981', '#059669', '#047857', // Bright Greens
      '#A78BFA', '#8B5CF6', '#7C3AED', '#6D28D9', // Bright Purples
      '#FBBF24', '#F59E0B', '#D97706', '#B45309', // Bright Oranges
      '#F87171', '#EF4444', '#DC2626', '#B91C1C', // Bright Reds
      '#22D3EE', '#06B6D4', '#0891B2', '#0E7490', // Bright Cyans
      '#FB7185', '#EC4899', '#DB2777', '#BE185D', // Bright Pinks
      '#A3E635', '#84CC16', '#65A30D', '#4D7C0F'  // Bright Limes
    ]

    options.color = defaultColors[Math.abs(hashCode(identifier)) % defaultColors.length]

    if (pattern !== 'auto') {
      options.generator = pattern
    }

    return GeoPattern.generate(identifier, options).toDataUrl()
  }, [isClient, identifier, colors, pattern])

  useEffect(() => {
    if (generatedPattern) {
      setPatternSvg(generatedPattern)
    }
  }, [generatedPattern])

  // Show fallback on server and while loading
  if (!isClient || !patternSvg) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-200 to-gray-300 ${className}`}
        style={{
          width: className.includes('w-full') ? '100%' : size,
          height: className.includes('h-full') ? '100%' : size,
        }}
        role="img"
        aria-label={`Loading pattern for ${identifier}`}
      />
    )
  }

  return (
    <div
      className={`bg-cover bg-center ${className}`}
      style={{
        backgroundImage: `url("${patternSvg}")`,
        width: className.includes('w-full') ? '100%' : size,
        height: className.includes('h-full') ? '100%' : size,
      }}
      role="img"
      aria-label={`Geometric pattern for ${identifier}`}
    />
  )
}

// Helper function to generate consistent hash codes from strings
function hashCode(str: string): number {
  let hash = 0
  if (str.length === 0) return hash
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return hash
}

// Predefined vibrant color palettes for different assessment types
export const assessmentColorPalettes = {
  cognitive: ['#60A5FA', '#3B82F6', '#2563EB', '#1D4ED8'],
  memory: ['#34D399', '#10B981', '#059669', '#047857'],
  executive: ['#A78BFA', '#8B5CF6', '#7C3AED', '#6D28D9'],
  visuospatial: ['#FBBF24', '#F59E0B', '#D97706', '#B45309'],
  language: ['#F87171', '#EF4444', '#DC2626', '#B91C1C'],
  motor: ['#22D3EE', '#06B6D4', '#0891B2', '#0E7490'],
  social: ['#FB7185', '#EC4899', '#DB2777', '#BE185D'],
  assessment: ['#A3E635', '#84CC16', '#65A30D', '#4D7C0F']
}

// Component for assessment-specific patterns
export function AssessmentPatternAvatar({
  assessmentType,
  assessmentName,
  size = 200,
  className = ''
}: {
  assessmentType: keyof typeof assessmentColorPalettes
  assessmentName: string
  size?: number
  className?: string
}) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const colors = assessmentColorPalettes[assessmentType] || assessmentColorPalettes.assessment

  // Choose pattern based on assessment type
  const patternType = useMemo(() => {
    const patterns: Record<string, GeoPatternAvatarProps['pattern']> = {
      cognitive: 'triangles',
      memory: 'overlappingCircles',
      executive: 'chevrons',
      visuospatial: 'squares',
      language: 'sineWaves',
      motor: 'overlappingCircles',
      social: 'overlappingRings',
      assessment: 'tessellation'
    }
    return patterns[assessmentType] || 'auto'
  }, [assessmentType])

  if (!isClient) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-200 to-gray-300 ${className}`}
        style={{
          width: className.includes('w-full') ? '100%' : size,
          height: className.includes('h-full') ? '100%' : size,
        }}
        role="img"
        aria-label={`Loading pattern for ${assessmentName}`}
      />
    )
  }

  return (
    <GeoPatternAvatar
      identifier={assessmentName}
      size={size}
      className={className}
      colors={colors}
      pattern={patternType}
    />
  )
}

// Component for generating patterns based on difficulty
export function DifficultyPatternAvatar({
  title,
  difficulty,
  size = 200,
  className = ''
}: {
  title: string
  difficulty: string
  size?: number
  className?: string
}) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const { colors, pattern } = useMemo(() => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return {
          colors: ['#34D399', '#10B981', '#059669'],
          pattern: 'overlappingCircles' as const
        }
      case 'moderate':
      case 'medium':
        return {
          colors: ['#FBBF24', '#F59E0B', '#D97706'],
          pattern: 'squares' as const
        }
      case 'challenging':
      case 'hard':
        return {
          colors: ['#F87171', '#EF4444', '#DC2626'],
          pattern: 'triangles' as const
        }
      case 'assessment':
        return {
          colors: ['#A78BFA', '#8B5CF6', '#7C3AED'],
          pattern: 'tessellation' as const
        }
      default:
        return {
          colors: ['#60A5FA', '#3B82F6', '#2563EB'],
          pattern: 'chevrons' as const
        }
    }
  }, [difficulty])

  if (!isClient) {
    return (
      <div
        className={`bg-gradient-to-br from-gray-200 to-gray-300 ${className}`}
        style={{
          width: className.includes('w-full') ? '100%' : size,
          height: className.includes('h-full') ? '100%' : size,
        }}
        role="img"
        aria-label={`Loading pattern for ${title}`}
      />
    )
  }

  return (
    <GeoPatternAvatar
      identifier={title}
      size={size}
      className={className}
      colors={colors}
      pattern={pattern}
    />
  )
}
