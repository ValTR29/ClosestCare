export interface BostonNamingItem {
  id: string
  imagePath: string
  targetName: string
  semanticCue: string
  phonemicCue: string
  alternativeNames: string[]
  difficulty: number
}

export interface BostonNamingResult {
  sections: {
    items: number
  }
  totalScore: number
  maxScore: number
  spontaneousCorrect: number
  semanticCueCorrect: number
  phonemicCueCorrect: number
  interpretation: string
}

export interface BostonNamingProps {
  onComplete: (result: BostonNamingResult) => void
  onExit?: () => void
  skipIntro?: boolean
  isPracticeMode?: boolean
  assessmentTitle?: string
}

export interface ItemResponse {
  itemId: string
  response: string
  correct: boolean
  cueUsed: 'none' | 'semantic' | 'phonemic'
  score: number
}
