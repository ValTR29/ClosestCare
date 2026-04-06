/**
 * Stats Card Component
 * Displays key statistics with icon and value
 */

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import type { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  color: 'blue' | 'green' | 'orange' | 'purple'
}

export function StatsCard({ icon: Icon, label, value, color }: StatsCardProps) {
  // All use blue palette with different shades
  const colorClasses = {
    blue: 'bg-blue-600/10 text-blue-600',
    green: 'bg-blue-600/10 text-blue-600',
    orange: 'bg-blue-600/10 text-blue-600',
    purple: 'bg-blue-600/10 text-blue-600',
  }

  return (
    <Card className="border-2 border-slate-200 transition-all duration-200">
      <CardContent className="px-5">
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`h-10 w-10 rounded-xl ${colorClasses[color]} flex items-center justify-center flex-shrink-0`}>
            <Icon className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-slate-700">{label}</p>
        </div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </CardContent>
    </Card>
  )
}
