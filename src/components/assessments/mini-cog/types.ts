export interface MiniCogResult {
  sections: {
    registration: number
    clockDrawing: number
    recall: number
  }
  totalScore: number
  maxScore: number
  interpretation: string
}

export interface MiniCogProps {
  onComplete: (result: MiniCogResult) => void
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
