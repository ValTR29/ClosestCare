/**
 * Achievement Notification Component
 * Show toast/modal when achievements are unlocked
 */

'use client'

import React, { useEffect } from 'react'
import { useAchievements } from '@/hooks/useAchievements'
import { Achievement, TIER_COLORS, TIER_LABELS } from '@/types/achievements'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X, Sparkles } from 'lucide-react'
import { format } from 'date-fns'

export function AchievementNotificationProvider({ children }: { children: React.ReactNode }) {
  const { newlyUnlocked, clearNewlyUnlocked } = useAchievements()
  const [visible, setVisible] = React.useState(false)

  useEffect(() => {
    if (newlyUnlocked.length > 0) {
      setVisible(true)
    }
  }, [newlyUnlocked])

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => clearNewlyUnlocked(), 300) // Wait for animation
  }

  if (!visible || newlyUnlocked.length === 0) {
    return <>{children}</>
  }

  return (
    <>
      {children}
      <AchievementToast achievements={newlyUnlocked} onClose={handleClose} />
    </>
  )
}

interface AchievementToastProps {
  achievements: Achievement[]
  onClose: () => void
}

function AchievementToast({ achievements, onClose }: AchievementToastProps) {
  const achievement = achievements[0] // Show first achievement

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
      <Card className={`w-96 border-2 ${TIER_COLORS[achievement.tier]} shadow-2xl`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h3 className="font-bold text-slate-900">Achievement Unlocked!</h3>
            </div>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onClose} aria-label="Close notification">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Achievement Details */}
          <div className="flex items-start gap-4">
            <div className="text-5xl">{achievement.icon}</div>
            <div className="flex-1">
              <h4 className="font-bold text-lg text-slate-900 mb-1">{achievement.title}</h4>
              <p className="text-sm text-slate-600 mb-2">{achievement.description}</p>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-semibold px-2 py-1 rounded ${TIER_COLORS[achievement.tier]}`}>
                  {TIER_LABELS[achievement.tier]}
                </span>
                {achievement.unlockedAt && (
                  <span className="text-xs text-slate-500">
                    {format(new Date(achievement.unlockedAt), 'MMM dd, yyyy')}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Multiple achievements indicator */}
          {achievements.length > 1 && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600 text-center">
                +{achievements.length - 1} more achievement{achievements.length > 2 ? 's' : ''} unlocked
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
