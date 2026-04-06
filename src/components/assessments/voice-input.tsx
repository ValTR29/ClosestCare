// @ts-nocheck
"use client"
// @ts-nocheck

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Mic,
  MicOff,
  Square,
  RotateCcw,
  Settings,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface VoiceInputProps {
  onResult: (transcript: string, confidence: number) => void
  onError?: (error: string) => void
  onStart?: () => void
  onEnd?: () => void
  language?: string
  continuous?: boolean
  interimResults?: boolean
  maxAlternatives?: number
  placeholder?: string
  showTranscript?: boolean
  autoSubmit?: boolean
  submitOnPause?: boolean
  pauseTimeout?: number
  className?: string
}

export function VoiceInput({
  onResult,
  onError,
  onStart,
  onEnd,
  language = 'en-US',
  continuous = false,
  interimResults = true,
  maxAlternatives = 3,
  placeholder = "Click the microphone to start speaking...",
  showTranscript = true,
  autoSubmit = false,
  submitOnPause = false,
  pauseTimeout = 3000,
  className = ""
}: VoiceInputProps) {
  const [isSupported, setIsSupported] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [interimTranscript, setInterimTranscript] = useState("")
  const [confidence, setConfidence] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastSpeechTimeRef = useRef<number>(0)

  // Check for speech recognition support
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setIsSupported(!!SpeechRecognition)

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition()
      recognitionRef.current = recognition

      // Configure recognition
      recognition.continuous = continuous
      recognition.interimResults = interimResults
      recognition.lang = language
      recognition.maxAlternatives = maxAlternatives

      // Event handlers
      recognition.onstart = () => {
        setIsListening(true)
        setError(null)
        lastSpeechTimeRef.current = Date.now()
        onStart?.()
      }

      recognition.onend = () => {
        setIsListening(false)
        onEnd?.()

        // Clear pause timeout
        if (pauseTimeoutRef.current) {
          clearTimeout(pauseTimeoutRef.current)
          pauseTimeoutRef.current = null
        }
      }

      recognition.onerror = (event) => {
        setIsListening(false)
        const errorMessage = getErrorMessage(event.error)
        setError(errorMessage)
        onError?.(errorMessage)
      }

      recognition.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        let highestConfidence = 0

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          const transcript = result[0].transcript

          if (result.isFinal) {
            finalTranscript += transcript
            highestConfidence = Math.max(highestConfidence, result[0].confidence)
            lastSpeechTimeRef.current = Date.now()

            // Handle pause detection
            if (submitOnPause && pauseTimeout > 0) {
              if (pauseTimeoutRef.current) {
                clearTimeout(pauseTimeoutRef.current)
              }
              pauseTimeoutRef.current = setTimeout(() => {
                if (finalTranscript.trim()) {
                  handleSubmit(finalTranscript, highestConfidence)
                }
              }, pauseTimeout)
            }
          } else {
            interimTranscript += transcript
          }
        }

        if (finalTranscript) {
          setTranscript(prev => prev + finalTranscript)
          setConfidence(highestConfidence)

          if (autoSubmit) {
            handleSubmit(finalTranscript, highestConfidence)
          }
        }

        if (interimResults) {
          setInterimTranscript(interimTranscript)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current)
      }
    }
  }, [
    language,
    continuous,
    interimResults,
    maxAlternatives,
    autoSubmit,
    submitOnPause,
    pauseTimeout,
    onStart,
    onEnd,
    onError
  ])

  const getErrorMessage = (error: string): string => {
    switch (error) {
      case 'no-speech':
        return 'No speech detected. Please try again.'
      case 'audio-capture':
        return 'Microphone not accessible. Please check permissions.'
      case 'not-allowed':
        return 'Microphone permission denied. Please allow microphone access.'
      case 'network':
        return 'Network error. Please check your connection.'
      case 'aborted':
        return 'Speech recognition was aborted.'
      case 'bad-grammar':
        return 'Grammar error in speech recognition.'
      default:
        return `Speech recognition error: ${error}`
    }
  }

  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current) return

    try {
      setError(null)
      setTranscript("")
      setInterimTranscript("")
      setConfidence(0)
      recognitionRef.current.start()
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Failed to start speech recognition'
      setError(error)
      onError?.(error)
    }
  }, [isSupported, onError])

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }, [isListening])

  const clearTranscript = useCallback(() => {
    setTranscript("")
    setInterimTranscript("")
    setConfidence(0)
    setError(null)
  }, [])

  const handleSubmit = useCallback((text: string, conf: number) => {
    if (text.trim()) {
      onResult(text.trim(), conf)
    }
  }, [onResult])

  const submitCurrentTranscript = useCallback(() => {
    const fullTranscript = transcript + interimTranscript
    if (fullTranscript.trim()) {
      handleSubmit(fullTranscript, confidence)
      clearTranscript()
    }
  }, [transcript, interimTranscript, confidence, handleSubmit, clearTranscript])

  if (!isSupported) {
    return (
      <div className={`text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg ${className}`}>
        <MicOff className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
        <p className="text-sm text-yellow-800">
          Speech recognition is not supported in your browser.
        </p>
      </div>
    )
  }

  const displayTranscript = transcript + interimTranscript

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Main Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          onClick={isListening ? stopListening : startListening}
          variant={isListening ? "destructive" : "default"}
          size="sm"
          className="flex items-center gap-2"
        >
          {isListening ? (
            <>
              <Square className="h-4 w-4" />
              Stop Listening
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" />
              Start Listening
            </>
          )}
        </Button>

        {displayTranscript && (
          <>
            <Button
              onClick={submitCurrentTranscript}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <CheckCircle className="h-4 w-4" />
              Submit
            </Button>

            <Button
              onClick={clearTranscript}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Clear
            </Button>
          </>
        )}

        <Button
          onClick={() => setShowSettings(!showSettings)}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </div>

      {/* Status Indicators */}
      <div className="flex items-center gap-4 flex-wrap">
        <AnimatePresence>
          {isListening && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2"
            >
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  backgroundColor: ['#ef4444', '#dc2626', '#ef4444']
                }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-3 h-3 bg-red-500 rounded-full"
              />
              <span className="text-sm font-medium text-red-600">Listening...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {confidence > 0 && (
          <Badge
            variant="outline"
            className={`${
              confidence > 0.8
                ? 'text-green-600 border-green-300'
                : confidence > 0.6
                ? 'text-yellow-600 border-yellow-300'
                : 'text-red-600 border-red-300'
            }`}
          >
            Confidence: {Math.round(confidence * 100)}%
          </Badge>
        )}
      </div>

      {/* Transcript Display */}
      {showTranscript && (
        <Card>
          <CardContent className="pt-6">
            <div className="min-h-[100px] p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              {displayTranscript ? (
                <div className="space-y-2">
                  {transcript && (
                    <span className="text-gray-900 font-medium">{transcript}</span>
                  )}
                  {interimTranscript && (
                    <span className="text-gray-500 italic">{interimTranscript}</span>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-center">{placeholder}</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <span className="text-sm text-red-800">{error}</span>
            <Button
              onClick={() => setError(null)}
              variant="ghost"
              size="sm"
              className="ml-auto text-red-600 hover:text-red-800"
            >
              ×
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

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
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Language</label>
                    <select
                      value={language}
                      onChange={(e) => {
                        if (recognitionRef.current) {
                          recognitionRef.current.lang = e.target.value
                        }
                      }}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="en-US">English (US)</option>
                      <option value="en-GB">English (UK)</option>
                      <option value="es-ES">Spanish</option>
                      <option value="fr-FR">French</option>
                      <option value="de-DE">German</option>
                      <option value="pt-BR">Portuguese (Brazil)</option>
                      <option value="pt-PT">Portuguese (Portugal)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Max Alternatives</label>
                    <select
                      value={maxAlternatives}
                      onChange={(e) => {
                        if (recognitionRef.current) {
                          recognitionRef.current.maxAlternatives = parseInt(e.target.value)
                        }
                      }}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="1">1</option>
                      <option value="3">3</option>
                      <option value="5">5</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={continuous}
                      onChange={(e) => {
                        if (recognitionRef.current) {
                          recognitionRef.current.continuous = e.target.checked
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">Continuous listening</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={interimResults}
                      onChange={(e) => {
                        if (recognitionRef.current) {
                          recognitionRef.current.interimResults = e.target.checked
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">Show interim results</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={autoSubmit}
                      onChange={() => {
                        // This would need to be handled at parent level
                        // Auto-submit setting changed
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">Auto-submit results</span>
                  </label>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
