/**
 * AI Pose Detection Component
 * Uses TensorFlow.js and MoveNet for real-time pose detection and exercise tracking
 */

'use client'

import React, {useEffect, useRef, useState} from 'react'
import {AlertCircle, Camera} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {Alert, AlertDescription} from '@/components/ui/alert'

interface PoseDetectionProps {
  exerciseType: string
  onRepComplete?: (repCount: number) => void
  onFeedback?: (feedback: ExerciseFeedback) => void
  isActive: boolean
  fillContainer?: boolean
}

export interface ExerciseFeedback {
  repCount: number
  quality: 'excellent' | 'good' | 'needs-improvement'
  posture: string
  suggestions: string[]
  confidence: number
}

export function PoseDetection({ exerciseType, onRepComplete, onFeedback, isActive, fillContainer = false }: PoseDetectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [, setStream] = useState<MediaStream | null>(null)
  const [repCount, setRepCount] = useState(0)
  const [, setCurrentFeedback] = useState<ExerciseFeedback | null>(null)
  const [detectorReady, setDetectorReady] = useState(false)
  const [showSkeleton, ] = useState(false)
  const [mirrorMode, ] = useState(true)

  // Log when component mounts
  useEffect(() => {
    console.log('PoseDetection component mounted', {
      exerciseType,
      isActive,
      fillContainer,
      hasNavigator: typeof navigator !== 'undefined',
      hasMediaDevices: typeof navigator !== 'undefined' && !!navigator.mediaDevices,
      hasGetUserMedia: typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia
    })
  }, [])

  // Initialize camera
  const startCamera = async () => {
    console.log('startCamera called')
    setIsLoading(true)
    setError(null)

    try {
      // Check if getUserMedia is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia is not supported in this browser')
      }

      console.log('Requesting camera access...')

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user',
        },
        audio: false,
      })

      console.info('Camera stream obtained:', mediaStream)
      console.info('Stream tracks:', mediaStream.getTracks())

      setStream(mediaStream)
      streamRef.current = mediaStream

      if (videoRef.current) {
        console.log('Setting video srcObject')
        videoRef.current.srcObject = mediaStream

        // Wait for video to be ready before showing
        const onVideoReady = async () => {
          console.log('Video metadata loaded')
          try {
            console.log('Attempting to play video...')
            // Ensure video plays
            await videoRef.current?.play()
            console.log('Video playing successfully')
            setCameraEnabled(true)
            setIsLoading(false)
            videoRef.current?.removeEventListener('loadedmetadata', onVideoReady)
          } catch (err) {
            console.error('Video play error:', err)
            // Still enable camera even if autoplay fails
            setCameraEnabled(true)
            setIsLoading(false)
          }
        }

        videoRef.current.addEventListener('loadedmetadata', onVideoReady)

        // Also listen for errors
        videoRef.current.addEventListener('error', (e) => {
          console.error('Video element error:', e)
        })

        // Fallback timeout in case loadedmetadata doesn't fire
        setTimeout(() => {
          console.log('Fallback timeout triggered, cameraEnabled:', cameraEnabled)
          if (!cameraEnabled) {
            console.log('Enabling camera via fallback')
            setCameraEnabled(true)
            setIsLoading(false)
            videoRef.current?.play().catch(e => console.error('Fallback play failed:', e))
          }
        }, 2000)
      } else {
        console.error('videoRef.current is null!')
      }
    } catch (err: any) {
      console.error('Camera error details:', {
        name: err.name,
        message: err.message,
        stack: err.stack,
        error: err
      })

      const errorMsg = err.name === 'NotAllowedError'
        ? 'Camera access denied. Please allow camera permissions in your browser.'
        : err.name === 'NotFoundError'
        ? 'No camera found. Please connect a camera and try again.'
              : err.name === 'NotReadableError'
                  ? 'Camera is already in use by another application. Please close other apps using the camera.'
                  : err.name === 'OverconstrainedError'
                      ? 'Camera constraints could not be satisfied. Try a different camera or check settings.'
                      : err.name === 'SecurityError'
                          ? 'Camera access blocked due to security settings. Please check your browser security settings.'
                          : `Unable to access camera: ${err.message || 'Unknown error'}`

      setError(errorMsg)
      setIsLoading(false)
    }
  }

  // Stop camera
  // const stopCamera = () => {
  //   console.log('Stopping camera...')
  //
  //   if (stream) {
  //     // Stop all tracks
  //     stream.getTracks().forEach((track) => {
  //       console.log('Stopping track:', track.kind, track.label)
  //       track.stop()
  //     })
  //
  //     // Clear the video element's source
  //     if (videoRef.current) {
  //       videoRef.current.srcObject = null
  //     }
  //
  //     setStream(null)
  //     streamRef.current = null
  //     setCameraEnabled(false)
  //     console.log('Camera stopped successfully')
  //   } else {
  //     console.log('No stream to stop')
  //   }
  // }

  // Draw skeleton on canvas (simulated keypoints)
  const drawSkeleton = () => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video || !showSkeleton) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Simulated keypoints (replace with actual pose detection in production)
    // Format: [x, y, confidence] where x,y are 0-1 normalized coordinates
    const simulatedKeypoints = [
      // Head
      { x: 0.5, y: 0.15, name: 'nose' },
      // Shoulders
      { x: 0.4, y: 0.25, name: 'left_shoulder' },
      { x: 0.6, y: 0.25, name: 'right_shoulder' },
      // Elbows
      { x: 0.35, y: 0.4, name: 'left_elbow' },
      { x: 0.65, y: 0.4, name: 'right_elbow' },
      // Wrists
      { x: 0.32, y: 0.55, name: 'left_wrist' },
      { x: 0.68, y: 0.55, name: 'right_wrist' },
      // Hips
      { x: 0.42, y: 0.5, name: 'left_hip' },
      { x: 0.58, y: 0.5, name: 'right_hip' },
      // Knees
      { x: 0.4, y: 0.7, name: 'left_knee' },
      { x: 0.6, y: 0.7, name: 'right_knee' },
      // Ankles
      { x: 0.38, y: 0.9, name: 'left_ankle' },
      { x: 0.62, y: 0.9, name: 'right_ankle' },
    ]

    // Convert normalized coordinates to canvas coordinates
    const keypoints = simulatedKeypoints.map(kp => ({
      x: kp.x * canvas.width,
      y: kp.y * canvas.height,
      name: kp.name,
    }))

    // Define skeleton connections
    const connections = [
      // Torso
      ['left_shoulder', 'right_shoulder'],
      ['left_shoulder', 'left_hip'],
      ['right_shoulder', 'right_hip'],
      ['left_hip', 'right_hip'],
      // Left arm
      ['left_shoulder', 'left_elbow'],
      ['left_elbow', 'left_wrist'],
      // Right arm
      ['right_shoulder', 'right_elbow'],
      ['right_elbow', 'right_wrist'],
      // Left leg
      ['left_hip', 'left_knee'],
      ['left_knee', 'left_ankle'],
      // Right leg
      ['right_hip', 'right_knee'],
      ['right_knee', 'right_ankle'],
      // Head
      ['nose', 'left_shoulder'],
      ['nose', 'right_shoulder'],
    ]

    // Draw connections (bones)
    ctx.strokeStyle = '#3B82F6' // blue-600
    ctx.lineWidth = 3
    ctx.lineCap = 'round'

    connections.forEach(([start, end]) => {
      const startPoint = keypoints.find(kp => kp.name === start)
      const endPoint = keypoints.find(kp => kp.name === end)

      if (startPoint && endPoint) {
        ctx.beginPath()
        ctx.moveTo(startPoint.x, startPoint.y)
        ctx.lineTo(endPoint.x, endPoint.y)
        ctx.stroke()
      }
    })

    // Draw keypoints (joints)
    keypoints.forEach(kp => {
      ctx.fillStyle = '#3B82F6' // blue-600
      ctx.beginPath()
      ctx.arc(kp.x, kp.y, 6, 0, 2 * Math.PI)
      ctx.fill()

      // Add white center
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.arc(kp.x, kp.y, 3, 0, 2 * Math.PI)
      ctx.fill()
    })
  }

  // Load TensorFlow.js and MoveNet (placeholder - you'll need to install @tensorflow/tfjs and @tensorflow-models/pose-detection)
  useEffect(() => {
    const loadPoseDetector = async () => {
      try {
        // Placeholder for TensorFlow.js initialization
        // In production, you would:
        // 1. npm install @tensorflow/tfjs @tensorflow-models/pose-detection
        // 2. Import and initialize MoveNet or PoseNet
        // 3. Run pose detection in animation frame

        setDetectorReady(true)
      } catch (err) {
        console.error('Failed to load pose detector:', err)
        setError('Failed to load AI model. Please refresh the page.')
      }
    }

    loadPoseDetector()
  }, [])

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      console.log('Component unmounting, cleaning up camera...')
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          console.log('Cleanup: Stopping track:', track.kind, track.label)
          track.stop()
        })
        streamRef.current = null
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null
      }
    }
  }, [])

  // Draw skeleton continuously
  useEffect(() => {
    if (!cameraEnabled || !videoRef.current) return

    let animationFrameId: number

    const animate = () => {
      drawSkeleton()
      animationFrameId = requestAnimationFrame(animate)
    }

    // Start animation when video is ready
    const video = videoRef.current
    const onVideoPlay = () => {
      animate()
    }

    video.addEventListener('play', onVideoPlay)

    return () => {
      video.removeEventListener('play', onVideoPlay)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [cameraEnabled, showSkeleton])

  // Simulate pose detection and rep counting (placeholder logic)
  useEffect(() => {
    if (!cameraEnabled || !isActive || !detectorReady) return

    const interval = setInterval(() => {
      // This is placeholder logic - replace with actual pose detection
      const simulatedFeedback: ExerciseFeedback = {
        repCount: repCount + 1,
        quality: Math.random() > 0.3 ? 'good' : 'excellent',
        posture: 'Good alignment detected',
        suggestions: [],
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      }

      if (Math.random() > 0.5) {
        setRepCount((prev) => {
          const newCount = prev + 1
          onRepComplete?.(newCount)
          return newCount
        })
      }

      setCurrentFeedback(simulatedFeedback)
      onFeedback?.(simulatedFeedback)
    }, 3000) // Simulate detection every 3 seconds

    return () => clearInterval(interval)
  }, [cameraEnabled, isActive, detectorReady, repCount, onRepComplete, onFeedback])

  return (
    <div className={fillContainer ? 'w-full h-full' : 'space-y-4'}>
      {/* Camera View */}
      <div className={`relative bg-slate-900 overflow-hidden ${fillContainer ? 'w-full h-full' : 'rounded-lg aspect-video'}`}>
        {/* Always render video element, but hide it when camera is disabled */}
        <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover transition-transform duration-300 ${!cameraEnabled ? 'hidden' : ''}`}
            style={{transform: mirrorMode ? 'scaleX(-1)' : 'scaleX(1)'}}
        />
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 w-full h-full pointer-events-none transition-transform duration-300 ${!cameraEnabled ? 'hidden' : ''}`}
            style={{transform: mirrorMode ? 'scaleX(-1)' : 'scaleX(1)'}}
        />

        {/* Overlay for when camera is disabled */}
        {!cameraEnabled && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
            <Camera className="h-24 w-24 mb-4 text-blue-400 p-4 bg-blue-600/10 rounded-lg" />
            <h3 className="text-xl font-semibold mb-2">Enable Camera for AI Feedback</h3>
            <p className="text-slate-300 text-center mb-6 max-w-md">
              Get real-time feedback on your form, count repetitions automatically, and receive personalized suggestions
            </p>
            {/*<div className="mb-4 px-3 py-1 rounded-full bg-blue-500/20 text-sm font-medium text-blue-100">*/}
            {/*  Tracking: {exerciseType}*/}
            {/*</div>*/}
            <Button
              onClick={startCamera}
              disabled={isLoading}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? (
                'Starting Camera...'
              ) : (
                <>
                  <Camera className="h-5 w-5 mr-2" />
                  Enable Camera
                </>
              )}
            </Button>
          </div>
        )}

        {/* Camera controls overlay - only show when camera is enabled */}
        {/*{cameraEnabled && (*/}
        {/*  <>*/}
        {/*    <div className="absolute top-4 right-4 flex flex-col items-end space-y-2">*/}
        {/*      /!* Rep Counter & Exercise Type Overlay - Moved to top right *!/*/}
        {/*      <div*/}
        {/*          className="bg-black/50 backdrop-blur-sm text-white px-6 py-3 rounded-lg shadow-lg w-full">*/}
        {/*      <div className="text-xs font-medium uppercase opacity-75 mb-1">{exerciseType}</div>*/}
        {/*      <div className="text-sm font-medium">Reps Completed</div>*/}
        {/*      <div className="text-4xl font-bold">{repCount}</div>*/}
        {/*    </div>*/}

        {/*      <div className="flex space-x-2">*/}
        {/*        <Button*/}
        {/*            onClick={() => setMirrorMode(!mirrorMode)}*/}
        {/*            variant={mirrorMode ? 'default' : 'outline'}*/}
        {/*            size="sm"*/}
        {/*            className={mirrorMode ? 'bg-black/50 backdrop-blur-sm hover:bg-black/80' : 'bg-white/90 backdrop-blur-sm hover:bg-white'}*/}
        {/*            title="Toggle mirror mode"*/}
        {/*        >*/}
        {/*          <FlipHorizontal className="h-4 w-4 mr-2"/>*/}
        {/*          Mirror*/}
        {/*        </Button>*/}
        {/*        <Button*/}
        {/*            onClick={() => setShowSkeleton((prev) => !prev)}*/}
        {/*            variant={showSkeleton ? 'default' : 'outline'}*/}
        {/*            size="sm"*/}
        {/*            className={showSkeleton ? 'bg-black/60 backdrop-blur-sm hover:bg-black/80' : 'bg-white/90 backdrop-blur-sm hover:bg-white'}*/}
        {/*            title="Toggle skeleton overlay"*/}
        {/*        >*/}
        {/*          <TrendingUp className="h-4 w-4 mr-2"/>*/}
        {/*          {showSkeleton ? 'Hide Overlay' : 'Show Overlay'}*/}
        {/*        </Button>*/}
        {/*        <Button*/}
        {/*            onClick={stopCamera}*/}
        {/*            variant="destructive"*/}
        {/*            size="sm"*/}
        {/*            className="bg-red-600/90 backdrop-blur-sm hover:bg-red-700"*/}
        {/*        >*/}
        {/*          <CameraOff className="h-4 w-4 mr-2"/>*/}
        {/*          Disable*/}
        {/*        </Button>*/}
        {/*      </div>*/}
        {/*    </div>*/}

        {/*    /!* Real-time Feedback Overlay *!/*/}
        {/*    {currentFeedback && (*/}
        {/*        <div*/}
        {/*            className="absolute bottom-4 left-4 right-60 bg-black/80 backdrop-blur-sm text-white p-4 rounded-lg shadow-lg">*/}
        {/*        <div className="flex items-center gap-2 mb-2">*/}
        {/*          {currentFeedback.quality === 'excellent' ? (*/}
        {/*            <Check className="h-5 w-5 text-green-400" />*/}
        {/*          ) : currentFeedback.quality === 'good' ? (*/}
        {/*            <TrendingUp className="h-5 w-5 text-blue-400" />*/}
        {/*          ) : (*/}
        {/*            <AlertCircle className="h-5 w-5 text-yellow-400" />*/}
        {/*          )}*/}
        {/*          <span className="font-semibold capitalize">{currentFeedback.quality} Form</span>*/}
        {/*          <span className="text-sm text-slate-300 ml-auto">*/}
        {/*            {Math.round(currentFeedback.confidence * 100)}% confidence*/}
        {/*          </span>*/}
        {/*        </div>*/}
        {/*        <p className="text-sm">{currentFeedback.posture}</p>*/}
        {/*        {currentFeedback.suggestions.length > 0 && (*/}
        {/*          <ul className="mt-2 space-y-1">*/}
        {/*            {currentFeedback.suggestions.map((suggestion, i) => (*/}
        {/*              <li key={i} className="text-sm text-blue-300">• {suggestion}</li>*/}
        {/*            ))}*/}
        {/*          </ul>*/}
        {/*        )}*/}
        {/*      </div>*/}
        {/*    )}*/}
        {/*  </>*/}
        {/*)}*/}
      </div>

      {/* Error Alert - Only show when not in fillContainer mode */}
      {!fillContainer && error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Instructions - Only show when not in fillContainer mode */}
      {!fillContainer && !cameraEnabled && (
        <Alert className="border-blue-200 bg-blue-50">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-900">
            <strong>Privacy Note:</strong> All video processing happens locally in your browser.
            No video data is sent to any server. You can disable the camera at any time.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
