import { useCallback, useState } from 'react'

export interface BaseSectionInfo {
  id: string
  name: string
  description?: string
  maxScore: number
}

export interface UseAssessmentProps<T extends BaseSectionInfo> {
  sections: T[]
  onComplete: (result: any) => void
  skipIntro?: boolean
  initialPracticeMode?: boolean
  getInterpretation: (totalScore: number, scores: Record<string, number>) => string
  maxScore: number
  createResult: (scores: Record<string, number>, lastSectionId: string, lastScore: number, totalScore: number, interpretation: string, maxScore: number) => any
}

export function useAssessment<T extends BaseSectionInfo>({
  sections,
  onComplete,
  skipIntro = false,
  initialPracticeMode = false,
  getInterpretation,
  maxScore,
  createResult
}: UseAssessmentProps<T>) {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(skipIntro ? 0 : -1)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [isPracticeMode, setIsPracticeMode] = useState(initialPracticeMode)

  const handleSectionComplete = useCallback((sectionId: string, score: number) => {
    const newScores = { ...scores, [sectionId]: score }
    setScores(newScores)

    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // All sections complete - calculate final result
      const totalScore = Object.values(newScores).reduce((a, b) => a + b, 0)
      const interpretation = getInterpretation(totalScore, newScores)
      const result = createResult(newScores, sectionId, score, totalScore, interpretation, maxScore)
      onComplete(result)
    }
  }, [currentSectionIndex, scores, sections, onComplete, getInterpretation, maxScore, createResult])

  const handleBack = useCallback(() => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentSectionIndex])

  const handleSkip = useCallback(() => {
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // Last section — complete the assessment with score 0 for skipped section
      const sectionId = sections[currentSectionIndex]?.id || ''
      const newScores = { ...scores, [sectionId]: 0 }
      const totalScore = Object.values(newScores).reduce((a, b) => a + b, 0)
      const interpretation = getInterpretation(totalScore, newScores)
      const result = createResult(newScores, sectionId, 0, totalScore, interpretation, maxScore)
      onComplete(result)
    }
  }, [currentSectionIndex, sections, scores, onComplete, getInterpretation, maxScore, createResult])

  const handleSectionJump = useCallback((sectionId: string) => {
    if (!isPracticeMode) return
    const index = sections.findIndex(s => s.id === sectionId)
    if (index !== -1) {
      setCurrentSectionIndex(index)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [isPracticeMode, sections])

  const handleStartAssessment = useCallback(() => {
    setIsPracticeMode(false)
    setCurrentSectionIndex(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handlePracticeMode = useCallback(() => {
    setIsPracticeMode(true)
    setCurrentSectionIndex(0)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return {
    currentSectionIndex,
    setCurrentSectionIndex,
    currentSection: sections[currentSectionIndex] || null,
    scores,
    isPracticeMode,
    setIsPracticeMode,
    handleSectionComplete,
    handleBack,
    handleSkip,
    handleSectionJump,
    handleStartAssessment,
    handlePracticeMode
  }
}
