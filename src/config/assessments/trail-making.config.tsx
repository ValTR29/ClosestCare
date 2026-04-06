import { AssessmentConfig, AssessmentInterpretation, AssessmentSummaryCard } from '@/components/assessments/shared/types'
import { TrailMakingResult } from '@/components/assessments/trail-making/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Timer } from 'lucide-react'

export const trailMakingAssessmentConfig: AssessmentConfig<TrailMakingResult> = {
  name: 'Trail Making Test',
  translationKey: 'assessments.trailMaking',

  getInterpretation: (result: TrailMakingResult): AssessmentInterpretation => {
    const partASeconds = result.partA.completionTime / 1000
    const partBSeconds = result.partB.completionTime / 1000

    if (partASeconds <= 30 && partBSeconds <= 75) {
      return {
        level: 'excellent',
        title: 'Excellent Performance',
        description: 'Your processing speed and cognitive flexibility are well above average',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Exceptional processing speed and visual scanning',
          'Excellent set-shifting and cognitive flexibility',
          'Performance is within superior range',
          'Continue engaging in cognitively stimulating activities'
        ]
      }
    } else if (partASeconds <= 40 && partBSeconds <= 120) {
      return {
        level: 'good',
        title: 'Good Performance',
        description: 'Your cognitive processing abilities are above average',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Good processing speed and visual scanning',
          'Effective set-shifting ability',
          'Performance is within above-average range',
          'Maintain healthy cognitive habits'
        ]
      }
    } else if (partASeconds <= 50 && partBSeconds <= 180) {
      return {
        level: 'average',
        title: 'Average Performance',
        description: 'Your performance is within the expected range',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Processing speed within normal limits',
          'Adequate cognitive flexibility',
          'Performance is within average range',
          'Consider activities that challenge executive functions'
        ]
      }
    } else if (partASeconds <= 70 && partBSeconds <= 300) {
      return {
        level: 'below-average',
        title: 'Below Average Performance',
        description: 'Some difficulties with processing speed or cognitive flexibility noted',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Below average processing speed observed',
          'May indicate mild executive function difficulties',
          'Consider discussing results with healthcare provider',
          'Cognitive training exercises may be beneficial',
          'Rule out factors like fatigue, anxiety, or medication effects'
        ]
      }
    } else {
      return {
        level: 'impaired',
        title: 'Significant Difficulties Detected',
        description: 'Substantial challenges with processing speed or executive function',
        color: 'text-blue-700',
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        recommendations: [
          'Significant processing speed impairment detected',
          'Strongly recommend comprehensive neuropsychological evaluation',
          'May indicate executive dysfunction',
          'Consult with neurologist or neuropsychologist',
          'Early intervention may improve outcomes'
        ]
      }
    }
  },

  getSummaryCards: (result: TrailMakingResult, duration: number): AssessmentSummaryCard[] => {
    return [
      { value: `${result.totalScore}/${result.maxScore}`, label: 'Parts Completed' },
      { value: `${Math.round(result.totalTime / 1000)}s`, label: 'Total Time' },
      { value: result.totalErrors, label: 'Total Errors' },
      { value: `${Math.round(duration / 1000)}s`, label: 'Session Duration' }
    ]
  },

  renderCustomResults: (result: TrailMakingResult) => {
    const partATime = Math.round(result.partA.completionTime / 1000)
    const partBTime = Math.round(result.partB.completionTime / 1000)
    const bMinusA = Math.round(result.bMinusA / 1000)

    return (
      <Card className="border-gray-200">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Timer className="h-5 w-5 text-blue-600" />
            Performance Details
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          {/* Part A */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Part A (Numbers 1-25)</span>
              <span className="text-blue-600 font-bold">{partATime}s</span>
            </div>
            <Progress value={Math.min(100, (30 / partATime) * 100)} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Errors: {result.partA.errors}</span>
              <span>Expected: 20-50s</span>
            </div>
          </div>

          {/* Part B */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Part B (Numbers & Letters)</span>
              <span className="text-blue-600 font-bold">{partBTime}s</span>
            </div>
            <Progress value={Math.min(100, (75 / partBTime) * 100)} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Errors: {result.partB.errors}</span>
              <span>Expected: 75-180s</span>
            </div>
          </div>

          {/* B-A Difference */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold text-blue-900">B-A Difference</div>
                <div className="text-sm text-blue-700">Measures cognitive flexibility</div>
              </div>
              <div className="text-2xl font-bold text-blue-600">{bMinusA}s</div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  },

  importantNotice: `The Trail Making Test is a screening tool for processing speed and executive function.
    These results should be interpreted by a qualified healthcare professional, preferably a neuropsychologist.
    Many factors can affect performance, including age, education, fatigue, anxiety, and medical conditions.
    These results are for informational purposes only and should not be used for self-diagnosis.`
}
