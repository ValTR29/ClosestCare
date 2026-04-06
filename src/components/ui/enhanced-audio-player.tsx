"use client"

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  RotateCcw,
  Settings,
  Headphones
} from 'lucide-react'

interface Voice {
  name: string
  lang: string
  gender: 'male' | 'female' | 'unknown'
  voiceURI: string
}

interface EnhancedAudioPlayerProps {
  text: string | string[]
  onPlaybackComplete?: () => void
  onWordChange?: (wordIndex: number) => void
  autoPlay?: boolean
  showVisualizer?: boolean
  allowVoiceSelection?: boolean
  allowSpeedControl?: boolean
  className?: string
}

export function EnhancedAudioPlayer({
  text,
  onPlaybackComplete,
  onWordChange,
  autoPlay = false,
  showVisualizer = false,
  allowVoiceSelection = true,
  allowSpeedControl = true,
  className = ''
}: EnhancedAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null)
  const [availableVoices, setAvailableVoices] = useState<Voice[]>([])
  const [showSettings, setShowSettings] = useState(false)
  const [audioVisualization, setAudioVisualization] = useState<number[]>([])

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const wordsArray = Array.isArray(text) ? text : text.split(' ')

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      const formattedVoices: Voice[] = voices.map(voice => ({
        name: voice.name,
        lang: voice.lang,
        gender: voice.name.toLowerCase().includes('female') || voice.name.toLowerCase().includes('woman') ? 'female' :
               voice.name.toLowerCase().includes('male') || voice.name.toLowerCase().includes('man') ? 'male' : 'unknown',
        voiceURI: voice.voiceURI
      }))

      setAvailableVoices(formattedVoices)

      // Set default voice (prefer English voices)
      const englishVoices = formattedVoices.filter(v => v.lang.startsWith('en'))
      if (englishVoices.length > 0 && !selectedVoice) {
        setSelectedVoice(englishVoices[0])
      } else if (formattedVoices.length > 0 && !selectedVoice) {
        setSelectedVoice(formattedVoices[0])
      }
    }

    // Load voices immediately
    loadVoices()

    // Also load when voices change
    window.speechSynthesis.onvoiceschanged = loadVoices

    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [selectedVoice])

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && selectedVoice) {
      startPlayback()
    }
  }, [autoPlay, selectedVoice])

  // Visualization effect (mock data for now)
  useEffect(() => {
    if (isPlaying && showVisualizer) {
      const interval = setInterval(() => {
        const newVisualization = Array.from({ length: 20 }, () => Math.random() * 100)
        setAudioVisualization(newVisualization)
      }, 100)

      return () => clearInterval(interval)
    } else {
      setAudioVisualization([])
    }
  }, [isPlaying, showVisualizer])

  const createUtterance = useCallback((textToSpeak: string, wordIndex: number = 0) => {
    const utterance = new SpeechSynthesisUtterance(textToSpeak)

    // Find and set the selected voice
    if (selectedVoice) {
      const voices = window.speechSynthesis.getVoices()
      const voice = voices.find(v => v.voiceURI === selectedVoice.voiceURI)
      if (voice) {
        utterance.voice = voice
      }
    }

    utterance.rate = playbackRate
    utterance.volume = isMuted ? 0 : volume
    utterance.pitch = 1

    utterance.onstart = () => {
      setIsPlaying(true)
      setIsPaused(false)
    }

    utterance.onend = () => {
      setIsPlaying(false)
      setIsPaused(false)
      if (wordIndex === wordsArray.length - 1) {
        onPlaybackComplete?.()
      }
    }

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event)
      setIsPlaying(false)
      setIsPaused(false)
    }

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const newIndex = Math.min(wordIndex + Math.floor(event.charIndex / 6), wordsArray.length - 1)
        setCurrentWordIndex(newIndex)
        onWordChange?.(newIndex)
      }
    }

    return utterance
  }, [selectedVoice, playbackRate, volume, isMuted, wordsArray.length, onPlaybackComplete, onWordChange])

  const startPlayback = useCallback(() => {
    if (!selectedVoice) return

    stopPlayback()

    if (Array.isArray(text)) {
      // Play word by word for arrays
      const textToSpeak = text.join(' ')
      utteranceRef.current = createUtterance(textToSpeak)
    } else {
      utteranceRef.current = createUtterance(text)
    }

    window.speechSynthesis.speak(utteranceRef.current)
  }, [text, selectedVoice, createUtterance])

  const pausePlayback = useCallback(() => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause()
      setIsPaused(true)
      setIsPlaying(false)
    }
  }, [])

  const resumePlayback = useCallback(() => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
      setIsPlaying(true)
    }
  }, [])

  const stopPlayback = useCallback(() => {
    if (window.speechSynthesis.speaking || window.speechSynthesis.paused) {
      window.speechSynthesis.cancel()
    }
    setIsPlaying(false)
    setIsPaused(false)
    setCurrentWordIndex(0)
  }, [])

  const skipToWord = useCallback((wordIndex: number) => {
    if (wordIndex < 0 || wordIndex >= wordsArray.length) return

    stopPlayback()
    setCurrentWordIndex(wordIndex)

    if (isPlaying || isPaused) {
      const remainingText = wordsArray.slice(wordIndex).join(' ')
      utteranceRef.current = createUtterance(remainingText, wordIndex)
      window.speechSynthesis.speak(utteranceRef.current)
    }
  }, [wordsArray, isPlaying, isPaused, createUtterance, stopPlayback])

  const skipBack = useCallback(() => {
    skipToWord(Math.max(0, currentWordIndex - 5))
  }, [currentWordIndex, skipToWord])

  const skipForward = useCallback(() => {
    skipToWord(Math.min(wordsArray.length - 1, currentWordIndex + 5))
  }, [currentWordIndex, wordsArray.length, skipToWord])

  const toggleMute = useCallback(() => {
    setIsMuted(!isMuted)
    if (utteranceRef.current) {
      utteranceRef.current.volume = isMuted ? volume : 0
    }
  }, [isMuted, volume])

  const handleVoiceChange = useCallback((voiceURI: string) => {
    const voice = availableVoices.find(v => v.voiceURI === voiceURI)
    if (voice) {
      setSelectedVoice(voice)
      if (isPlaying) {
        startPlayback() // Restart with new voice
      }
    }
  }, [availableVoices, isPlaying, startPlayback])

  const progress = wordsArray.length > 0 ? (currentWordIndex / wordsArray.length) * 100 : 0

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Headphones className="h-5 w-5" />
            Audio Player
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {currentWordIndex + 1} / {wordsArray.length}
            </Badge>
            {allowVoiceSelection && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
                className="h-8 w-8 p-0"
              >
                <Settings className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-secondary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Audio Visualizer */}
        {showVisualizer && audioVisualization.length > 0 && (
          <div className="flex items-end gap-1 h-16 justify-center">
            {audioVisualization.map((height, index) => (
              <div
                key={index}
                className="bg-secondary rounded-t transition-all duration-150"
                style={{
                  height: `${Math.max(4, height * 0.6)}px`,
                  width: '3px'
                }}
              />
            ))}
          </div>
        )}

        {/* Current Text Display */}
        <div className="bg-gray-50 p-4 rounded-lg min-h-20">
          <div className="text-sm text-gray-600 mb-2">Currently playing:</div>
          <div className="text-base leading-relaxed">
            {wordsArray.map((word, index) => (
              <span
                key={index}
                className={`mr-1 px-1 rounded transition-colors ${
                  index === currentWordIndex
                    ? 'bg-accent text-primary font-semibold'
                    : index < currentWordIndex
                    ? 'text-gray-500'
                    : 'text-gray-800'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={skipBack}
            disabled={currentWordIndex === 0}
          >
            <SkipBack className="h-4 w-4" />
          </Button>

          {!isPlaying && !isPaused ? (
            <Button onClick={startPlayback} disabled={!selectedVoice}>
              <Play className="h-4 w-4 mr-1" />
              Play
            </Button>
          ) : isPaused ? (
            <Button onClick={resumePlayback}>
              <Play className="h-4 w-4 mr-1" />
              Resume
            </Button>
          ) : (
            <Button onClick={pausePlayback}>
              <Pause className="h-4 w-4 mr-1" />
              Pause
            </Button>
          )}

          <Button variant="outline" size="sm" onClick={stopPlayback}>
            <Square className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={skipForward}
            disabled={currentWordIndex >= wordsArray.length - 1}
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMute}
            className="h-8 w-8 p-0"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume * 100]}
            onValueChange={(value) => setVolume(value[0] / 100)}
            max={100}
            step={1}
            className="flex-1"
          />
          <span className="text-sm text-gray-500 min-w-10">
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </span>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            {/* Voice Selection */}
            {allowVoiceSelection && availableVoices.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Voice:</label>
                <Select value={selectedVoice?.voiceURI || ''} onValueChange={handleVoiceChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a voice" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableVoices.map((voice) => (
                      <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                        <div className="flex items-center gap-2">
                          <span>{voice.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {voice.lang}
                          </Badge>
                          {voice.gender !== 'unknown' && (
                            <Badge variant="secondary" className="text-xs">
                              {voice.gender}
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Speed Control */}
            {allowSpeedControl && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Speed:</label>
                  <span className="text-sm text-gray-500">{playbackRate}x</span>
                </div>
                <Slider
                  value={[playbackRate]}
                  onValueChange={(value) => setPlaybackRate(value[0])}
                  min={0.5}
                  max={2}
                  step={0.1}
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>0.5x</span>
                  <span>1x</span>
                  <span>2x</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Reset Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              stopPlayback()
              setCurrentWordIndex(0)
            }}
            className="flex items-center gap-1"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}