import { AssessmentInstrument } from '@/types/assessment-instrument';

export const rudasInstrument: AssessmentInstrument = {
  id: 'RUDAS',
  name: 'Rowland Universal Dementia Scale',
  description: 'A culture-fair cognitive screening instrument designed for multicultural populations with minimal education bias.',
  image: '/images/assessments/rudas.jpg',
  estimatedDuration: 10,
  domains: ['memory', 'praxis', 'language', 'judgment', 'visuospatial'],
  maxScore: 30,
  cutoffScores: {
    normal: 23,
    mildImpairment: 18,
    moderateImpairment: 12,
  },
  sensitivity: {
    dementia: 90,
    mci: 80,
  },
  specificity: {
    dementia: 90,
    mci: 85,
  },
  instructions: 'This assessment has been designed to be suitable for people from all cultural backgrounds. Instructions will be given clearly for each task.',
  materials: ['Paper', 'Pencil', 'Body parts for demonstration'],
  benefits: [
    'Culture-fair assessment',
    'Minimal education bias',
    'Quick screening tool',
    'Validated across diverse populations'
  ],
  tips: [
    'Tasks are designed to be culturally neutral',
    'Take your time with each task',
    'Some tasks involve body movements',
    'Don\'t worry about language complexity'
  ],
  isInstrument: true,
  items: [
    // Memory/Registration (6 points)
    {
      id: 'rudas-memory-registration',
      type: 'memory-registration',
      domain: 'memory',
      question: 'I want you to remember these items. I will ask you about them later.',
      instructions: 'Show 4 items (or pictures): key, ball, apple, house. Have patient name each item.',
      maxScore: 4,
      stimuli: ['key', 'ball', 'apple', 'house'],
      scoringCriteria: [
        { score: 4, description: 'All four items named correctly during registration' },
        { score: 3, description: 'Three items named correctly' },
        { score: 2, description: 'Two items named correctly' },
        { score: 1, description: 'One item named correctly' },
        { score: 0, description: 'No items named correctly' }
      ]
    },
    // Body Orientation (3 points)
    {
      id: 'rudas-body-orientation-1',
      type: 'praxis-ideomotor',
      domain: 'praxis',
      question: 'Touch your right ear with your left hand.',
      instructions: 'Demonstrate if necessary. Patient must cross midline.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correctly touches right ear with left hand' },
        { score: 0, description: 'Incorrect movement or uses wrong hand' }
      ]
    },
    {
      id: 'rudas-body-orientation-2',
      type: 'praxis-ideomotor',
      domain: 'praxis',
      question: 'Touch your left knee with your right hand.',
      instructions: 'Patient must cross midline correctly.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correctly touches left knee with right hand' },
        { score: 0, description: 'Incorrect movement or uses wrong hand' }
      ]
    },
    {
      id: 'rudas-body-orientation-3',
      type: 'praxis-ideomotor',
      domain: 'praxis',
      question: 'Point to the ceiling then to the floor.',
      instructions: 'Two-step command. Both parts must be correct.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Points to ceiling then floor in correct sequence' },
        { score: 0, description: 'Incorrect sequence or misses either action' }
      ]
    },
    // Praxis (2 points)
    {
      id: 'rudas-praxis-1',
      type: 'praxis-ideomotor',
      domain: 'praxis',
      question: 'Show me how you would use a comb.',
      instructions: 'Patient mimes combing hair. No actual comb provided.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correctly mimes combing motion' },
        { score: 0, description: 'Incorrect or no recognizable combing motion' }
      ]
    },
    {
      id: 'rudas-praxis-2',
      type: 'praxis-ideomotor',
      domain: 'praxis',
      question: 'Show me how you would use a toothbrush.',
      instructions: 'Patient mimes brushing teeth. No actual toothbrush provided.',
      maxScore: 1,
      scoringCriteria: [
        { score: 1, description: 'Correctly mimes tooth brushing motion' },
        { score: 0, description: 'Incorrect or no recognizable brushing motion' }
      ]
    },
    // Visuospatial Drawing (3 points)
    {
      id: 'rudas-drawing-cube',
      type: 'visuospatial-drawing',
      domain: 'visuospatial',
      question: 'Copy this drawing of a cube.',
      instructions: 'Show 3D cube drawing. Must show 3D perspective.',
      maxScore: 3,
      stimuli: ['/images/assessments/rudas-cube.png'],
      scoringCriteria: [
        { score: 3, description: 'Excellent 3D representation with all elements correct' },
        { score: 2, description: 'Good 3D cube with minor imperfections' },
        { score: 1, description: 'Recognizable as cube but poor 3D representation' },
        { score: 0, description: 'Not recognizable as a 3D cube' }
      ]
    },
    // Judgment (4 points)
    {
      id: 'rudas-judgment-1',
      type: 'judgment-problem-solving',
      domain: 'judgment',
      question: 'What would you do if you found a stamped, addressed envelope on the street?',
      instructions: 'Look for practical, socially appropriate response.',
      maxScore: 2,
      acceptableAnswers: ['mail it', 'post it', 'put in mailbox', 'take to post office'],
      scoringCriteria: [
        { score: 2, description: 'Excellent response showing good judgment' },
        { score: 1, description: 'Adequate response with minor issues' },
        { score: 0, description: 'Poor judgment or inappropriate response' }
      ]
    },
    {
      id: 'rudas-judgment-2',
      type: 'judgment-problem-solving',
      domain: 'judgment',
      question: 'What would you do if you were in a shopping center and got lost?',
      instructions: 'Look for practical, safe response.',
      maxScore: 2,
      acceptableAnswers: ['ask for help', 'find information desk', 'ask security', 'call someone'],
      scoringCriteria: [
        { score: 2, description: 'Excellent practical response' },
        { score: 1, description: 'Adequate response with minor concerns' },
        { score: 0, description: 'Poor or potentially unsafe response' }
      ]
    },
    // Language (2 points)
    {
      id: 'rudas-language-generation',
      type: 'language-comprehension',
      domain: 'language',
      question: 'Tell me the names of as many different animals as you can in one minute.',
      instructions: 'Time for exactly 60 seconds. Any real animals count.',
      maxScore: 2,
      timeLimit: 60,
      scoringCriteria: [
        { score: 2, description: '10 or more animals named' },
        { score: 1, description: '5-9 animals named' },
        { score: 0, description: 'Fewer than 5 animals named' }
      ]
    },
    // Memory Recall (6 points)
    {
      id: 'rudas-memory-recall-immediate',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Can you tell me the items I showed you earlier?',
      instructions: 'Immediate recall of the 4 items. No cues given.',
      maxScore: 4,
      acceptableAnswers: ['key', 'ball', 'apple', 'house'],
      scoringCriteria: [
        { score: 4, description: 'All four items recalled correctly' },
        { score: 3, description: 'Three items recalled correctly' },
        { score: 2, description: 'Two items recalled correctly' },
        { score: 1, description: 'One item recalled correctly' },
        { score: 0, description: 'No items recalled correctly' }
      ]
    },
    {
      id: 'rudas-memory-recall-delayed',
      type: 'memory-recall',
      domain: 'memory',
      question: 'Now, after doing other tasks, can you still remember those items I showed you?',
      instructions: 'Delayed recall after completing other tasks. Test at end.',
      maxScore: 2,
      acceptableAnswers: ['key', 'ball', 'apple', 'house'],
      scoringCriteria: [
        { score: 2, description: 'Recalls 3-4 items correctly' },
        { score: 1, description: 'Recalls 1-2 items correctly' },
        { score: 0, description: 'Cannot recall any items' }
      ]
    }
  ]
};