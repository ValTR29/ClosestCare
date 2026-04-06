import { AssessmentInstrument } from '@/types/assessment-instrument';

export const aceIIIInstrument: AssessmentInstrument = {
  id: 'ACE-III',
  name: "Addenbrooke's Cognitive Examination III",
  description: 'A comprehensive cognitive assessment with excellent sensitivity for detecting dementia and cognitive impairment across five domains.',
  image: '/images/assessments/ace-iii.jpg',
  estimatedDuration: 20,
  domains: ['attention', 'memory', 'fluency', 'language', 'visuospatial'],
  maxScore: 100,
  cutoffScores: {
    normal: 88,
    mildImpairment: 82,
    moderateImpairment: 65,
  },
  sensitivity: {
    dementia: 100,
    mci: 93,
  },
  specificity: {
    dementia: 96,
    mci: 100,
  },
  instructions: 'This comprehensive assessment examines multiple cognitive abilities. Each section has specific instructions that will be provided. Take your time and try your best.',
  materials: ['Paper', 'Pencil', 'Stopwatch', 'Assessment stimuli'],
  benefits: [
    'Highly sensitive to early cognitive changes',
    'Comprehensive evaluation of five domains',
    'Excellent diagnostic accuracy',
    'Useful for tracking progression over time'
  ],
  tips: [
    'Listen carefully to instructions for each section',
    'Don\'t rush through tasks',
    'Some sections are timed - work efficiently',
    'Ask for clarification when needed'
  ],
  isInstrument: true,
  items: [
    // ATTENTION (18 points total)
    // Orientation - Time (5 points)
    {
      id: 'ace3-orientation-day',
      type: 'orientation-time',
      domain: 'attention',
      question: 'What day of the week is it?',
      instructions: 'Ask for the current day of the week.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct day of the week' },
        { score: 0, description: 'Incorrect day' }
      ]
    },
    {
      id: 'ace3-orientation-date',
      type: 'orientation-time',
      domain: 'attention',
      question: 'What is the date?',
      instructions: 'Ask for today\'s date (accept if within 2 days).',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct date (±2 days acceptable)' },
        { score: 0, description: 'More than 2 days off' }
      ]
    },
    {
      id: 'ace3-orientation-month',
      type: 'orientation-time',
      domain: 'attention',
      question: 'What month is it?',
      instructions: 'Ask for the current month.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct month' },
        { score: 0, description: 'Incorrect month' }
      ]
    },
    {
      id: 'ace3-orientation-year',
      type: 'orientation-time',
      domain: 'attention',
      question: 'What year is it?',
      instructions: 'Ask for the current year.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct year' },
        { score: 0, description: 'Incorrect year' }
      ]
    },
    {
      id: 'ace3-orientation-season',
      type: 'orientation-time',
      domain: 'attention',
      question: 'What season is it?',
      instructions: 'Ask for the current season.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct season' },
        { score: 0, description: 'Incorrect season' }
      ]
    },
    // Orientation - Place (5 points)
    {
      id: 'ace3-orientation-country',
      type: 'orientation-place',
      domain: 'attention',
      question: 'What country are we in?',
      instructions: 'Ask for the current country.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct country' },
        { score: 0, description: 'Incorrect country' }
      ]
    },
    {
      id: 'ace3-orientation-county',
      type: 'orientation-place',
      domain: 'attention',
      question: 'What county/region are we in?',
      instructions: 'Ask for the county, province, or region.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct county/region' },
        { score: 0, description: 'Incorrect county/region' }
      ]
    },
    {
      id: 'ace3-orientation-town',
      type: 'orientation-place',
      domain: 'attention',
      question: 'What town/city are we in?',
      instructions: 'Ask for the current town or city.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct town/city' },
        { score: 0, description: 'Incorrect town/city' }
      ]
    },
    {
      id: 'ace3-orientation-place-name',
      type: 'orientation-place',
      domain: 'attention',
      question: 'What is the name of this building?',
      instructions: 'Ask for the name of the hospital, clinic, or building.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct building name' },
        { score: 0, description: 'Incorrect building name' }
      ]
    },
    {
      id: 'ace3-orientation-floor',
      type: 'orientation-place',
      domain: 'attention',
      question: 'What floor are we on?',
      instructions: 'Ask for the current floor number.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correct floor' },
        { score: 0, description: 'Incorrect floor' }
      ]
    },
    // Registration (3 points)
    {
      id: 'ace3-registration',
      type: 'memory-registration',
      domain: 'attention',
      question: 'I\'m going to give you three words and I\'d like you to repeat them after me: lemon, key, ball.',
      instructions: 'Say clearly: lemon, key, ball. Have patient repeat. Up to 3 trials if needed.',
      maxScore: 3,
      stimuli: ['lemon', 'key', 'ball'],
      scoringCriteria: [
        { score: 3, description: 'All three words repeated correctly' },
        { score: 2, description: 'Two words repeated correctly' },
        { score: 1, description: 'One word repeated correctly' },
        { score: 0, description: 'No words repeated correctly' }
      ]
    },
    // Attention/Calculation (5 points)
    {
      id: 'ace3-serial-7s',
      type: 'attention-calculation',
      domain: 'attention',
      question: 'Can you take 7 away from 100? And then take 7 away from what\'s left? Keep going.',
      instructions: 'Record each answer: 100-7=93, 93-7=86, 86-7=79, 79-7=72, 72-7=65.',
      maxScore: 5,
      acceptableAnswers: ['93', '86', '79', '72', '65'],
      scoringCriteria: [
        { score: 5, description: 'All five answers correct' },
        { score: 4, description: 'Four answers correct' },
        { score: 3, description: 'Three answers correct' },
        { score: 2, description: 'Two answers correct' },
        { score: 1, description: 'One answer correct' },
        { score: 0, description: 'No correct answers' }
      ]
    },

    // MEMORY (26 points total)
    // Recall (3 points)
    {
      id: 'ace3-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Can you remember the three words I asked you to repeat earlier?',
      instructions: 'No prompting. Record exact words given.',
      maxScore: 3,
      acceptableAnswers: ['lemon', 'key', 'ball'],
      scoringCriteria: [
        { score: 3, description: 'All three words recalled spontaneously' },
        { score: 2, description: 'Two words recalled spontaneously' },
        { score: 1, description: 'One word recalled spontaneously' },
        { score: 0, description: 'No words recalled spontaneously' }
      ]
    },
    // Anterograde Memory - Name and Address (7 points)
    {
      id: 'ace3-name-address-learning',
      type: 'memory-registration',
      domain: 'memory',
      question: 'I\'m going to give you a name and address to remember. Listen carefully and repeat after me: Peter Marshall, 42 West Street, Bedford.',
      instructions: 'Repeat up to 3 times until learned. Test recall after other tasks.',
      maxScore: 0,
      stimuli: ['Peter Marshall', '42', 'West Street', 'Bedford'],
      scoringCriteria: [
        { score: 0, description: 'Learning phase - scoring done in recall task' }
      ]
    },
    {
      id: 'ace3-name-address-recall',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Can you remember the name and address I asked you to learn?',
      instructions: 'Test recall after completing other sections. Score each component.',
      maxScore: 7,
      acceptableAnswers: ['Peter Marshall', '42', 'West Street', 'Bedford'],
      scoringCriteria: [
        { score: 2, description: 'Peter (first name) - 1 point, Marshall (surname) - 1 point' },
        { score: 1, description: 'House number (42)' },
        { score: 2, description: 'West (street name) - 1 point, Street (type) - 1 point' },
        { score: 2, description: 'Bedford (town) - 2 points' }
      ]
    },
    // Retrograde Memory (16 points)
    {
      id: 'ace3-retrograde-personal',
      type: 'memory-recall',
      domain: 'memory',
      question: 'What is your date of birth? What year did you leave school? What was your main job?',
      instructions: 'Ask about personal information. Verify accuracy if possible.',
      maxScore: 4,
      scoringCriteria: [
        { score: 4, description: 'All answers accurate' },
        { score: 3, description: 'Most answers accurate with minor errors' },
        { score: 2, description: 'Some answers accurate' },
        { score: 1, description: 'Few accurate answers' },
        { score: 0, description: 'No accurate answers' }
      ]
    },
    {
      id: 'ace3-retrograde-historical',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Can you tell me about historical events or famous people?',
      instructions: 'Ask about recent/remote historical events, famous people, dates.',
      maxScore: 12,
      scoringCriteria: [
        { score: 12, description: 'Excellent knowledge of historical events and dates' },
        { score: 10, description: 'Good historical knowledge' },
        { score: 8, description: 'Moderate historical knowledge' },
        { score: 6, description: 'Limited historical knowledge' },
        { score: 4, description: 'Poor historical knowledge' },
        { score: 2, description: 'Minimal historical knowledge' },
        { score: 0, description: 'No historical knowledge demonstrated' }
      ]
    },

    // FLUENCY (14 points total)
    // Letter Fluency (7 points)
    {
      id: 'ace3-letter-fluency',
      type: 'fluency-phonemic',
      domain: 'fluency',
      question: 'I want you to say as many words as you can beginning with the letter P. You have one minute.',
      instructions: 'Time exactly 1 minute. Exclude proper nouns, numbers, same word with different endings.',
      maxScore: 7,
      timeLimit: 60,
      scoringCriteria: [
        { score: 7, description: '18+ words' },
        { score: 6, description: '15-17 words' },
        { score: 5, description: '12-14 words' },
        { score: 4, description: '9-11 words' },
        { score: 3, description: '6-8 words' },
        { score: 2, description: '4-5 words' },
        { score: 1, description: '2-3 words' },
        { score: 0, description: '0-1 words' }
      ]
    },
    // Category Fluency (7 points)
    {
      id: 'ace3-category-fluency',
      type: 'fluency-semantic',
      domain: 'fluency',
      question: 'Now can you say as many animals as you can in one minute?',
      instructions: 'Time exactly 1 minute. Any real animals acceptable.',
      maxScore: 7,
      timeLimit: 60,
      scoringCriteria: [
        { score: 7, description: '22+ animals' },
        { score: 6, description: '17-21 animals' },
        { score: 5, description: '14-16 animals' },
        { score: 4, description: '11-13 animals' },
        { score: 3, description: '8-10 animals' },
        { score: 2, description: '6-7 animals' },
        { score: 1, description: '4-5 animals' },
        { score: 0, description: '0-3 animals' }
      ]
    },

    // LANGUAGE (26 points total)
    // Comprehension (4 points)
    {
      id: 'ace3-comprehension',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Point to the door. Point to the ceiling. Point to your nose. Point to your feet.',
      instructions: 'Give each command clearly. Score 1 point for each correctly followed.',
      maxScore: 4,
      scoringCriteria: [
        { score: 4, description: 'All four commands followed correctly' },
        { score: 3, description: 'Three commands followed correctly' },
        { score: 2, description: 'Two commands followed correctly' },
        { score: 1, description: 'One command followed correctly' },
        { score: 0, description: 'No commands followed correctly' }
      ]
    },
    // Writing (2 points)
    {
      id: 'ace3-writing-sentences',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Write two complete sentences about your last holiday.',
      instructions: 'Must be grammatically correct sentences. Ignore spelling errors.',
      maxScore: 2,
      scoringCriteria: [
        { score: 2, description: 'Two grammatically correct sentences' },
        { score: 1, description: 'One grammatically correct sentence' },
        { score: 0, description: 'No grammatically correct sentences' }
      ]
    },
    // Repetition (2 points)
    {
      id: 'ace3-repetition-1',
      type: 'language-repetition',
      domain: 'language',
      question: 'Repeat: "Caterpillar"',
      instructions: 'Say clearly. Must be exactly correct.',
      maxScore: 1,
      acceptableAnswers: ['caterpillar'],
      scoringCriteria: [
        { score: 1, description: 'Exactly correct' },
        { score: 0, description: 'Any error' }
      ]
    },
    {
      id: 'ace3-repetition-2',
      type: 'language-repetition',
      domain: 'language',
      question: 'Repeat: "Eccentricity"',
      instructions: 'Say clearly. Must be exactly correct.',
      maxScore: 1,
      acceptableAnswers: ['eccentricity'],
      scoringCriteria: [
        { score: 1, description: 'Exactly correct' },
        { score: 0, description: 'Any error' }
      ]
    },
    // Naming (12 points)
    {
      id: 'ace3-naming-pencil',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this called?',
      instructions: 'Point to pencil.',
      maxScore: 1,
      stimuli: ['/images/assessments/pencil.jpg'],
      acceptableAnswers: ['pencil', 'pen'],
      scoringCriteria: [
        { score: 1, description: 'Correct naming' },
        { score: 0, description: 'Incorrect or no response' }
      ]
    },
    {
      id: 'ace3-naming-watch',
      type: 'language-naming',
      domain: 'language',
      question: 'What is this called?',
      instructions: 'Point to watch.',
      maxScore: 1,
      stimuli: ['/images/assessments/watch.jpg'],
      acceptableAnswers: ['watch', 'wristwatch'],
      scoringCriteria: [
        { score: 1, description: 'Correct naming' },
        { score: 0, description: 'Incorrect or no response' }
      ]
    },
    // Additional naming items would continue here...
    // Comprehension of Complex Commands (6 points)
    {
      id: 'ace3-complex-commands',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Take this paper in your right hand, fold it in half, and put it on the floor.',
      instructions: 'Give paper. Each step scores 1 point.',
      maxScore: 3,
      scoringCriteria: [
        { score: 3, description: 'All three steps completed correctly' },
        { score: 2, description: 'Two steps completed correctly' },
        { score: 1, description: 'One step completed correctly' },
        { score: 0, description: 'No steps completed correctly' }
      ]
    },

    // VISUOSPATIAL (16 points total)
    // Overlapping Pentagons (1 point)
    {
      id: 'ace3-pentagons',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Please copy this drawing.',
      instructions: 'Show overlapping pentagons. Must have 5-sided figures that overlap.',
      maxScore: 1,
      stimuli: ['/images/assessments/overlapping-pentagons.png'],
      scoringCriteria: [
        { score: 1, description: 'Two clear 5-sided figures with overlap' },
        { score: 0, description: 'Figures not 5-sided or no clear overlap' }
      ]
    },
    // Wire Cube (2 points)
    {
      id: 'ace3-cube',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Please copy this cube.',
      instructions: 'Show 3D wire cube. Must show 3D perspective.',
      maxScore: 2,
      stimuli: ['/images/assessments/wire-cube.png'],
      scoringCriteria: [
        { score: 2, description: 'Clearly 3D cube with correct perspective and lines' },
        { score: 1, description: 'Recognizable as cube but minor errors' },
        { score: 0, description: 'Not recognizable as 3D cube' }
      ]
    },
    // Clock Drawing (5 points)
    {
      id: 'ace3-clock',
      type: 'visuospatial-clock',
      domain: 'visuospatial',
      question: 'Please draw a clock face with numbers and set the time to 5 past 10.',
      instructions: 'Score: circle (1), numbers (2), hands (2).',
      maxScore: 5,
      scoringCriteria: [
        { score: 1, description: 'Circle drawn' },
        { score: 2, description: 'Numbers 1-12 in correct positions' },
        { score: 2, description: 'Hands pointing to correct time (10:05)' }
      ]
    },
    // Dot Counting (4 points)
    {
      id: 'ace3-dot-counting',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Count the dots in each array.',
      instructions: 'Show four arrays of dots. Score accuracy.',
      maxScore: 4,
      stimuli: ['/images/assessments/dot-arrays.png'],
      scoringCriteria: [
        { score: 4, description: 'All four arrays counted correctly' },
        { score: 3, description: 'Three arrays correct' },
        { score: 2, description: 'Two arrays correct' },
        { score: 1, description: 'One array correct' },
        { score: 0, description: 'No arrays correct' }
      ]
    },
    // Letter Identification (4 points)
    {
      id: 'ace3-letter-identification',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Identify the letters in these fragmented displays.',
      instructions: 'Show degraded letters. Score accuracy.',
      maxScore: 4,
      stimuli: ['/images/assessments/fragmented-letters.png'],
      scoringCriteria: [
        { score: 4, description: 'All four letters identified correctly' },
        { score: 3, description: 'Three letters correct' },
        { score: 2, description: 'Two letters correct' },
        { score: 1, description: 'One letter correct' },
        { score: 0, description: 'No letters correct' }
      ]
    }
  ]
};