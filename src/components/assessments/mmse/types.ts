export interface MMSEResult {
  sections: {
    orientation: number
    registration: number
    attention: number
    recall: number
    language: number
    visuospatial: number
  }
  totalScore: number
  maxScore: number
  percentage: number
  interpretation: string
  recommendations: string[]
}

export interface MMSEProps {
  onComplete: (result: MMSEResult) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string
}

export interface SectionProps {
  onComplete: (score: number) => void
  onBack?: () => void
  onSkip?: () => void
  onSectionJump?: (sectionId: string) => void
  fontSize?: number
  speakText?: (text: string) => void
  isPracticeMode?: boolean
  ProgressIndicator?: React.ComponentType
  AccessibilityControls?: React.ComponentType<{ instructions: string }>
  registeredWords?: string[]
  sections: SectionInfo[]
}

export interface SectionInfo {
  id: string
  name: string
  description: string
  maxScore: number
}
