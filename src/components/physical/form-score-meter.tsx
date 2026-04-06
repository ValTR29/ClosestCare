"use client"

import { useEffect, useState } from 'react'
import { Activity } from 'lucide-react'

interface FormScoreMeterProps {
  score: number // 0-100
  trend?: 'improving' | 'stable' | 'declining'
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function FormScoreMeter({ score, trend, showLabel = true, size = 'md' }: FormScoreMeterProps) {
  const [displayScore, setDisplayScore] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // Smooth score animation
  useEffect(() => {
    setIsAnimating(true)
    const duration = 500 // ms
    const steps = 30
    const increment = (score - displayScore) / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      if (currentStep >= steps) {
        setDisplayScore(score)
        setIsAnimating(false)
        clearInterval(timer)
      } else {
        setDisplayScore(prev => prev + increment)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [score])

  // Color based on score
  const getScoreColor = (value: number) => {
    if (value >= 90) return 'text-emerald-600'
    if (value >= 75) return 'text-blue-600'
    if (value >= 60) return 'text-yellow-600'
    if (value >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const getScoreLabel = (value: number) => {
    if (value >= 90) return 'Excellent'
    if (value >= 75) return 'Great'
    if (value >= 60) return 'Good'
    if (value >= 40) return 'Fair'
    return 'Needs Work'
  }

  const getBarColor = (value: number) => {
    if (value >= 90) return 'bg-gradient-to-r from-emerald-500 to-emerald-600'
    if (value >= 75) return 'bg-gradient-to-r from-blue-500 to-blue-600'
    if (value >= 60) return 'bg-gradient-to-r from-yellow-500 to-yellow-600'
    if (value >= 40) return 'bg-gradient-to-r from-orange-500 to-orange-600'
    return 'bg-gradient-to-r from-red-500 to-red-600'
  }

  const getTrendIcon = () => {
    if (!trend) return null
    if (trend === 'improving') return '↗'
    if (trend === 'declining') return '↘'
    return '→'
  }

  const getTrendColor = () => {
    if (!trend) return ''
    if (trend === 'improving') return 'text-emerald-600'
    if (trend === 'declining') return 'text-red-600'
    return 'text-slate-600'
  }

  const sizes = {
    sm: { height: 'h-2', text: 'text-sm', icon: 'h-4 w-4' },
    md: { height: 'h-3', text: 'text-base', icon: 'h-5 w-5' },
    lg: { height: 'h-4', text: 'text-lg', icon: 'h-6 w-6' },
  }

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Activity className={`${sizes[size].icon} ${getScoreColor(displayScore)}`} />
            <span className={`font-semibold ${sizes[size].text} ${getScoreColor(displayScore)}`}>
              Form Quality
            </span>
          </div>
          <div className="flex items-center gap-2">
            {trend && (
              <span className={`text-sm font-medium ${getTrendColor()}`}>
                {getTrendIcon()}
              </span>
            )}
            <span className={`font-bold ${sizes[size].text} ${getScoreColor(displayScore)} tabular-nums`}>
              {Math.round(displayScore)}%
            </span>
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="relative w-full bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`${sizes[size].height} ${getBarColor(displayScore)} rounded-full transition-all duration-500 ease-out ${
            isAnimating ? 'animate-pulse' : ''
          }`}
          style={{ width: `${Math.min(100, Math.max(0, displayScore))}%` }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </div>
      </div>

      {showLabel && (
        <div className="flex justify-between items-center mt-2">
          <span className={`text-xs ${getScoreColor(displayScore)} font-medium`}>
            {getScoreLabel(displayScore)}
          </span>
          <div className="flex gap-1">
            {/* Mini indicator dots */}
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition-all ${
                  displayScore >= (i + 1) * 20
                    ? getBarColor(displayScore).replace('bg-gradient-to-r', 'bg-gradient-to-br')
                    : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
