/**
 * Data Export Component
 * Export exercise session data and custom routines
 */

'use client'

import React, { useState } from 'react'
import { useExerciseProgress } from '@/hooks/useExerciseProgress'
import { useCustomRoutines } from '@/hooks/useCustomRoutines'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Download,
  FileJson,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

type ExportFormat = 'json' | 'csv' | 'txt'

interface ExportOptions {
  includeExerciseSessions: boolean
  includeCustomRoutines: boolean
  includeRoutineHistory: boolean
  includeProgress: boolean
  dateRange: 'all' | '30days' | '90days' | 'year'
}

export function DataExport() {
  const { getRecentSessions, getTotalStats } = useExerciseProgress()
  const { routines, sessionHistory, getStats } = useCustomRoutines()

  const [format, setFormat] = useState<ExportFormat>('json')
  const [options, setOptions] = useState<ExportOptions>({
    includeExerciseSessions: true,
    includeCustomRoutines: true,
    includeRoutineHistory: true,
    includeProgress: true,
    dateRange: 'all',
  })
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle')

  /**
   * Filter data by date range
   */
  const filterByDateRange = (date: string | number | undefined): boolean => {
    if (options.dateRange === 'all') return true
    if (!date) return false

    const sessionDate = new Date(date)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24))

    switch (options.dateRange) {
      case '30days':
        return diffDays <= 30
      case '90days':
        return diffDays <= 90
      case 'year':
        return diffDays <= 365
      default:
        return true
    }
  }

  /**
   * Generate export data
   */
  const generateExportData = () => {
    const exportData: any = {
      exportDate: new Date().toISOString(),
      dateRange: options.dateRange,
    }

    // Exercise sessions
    if (options.includeExerciseSessions) {
      const sessions = getRecentSessions(1000).filter((s) => filterByDateRange(s.endTime))
      exportData.exerciseSessions = sessions
      exportData.exerciseSessionsCount = sessions.length
    }

    // Custom routines
    if (options.includeCustomRoutines) {
      exportData.customRoutines = routines.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        difficulty: r.difficulty,
        exercises: r.exercises,
        estimatedDuration: r.estimatedDuration,
        schedule: r.schedule,
        completionCount: r.completionCount,
        lastPerformed: r.lastPerformed,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
        tags: r.tags,
      }))
      exportData.customRoutinesCount = routines.length
    }

    // Routine history
    if (options.includeRoutineHistory) {
      const filteredHistory = sessionHistory.filter((s) => filterByDateRange(s.endTime))
      exportData.routineHistory = filteredHistory
      exportData.routineHistoryCount = filteredHistory.length
    }

    // Progress statistics
    if (options.includeProgress) {
      exportData.statistics = {
        exercise: getTotalStats(),
        routines: getStats(),
      }
    }

    return exportData
  }

  /**
   * Convert data to JSON
   */
  const exportAsJSON = () => {
    const data = generateExportData()
    const jsonString = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonString], { type: 'application/json' })
    downloadFile(blob, `closestcare-export-${Date.now()}.json`)
  }

  /**
   * Convert data to CSV
   */
  const exportAsCSV = () => {
    const data = generateExportData()
    let csvContent = ''

    // Export exercise sessions
    if (options.includeExerciseSessions && data.exerciseSessions) {
      csvContent += 'Exercise Sessions\n'
      csvContent +=
        'Activity,Start Time,End Time,Duration (min),Effort Level,Form Checks,Safety Alerts,Notes\n'

      data.exerciseSessions.forEach((session: any) => {
        csvContent += `"${session.activityName}","${session.startTime}","${session.endTime}",${
          session.duration
        },${session.effortLevel || ''},${session.formChecks?.length || 0},${
          session.safetyAlerts?.length || 0
        },"${(session.notes || '').replace(/"/g, '""')}"\n`
      })
      csvContent += '\n'
    }

    // Export custom routines
    if (options.includeCustomRoutines && data.customRoutines) {
      csvContent += 'Custom Routines\n'
      csvContent +=
        'Name,Description,Difficulty,Exercises Count,Duration (min),Completion Count,Last Performed,Created\n'

      data.customRoutines.forEach((routine: any) => {
        csvContent += `"${routine.name}","${(routine.description || '').replace(/"/g, '""')}","${
          routine.difficulty
        }",${routine.exercises.length},${routine.estimatedDuration},${routine.completionCount},"${
          routine.lastPerformed || ''
        }","${routine.createdAt}"\n`
      })
      csvContent += '\n'
    }

    // Export routine history
    if (options.includeRoutineHistory && data.routineHistory) {
      csvContent += 'Routine Session History\n'
      csvContent +=
        'Routine Name,Start Time,End Time,Duration (min),Exercises Completed,Total Exercises,Completion %,Average Effort,Notes\n'

      data.routineHistory.forEach((session: any) => {
        csvContent += `"${session.routineName}","${session.startTime}","${session.endTime}",${
          session.duration
        },${session.exercisesCompleted},${session.totalExercises},${session.completionPercentage},${
          session.averageEffort || ''
        },"${(session.notes || '').replace(/"/g, '""')}"\n`
      })
      csvContent += '\n'
    }

    // Export statistics
    if (options.includeProgress && data.statistics) {
      csvContent += 'Statistics Summary\n'
      csvContent += 'Metric,Value\n'
      csvContent += `Total Exercise Sessions,${data.statistics.exercise.totalSessions}\n`
      csvContent += `Total Exercise Minutes,${data.statistics.exercise.totalMinutes}\n`
      csvContent += `Exercise Streak,${data.statistics.exercise.currentStreak} days\n`
      csvContent += `Total Custom Routines,${data.statistics.routines.totalRoutines}\n`
      csvContent += `Total Routine Sessions,${data.statistics.routines.totalSessions}\n`
      csvContent += `Total Routine Minutes,${data.statistics.routines.totalMinutes}\n`
      csvContent += `Routine Streak,${data.statistics.routines.currentStreak} days\n`
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    downloadFile(blob, `closestcare-export-${Date.now()}.csv`)
  }

  /**
   * Convert data to TXT (readable format)
   */
  const exportAsTXT = () => {
    const data = generateExportData()
    let txtContent = 'ClosestCare - Exercise Data Export\n'
    txtContent += `Export Date: ${new Date(data.exportDate).toLocaleString()}\n`
    txtContent += `Date Range: ${data.dateRange}\n`
    txtContent += '='.repeat(60) + '\n\n'

    // Export exercise sessions
    if (options.includeExerciseSessions && data.exerciseSessions) {
      txtContent += `EXERCISE SESSIONS (${data.exerciseSessionsCount})\n`
      txtContent += '-'.repeat(60) + '\n'

      data.exerciseSessions.forEach((session: any, index: number) => {
        txtContent += `\n${index + 1}. ${session.activityName}\n`
        txtContent += `   Date: ${new Date(session.startTime).toLocaleString()}\n`
        txtContent += `   Duration: ${session.duration} minutes\n`
        if (session.effortLevel) txtContent += `   Effort Level: ${session.effortLevel}/10\n`
        if (session.formChecks?.length)
          txtContent += `   Form Checks: ${session.formChecks.length}\n`
        if (session.safetyAlerts?.length)
          txtContent += `   Safety Alerts: ${session.safetyAlerts.length}\n`
        if (session.notes) txtContent += `   Notes: ${session.notes}\n`
      })
      txtContent += '\n'
    }

    // Export custom routines
    if (options.includeCustomRoutines && data.customRoutines) {
      txtContent += `\nCUSTOM ROUTINES (${data.customRoutinesCount})\n`
      txtContent += '-'.repeat(60) + '\n'

      data.customRoutines.forEach((routine: any, index: number) => {
        txtContent += `\n${index + 1}. ${routine.name}\n`
        if (routine.description) txtContent += `   Description: ${routine.description}\n`
        txtContent += `   Difficulty: ${routine.difficulty}\n`
        txtContent += `   Exercises: ${routine.exercises.length}\n`
        txtContent += `   Duration: ${routine.estimatedDuration} minutes\n`
        txtContent += `   Completed: ${routine.completionCount} times\n`
        if (routine.lastPerformed)
          txtContent += `   Last Performed: ${new Date(routine.lastPerformed).toLocaleString()}\n`
        txtContent += `   Created: ${new Date(routine.createdAt).toLocaleString()}\n`
      })
      txtContent += '\n'
    }

    // Export statistics
    if (options.includeProgress && data.statistics) {
      txtContent += '\nSTATISTICS SUMMARY\n'
      txtContent += '-'.repeat(60) + '\n'
      txtContent += '\nExercise Sessions:\n'
      txtContent += `  Total Sessions: ${data.statistics.exercise.totalSessions}\n`
      txtContent += `  Total Minutes: ${data.statistics.exercise.totalMinutes}\n`
      txtContent += `  Current Streak: ${data.statistics.exercise.currentStreak} days\n`
      txtContent += '\nCustom Routines:\n'
      txtContent += `  Total Routines: ${data.statistics.routines.totalRoutines}\n`
      txtContent += `  Total Sessions: ${data.statistics.routines.totalSessions}\n`
      txtContent += `  Total Minutes: ${data.statistics.routines.totalMinutes}\n`
      txtContent += `  Current Streak: ${data.statistics.routines.currentStreak} days\n`
    }

    txtContent += '\n' + '='.repeat(60) + '\n'
    txtContent += 'End of Export\n'

    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8;' })
    downloadFile(blob, `closestcare-export-${Date.now()}.txt`)
  }

  /**
   * Download file
   */
  const downloadFile = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  /**
   * Handle export
   */
  const handleExport = () => {
    try {
      setExportStatus('idle')

      switch (format) {
        case 'json':
          exportAsJSON()
          break
        case 'csv':
          exportAsCSV()
          break
        case 'txt':
          exportAsTXT()
          break
      }

      setExportStatus('success')
      setTimeout(() => setExportStatus('idle'), 3000)
    } catch (error) {
      console.error('Export error:', error)
      setExportStatus('error')
      setTimeout(() => setExportStatus('idle'), 3000)
    }
  }

  const formatIcons = {
    json: FileJson,
    csv: FileSpreadsheet,
    txt: FileText,
  }

  const FormatIcon = formatIcons[format]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Export Data
        </CardTitle>
        <CardDescription>
          Download your exercise data and progress in multiple formats
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Format Selection */}
        <div className="space-y-2">
          <Label>Export Format</Label>
          <Select value={format} onValueChange={(v) => setFormat(v as ExportFormat)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">
                <div className="flex items-center gap-2">
                  <FileJson className="h-4 w-4" />
                  <span>JSON - Complete data with full details</span>
                </div>
              </SelectItem>
              <SelectItem value="csv">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>CSV - Spreadsheet compatible format</span>
                </div>
              </SelectItem>
              <SelectItem value="txt">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>TXT - Human-readable text report</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Date Range */}
        <div className="space-y-2">
          <Label>Date Range</Label>
          <Select
            value={options.dateRange}
            onValueChange={(v) => setOptions({ ...options, dateRange: v as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Data Selection */}
        <div className="space-y-3">
          <Label>Include in Export</Label>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id="exerciseSessions"
                checked={options.includeExerciseSessions}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includeExerciseSessions: checked as boolean })
                }
              />
              <Label htmlFor="exerciseSessions" className="cursor-pointer font-normal">
                Exercise Sessions
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="customRoutines"
                checked={options.includeCustomRoutines}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includeCustomRoutines: checked as boolean })
                }
              />
              <Label htmlFor="customRoutines" className="cursor-pointer font-normal">
                Custom Routines
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="routineHistory"
                checked={options.includeRoutineHistory}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includeRoutineHistory: checked as boolean })
                }
              />
              <Label htmlFor="routineHistory" className="cursor-pointer font-normal">
                Routine Session History
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="progress"
                checked={options.includeProgress}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, includeProgress: checked as boolean })
                }
              />
              <Label htmlFor="progress" className="cursor-pointer font-normal">
                Progress Statistics
              </Label>
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="pt-4">
          <Button
            onClick={handleExport}
            size="lg"
            className="w-full"
            disabled={exportStatus !== 'idle'}
            aria-busy={exportStatus !== 'idle' ? true : undefined}
          >
            <FormatIcon className="h-5 w-5 mr-2" aria-hidden="true" />
            {exportStatus === 'success' ? 'Export Successful!' : exportStatus === 'error' ? 'Export Failed' : `Export as ${format.toUpperCase()}`}
          </Button>

          {exportStatus === 'success' && (
            <div className="mt-3 flex items-center gap-2 text-sm text-green-600" role="status" aria-live="polite">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Data exported successfully!</span>
            </div>
          )}

          {exportStatus === 'error' && (
            <div className="mt-3 flex items-center gap-2 text-sm text-red-600" role="alert" aria-live="assertive">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>Failed to export data. Please try again.</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">About Data Export:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>All data is stored locally on your device</li>
            <li>Exports are generated in your browser</li>
            <li>No data is sent to external servers</li>
            <li>You can use exports for backup or record-keeping</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
