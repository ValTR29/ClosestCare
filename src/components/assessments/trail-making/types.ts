export interface TrailMakingProps {
  onComplete: (result: TrailMakingResult) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string
}

export interface TrailMakingResult {
  partA: PartResult
  partB: PartResult
  totalTime: number
  totalErrors: number
  bMinusA: number
  interpretation: string
  maxScore: number
  totalScore: number
}

export interface PartResult {
  completionTime: number
  errors: number
  path: PathPoint[]
  completed: boolean
}

export interface PathPoint {
  x: number
  y: number
  timestamp: number
}

export interface Circle {
  id: string
  x: number
  y: number
  label: string
  connected: boolean
  isNext: boolean
}

export type Phase = 'intro' | 'part-a' | 'part-a-complete' | 'part-b' | 'complete'
