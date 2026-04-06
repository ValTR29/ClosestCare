// Core Cognitive Screening Tests
export type CoreAssessmentType = 'MMSE' | 'MoCA' | 'ACE-III' | 'RUDAS' | 'Qmci' | 'Mini-Cog' | 'Self-Screen';

// Memory Assessment Tests
export type MemoryAssessmentType = 'HVLT-R' | 'RAVLT' | 'BVMT-R' | 'Logical-Memory' | 'Rey-Osterrieth';

// Attention & Executive Function Tests
export type AttentionExecutiveAssessmentType = 'Digit-Span' | 'Trail-Making' | 'SDMT' | 'Stroop' | 'CPT' | 'Verbal-Fluency' | 'FAB' | 'Clock-Drawing' | 'WCST' | 'Tower-of-London';

// Visuospatial & Reasoning Tests
export type VisuospatialAssessmentType = 'Figure-Copying' | 'Line-Orientation' | 'Block-Design' | 'Matrix-Reasoning' | 'Visuospatial-Battery';

// Language Assessment Tests
export type LanguageAssessmentType = 'Boston-Naming' | 'Token-Test' | 'Language-Battery';

// Motor Function Assessment Tests
export type MotorAssessmentType = 'Finger-Tapping' | 'Grooved-Pegboard' | 'Motor-Battery';

// Social Cognition Assessment Tests
export type SocialCognitionAssessmentType = 'Theory-of-Mind' | 'Emotion-Recognition' | 'Social-Cognition-Battery';

// Combined Assessment Type
export type AssessmentType =
  | CoreAssessmentType
  | MemoryAssessmentType
  | AttentionExecutiveAssessmentType
  | VisuospatialAssessmentType
  | LanguageAssessmentType
  | MotorAssessmentType
  | SocialCognitionAssessmentType;

export type AssessmentDomain =
  | 'orientation'
  | 'memory'
  | 'attention'
  | 'language'
  | 'visuospatial'
  | 'executive'
  | 'praxis'
  | 'judgment'
  | 'abstraction'
  | 'fluency'
  | 'construction'
  | 'perception'
  | 'reasoning'
  | 'processing-speed'
  | 'motor'
  | 'social-cognition'
  | 'theory-of-mind'
  | 'emotion-recognition'
  | 'verbal-learning'
  | 'visual-learning'
  | 'working-memory'
  | 'inhibitory-control'
  | 'cognitive-flexibility'
  | 'planning'
  | 'spatial-reasoning'
  | 'fluid-intelligence';

// Core Cognitive Item Types
export type CoreItemType =
  | 'orientation-time'
  | 'orientation-place'
  | 'memory-registration'
  | 'memory-recall'
  | 'attention-calculation'
  | 'attention-digit-span'
  | 'language-naming'
  | 'language-repetition'
  | 'language-comprehension'
  | 'visuospatial-drawing'
  | 'visuospatial-clock'
  | 'executive-trail-making'
  | 'executive-cube-copying'
  | 'fluency-semantic'
  | 'fluency-phonemic'
  | 'praxis-ideomotor'
  | 'judgment-problem-solving'
  | 'abstraction-similarities';

// Visuospatial & Construction Item Types
export type VisuospatialItemType =
  | 'figure-copying-pentagon'
  | 'figure-copying-cube'
  | 'figure-copying-complex'
  | 'line-orientation-matching'
  | 'block-design-construction'
  | 'matrix-reasoning-pattern';

// Memory Assessment Item Types
export type MemoryItemType =
  | 'verbal-learning-trial'
  | 'verbal-learning-recall'
  | 'verbal-learning-recognition'
  | 'visual-memory-trial'
  | 'visual-memory-recall'
  | 'visual-memory-copy'
  | 'story-memory-immediate'
  | 'story-memory-delayed';

// Attention & Executive Item Types
export type AttentionExecutiveItemType =
  | 'digit-span-forward'
  | 'digit-span-backward'
  | 'trail-making-a'
  | 'trail-making-b'
  | 'symbol-digit-coding'
  | 'stroop-word'
  | 'stroop-color'
  | 'stroop-interference'
  | 'continuous-performance-task'
  | 'verbal-fluency-phonemic'
  | 'verbal-fluency-semantic'
  | 'frontal-assessment-conceptualization'
  | 'frontal-assessment-flexibility'
  | 'frontal-assessment-programming'
  | 'frontal-assessment-inhibition'
  | 'wisconsin-card-sorting'
  | 'tower-of-london-planning';

// Language Assessment Item Types
export type LanguageItemType =
  | 'boston-naming-confrontation'
  | 'token-test-comprehension';

// Motor Function Item Types
export type MotorItemType =
  | 'finger-tapping-dominant'
  | 'finger-tapping-nondominant'
  | 'grooved-pegboard-dominant'
  | 'grooved-pegboard-nondominant';

// Social Cognition Item Types
export type SocialCognitionItemType =
  | 'theory-of-mind-false-belief'
  | 'theory-of-mind-advanced'
  | 'emotion-recognition-basic'
  | 'emotion-recognition-complex';

// Combined Item Type
export type ItemType =
  | CoreItemType
  | VisuospatialItemType
  | MemoryItemType
  | AttentionExecutiveItemType
  | LanguageItemType
  | MotorItemType
  | SocialCognitionItemType;

export interface AssessmentItem {
  id: string;
  type: ItemType;
  domain: AssessmentDomain;
  question: string;
  instructions: string;
  maxScore: number;
  timeLimit?: number; // in seconds
  stimuli?: string[]; // images, words, etc.
  acceptableAnswers?: string[]; // for text-based responses
  scoringCriteria: ScoringCriterion[];
}

export interface ScoringCriterion {
  score: number;
  description: string;
  examples?: string[];
}

export interface AssessmentResponse {
  itemId: string;
  response: string | number | boolean | string[];
  score: number;
  timeSpent: number; // in seconds
  timestamp: Date;
}

export interface AssessmentSession {
  id: string;
  type: AssessmentType;
  startTime: Date;
  endTime?: Date;
  responses: AssessmentResponse[];
  totalScore: number;
  maxPossibleScore: number;
  domainScores: Record<AssessmentDomain, { score: number; maxScore: number }>;
  interpretation?: AssessmentInterpretation;
  userId?: string;
}

export interface AssessmentInterpretation {
  level: 'normal' | 'mild-impairment' | 'moderate-impairment' | 'severe-impairment';
  cutoffScore: number;
  sensitivity: number;
  specificity: number;
  description: string;
  recommendations: string[];
}

export interface AssessmentInstrument {
  id: AssessmentType;
  name: string;
  description: string;
  image: string;
  estimatedDuration: number; // in minutes
  domains: AssessmentDomain[];
  items: AssessmentItem[];
  maxScore: number;
  cutoffScores: {
    normal: number;
    mildImpairment: number;
    moderateImpairment: number;
  };
  sensitivity: {
    dementia: number;
    mci: number;
  };
  specificity: {
    dementia: number;
    mci: number;
  };
  instructions: string;
  materials: string[];
  benefits: string[];
  tips: string[];
  isInstrument: true; // Tag to differentiate from regular games
}

// Visuospatial Assessment Result Interfaces
export interface FigureCopyingResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  tasks: Array<{
    taskType: 'pentagon' | 'cube' | 'complex' | 'rey-osterrieth';
    score: number;
    maxScore: number;
    timeSpent: number;
    analysis: {
      accuracy: number;
      completeness: number;
      planning: number;
      symmetry: number;
    };
  }>;
  interpretation: string;
  recommendations: string[];
}

export interface LineOrientationResult {
  totalScore: number;
  score: number;
  maxScore: number;
  percentage: number;
  trials: Array<{
    trialNumber: number;
    targetAngle: number;
    selectedAngles: number[];
    correct: boolean;
    responseTime: number;
  }>;
  errorAnalysis: {
    clockwiseBias: number;
    counterclockwiseBias: number;
    adjacentErrors: number;
    randomErrors: number;
  };
  interpretation: string;
  recommendations: string[];
}

export interface BlockDesignResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  patterns: Array<{
    patternId: string;
    completed: boolean;
    score: number;
    maxScore: number;
    completionTime: number;
    timeBonus: number;
    userGrid: string[][];
  }>;
  componentScores: {
    spatialAbility: number;
    processingSpeed: number;
    construction: number;
  };
  interpretation: string;
  recommendations: string[];
}

export interface MatrixReasoningResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  patterns: Array<{
    patternId: string;
    selectedAnswer: number;
    correct: boolean;
    responseTime: number;
    rule: string;
  }>;
  interpretation: string;
  recommendations: string[];
}

export interface VisuospatialBatteryResult {
  overallScore: number;
  maxPossibleScore: number;
  overallPercentage: number;
  testResults: {
    [testName: string]: {
      totalScore: number;
      percentage: number;
      totalTime?: number;
    };
  };
  domainScores: {
    construction: number;
    perception: number;
    reasoning: number;
    spatial: number;
  };
  cognitiveProfile: {
    strengths: string[];
    weaknesses: string[];
  };
  interpretation: string;
  recommendations: string[];
}

// Language Assessment Result Interfaces
export interface BostonNamingResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  items: Array<{
    itemId: string;
    response: string;
    correct: boolean;
    responseTime: number;
    cueLevel: 'spontaneous' | 'semantic' | 'phonemic';
  }>;
  interpretation: string;
  recommendations: string[];
}

export interface TokenTestResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  sections: Array<{
    section: string;
    score: number;
    maxScore: number;
    commands: Array<{
      command: string;
      correct: boolean;
      responseTime: number;
    }>;
  }>;
  interpretation: string;
  recommendations: string[];
}

// Motor Function Assessment Result Interfaces
export interface FingerTappingResult {
  dominantHand: {
    totalTaps: number;
    averageFrequency: number;
    trials: number[];
  };
  nonDominantHand: {
    totalTaps: number;
    averageFrequency: number;
    trials: number[];
  };
  lateralityIndex: number;
  interpretation: string;
  recommendations: string[];
}

export interface GroovedPegboardResult {
  dominantHand: {
    completionTime: number;
    errors: number;
    percentile: number;
  };
  nonDominantHand: {
    completionTime: number;
    errors: number;
    percentile: number;
  };
  interpretation: string;
  recommendations: string[];
}

// Social Cognition Assessment Result Interfaces
export interface TheoryOfMindResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  tasks: Array<{
    taskType: 'false-belief' | 'advanced-tom';
    score: number;
    maxScore: number;
    responseTime: number;
  }>;
  interpretation: string;
  recommendations: string[];
}

export interface EmotionRecognitionResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  emotions: {
    basic: Array<{
      emotion: string;
      correct: boolean;
      responseTime: number;
    }>;
    complex: Array<{
      emotion: string;
      correct: boolean;
      responseTime: number;
    }>;
  };
  interpretation: string;
  recommendations: string[];
}

// Combined Assessment Result Type
export type AssessmentResult =
  | FigureCopyingResult
  | LineOrientationResult
  | BlockDesignResult
  | MatrixReasoningResult
  | VisuospatialBatteryResult
  | BostonNamingResult
  | TokenTestResult
  | FingerTappingResult
  | GroovedPegboardResult
  | TheoryOfMindResult
  | EmotionRecognitionResult;

export type CognitiveActivityWithInstrument = {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: number;
  difficulty: string;
  cognitiveAreas: string[];
  materials: string[];
  steps: string[];
  benefits: string[];
  tips: string[];
  instructions: string[];
  videoUrl?: string;
  gameType?: string;
  gameUrl?: string;
  isInstrument?: boolean; // Tag for assessment instruments
  instrumentType?: AssessmentType;
};