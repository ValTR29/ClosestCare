import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseAccessibilityOptions {
  defaultFontSize?: number
  minFontSize?: number
  maxFontSize?: number
  defaultRate?: number
  defaultVolume?: number
}

export function useAccessibility(options: UseAccessibilityOptions = {}) {
  const {
    defaultFontSize = 18,
    minFontSize = 14,
    maxFontSize = 26,
    defaultRate = 0.9,
    defaultVolume = 1.0
  } = options

  const [fontSize, setFontSize] = useState(defaultFontSize)
  const [speechEnabled] = useState(typeof window !== 'undefined' && 'speechSynthesis' in window)
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (speechSynthRef.current && typeof window !== 'undefined') {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const speakText = useCallback((text: string, lang: string = 'en-US') => {
    if (!speechEnabled || typeof window === 'undefined') return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = defaultRate
    utterance.volume = defaultVolume
    speechSynthRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }, [speechEnabled, defaultRate, defaultVolume])

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.speechSynthesis.cancel()
    }
  }, [])

  const increaseFontSize = useCallback(() => {
    setFontSize(prev => Math.min(prev + 2, maxFontSize))
  }, [maxFontSize])

  const decreaseFontSize = useCallback(() => {
    setFontSize(prev => Math.max(prev - 2, minFontSize))
  }, [minFontSize])

  const resetFontSize = useCallback(() => {
    setFontSize(defaultFontSize)
  }, [defaultFontSize])

  return {
    fontSize,
    setFontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    minFontSize,
    maxFontSize,
    speakText,
    stopSpeaking,
    speechEnabled
  }
}
