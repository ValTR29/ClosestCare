/**
 * Achievement Card Component
 * Displays unlocked achievements with tier colors
 */

import React from 'react'
import { format } from 'date-fns'
import {
  Trophy,
  Sunrise,
  Flame,
  Target,
  Activity,
  Star,
  Award,
  Zap,
  Check,
  Dumbbell,
} from 'lucide-react'

interface AchievementCardProps {
  achievement: {
    id: string
    title: string
    description: string
    icon: string
    tier: 'bronze' | 'silver' | 'gold' | 'platinum'
    unlockedAt?: string
  }
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  const getIconComponent = (iconName: string) => {
    const icons: Record<string, React.ElementType> = {
      Trophy,
      Sunrise,
      Flame,
      Target,
      Activity,
      Star,
      Award,
      Zap,
      Check,
      Dumbbell,
    }
    return icons[iconName] || Trophy
  }

  const IconComponent = getIconComponent(achievement.icon)

  // All use blue palette
  const tierColors = {
    bronze: 'border-blue-200 bg-blue-50',
    silver: 'border-blue-300 bg-blue-100',
    gold: 'border-blue-400 bg-blue-100',
    platinum: 'border-blue-500 bg-blue-200',
  }

  return (
    <div className={`p-4 rounded-lg border-2 ${tierColors[achievement.tier]} hover:border-blue-400 transition-all duration-200`}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center flex-shrink-0">
          <IconComponent className="h-5 w-5 text-blue-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-slate-900 text-sm">{achievement.title}</h4>
          <p className="text-xs text-slate-600 mt-1 line-clamp-2">{achievement.description}</p>
          {achievement.unlockedAt && (
            <p className="text-[11px] text-slate-500 mt-2">
              {format(new Date(achievement.unlockedAt), 'MMM dd, yyyy')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
