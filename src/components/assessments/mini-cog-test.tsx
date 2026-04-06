// @ts-nocheck
"use client"
// @ts-nocheck

import {useEffect, useRef, useState} from 'react'
import {Button} from '@/components/ui/button'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {AlertCircle, CheckCircle, Clock} from 'lucide-react'

interface MiniCogResult {
    wordsRecalled: string[]
    clockScore: number
    totalScore: number
    interpretation: string
}

interface MiniCogTestProps {
    onComplete: (result: MiniCogResult) => void
}

export function MiniCogTest({onComplete}: MiniCogTestProps) {
    const [step, setStep] = useState<'instructions' | 'registration' | 'clock' | 'recall' | 'complete'>('instructions')
    const [words] = useState(['banana', 'sunrise', 'chair'])
    const [registrationAttempts, setRegistrationAttempts] = useState(0)
    const [, setWordsRecalled] = useState<string[]>([])
    const [,] = useState<string>('')
    const [clockScore, setClockScore] = useState<number>(0)
    // const canvasRef = useRef<HTMLCanvasElement>(null)
    const [,] = useState(false)
    const [, setStartTime] = useState<Date | null>(null)

    useEffect(() => {
        if (step === 'registration') {
            setStartTime(new Date())
        }
    }, [step])

    const handleRegistration = () => {
        if (registrationAttempts < 3) {
            setRegistrationAttempts(prev => prev + 1)
            if (registrationAttempts === 2) {
                // After 3 attempts, move to clock drawing
                setStep('clock')
            }
        }
    }

    const handleClockComplete = (score: number) => {
        setClockScore(score)
        setStep('recall')
    }

    const handleRecallSubmit = (recalled: string[]) => {
        setWordsRecalled(recalled)

        // Calculate total score
        const wordScore = recalled.length
        const totalScore = wordScore + clockScore

        // Determine interpretation
        let interpretation = ''
        if (totalScore >= 3) {
            interpretation = 'Normal cognitive screening. Score suggests no significant cognitive impairment.'
        } else if (totalScore === 2) {
            interpretation = 'Borderline result. Consider further evaluation if there are clinical concerns.'
        } else {
            interpretation = 'Abnormal screening. Further comprehensive cognitive evaluation recommended.'
        }

        const result: MiniCogResult = {
            wordsRecalled: recalled,
            clockScore,
            totalScore,
            interpretation
        }

        onComplete(result)
        setStep('complete')
    }

    // Canvas drawing functions
    // const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    //     setIsDrawing(true)
    //     const canvas = canvasRef.current
    //     if (!canvas) return

    //     const rect = canvas.getBoundingClientRect()
    //     const x = e.clientX - rect.left
    //     const y = e.clientY - rect.top

    //     const ctx = canvas.getContext('2d')
    //     if (ctx) {
    //         ctx.beginPath()
    //         ctx.moveTo(x, y)
    //     }
    // }

    // const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    //     if (!isDrawing) return

    //     const canvas = canvasRef.current
    //     if (!canvas) return

    //     const rect = canvas.getBoundingClientRect()
    //     const x = e.clientX - rect.left
    //     const y = e.clientY - rect.top

    //     const ctx = canvas.getContext('2d')
    //     if (ctx) {
    //         ctx.lineTo(x, y)
    //         ctx.stroke()
    //     }
    // }

    // const stopDrawing = () => {
    //     setIsDrawing(false)
    // }

    // const clearCanvas = () => {
    //     const canvas = canvasRef.current
    //     if (!canvas) return

    //     const ctx = canvas.getContext('2d')
    //     if (ctx) {
    //         ctx.clearRect(0, 0, canvas.width, canvas.height)
    //     }
    // }

    if (step === 'instructions') {
        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <Card className="border-gray-200">
                    <CardHeader className="space-y-2">
                        <CardTitle>Mini-Cog Assessment</CardTitle>
                        <CardDescription>
                            A brief screening combining word recall with clock drawing. Plan for about 3-5 minutes.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="font-semibold text-gray-900">About this assessment</h3>
                            <p className="text-gray-700">
                                The Mini-Cog helps detect possible cognitive impairment by asking you to remember words and draw a clock.
                                It&apos;s quick, simple, and widely used in clinical settings.
                            </p>
                        </div>
                        <Alert>
                            <AlertDescription>
                                You&apos;ll learn three words, draw a clock showing 10 past 11, and then recall the words.
                                There&apos;s no time pressure—focus on accuracy.
                            </AlertDescription>
                        </Alert>
                        <ul className="list-disc list-inside space-y-1 text-gray-700">
                            <li>Listen carefully to each instruction</li>
                            <li>Take your time drawing the clock</li>
                            <li>Try to remember the words while drawing</li>
                            <li>Proceed when you feel ready</li>
                        </ul>
                    </CardContent>
                </Card>
                <div className="flex justify-end">
                    <Button onClick={() => setStep('registration')}>
                        Begin Assessment
                    </Button>
                </div>
            </div>
        )
    }

    if (step === 'registration') {
        return (
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Step 1: Word Registration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Alert>
                        <AlertCircle className="h-4 w-4"/>
                        <AlertDescription>
                            Listen carefully and repeat these three words. Try to remember them because I will ask you
                            to recall them later.
                        </AlertDescription>
                    </Alert>

                    <div className="text-center space-y-4">
                        <div className="text-2xl font-bold space-x-8">
                            <span className="inline-block p-4 bg-accent rounded-lg">BANANA</span>
                            <span className="inline-block p-4 bg-green-100 rounded-lg">SUNRISE</span>
                            <span className="inline-block p-4 bg-orange-100 rounded-lg">CHAIR</span>
                        </div>

                        <p className="text-lg font-semibold">Please repeat these words out loud</p>

                        <div className="text-sm text-gray-600">
                            Attempt {registrationAttempts + 1} of 3
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <Button onClick={handleRegistration} variant="outline" className="flex-1">
                            {registrationAttempts < 2 ? 'Try Again' : 'Continue to Clock Drawing'}
                        </Button>
                        {registrationAttempts > 0 && (
                            <Button onClick={() => setStep('clock')} className="flex-1">
                                Continue to Clock Drawing
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        )
    }

    if (step === 'clock') {
        return (
            <ClockDrawingTask onComplete={handleClockComplete}/>
        )
    }

    if (step === 'recall') {
        return (
            <WordRecallTask words={words} onComplete={handleRecallSubmit}/>
        )
    }

    return null
}

function ClockDrawingTask({onComplete}: { onComplete: (score: number) => void }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [isDrawing, setIsDrawing] = useState(false)
    const [showScoring, setShowScoring] = useState(false)

    useEffect(() => {
        const canvas = canvasRef.current
        if (canvas) {
            const ctx = canvas.getContext('2d')
            if (ctx) {
                ctx.strokeStyle = '#000000'
                ctx.lineWidth = 2
                ctx.lineCap = 'round'
            }
        }
    }, [])

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        setIsDrawing(true)
        const canvas = canvasRef.current
        if (!canvas) return

        const rect = canvas.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const ctx = canvas.getContext('2d')
        if (ctx) {
            ctx.beginPath()
            ctx.moveTo(x, y)
        }
    }

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return

        const canvas = canvasRef.current
        if (!canvas) return

        const rect = canvas.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const ctx = canvas.getContext('2d')
        if (ctx) {
            ctx.lineTo(x, y)
            ctx.stroke()
        }
    }

    const stopDrawing = () => {
        setIsDrawing(false)
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
        }
    }

    const submitClock = () => {
        setShowScoring(true)
    }

    const handleClockScore = (score: number) => {
        setShowScoring(false)
        onComplete(score)
    }

    if (showScoring) {
        return (
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Clock Drawing Self-Assessment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <Alert>
                        <CheckCircle className="h-4 w-4"/>
                        <AlertDescription>
                            Please look at your clock drawing and rate how well it matches the criteria below.
                        </AlertDescription>
                    </Alert>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Rate your clock drawing:</h3>

                        <div className="space-y-4">
                            <Button
                                onClick={() => handleClockScore(2)}
                                variant="outline"
                                className="w-full text-left p-6 h-auto"
                            >
                                <div>
                                    <div className="font-semibold text-green-700 mb-2">2 Points - Good Clock</div>
                                    <div className="text-sm">
                                        ✓ Circle is complete and round<br/>
                                        ✓ All numbers 1-12 are present and in correct positions<br/>
                                        ✓ Hour hand points to 11 (or between 11 and 12)<br/>
                                        ✓ Minute hand points to 2 (showing 10 minutes past)<br/>
                                        ✓ Hands are different lengths (hour hand shorter)
                                    </div>
                                </div>
                            </Button>

                            <Button
                                onClick={() => handleClockScore(1)}
                                variant="outline"
                                className="w-full text-left p-6 h-auto"
                            >
                                <div>
                                    <div className="font-semibold text-yellow-700 mb-2">1 Point - Okay Clock</div>
                                    <div className="text-sm">
                                        ✓ Clock is recognizable as a clock<br/>
                                        ✓ Most numbers are present<br/>
                                        ✓ Hands are pointing roughly in the right direction<br/>
                                        ✗ Some minor errors in number placement or hand positioning
                                    </div>
                                </div>
                            </Button>

                            <Button
                                onClick={() => handleClockScore(0)}
                                variant="outline"
                                className="w-full text-left p-6 h-auto"
                            >
                                <div>
                                    <div className="font-semibold text-red-700 mb-2">0 Points - Poor Clock</div>
                                    <div className="text-sm">
                                        ✗ Clock is difficult to recognize as a clock<br/>
                                        ✗ Many numbers are missing or in wrong positions<br/>
                                        ✗ Hands are pointing in wrong directions<br/>
                                        ✗ Major errors in overall structure
                                    </div>
                                </div>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Step 2: Clock Drawing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <Clock className="h-4 w-4"/>
                    <AlertDescription>
                        Draw a clock showing the time as 11:10 (ten past eleven). First draw a circle, then add the
                        numbers, and finally draw the hands.
                    </AlertDescription>
                </Alert>

                <div className="text-center space-y-4">
                    <canvas
                        ref={canvasRef}
                        width={400}
                        height={400}
                        className="border-2 border-gray-300 rounded-lg cursor-crosshair"
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                    />

                    <div className="flex gap-2">
                        <Button onClick={clearCanvas} variant="outline">
                            Clear
                        </Button>
                        <Button onClick={submitClock} className="flex-1">
                            Rate My Drawing
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function WordRecallTask({words, onComplete}: { words: string[], onComplete: (recalled: string[]) => void }) {
    const [recalled, setRecalled] = useState(['', '', ''])

    const handleSubmit = () => {
        const validRecalls = recalled.filter(word =>
            words.some(originalWord =>
                originalWord.toLowerCase() === word.toLowerCase().trim()
            )
        )
        onComplete(validRecalls)
    }

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Step 3: Word Recall</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <AlertCircle className="h-4 w-4"/>
                    <AlertDescription>
                        Now please tell me the three words I asked you to remember at the beginning.
                    </AlertDescription>
                </Alert>

                <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-3">
                        {[0, 1, 2].map((index) => (
                            <div key={index}>
                                <Label htmlFor={`word-${index}`}>Word {index + 1}</Label>
                                <Input
                                    id={`word-${index}`}
                                    value={recalled[index]}
                                    onChange={(e) => {
                                        const newRecalled = [...recalled]
                                        newRecalled[index] = e.target.value
                                        setRecalled(newRecalled)
                                    }}
                                    placeholder="Enter recalled word"
                                />
                            </div>
                        ))}
                    </div>

                    <Button onClick={handleSubmit} className="w-full">
                        Submit Answers
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
