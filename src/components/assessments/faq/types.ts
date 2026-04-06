// @ts-nocheck
export interface FAQProps {
  onComplete: (result: FAQResult) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string
}

export interface FAQResult {
  sections: {
    questions: number
  }
  totalScore: number
  maxScore: number
  interpretation: string
  severity: 'normal' | 'impaired' | 'dementia'
  timestamp?: Date
}

export interface FAQQuestion {
  id: string
  domain: string
  activity: string
}

export interface FAQOption {
  value: number
  label: string
  description: string
}
