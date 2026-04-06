import { FAQQuestion, FAQOption } from './types'

export const MAX_SCORE = 30 // 10 questions × 3 points max each

export const FAQ_QUESTIONS: FAQQuestion[] = [
  {
    id: 'q1',
    domain: 'financial',
    activity: 'Writing checks, paying bills, balancing checkbook'
  },
  {
    id: 'q2',
    domain: 'financial',
    activity: 'Assembling tax records, business affairs, or papers'
  },
  {
    id: 'q3',
    domain: 'shopping',
    activity: 'Shopping alone for clothes, household necessities, or groceries'
  },
  {
    id: 'q4',
    domain: 'games',
    activity: 'Playing a game of skill such as bridge or chess, working on a hobby'
  },
  {
    id: 'q5',
    domain: 'beverages',
    activity: 'Heating water, making a cup of coffee, turning off stove'
  },
  {
    id: 'q6',
    domain: 'meals',
    activity: 'Preparing a balanced meal'
  },
  {
    id: 'q7',
    domain: 'events',
    activity: 'Keeping track of current events'
  },
  {
    id: 'q8',
    domain: 'media',
    activity: 'Paying attention to and understanding a TV program, book, or magazine'
  },
  {
    id: 'q9',
    domain: 'memory',
    activity: 'Remembering appointments, family occasions, holidays, medications'
  },
  {
    id: 'q10',
    domain: 'travel',
    activity: 'Traveling out of the neighborhood, driving, or arranging to take public transportation'
  }
]

export const FAQ_OPTIONS: FAQOption[] = [
  {
    value: 0,
    label: 'Normal',
    description: 'Has had no difficulty or has never done the activity'
  },
  {
    value: 1,
    label: 'Has difficulty, but does by self',
    description: 'Can still perform but with some difficulty'
  },
  {
    value: 2,
    label: 'Requires assistance',
    description: 'Needs help from others'
  },
  {
    value: 3,
    label: 'Dependent',
    description: 'Completely unable to perform'
  }
]
