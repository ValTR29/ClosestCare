// @ts-nocheck
"use client"
// @ts-nocheck

import React, { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Settings,
  Languages
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface TextToSpeechProps {
  text: string
  autoPlay?: boolean
  showControls?: boolean
  language?: string
  rate?: number
  pitch?: number
  volume?: number
  onStart?: () => void
  onEnd?: () => void
  onError?: (error: string) => void
  className?: string
  enableSlowReading?: boolean
  autoDetectLanguage?: boolean
}

interface SpeechSettings {
  rate: number
  pitch: number
  volume: number
  voice: string | null
}

export function TextToSpeech({
  text,
  autoPlay = false,
  showControls = true,
  language = 'en-US',
  rate: initialRate = 1,
  pitch: initialPitch = 1,
  volume: initialVolume = 1,
  onStart,
  onEnd,
  onError,
  className = "",
  enableSlowReading = true,
  autoDetectLanguage = false
}: TextToSpeechProps) {
  const [isSupported, setIsSupported] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [settings, setSettings] = useState<SpeechSettings>({
    rate: initialRate,
    pitch: initialPitch,
    volume: initialVolume,
    voice: null
  })
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const [showSettings, setShowSettings] = useState(false)
  const [detectedLanguage, setDetectedLanguage] = useState<string>(language)
  const [isSlowReading, setIsSlowReading] = useState(false)

  // Language detection helper
  const detectLanguage = useCallback((text: string): string => {
    if (!autoDetectLanguage) return language

    // Simple language detection based on common patterns
    const portugueseWords = ['é', 'ão', 'ções', 'não', 'muito', 'que', 'com', 'para', 'uma', 'dos', 'das']
    const englishWords = ['the', 'and', 'or', 'but', 'with', 'for', 'you', 'this', 'that', 'are', 'have']

    const lowerText = text.toLowerCase()
    const portugueseMatches = portugueseWords.filter(word => lowerText.includes(word)).length
    const englishMatches = englishWords.filter(word => lowerText.includes(word)).length

    if (portugueseMatches > englishMatches) {
      return language.includes('pt') ? language : 'pt-BR'
    }
    return language.includes('en') ? language : 'en-US'
  }, [autoDetectLanguage, language])

  // Language mapping for better voice selection
  const getLanguageCode = (lang: string): string => {
    const langMap: Record<string, string[]> = {
      'en': ['en-US', 'en-GB', 'en-AU'],
      'pt': ['pt-BR', 'pt-PT'],
      'pt-BR': ['pt-BR', 'pt'],
      'pt-PT': ['pt-PT', 'pt']
    }

    return langMap[lang] || [lang]
  }

  // Check for speech synthesis support and detect language
  useEffect(() => {
    setIsSupported('speechSynthesis' in window)

    if (autoDetectLanguage && text) {
      const detected = detectLanguage(text)
      setDetectedLanguage(detected)
    } else {
      setDetectedLanguage(language)
    }

    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices()
        setAvailableVoices(voices)

        // Set default voice for detected/current language
        const currentLang = autoDetectLanguage ? detectedLanguage : language
        const langCodes = getLanguageCode(currentLang)

        const defaultVoice = voices.find(voice =>
          langCodes.some(code => voice.lang.startsWith(code)) ||
          langCodes.some(code => voice.lang.startsWith(code.split('-')[0]))
        )

        if (defaultVoice && !settings.voice) {
          setSettings(prev => ({ ...prev, voice: defaultVoice.name }))
        }
      }

      loadVoices()
      window.speechSynthesis.onvoiceschanged = loadVoices
    }
  }, [language, settings.voice, text, autoDetectLanguage, detectedLanguage, detectLanguage])

  const speak = useCallback((textToSpeak: string = text) => {
    if (!isSupported || !textToSpeak.trim()) return

    // Stop any ongoing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(textToSpeak)

    // Apply settings with slow reading option
    utterance.rate = isSlowReading ? Math.min(settings.rate * 0.7, 0.8) : settings.rate
    utterance.pitch = settings.pitch
    utterance.volume = settings.volume
    utterance.lang = detectedLanguage

    // Set voice if available
    if (settings.voice) {
      const voice = availableVoices.find(v => v.name === settings.voice)
      if (voice) utterance.voice = voice
    }

    // Event handlers
    utterance.onstart = () => {
      setIsPlaying(true)
      setIsPaused(false)
      onStart?.()
    }

    utterance.onend = () => {
      setIsPlaying(false)
      setIsPaused(false)
      onEnd?.()
    }

    utterance.onerror = (event) => {
      setIsPlaying(false)
      setIsPaused(false)
      onError?.(event.error)
    }

    utterance.onpause = () => {
      setIsPaused(true)
    }

    utterance.onresume = () => {
      setIsPaused(false)
    }

    window.speechSynthesis.speak(utterance)
  }, [isSupported, text, settings, detectedLanguage, availableVoices, onStart, onEnd, onError, isSlowReading])

  const pause = useCallback(() => {
    if (isSupported && isPlaying) {
      window.speechSynthesis.pause()
    }
  }, [isSupported, isPlaying])

  const resume = useCallback(() => {
    if (isSupported && isPaused) {
      window.speechSynthesis.resume()
    }
  }, [isSupported, isPaused])

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel()
      setIsPlaying(false)
      setIsPaused(false)
    }
  }, [isSupported])

  const replay = useCallback(() => {
    stop()
    setTimeout(() => speak(), 100)
  }, [stop, speak])

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && isSupported && text.trim()) {
      speak()
    }
  }, [autoPlay, isSupported, text, speak])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel()
      }
    }
  }, [isSupported])

  if (!isSupported) {
    return (
      <div className={`text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg ${className}`}>
        <VolumeX className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
        <p className="text-sm text-yellow-800">
          Text-to-speech is not supported in your browser.
        </p>
      </div>
    )
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Main Controls */}
      <div className="flex items-center gap-2">
        <Button
          onClick={() => {
            if (isPlaying) {
              if (isPaused) {
                resume()
              } else {
                pause()
              }
            } else {
              speak()
            }
          }}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          {isPlaying ? (
            isPaused ? (
              <Play className="h-4 w-4" />
            ) : (
              <Pause className="h-4 w-4" />
            )
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
          {isPlaying ? (isPaused ? 'Resume' : 'Pause') : 'Read Aloud'}
        </Button>

        {isPlaying && (
          <Button
            onClick={replay}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Replay
          </Button>
        )}

        {showControls && (
          <Button
            onClick={() => setShowSettings(!showSettings)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        )}

        {/* Speaking indicator */}
        <AnimatePresence>
          {isPlaying && !isPaused && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2 text-primary"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-2 h-2 bg-primary rounded-full"
              />
              <span className="text-sm font-medium">Speaking...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <Card>
              <CardContent className="pt-6 space-y-6">
                {/* Voice Selection */}
                {availableVoices.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Languages className="h-4 w-4" />
                      Voice
                    </label>
                    <select
                      value={settings.voice || ''}
                      onChange={(e) => setSettings(prev => ({ ...prev, voice: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="">Default Voice</option>
                      {availableVoices
                        .filter(voice => {
                          const langCodes = getLanguageCode(detectedLanguage)
                          return langCodes.some(code =>
                            voice.lang.startsWith(code) ||
                            voice.lang.startsWith(code.split('-')[0])
                          )
                        })
                        .map((voice) => (
                          <option key={voice.name} value={voice.name}>
                            {voice.name} ({voice.lang})
                          </option>
                        ))}
                    </select>
                  </div>
                )}

                {/* Language Detection Info */}
                {autoDetectLanguage && (
                  <div className="p-3 bg-secondary border border rounded-lg">
                    <p className="text-sm text-primary">
                      <strong>Detected Language:</strong> {detectedLanguage === 'pt-BR' ? 'Portuguese (Brazil)' : detectedLanguage === 'pt-PT' ? 'Portuguese (Portugal)' : detectedLanguage === 'en-US' ? 'English (US)' : detectedLanguage}
                    </p>
                  </div>
                )}

                {/* Slow Reading Toggle */}
                {enableSlowReading && (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <label className="text-sm font-medium text-green-800">
                      Slow Reading Mode
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsSlowReading(!isSlowReading)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        isSlowReading ? 'bg-green-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          isSlowReading ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                )}

                {/* Rate Control */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Speed: {(isSlowReading ? Math.min(settings.rate * 0.7, 0.8) : settings.rate).toFixed(1)}x
                    {isSlowReading && <span className="text-green-600 ml-2">(Slow Mode)</span>}
                  </label>
                  <Slider
                    value={[settings.rate]}
                    onValueChange={([value]) => setSettings(prev => ({ ...prev, rate: value }))}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Slow</span>
                    <span>Normal</span>
                    <span>Fast</span>
                  </div>
                </div>

                {/* Pitch Control */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Pitch: {settings.pitch.toFixed(1)}
                  </label>
                  <Slider
                    value={[settings.pitch]}
                    onValueChange={([value]) => setSettings(prev => ({ ...prev, pitch: value }))}
                    min={0}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Low</span>
                    <span>Normal</span>
                    <span>High</span>
                  </div>
                </div>

                {/* Volume Control */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Volume: {Math.round(settings.volume * 100)}%
                  </label>
                  <Slider
                    value={[settings.volume]}
                    onValueChange={([value]) => setSettings(prev => ({ ...prev, volume: value }))}
                    min={0}
                    max={1}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Quiet</span>
                    <span>Normal</span>
                    <span>Loud</span>
                  </div>
                </div>

                {/* Test Button */}
                <Button
                  onClick={() => {
                    const testText = detectedLanguage.startsWith('pt')
                      ? "Este é um teste das configurações de fala."
                      : "This is a test of the speech settings."
                    speak(testText)
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Test Speech
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
