"use client"

import { useMemo } from 'react'

interface BodyPartData {
  name: string
  value: number // 0-100
  color?: string
}

interface BodyPartRadarProps {
  data: BodyPartData[]
  title?: string
  size?: number
}

export function BodyPartRadar({ data, title = "Muscle Group Focus", size = 300 }: BodyPartRadarProps) {
  const center = size / 2
  const radius = (size / 2) - 40
  const levels = 5

  const coordinates = useMemo(() => {
    const angleStep = (2 * Math.PI) / data.length

    return data.map((item, index) => {
      const angle = angleStep * index - Math.PI / 2 // Start from top
      const normalizedValue = item.value / 100
      const r = radius * normalizedValue

      return {
        x: center + r * Math.cos(angle),
        y: center + r * Math.sin(angle),
        labelX: center + (radius + 25) * Math.cos(angle),
        labelY: center + (radius + 25) * Math.sin(angle),
        angle,
        ...item
      }
    })
  }, [data, center, radius])

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-slate-400">
          <p>No muscle group data available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <h3 className="font-semibold text-slate-900 mb-4">{title}</h3>

      <div className="flex items-center justify-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Background circles (levels) */}
          {Array.from({ length: levels }).map((_, i) => {
            const r = (radius / levels) * (i + 1)
            return (
              <circle
                key={i}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            )
          })}

          {/* Radial lines */}
          {coordinates.map((coord, i) => (
            <line
              key={`line-${i}`}
              x1={center}
              y1={center}
              x2={center + radius * Math.cos(coord.angle)}
              y2={center + radius * Math.sin(coord.angle)}
              stroke="#E2E8F0"
              strokeWidth="1"
            />
          ))}

          {/* Data area fill */}
          <defs>
            <linearGradient id="radarGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <polygon
            points={coordinates.map(c => `${c.x},${c.y}`).join(' ')}
            fill="url(#radarGradient)"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {coordinates.map((coord, i) => (
            <g key={`point-${i}`}>
              <circle
                cx={coord.x}
                cy={coord.y}
                r="5"
                fill="white"
                stroke="#3B82F6"
                strokeWidth="3"
              />
              <title>{`${coord.name}: ${coord.value}%`}</title>
            </g>
          ))}

          {/* Labels */}
          {coordinates.map((coord, i) => {
            const textAnchor =
              coord.labelX > center + 5
                ? 'start'
                : coord.labelX < center - 5
                ? 'end'
                : 'middle'

            return (
              <g key={`label-${i}`}>
                <text
                  x={coord.labelX}
                  y={coord.labelY}
                  textAnchor={textAnchor}
                  className="text-xs font-medium fill-slate-700"
                  dominantBaseline="middle"
                >
                  {coord.name}
                </text>
                <text
                  x={coord.labelX}
                  y={coord.labelY + 12}
                  textAnchor={textAnchor}
                  className="text-xs fill-slate-500"
                  dominantBaseline="middle"
                >
                  {coord.value}%
                </text>
              </g>
            )
          })}

          {/* Center point */}
          <circle cx={center} cy={center} r="3" fill="#3B82F6" />
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {data.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color || '#3B82F6' }}
            />
            <span className="text-sm text-slate-700">{item.name}</span>
            <span className="text-sm text-slate-500 ml-auto">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
