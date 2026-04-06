"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Maximize2,
  Minimize2,
  Grid3x3,
  User,
  Target,
  Zap,
  Eye,
  EyeOff
} from 'lucide-react'

interface ARExerciseGuideProps {
  exerciseType: string
  isActive: boolean
  onGuideComplete?: () => void
}

interface GuidePoint {
  x: number // 0-1 normalized
  y: number // 0-1 normalized
  label: string
  instruction: string
  color: string
}

interface ExerciseGuide {
  name: string
  points: GuidePoint[]
  instructions: string[]
  targetZone?: { x: number; y: number; width: number; height: number }
}

export function ARExerciseGuide({ exerciseType, isActive, onGuideComplete }: ARExerciseGuideProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isARActive, setIsARActive] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [showGrid, setShowGrid] = useState(true)
  const [showTargetZone, setShowTargetZone] = useState(true)
  const [showInstructions, setShowInstructions] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const [calibrated, setCalibrated] = useState(false)

  // Exercise-specific guides
  const exerciseGuides: Record<string, ExerciseGuide> = {
    'strength': {
      name: 'Strength Training',
      points: [
        { x: 0.5, y: 0.2, label: 'Head', instruction: 'Keep head neutral', color: '#3B82F6' },
        { x: 0.3, y: 0.35, label: 'Left Shoulder', instruction: 'Shoulders back', color: '#10B981' },
        { x: 0.7, y: 0.35, label: 'Right Shoulder', instruction: 'Level shoulders', color: '#10B981' },
        { x: 0.5, y: 0.5, label: 'Core', instruction: 'Engage core', color: '#F59E0B' },
        { x: 0.3, y: 0.75, label: 'Left Knee', instruction: 'Slight bend', color: '#EF4444' },
        { x: 0.7, y: 0.75, label: 'Right Knee', instruction: 'Align with toes', color: '#EF4444' },
      ],
      instructions: [
        '1. Stand in the target zone',
        '2. Position yourself in frame',
        '3. Follow the guide points',
        '4. Maintain proper form'
      ],
      targetZone: { x: 0.25, y: 0.15, width: 0.5, height: 0.7 }
    },
    'balance': {
      name: 'Balance Exercise',
      points: [
        { x: 0.5, y: 0.15, label: 'Head', instruction: 'Eyes forward', color: '#3B82F6' },
        { x: 0.5, y: 0.5, label: 'Center of Gravity', instruction: 'Stay centered', color: '#F59E0B' },
        { x: 0.5, y: 0.85, label: 'Base', instruction: 'Stable foundation', color: '#EF4444' },
      ],
      instructions: [
        '1. Stand on one foot',
        '2. Keep center dot stable',
        '3. Hold for 10 seconds',
        '4. Switch sides'
      ],
      targetZone: { x: 0.35, y: 0.2, width: 0.3, height: 0.6 }
    },
    'flexibility': {
      name: 'Flexibility & Stretching',
      points: [
        { x: 0.5, y: 0.25, label: 'Upper Body', instruction: 'Reach upward', color: '#3B82F6' },
        { x: 0.5, y: 0.5, label: 'Torso', instruction: 'Gentle stretch', color: '#10B981' },
        { x: 0.3, y: 0.7, label: 'Left Leg', instruction: 'Keep straight', color: '#EF4444' },
        { x: 0.7, y: 0.7, label: 'Right Leg', instruction: 'Keep straight', color: '#EF4444' },
      ],
      instructions: [
        '1. Move into the stretch slowly',
        '2. Hold at comfortable tension',
        '3. Breathe deeply',
        '4. No bouncing'
      ],
      targetZone: { x: 0.2, y: 0.1, width: 0.6, height: 0.8 }
    }
  }

  const currentGuide = exerciseGuides[exerciseType] || exerciseGuides['strength']

  // Start AR camera
  const startAR = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user',
        },
        audio: false,
      })

      setStream(mediaStream)

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream

        // Force immediate enable - don't wait for anything
        setTimeout(() => {
          setIsARActive(true)
        }, 100) // Small delay to let stream attach
      }
    } catch (err: any) {
      const errorMsg = err.name === 'NotAllowedError'
        ? 'Camera access denied. Please allow camera permissions in your browser.'
        : err.name === 'NotFoundError'
        ? 'No camera found. Please connect a camera and try again.'
        : 'Failed to start AR camera. Please try again.'

      console.error('AR camera error:', err)
      alert(errorMsg)
    }
  }

  // Stop AR camera
  const stopAR = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
      setIsARActive(false)
    }
  }

  useEffect(() => {
    if (isActive && !isARActive) {
      startAR()
    }
    if (!isActive && isARActive) {
      stopAR()
    }
  }, [isActive, isARActive])

  // Draw AR overlays
  useEffect(() => {
    if (!isARActive || !videoRef.current || !canvasRef.current) return

    let animationFrameId: number

    const drawOverlay = () => {
      const canvas = canvasRef.current
      const video = videoRef.current
      if (!canvas || !video) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw grid if enabled
      if (showGrid) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
        ctx.lineWidth = 1

        const gridSize = 10
        for (let i = 0; i <= gridSize; i++) {
          const x = (i / gridSize) * canvas.width
          const y = (i / gridSize) * canvas.height

          // Vertical lines
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.lineTo(x, canvas.height)
          ctx.stroke()

          // Horizontal lines
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(canvas.width, y)
          ctx.stroke()
        }

        // Center crosshair
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
        ctx.lineWidth = 2
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const crosshairSize = 30

        ctx.beginPath()
        ctx.moveTo(centerX - crosshairSize, centerY)
        ctx.lineTo(centerX + crosshairSize, centerY)
        ctx.moveTo(centerX, centerY - crosshairSize)
        ctx.lineTo(centerX, centerY + crosshairSize)
        ctx.stroke()
      }

      // Draw target zone if enabled
      if (showTargetZone && currentGuide.targetZone) {
        const zone = currentGuide.targetZone
        const zoneX = zone.x * canvas.width
        const zoneY = zone.y * canvas.height
        const zoneW = zone.width * canvas.width
        const zoneH = zone.height * canvas.height

        // Animated border
        const time = Date.now() / 1000
        const pulseOpacity = 0.3 + Math.sin(time * 2) * 0.2

        ctx.strokeStyle = `rgba(59, 130, 246, ${pulseOpacity})`
        ctx.lineWidth = 4
        ctx.setLineDash([20, 10])
        ctx.strokeRect(zoneX, zoneY, zoneW, zoneH)
        ctx.setLineDash([])

        // Corner markers
        const cornerSize = 30
        ctx.strokeStyle = '#3B82F6'
        ctx.lineWidth = 4

        // Top-left
        ctx.beginPath()
        ctx.moveTo(zoneX, zoneY + cornerSize)
        ctx.lineTo(zoneX, zoneY)
        ctx.lineTo(zoneX + cornerSize, zoneY)
        ctx.stroke()

        // Top-right
        ctx.beginPath()
        ctx.moveTo(zoneX + zoneW - cornerSize, zoneY)
        ctx.lineTo(zoneX + zoneW, zoneY)
        ctx.lineTo(zoneX + zoneW, zoneY + cornerSize)
        ctx.stroke()

        // Bottom-left
        ctx.beginPath()
        ctx.moveTo(zoneX, zoneY + zoneH - cornerSize)
        ctx.lineTo(zoneX, zoneY + zoneH)
        ctx.lineTo(zoneX + cornerSize, zoneY + zoneH)
        ctx.stroke()

        // Bottom-right
        ctx.beginPath()
        ctx.moveTo(zoneX + zoneW - cornerSize, zoneY + zoneH)
        ctx.lineTo(zoneX + zoneW, zoneY + zoneH)
        ctx.lineTo(zoneX + zoneW, zoneY + zoneH - cornerSize)
        ctx.stroke()

        // Zone label
        ctx.fillStyle = '#3B82F6'
        ctx.font = 'bold 20px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('TARGET ZONE', zoneX + zoneW / 2, zoneY - 10)
      }

      // Draw guide points
      currentGuide.points.forEach((point, index) => {
        const x = point.x * canvas.width
        const y = point.y * canvas.height

        // Animated pulse effect
        const time = Date.now() / 1000
        const pulse = 1 + Math.sin(time * 3 + index) * 0.2

        // Outer ring
        ctx.beginPath()
        ctx.arc(x, y, 25 * pulse, 0, 2 * Math.PI)
        ctx.strokeStyle = `${point.color}80`
        ctx.lineWidth = 3
        ctx.stroke()

        // Inner circle
        ctx.beginPath()
        ctx.arc(x, y, 12, 0, 2 * Math.PI)
        ctx.fillStyle = point.color
        ctx.fill()

        // White center
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, 2 * Math.PI)
        ctx.fillStyle = 'white'
        ctx.fill()

        // Label with background
        if (index === currentStep || !calibrated) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
          ctx.font = 'bold 14px sans-serif'
          const textWidth = ctx.measureText(point.label).width
          ctx.fillRect(x - textWidth / 2 - 8, y + 35, textWidth + 16, 24)

          ctx.fillStyle = point.color
          ctx.textAlign = 'center'
          ctx.fillText(point.label, x, y + 52)

          // Instruction
          ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
          ctx.font = '12px sans-serif'
          const instrWidth = ctx.measureText(point.instruction).width
          ctx.fillRect(x - instrWidth / 2 - 6, y + 65, instrWidth + 12, 20)

          ctx.fillStyle = 'white'
          ctx.fillText(point.instruction, x, y + 78)
        }
      })

      // Draw connecting lines between points
      if (!calibrated) {
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.3)'
        ctx.lineWidth = 2
        ctx.setLineDash([5, 5])

        for (let i = 0; i < currentGuide.points.length - 1; i++) {
          const p1 = currentGuide.points[i]
          const p2 = currentGuide.points[i + 1]
          ctx.beginPath()
          ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height)
          ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height)
          ctx.stroke()
        }
        ctx.setLineDash([])
      }

      animationFrameId = requestAnimationFrame(drawOverlay)
    }

    if (videoRef.current.readyState >= 2) {
      drawOverlay()
    } else {
      videoRef.current.addEventListener('loadeddata', drawOverlay)
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isARActive, showGrid, showTargetZone, currentStep, calibrated, currentGuide])

  // Cleanup
  useEffect(() => {
    return () => {
      stopAR()
    }
  }, [])

  return (
    <div className="relative h-full w-full">
      {!isARActive ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-white p-8">
          <div className="max-w-md text-center space-y-6">
            <div className="h-24 w-24 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto">
              <Target className="h-12 w-12 text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold">AR Exercise Guide</h2>
            <p className="text-slate-300">
              Get real-time visual guidance overlaid on your camera view. See exactly where to position
              your body for perfect form.
            </p>

            <div className="bg-slate-800 rounded-lg p-4 text-left space-y-2">
              <h3 className="font-semibold text-blue-400 mb-3">Features:</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Real-time position guides</span>
                </div>
                <div className="flex items-start gap-2">
                  <Target className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Target zone visualization</span>
                </div>
                <div className="flex items-start gap-2">
                  <Grid3x3 className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Alignment grid overlay</span>
                </div>
                <div className="flex items-start gap-2">
                  <User className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                  <span>Step-by-step instructions</span>
                </div>
              </div>
            </div>

            <Button
              onClick={startAR}
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Maximize2 className="h-5 w-5 mr-2" />
              Start AR Mode
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Camera feed */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: 'scaleX(-1)' }}
          />

          {/* AR overlay canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ transform: 'scaleX(-1)' }}
          />

          {/* AR Controls - Top */}
          <div className="absolute top-4 left-0 right-0 z-10 flex justify-center">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg px-6 py-3 flex items-center gap-4">
              <div className="text-white">
                <div className="text-sm font-medium">{currentGuide.name}</div>
                <div className="text-xs text-slate-300">Step {currentStep + 1} of {currentGuide.points.length}</div>
              </div>
              <div className="h-8 w-px bg-white/30" />
              <div className="flex gap-2">
                <Button
                  onClick={() => setShowGrid(!showGrid)}
                  variant="outline"
                  size="sm"
                  className={`bg-white/10 border-white/30 text-white hover:bg-white/20 ${showGrid ? 'bg-blue-500/30' : ''}`}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setShowTargetZone(!showTargetZone)}
                  variant="outline"
                  size="sm"
                  className={`bg-white/10 border-white/30 text-white hover:bg-white/20 ${showTargetZone ? 'bg-blue-500/30' : ''}`}
                >
                  <Target className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setShowInstructions(!showInstructions)}
                  variant="outline"
                  size="sm"
                  className={`bg-white/10 border-white/30 text-white hover:bg-white/20 ${showInstructions ? 'bg-blue-500/30' : ''}`}
                >
                  {showInstructions ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
              </div>
              <div className="h-8 w-px bg-white/30" />
              <Button
                onClick={stopAR}
                variant="outline"
                size="sm"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Minimize2 className="h-4 w-4 mr-2" />
                Exit AR
              </Button>
            </div>
          </div>

          {/* Instructions Panel - Bottom */}
          {showInstructions && (
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <div className="bg-black/70 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-400" />
                  Guide Instructions
                </h3>
                <ul className="space-y-2 text-sm text-white">
                  {currentGuide.instructions.map((instruction, index) => (
                    <li
                      key={index}
                      className={`flex items-start gap-3 ${index === currentStep ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}
                    >
                      <span className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-xs ${
                        index === currentStep ? 'bg-blue-500 text-white' : 'bg-white/20'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="pt-0.5">{instruction}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
                  >
                    Previous
                  </Button>
                  {currentStep < currentGuide.points.length - 1 ? (
                    <Button
                      onClick={() => setCurrentStep(currentStep + 1)}
                      size="sm"
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button
                      onClick={() => {
                        setCalibrated(true)
                        onGuideComplete?.()
                      }}
                      size="sm"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                    >
                      Complete Guide
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Calibrated indicator */}
          {calibrated && (
            <div className="absolute top-20 left-1/2 -translate-x-1/2 z-10">
              <div className="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Calibrated - Exercise in Progress
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
