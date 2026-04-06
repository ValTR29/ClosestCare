"use client"

import {useCallback, useEffect, useRef, useState} from 'react'
import {PhysicalActivity} from '@/types/physical-activity'
import {useExerciseSession} from '@/hooks/useExerciseSession'
import {useVoiceGuidance} from '@/hooks/useVoiceGuidance'
import {ExerciseSessionConfig, ExertionLevel} from '@/types/exercise-session'
import {ActivityVideo} from '@/components/activity/activity-video'
import {Button} from '@/components/ui/button'
import {BackButton} from '@/components/ui/back-button'
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
    Activity as ActivityIcon,
    AlertTriangle,
    Camera,
    CheckCircle2,
    ChevronLeft,
    Clock,
    Droplet,
    Heart,
    Layers,
    Layout,
    Phone,
    Play,
    Volume2,
    VolumeX,
} from 'lucide-react'
import {SessionSummaryDialog} from './session-summary-dialog'
import {FormCheckDialog} from './form-check-dialog'
import {ExerciseFeedback, PoseDetection} from './pose-detection'
import {FormScoreMeter} from './form-score-meter'
import {ARExerciseGuide} from './ar-exercise-guide'

interface ExerciseSessionProps {
    activity: PhysicalActivity
    config?: ExerciseSessionConfig
    onComplete?: () => void
    onExit?: () => void
    autoStart?: boolean
}

export function ExerciseSession({activity, config, onComplete, onExit, autoStart = false}: ExerciseSessionProps) {
    const {
        session,
        isPaused,
        activeAlerts,
        startSession,
        pauseSession,
        completeSession,
        emergencyStop,
        dismissAlert,
        addFormCheck,
        formattedTime,
    } = useExerciseSession(activity, config)

    const [showSummary, setShowSummary] = useState(false)
    const [showFormCheck, setShowFormCheck] = useState(false)
    const [showPreStart, setShowPreStart] = useState(() => !autoStart)
    const [aiRepCount, setAiRepCount] = useState(0)
    const [latestFeedback, setLatestFeedback] = useState<ExerciseFeedback | null>(null)
    const [formScore, setFormScore] = useState(85) // Initial score
    const [formScoreTrend, setFormScoreTrend] = useState<'improving' | 'stable' | 'declining'>('stable')
    const [videoMode, setVideoMode] = useState<'overlay' | 'side-by-side'>('side-by-side') // Video display mode
    const [showStatsSidebar, ] = useState(false)
    const [arMode, ] = useState(false)
    const [pipPosition, setPipPosition] = useState({x: 0, y: 0})
    const [pipSize, setPipSize] = useState({width: 400, height: 225}) // Larger default size (16:9)
    const [isDragging, setIsDragging] = useState(false)
    const [isResizing, setIsResizing] = useState(false)
    const [resizeCorner, setResizeCorner] = useState<'tl' | 'tr' | 'bl' | 'br' | null>(null)
    const [dragStart, setDragStart] = useState({x: 0, y: 0})
    const [initialSize, setInitialSize] = useState({width: 0, height: 0})
    const [initialPosition, setInitialPosition] = useState({x: 0, y: 0})
    const [showEmergencyDialog, setShowEmergencyDialog] = useState(false)

    // Video aspect ratio (16:9)
    const VIDEO_ASPECT_RATIO = 16 / 9

    // Voice guidance
    const voiceGuidance = useVoiceGuidance({enabled: true, volume: 0.8})

    // Initialize PiP position (bottom-right corner by default)
    useEffect(() => {
        if (videoMode === 'overlay' && pipPosition.x === 0 && pipPosition.y === 0) {
            const totalHeight = pipSize.height + 40 // Video height + drag handle
            const initialX = window.innerWidth - pipSize.width - 16
            const initialY = window.innerHeight - totalHeight - 16
            setPipPosition({x: initialX, y: initialY})
        }
    }, [videoMode, pipPosition, pipSize])

    // Handle drag start
    const handleDragStart = (e: React.MouseEvent) => {
        if (isResizing) return
        setIsDragging(true)
        setDragStart({x: e.clientX, y: e.clientY})
        setInitialPosition(pipPosition)
        e.preventDefault()
    }

    // Manage body classes for drag/resize
    useEffect(() => {
        if (isDragging) {
            document.body.classList.add('pip-dragging')
        } else {
            document.body.classList.remove('pip-dragging')
        }

        if (isResizing) {
            document.body.classList.add('pip-resizing')
        } else {
            document.body.classList.remove('pip-resizing')
        }

        return () => {
            document.body.classList.remove('pip-dragging', 'pip-resizing')
        }
    }, [isDragging, isResizing])

    // Handle drag move
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                const deltaX = e.clientX - dragStart.x
                const deltaY = e.clientY - dragStart.y
                const totalHeight = pipSize.height + 40 // Video height + drag handle + margin
                const newX = Math.max(0, Math.min(window.innerWidth - pipSize.width, initialPosition.x + deltaX))
                const newY = Math.max(0, Math.min(window.innerHeight - totalHeight, initialPosition.y + deltaY))
                setPipPosition({x: newX, y: newY})
            } else if (isResizing && resizeCorner) {
                const deltaX = e.clientX - dragStart.x
                const deltaY = e.clientY - dragStart.y

                let newWidth = initialSize.width
                let newHeight = initialSize.height
                let newX = initialPosition.x
                let newY = initialPosition.y

                // Calculate new dimensions based on corner, maintaining aspect ratio
                if (resizeCorner === 'br') {
                    // Use the larger delta to determine size
                    const avgDelta = (deltaX + deltaY / VIDEO_ASPECT_RATIO * VIDEO_ASPECT_RATIO) / 2
                    newWidth = Math.max(200, initialSize.width + avgDelta)
                    newHeight = newWidth / VIDEO_ASPECT_RATIO
                } else if (resizeCorner === 'bl') {
                    const avgDelta = (-deltaX + deltaY / VIDEO_ASPECT_RATIO * VIDEO_ASPECT_RATIO) / 2
                    newWidth = Math.max(200, initialSize.width + avgDelta)
                    newHeight = newWidth / VIDEO_ASPECT_RATIO
                    newX = initialPosition.x + (initialSize.width - newWidth)
                } else if (resizeCorner === 'tr') {
                    const avgDelta = (deltaX - deltaY / VIDEO_ASPECT_RATIO * VIDEO_ASPECT_RATIO) / 2
                    newWidth = Math.max(200, initialSize.width + avgDelta)
                    newHeight = newWidth / VIDEO_ASPECT_RATIO
                    newY = initialPosition.y + (initialSize.height - newHeight)
                } else if (resizeCorner === 'tl') {
                    const avgDelta = (-deltaX - deltaY / VIDEO_ASPECT_RATIO * VIDEO_ASPECT_RATIO) / 2
                    newWidth = Math.max(200, initialSize.width + avgDelta)
                    newHeight = newWidth / VIDEO_ASPECT_RATIO
                    newX = initialPosition.x + (initialSize.width - newWidth)
                    newY = initialPosition.y + (initialSize.height - newHeight)
                }

                // Constrain to viewport (accounting for drag handle height)
                const totalHeight = newHeight + 40
                if (newX + newWidth > window.innerWidth) {
                    newWidth = window.innerWidth - newX
                    newHeight = newWidth / VIDEO_ASPECT_RATIO
                }
                if (newY + totalHeight > window.innerHeight) {
                    const availableHeight = window.innerHeight - newY - 40
                    newHeight = availableHeight
                    newWidth = newHeight * VIDEO_ASPECT_RATIO
                }
                if (newX < 0) {
                    newX = 0
                }
                if (newY < 0) {
                    newY = 0
                }

                setPipSize({width: newWidth, height: newHeight})
                setPipPosition({x: newX, y: newY})
            }
        }

        const handleMouseUp = () => {
            setIsDragging(false)
            setIsResizing(false)
            setResizeCorner(null)
        }

        if (isDragging || isResizing) {
            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)
            return () => {
                document.removeEventListener('mousemove', handleMouseMove)
                document.removeEventListener('mouseup', handleMouseUp)
            }
        }
    }, [isDragging, isResizing, dragStart, initialPosition, initialSize, pipSize, resizeCorner])

    // Handle resize start
    const handleResizeStart = (corner: 'tl' | 'tr' | 'bl' | 'br', e: React.MouseEvent) => {
        setIsResizing(true)
        setResizeCorner(corner)
        setDragStart({x: e.clientX, y: e.clientY})
        setInitialSize(pipSize)
        setInitialPosition(pipPosition)
        e.stopPropagation()
        e.preventDefault()
    }

    const handleStart = useCallback(() => {
        setShowPreStart(false)
        startSession()
        voiceGuidance.speak("Let's begin your workout. Remember to breathe and maintain good form.", 'high')
    }, [startSession, voiceGuidance])

    const hasAutoStartedRef = useRef(false)

    useEffect(() => {
        if (autoStart && !hasAutoStartedRef.current) {
            hasAutoStartedRef.current = true
            handleStart()
        }
    }, [autoStart, handleStart])

    const handleComplete = (exertionLevel: ExertionLevel, notes?: string) => {
        const notesWithAI = notes
            ? `${notes}\n\nAI Feedback: ${aiRepCount} reps detected. ${latestFeedback?.quality || 'N/A'} form quality.`
            : `AI Feedback: ${aiRepCount} reps detected. ${latestFeedback?.quality || 'N/A'} form quality.`
        completeSession(exertionLevel, notesWithAI)
        setShowSummary(true)
        if (onComplete) onComplete()
    }

    const handleAIRepComplete = (repCount: number) => {
        setAiRepCount(repCount)
        voiceGuidance.announceRep(repCount)
    }

    const handleAIFeedback = (feedback: ExerciseFeedback) => {
        setLatestFeedback(feedback)

        // Calculate form score based on quality
        const qualityToScore = {
            'excellent': 95,
            'good': 85,
            'needs-improvement': 65,
            'poor': 40,
        }

        const newScore = qualityToScore[feedback.quality] || 70

        // Determine trend
        setFormScore(prevScore => {
            const diff = newScore - prevScore
            if (diff > 5) setFormScoreTrend('improving')
            else if (diff < -5) setFormScoreTrend('declining')
            else setFormScoreTrend('stable')
            return newScore
        })

        // Announce form feedback with voice guidance
        if (feedback.quality === 'needs-improvement' && feedback.suggestions.length > 0) {
            voiceGuidance.announceFormCorrection(feedback.suggestions[0])
            addFormCheck({
                passed: false,
                notes: feedback.suggestions.join('. '),
            })
        } else {
            voiceGuidance.announceEncouragement()
            addFormCheck({
                passed: true,
                notes: feedback.quality === 'excellent'
                    ? 'Excellent form detected by AI'
                    : 'Good form detected by AI',
            })
        }
    }

    // Stop voice guidance when pausing
    useEffect(() => {
        if (isPaused) {
            voiceGuidance.stopSpeaking()
        }
    }, [isPaused, voiceGuidance])

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            voiceGuidance.stopSpeaking()
        }
    }, [voiceGuidance])

    // Hide navbar when session has started
    useEffect(() => {
        if (!showPreStart) {
            document.body.classList.add('exercise-fullscreen')
        } else {
            document.body.classList.remove('exercise-fullscreen')
        }

        return () => {
            document.body.classList.remove('exercise-fullscreen')
        }
    }, [showPreStart])

    // Pre-start screen
    if (showPreStart) {
        return (
            <div className="min-h-screen bg-slate-50 py-12 px-4">
                <div className="max-w-5xl w-full mx-auto">
                    {/* Header Section */}
                    <div className="text-center mb-8">
                        <div
                            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-600/10 mb-4">
                            <Heart className="h-10 w-10 text-blue-600"/>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
                            Ready to Exercise?
                        </h1>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Prepare yourself for a safe and effective workout session
                        </p>
                    </div>

                    {/* Activity Card */}
                    <div className="mb-6 rounded-3xl border border-slate-200 bg-white shadow-sm p-8">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">{activity.title}</h2>
                                <div className="flex items-center justify-center gap-4 text-sm text-slate-600">
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="h-4 w-4 text-blue-600"/>
                                        <span>{activity.duration} minutes</span>
                                    </div>
                                    <div className="h-4 w-px bg-slate-300"/>
                                    <div className="flex items-center gap-1.5">
                                        <ActivityIcon className="h-4 w-4 text-blue-600"/>
                                        <span className="capitalize">{activity.difficulty}</span>
                                    </div>
                                    {activity.focusAreas && activity.focusAreas.length > 0 && (
                                        <>
                                            <div className="h-4 w-px bg-slate-300"/>
                                            <div className="flex items-center gap-1.5">
                                                <Heart className="h-4 w-4 text-blue-600"/>
                                                <span>{activity.focusAreas.join(', ')}</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Benefits Grid */}
                            {activity.benefits && activity.benefits.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-slate-900 mb-3 text-center">Benefits</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {activity.benefits.slice(0, 4).map((benefit, index) => (
                                            <div key={index}
                                                 className="flex items-start gap-2 bg-blue-50 p-3 rounded-xl border border-blue-100">
                                                <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0"/>
                                                <span className="text-sm text-slate-700">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                    </div>
                </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Safety Checklist */}
                        <div
                            className="rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-white shadow-sm p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="p-2 bg-amber-100 rounded-lg">
                                        <AlertTriangle className="h-5 w-5 text-amber-600"/>
                                    </div>
                                    <h3 className="font-bold text-slate-900">Safety Checklist</h3>
                                </div>
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <div
                                            className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <div className="h-2 w-2 rounded-full bg-amber-600"/>
                                        </div>
                                        <span
                                            className="text-sm text-slate-700">Ensure adequate space to move safely</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div
                                            className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <div className="h-2 w-2 rounded-full bg-amber-600"/>
                                        </div>
                                        <span
                                            className="text-sm text-slate-700">Keep water nearby to stay hydrated</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div
                                            className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <div className="h-2 w-2 rounded-full bg-amber-600"/>
                                        </div>
                                        <span className="text-sm text-slate-700">Stop immediately if you feel pain or discomfort</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div
                                            className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <div className="h-2 w-2 rounded-full bg-amber-600"/>
                                        </div>
                                        <span
                                            className="text-sm text-slate-700">Have support nearby (chair or wall)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div
                                            className="h-5 w-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <div className="h-2 w-2 rounded-full bg-amber-600"/>
                                        </div>
                                        <span className="text-sm text-slate-700">Consult your doctor if you have health concerns</span>
                                    </li>
                                </ul>
                        </div>

                        {/* Activity-Specific Safety Tips */}
                        {activity.safetyTips && activity.safetyTips.length > 0 ? (
                            <div
                                className="rounded-3xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-white shadow-sm p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="p-2 bg-red-100 rounded-lg">
                                            <AlertTriangle className="h-5 w-5 text-red-600"/>
                                        </div>
                                        <h3 className="font-bold text-slate-900">Important Safety Tips</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        {activity.safetyTips.map((tip, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <div
                                                    className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <div className="h-2 w-2 rounded-full bg-red-600"/>
                                                </div>
                                                <span className="text-sm text-slate-700">{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                            </div>
                        ) : (
                            <div
                                className="rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white shadow-sm p-6">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="p-2 bg-emerald-100 rounded-lg">
                                            <Camera className="h-5 w-5 text-emerald-600"/>
                                        </div>
                                        <h3 className="font-bold text-slate-900">AI Features</h3>
                                    </div>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5"/>
                                            <span className="text-sm text-slate-700">Real-time pose detection and feedback</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5"/>
                                            <span
                                                className="text-sm text-slate-700">Automatic repetition counting</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5"/>
                                            <span className="text-sm text-slate-700">Form quality assessment</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5"/>
                                            <span
                                                className="text-sm text-slate-700">Voice guidance and encouragement</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5"/>
                                            <span className="text-sm text-slate-700">AR exercise guide overlay</span>
                                        </li>
                                    </ul>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <BackButton
                            onClick={onExit}
                            size="lg"
                            className="min-w-[160px] h-14 text-base rounded-xl"
                        >
                            Go Back
                        </BackButton>
                        <Button
                            onClick={handleStart}
                            size="lg"
                            className="min-w-[200px] h-14 text-base bg-blue-600 hover:bg-blue-700 rounded-xl"
                        >
                            <Play className="h-5 w-5 mr-2"/>
                            Start Exercise
                        </Button>
                    </div>
                </div>
        )
    }

    if (!session) return null

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Main Content - Always Fullscreen */}
            <div className="fixed inset-0 z-30 bg-slate-900">
                {/* Emergency Contact Button - Always Visible */}
                {/*<div className="fixed bottom-24 left-6 z-40">*/}
                {/*    <Button*/}
                {/*        onClick={() => setShowEmergencyDialog(true)}*/}
                {/*        className="h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 shadow-2xl"*/}
                {/*        title="Emergency contact"*/}
                {/*    >*/}
                {/*        <Phone className="h-6 w-6"/>*/}
                {/*    </Button>*/}
                {/*</div>*/}

                {/* Quick Stats Sidebar */}
                {showStatsSidebar && (
                    <div
                        className="fixed right-0 top-20 bottom-0 w-80 bg-white border-l border-slate-200 shadow-xl overflow-y-auto z-20 p-6">
                        <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                            <ActivityIcon className="h-5 w-5 text-blue-600"/>
                            Live Metrics
                        </h3>

                        <div className="space-y-4">
                            {/* Time */}
                            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Clock className="h-4 w-4 text-blue-600"/>
                                    <span className="text-sm font-medium text-slate-700">Time Elapsed</span>
                                </div>
                                <p className="text-3xl font-bold text-blue-900">{formattedTime}</p>
                            </div>

                            {/* Reps */}
                            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <ActivityIcon className="h-4 w-4 text-emerald-600"/>
                                    <span className="text-sm font-medium text-slate-700">Reps Completed</span>
                                </div>
                                <p className="text-3xl font-bold text-emerald-900">{aiRepCount}</p>
                            </div>

                            {/* Form Score */}
                            <div className="bg-slate-50 rounded-lg p-4">
                                <FormScoreMeter score={formScore} trend={formScoreTrend} size="sm"/>
                            </div>

                            {/* Latest Feedback */}
                            {latestFeedback && (
                                <div className="bg-slate-50 rounded-lg p-4">
                                    <h4 className="text-sm font-semibold text-slate-900 mb-2">Latest Feedback</h4>
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className={`h-3 w-3 rounded-full ${
                                            latestFeedback.quality === 'excellent' ? 'bg-emerald-500' :
                                                latestFeedback.quality === 'good' ? 'bg-blue-500' :
                                                    'bg-yellow-500'
                                        }`}/>
                                        <span className="text-sm font-medium capitalize">{latestFeedback.quality}</span>
                                    </div>
                                    {latestFeedback.suggestions.length > 0 && (
                                        <ul className="text-xs text-slate-600 space-y-1">
                                            {latestFeedback.suggestions.slice(0, 2).map((suggestion, i) => (
                                                <li key={i}>• {suggestion}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className="space-y-2 pt-4 border-t border-slate-200">
                                <h4 className="text-sm font-semibold text-slate-900 mb-2">Quick Actions</h4>
                                <Button
                                    onClick={() => setShowFormCheck(true)}
                                    variant="outline"
                                    size="sm"
                                    className="w-full"
                                >
                                    <CheckCircle2 className="h-4 w-4 mr-2"/>
                                    Log Form Check
                                </Button>
                                <Button
                                    onClick={() => voiceGuidance.toggleEnabled()}
                                    variant="outline"
                                    size="sm"
                                    className="w-full"
                                >
                                    {voiceGuidance.isEnabled ? (
                                        <><Volume2 className="h-4 w-4 mr-2"/>Voice On</>
                                    ) : (
                                        <><VolumeX className="h-4 w-4 mr-2"/>Voice Off</>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
                {/* Active Alerts */}
                {activeAlerts.length > 0 && (
                    <div className="mb-6 space-y-3">
                        {activeAlerts.map((alert) => (
                            <Alert
                                key={alert.id}
                                variant={alert.severity === 'critical' ? 'destructive' : 'default'}
                                className="border-l-4"
                            >
                                {alert.type === 'hydration' && <Droplet className="h-4 w-4"/>}
                                {alert.type === 'rest-reminder' && <Clock className="h-4 w-4"/>}
                                {alert.type === 'emergency' && <AlertTriangle className="h-4 w-4"/>}
                                {(alert.type === 'form-check' || alert.type === 'posture-check') && (
                                    <ActivityIcon className="h-4 w-4"/>
                                )}
                                <AlertTitle>{alert.message}</AlertTitle>
                                <AlertDescription>
                                    <Button
                                        onClick={() => dismissAlert(alert.id)}
                                        variant="ghost"
                                        size="sm"
                                        className="mt-2"
                                    >
                                        Dismiss
                                    </Button>
                                </AlertDescription>
                            </Alert>
                        ))}
                    </div>
                )}

                {/* Video and AI Camera - Full Width Camera */}
                <div className="h-screen w-screen">
                    {/* AI Camera Feedback - Full Width */}
                    <div className="h-full w-full bg-slate-900">
                        {/* Fullscreen Controls Overlay */}
                        <div
                            className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 bg-black/50 backdrop-blur-sm rounded-lg px-6 py-3">
                            <div className="text-white">
                                <div className="text-3xl font-mono font-bold">{formattedTime}</div>
                                <div className="text-xs text-center">Time</div>
                            </div>
                            <div className="h-12 w-px bg-white/30"/>
                            <div className="text-white">
                                <div className="text-3xl font-bold">{aiRepCount}</div>
                                <div className="text-xs text-center">Reps</div>
                            </div>
                            <div className="h-12 w-px bg-white/30"/>
                            <Button
                                onClick={() => setVideoMode(videoMode === 'overlay' ? 'side-by-side' : 'overlay')}
                                variant="outline"
                                size="sm"
                                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                                title={videoMode === 'overlay' ? 'Switch to side-by-side' : 'Switch to overlay'}
                            >
                                {videoMode === 'overlay' ? <Layers className="h-4 w-4 mr-2"/> :
                                    <Layout className="h-4 w-4 mr-2"/>}
                                {videoMode === 'overlay' ? 'Overlay' : 'Split'}
                            </Button>
                            {/*<Button*/}
                            {/*    onClick={() => {*/}
                            {/*        if (session.status !== 'in-progress') return*/}
                            {/*        if (isPaused) {*/}
                            {/*            resumeSession()*/}
                            {/*        } else {*/}
                            {/*            pauseSession()*/}
                            {/*            voiceGuidance.stopSpeaking()*/}
                            {/*        }*/}
                            {/*    }}*/}
                            {/*    variant="outline"*/}
                            {/*    size="sm"*/}
                            {/*    className="bg-white/10 border-white/30 text-white hover:bg-white/20"*/}
                            {/*    title={isPaused ? 'Resume session' : 'Pause session'}*/}
                            {/*>*/}
                            {/*    {isPaused ? <Play className="h-4 w-4 mr-2"/> : <Pause className="h-4 w-4 mr-2"/>}*/}
                            {/*    {isPaused ? 'Resume' : 'Pause'}*/}
                            {/*</Button>*/}
                            <div className="h-12 w-px bg-white/30"/>
                            <Button
                                onClick={() => setShowSummary(true)}
                                variant="outline"
                                size="sm"
                                className="bg-green-600/80 border-white/30 text-white hover:bg-green-700"
                            >
                                <CheckCircle2 className="h-4 w-4 mr-2"/>
                                Finish
                            </Button>
                            <Button
                                onClick={onExit}
                                variant="outline"
                                size="sm"
                                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                            >
                                <ChevronLeft className="h-4 w-4 mr-2"/>
                                Exit
                            </Button>
                        </div>

                        <div className="h-full w-full flex items-center">
                            <div
                                className={`relative ${videoMode === 'side-by-side' ? 'h-full w-full flex items-center gap-0' : 'h-full w-full'}`}>
                                {/* Instruction Video - Side by side (left side) */}
                                {videoMode === 'side-by-side' && !arMode && (
                                    <div className="flex-1 h-full bg-black overflow-hidden max-w-3xl">
                                        <ActivityVideo src={activity.videoUrl} title={activity.title}
                                                       fillContainer={true}/>
                                    </div>
                                )}

                                {/* Camera/AR View (right side in side-by-side, full in overlay) */}
                                <div
                                    className={`relative overflow-hidden bg-slate-900 ${videoMode === 'side-by-side' ? 'flex-1 h-full' : 'w-full h-full'}`}>
                                    {arMode ? (
                                        <ARExerciseGuide
                                            exerciseType={activity.category}
                                            isActive={session.status === 'in-progress' && !isPaused}
                                            onGuideComplete={() => {
                                                voiceGuidance.speak("Guide completed! Continue with your exercise.", 'high')
                                            }}
                                        />
                                    ) : (
                                        <PoseDetection
                                            exerciseType={activity.category}
                                            onRepComplete={handleAIRepComplete}
                                            onFeedback={handleAIFeedback}
                                            isActive={session.status === 'in-progress' && !isPaused}
                                            fillContainer={true}
                                        />
                                    )}
                                </div>

                                {/* PiP Instruction Video Overlay - Only show in overlay mode */}
                                {videoMode === 'overlay' && !arMode && (
                                    <div
                                        className="absolute z-20 group"
                                        style={{
                                            left: `${pipPosition.x}px`,
                                            top: `${pipPosition.y}px`,
                                            width: `${pipSize.width}px`,
                                            height: `${pipSize.height + 40}px`, // Extra space for drag handle + margin
                                        }}
                                    >
                                        {/* Drag Handle - Subtle centered pill */}
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex justify-center">
                                            <div
                                                className={`px-4 py-1.5 bg-black/70 backdrop-blur-md rounded-full shadow-lg border border-white/20 ${
                                                    isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab'
                                                } hover:bg-black/80 hover:border-white/30 transition-all duration-200 flex items-center gap-2`}
                                                onMouseDown={handleDragStart}
                                                title="Drag to move"
                                            >
                                                {/* Grip lines */}
                                                <svg width="20" height="12" viewBox="0 0 20 12" fill="none"
                                                     className="opacity-50">
                                                    <line x1="4" y1="3" x2="16" y2="3" stroke="white" strokeWidth="1.5"
                                                          strokeLinecap="round"/>
                                                    <line x1="4" y1="6" x2="16" y2="6" stroke="white" strokeWidth="1.5"
                                                          strokeLinecap="round"/>
                                                    <line x1="4" y1="9" x2="16" y2="9" stroke="white" strokeWidth="1.5"
                                                          strokeLinecap="round"/>
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Video Container with margin from handle */}
                                        <div
                                            className="absolute top-10 left-0 right-0 bottom-0 bg-black rounded-lg overflow-hidden shadow-2xl border-2 border-white">
                                            <ActivityVideo src={activity.videoUrl} title={activity.title}/>
                                        </div>

                                        {/* Resize Handles - Corner Triangles */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            {/* Top-left corner */}
                                            <div
                                                className="absolute left-0 w-0 h-0 pointer-events-auto cursor-nw-resize"
                                                style={{
                                                    top: '40px', // Start below the drag handle
                                                    borderLeft: '20px solid rgba(59, 130, 246, 0.8)',
                                                    borderBottom: '20px solid transparent',
                                                }}
                                                onMouseDown={(e) => handleResizeStart('tl', e)}
                                                title="Resize"
                                            />
                                            {/* Top-right corner */}
                                            <div
                                                className="absolute right-0 w-0 h-0 pointer-events-auto cursor-ne-resize"
                                                style={{
                                                    top: '40px', // Start below the drag handle
                                                    borderRight: '20px solid rgba(59, 130, 246, 0.8)',
                                                    borderBottom: '20px solid transparent',
                                                }}
                                                onMouseDown={(e) => handleResizeStart('tr', e)}
                                                title="Resize"
                                            />
                                            {/* Bottom-left corner */}
                                            <div
                                                className="absolute bottom-0 left-0 w-0 h-0 pointer-events-auto cursor-sw-resize"
                                                style={{
                                                    borderLeft: '20px solid rgba(59, 130, 246, 0.8)',
                                                    borderTop: '20px solid transparent',
                                                }}
                                                onMouseDown={(e) => handleResizeStart('bl', e)}
                                                title="Resize"
                                            />
                                            {/* Bottom-right corner */}
                                            <div
                                                className="absolute bottom-0 right-0 w-0 h-0 pointer-events-auto cursor-se-resize"
                                                style={{
                                                    borderRight: '20px solid rgba(59, 130, 246, 0.8)',
                                                    borderTop: '20px solid transparent',
                                                }}
                                                onMouseDown={(e) => handleResizeStart('br', e)}
                                                title="Resize"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Check Dialog */
            }
            {
                showFormCheck && (
                    <FormCheckDialog
                        onClose={() => setShowFormCheck(false)}
                        onSubmit={(response) => {
                            addFormCheck(response)
                            setShowFormCheck(false)
                        }}
                    />
                )
            }

            {/* Session Summary Dialog */
            }
            {
                showSummary && session && (
                    <SessionSummaryDialog
                        session={session}
                        activity={activity}
                        onClose={() => setShowSummary(false)}
                        onComplete={handleComplete}
                    />
                )
            }

            {/* Emergency Contact Dialog */
            }
            <AlertDialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2 text-red-600">
                            <Phone className="h-6 w-6"/>
                            Emergency Contact
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-base">
                            Are you experiencing discomfort or need immediate assistance? This will pause your workout
                            and call
                            emergency services.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                pauseSession()
                                voiceGuidance.stopSpeaking()
                                emergencyStop()
                                if (onExit) onExit()
                                // In production, this would trigger a phone call
                                window.location.href = 'tel:911'
                            }}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Call Emergency Contact
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
