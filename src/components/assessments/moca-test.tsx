// @ts-nocheck
"use client"
// @ts-nocheck

import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Alert, AlertDescription} from '@/components/ui/alert'
import {AlertCircle, ArrowRight, CheckCircle} from 'lucide-react'

interface MoCAResult {
    sections: {
        visuospatial: number
        naming: number
        memory: number
        attention: number
        language: number
        abstraction: number
        delayedRecall: number
        orientation: number
    }
    totalScore: number
    interpretation: string
}

interface MoCATestProps {
    onComplete: (result: MoCAResult) => void
}

export function MoCATest({onComplete}: MoCATestProps) {
    const [currentSection, setCurrentSection] = useState(0)
    const [scores, setScores] = useState({
        visuospatial: 0,
        naming: 0,
        memory: 0,
        attention: 0,
        language: 0,
        abstraction: 0,
        delayedRecall: 0,
        orientation: 0
    })
    const [registeredWords] = useState(['FACE', 'VELVET', 'CHURCH', 'DAISY', 'RED'])

    const sections = [
        {id: 'visuospatial', name: 'Visuospatial/Executive', maxScore: 5},
        {id: 'naming', name: 'Naming', maxScore: 3},
        {id: 'memory', name: 'Memory Registration', maxScore: 0},
        {id: 'attention', name: 'Attention', maxScore: 6},
        {id: 'language', name: 'Language', maxScore: 3},
        {id: 'abstraction', name: 'Abstraction', maxScore: 2},
        {id: 'delayedRecall', name: 'Delayed Recall', maxScore: 5},
        {id: 'orientation', name: 'Orientation', maxScore: 6}
    ]

    const handleSectionComplete = (sectionId: string, score: number) => {
        setScores(prev => ({...prev, [sectionId]: score}))

        if (currentSection < sections.length - 1) {
            setCurrentSection(prev => prev + 1)
        } else {
            // Calculate final results
            const finalScores = {...scores, [sectionId]: score}
            const totalScore = Object.values(finalScores).reduce((sum, s) => sum + s, 0)

            let interpretation = ''
            if (totalScore >= 26) {
                interpretation = 'Normal cognitive function. Score within normal limits.'
            } else if (totalScore >= 18) {
                interpretation = 'Mild cognitive impairment detected. Further evaluation recommended.'
            } else {
                interpretation = 'Significant cognitive impairment. Comprehensive evaluation needed.'
            }

            const result: MoCAResult = {
                sections: finalScores,
                totalScore,
                interpretation
            }

            onComplete(result)
        }
    }

    const currentSectionData = sections[currentSection]

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Progress indicator */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">MoCA Progress</span>
                        <span className="text-sm text-gray-600">{currentSection + 1} of {sections.length}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{width: `${((currentSection + 1) / sections.length) * 100}%`}}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-600">
                        {sections.map((section, index) => (
                            <span key={section.id}
                                  className={index <= currentSection ? 'text-green-600 font-medium' : ''}>
                {section.name.split(' ')[0]}
              </span>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Current section */}
            {currentSectionData.id === 'visuospatial' && (
                <VisuospatialSection onComplete={(score) => handleSectionComplete('visuospatial', score)}/>
            )}

            {currentSectionData.id === 'naming' && (
                <NamingSection onComplete={(score) => handleSectionComplete('naming', score)}/>
            )}

            {currentSectionData.id === 'memory' && (
                <MemoryRegistrationSection
                    words={registeredWords}
                    onComplete={(score) => handleSectionComplete('memory', score)}
                />
            )}

            {currentSectionData.id === 'attention' && (
                <AttentionSection onComplete={(score) => handleSectionComplete('attention', score)}/>
            )}

            {currentSectionData.id === 'language' && (
                <LanguageSection onComplete={(score) => handleSectionComplete('language', score)}/>
            )}

            {currentSectionData.id === 'abstraction' && (
                <AbstractionSection onComplete={(score) => handleSectionComplete('abstraction', score)}/>
            )}

            {currentSectionData.id === 'delayedRecall' && (
                <DelayedRecallSection
                    words={registeredWords}
                    onComplete={(score) => handleSectionComplete('delayedRecall', score)}
                />
            )}

            {currentSectionData.id === 'orientation' && (
                <OrientationSection onComplete={(score) => handleSectionComplete('orientation', score)}/>
            )}
        </div>
    )
}

function VisuospatialSection({onComplete}: { onComplete: (score: number) => void }) {
    const [trailScore, setTrailScore] = useState<number | null>(null)
    const [cubeScore, setCubeScore] = useState<number | null>(null)
    const [clockScore, setClockScore] = useState<number | null>(null)

    const handleSubmit = () => {
        const totalScore = (trailScore || 0) + (cubeScore || 0) + (clockScore || 0)
        onComplete(totalScore)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Visuospatial/Executive (5 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Trail Making */}
                <div className="space-y-3">
                    <h3 className="font-semibold">Trail Making (1 point)</h3>
                    <Alert>
                        <AlertCircle className="h-4 w-4"/>
                        <AlertDescription>
                            Connect numbers and letters alternating: 1-A-2-B-3-C-4-D-5-E
                        </AlertDescription>
                    </Alert>
                    <div className="flex gap-2">
                        <Button
                            variant={trailScore === 1 ? "default" : "outline"}
                            onClick={() => setTrailScore(1)}
                        >
                            Correct (1 pt)
                        </Button>
                        <Button
                            variant={trailScore === 0 ? "default" : "outline"}
                            onClick={() => setTrailScore(0)}
                        >
                            Incorrect (0 pt)
                        </Button>
                    </div>
                </div>

                {/* Cube Copy */}
                <div className="space-y-3">
                    <h3 className="font-semibold">Cube Copy (1 point)</h3>
                    <Alert>
                        <AlertCircle className="h-4 w-4"/>
                        <AlertDescription>
                            Copy the 3D cube drawing accurately
                        </AlertDescription>
                    </Alert>
                    <div className="flex gap-2">
                        <Button
                            variant={cubeScore === 1 ? "default" : "outline"}
                            onClick={() => setCubeScore(1)}
                        >
                            Correct (1 pt)
                        </Button>
                        <Button
                            variant={cubeScore === 0 ? "default" : "outline"}
                            onClick={() => setCubeScore(0)}
                        >
                            Incorrect (0 pt)
                        </Button>
                    </div>
                </div>

                {/* Clock Drawing */}
                <div className="space-y-3">
                    <h3 className="font-semibold">Clock Drawing (3 points)</h3>
                    <Alert>
                        <AlertCircle className="h-4 w-4"/>
                        <AlertDescription>
                            Draw a clock showing 11:10. Score: Contour (1) + Numbers (1) + Hands (1)
                        </AlertDescription>
                    </Alert>
                    <div className="flex gap-2">
                        <Button
                            variant={clockScore === 3 ? "default" : "outline"}
                            onClick={() => setClockScore(3)}
                        >
                            Perfect (3 pts)
                        </Button>
                        <Button
                            variant={clockScore === 2 ? "default" : "outline"}
                            onClick={() => setClockScore(2)}
                        >
                            Good (2 pts)
                        </Button>
                        <Button
                            variant={clockScore === 1 ? "default" : "outline"}
                            onClick={() => setClockScore(1)}
                        >
                            Fair (1 pt)
                        </Button>
                        <Button
                            variant={clockScore === 0 ? "default" : "outline"}
                            onClick={() => setClockScore(0)}
                        >
                            Poor (0 pts)
                        </Button>
                    </div>
                </div>

                <Button
                    onClick={handleSubmit}
                    disabled={trailScore === null || cubeScore === null || clockScore === null}
                    className="w-full"
                >
                    Continue to Naming <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function NamingSection({onComplete}: { onComplete: (score: number) => void }) {
    const [responses, setResponses] = useState({
        animal1: '',
        animal2: '',
        animal3: ''
    })

    const handleSubmit = () => {
        let score = 0
        if (responses.animal1.toLowerCase().includes('lion')) score++
        if (responses.animal2.toLowerCase().includes('rhino') || responses.animal2.toLowerCase().includes('rhinoceros')) score++
        if (responses.animal3.toLowerCase().includes('camel')) score++

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Naming (3 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <AlertCircle className="h-4 w-4"/>
                    <AlertDescription>
                        Name these three animals (shown in pictures)
                    </AlertDescription>
                </Alert>

                <div className="space-y-4">
                    <div>
                        <Label htmlFor="animal1">Animal 1 (Lion):</Label>
                        <Input
                            id="animal1"
                            value={responses.animal1}
                            onChange={(e) => setResponses(prev => ({...prev, animal1: e.target.value}))}
                            placeholder="What animal is this?"
                        />
                    </div>

                    <div>
                        <Label htmlFor="animal2">Animal 2 (Rhinoceros):</Label>
                        <Input
                            id="animal2"
                            value={responses.animal2}
                            onChange={(e) => setResponses(prev => ({...prev, animal2: e.target.value}))}
                            placeholder="What animal is this?"
                        />
                    </div>

                    <div>
                        <Label htmlFor="animal3">Animal 3 (Camel):</Label>
                        <Input
                            id="animal3"
                            value={responses.animal3}
                            onChange={(e) => setResponses(prev => ({...prev, animal3: e.target.value}))}
                            placeholder="What animal is this?"
                        />
                    </div>
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Continue to Memory Registration <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function MemoryRegistrationSection({words, onComplete}: { words: string[], onComplete: (score: number) => void }) {
    const [attempts, setAttempts] = useState(0)

    const handleContinue = () => {
        if (attempts < 1) {
            setAttempts(1)
        } else {
            onComplete(0) // Registration doesn't contribute to score
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Memory Registration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <AlertCircle className="h-4 w-4"/>
                    <AlertDescription>
                        Listen carefully and repeat these words. Try to remember them for later.
                    </AlertDescription>
                </Alert>

                <div className="text-center space-y-4">
                    <div className="text-xl font-bold space-x-4">
                        {words.map((word, index) => (
                            <span key={index} className="inline-block p-3 bg-green-100 rounded-lg">
                {word}
              </span>
                        ))}
                    </div>

                    <p className="text-lg">Please repeat these words out loud</p>
                    <p className="text-sm text-gray-600">Trial {attempts + 1} of 2</p>
                </div>

                <Button onClick={handleContinue} className="w-full">
                    {attempts === 0 ? 'Try Again' : 'Continue to Attention'} <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function AttentionSection({onComplete}: { onComplete: (score: number) => void }) {
    const [digitForward, setDigitForward] = useState('')
    const [digitBackward, setDigitBackward] = useState('')
    const [vigilanceScore, setVigilanceScore] = useState<number | null>(null)
    const [serial7Score, setSerial7Score] = useState<number | null>(null)

    const handleSubmit = () => {
        let score = 0

        // Digit span forward (1 point)
        if (digitForward.includes('21854') || digitForward.includes('742') || digitForward.includes('629')) score++

        // Digit span backward (1 point)
        if (digitBackward.includes('247') || digitBackward.includes('7283') || digitBackward.includes('156')) score++

        // Vigilance (1 point)
        score += vigilanceScore || 0

        // Serial 7s (3 points)
        score += serial7Score || 0

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Attention (6 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <Label htmlFor="forward">Digit Span Forward - Repeat: 2-1-8-5-4</Label>
                    <Input
                        id="forward"
                        value={digitForward}
                        onChange={(e) => setDigitForward(e.target.value)}
                        placeholder="Enter the numbers"
                    />
                </div>

                <div>
                    <Label htmlFor="backward">Digit Span Backward - Repeat backwards: 7-4-2</Label>
                    <Input
                        id="backward"
                        value={digitBackward}
                        onChange={(e) => setDigitBackward(e.target.value)}
                        placeholder="Enter the numbers backwards"
                    />
                </div>

                <div>
                    <h3 className="font-semibold">Vigilance - Tap when you hear &apos;A&apos;</h3>
                    <div className="flex gap-2">
                        <Button
                            variant={vigilanceScore === 1 ? "default" : "outline"}
                            onClick={() => setVigilanceScore(1)}
                        >
                            Good (1 pt)
                        </Button>
                        <Button
                            variant={vigilanceScore === 0 ? "default" : "outline"}
                            onClick={() => setVigilanceScore(0)}
                        >
                            Poor (0 pt)
                        </Button>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold">Serial 7s: 100-7, keep subtracting</h3>
                    <div className="flex gap-2">
                        <Button
                            variant={serial7Score === 3 ? "default" : "outline"}
                            onClick={() => setSerial7Score(3)}
                        >
                            4-5 correct (3 pts)
                        </Button>
                        <Button
                            variant={serial7Score === 2 ? "default" : "outline"}
                            onClick={() => setSerial7Score(2)}
                        >
                            2-3 correct (2 pts)
                        </Button>
                        <Button
                            variant={serial7Score === 1 ? "default" : "outline"}
                            onClick={() => setSerial7Score(1)}
                        >
                            1 correct (1 pt)
                        </Button>
                        <Button
                            variant={serial7Score === 0 ? "default" : "outline"}
                            onClick={() => setSerial7Score(0)}
                        >
                            0 correct (0 pts)
                        </Button>
                    </div>
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Continue to Language <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function LanguageSection({onComplete}: { onComplete: (score: number) => void }) {
    const [sentence1, setSentence1] = useState('')
    const [sentence2, setSentence2] = useState('')
    const [fluencyCount, setFluencyCount] = useState<number | null>(null)

    const handleSubmit = () => {
        let score = 0

        // Sentence repetition 1
        if (sentence1.toLowerCase().includes('john') && sentence1.toLowerCase().includes('help') && sentence1.toLowerCase().includes('today')) score++

        // Sentence repetition 2
        if (sentence2.toLowerCase().includes('cat') && sentence2.toLowerCase().includes('couch') && sentence2.toLowerCase().includes('dogs')) score++

        // Fluency
        if (fluencyCount && fluencyCount >= 11) score++

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Language (3 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="sentence1">Repeat: &quot;I only know that John is the one to help today&quot;</Label>
                    <Input
                        id="sentence1"
                        value={sentence1}
                        onChange={(e) => setSentence1(e.target.value)}
                    />
                </div>

                <div>
                    <Label htmlFor="sentence2">Repeat: &quot;The cat always hid under the couch when dogs were in the
                        room&quot;</Label>
                    <Input
                        id="sentence2"
                        value={sentence2}
                        onChange={(e) => setSentence2(e.target.value)}
                    />
                </div>

                <div>
                    <h3 className="font-semibold">Fluency: Words starting with &apos;F&apos; in 1 minute</h3>
                    <div className="flex gap-2">
                        <Button
                            variant={fluencyCount !== null && fluencyCount >= 11 ? "default" : "outline"}
                            onClick={() => setFluencyCount(15)}
                        >
                            11+ words (1 pt)
                        </Button>
                        <Button
                            variant={fluencyCount !== null && fluencyCount < 11 ? "default" : "outline"}
                            onClick={() => setFluencyCount(8)}
                        >
                            &lt;11 words (0 pts)
                        </Button>
                    </div>
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Continue to Abstraction <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function AbstractionSection({onComplete}: { onComplete: (score: number) => void }) {
    const [similarity1, setSimilarity1] = useState('')
    const [similarity2, setSimilarity2] = useState('')

    const handleSubmit = () => {
        let score = 0

        // Banana and orange
        if (similarity1.toLowerCase().includes('fruit') || similarity1.toLowerCase().includes('food')) score++

        // Train and bicycle
        if (similarity2.toLowerCase().includes('transport') || similarity2.toLowerCase().includes('vehicle') || similarity2.toLowerCase().includes('travel')) score++

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Abstraction (2 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="similarity1">How are a banana and an orange alike?</Label>
                    <Input
                        id="similarity1"
                        value={similarity1}
                        onChange={(e) => setSimilarity1(e.target.value)}
                        placeholder="What do they have in common?"
                    />
                </div>

                <div>
                    <Label htmlFor="similarity2">How are a train and a bicycle alike?</Label>
                    <Input
                        id="similarity2"
                        value={similarity2}
                        onChange={(e) => setSimilarity2(e.target.value)}
                        placeholder="What do they have in common?"
                    />
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Continue to Delayed Recall <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function DelayedRecallSection({words, onComplete}: { words: string[], onComplete: (score: number) => void }) {
    const [recalled, setRecalled] = useState(Array(5).fill(''))

    const handleSubmit = () => {
        let score = 0
        words.forEach((word, index) => {
            if (recalled[index] && recalled[index].toLowerCase().trim() === word.toLowerCase()) {
                score++
            }
        })

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Delayed Recall (5 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <AlertCircle className="h-4 w-4"/>
                    <AlertDescription>
                        Tell me the words I asked you to remember earlier.
                    </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 gap-3">
                    {words.map((_, index) => (
                        <div key={index}>
                            <Label htmlFor={`recall-${index}`}>Word {index + 1}</Label>
                            <Input
                                id={`recall-${index}`}
                                value={recalled[index]}
                                onChange={(e) => {
                                    const newRecalled = [...recalled]
                                    newRecalled[index] = e.target.value
                                    setRecalled(newRecalled)
                                }}
                                placeholder={`Word ${index + 1}`}
                            />
                        </div>
                    ))}
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Continue to Orientation <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}

function OrientationSection({onComplete}: { onComplete: (score: number) => void }) {
    const [responses, setResponses] = useState({
        date: '',
        month: '',
        year: '',
        day: '',
        place: '',
        city: ''
    })

    const handleSubmit = () => {
        const currentDate = new Date()
        let score = 0

        if (responses.date === currentDate.getDate().toString()) score++
        if (responses.month === (currentDate.getMonth() + 1).toString()) score++
        if (responses.year === currentDate.getFullYear().toString()) score++
        if (responses.day.toLowerCase() === currentDate.toLocaleString('default', {weekday: 'long'}).toLowerCase()) score++

        // Place and city - award points for reasonable answers
        if (responses.place.length > 2) score++
        if (responses.city.length > 2) score++

        onComplete(score)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Orientation (6 points)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="date">Date:</Label>
                        <Input
                            id="date"
                            value={responses.date}
                            onChange={(e) => setResponses(prev => ({...prev, date: e.target.value}))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="month">Month:</Label>
                        <Input
                            id="month"
                            value={responses.month}
                            onChange={(e) => setResponses(prev => ({...prev, month: e.target.value}))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="year">Year:</Label>
                        <Input
                            id="year"
                            value={responses.year}
                            onChange={(e) => setResponses(prev => ({...prev, year: e.target.value}))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="day">Day of week:</Label>
                        <Input
                            id="day"
                            value={responses.day}
                            onChange={(e) => setResponses(prev => ({...prev, day: e.target.value}))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="place">Place:</Label>
                        <Input
                            id="place"
                            value={responses.place}
                            onChange={(e) => setResponses(prev => ({...prev, place: e.target.value}))}
                        />
                    </div>

                    <div>
                        <Label htmlFor="city">City:</Label>
                        <Input
                            id="city"
                            value={responses.city}
                            onChange={(e) => setResponses(prev => ({...prev, city: e.target.value}))}
                        />
                    </div>
                </div>

                <Button onClick={handleSubmit} className="w-full">
                    Complete MoCA Assessment <CheckCircle className="h-4 w-4 ml-2"/>
                </Button>
            </CardContent>
        </Card>
    )
}