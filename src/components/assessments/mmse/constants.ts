import {SectionInfo} from './types'

export const MAX_SCORE = 30

export const DEFAULT_FONT_SIZE = 18
export const MIN_FONT_SIZE = 14
export const MAX_FONT_SIZE = 26

export const SECTIONS: SectionInfo[] = [
  {
    id: 'orientation',
    name: 'Orientation',
    description: 'Time and place awareness',
    maxScore: 10
  },
  {
    id: 'registration',
    name: 'Registration',
    description: 'Immediate memory',
    maxScore: 3
  },
  {
    id: 'attention',
    name: 'Attention',
    description: 'Serial subtraction',
    maxScore: 5
  },
  {
    id: 'recall',
    name: 'Recall',
    description: 'Delayed memory',
    maxScore: 3
  },
  {
    id: 'language',
    name: 'Language',
    description: 'Naming, repetition, commands',
    maxScore: 8
  },
  {
    id: 'visuospatial',
    name: 'Visuospatial',
    description: 'Copying shapes',
    maxScore: 1
  }
]

export const SECTIONS_EN: SectionInfo[] = [
  {
    id: 'orientation',
    name: 'Orientation',
    description: 'Time and place awareness',
    maxScore: 10
  },
  {
    id: 'registration',
    name: 'Registration',
    description: 'Immediate memory',
    maxScore: 3
  },
  {
    id: 'attention',
    name: 'Attention',
    description: 'Serial subtraction',
    maxScore: 5
  },
  {
    id: 'recall',
    name: 'Recall',
    description: 'Delayed memory',
    maxScore: 3
  },
  {
    id: 'language',
    name: 'Language',
    description: 'Naming, repetition, commands',
    maxScore: 8
  },
  {
    id: 'visuospatial',
    name: 'Visuospatial',
    description: 'Copying shapes',
    maxScore: 1
  }
]

export const SECTIONS_PT: SectionInfo[] = [
  {
    id: 'orientation',
    name: 'Orientação',
    description: 'Consciência de tempo e lugar',
    maxScore: 10
  },
  {
    id: 'registration',
    name: 'Registro',
    description: 'Memória imediata',
    maxScore: 3
  },
  {
    id: 'attention',
    name: 'Atenção',
    description: 'Subtração serial',
    maxScore: 5
  },
  {
    id: 'recall',
    name: 'Recordação',
    description: 'Memória retardada',
    maxScore: 3
  },
  {
    id: 'language',
    name: 'Linguagem',
    description: 'Nomeação, repetição, comandos',
    maxScore: 8
  },
  {
    id: 'visuospatial',
    name: 'Visuoespacial',
    description: 'Cópia de formas',
    maxScore: 1
  }
]

export const SECTIONS_BR = SECTIONS_PT

export const REGISTERED_WORDS = ['APPLE', 'PENNY', 'TABLE']
