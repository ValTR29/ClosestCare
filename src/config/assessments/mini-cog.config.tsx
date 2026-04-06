import { AssessmentConfig, AssessmentInterpretation } from '@/components/assessments/shared/types'
import { MiniCogResult } from '@/components/assessments/mini-cog/types'

export const miniCogAssessmentConfig: AssessmentConfig<MiniCogResult> = {
  name: 'Mini-Cog',
  translationKey: 'assessments.miniCog',

  getInterpretation: (result: MiniCogResult): AssessmentInterpretation => {
    const score = result.totalScore

    if (score >= 3) {
      return {
        level: 'negativeScreen',
        title: 'Negative Screen',
        description: 'Your performance suggests normal cognitive function',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your screening results are negative for cognitive impairment',
          'Performance indicates normal cognitive function',
          'Continue engaging in mentally stimulating activities',
          'Regular monitoring is still recommended'
        ]
      }
    } else {
      return {
        level: 'positiveScreen',
        title: 'Positive Screen',
        description: 'Your results suggest possible cognitive impairment',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your screening results are positive for cognitive impairment',
          'Strongly recommend comprehensive evaluation by healthcare professional',
          'Further testing needed to determine nature and extent',
          'Early detection allows for timely intervention',
          'Discuss results with your physician or neurologist'
        ]
      }
    }
  },

  getScoreBreakdown: (result: MiniCogResult) => {
    return [
      {
        label: 'Word Registration',
        score: result.sections.registration,
        maxScore: 0,
        description: '3 words to remember'
      },
      {
        label: 'Clock Drawing',
        score: result.sections.clockDrawing,
        maxScore: 2,
        description: 'Draw clock showing 11:10'
      },
      {
        label: 'Word Recall',
        score: result.sections.recall,
        maxScore: 3,
        description: 'Recall the 3 words'
      }
    ]
  },

  importantNotice: `The Mini-Cog is a brief screening tool for cognitive impairment.
    These results should be interpreted by a qualified healthcare professional.
    A positive screen does not diagnose dementia but indicates need for further evaluation.
    The Mini-Cog has high sensitivity and specificity for detecting cognitive impairment.`
}
