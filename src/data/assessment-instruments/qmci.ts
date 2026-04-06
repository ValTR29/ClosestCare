import { AssessmentInstrument } from '@/types/assessment-instrument';

export const qmciInstrument: AssessmentInstrument = {
  id: 'Qmci',
  name: 'Quick Mild Cognitive Impairment Screen',
  description: 'A specialized screening tool designed specifically for detecting mild cognitive impairment with high sensitivity.',
  image: '/images/assessments/qmci.jpg',
  estimatedDuration: 5,
  domains: ['orientation', 'memory', 'visuospatial', 'executive', 'language'],
  maxScore: 100,
  cutoffScores: {
    normal: 62,
    mildImpairment: 50,
    moderateImpairment: 35,
  },
  sensitivity: {
    dementia: 90,
    mci: 90,
  },
  specificity: {
    dementia: 87,
    mci: 87,
  },
  instructions: 'This is a brief screening designed to detect early cognitive changes. Follow instructions carefully and do your best on each task.',
  materials: ['Paper', 'Pencil', 'Clock face template'],
  benefits: [
    'Specifically designed for MCI detection',
    'Quick 5-minute administration',
    'High sensitivity for mild impairment',
    'Superior to other brief screens for MCI'
  ],
  tips: [
    'This is a brief but comprehensive screen',
    'Pay attention to time-related questions',
    'Take your time with the clock drawing',
    'Word recall may be challenging - this is normal'
  ],
  isInstrument: true,
  items: [
    // Orientation (10 points)
    {
      id: 'qmci-orientation-date',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What is today\'s date?',
      instructions: 'Ask for specific date. Accept if within 3 days.',
      maxScore: 10,
      scoringCriteria: [
        { score: 10, description: 'Exactly correct date' },
        { score: 5, description: 'Within 1-3 days of correct date' },
        { score: 0, description: 'More than 3 days off or no response' }
      ]
    },
    // Registration (5 points)
    {
      id: 'qmci-registration',
      type: 'memory-registration',
      domain: 'memory',
      question: 'I am going to say three words. Please listen carefully and repeat them: apple, penny, table.',
      instructions: 'Say words clearly with 1-second intervals. Patient must repeat all three.',
      maxScore: 5,
      stimuli: ['apple', 'penny', 'table'],
      scoringCriteria: [
        { score: 5, description: 'All three words repeated correctly on first trial' },
        { score: 3, description: 'All three words repeated correctly after 2-3 trials' },
        { score: 0, description: 'Cannot repeat all three words after 3 trials' }
      ]
    },
    // Clock Drawing (15 points)
    {
      id: 'qmci-clock-drawing',
      type: 'visuospatial-clock',
      domain: 'visuospatial',
      question: 'Please draw a clock showing the time as 11:10.',
      instructions: 'Provide blank paper. Score according to detailed Qmci clock criteria.',
      maxScore: 15,
      scoringCriteria: [
        { score: 3, description: 'Circle: closed circle, only minor distortions allowed' },
        { score: 4, description: 'Numbers: all 12 numbers present and in correct sequence' },
        { score: 2, description: 'Number position: numbers around clock face appropriately' },
        { score: 4, description: 'Hands: two hands present, pointing to 11 and 2' },
        { score: 2, description: 'Hand length: minute hand longer than hour hand' }
      ]
    },
    // Delayed Recall (20 points)
    {
      id: 'qmci-delayed-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Now I want you to tell me those three words I asked you to remember.',
      instructions: 'Ask after completing clock drawing. No prompts or cues.',
      maxScore: 20,
      acceptableAnswers: ['apple', 'penny', 'table'],
      scoringCriteria: [
        { score: 20, description: 'All three words recalled spontaneously' },
        { score: 10, description: 'Two words recalled spontaneously' },
        { score: 5, description: 'One word recalled spontaneously' },
        { score: 0, description: 'No words recalled spontaneously' }
      ]
    },
    // Verbal Fluency (50 points)
    {
      id: 'qmci-verbal-fluency',
      type: 'fluency-semantic',
      domain: 'language',
      question: 'Tell me as many animals as you can in one minute.',
      instructions: 'Time exactly 60 seconds. Record total number of acceptable animals.',
      maxScore: 50,
      timeLimit: 60,
      scoringCriteria: [
        { score: 50, description: '22+ animals named' },
        { score: 45, description: '20-21 animals' },
        { score: 40, description: '18-19 animals' },
        { score: 35, description: '16-17 animals' },
        { score: 30, description: '14-15 animals' },
        { score: 25, description: '12-13 animals' },
        { score: 20, description: '10-11 animals' },
        { score: 15, description: '8-9 animals' },
        { score: 10, description: '6-7 animals' },
        { score: 5, description: '4-5 animals' },
        { score: 0, description: '0-3 animals' }
      ]
    }
  ]
};