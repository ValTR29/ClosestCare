// @ts-nocheck
"use client"
// @ts-nocheck

import React, {useCallback, useEffect, useRef, useState} from 'react'
import {Button} from '@/components/ui/button'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Badge} from '@/components/ui/badge'
import {Progress} from '@/components/ui/progress'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {ArrowRight, CheckCircle, Shuffle, Target, Timer, Zap} from 'lucide-react'

export interface TrailMakingResult {
    testName: string
    date: string
    partA: {
        completionTime: number
        errors: number
        path: Array<{ x: number; y: number; timestamp: number }>
        completed: boolean
    }
    partB: {
        completionTime: number
        errors: number
        path: Array<{ x: number; y: number; timestamp: number }>
        completed: boolean
    }
    totalTime: number
    totalErrors: number
    bMinusA: number
    interpretation: string
    percentile: {
        partA: number
        partB: number
    }
    recommendations: string[]
    rawData: {
        screenResolution: { width: number; height: number }
        averageSpeed: number
        pauseDurations: number[]
    }
}

interface Props {
    onComplete: (result: TrailMakingResult) => void
}

interface Circle {
    id: string
    x: number
    y: number
    label: string
    connected: boolean
    isNext: boolean
}

// Part A: Numbers 1-25
const PART_A_SEQUENCE = Array.from({length: 25}, (_, i) => (i + 1).toString())

// Part B: Alternating numbers and letters
const PART_B_SEQUENCE = [
    '1', 'A', '2', 'B', '3', 'C', '4', 'D', '5', 'E',
    '6', 'F', '7', 'G', '8', 'H', '9', 'I', '10', 'J',
    '11', 'K', '12', 'L', '13'
]

export function TrailMakingTest({onComplete}: Props) {
    const [phase, setPhase] = useState<'instructions' | 'part-a-demo' | 'part-a' | 'part-b-demo' | 'part-b' | 'results'>('instructions')
    const [currentPart, setCurrentPart] = useState<'A' | 'B'>('A')
    const [circles, setCircles] = useState<Circle[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [startTime, setStartTime] = useState<number>(0)
    const [endTime, setEndTime] = useState<number>(0)
    const [errors, setErrors] = useState(0)
    const [path, setPath] = useState<Array<{ x: number; y: number; timestamp: number }>>([])
    const [isComplete, setIsComplete] = useState(false)
    const [partAResult, setPartAResult] = useState<any>(null)
    const [, setPartBResult] = useState<any>(null)

    const canvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const generateCirclePositions = useCallback((sequence: string[]) => {
        const canvas = canvasRef.current
        if (!canvas) return []

        const {width, height} = canvas
        const margin = 60
        const circleRadius = 25

        const positions: Circle[] = []
        const minDistance = circleRadius * 3

        for (let i = 0; i < sequence.length; i++) {
            let x, y
            let attempts = 0
            const maxAttempts = 100

            do {
                x = margin + Math.random() * (width - 2 * margin)
                y = margin + Math.random() * (height - 2 * margin)
                attempts++
            } while (
                attempts < maxAttempts &&
                positions.some(pos => {
                    const dx = pos.x - x
                    const dy = pos.y - y
                    return Math.sqrt(dx * dx + dy * dy) < minDistance
                })
                )

            positions.push({
                id: sequence[i],
                x,
                y,
                label: sequence[i],
                connected: false,
                isNext: i === 0
            })
        }

        return positions
    }, [])

    const setupCanvas = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const container = containerRef.current
        if (!container) return

        const rect = container.getBoundingClientRect()
        canvas.width = Math.min(800, rect.width - 40)
        canvas.height = Math.min(600, window.innerHeight * 0.6)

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
            // const _isConnected = circle.connected
            const isNext = circle.isNext
            const isCompleted = index < currentIndex

            // Circle background
            ctx.beginPath()
            ctx.arc(circle.x, circle.y, 25, 0, 2 * Math.PI)

            if (isCompleted) {
                ctx.fillStyle = '#10b981'
            } else if (isNext) {
                ctx.fillStyle = '#3b82f6'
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
            ctx.font = 'bold 14px Arial'
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(circle.label, circle.x, circle.y)
        })
    }, [circles, currentIndex, path])

    const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
        if (isComplete) return

        const canvas = canvasRef.current
        if (!canvas) return

        const rect = canvas.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top

        // Check if click is on the next expected circle
        const targetCircle = circles.find(circle => circle.isNext)
        if (!targetCircle) return

        const dx = targetCircle.x - x
        const dy = targetCircle.y - y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance <= 30) {
            // Correct click
            const newPath = [...path, {x: targetCircle.x, y: targetCircle.y, timestamp: Date.now()}]
            setPath(newPath)

            const newCircles = circles.map(circle => ({
                ...circle,
                connected: circle.id === targetCircle.id ? true : circle.connected,
                isNext: false
            }))

            const nextIndex = currentIndex + 1
            if (nextIndex < circles.length) {
                newCircles[nextIndex].isNext = true
                setCurrentIndex(nextIndex)
            } else {
                // Test complete
                setEndTime(Date.now())
                setIsComplete(true)
            }

            setCircles(newCircles)
        } else {
            // Error - clicked wrong location
            setErrors(errors + 1)
        }
    }, [circles, currentIndex, path, errors, isComplete])

    const startTest = useCallback((part: 'A' | 'B') => {
        const sequence = part === 'A' ? PART_A_SEQUENCE : PART_B_SEQUENCE
        const newCircles = generateCirclePositions(sequence)

        setCircles(newCircles)
        setCurrentIndex(0)
        setErrors(0)
        setPath([])
        setIsComplete(false)
        setStartTime(Date.now())
        setCurrentPart(part)

        if (part === 'A') {
            setPhase('part-a')
        } else {
            setPhase('part-b')
        }
    }, [generateCirclePositions])

    const completePartA = useCallback(() => {
        const result = {
            completionTime: endTime - startTime,
            errors,
            path,
            completed: isComplete
        }
        setPartAResult(result)
        setPhase('part-b-demo')
    }, [endTime, startTime, errors, path, isComplete])

    const completePartB = useCallback(() => {
        const result = {
            completionTime: endTime - startTime,
            errors,
            path,
            completed: isComplete
        }
        setPartBResult(result)
        calculateFinalResults(result)
    }, [endTime, startTime, errors, path, isComplete])

    const calculateFinalResults = useCallback((partBRes: any) => {
        if (!partAResult || !partBRes) return

        const totalTime = partAResult.completionTime + partBRes.completionTime
        const totalErrors = partAResult.errors + partBRes.errors
        const bMinusA = partBRes.completionTime - partAResult.completionTime

        // Age-adjusted interpretation (simplified)
        let interpretation = ""
        const partATime = partAResult.completionTime / 1000 // Convert to seconds
        const partBTime = partBRes.completionTime / 1000

        if (partATime <= 30 && partBTime <= 75) {
            interpretation = "Excellent processing speed and set-shifting ability"
        } else if (partATime <= 40 && partBTime <= 120) {
            interpretation = "Good processing speed and set-shifting ability"
        } else if (partATime <= 50 && partBTime <= 180) {
            interpretation = "Average processing speed and set-shifting ability"
        } else if (partATime <= 70 && partBTime <= 300) {
            interpretation = "Below average processing speed or set-shifting difficulties"
        } else {
            interpretation = "Significant processing speed impairment or executive dysfunction"
        }

        const result: TrailMakingResult = {
            testName: "Trail Making Test",
            date: new Date().toISOString(),
            partA: partAResult,
            partB: partBRes,
            totalTime,
            totalErrors,
            bMinusA,
            interpretation,
            percentile: {
                partA: Math.max(1, Math.min(99, 100 - (partATime / 60) * 100)),
                partB: Math.max(1, Math.min(99, 100 - (partBTime / 180) * 100))
            },
            recommendations: [
                "Results should be interpreted by a qualified professional",
                "Consider visual acuity assessment if difficulties noted",
                "Practice set-shifting exercises if appropriate",
                "Rule out depression or anxiety which can slow processing"
            ],
            rawData: {
                screenResolution: {width: window.innerWidth, height: window.innerHeight},
                averageSpeed: (partAResult.path.length + partBRes.path.length) / ((totalTime) / 1000),
                pauseDurations: []
            }
        }

        setPhase('results')
        onComplete(result)
    }, [partAResult, onComplete])

    useEffect(() => {
        setupCanvas()
        window.addEventListener('resize', setupCanvas)
        return () => window.removeEventListener('resize', setupCanvas)
    }, [setupCanvas])

    useEffect(() => {
        drawCircles()
    }, [drawCircles])

    useEffect(() => {
        if (isComplete) {
            if (currentPart === 'A') {
                completePartA()
            } else {
                completePartB()
            }
        }
    }, [isComplete, currentPart, completePartA, completePartB])

    if (phase === 'instructions') {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <Card>
                    <CardHeader className="text-center">
                        <div
                            className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                            <Zap className="h-8 w-8 text-orange-600"/>
                        </div>
                        <CardTitle className="text-2xl">Trail Making Test</CardTitle>
                        <Badge variant="outline" className="mt-2">Processing Speed & Set-Shifting Assessment</Badge>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Alert>
                            <Target className="h-4 w-4"/>
                            <AlertDescription>
                                Connect circles in order as quickly and accurately as possible. This test measures
                                processing speed and mental flexibility.
                            </AlertDescription>
                        </Alert>

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Test Parts:</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Badge variant="outline" className="w-fit flex items-center gap-1">
                                        <ArrowRight className="h-3 w-3"/>
                                        Part A
                                    </Badge>
                                    <p className="text-sm text-gray-600">Connect numbers 1-25 in sequence</p>
                                    <p className="text-xs text-gray-500">Measures: Processing speed, visual scanning</p>
                                    <p className="text-xs text-gray-500">Normal time: 20-50 seconds</p>
                                </div>
                                <div className="space-y-2">
                                    <Badge variant="outline" className="w-fit flex items-center gap-1">
                                        <Shuffle className="h-3 w-3"/>
                                        Part B
                                    </Badge>
                                    <p className="text-sm text-gray-600">Alternate between numbers and letters
                                        (1-A-2-B-3-C...)</p>
                                    <p className="text-xs text-gray-500">Measures: Set-shifting, cognitive
                                        flexibility</p>
                                    <p className="text-xs text-gray-500">Normal time: 75-180 seconds</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-secondary p-4 rounded-lg">
                            <h4 className="font-semibold text-primary mb-2">Instructions:</h4>
                            <ul className="text-sm text-primary space-y-1">
                                <li>• Click on circles in the correct order</li>
                                <li>• Work as quickly as possible without making errors</li>
                                <li>• If you make an error, continue from where you are</li>
                                <li>• Your path will be drawn automatically</li>
                            </ul>
                        </div>

                        <div className="bg-amber-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-amber-800 mb-2">Tips for Success:</h4>
                            <ul className="text-sm text-amber-700 space-y-1">
                                <li>• Use a mouse or stylus for best accuracy</li>
                                <li>• Keep your eyes moving to scan for the next number</li>
                                <li>• Don&apos;t worry about drawing straight lines</li>
                                <li>• Focus on accuracy first, then speed</li>
                            </ul>
                        </div>

                        <Button onClick={() => setPhase('part-a-demo')} className="w-full" size="lg">
                            Start with Part A Practice
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (phase === 'part-a-demo') {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-xl flex items-center justify-center gap-2">
                            <ArrowRight className="h-5 w-5"/>
                            Part A - Practice
                        </CardTitle>
                        <Badge variant="outline">Numbers 1-5 Practice</Badge>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Alert>
                            <CheckCircle className="h-4 w-4"/>
                            <AlertDescription>
                                Practice: Connect the numbers 1 → 2 → 3 → 4 → 5 in order
                            </AlertDescription>
                        </Alert>

                        <div className="text-center">
                            <div className="inline-block bg-gray-100 p-4 rounded-lg mb-4">
                                <div className="text-lg font-semibold">1 → 2 → 3 → 4 → 5</div>
                                <p className="text-sm text-gray-600 mt-1">Click each number in sequence</p>
                            </div>
                        </div>

                        <Button onClick={() => startTest('A')} className="w-full" size="lg">
                            Start Part A (Numbers 1-25)
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (phase === 'part-b-demo') {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-xl flex items-center justify-center gap-2">
                            <Shuffle className="h-5 w-5"/>
                            Part B - Practice
                        </CardTitle>
                        <Badge variant="outline">Numbers & Letters Practice</Badge>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <Alert>
                            <CheckCircle className="h-4 w-4"/>
                            <AlertDescription>
                                Practice: Alternate between numbers and letters: 1 → A → 2 → B → 3 → C
                            </AlertDescription>
                        </Alert>

                        <div className="text-center">
                            <div className="inline-block bg-gray-100 p-4 rounded-lg mb-4">
                                <div className="text-lg font-semibold">1 → A → 2 → B → 3 → C</div>
                                <p className="text-sm text-gray-600 mt-1">Alternate: number, letter, number,
                                    letter...</p>
                            </div>

                            {partAResult && (
                                <div className="bg-green-50 p-3 rounded-lg mt-4">
                                    <div className="text-sm text-green-700">
                                        Part A completed in {Math.round(partAResult.completionTime / 1000)} seconds
                                        {partAResult.errors > 0 && ` with ${partAResult.errors} errors`}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Button onClick={() => startTest('B')} className="w-full" size="lg">
                            Start Part B (1-A-2-B-3-C...)
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (phase === 'part-a' || phase === 'part-b') {
        // const _isPractice = false
        const currentTime = startTime ? (Date.now() - startTime) / 1000 : 0
        const progress = (currentIndex / circles.length) * 100

        return (
            <div className="max-w-full mx-auto p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                                {currentPart === 'A' ? (
                                    <>
                                        <ArrowRight className="h-5 w-5"/>
                                        Part A: Numbers 1-25
                                    </>
                                ) : (
                                    <>
                                        <Shuffle className="h-5 w-5"/>
                                        Part B: Numbers & Letters
                                    </>
                                )}
                            </CardTitle>
                            <div className="flex items-center gap-4">
                                <Badge variant="outline" className="flex items-center gap-1">
                                    <Timer className="h-3 w-3"/>
                                    {Math.round(currentTime)}s
                                </Badge>
                                <Badge variant="outline">
                                    {currentIndex}/{circles.length}
                                </Badge>
                                {errors > 0 && (
                                    <Badge variant="destructive">
                                        {errors} errors
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <Progress value={progress} className="mt-2"/>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-center space-y-2">
                            <div className="text-lg font-semibold">
                                {isComplete ? (
                                    <span className="text-green-600 flex items-center justify-center gap-2">
                    <CheckCircle className="h-5 w-5"/>
                    Complete!
                  </span>
                                ) : (
                                    `Next: ${circles[currentIndex]?.label || ''}`
                                )}
                            </div>
                            {!isComplete && (
                                <div className="text-sm text-gray-600">
                                    Click on the circle labeled &quot;{circles[currentIndex]?.label}&quot;
                                </div>
                            )}
                        </div>

                        <div ref={containerRef} className="flex justify-center">
                            <canvas
                                ref={canvasRef}
                                onClick={handleCanvasClick}
                                className="border-2 border-gray-300 rounded-lg cursor-crosshair bg-white"
                                style={{maxWidth: '100%', height: 'auto'}}
                            />
                        </div>

                        {isComplete && (
                            <div className="text-center space-y-2">
                                <div className="text-lg font-semibold text-green-600">
                                    Time: {Math.round(currentTime)} seconds
                                </div>
                                {errors > 0 && (
                                    <div className="text-orange-600">
                                        Errors: {errors}
                                    </div>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        )
    }

    return null
}