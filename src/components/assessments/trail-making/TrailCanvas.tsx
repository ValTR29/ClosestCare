// @ts-nocheck
'use client'
// @ts-nocheck

import React, { useEffect, useRef, useCallback } from 'react'
import { Circle, PathPoint } from './types'
import { CIRCLE_RADIUS } from './constants'

interface TrailCanvasProps {
  circles: Circle[]
  currentIndex: number
  path: PathPoint[]
  onCircleClick: (x: number, y: number) => void
  isComplete: boolean
}

export function TrailCanvas({
  circles,
  currentIndex,
  path,
  onCircleClick,
  isComplete
}: TrailCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    canvas.width = Math.min(800, rect.width - 40)
    canvas.height = 500

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const drawCircles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw connections
    ctx.strokeStyle = '#3b82f6'
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let i = 0; i < path.length - 1; i++) {
      const current = path[i]
      const next = path[i + 1]
      if (i === 0) {
        ctx.moveTo(current.x, current.y)
      }
      ctx.lineTo(next.x, next.y)
    }
    ctx.stroke()

    // Draw circles
    circles.forEach((circle, index) => {
      const isNext = circle.isNext
      const isCompleted = index < currentIndex

      // Pulsating ring for current target
      if (isNext && !isComplete) {
        ctx.beginPath()
        ctx.arc(circle.x, circle.y, CIRCLE_RADIUS + 13, 0, 2 * Math.PI)
        ctx.strokeStyle = '#3b82f6'
        ctx.lineWidth = 1.5
        ctx.globalAlpha = 0.3
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      // Circle background
      ctx.beginPath()
      ctx.arc(circle.x, circle.y, CIRCLE_RADIUS, 0, 2 * Math.PI)

      if (isCompleted) {
        ctx.fillStyle = '#3b82f6'
      } else if (isNext) {
        ctx.fillStyle = '#60a5fa'
      } else {
        ctx.fillStyle = '#f3f4f6'
      }
      ctx.fill()

      // Circle border
      ctx.strokeStyle = isNext ? '#1d4ed8' : '#9ca3af'
      ctx.lineWidth = isNext ? 3 : 2
      ctx.stroke()

      // Label
      ctx.fillStyle = isCompleted || isNext ? 'white' : '#374151'
      ctx.font = 'bold 16px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(circle.label, circle.x, circle.y)
    })

    // Add pulsating animation style
    const style = document.createElement('style')
    style.textContent = `
      @keyframes pulse-ring {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 0; }
      }
    `
    if (!document.head.querySelector('style[data-trail-animation]')) {
      style.setAttribute('data-trail-animation', 'true')
      document.head.appendChild(style)
    }
  }, [circles, currentIndex, path, isComplete])

  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    if (isComplete) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    onCircleClick(x, y)
  }, [isComplete, onCircleClick])

  useEffect(() => {
    setupCanvas()
    window.addEventListener('resize', setupCanvas)
    return () => window.removeEventListener('resize', setupCanvas)
  }, [setupCanvas])

  useEffect(() => {
    drawCircles()

    // Animate pulsating effect
    const interval = setInterval(drawCircles, 50)
    return () => clearInterval(interval)
  }, [drawCircles])

  return (
    <div ref={containerRef} className="flex justify-center">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="border-2 border-gray-200 rounded-lg cursor-crosshair bg-white shadow-sm"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
    </div>
  )
}
