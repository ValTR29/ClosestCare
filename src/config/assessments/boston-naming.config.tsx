import { AssessmentConfig, AssessmentInterpretation, AssessmentSummaryCard } from '@/components/assessments/shared/types'
import { BostonNamingResult } from '@/components/assessments/boston-naming/types'

export const bostonNamingAssessmentConfig: AssessmentConfig<BostonNamingResult> = {
  name: 'Boston Naming Test',
  translationKey: 'assessments.bostonNaming',

  getInterpretation: (result: BostonNamingResult): AssessmentInterpretation => {
    const percentage = (result.totalScore / result.maxScore) * 100

    if (percentage >= 90) {
      return {
        level: 'normal',
        title: 'Normal Naming Ability',
        description: 'Your performance is within normal limits',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Excellent confrontation naming ability',
          'Performance is within expected range',
          'Continue engaging in language-rich activities',
          'Reading and conversation help maintain naming skills'
        ]
      }
    } else if (percentage >= 75) {
      return {
        level: 'mild',
        title: 'Mild Naming Difficulty',
        description: 'Some minor difficulties with word-finding noted',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Mild word-finding difficulties detected',
          'Consider discussing with healthcare provider',
          'Practice naming exercises and word games',
          'Monitor for any changes over time'
        ]
      }
    } else if (percentage >= 50) {
      return {
        level: 'moderate',
        title: 'Moderate Naming Difficulty',
        description: 'Notable difficulties with confrontation naming',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Moderate word-finding difficulties observed',
          'Recommend comprehensive language evaluation',
          'Speech-language pathology consultation may be helpful',
          'Discuss results with your healthcare provider'
        ]
      }
    } else {
      return {
        level: 'significant',
        title: 'Significant Naming Impairment',
        description: 'Substantial difficulties with confrontation naming',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Significant naming difficulties detected',
          'Strongly recommend neuropsychological evaluation',
          'Speech-language therapy may be beneficial',
          'Consult with neurologist or speech pathologist',
          'Early intervention can improve outcomes'
        ]
      }
    }
  },

  getSummaryCards: (result: BostonNamingResult, duration: number): AssessmentSummaryCard[] => {
    const percentage = Math.round((result.totalScore / result.maxScore) * 100)
    return [
      { value: `${result.totalScore}/${result.maxScore}`, label: 'Your Score' },
      { value: `${percentage}%`, label: 'Percentage' },
      { value: duration, label: 'Minutes' }
    ]
  },

  getScoreBreakdown: (result: BostonNamingResult) => {
    return [
      {
        label: 'Spontaneous Correct',
        score: result.spontaneousCorrect,
        maxScore: result.maxScore,
        description: 'Named correctly without cues'
      },
      {
        label: 'With Semantic Cue',
        score: result.semanticCueCorrect,
        maxScore: result.maxScore,
        description: 'Named correctly after semantic cue'
      },
      {
        label: 'With Phonemic Cue',
        score: result.phonemicCueCorrect,
        maxScore: result.maxScore,
        description: 'Named correctly after phonemic cue (no points)'
      }
    ]
  },

  importantNotice: `The Boston Naming Test is a screening tool for confrontation naming ability.
    These results should be interpreted by a qualified healthcare professional, preferably a speech-language
    pathologist or neuropsychologist. Word-finding difficulties can have various causes and require
    professional evaluation for accurate diagnosis and treatment planning.`
}
