import { AssessmentInstrument } from '@/types/assessment-instrument';

export const mocaInstrument: AssessmentInstrument = {
  id: 'MoCA',
  name: 'Montreal Cognitive Assessment',
  description: 'A comprehensive cognitive screening tool with high sensitivity for detecting mild cognitive impairment and early dementia.',
  image: '/images/assessments/moca.jpg',
  estimatedDuration: 15,
  domains: ['memory', 'visuospatial', 'executive', 'attention', 'language', 'abstraction', 'orientation'],
  maxScore: 30,
  cutoffScores: {
    normal: 26,
    mildImpairment: 18,
    moderateImpairment: 10,
  },
  sensitivity: {
    dementia: 100,
    mci: 90,
  },
  specificity: {
    dementia: 87,
    mci: 87,
  },
  instructions: 'This assessment evaluates multiple cognitive abilities. Take your time and do your best on each task. Some tasks may be challenging - this is normal.',
  materials: ['Paper', 'Pencil', 'Stopwatch'],
  benefits: [
    'High sensitivity for mild cognitive impairment',
    'Comprehensive cognitive evaluation',
    'Useful for tracking progression',
    'Validated across cultures'
  ],
  tips: [
    'Listen carefully to all instructions',
    'Take your time on drawing tasks',
    'Ask for repetition if you didn\'t hear clearly',
    'Don\'t be discouraged if some tasks are difficult'
  ],
  isInstrument: true,
  items: [
    // Visuospatial/Executive - Trail Making (1 point)
    {
      id: 'moca-trail-making',
      type: 'executive-trail-making',
      domain: 'executive',
      question: 'Please draw a line connecting the numbers and letters in ascending order, alternating between numbers and letters.',
      instructions: 'Connect: 1-A-2-B-3-C-4-D-5-E. End here.',
      maxScore: 1,
      timeLimit: 120,
      stimuli: ['/images/assessments/moca-trail-making.png'],
      scoringCriteria: [
        { score: 1, description: 'Correctly connects all numbers and letters in sequence without errors' },
        { score: 0, description: 'Makes any errors in sequence or cannot complete task' }
      ]
    },
    // Visuospatial/Executive - Cube Copy (1 point)
    {
      id: 'moca-cube-copy',
      type: 'executive-cube-copying',
      domain: 'visuospatial',
      question: 'Please copy this cube as accurately as possible.',
      instructions: 'Copy this cube drawing, including all the lines you can see.',
      maxScore: 1,
      stimuli: ['/images/assessments/moca-cube.png'],
      scoringCriteria: [
        { score: 1, description: '3D cube with all lines, no missing lines, no line additions, proper perspective' },
        { score: 0, description: 'Not recognizable as cube, missing lines, or poor perspective' }
      ]
    },
    // Visuospatial/Executive - Clock Drawing (3 points)
    {
      id: 'moca-clock-drawing',
      type: 'visuospatial-clock',
      domain: 'visuospatial',
      question: 'Please draw a clock. Put in all the numbers and set the time to ten past eleven.',
      instructions: 'Draw a circle, place the numbers, and set hands to 11:10.',
      maxScore: 3,
      scoringCriteria: [
        { score: 1, description: 'Contour: circle/square, only minor distortion acceptable' },
        { score: 1, description: 'Numbers: all present, correctly positioned, can be Roman numerals' },
        { score: 1, description: 'Hands: two hands present, pointing to 11 and 2, correct length difference' }
      ]
    },
    // Memory - Naming (3 points)
    {
      id: 'moca-naming-lion',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this animal called?',
      instructions: 'Point to the lion. What animal is this?',
      maxScore: 1,
      stimuli: ['/images/assessments/moca-lion.png'],
      acceptableAnswers: ['lion'],
      scoringCriteria: [
        { score: 1, description: 'Correctly identifies as lion' },
        { score: 0, description: 'Any other response' }
      ]
    },
    {
      id: 'moca-naming-rhinoceros',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this animal called?',
      instructions: 'Point to the rhinoceros. What animal is this?',
      maxScore: 1,
      stimuli: ['/images/assessments/moca-rhinoceros.png'],
      acceptableAnswers: ['rhinoceros', 'rhino'],
      scoringCriteria: [
        { score: 1, description: 'Correctly identifies as rhinoceros or rhino' },
        { score: 0, description: 'Any other response' }
      ]
    },
    {
      id: 'moca-naming-camel',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this animal called?',
      instructions: 'Point to the camel. What animal is this?',
      maxScore: 1,
      stimuli: ['/images/assessments/moca-camel.png'],
      acceptableAnswers: ['camel'],
      scoringCriteria: [
        { score: 1, description: 'Correctly identifies as camel' },
        { score: 0, description: 'Any other response' }
      ]
    },
    // Memory - Memory Registration (0 points - not scored)
    {
      id: 'moca-memory-registration',
      type: 'memory-registration',
      domain: 'memory',
      question: 'I am going to read a list of words that you will have to remember now and later. Listen carefully: FACE, VELVET, CHURCH, DAISY, RED.',
      instructions: 'Read words at 1 second intervals. Have person repeat. Do 2 trials.',
      maxScore: 0,
      stimuli: ['FACE', 'VELVET', 'CHURCH', 'DAISY', 'RED'],
      scoringCriteria: [
        { score: 0, description: 'Registration phase - not scored' }
      ]
    },
    // Attention - Digit Span Forward (1 point)
    {
      id: 'moca-digit-span-forward',
      type: 'attention-digit-span',
      domain: 'attention',
      question: 'I am going to say some numbers and when I am finished, repeat them to me in the same order.',
      instructions: 'Read sequences at 1 digit per second. Start with 2-1-8-5-4. If successful, continue with 7-4-2. If unsuccessful, continue with 6-2-9.',
      maxScore: 1,
      acceptableAnswers: ['21854', '742', '629'],
      scoringCriteria: [
        { score: 1, description: 'Successfully repeats at least 5 digits forward or both 3-digit sequences' },
        { score: 0, description: 'Cannot repeat 5 digits forward and fails both 3-digit sequences' }
      ]
    },
    // Attention - Digit Span Backward (1 point)
    {
      id: 'moca-digit-span-backward',
      type: 'attention-digit-span',
      domain: 'attention',
      question: 'Now I am going to say some numbers, but this time when I am finished, I want you to repeat them to me backwards.',
      instructions: 'Read sequences. Start with 7-4-2. If successful, continue with 3-8-2-7. If unsuccessful, continue with 6-5-1.',
      maxScore: 1,
      acceptableAnswers: ['247', '7283', '156'],
      scoringCriteria: [
        { score: 1, description: 'Successfully repeats at least 4 digits backward or both 3-digit sequences' },
        { score: 0, description: 'Cannot repeat 4 digits backward and fails both 3-digit sequences' }
      ]
    },
    // Attention - Vigilance (1 point)
    {
      id: 'moca-vigilance',
      type: 'attention-calculation',
      domain: 'attention',
      question: 'I am going to read a sequence of letters. Every time I say the letter A, tap your hand once.',
      instructions: 'Read letter sequence: F-B-A-C-M-N-A-A-J-K-L-B-A-F-A-K-D-E-A-A-A-J-A-M-O-F-A-A-B',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'No errors or only 1 error (target A = 10, distractors = 60)' },
        { score: 0, description: 'More than 1 error' }
      ]
    },
    // Attention - Serial 7s (3 points)
    {
      id: 'moca-serial-7s',
      type: 'attention-calculation',
      domain: 'attention',
      question: 'Now, I want you to count by subtracting 7 from 100, then subtract 7 from your answer. Keep going until I tell you to stop.',
      instructions: 'Start at 100 and subtract 7. Continue: 93, 86, 79, 72, 65.',
      maxScore: 3,
      acceptableAnswers: ['93', '86', '79', '72', '65'],
      scoringCriteria: [
        { score: 3, description: '4-5 correct subtractions' },
        { score: 2, description: '2-3 correct subtractions' },
        { score: 1, description: '1 correct subtraction' },
        { score: 0, description: 'No correct subtractions' }
      ]
    },
    // Language - Sentence Repetition (2 points)
    {
      id: 'moca-sentence-repetition-1',
      type: 'language-repetition',
      domain: 'language',
      question: 'I am going to read you a sentence. Repeat it after me, exactly as I say it: "I only know that John is the one to help today."',
      instructions: 'Read sentence at normal speed. Allow only one trial.',
      maxScore: 1,
      acceptableAnswers: ['I only know that John is the one to help today'],
      scoringCriteria: [
        { score: 1, description: 'Exactly correct repetition' },
        { score: 0, description: 'Any deviation from exact repetition' }
      ]
    },
    {
      id: 'moca-sentence-repetition-2',
      type: 'language-repetition',
      domain: 'language',
      question: 'Now repeat this sentence: "The cat always hid under the couch when dogs were in the room."',
      instructions: 'Read sentence at normal speed. Allow only one trial.',
      maxScore: 1,
      acceptableAnswers: ['The cat always hid under the couch when dogs were in the room'],
      scoringCriteria: [
        { score: 1, description: 'Exactly correct repetition' },
        { score: 0, description: 'Any deviation from exact repetition' }
      ]
    },
    // Language - Fluency (1 point)
    {
      id: 'moca-fluency',
      type: 'fluency-phonemic',
      domain: 'language',
      question: 'Tell me as many words as you can think of that begin with the letter F, in one minute. Any word is acceptable except for proper names, numbers, and words that begin with the same root.',
      instructions: 'Time for exactly 60 seconds. Words with same root count as one (fly, flying, flew = 1).',
      maxScore: 1,
      timeLimit: 60,
      scoringCriteria: [
        { score: 1, description: '11 or more words in 60 seconds' },
        { score: 0, description: 'Fewer than 11 words' }
      ]
    },
    // Abstraction (2 points)
    {
      id: 'moca-abstraction-1',
      type: 'abstraction-similarities',
      domain: 'abstraction',
      question: 'Tell me how a banana and an orange are alike.',
      instructions: 'If subject answers concretely, give one additional trial with "tell me another way they are alike."',
      maxScore: 1,
      acceptableAnswers: ['fruit', 'food', 'both are fruit', 'edible'],
      scoringCriteria: [
        { score: 1, description: 'Abstract answer (fruit, food, etc.)' },
        { score: 0, description: 'Concrete answer (both have peel, round, etc.)' }
      ]
    },
    {
      id: 'moca-abstraction-2',
      type: 'abstraction-similarities',
      domain: 'abstraction',
      question: 'Tell me how a train and a bicycle are alike.',
      instructions: 'If subject answers concretely, give one additional trial.',
      maxScore: 1,
      acceptableAnswers: ['transportation', 'vehicles', 'means of transport', 'you travel on them'],
      scoringCriteria: [
        { score: 1, description: 'Abstract answer (transportation, vehicles, etc.)' },
        { score: 0, description: 'Concrete answer (both have wheels, etc.)' }
      ]
    },
    // Delayed Recall (5 points)
    {
      id: 'moca-delayed-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'I read some words to you earlier, which you repeated back to me. Tell me as many of those words as you can remember.',
      instructions: 'No cues. If subject recalls fewer than 5 words, give category cue for missing words.',
      maxScore: 5,
      acceptableAnswers: ['FACE', 'VELVET', 'CHURCH', 'DAISY', 'RED'],
      scoringCriteria: [
        { score: 5, description: 'All 5 words recalled without cues' },
        { score: 4, description: '4 words without cues, or 5 with category cues' },
        { score: 3, description: '3 words without cues, or 4 with category cues' },
        { score: 2, description: '2 words without cues, or 3 with category cues' },
        { score: 1, description: '1 word without cues, or 2 with category cues' },
        { score: 0, description: 'No words recalled even with cues' }
      ]
    },
    // Orientation (6 points)
    {
      id: 'moca-orientation-date',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'Tell me the date today.',
      instructions: 'Ask for exact date (month, date, year).',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct date' },
        { score: 0, description: 'Incorrect date' }
      ]
    },
    {
      id: 'moca-orientation-month',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What month is it?',
      instructions: 'Ask for current month.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct month' },
        { score: 0, description: 'Incorrect month' }
      ]
    },
    {
      id: 'moca-orientation-year',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What year is it?',
      instructions: 'Ask for current year.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct year' },
        { score: 0, description: 'Incorrect year' }
      ]
    },
    {
      id: 'moca-orientation-day',
      type: 'orientation-time',
      domain: 'orientation',
      question: 'What day is it?',
      instructions: 'Ask for day of week.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct day of week' },
        { score: 0, description: 'Incorrect day' }
      ]
    },
    {
      id: 'moca-orientation-place',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What is the name of this place?',
      instructions: 'Ask for name of clinic, hospital, office.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct place name' },
        { score: 0, description: 'Incorrect place name' }
      ]
    },
    {
      id: 'moca-orientation-city',
      type: 'orientation-place',
      domain: 'orientation',
      question: 'What city are we in?',
      instructions: 'Ask for current city.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct city' },
        { score: 0, description: 'Incorrect city' }
      ]
    }
  ]
};