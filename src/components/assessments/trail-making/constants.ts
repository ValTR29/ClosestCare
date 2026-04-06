// Part A: Numbers 1-25
export const PART_A_SEQUENCE = Array.from({ length: 25 }, (_, i) => (i + 1).toString())

// Part B: Alternating numbers and letters (1-A-2-B-3-C...)
export const PART_B_SEQUENCE = [
  '1', 'A', '2', 'B', '3', 'C', '4', 'D', '5', 'E',
  '6', 'F', '7', 'G', '8', 'H', '9', 'I', '10', 'J',
  '11', 'K', '12', 'L', '13'
]

export const MAX_SCORE = 2 // 1 point for Part A, 1 point for Part B

export const SECTIONS = [
  {
    id: 'part-a',
    name: 'Part A',
    description: 'Numbers 1-25',
    maxScore: 1
  },
  {
    id: 'part-b',
    name: 'Part B',
    description: 'Alternating Numbers & Letters',
    maxScore: 1
  }
]

// Canvas settings
export const CANVAS_WIDTH = 800
export const CANVAS_HEIGHT = 500
export const CIRCLE_RADIUS = 25
export const MARGIN = 60
export const MIN_DISTANCE = CIRCLE_RADIUS * 3
