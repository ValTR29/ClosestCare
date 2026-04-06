// @ts-nocheck
"use client"
// @ts-nocheck

import { useState, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Settings,
  Volume2,
  Mic,
  Play,
  RotateCcw,
  Eye,
  Type,
  Contrast,
  HelpCircle,
  Clock,
  Shapes,
  Brain
} from 'lucide-react'
import { TextToSpeech } from './text-to-speech'
import { VoiceInput } from './voice-input'
import { useLocale } from '@/hooks/useLocale'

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
  isPractice: boolean
}

interface MoCATestProps {
  onComplete: (result: MoCAResult) => void
  isPractice?: boolean
}

interface AccessibilitySettings {
  textToSpeech: boolean
  voiceInput: boolean
  slowReading: boolean
  highContrast: boolean
  largeFonts: boolean
  showInstructions: boolean
}

export function EnhancedMoCATest({ onComplete, isPractice = false }: MoCATestProps) {
  const t = useTranslations('assessments.moca')
  const { locale, speechLanguage } = useLocale()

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
  const [registeredWords] = useState(
    locale.startsWith('pt')
      ? ['ROSTO', 'VELUDO', 'IGREJA', 'MARGARIDA', 'VERMELHO']
      : ['FACE', 'VELVET', 'CHURCH', 'DAISY', 'RED']
  )

  // Accessibility state
  const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>({
    textToSpeech: false,
    voiceInput: false,
    slowReading: false,
    highContrast: false,
    largeFonts: false,
    showInstructions: true
  })

  const [showAccessibilityPanel, setShowAccessibilityPanel] = useState(false)

  const sections = [
    { id: 'visuospatial', name: t('sections.visuospatial'), maxScore: 5 },
    { id: 'naming', name: t('sections.naming'), maxScore: 3 },
    { id: 'memory', name: t('sections.memory'), maxScore: 0 },
    { id: 'attention', name: t('sections.attention'), maxScore: 6 },
    { id: 'language', name: t('sections.language'), maxScore: 3 },
    { id: 'abstraction', name: t('sections.abstraction'), maxScore: 2 },
    { id: 'delayedRecall', name: t('sections.delayedRecall'), maxScore: 5 },
    { id: 'orientation', name: t('sections.orientation'), maxScore: 6 }
  ]

  const handleSectionComplete = (sectionId: string, score: number) => {
    setScores(prev => ({ ...prev, [sectionId]: score }))

    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1)
    } else {
      // Calculate final results
      const finalScores = { ...scores, [sectionId]: score }
      const totalScore = Object.values(finalScores).reduce((sum, s) => sum + s, 0)

      let interpretation = ''
      if (totalScore >= 26) {
        interpretation = t('results.normal')
      } else if (totalScore >= 18) {
        interpretation = t('results.mildImpairment')
      } else {
        interpretation = t('results.significantImpairment')
      }

      const result: MoCAResult = {
        sections: finalScores,
        totalScore,
        interpretation,
        isPractice
      }

      onComplete(result)
    }
  }

  const toggleAccessibilitySetting = (setting: keyof AccessibilitySettings) => {
    setAccessibilitySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  const currentSectionData = sections[currentSection]
  const progressPercentage = ((currentSection + 1) / sections.length) * 100

  return (
    <div className={`max-w-5xl mx-auto space-y-6 ${accessibilitySettings.highContrast ? 'bg-black text-white' : ''} ${accessibilitySettings.largeFonts ? 'text-lg' : ''}`}>
      {/* Practice Mode Banner */}
      {isPractice && (
        <Alert className="border-yellow-400 bg-yellow-50">
          <HelpCircle className="h-4 w-4" />
          <AlertDescription className="font-medium">
            {t('practice.title')} - {t('practice.description')}
          </AlertDescription>
        </Alert>
      )}

      {/* Accessibility Controls */}
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{t('accessibility.instructions')}</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAccessibilityPanel(!showAccessibilityPanel)}
            >
              <Settings className="h-4 w-4 mr-2" />
              {showAccessibilityPanel ? 'Ocultar' : 'Mostrar'} Controles
            </Button>
          </div>
        </CardHeader>
        {showAccessibilityPanel && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="tts"
                  checked={accessibilitySettings.textToSpeech}
                  onCheckedChange={() => toggleAccessibilitySetting('textToSpeech')}
                />
                <Label htmlFor="tts" className="flex items-center">
                  <Volume2 className="h-4 w-4 mr-1" />
                  {t('accessibility.textToSpeech')}
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="voice"
                  checked={accessibilitySettings.voiceInput}
                  onCheckedChange={() => toggleAccessibilitySetting('voiceInput')}
                />
                <Label htmlFor="voice" className="flex items-center">
                  <Mic className="h-4 w-4 mr-1" />
                  {t('accessibility.voiceInput')}
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="slow"
                  checked={accessibilitySettings.slowReading}
                  onCheckedChange={() => toggleAccessibilitySetting('slowReading')}
                />
                <Label htmlFor="slow" className="flex items-center">
                  <Play className="h-4 w-4 mr-1" />
                  {t('accessibility.slowReading')}
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="contrast"
                  checked={accessibilitySettings.highContrast}
                  onCheckedChange={() => toggleAccessibilitySetting('highContrast')}
                />
                <Label htmlFor="contrast" className="flex items-center">
                  <Contrast className="h-4 w-4 mr-1" />
                  {t('accessibility.highContrast')}
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="fonts"
                  checked={accessibilitySettings.largeFonts}
                  onCheckedChange={() => toggleAccessibilitySetting('largeFonts')}
                />
                <Label htmlFor="fonts" className="flex items-center">
                  <Type className="h-4 w-4 mr-1" />
                  {t('accessibility.increaseFontSize')}
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="instructions"
                  checked={accessibilitySettings.showInstructions}
                  onCheckedChange={() => toggleAccessibilitySetting('showInstructions')}
                />
                <Label htmlFor="instructions" className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  Mostrar Instruções
                </Label>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Progress indicator */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">{t('progress.title')}</span>
            <span className="text-sm text-gray-600">
              {currentSection + 1} {t('progress.section')} {sections.length}
            </span>
          </div>
          <Progress value={progressPercentage} className="w-full mb-2" />
          <div className="flex justify-between mt-2 text-xs text-gray-600">
            {sections.map((section, index) => (
              <span
                key={section.id}
                className={index <= currentSection ? 'text-green-600 font-medium' : ''}
              >
                {section.name.split(' ')[0]}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current section with Text-to-Speech */}
      <div className="space-y-4">
        {accessibilitySettings.textToSpeech && (
          <TextToSpeech
            language={speechLanguage}
            enableSlowReading={accessibilitySettings.slowReading}
            autoDetectLanguage={true}
          />
        )}

        {currentSectionData.id === 'visuospatial' && (
          <VisuospatialSection
            onComplete={(score) => handleSectionComplete('visuospatial', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'naming' && (
          <NamingSection
            onComplete={(score) => handleSectionComplete('naming', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'memory' && (
          <MemoryRegistrationSection
            words={registeredWords}
            onComplete={(score) => handleSectionComplete('memory', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'attention' && (
          <AttentionSection
            onComplete={(score) => handleSectionComplete('attention', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'language' && (
          <LanguageSection
            onComplete={(score) => handleSectionComplete('language', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'abstraction' && (
          <AbstractionSection
            onComplete={(score) => handleSectionComplete('abstraction', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'delayedRecall' && (
          <DelayedRecallSection
            words={registeredWords}
            onComplete={(score) => handleSectionComplete('delayedRecall', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}

        {currentSectionData.id === 'orientation' && (
          <OrientationSection
            onComplete={(score) => handleSectionComplete('orientation', score)}
            accessibilitySettings={accessibilitySettings}
            speechLanguage={speechLanguage}
          />
        )}
      </div>
    </div>
  )
}

// Enhanced Section Components
function VisuospatialSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.visuospatial')
  const [trailScore, setTrailScore] = useState<number | null>(null)
  const [cubeScore, setCubeScore] = useState<number | null>(null)
  const [clockScore, setClockScore] = useState<number | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleSubmit = () => {
    const totalScore = (trailScore || 0) + (cubeScore || 0) + (clockScore || 0)
    onComplete(totalScore)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shapes className="h-5 w-5 mr-2" />
          {t('title')}
        </CardTitle>
        {accessibilitySettings.showInstructions && accessibilitySettings.textToSpeech && (
          <TextToSpeech
            text={t('instruction')}
            language={speechLanguage}
            enableSlowReading={accessibilitySettings.slowReading}
          />
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Trail Making */}
        <div className="space-y-3">
          <h3 className="font-semibold flex items-center">
            <ArrowRight className="h-4 w-4 mr-1" />
            {t('trailMaking.title')}
          </h3>
          {accessibilitySettings.showInstructions && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{t('trailMaking.instruction')}</AlertDescription>
            </Alert>
          )}
          <div className="flex gap-2">
            <Button
              variant={trailScore === 1 ? "default" : "outline"}
              onClick={() => setTrailScore(1)}
            >
              {t('scoring.correct')} (1 pt)
            </Button>
            <Button
              variant={trailScore === 0 ? "default" : "outline"}
              onClick={() => setTrailScore(0)}
            >
              {t('scoring.incorrect')} (0 pt)
            </Button>
          </div>
        </div>

        {/* Cube Copy */}
        <div className="space-y-3">
          <h3 className="font-semibold">{t('cubeCopy.title')}</h3>
          {accessibilitySettings.showInstructions && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{t('cubeCopy.instruction')}</AlertDescription>
            </Alert>
          )}
          <div className="text-center space-y-4">
            <canvas
              ref={canvasRef}
              width={300}
              height={200}
              className="border-2 border-gray-300 rounded-lg cursor-crosshair mx-auto"
            />
            <div className="flex justify-center gap-2">
              <Button onClick={clearCanvas} variant="outline" size="sm">
                <RotateCcw className="h-4 w-4 mr-1" />
                Limpar
              </Button>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant={cubeScore === 1 ? "default" : "outline"}
              onClick={() => setCubeScore(1)}
            >
              {t('scoring.correct')} (1 pt)
            </Button>
            <Button
              variant={cubeScore === 0 ? "default" : "outline"}
              onClick={() => setCubeScore(0)}
            >
              {t('scoring.incorrect')} (0 pt)
            </Button>
          </div>
        </div>

        {/* Clock Drawing */}
        <div className="space-y-3">
          <h3 className="font-semibold flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {t('clockDrawing.title')}
          </h3>
          {accessibilitySettings.showInstructions && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{t('clockDrawing.instruction')}</AlertDescription>
            </Alert>
          )}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={clockScore === 3 ? "default" : "outline"}
              onClick={() => setClockScore(3)}
            >
              {t('scoring.perfect')}
            </Button>
            <Button
              variant={clockScore === 2 ? "default" : "outline"}
              onClick={() => setClockScore(2)}
            >
              {t('scoring.good')}
            </Button>
            <Button
              variant={clockScore === 1 ? "default" : "outline"}
              onClick={() => setClockScore(1)}
            >
              {t('scoring.fair')}
            </Button>
            <Button
              variant={clockScore === 0 ? "default" : "outline"}
              onClick={() => setClockScore(0)}
            >
              {t('scoring.poor')}
            </Button>
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={trailScore === null || cubeScore === null || clockScore === null}
          className="w-full"
        >
          {t('buttons.continueToNaming')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function NamingSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.naming')
  const [responses, setResponses] = useState({
    animal1: '',
    animal2: '',
    animal3: ''
  })

  const handleVoiceInput = (field: string, transcript: string) => {
    setResponses(prev => ({ ...prev, [field]: transcript }))
  }

  const handleSubmit = () => {
    let score = 0
    const animalAnswers = [
      { field: 'animal1', answers: ['leão', 'lion'] },
      { field: 'animal2', answers: ['rinoceronte', 'rhino', 'rhinoceros'] },
      { field: 'animal3', answers: ['camelo', 'camel'] }
    ]

    animalAnswers.forEach(({ field, answers }) => {
      const response = responses[field as keyof typeof responses].toLowerCase()
      if (answers.some(answer => response.includes(answer))) {
        score++
      }
    })

    onComplete(score)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
        {accessibilitySettings.showInstructions && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{t('instruction')}</AlertDescription>
          </Alert>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          {Object.entries(t.raw('prompts')).filter(([key]) => key.startsWith('animal')).map(([key, prompt]) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{prompt}</Label>
              <div className="flex gap-2">
                <Input
                  id={key}
                  value={responses[key as keyof typeof responses]}
                  onChange={(e) => setResponses(prev => ({ ...prev, [key]: e.target.value }))}
                  placeholder={t('prompts.placeholder')}
                  className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
                />
                {accessibilitySettings.voiceInput && (
                  <VoiceInput
                    onResult={(transcript) => handleVoiceInput(key, transcript)}
                    language={speechLanguage}
                    placeholder=""
                    showTranscript={false}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.continueToMemory')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function MemoryRegistrationSection({
  words,
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  words: string[]
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.memory')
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
        <CardTitle className="flex items-center">
          <Brain className="h-5 w-5 mr-2" />
          {t('title')}
        </CardTitle>
        {accessibilitySettings.showInstructions && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{t('instruction')}</AlertDescription>
          </Alert>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center space-y-4">
          <div className="text-xl font-bold space-x-4">
            {words.map((word, index) => (
              <span key={index} className="inline-block p-3 bg-green-100 rounded-lg">
                {word}
              </span>
            ))}
          </div>

          {accessibilitySettings.textToSpeech && (
            <div className="flex justify-center">
              <TextToSpeech
                text={words.join(', ')}
                language={speechLanguage}
                enableSlowReading={accessibilitySettings.slowReading}
              />
            </div>
          )}

          <p className="text-lg">{t('prompt')}</p>
          <p className="text-sm text-gray-600">
            {t('trials').replace('{current}', (attempts + 1).toString())}
          </p>
        </div>

        <Button onClick={handleContinue} className="w-full">
          {attempts === 0 ? t('buttons.tryAgain') : t('buttons.continueToAttention')}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function AttentionSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.attention')
  const [digitForward, setDigitForward] = useState('')
  const [digitBackward, setDigitBackward] = useState('')
  const [vigilanceScore, setVigilanceScore] = useState<number | null>(null)
  const [serial7Score, setSerial7Score] = useState<number | null>(null)

  const handleVoiceInput = (field: string, transcript: string) => {
    if (field === 'forward') setDigitForward(transcript)
    if (field === 'backward') setDigitBackward(transcript)
  }

  const handleSubmit = () => {
    let score = 0

    // Digit span forward (1 point)
    if (digitForward.includes('21854') || digitForward.includes('2 1 8 5 4')) score++

    // Digit span backward (1 point)
    if (digitBackward.includes('247') || digitBackward.includes('2 4 7')) score++

    // Vigilance (1 point)
    score += vigilanceScore || 0

    // Serial 7s (3 points)
    score += serial7Score || 0

    onComplete(score)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="forward">{t('digitSpanForward.instruction')}</Label>
          <div className="flex gap-2">
            <Input
              id="forward"
              value={digitForward}
              onChange={(e) => setDigitForward(e.target.value)}
              placeholder={t('digitSpanForward.placeholder')}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('forward', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="backward">{t('digitSpanBackward.instruction')}</Label>
          <div className="flex gap-2">
            <Input
              id="backward"
              value={digitBackward}
              onChange={(e) => setDigitBackward(e.target.value)}
              placeholder={t('digitSpanBackward.placeholder')}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('backward', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">{t('vigilance.title')}</h3>
          <p className="text-sm text-gray-600 mb-2">{t('vigilance.instruction')}</p>
          <div className="flex gap-2">
            <Button
              variant={vigilanceScore === 1 ? "default" : "outline"}
              onClick={() => setVigilanceScore(1)}
            >
              {t('vigilance.scoring.good')}
            </Button>
            <Button
              variant={vigilanceScore === 0 ? "default" : "outline"}
              onClick={() => setVigilanceScore(0)}
            >
              {t('vigilance.scoring.poor')}
            </Button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">{t('serial7s.title')}</h3>
          <p className="text-sm text-gray-600 mb-2">{t('serial7s.instruction')}</p>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={serial7Score === 3 ? "default" : "outline"}
              onClick={() => setSerial7Score(3)}
            >
              {t('serial7s.scoring.excellent')}
            </Button>
            <Button
              variant={serial7Score === 2 ? "default" : "outline"}
              onClick={() => setSerial7Score(2)}
            >
              {t('serial7s.scoring.good')}
            </Button>
            <Button
              variant={serial7Score === 1 ? "default" : "outline"}
              onClick={() => setSerial7Score(1)}
            >
              {t('serial7s.scoring.fair')}
            </Button>
            <Button
              variant={serial7Score === 0 ? "default" : "outline"}
              onClick={() => setSerial7Score(0)}
            >
              {t('serial7s.scoring.poor')}
            </Button>
          </div>
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.continueToLanguage')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function LanguageSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.language')
  const [sentence1, setSentence1] = useState('')
  const [sentence2, setSentence2] = useState('')
  const [fluencyCount, setFluencyCount] = useState<number | null>(null)

  const handleVoiceInput = (field: string, transcript: string) => {
    if (field === 'sentence1') setSentence1(transcript)
    if (field === 'sentence2') setSentence2(transcript)
  }

  const handleSubmit = () => {
    let score = 0

    // Sentence repetition 1 - check for key words
    const s1Words = ['joão', 'john', 'ajudar', 'help', 'hoje', 'today']
    if (s1Words.some(word => sentence1.toLowerCase().includes(word))) score++

    // Sentence repetition 2 - check for key words
    const s2Words = ['gato', 'cat', 'sofá', 'couch', 'cães', 'dogs']
    if (s2Words.some(word => sentence2.toLowerCase().includes(word))) score++

    // Fluency
    if (fluencyCount && fluencyCount >= 11) score++

    onComplete(score)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="sentence1">{t('repetition.sentence1')}</Label>
          <div className="flex gap-2">
            <Input
              id="sentence1"
              value={sentence1}
              onChange={(e) => setSentence1(e.target.value)}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('sentence1', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sentence2">{t('repetition.sentence2')}</Label>
          <div className="flex gap-2">
            <Textarea
              id="sentence2"
              value={sentence2}
              onChange={(e) => setSentence2(e.target.value)}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('sentence2', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <div>
          <h3 className="font-semibold">{t('fluency.title')}</h3>
          <p className="text-sm text-gray-600 mb-2">{t('fluency.instruction')}</p>
          <div className="flex gap-2">
            <Button
              variant={fluencyCount !== null && fluencyCount >= 11 ? "default" : "outline"}
              onClick={() => setFluencyCount(15)}
            >
              {t('fluency.scoring.good')}
            </Button>
            <Button
              variant={fluencyCount !== null && fluencyCount < 11 ? "default" : "outline"}
              onClick={() => setFluencyCount(8)}
            >
              {t('fluency.scoring.poor')}
            </Button>
          </div>
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.continueToAbstraction')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function AbstractionSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.abstraction')
  const [similarity1, setSimilarity1] = useState('')
  const [similarity2, setSimilarity2] = useState('')

  const handleVoiceInput = (field: string, transcript: string) => {
    if (field === 'similarity1') setSimilarity1(transcript)
    if (field === 'similarity2') setSimilarity2(transcript)
  }

  const handleSubmit = () => {
    let score = 0

    // Banana and orange - check for fruit/food concepts
    const fruitWords = ['fruta', 'fruit', 'comida', 'food', 'alimento']
    if (fruitWords.some(word => similarity1.toLowerCase().includes(word))) score++

    // Train and bicycle - check for transport/vehicle concepts
    const transportWords = ['transporte', 'transport', 'veículo', 'vehicle', 'viagem', 'travel', 'locomoção']
    if (transportWords.some(word => similarity2.toLowerCase().includes(word))) score++

    onComplete(score)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="similarity1">{t('similarities.instruction1')}</Label>
          <div className="flex gap-2">
            <Input
              id="similarity1"
              value={similarity1}
              onChange={(e) => setSimilarity1(e.target.value)}
              placeholder={t('similarities.placeholder')}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('similarity1', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="similarity2">{t('similarities.instruction2')}</Label>
          <div className="flex gap-2">
            <Input
              id="similarity2"
              value={similarity2}
              onChange={(e) => setSimilarity2(e.target.value)}
              placeholder={t('similarities.placeholder')}
              className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
            />
            {accessibilitySettings.voiceInput && (
              <VoiceInput
                onResult={(transcript) => handleVoiceInput('similarity2', transcript)}
                language={speechLanguage}
                placeholder=""
                showTranscript={false}
              />
            )}
          </div>
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.continueToDelayedRecall')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function DelayedRecallSection({
  words,
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  words: string[]
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.delayedRecall')
  const [recalled, setRecalled] = useState(Array(5).fill(''))

  const handleVoiceInput = (index: number, transcript: string) => {
    const newRecalled = [...recalled]
    newRecalled[index] = transcript
    setRecalled(newRecalled)
  }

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
        <CardTitle>{t('title')}</CardTitle>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{t('instruction')}</AlertDescription>
        </Alert>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3">
          {words.map((_, index) => (
            <div key={index} className="space-y-2">
              <Label htmlFor={`recall-${index}`}>
                {t('wordPrompt')} {index + 1}
              </Label>
              <div className="flex gap-2">
                <Input
                  id={`recall-${index}`}
                  value={recalled[index]}
                  onChange={(e) => {
                    const newRecalled = [...recalled]
                    newRecalled[index] = e.target.value
                    setRecalled(newRecalled)
                  }}
                  placeholder={t('placeholder').replace('{number}', (index + 1).toString())}
                  className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
                />
                {accessibilitySettings.voiceInput && (
                  <VoiceInput
                    onResult={(transcript) => handleVoiceInput(index, transcript)}
                    language={speechLanguage}
                    placeholder=""
                    showTranscript={false}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.continueToOrientation')} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

function OrientationSection({
  onComplete,
  accessibilitySettings,
  speechLanguage
}: {
  onComplete: (score: number) => void
  accessibilitySettings: AccessibilitySettings
  speechLanguage: string
}) {
  const t = useTranslations('assessments.moca.orientation')
  const [responses, setResponses] = useState({
    date: '',
    month: '',
    year: '',
    day: '',
    place: '',
    city: ''
  })

  const handleVoiceInput = (field: string, transcript: string) => {
    setResponses(prev => ({ ...prev, [field]: transcript }))
  }

  const handleSubmit = () => {
    const currentDate = new Date()
    let score = 0

    if (responses.date === currentDate.getDate().toString()) score++
    if (responses.month === (currentDate.getMonth() + 1).toString()) score++
    if (responses.year === currentDate.getFullYear().toString()) score++
    if (responses.day.toLowerCase() === currentDate.toLocaleString('default', { weekday: 'long' }).toLowerCase()) score++

    // Place and city - award points for reasonable answers
    if (responses.place.length > 2) score++
    if (responses.city.length > 2) score++

    onComplete(score)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(t.raw('questions')).map(([key, question]) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={key}>{question}</Label>
              <div className="flex gap-2">
                <Input
                  id={key}
                  value={responses[key as keyof typeof responses]}
                  onChange={(e) => setResponses(prev => ({ ...prev, [key]: e.target.value }))}
                  className={accessibilitySettings.largeFonts ? 'text-lg' : ''}
                />
                {accessibilitySettings.voiceInput && (
                  <VoiceInput
                    onResult={(transcript) => handleVoiceInput(key, transcript)}
                    language={speechLanguage}
                    placeholder=""
                    showTranscript={false}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleSubmit} className="w-full">
          {t('buttons.completeAssessment')} <CheckCircle className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
