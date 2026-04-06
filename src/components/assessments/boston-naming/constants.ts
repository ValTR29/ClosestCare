import { BostonNamingItem } from './types'

export const DEFAULT_FONT_SIZE = 18
export const MIN_FONT_SIZE = 14
export const MAX_FONT_SIZE = 26

// Boston Naming Test items with actual images
export const NAMING_ITEMS: BostonNamingItem[] = [
  {
    id: 'bnt-01',
    imagePath: '/boston/bed.jpg',
    targetName: 'bed',
    semanticCue: 'furniture for sleeping',
    phonemicCue: 'b...',
    alternativeNames: ['bed', 'cot'],
    difficulty: 1
  },
  {
    id: 'bnt-02',
    imagePath: '/boston/tree.jpg',
    targetName: 'tree',
    semanticCue: 'grows in the forest',
    phonemicCue: 'tr...',
    alternativeNames: ['tree', 'oak', 'pine'],
    difficulty: 1
  },
  {
    id: 'bnt-03',
    imagePath: '/boston/pencil.jpg',
    targetName: 'pencil',
    semanticCue: 'writing instrument',
    phonemicCue: 'pen...',
    alternativeNames: ['pencil'],
    difficulty: 2
  },
  {
    id: 'bnt-04',
    imagePath: '/boston/house.jpg',
    targetName: 'house',
    semanticCue: 'where people live',
    phonemicCue: 'h...',
    alternativeNames: ['house', 'home', 'building'],
    difficulty: 1
  },
  {
    id: 'bnt-05',
    imagePath: '/boston/whistle.jpg',
    targetName: 'whistle',
    semanticCue: 'makes a loud sound',
    phonemicCue: 'wh...',
    alternativeNames: ['whistle'],
    difficulty: 3
  },
  {
    id: 'bnt-06',
    imagePath: '/boston/scissors.jpg',
    targetName: 'scissors',
    semanticCue: 'for cutting paper',
    phonemicCue: 'sc...',
    alternativeNames: ['scissors'],
    difficulty: 2
  },
  {
    id: 'bnt-07',
    imagePath: '/boston/comb.jpg',
    targetName: 'comb',
    semanticCue: 'for grooming hair',
    phonemicCue: 'c...',
    alternativeNames: ['comb'],
    difficulty: 2
  },
  {
    id: 'bnt-08',
    imagePath: '/boston/flower.jpg',
    targetName: 'flower',
    semanticCue: 'blooms in spring',
    phonemicCue: 'fl...',
    alternativeNames: ['flower', 'bloom', 'blossom'],
    difficulty: 1
  },
  {
    id: 'bnt-09',
    imagePath: '/boston/saw.jpg',
    targetName: 'saw',
    semanticCue: 'tool for cutting wood',
    phonemicCue: 's...',
    alternativeNames: ['saw'],
    difficulty: 2
  },
  {
    id: 'bnt-10',
    imagePath: '/boston/toothbrush.jpg',
    targetName: 'toothbrush',
    semanticCue: 'for dental hygiene',
    phonemicCue: 'tooth...',
    alternativeNames: ['toothbrush'],
    difficulty: 1
  }
]

export const MAX_SCORE = NAMING_ITEMS.length
