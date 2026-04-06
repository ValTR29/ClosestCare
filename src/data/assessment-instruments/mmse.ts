import { AssessmentInstrument } from '@/types/assessment-instrument';

export const mmseInstrument: AssessmentInstrument = {
  id: 'MMSE',
  name: 'Mini-Mental State Examination',
  description: 'A widely used cognitive screening tool that assesses orientation, memory, attention, language, and visuospatial abilities.',
  image: '/images/assessments/mmse.jpg',
  estimatedDuration: 10,
  domains: ['orientation', 'memory', 'attention', 'language', 'visuospatial'],
  maxScore: 30,
  cutoffScores: {
    normal: 24,
    mildImpairment: 18,
    moderateImpairment: 12,
  },
  sensitivity: {
    dementia: 85,
    mci: 18,
  },
  specificity: {
    dementia: 87,
    mci: 87,
  },
  instructions: 'This assessment evaluates cognitive function across multiple domains. Please follow the examiner\'s instructions carefully and do your best on each task.',
  materials: ['Paper', 'Pencil', 'Watch or clock'],
  benefits: [
    'Quick cognitive screening',
    'Widely validated instrument',
    'Tracks cognitive changes over time',
    'Identifies need for further evaluation'
  ],
  tips: [
    'Take your time with each question',
    'Ask for clarification if needed',
    'Don\'t worry if some tasks seem difficult',
    'This is not a pass/fail test'
  ],
  isInstrument: true,
  items: [
    // Orientation to Time (5 points)
    {
      id: 'mmse-orientation-year',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What year is it?',
      instructions: 'Please tell me the current year.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct year' },
        { score: 0, description: 'Incorrect year' }
      ]
    },
    {
      id: 'mmse-orientation-season',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What season is it?',
      instructions: 'Please tell me the current season.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct season' },
        { score: 0, description: 'Incorrect season' }
      ]
    },
    {
      id: 'mmse-orientation-date',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What is the date?',
      instructions: 'Please tell me today\'s date.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct date (within 1 day)' },
        { score: 0, description: 'Incorrect date' }
      ]
    },
    {
      id: 'mmse-orientation-day',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What day of the week is it?',
      instructions: 'Please tell me what day of the week it is.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct day' },
        { score: 0, description: 'Incorrect day' }
      ]
    },
    {
      id: 'mmse-orientation-month',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What month is it?',
      instructions: 'Please tell me the current month.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct month' },
        { score: 0, description: 'Incorrect month' }
      ]
    },
    // Orientation to Place (5 points)
    {
      id: 'mmse-orientation-country',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What country are we in?',
      instructions: 'Please tell me what country we are in.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct country' },
        { score: 0, description: 'Incorrect country' }
      ]
    },
    {
      id: 'mmse-orientation-state',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What state/province are we in?',
      instructions: 'Please tell me what state or province we are in.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct state/province' },
        { score: 0, description: 'Incorrect state/province' }
      ]
    },
    {
      id: 'mmse-orientation-city',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What city are we in?',
      instructions: 'Please tell me what city we are in.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct city' },
        { score: 0, description: 'Incorrect city' }
      ]
    },
    {
      id: 'mmse-orientation-building',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What building are we in?',
      instructions: 'Please tell me what building or type of place we are in.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct building/location type' },
        { score: 0, description: 'Incorrect building/location' }
      ]
    },
    {
      id: 'mmse-orientation-floor',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What floor are we on?',
      instructions: 'Please tell me what floor we are on.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct floor' },
        { score: 0, description: 'Incorrect floor' }
      ]
    },
    // Registration (3 points)
    {
      id: 'mmse-registration',
      type: 'memory-registration',
      domain: 'memory',
      question: 'I am going to name three objects. After I say them, I want you to repeat them. Remember what they are because I am going to ask you to name them again in a few minutes.',
      instructions: 'Listen carefully and repeat these three words: APPLE, PENNY, TABLE',
      maxScore: 3,
      stimuli: ['APPLE', 'PENNY', 'TABLE'],
      scoringCriteria: [
        { score: 3, description: 'All three words repeated correctly' },
        { score: 2, description: 'Two words repeated correctly' },
        { score: 1, description: 'One word repeated correctly' },
        { score: 0, description: 'No words repeated correctly' }
      ]
    },
    // Attention and Calculation (5 points)
    {
      id: 'mmse-serial-7s',
      type: 'attention-calculation',
      domain: 'attention',
      question: 'Now I want you to subtract 7 from 100 and keep subtracting 7 from each answer until I tell you to stop.',
      instructions: 'Start with 100 and subtract 7. Continue subtracting 7 from each answer.',
      maxScore: 5,
      acceptableAnswers: ['93', '86', '79', '72', '65'],
      scoringCriteria: [
        { score: 5, description: 'All five calculations correct (93, 86, 79, 72, 65)' },
        { score: 4, description: 'Four calculations correct' },
        { score: 3, description: 'Three calculations correct' },
        { score: 2, description: 'Two calculations correct' },
        { score: 1, description: 'One calculation correct' },
        { score: 0, description: 'No calculations correct' }
      ]
    },
    // Alternative: Spell WORLD backwards
    {
      id: 'mmse-spell-world',
      type: 'attention-calculation',
      domain: 'attention',
      question: 'Can you spell the word WORLD backwards?',
      instructions: 'Spell the word WORLD backwards, letter by letter.',
      maxScore: 5,
      acceptableAnswers: ['D-L-R-O-W'],
      scoringCriteria: [
        { score: 5, description: 'All letters in correct order (D-L-R-O-W)' },
        { score: 4, description: 'Four letters in correct position' },
        { score: 3, description: 'Three letters in correct position' },
        { score: 2, description: 'Two letters in correct position' },
        { score: 1, description: 'One letter in correct position' },
        { score: 0, description: 'No letters in correct position' }
      ]
    },
    // Recall (3 points)
    {
      id: 'mmse-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Now I want you to tell me the three words I asked you to remember.',
      instructions: 'Please tell me the three words I asked you to remember earlier.',
      maxScore: 3,
      acceptableAnswers: ['APPLE', 'PENNY', 'TABLE'],
      scoringCriteria: [
        { score: 3, description: 'All three words recalled correctly' },
        { score: 2, description: 'Two words recalled correctly' },
        { score: 1, description: 'One word recalled correctly' },
        { score: 0, description: 'No words recalled correctly' }
      ]
    },
    // Language - Naming (2 points)
    {
      id: 'mmse-naming-watch',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this called?',
      instructions: 'Show a wristwatch. What is this object called?',
      maxScore: 1,
      stimuli: ['/images/assessments/watch.jpg'],
      acceptableAnswers: ['watch', 'wristwatch', 'timepiece'],
      scoringCriteria: [
        { score: 1, description: 'Correctly names watch' },
        { score: 0, description: 'Incorrect or no response' }
      ]
    },
    {
      id: 'mmse-naming-pencil',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this called?',
      instructions: 'Show a pencil. What is this object called?',
      maxScore: 1,
      stimuli: ['/images/assessments/pencil.jpg'],
      acceptableAnswers: ['pencil', 'pen'],
      scoringCriteria: [
        { score: 1, description: 'Correctly names pencil' },
        { score: 0, description: 'Incorrect or no response' }
      ]
    },
    // Language - Repetition (1 point)
    {
      id: 'mmse-repetition',
      type: 'language-repetition',
      domain: 'language',
      question: 'Please repeat this phrase: "No ifs, ands, or buts"',
      instructions: 'Listen carefully and repeat exactly what I say: "No ifs, ands, or buts"',
      maxScore: 1,
      acceptableAnswers: ['No ifs, ands, or buts'],
      scoringCriteria: [
        { score: 1, description: 'Exact repetition, clearly articulated' },
        { score: 0, description: 'Incorrect repetition or unclear articulation' }
      ]
    },
    // Language - Comprehension (3 points)
    {
      id: 'mmse-3-stage-command',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Take this paper in your right hand, fold it in half, and put it on the floor.',
      instructions: 'Give a piece of paper and say: "Take this paper in your right hand, fold it in half, and put it on the floor."',
      maxScore: 3,
      scoringCriteria: [
        { score: 3, description: 'All three actions performed correctly' },
        { score: 2, description: 'Two actions performed correctly' },
        { score: 1, description: 'One action performed correctly' },
        { score: 0, description: 'No actions performed correctly' }
      ]
    },
    // Language - Reading (1 point)
    {
      id: 'mmse-reading',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Please read this and do what it says.',
      instructions: 'Show written instruction: "CLOSE YOUR EYES"',
      maxScore: 1,
      stimuli: ['CLOSE YOUR EYES'],
      scoringCriteria: [
        { score: 1, description: 'Reads and follows instruction (closes eyes)' },
        { score: 0, description: 'Does not read or follow instruction' }
      ]
    },
    // Language - Writing (1 point)
    {
      id: 'mmse-writing',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Please write a sentence.',
      instructions: 'Write any complete sentence with a subject and verb.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Writes grammatically correct sentence with subject and verb' },
        { score: 0, description: 'Does not write complete sentence or illegible' }
      ]
    },
    // Visuospatial - Copying (1 point)
    {
      id: 'mmse-pentagon-copying',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Please copy this drawing.',
      instructions: 'Copy the intersecting pentagons as accurately as possible.',
      maxScore: 1,
      stimuli: ['/images/assessments/intersecting-pentagons.png'],
      scoringCriteria: [
        { score: 1, description: 'Two intersecting 5-sided figures with clear intersection' },
        { score: 0, description: 'Figures not recognizable as pentagons or no intersection' }
      ]
    }
  ]
};