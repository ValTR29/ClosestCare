import {AssessmentConfig, AssessmentInterpretation} from '@/components/assessments/shared/types'
import {MoCAResult} from '@/components/assessments/moca/types'

const MOCA_SECTION_INFO: Record<keyof MoCAResult['sections'], { label: string; maxScore: number; description: string }> = {
  visuospatial: {
    label: 'Visuospatial / Executive',
    maxScore: 5,
    description: 'Trail making, cube copy, and clock drawing tasks'
  },
  naming: {
    label: 'Naming',
    maxScore: 3,
    description: 'Animal naming to assess language and semantic memory'
  },
  memory: {
    label: 'Memory',
    maxScore: 5,
    description: 'Immediate recall of a word list across trials'
  },
  attention: {
    label: 'Attention',
    maxScore: 6,
    description: 'Digit span, vigilance, and serial subtraction tasks'
  },
  language: {
    label: 'Language',
    maxScore: 3,
    description: 'Sentence repetition and verbal fluency exercises'
  },
  abstraction: {
    label: 'Abstraction',
    maxScore: 2,
    description: 'Similarities reasoning questions'
  },
  delayedRecall: {
    label: 'Delayed Recall',
    maxScore: 5,
    description: 'Recall of the earlier presented word list without cues'
  },
  orientation: {
    label: 'Orientation',
    maxScore: 6,
    description: 'Awareness of date, place, and time'
  }
}

export const mocaAssessmentConfig: AssessmentConfig<MoCAResult> = {
  name: 'Montreal Cognitive Assessment (MoCA)',
  translationKey: 'assessments.moca',

  getInterpretation: (result: MoCAResult): AssessmentInterpretation => {
    const score = result.totalScore

    if (score >= 26) {
      return {
        level: 'normal',
        title: 'Normal Cognitive Function',
        description: 'Your cognitive function appears to be within normal range',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your cognitive function appears to be within normal range',
          'Continue engaging in mentally stimulating activities',
          'Maintain a healthy lifestyle with regular exercise and balanced diet',
          'Regular cognitive assessments can help track changes over time'
        ]
      }
    } else if (score >= 18) {
      return {
        level: 'mild-impairment',
        title: 'Mild Cognitive Impairment',
        description: 'Your results suggest possible mild cognitive impairment',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your results suggest possible mild cognitive impairment',
          'Consider scheduling a comprehensive evaluation with a healthcare professional',
          'Engage in regular cognitive training and mental exercises',
          'Monitor changes in memory or thinking abilities',
          'Discuss results with your doctor for personalized recommendations'
        ]
      }
    } else {
      return {
        level: 'significant-impairment',
        title: 'Significant Cognitive Concerns',
        description: 'Your results indicate significant cognitive concerns',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Your results indicate significant cognitive concerns',
          'Strongly recommend scheduling an evaluation with a neurologist or geriatrician',
          'Professional assessment can help determine appropriate interventions',
          'Early intervention can improve outcomes and quality of life',
          'Family members should be informed to provide support'
        ]
      }
    }
  },

  getScoreBreakdown: (result: MoCAResult) => {
    return (Object.entries(result.sections) as Array<[keyof MoCAResult['sections'], number]>).map(([sectionKey, score]) => {
      const info = MOCA_SECTION_INFO[sectionKey]
      return {
        label: info.label,
        score,
        maxScore: info.maxScore,
        description: info.description
      }
    })
  },

  importantNotice: `The Montreal Cognitive Assessment (MoCA) is a screening tool for cognitive impairment.
    These results should be interpreted by a qualified healthcare professional, preferably a neuropsychologist or geriatrician.
    The MoCA is sensitive to mild cognitive impairment and various forms of dementia.
    Scores can be affected by age, education, and cultural factors.`
}
