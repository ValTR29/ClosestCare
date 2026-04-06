import { AssessmentConfig, AssessmentInterpretation } from '@/components/assessments/shared/types'
import { MMSEResult } from '@/components/assessments/mmse/types'

export const mmseAssessmentConfig: AssessmentConfig<MMSEResult> = {
  name: 'Mini-Mental State Examination (MMSE)',
  translationKey: 'assessments.mmse',

  getInterpretation: (result: MMSEResult): AssessmentInterpretation => {
    const score = result.totalScore

    if (score >= 24) {
      return {
        level: 'normal',
        title: 'Normal Cognitive Function',
        description: 'Score within expected range for normal cognitive function',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your cognitive function appears normal',
          'Continue regular cognitive activities',
          'Maintain healthy lifestyle habits',
          'Monitor for any changes over time'
        ]
      }
    } else if (score >= 18) {
      return {
        level: 'mild-impairment',
        title: 'Mild Cognitive Impairment',
        description: 'Mild cognitive impairment detected - additional evaluation recommended',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Results suggest mild cognitive impairment',
          'Consult with healthcare professional for comprehensive assessment',
          'Engage in cognitive stimulation activities',
          'Monitor changes in cognitive function',
          'Consider lifestyle modifications'
        ]
      }
    } else if (score >= 10) {
      return {
        level: 'moderate-impairment',
        title: 'Moderate Cognitive Impairment',
        description: 'Moderate cognitive impairment detected - further evaluation strongly recommended',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Results indicate moderate cognitive impairment',
          'Seek immediate consultation with healthcare professional',
          'Consider comprehensive neuropsychological assessment',
          'Discuss treatment and support options',
          'Family involvement recommended'
        ]
      }
    } else {
      return {
        level: 'severe-impairment',
        title: 'Severe Cognitive Impairment',
        description: 'Severe cognitive impairment detected - professional evaluation necessary',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Results indicate severe cognitive impairment',
          'Urgent consultation with healthcare professional required',
          'Comprehensive medical evaluation needed',
          'Explore treatment and care options with medical team',
          'Caregiver support essential'
        ]
      }
    }
  },

  getScoreBreakdown: (result: MMSEResult) => {
    return [
      {
        label: 'Orientation',
        score: result.sections.orientation,
        maxScore: 10,
        description: 'Time and place awareness'
      },
      {
        label: 'Registration',
        score: result.sections.registration,
        maxScore: 3,
        description: 'Immediate word recall'
      },
      {
        label: 'Attention & Calculation',
        score: result.sections.attention,
        maxScore: 5,
        description: 'Mental arithmetic or spelling'
      },
      {
        label: 'Recall',
        score: result.sections.recall,
        maxScore: 3,
        description: 'Delayed word recall'
      },
      {
        label: 'Language',
        score: result.sections.language,
        maxScore: 8,
        description: 'Naming, repetition, commands'
      },
      {
        label: 'Visuospatial',
        score: result.sections.visuospatial,
        maxScore: 1,
        description: 'Copy interlocking pentagons'
      }
    ]
  },

  importantNotice: `The Mini-Mental State Examination (MMSE) is a widely used screening tool for cognitive impairment.
    These results should be interpreted by a qualified healthcare professional.
    Scores can be affected by age, education level, and cultural factors.
    The MMSE is not diagnostic but indicates need for further evaluation when scores are low.`
}
