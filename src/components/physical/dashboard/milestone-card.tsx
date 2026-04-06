/**
 * Milestone Card Component
 * Displays achievement or milestone with icon and date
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

interface MilestoneCardProps {
  milestone: {
    type: 'achievement' | 'milestone'
    title: string
    date: Date
    icon: string
  }
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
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

  const IconComponent = getIconComponent(milestone.icon)

  return (
    <div
      className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200 hover:border-blue-400 transition-all duration-200">
      <div className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center flex-shrink-0">
        <IconComponent className="h-5 w-5 text-blue-600" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-slate-900 text-sm">{milestone.title}</h4>
        <p className="text-xs text-slate-600 mt-1">
          {format(milestone.date, 'MMM dd, yyyy')}
        </p>
      </div>
      <div className={`px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0 ${
        milestone.type === 'achievement'
          ? 'bg-blue-600 text-white'
          : 'bg-blue-200 text-blue-900'
      }`}>
        {milestone.type === 'achievement' ? 'Achievement' : 'Milestone'}
      </div>
    </div>
  )
}
