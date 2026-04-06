"use client"

import { useMemo } from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface DataPoint {
  date: string
  value: number
  label?: string
}

interface PerformanceGraphProps {
  data: DataPoint[]
  title: string
  metric: string
  color?: string
  height?: number
}

export function PerformanceGraph({
  data,
  title,
  metric,
  color = '#3B82F6',
  height = 200
}: PerformanceGraphProps) {
  const stats = useMemo(() => {
    if (data.length === 0) return { trend: 'stable', change: 0, average: 0, max: 0, min: 0 }

    const values = data.map(d => d.value)
    const average = values.reduce((a, b) => a + b, 0) / values.length
    const max = Math.max(...values)
    const min = Math.min(...values)

    // Calculate trend (comparing first half to second half)
    const midpoint = Math.floor(values.length / 2)
    const firstHalf = values.slice(0, midpoint)
    const secondHalf = values.slice(midpoint)

    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length

    const change = ((secondAvg - firstAvg) / firstAvg) * 100
    const trend = change > 5 ? 'improving' : change < -5 ? 'declining' : 'stable'

    return { trend, change, average, max, min }
  }, [data])

  const normalizedData = useMemo(() => {
    if (data.length === 0) return []

    const values = data.map(d => d.value)
    const max = Math.max(...values)
    const min = Math.min(...values)
    const range = max - min || 1

    return data.map(d => ({
      ...d,
      normalized: ((d.value - min) / range) * 100
    }))
  }, [data])

  const getTrendIcon = () => {
    if (stats.trend === 'improving') return <TrendingUp className="h-5 w-5 text-emerald-600" />
    if (stats.trend === 'declining') return <TrendingDown className="h-5 w-5 text-red-600" />
    return <Minus className="h-5 w-5 text-slate-600" />
  }

  const getTrendColor = () => {
    if (stats.trend === 'improving') return 'text-emerald-600'
    if (stats.trend === 'declining') return 'text-red-600'
    return 'text-slate-600'
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-48 text-slate-400">
          <p>No data available yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <div className="flex items-center gap-2">
          {getTrendIcon()}
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {stats.change > 0 ? '+' : ''}{stats.change.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Average</p>
          <p className="text-lg font-bold text-slate-900">{stats.average.toFixed(1)}</p>
          <p className="text-xs text-slate-500">{metric}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Best</p>
          <p className="text-lg font-bold text-emerald-600">{stats.max.toFixed(1)}</p>
          <p className="text-xs text-slate-500">{metric}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-600 mb-1">Min</p>
          <p className="text-lg font-bold text-slate-600">{stats.min.toFixed(1)}</p>
          <p className="text-xs text-slate-500">{metric}</p>
        </div>
      </div>

      {/* Graph */}
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" className="overflow-visible">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="0"
              y1={`${y}%`}
              x2="100%"
              y2={`${y}%`}
              stroke="#E2E8F0"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          {/* Area fill */}
          <defs>
            <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <path
            d={
              normalizedData.length > 0
                ? `M 0 ${height} ` +
                  normalizedData
                    .map((d, i) => {
                      const x = (i / (normalizedData.length - 1)) * 100
                      const y = height - (d.normalized / 100) * height
                      return `L ${x}% ${y}`
                    })
                    .join(' ') +
                  ` L 100% ${height} Z`
                : ''
            }
            fill={`url(#gradient-${title})`}
          />

          {/* Line */}
          <polyline
            points={normalizedData
              .map((d, i) => {
                const x = (i / (normalizedData.length - 1)) * 100
                const y = height - (d.normalized / 100) * height
                return `${x}%,${y}`
              })
              .join(' ')}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {normalizedData.map((d, i) => {
            const x = (i / (normalizedData.length - 1)) * 100
            const y = height - (d.normalized / 100) * height
            return (
              <g key={i}>
                <circle
                  cx={`${x}%`}
                  cy={y}
                  r="5"
                  fill="white"
                  stroke={color}
                  strokeWidth="3"
                  className="cursor-pointer hover:r-6 transition-all"
                />
                <title>{`${d.label || d.date}: ${d.value} ${metric}`}</title>
              </g>
            )
          })}
        </svg>
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-4 text-xs text-slate-600">
        {normalizedData.length > 0 && (
          <>
            <span>{normalizedData[0].date}</span>
            {normalizedData.length > 2 && (
              <span>{normalizedData[Math.floor(normalizedData.length / 2)].date}</span>
            )}
            <span>{normalizedData[normalizedData.length - 1].date}</span>
          </>
        )}
      </div>
    </div>
  )
}
