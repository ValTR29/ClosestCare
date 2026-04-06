// @ts-nocheck
"use client"
// @ts-nocheck

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain } from 'lucide-react'

interface RadarDataPoint {
  domain: string
  score: number
  maxScore: number
  percentile: number
  color: string
}

interface CognitiveRadarChartProps {
  data: RadarDataPoint[]
  title?: string
  showPercentiles?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function CognitiveRadarChart({
  data,
  title = 'Cognitive Profile',
  showPercentiles = true,
  size = 'md'
}: CognitiveRadarChartProps) {
  const dimensions = {
    sm: { width: 300, height: 300, radius: 100 },
    md: { width: 400, height: 400, radius: 150 },
    lg: { width: 500, height: 500, radius: 200 }
  }

  const { width, height, radius } = dimensions[size]
  const center = { x: width / 2, y: height / 2 }
  const numDomains = data.length

  // Calculate angles for each domain
  const angles = data.map((_, index) => (index * 2 * Math.PI) / numDomains - Math.PI / 2)

  // Calculate points for score and percentile polygons
  const getPolygonPoints = (values: number[], maxValue: number) => {
    return angles.map((angle, index) => {
      const value = values[index]
      const distance = (value / maxValue) * radius
      return {
        x: center.x + distance * Math.cos(angle),
        y: center.y + distance * Math.sin(angle)
      }
    })
  }

  const scorePoints = getPolygonPoints(
    data.map(d => d.score),
    Math.max(...data.map(d => d.maxScore))
  )

  const percentilePoints = showPercentiles
    ? getPolygonPoints(
        data.map(d => d.percentile),
        100
      )
    : []

  // Generate grid circles
  const gridLevels = 5
  const gridCircles = Array.from({ length: gridLevels }, (_, i) => (i + 1) * (radius / gridLevels))

  // Generate axis lines and labels
  const axisData = angles.map((angle, index) => ({
    angle,
    domain: data[index],
    endX: center.x + radius * Math.cos(angle),
    endY: center.y + radius * Math.sin(angle),
    labelX: center.x + (radius + 30) * Math.cos(angle),
    labelY: center.y + (radius + 30) * Math.sin(angle)
  }))

  const pointsToString = (points: { x: number; y: number }[]) =>
    points.map(p => `${p.x},${p.y}`).join(' ')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-600" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          {/* SVG Radar Chart */}
          <svg width={width} height={height} className="border border-gray-200 rounded-lg bg-white">
            {/* Grid circles */}
            {gridCircles.map((r, index) => (
              <circle
                key={index}
                cx={center.x}
                cy={center.y}
                r={r}
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="1"
                opacity={0.6}
              />
            ))}

            {/* Axis lines */}
            {axisData.map((axis, index) => (
              <line
                key={index}
                x1={center.x}
                y1={center.y}
                x2={axis.endX}
                y2={axis.endY}
                stroke="#d1d5db"
                strokeWidth="1"
              />
            ))}

            {/* Percentile polygon (background) */}
            {showPercentiles && percentilePoints.length > 0 && (
              <polygon
                points={pointsToString(percentilePoints)}
                fill="rgba(59, 130, 246, 0.1)"
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            )}

            {/* Score polygon */}
            <polygon
              points={pointsToString(scorePoints)}
              fill="rgba(139, 92, 246, 0.2)"
              stroke="#8b5cf6"
              strokeWidth="3"
            />

            {/* Score points */}
            {scorePoints.map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="6"
                fill={data[index].color || '#8b5cf6'}
                stroke="white"
                strokeWidth="2"
                className="hover:r-8 transition-all cursor-pointer"
              >
                <title>{`${data[index].domain}: ${data[index].score}/${data[index].maxScore} (${data[index].percentile}th percentile)`}</title>
              </circle>
            ))}

            {/* Percentile points */}
            {showPercentiles && percentilePoints.map((point, index) => (
              <circle
                key={`percentile-${index}`}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="rgba(59, 130, 246, 0.7)"
                stroke="white"
                strokeWidth="1"
              >
                <title>{`${data[index].domain} Percentile: ${data[index].percentile}th`}</title>
              </circle>
            ))}

            {/* Domain labels */}
            {axisData.map((axis, index) => {
              const isRightSide = axis.labelX > center.x

              return (
                <g key={`label-${index}`}>
                  {/* Label background */}
                  <rect
                    x={axis.labelX - (isRightSide ? 0 : 80)}
                    y={axis.labelY - 12}
                    width="80"
                    height="24"
                    fill="white"
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    rx="4"
                    opacity="0.9"
                  />

                  {/* Label text */}
                  <text
                    x={axis.labelX - (isRightSide ? -40 : 40)}
                    y={axis.labelY + 4}
                    textAnchor="middle"
                    className="text-xs font-medium fill-gray-700"
                  >
                    {axis.domain.domain}
                  </text>
                </g>
              )
            })}

            {/* Center point */}
            <circle
              cx={center.x}
              cy={center.y}
              r="4"
              fill="#6b7280"
              stroke="white"
              strokeWidth="2"
            />
          </svg>

          {/* Legend */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Your Scores</span>
            </div>
            {showPercentiles && (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border border-dashed rounded-full bg-accent"></div>
                <span className="text-sm text-gray-600">Percentiles</span>
              </div>
            )}
          </div>

          {/* Domain Summary */}
          <div className="w-full space-y-2">
            {data.map((domain) => (
              <div
                key={domain.domain}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: domain.color || '#8b5cf6' }}
                  ></div>
                  <span className="font-medium text-gray-900">{domain.domain}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600">
                    {domain.score}/{domain.maxScore}
                  </span>
                  <span className="text-gray-600">
                    {domain.percentile}th %ile
                  </span>
                  <div
                    className="px-2 py-1 rounded text-xs font-medium"
                    style={{
                      backgroundColor: `${domain.color || '#8b5cf6'}20`,
                      color: domain.color || '#8b5cf6'
                    }}
                  >
                    {Math.round((domain.score / domain.maxScore) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
