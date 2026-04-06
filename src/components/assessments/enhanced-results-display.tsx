// @ts-nocheck
"use client"
// @ts-nocheck

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Download,
  TrendingUp,
  TrendingDown,
  Brain,
  Clock,
  Target,
  BarChart3,
  FileText,
  Share2,
  Eye,
  Users
} from 'lucide-react'
import { motion } from 'framer-motion'

interface DomainScore {
  domain: string
  score: number
  maxScore: number
  percentile: number
  interpretation: 'excellent' | 'good' | 'average' | 'below-average' | 'concern'
}

interface AssessmentResult {
  assessmentName: string
  totalScore: number
  maxPossibleScore: number
  percentageScore: number
  dateCompleted: Date
  duration: number // in minutes
  domainScores: DomainScore[]
  overallPercentile: number
  ageAdjustedPercentile: number
  interpretation: string
  recommendations: string[]
  comparisonData?: {
    averageScore: number
    sampleSize: number
    ageGroup: string
  }
}

interface EnhancedResultsDisplayProps {
  result: AssessmentResult
  onExportPDF?: () => void
  onShare?: () => void
  showComparison?: boolean
}

export function EnhancedResultsDisplay({
  result,
  onExportPDF,
  onShare,
  showComparison = true
}: EnhancedResultsDisplayProps) {
  const [activeView, setActiveView] = useState<'overview' | 'domains' | 'trends'>('overview')

  const getScoreColor = (percentile: number) => {
    if (percentile >= 75) return 'text-green-600 bg-green-100'
    if (percentile >= 50) return 'text-primary bg-accent'
    if (percentile >= 25) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getInterpretationColor = (interpretation: string) => {
    switch (interpretation.toLowerCase()) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200'
      case 'good': return 'bg-accent text-primary border'
      case 'average': return 'bg-gray-100 text-gray-800 border-gray-200'
      case 'below-average': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'concern': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{result.assessmentName} Results</h1>
          <p className="text-gray-600 mt-1">
            Completed on {result.dateCompleted.toLocaleDateString()} • {result.duration} minutes
          </p>
        </div>

        <div className="flex gap-2">
          {onShare && (
            <Button variant="outline" onClick={onShare} className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          )}
          {onExportPDF && (
            <Button onClick={onExportPDF} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          )}
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Overview', icon: Eye },
          { id: 'domains', label: 'Cognitive Domains', icon: Brain },
          { id: 'trends', label: 'Comparisons', icon: Users }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveView(id as any)}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              activeView === id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeView === 'overview' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Overall Score Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Overall Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-6xl font-bold text-primary mb-2">
                  {result.totalScore}
                </div>
                <div className="text-xl text-gray-600">
                  out of {result.maxPossibleScore}
                </div>
                <div className="text-sm text-gray-500">
                  ({result.percentageScore}%)
                </div>
              </div>

              {/* Score Visualization */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Score Progress</span>
                    <span className="text-sm text-gray-600">{result.percentageScore}%</span>
                  </div>
                  <Progress value={result.percentageScore} className="h-3" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      {result.overallPercentile}th
                    </div>
                    <div className="text-sm text-gray-600">Percentile</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {result.ageAdjustedPercentile}th
                    </div>
                    <div className="text-sm text-gray-600">Age-Adjusted</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interpretation Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-600" />
                Interpretation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Badge
                variant="outline"
                className={`w-full justify-center py-2 ${getInterpretationColor(result.interpretation)}`}
              >
                {result.interpretation}
              </Badge>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">Duration: {result.duration} min</span>
                </div>

                {result.comparisonData && (
                  <div className="text-sm text-gray-600 p-3 bg-gray-50 rounded-lg">
                    <p>Compared to {result.comparisonData.sampleSize} people in your age group ({result.comparisonData.ageGroup}), your score is in the {result.ageAdjustedPercentile}th percentile.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations Card */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-orange-600" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.recommendations.map((recommendation, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-secondary rounded-lg"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm text-gray-700">{recommendation}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Domain Scores Tab */}
      {activeView === 'domains' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {result.domainScores.map((domain, index) => (
            <motion.div
              key={domain.domain}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{domain.domain}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-3xl font-bold text-gray-900">
                        {domain.score}
                      </span>
                      <span className="text-gray-600">/ {domain.maxScore}</span>
                    </div>

                    <Progress value={(domain.score / domain.maxScore) * 100} className="h-3" />

                    <div className="flex justify-between items-center">
                      <Badge
                        variant="outline"
                        className={getScoreColor(domain.percentile)}
                      >
                        {domain.percentile}th percentile
                      </Badge>
                      <Badge variant="outline" className={getInterpretationColor(domain.interpretation)}>
                        {domain.interpretation}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Trends Tab */}
      {activeView === 'trends' && showComparison && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-indigo-600" />
                Age Group Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              {result.comparisonData && (
                <div className="space-y-6">
                  {/* Comparison Chart */}
                  <div className="relative">
                    <div className="flex items-end justify-center space-x-8 h-64">
                      {/* Average Score Bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-16 bg-gray-300 rounded-t-lg flex items-end justify-center"
                          style={{ height: `${(result.comparisonData.averageScore / result.maxPossibleScore) * 200}px` }}
                        >
                          <span className="text-sm font-bold text-gray-700 mb-2">
                            {result.comparisonData.averageScore}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600 mt-2">Average</span>
                        <span className="text-xs text-gray-500">{result.comparisonData.ageGroup}</span>
                      </div>

                      {/* Your Score Bar */}
                      <div className="flex flex-col items-center">
                        <div
                          className="w-16 bg-secondary rounded-t-lg flex items-end justify-center"
                          style={{ height: `${(result.totalScore / result.maxPossibleScore) * 200}px` }}
                        >
                          <span className="text-sm font-bold text-white mb-2">
                            {result.totalScore}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-primary mt-2">Your Score</span>
                        <span className="text-xs text-gray-500">Current</span>
                      </div>
                    </div>
                  </div>

                  {/* Statistics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-secondary rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {result.comparisonData.sampleSize.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-600">People Compared</div>
                    </div>

                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center justify-center gap-1">
                        {result.totalScore > result.comparisonData.averageScore ? (
                          <TrendingUp className="h-5 w-5 text-green-600" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-red-600" />
                        )}
                        <span className="text-2xl font-bold text-gray-900">
                          {Math.abs(result.totalScore - result.comparisonData.averageScore)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        Points {result.totalScore > result.comparisonData.averageScore ? 'Above' : 'Below'} Average
                      </div>
                    </div>

                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {result.ageAdjustedPercentile}%
                      </div>
                      <div className="text-sm text-gray-600">Better Than</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
