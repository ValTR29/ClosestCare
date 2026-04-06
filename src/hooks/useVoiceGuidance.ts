import { useState, useEffect, useCallback, useRef } from 'react'

export interface VoiceGuidanceConfig {
  enabled: boolean
  volume: number // 0-1
  rate: number // 0.1-10, default 1
  pitch: number // 0-2, default 1
  voice?: SpeechSynthesisVoice
}

export interface VoiceGuidanceReturn {
  isEnabled: boolean
  isSpeaking: boolean
  volume: number
  availableVoices: SpeechSynthesisVoice[]
  selectedVoice: SpeechSynthesisVoice | undefined
  speak: (text: string, priority?: 'high' | 'normal' | 'low') => void
  stopSpeaking: () => void
  toggleEnabled: () => void
  setVolume: (volume: number) => void
  setVoice: (voice: SpeechSynthesisVoice) => void
  announceRep: (repCount: number) => void
  announceFormCorrection: (message: string) => void
  announceEncouragement: () => void
}

const encouragementMessages = [
  "Great form!",
  "Keep it up!",
  "You're doing great!",
  "Excellent work!",
  "Perfect form!",
  "Outstanding!",
  "Well done!",
  "Keep going!",
  "You've got this!",
  "Amazing effort!"
]

export function useVoiceGuidance(config?: Partial<VoiceGuidanceConfig>): VoiceGuidanceReturn {
  const [isEnabled, setIsEnabled] = useState(config?.enabled ?? true)
  const [volume, setVolumeState] = useState(config?.volume ?? 0.8)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | undefined>(config?.voice)

  const speechQueue = useRef<Array<{ text: string; priority: 'high' | 'normal' | 'low' }>>([])
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null)
  const lastRepAnnouncement = useRef<number>(0)
  const lastEncouragementTime = useRef<number>(0)

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      setAvailableVoices(voices)

      // Try to select a good default voice (prefer English voices)
      if (!selectedVoice && voices.length > 0) {
        const englishVoice = voices.find(v => v.lang.startsWith('en')) || voices[0]
        setSelectedVoice(englishVoice)
      }
    }

    loadVoices()

    // Chrome loads voices asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices
    }

    return () => {
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null
      }
    }
  }, [selectedVoice])

  // Process speech queue
  const processQueue = useCallback(() => {
    if (!isEnabled || speechQueue.current.length === 0 || isSpeaking) {
      return
    }

    // Sort by priority
    speechQueue.current.sort((a, b) => {
      const priorityOrder = { high: 0, normal: 1, low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })

    const nextItem = speechQueue.current.shift()
    if (!nextItem) return

    const utterance = new SpeechSynthesisUtterance(nextItem.text)
    utterance.volume = volume
    utterance.rate = config?.rate ?? 1
    utterance.pitch = config?.pitch ?? 1

    if (selectedVoice) {
      utterance.voice = selectedVoice
    }

    utterance.onstart = () => {
      setIsSpeaking(true)
      currentUtterance.current = utterance
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      currentUtterance.current = null
      // Process next item in queue
      setTimeout(processQueue, 100)
    }

    utterance.onerror = (event) => {
      // Only log non-interrupted errors (interrupted is normal during hot reload)
      if (event.error !== 'interrupted') {
        console.error('Speech synthesis error:', event)
      }
      setIsSpeaking(false)
      currentUtterance.current = null
      // Process next item in queue
      setTimeout(processQueue, 100)
    }

    window.speechSynthesis.speak(utterance)
  }, [isEnabled, isSpeaking, volume, config?.rate, config?.pitch, selectedVoice])

  useEffect(() => {
    processQueue()
  }, [processQueue])

  const speak = useCallback((text: string, priority: 'high' | 'normal' | 'low' = 'normal') => {
    if (!isEnabled) return

    speechQueue.current.push({ text, priority })
    processQueue()
  }, [isEnabled, processQueue])

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel()
    speechQueue.current = []
    setIsSpeaking(false)
    currentUtterance.current = null
  }, [])

  const toggleEnabled = useCallback(() => {
    setIsEnabled(prev => {
      if (prev) {
        // If disabling, stop current speech
        stopSpeaking()
      }
      return !prev
    })
  }, [stopSpeaking])

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(Math.max(0, Math.min(1, newVolume)))
  }, [])

  const setVoice = useCallback((voice: SpeechSynthesisVoice) => {
    setSelectedVoice(voice)
  }, [])

  const announceRep = useCallback((repCount: number) => {
    // Avoid announcing the same rep multiple times
    if (repCount === lastRepAnnouncement.current) return
    lastRepAnnouncement.current = repCount

    speak(`Rep ${repCount}`, 'high')

    // Add encouragement every 5 reps
    if (repCount % 5 === 0) {
      const encouragement = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)]
      setTimeout(() => speak(encouragement, 'normal'), 1000)
    }
  }, [speak])

  const announceFormCorrection = useCallback((message: string) => {
    speak(message, 'high')
  }, [speak])

  const announceEncouragement = useCallback(() => {
    const now = Date.now()
    // Don't announce encouragement more than once every 10 seconds
    if (now - lastEncouragementTime.current < 10000) return

    lastEncouragementTime.current = now
    const encouragement = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)]
    speak(encouragement, 'low')
  }, [speak])

  return {
    isEnabled,
    isSpeaking,
    volume,
    availableVoices,
    selectedVoice,
    speak,
    stopSpeaking,
    toggleEnabled,
    setVolume,
    setVoice,
    announceRep,
    announceFormCorrection,
    announceEncouragement,
  }
}
