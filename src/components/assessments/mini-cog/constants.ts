import { SectionInfo } from './types'

export const DEFAULT_FONT_SIZE = 18
export const MIN_FONT_SIZE = 14
export const MAX_FONT_SIZE = 26

export const SECTIONS: SectionInfo[] = [
  { id: 'registration', name: 'Word Registration', maxScore: 0 },
  { id: 'clockDrawing', name: 'Clock Drawing', maxScore: 2 },
  { id: 'recall', name: 'Word Recall', maxScore: 3 }
]

export const REGISTERED_WORDS = ['BANANA', 'SUNRISE', 'CHAIR']

export const MAX_SCORE = 5
