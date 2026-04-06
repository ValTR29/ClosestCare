/**
 * Shared types for all cognitive assessments
 */

// ============================================
// Base Section Types
// ============================================

export interface BaseSectionInfo {
  id: string
  name: string
  description?: string
  maxScore: number
}

export interface BaseSectionProps {
  onComplete: (score: number) => void
  onBack?: () => void
  onSkip?: () => void
  onSectionJump?: (sectionId: string) => void
  isPracticeMode?: boolean
  fontSize?: number
  speakText?: (text: string, lang?: string) => void
  ProgressIndicator?: React.ComponentType
  AccessibilityControls?: React.ComponentType<{ instructions?: string }>
  sections?: BaseSectionInfo[]
  registeredWords?: string[]
}

// ============================================
// Base Assessment Types
// ============================================

export interface BaseAssessmentProps {
  onComplete: (result: any) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string
}

export interface BaseAssessmentResult {
  sections: Record<string, number>
  totalScore: number
  maxScore: number
  interpretation: string
  timestamp?: Date
  [key: string]: any // Allow for assessment-specific properties
}

export interface AssessmentInterpretation {
  level: string
  title: string
  description: string
  color: string
  bgColor: string
  borderColor: string
  recommendations: string[]
}

export interface AssessmentSummaryCard {
  value: string | number
  label: string
  icon?: React.ComponentType<{ className?: string }>
}

export interface AssessmentScoreBreakdown {
  label: string
  score: number
  maxScore: number
  description?: string
}

export interface AssessmentConfig<TResult extends BaseAssessmentResult> {
  // Assessment metadata
  name: string
  translationKey: string

  // Results configuration
  getInterpretation: (result: TResult) => AssessmentInterpretation
  getSummaryCards?: (result: TResult, duration: number) => AssessmentSummaryCard[]
  getScoreBreakdown?: (result: TResult) => AssessmentScoreBreakdown[]

  // Custom results sections
  renderCustomResults?: (result: TResult) => React.ReactNode

  // Important notice text (optional override)
  importantNotice?: string
}
