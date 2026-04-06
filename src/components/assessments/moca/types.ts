export interface MoCAResult {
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
  maxScore: number
  interpretation: string
}

export interface MoCAProps {
  onComplete: (result: MoCAResult) => void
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
  isPracticeMode?: boolean
  fontSize?: number
  speakText?: (text: string) => void
  ProgressIndicator?: React.ComponentType
  AccessibilityControls?: React.ComponentType<{ instructions?: string }>
  registeredWords?: string[]
}

export interface SectionInfo {
  id: string
  name: string
  maxScore: number
}
