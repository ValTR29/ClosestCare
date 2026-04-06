"use client"

import { useMemo } from 'react'
import { PieChart } from 'lucide-react'

interface EffortData {
  low: number
  medium: number
  high: number
}

interface EffortDistributionProps {
  data: EffortData
  title?: string
  size?: number
}

export function EffortDistribution({
  data,
  title = "Intensity Distribution",
  size = 200
}: EffortDistributionProps) {
  const chartData = useMemo(() => {
    const total = data.low + data.medium + data.high

    if (total === 0) {
      return []
    }

    const segments = [
      {
        label: 'Low Intensity',
        value: data.low,
        percentage: (data.low / total) * 100,
        color: '#10B981', // emerald-500
        darkColor: '#059669' // emerald-600
      },
      {
        label: 'Medium Intensity',
        value: data.medium,
        percentage: (data.medium / total) * 100,
        color: '#F59E0B', // amber-500
        darkColor: '#D97706' // amber-600
      },
      {
        label: 'High Intensity',
        value: data.high,
        percentage: (data.high / total) * 100,
        color: '#EF4444', // red-500
        darkColor: '#DC2626' // red-600
      }
    ].filter(s => s.value > 0)

    return segments
  }, [data])

  const svgData = useMemo(() => {
    let currentAngle = -90 // Start from top

    return chartData.map(segment => {
      const angle = (segment.percentage / 100) * 360
      const startAngle = currentAngle
      const endAngle = currentAngle + angle

      // Calculate path for pie slice
      const startRad = (startAngle * Math.PI) / 180
      const endRad = (endAngle * Math.PI) / 180

      const center = size / 2
      const radius = size / 2 - 10

      const x1 = center + radius * Math.cos(startRad)
      const y1 = center + radius * Math.sin(startRad)
      const x2 = center + radius * Math.cos(endRad)
      const y2 = center + radius * Math.sin(endRad)

      const largeArc = angle > 180 ? 1 : 0

      const pathData = [
        `M ${center} ${center}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ')

      // Calculate label position (middle of the slice)
      const labelAngle = startAngle + angle / 2
      const labelRad = (labelAngle * Math.PI) / 180
      const labelRadius = radius * 0.7
      const labelX = center + labelRadius * Math.cos(labelRad)
      const labelY = center + labelRadius * Math.sin(labelRad)

      currentAngle = endAngle

      return {
        ...segment,
        pathData,
        labelX,
        labelY
      }
    })
  }, [chartData, size])

  const total = data.low + data.medium + data.high

  if (total === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
        <div className="flex items-center justify-center h-64 text-slate-400">
          <p>No intensity data available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <PieChart className="h-5 w-5 text-blue-600" />
        <h3 className="font-semibold text-slate-900">{title}</h3>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Pie Chart */}
        <div className="relative">
          <svg width={size} height={size} className="transform hover:scale-105 transition-transform">
            {svgData.map((segment, i) => (
              <g key={i}>
                {/* Pie slice */}
                <path
                  d={segment.pathData}
                  fill={segment.color}
                  stroke="white"
                  strokeWidth="2"
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                />

                {/* Percentage label */}
                {segment.percentage > 5 && (
                  <text
                    x={segment.labelX}
                    y={segment.labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-sm font-bold fill-white pointer-events-none"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
                  >
                    {segment.percentage.toFixed(0)}%
                  </text>
                )}
              </g>
            ))}

            {/* Center circle with total */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 4}
              fill="white"
              stroke="#E2E8F0"
              strokeWidth="2"
            />
            <text
              x={size / 2}
              y={size / 2 - 10}
              textAnchor="middle"
              className="text-2xl font-bold fill-slate-900"
            >
              {total}
            </text>
            <text
              x={size / 2}
              y={size / 2 + 12}
              textAnchor="middle"
              className="text-xs fill-slate-600"
            >
              Sessions
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="space-y-4 flex-1">
          {svgData.map((segment, i) => (
            <div key={i} className="flex items-center justify-between gap-4 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="flex items-center gap-3">
                <div
                  className="h-4 w-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: segment.color }}
                />
                <div>
                  <p className="font-medium text-slate-900">{segment.label}</p>
                  <p className="text-xs text-slate-600">{segment.percentage.toFixed(1)}% of total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-slate-900">{segment.value}</p>
                <p className="text-xs text-slate-600">sessions</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <p className="text-sm text-slate-700 mb-2 font-medium">Recommendations:</p>
        <ul className="space-y-1 text-sm text-slate-600">
          {data.high > data.low + data.medium && (
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">⚠</span>
              <span>Consider adding more low-intensity recovery sessions to prevent overtraining</span>
            </li>
          )}
          {data.low > data.medium + data.high && (
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">ℹ</span>
              <span>Try gradually increasing workout intensity for better fitness gains</span>
            </li>
          )}
          {Math.abs(data.low - data.medium) < 5 && Math.abs(data.medium - data.high) < 5 && (
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-0.5">✓</span>
              <span>Great balance! You&apos;re mixing intensity levels effectively</span>
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
