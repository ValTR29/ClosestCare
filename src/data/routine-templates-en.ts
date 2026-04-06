/**
 * Pre-built Routine Templates - English
 * Expert-designed exercise routines for various needs
 */

import {RoutineDifficulty} from '@/types/custom-routine'

export type RoutineCategory =
  | 'flexibility'
  | 'strength'
  | 'balance'
  | 'cardio'
  | 'mobility'
  | 'rehabilitation'

export interface RoutineTemplate {
  id: string
  name: string
  description: string
  category: RoutineCategory
  difficulty: RoutineDifficulty
  duration: number
  exercises: Array<{
    activityId: number
    duration?: number
    sets?: number
    repetitions?: number
    restBetweenSets?: number
    notes?: string
  }>
  tags: string[]
  benefits: string[]
  recommendations: string[]
}

export const ROUTINE_TEMPLATES_EN: RoutineTemplate[] = [
  // Flexibility & Mobility
  {
    id: 'morning-mobility',
    name: 'Morning Mobility Routine',
    description: 'Gentle stretches to start your day feeling refreshed and energized',
    category: 'mobility',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Focus on neck and shoulder rolls' },
      { activityId: 3, duration: 5, notes: 'Gentle seated stretches' },
      { activityId: 5, duration: 5, notes: 'Light leg stretches' },
    ],
    tags: ['morning', 'seated', 'low-impact'],
    benefits: [
      'Improves flexibility',
      'Reduces morning stiffness',
      'Gentle wake-up for joints',
      'Can be done in bed or chair',
    ],
    recommendations: [
      'Best done first thing in the morning',
      'Can be performed seated or lying down',
      'Perfect for those with limited mobility',
    ],
  },

  {
    id: 'full-body-stretch',
    name: 'Full Body Stretch',
    description: 'Comprehensive stretching routine for flexibility and relaxation',
    category: 'flexibility',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Upper body stretches' },
      { activityId: 3, duration: 5, notes: 'Core and back stretches' },
      { activityId: 5, duration: 5, notes: 'Lower body stretches' },
      { activityId: 7, duration: 5, notes: 'Cool down and relaxation' },
    ],
    tags: ['flexibility', 'relaxation', 'recovery'],
    benefits: [
      'Increases range of motion',
      'Reduces muscle tension',
      'Promotes relaxation',
      'Improves posture',
    ],
    recommendations: [
      'Great after a workout or before bed',
      'Hold each stretch for 15-30 seconds',
      'Breathe deeply throughout',
    ],
  },

  // Balance & Stability
  {
    id: 'balance-basics',
    name: 'Balance Fundamentals',
    description: 'Essential balance exercises to improve stability and prevent falls',
    category: 'balance',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 10, restBetweenSets: 30, notes: 'Use chair for support' },
      { activityId: 4, sets: 2, repetitions: 8, restBetweenSets: 45, notes: 'Stand near wall' },
      { activityId: 6, duration: 5, notes: 'Heel-to-toe walking' },
    ],
    tags: ['balance', 'fall-prevention', 'safety'],
    benefits: [
      'Reduces fall risk',
      'Improves coordination',
      'Builds confidence in movement',
      'Strengthens stabilizer muscles',
    ],
    recommendations: [
      'Always have a chair or wall nearby for support',
      'Practice daily for best results',
      'Progress slowly and safely',
    ],
  },

  {
    id: 'advanced-balance',
    name: 'Advanced Balance Challenge',
    description: 'Challenging balance exercises for experienced practitioners',
    category: 'balance',
    difficulty: 'advanced',
    duration: 25,
    exercises: [
      { activityId: 2, sets: 4, repetitions: 12, restBetweenSets: 30, notes: 'Single leg stance with eyes closed' },
      { activityId: 4, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Dynamic balance movements' },
      { activityId: 6, sets: 3, repetitions: 15, restBetweenSets: 60, notes: 'Advanced coordination' },
      { activityId: 8, duration: 5, notes: 'Balance beam walking' },
    ],
    tags: ['balance', 'advanced', 'coordination'],
    benefits: [
      'Challenges proprioception',
      'Improves athletic performance',
      'Enhances body awareness',
      'Builds advanced stability',
    ],
    recommendations: [
      'Only for those confident in basic balance',
      'Clear space of obstacles',
      'Practice with supervision if needed',
    ],
  },

  // Strength Training
  {
    id: 'gentle-strength',
    name: 'Gentle Strength Builder',
    description: 'Low-impact strength exercises perfect for beginners',
    category: 'strength',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 2, sets: 2, repetitions: 8, restBetweenSets: 60, notes: 'Seated arm raises' },
      { activityId: 4, sets: 2, repetitions: 10, restBetweenSets: 60, notes: 'Wall push-ups' },
      { activityId: 6, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Seated leg lifts' },
    ],
    tags: ['strength', 'beginner', 'low-impact'],
    benefits: [
      'Builds functional strength',
      'Improves daily activities',
      'Increases bone density',
      'Boosts metabolism',
    ],
    recommendations: [
      'Start with body weight only',
      'Add light weights as you progress',
      'Focus on controlled movements',
    ],
  },

  {
    id: 'chair-strength',
    name: 'Chair-Based Strength',
    description: 'Complete strength workout using only a chair for support',
    category: 'strength',
    difficulty: 'beginner',
    duration: 25,
    exercises: [
      { activityId: 1, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Seated arm exercises' },
      { activityId: 2, sets: 3, repetitions: 8, restBetweenSets: 60, notes: 'Chair squats' },
      { activityId: 3, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Seated core work' },
      { activityId: 4, sets: 2, repetitions: 10, restBetweenSets: 60, notes: 'Leg extensions' },
    ],
    tags: ['strength', 'seated', 'chair-based', 'arthritis-friendly'],
    benefits: [
      'Completely seated workout',
      'Safe for limited mobility',
      'Builds strength without stress on joints',
      'Improves posture',
    ],
    recommendations: [
      'Use a sturdy chair without wheels',
      'Keep movements controlled',
      'Excellent for arthritis management',
    ],
  },

  {
    id: 'resistance-training',
    name: 'Resistance Band Workout',
    description: 'Full-body strength training with resistance bands',
    category: 'strength',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 12, restBetweenSets: 45, notes: 'Band chest press' },
      { activityId: 4, sets: 3, repetitions: 10, restBetweenSets: 60, notes: 'Band rows' },
      { activityId: 6, sets: 3, repetitions: 12, restBetweenSets: 45, notes: 'Band squats' },
      { activityId: 8, sets: 2, repetitions: 15, restBetweenSets: 45, notes: 'Band bicep curls' },
    ],
    tags: ['strength', 'resistance-bands', 'full-body'],
    benefits: [
      'Versatile resistance training',
      'Portable and affordable',
      'Joint-friendly strength building',
      'Progressive resistance',
    ],
    recommendations: [
      'Start with lighter resistance',
      'Ensure bands are in good condition',
      'Control the movement in both directions',
    ],
  },

  // Cardio & Endurance
  {
    id: 'low-impact-cardio',
    name: 'Low-Impact Cardio',
    description: 'Heart-healthy cardio without stress on joints',
    category: 'cardio',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 5, duration: 5, notes: 'Gentle marching in place' },
      { activityId: 7, duration: 5, notes: 'Seated cardio movements' },
      { activityId: 9, duration: 5, notes: 'Side steps' },
      { activityId: 11, duration: 5, notes: 'Cool down walking' },
    ],
    tags: ['cardio', 'low-impact', 'heart-health'],
    benefits: [
      'Improves cardiovascular health',
      'Burns calories gently',
      'Increases endurance',
      'No jumping or high-impact',
    ],
    recommendations: [
      'Maintain conversational pace',
      'Monitor heart rate',
      'Stay hydrated',
    ],
  },

  {
    id: 'walking-intervals',
    name: 'Walking Intervals',
    description: 'Interval-based walking routine to boost fitness',
    category: 'cardio',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 5, duration: 5, notes: 'Warm-up: Easy pace' },
      { activityId: 7, duration: 15, notes: 'Intervals: 2 min moderate, 1 min brisk' },
      { activityId: 9, duration: 5, notes: 'Recovery: Easy pace' },
      { activityId: 11, duration: 5, notes: 'Cool down and stretch' },
    ],
    tags: ['cardio', 'walking', 'intervals', 'outdoor'],
    benefits: [
      'Boosts metabolism',
      'Improves cardiovascular fitness',
      'Time-efficient workout',
      'Can be done anywhere',
    ],
    recommendations: [
      'Use perceived exertion to gauge intensity',
      'Wear comfortable walking shoes',
      'Can be done indoors or outdoors',
    ],
  },

  // Rehabilitation & Recovery
  {
    id: 'post-surgery-gentle',
    name: 'Post-Surgery Recovery',
    description: 'Gentle movements to aid recovery after surgery (with doctor approval)',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Very gentle range of motion' },
      { activityId: 3, duration: 5, notes: 'Breathing exercises' },
      { activityId: 5, duration: 5, notes: 'Light ankle/wrist circles' },
    ],
    tags: ['rehabilitation', 'recovery', 'gentle', 'medical'],
    benefits: [
      'Prevents stiffness',
      'Maintains circulation',
      'Aids healing process',
      'Gentle reintroduction to movement',
    ],
    recommendations: [
      'ALWAYS get doctor approval first',
      'Stop if you experience pain',
      'Progress very slowly',
      'Follow medical guidelines',
    ],
  },

  {
    id: 'arthritis-friendly',
    name: 'Arthritis-Friendly Movement',
    description: 'Joint-friendly exercises designed for arthritis management',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Gentle joint mobilization' },
      { activityId: 3, sets: 2, repetitions: 8, restBetweenSets: 60, notes: 'Range of motion exercises' },
      { activityId: 5, duration: 5, notes: 'Water-based movements (if able)' },
      { activityId: 7, duration: 5, notes: 'Gentle stretching' },
    ],
    tags: ['arthritis', 'joint-health', 'low-impact', 'medical'],
    benefits: [
      'Reduces joint stiffness',
      'Maintains mobility',
      'Manages pain naturally',
      'Improves quality of life',
    ],
    recommendations: [
      'Best done when joints are warmest (mid-morning)',
      'Never force through sharp pain',
      'Consistency is key',
      'Warm compress before can help',
    ],
  },

  // Specialized Routines
  {
    id: 'fall-prevention',
    name: 'Fall Prevention Program',
    description: 'Comprehensive routine focused on preventing falls',
    category: 'balance',
    difficulty: 'intermediate',
    duration: 30,
    exercises: [
      { activityId: 2, sets: 3, repetitions: 10, restBetweenSets: 45, notes: 'Leg strengthening' },
      { activityId: 4, sets: 3, repetitions: 8, restBetweenSets: 60, notes: 'Balance drills' },
      { activityId: 6, duration: 10, notes: 'Gait training' },
      { activityId: 8, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Core stability' },
    ],
    tags: ['fall-prevention', 'balance', 'safety', 'strength'],
    benefits: [
      'Significantly reduces fall risk',
      'Builds confidence',
      'Improves reaction time',
      'Strengthens key muscle groups',
    ],
    recommendations: [
      'Clear area of trip hazards',
      'Have support nearby',
      'Practice 3-4 times per week',
      'Combine with vision and hearing checks',
    ],
  },

  {
    id: 'posture-perfect',
    name: 'Posture Perfect',
    description: 'Exercises to improve posture and reduce back pain',
    category: 'rehabilitation',
    difficulty: 'beginner',
    duration: 20,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Shoulder blade squeezes' },
      { activityId: 3, sets: 2, repetitions: 10, restBetweenSets: 45, notes: 'Core engagement' },
      { activityId: 5, duration: 5, notes: 'Hip flexor stretches' },
      { activityId: 7, sets: 2, repetitions: 12, restBetweenSets: 45, notes: 'Back extensions' },
    ],
    tags: ['posture', 'back-pain', 'core', 'alignment'],
    benefits: [
      'Reduces back and neck pain',
      'Improves spinal alignment',
      'Increases body awareness',
      'Enhances breathing',
    ],
    recommendations: [
      'Practice daily for best results',
      'Be mindful of posture throughout day',
      'Combine with ergonomic adjustments',
    ],
  },

  {
    id: 'bedtime-relaxation',
    name: 'Bedtime Relaxation',
    description: 'Calming stretches and breathing to prepare for sleep',
    category: 'flexibility',
    difficulty: 'beginner',
    duration: 15,
    exercises: [
      { activityId: 1, duration: 5, notes: 'Gentle neck and shoulder release' },
      { activityId: 3, duration: 5, notes: 'Lying spinal twists' },
      { activityId: 5, duration: 5, notes: 'Deep breathing and progressive relaxation' },
    ],
    tags: ['relaxation', 'sleep', 'stress-relief', 'bedtime'],
    benefits: [
      'Promotes better sleep',
      'Reduces stress and anxiety',
      'Releases muscle tension',
      'Calms the nervous system',
    ],
    recommendations: [
      'Do in bed or on a mat',
      'Dim lights and reduce stimulation',
      'Focus on deep, slow breathing',
      'Can be done in pajamas',
    ],
  },

  {
    id: 'desk-break',
    name: 'Desk Break Energizer',
    description: 'Quick exercises to combat sitting and boost energy',
    category: 'mobility',
    difficulty: 'beginner',
    duration: 10,
    exercises: [
      { activityId: 1, duration: 3, notes: 'Neck and shoulder rolls' },
      { activityId: 3, duration: 3, notes: 'Seated spinal twists' },
      { activityId: 5, duration: 2, notes: 'Ankle circles and wrist stretches' },
      { activityId: 7, duration: 2, notes: 'Standing and light walking' },
    ],
    tags: ['desk-work', 'quick', 'energy', 'office'],
    benefits: [
      'Combats sitting fatigue',
      'Improves circulation',
      'Boosts mental clarity',
      'Reduces musculoskeletal strain',
    ],
    recommendations: [
      'Do every 1-2 hours',
      'Can be done at your desk',
      'Set a reminder',
      'Perfect for office workers',
    ],
  },
]

export const ROUTINE_CATEGORIES_EN = [
  { value: 'flexibility', label: 'Flexibility', icon: 'Zap' },
  { value: 'strength', label: 'Strength', icon: 'Dumbbell' },
  { value: 'balance', label: 'Balance', icon: 'Scale' },
  { value: 'cardio', label: 'Cardio', icon: 'Heart' },
  { value: 'mobility', label: 'Mobility', icon: 'RotateCw' },
  { value: 'rehabilitation', label: 'Rehabilitation', icon: 'Cross' },
] as const
