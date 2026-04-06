// @ts-nocheck
"use client"
// @ts-nocheck

import React, {useCallback, useEffect, useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Badge} from '@/components/ui/badge'
import {Progress} from '@/components/ui/progress'
import {CheckCircle, Lightbulb, Target} from 'lucide-react'
import {BostonNamingResult} from '@/types/assessment-instrument'
import {useTranslations} from 'next-intl'

interface BostonNamingItem {
    id: string
    imagePath: string
    targetName: string
    semanticCue: string
    phonemicCue: string
    alternativeNames: string[]
    difficulty: number
}

interface BostonNamingTestProps {
    onComplete: (result: BostonNamingResult) => void
}

// Sample items (in real implementation, would use actual BNT images)
const NAMING_ITEMS: BostonNamingItem[] = [
    {
        id: 'bnt-01',
        imagePath: '/images/assessments/bnt/bed.svg',
        targetName: 'bed',
        semanticCue: 'furniture for sleeping',
        phonemicCue: 'b...',
        alternativeNames: ['bed', 'cot'],
        difficulty: 1
    },
    {
        id: 'bnt-02',
        imagePath: '/images/assessments/bnt/tree.svg',
        targetName: 'tree',
        semanticCue: 'grows in the forest',
        phonemicCue: 'tr...',
        alternativeNames: ['tree', 'oak', 'pine'],
        difficulty: 1
    },
    {
        id: 'bnt-03',
        imagePath: '/images/assessments/bnt/pencil.svg',
        targetName: 'pencil',
        semanticCue: 'writing instrument',
        phonemicCue: 'pen...',
        alternativeNames: ['pencil'],
        difficulty: 2
    },
    {
        id: 'bnt-04',
        imagePath: '/images/assessments/bnt/house.svg',
        targetName: 'house',
        semanticCue: 'where people live',
        phonemicCue: 'h...',
        alternativeNames: ['house', 'home', 'building'],
        difficulty: 1
    },
    {
        id: 'bnt-05',
        imagePath: '/images/assessments/bnt/whistle.svg',
        targetName: 'whistle',
        semanticCue: 'makes a loud sound',
        phonemicCue: 'wh...',
        alternativeNames: ['whistle'],
        difficulty: 3
    },
    {
        id: 'bnt-06',
        imagePath: '/images/assessments/bnt/scissors.svg',
        targetName: 'scissors',
        semanticCue: 'for cutting paper',
        phonemicCue: 'sc...',
        alternativeNames: ['scissors'],
        difficulty: 2
    },
    {
        id: 'bnt-07',
        imagePath: '/images/assessments/bnt/comb.svg',
        targetName: 'comb',
        semanticCue: 'for grooming hair',
        phonemicCue: 'c...',
        alternativeNames: ['comb'],
        difficulty: 2
    },
    {
        id: 'bnt-08',
        imagePath: '/images/assessments/bnt/flower.svg',
        targetName: 'flower',
        semanticCue: 'blooms in spring',
        phonemicCue: 'fl...',
        alternativeNames: ['flower', 'bloom', 'blossom'],
        difficulty: 1
    },
    {
        id: 'bnt-09',
        imagePath: '/images/assessments/bnt/saw.svg',
        targetName: 'saw',
        semanticCue: 'tool for cutting wood',
        phonemicCue: 's...',
        alternativeNames: ['saw'],
        difficulty: 3
    },
    {
        id: 'bnt-10',
        imagePath: '/images/assessments/bnt/toothbrush.svg',
        targetName: 'toothbrush',
        semanticCue: 'for cleaning teeth',
        phonemicCue: 'tooth...',
        alternativeNames: ['toothbrush'],
        difficulty: 2
    },
    {
        id: 'bnt-11',
        imagePath: '/images/assessments/bnt/helicopter.svg',
        targetName: 'helicopter',
        semanticCue: 'flying vehicle with rotors',
        phonemicCue: 'hel...',
        alternativeNames: ['helicopter', 'chopper'],
        difficulty: 4
    },
    {
        id: 'bnt-12',
        imagePath: '/images/assessments/bnt/broom.svg',
        targetName: 'broom',
        semanticCue: 'for sweeping floors',
        phonemicCue: 'br...',
        alternativeNames: ['broom'],
        difficulty: 3
    },
    {
        id: 'bnt-13',
        imagePath: '/images/assessments/bnt/octopus.svg',
        targetName: 'octopus',
        semanticCue: 'sea creature with eight arms',
        phonemicCue: 'oct...',
        alternativeNames: ['octopus'],
        difficulty: 5
    },
    {
        id: 'bnt-14',
        imagePath: '/images/assessments/bnt/mushroom.svg',
        targetName: 'mushroom',
        semanticCue: 'fungi that grows in forests',
        phonemicCue: 'mush...',
        alternativeNames: ['mushroom', 'toadstool'],
        difficulty: 4
    },
    {
        id: 'bnt-15',
        imagePath: '/images/assessments/bnt/hanger.svg',
        targetName: 'hanger',
        semanticCue: 'for hanging clothes',
        phonemicCue: 'han...',
        alternativeNames: ['hanger', 'coat hanger'],
        difficulty: 3
    }
]

export function BostonNamingTest({onComplete}: BostonNamingTestProps) {
    const t = useTranslations('assessments.bostonNamingTest')

    const [currentItem, setCurrentItem] = useState(0)
    const [response, setResponse] = useState('')
    const [cueLevel, setCueLevel] = useState<'spontaneous' | 'semantic' | 'phonemic'>('spontaneous')
    const [showCue, setShowCue] = useState(false)
    const [responses, setResponses] = useState<Array<{
        itemId: string
        response: string
        correct: boolean
        responseTime: number
        cueLevel: 'spontaneous' | 'semantic' | 'phonemic'
    }>>([])
    const [,] = useState<number>(Date.now())
    const [itemStartTime, setItemStartTime] = useState<number>(Date.now())
    const [isComplete, setIsComplete] = useState(false)

    useEffect(() => {
        setItemStartTime(Date.now())
    }, [currentItem])

    const isCorrectResponse = useCallback((response: string, item: BostonNamingItem): boolean => {
        const normalizedResponse = response.toLowerCase().trim()
        return item.alternativeNames.some(name =>
            name.toLowerCase() === normalizedResponse ||
            name.toLowerCase().includes(normalizedResponse) ||
            normalizedResponse.includes(name.toLowerCase())
        )
    }, [])

    const handleSubmitResponse = useCallback(() => {
        if (!response.trim()) return

        const item = NAMING_ITEMS[currentItem]
        const responseTime = Date.now() - itemStartTime
        const correct = isCorrectResponse(response, item)

        const newResponse = {
            itemId: item.id,
            response: response.trim(),
            correct,
            responseTime,
            cueLevel
        }

        setResponses(prev => [...prev, newResponse])

        if (correct || cueLevel === 'phonemic') {
            // Move to next item if correct or after phonemic cue
            if (currentItem < NAMING_ITEMS.length - 1) {
                setCurrentItem(prev => prev + 1)
                setResponse('')
                setCueLevel('spontaneous')
                setShowCue(false)
                setItemStartTime(Date.now())
            } else {
                completeTest([...responses, newResponse])
            }
        } else if (cueLevel === 'spontaneous') {
            // Offer semantic cue
            setCueLevel('semantic')
            setShowCue(true)
            setResponse('')
        } else if (cueLevel === 'semantic') {
            // Offer phonemic cue
            setCueLevel('phonemic')
            setResponse('')
        }
    }, [response, currentItem, cueLevel, itemStartTime, isCorrectResponse, responses])

    const handleSkip = useCallback(() => {
        const item = NAMING_ITEMS[currentItem]
        const responseTime = Date.now() - itemStartTime

        const newResponse = {
            itemId: item.id,
            response: '',
            correct: false,
            responseTime,
            cueLevel
        }

        setResponses(prev => [...prev, newResponse])

        if (currentItem < NAMING_ITEMS.length - 1) {
            setCurrentItem(prev => prev + 1)
            setResponse('')
            setCueLevel('spontaneous')
            setShowCue(false)
            setItemStartTime(Date.now())
        } else {
            completeTest([...responses, newResponse])
        }
    }, [currentItem, cueLevel, itemStartTime, responses])

    const completeTest = useCallback((finalResponses: typeof responses) => {
        const totalScore = finalResponses.filter(r => r.correct).length
        const maxScore = NAMING_ITEMS.length
        const percentage = Math.round((totalScore / maxScore) * 100)

        // Calculate performance by cue level
        // const spontaneousCorrect = finalResponses.filter(r => r.correct && r.cueLevel === 'spontaneous').length
        // const semanticCueCorrect = finalResponses.filter(r => r.correct && r.cueLevel === 'semantic').length
        // const phonemicCueCorrect = finalResponses.filter(r => r.correct && r.cueLevel === 'phonemic').length

        let interpretation = ''
        let recommendations: string[] = []

        if (percentage >= 85) {
            interpretation = 'Excellent confrontation naming abilities within normal limits for age.'
            recommendations = [
                'Continue engaging in vocabulary-rich activities',
                'Maintain reading and word games to preserve language skills'
            ]
        } else if (percentage >= 70) {
            interpretation = 'Mild word-finding difficulties that may be within normal limits for age.'
            recommendations = [
                'Practice naming exercises with semantic cueing',
                'Engage in crossword puzzles and vocabulary games',
                'Consider speech-language evaluation if concerns persist'
            ]
        } else if (percentage >= 55) {
            interpretation = 'Moderate confrontation naming difficulties suggesting possible language impairment.'
            recommendations = [
                'Speech-language pathology evaluation recommended',
                'Practice naming exercises with graduated cueing',
                'Use semantic and phonemic strategies in daily communication'
            ]
        } else {
            interpretation = 'Significant confrontation naming difficulties indicating language impairment.'
            recommendations = [
                'Comprehensive speech-language evaluation strongly recommended',
                'Consider neuropsychological assessment',
                'Implement compensatory communication strategies'
            ]
        }

        const result: BostonNamingResult = {
            totalScore,
            maxScore,
            percentage,
            items: finalResponses,
            interpretation,
            recommendations
        }

        setIsComplete(true)
        onComplete(result)
    }, [onComplete])

    const currentItemData = NAMING_ITEMS[currentItem]
    const progress = ((currentItem + 1) / NAMING_ITEMS.length) * 100

    if (isComplete) {
        return (
            <Card className="w-full max-w-4xl mx-auto">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="h-6 w-6 text-green-500"/>
                        {t('title')} - Test Completed
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <p className="text-lg mb-4">
                            Test completed successfully! Results have been recorded.
                        </p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* Progress Header */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Target className="h-6 w-6 text-primary"/>
                {t('title')}
            </span>
                        <Badge variant="outline">
                            Item {currentItem + 1} of {NAMING_ITEMS.length}
                        </Badge>
                    </CardTitle>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Progress: {Math.round(progress)}%</span>
                            <span>Current Score: {responses.filter(r => r.correct).length}/{responses.length}</span>
                        </div>
                        <Progress value={progress} className="h-2"/>
                    </div>
                </CardHeader>
            </Card>

            {/* Current Item */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-center">Name this object</CardTitle>
                    <p className="text-center text-gray-600">{t('instructions')}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Image Display */}
                    <div className="flex justify-center">
                        <div
                            className="w-64 h-64 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                            {/* Placeholder for actual image */}
                            <div className="text-center text-gray-500">
                                <div className="text-4xl mb-2">🖼️</div>
                                <div className="text-sm">
                                    Image: {currentItemData.targetName}
                                </div>
                                <div className="text-xs text-gray-400 mt-1">
                                    (Item {currentItem + 1})
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cue Display */}
                    {showCue && (
                        <div className="text-center">
                            <div
                                className="inline-flex items-center gap-2 bg-secondary text-primary px-4 py-2 rounded-lg">
                                <Lightbulb className="h-4 w-4"/>
                                <span className="font-medium">
                  {cueLevel === 'semantic' ? 'Semantic Cue' : 'Phonemic Cue'}:
                </span>
                                <span>
                  {cueLevel === 'semantic'
                      ? currentItemData.semanticCue
                      : currentItemData.phonemicCue
                  }
                </span>
                            </div>
                        </div>
                    )}

                    {/* Response Input */}
                    <div className="space-y-4">
                        <div className="flex gap-2">
                            <Input
                                value={response}
                                onChange={(e) => setResponse(e.target.value)}
                                placeholder="Type the name of the object..."
                                className="flex-1"
                                onKeyPress={(e) => e.key === 'Enter' && handleSubmitResponse()}
                                autoFocus
                            />
                            <Button
                                onClick={handleSubmitResponse}
                                disabled={!response.trim()}
                                className="px-8"
                            >
                                Submit
                            </Button>
                        </div>

                        <div className="flex justify-between items-center">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    if (cueLevel === 'spontaneous') {
                                        setCueLevel('semantic')
                                        setShowCue(true)
                                    } else if (cueLevel === 'semantic') {
                                        setCueLevel('phonemic')
                                        setShowCue(true)
                                    }
                                }}
                                disabled={cueLevel === 'phonemic'}
                                className="flex items-center gap-2"
                            >
                                <Lightbulb className="h-4 w-4"/>
                                {cueLevel === 'spontaneous' ? 'Semantic Cue' :
                                    cueLevel === 'semantic' ? 'Phonemic Cue' : 'No More Cues'}
                            </Button>

                            <Button
                                variant="ghost"
                                onClick={handleSkip}
                                className="flex items-center gap-2 text-gray-600"
                            >
                                Skip Item
                            </Button>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700">
                        <p className="mb-2">
                            <strong>Instructions:</strong> Look at the picture and say the name of the object.
                        </p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>If you need help, you can request a semantic cue (description)</li>
                            <li>If that doesn&apos;t help, you can request a phonemic cue (first sound)</li>
                            <li>Take your time and be as specific as possible</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>

            {/* Score Summary */}
            {responses.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Performance Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="space-y-1">
                                <div className="text-2xl font-bold text-green-600">
                                    {responses.filter(r => r.correct && r.cueLevel === 'spontaneous').length}
                                </div>
                                <div className="text-sm text-gray-600">Spontaneous</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-2xl font-bold text-primary">
                                    {responses.filter(r => r.correct && r.cueLevel === 'semantic').length}
                                </div>
                                <div className="text-sm text-gray-600">Semantic Cue</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-2xl font-bold text-orange-600">
                                    {responses.filter(r => r.correct && r.cueLevel === 'phonemic').length}
                                </div>
                                <div className="text-sm text-gray-600">Phonemic Cue</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}