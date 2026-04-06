import { AssessmentInstrument } from '@/types/assessment-instrument';

export const miniCogInstrument: AssessmentInstrument = {
  id: 'Mini-Cog',
  name: 'Mini-Cog Assessment',
  description: 'A brief cognitive screening tool combining 3-word recall with clock drawing test for rapid dementia detection.',
  image: '/images/assessments/mini-cog.jpg',
  estimatedDuration: 3,
  domains: ['memory', 'executive'],
  maxScore: 5,
  cutoffScores: {
    normal: 3,
    mildImpairment: 2,
    moderateImpairment: 1,
  },
  sensitivity: {
    dementia: 87,
    mci: 76,
  },
  specificity: {
    dementia: 89,
    mci: 89,
  },
  instructions: 'This is a very brief test that includes remembering three words and drawing a clock. It only takes a few minutes.',
  materials: ['Paper', 'Pencil'],
  benefits: [
    'Ultra-rapid screening (3 minutes)',
    'Simple administration',
    'Good sensitivity for dementia',
    'Minimal training required'
  ],
  tips: [
    'This test is designed to be very quick',
    'Focus on the three words carefully',
    'Take your time drawing the clock',
    'Remember the test is brief but important'
  ],
  isInstrument: true,
  items: [
    // Three Word Registration (0 points - registration only)
    {
      id: 'mini-cog-registration',
      type: 'memory-registration',
      domain: 'memory',
      question: 'Please listen carefully. I am going to say three words that I want you to repeat back to me now and try to remember. The words are: banana, sunrise, chair.',
      instructions: 'Say words clearly. Have patient repeat. Up to 3 attempts to get all words correct. Then proceed to clock drawing.',
      maxScore: 0,
      stimuli: ['banana', 'sunrise', 'chair'],
      scoringCriteria: [
        { score: 0, description: 'Registration phase - not scored in total' }
      ]
    },
    // Clock Drawing Test (2 points)
    {
      id: 'mini-cog-clock-drawing',
      type: 'visuospatial-clock',
      domain: 'executive',
      question: 'Now I want you to draw a clock for me. First, draw a circle and put the numbers in the circle like a clock, then set the hands to show 11:10 (ten past eleven).',
      instructions: 'Give blank paper and pencil. Do not provide additional help with drawing. This is a distractor task before recall.',
      maxScore: 2,
      scoringCriteria: [
        { score: 2, description: 'Normal clock: all numbers present in roughly correct positions, hands pointing to 11 and 2, hands are different lengths' },
        { score: 1, description: 'Abnormal clock: errors in number placement, time setting, or hand representation, but still recognizable as clock' },
        { score: 0, description: 'Severely abnormal clock: not recognizable as clock face or major errors' }
      ]
    },
    // Three Word Recall (3 points)
    {
      id: 'mini-cog-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'What were the three words I asked you to remember?',
      instructions: 'Ask for the three words. Do not provide any cues or hints. Score 1 point for each word correctly recalled.',
      maxScore: 3,
      acceptableAnswers: ['banana', 'sunrise', 'chair'],
      scoringCriteria: [
        { score: 3, description: 'All three words recalled correctly' },
        { score: 2, description: 'Two words recalled correctly' },
        { score: 1, description: 'One word recalled correctly' },
        { score: 0, description: 'No words recalled correctly' }
      ]
    }
  ]
};