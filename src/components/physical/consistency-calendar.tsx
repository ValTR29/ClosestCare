"use client"

import { useMemo } from 'react'
import { Calendar, Flame } from 'lucide-react'

interface DayData {
  date: string // YYYY-MM-DD
  count: number // Number of workouts
  duration?: number // Total duration in minutes
}

interface ConsistencyCalendarProps {
  data: DayData[]
  title?: string
  months?: number
}

type CalendarDay = {
  date: Date
  dateString: string
  count: number
  duration: number
  isCurrentMonth: boolean
}

export function ConsistencyCalendar({ data, title = "Workout Consistency", months = 3 }: ConsistencyCalendarProps) {
  const calendarData = useMemo(() => {
    const today = new Date()
    const startDate = new Date(today)
    startDate.setMonth(startDate.getMonth() - months)
    startDate.setDate(1)

    const days: CalendarDay[] = []

    // Calculate max count for color scaling
    const maxCount = Math.max(...data.map(d => d.count), 1)

    const current = new Date(startDate)
    while (current <= today) {
      const dateString = current.toISOString().split('T')[0]
      const dayData = data.find(d => d.date === dateString)
      const isCurrentMonth = current.getMonth() === today.getMonth()

      days.push({
        date: new Date(current),
        dateString,
        count: dayData?.count || 0,
        duration: dayData?.duration || 0,
        isCurrentMonth
      })

      current.setDate(current.getDate() + 1)
    }

    // Calculate streak
    let currentStreak = 0
    let longestStreak = 0
    let tempStreak = 0

    const sortedDays = [...days].reverse()
    for (const day of sortedDays) {
      if (day.count > 0) {
        tempStreak++
        if (day.date.toDateString() === today.toDateString() || currentStreak > 0) {
          currentStreak = tempStreak
        }
        longestStreak = Math.max(longestStreak, tempStreak)
      } else {
        if (tempStreak === currentStreak) break
        tempStreak = 0
      }
    }

    const totalWorkouts = days.reduce((sum, day) => sum + day.count, 0)
    const totalDuration = days.reduce((sum, day) => sum + day.duration, 0)
    const activeDays = days.filter(day => day.count > 0).length

    return {
      days,
      maxCount,
      currentStreak,
      longestStreak,
      totalWorkouts,
      totalDuration,
      activeDays
    }
  }, [data, months])

  const getColor = (count: number) => {
    if (count === 0) return '#F1F5F9' // slate-100
    const intensity = Math.min(count / calendarData.maxCount, 1)

    if (intensity < 0.25) return '#DBEAFE' // blue-100
    if (intensity < 0.5) return '#93C5FD' // blue-300
    if (intensity < 0.75) return '#3B82F6' // blue-600
    return '#1E40AF' // blue-800
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  // Group days by week
  const weeks: CalendarDay[][] = []
  let currentWeek: CalendarDay[] = []

  calendarData.days.forEach((day, i) => {
    if (i === 0) {
      // Fill empty days at the start of the first week
      const startDay = day.date.getDay()
      for (let j = 0; j < startDay; j++) {
        currentWeek.push({
          date: new Date(),
          dateString: '',
          count: -1,
          duration: 0,
          isCurrentMonth: false
        })
      }
    }

    currentWeek.push(day)

    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  })

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({
        date: new Date(),
        dateString: '',
        count: -1,
        duration: 0,
        isCurrentMonth: false
      })
    }
    weeks.push(currentWeek)
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
        <div className="flex items-center gap-2 text-orange-600">
          <Flame className="h-5 w-5" />
          <span className="font-bold text-lg">{calendarData.currentStreak}</span>
          <span className="text-sm text-slate-600">day streak</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-2xl font-bold text-slate-900">{calendarData.totalWorkouts}</p>
          <p className="text-xs text-slate-600">Workouts</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-2xl font-bold text-slate-900">{calendarData.activeDays}</p>
          <p className="text-xs text-slate-600">Active Days</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-2xl font-bold text-slate-900">{Math.round(calendarData.totalDuration / 60)}</p>
          <p className="text-xs text-slate-600">Hours</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-lg">
          <p className="text-2xl font-bold text-slate-900">{calendarData.longestStreak}</p>
          <p className="text-xs text-slate-600">Best Streak</p>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="space-y-2">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-xs font-medium text-slate-600">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1">
            {week.map((day, dayIndex) => {
              if (day.count === -1) {
                return <div key={dayIndex} className="aspect-square" />
              }

              return (
                <div
                  key={dayIndex}
                  className="aspect-square rounded-sm cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all group relative"
                  style={{ backgroundColor: getColor(day.count) }}
                  title={`${day.date.toLocaleDateString()}: ${day.count} workout${day.count !== 1 ? 's' : ''}`}
                >
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                    {day.date.toLocaleDateString()}<br />
                    {day.count} workout{day.count !== 1 ? 's' : ''}<br />
                    {day.duration > 0 && `${day.duration} min`}
                  </div>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
        <span className="text-xs text-slate-600">Less</span>
        <div className="flex gap-1">
          {[0, 0.25, 0.5, 0.75, 1].map((intensity, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-sm"
              style={{ backgroundColor: getColor(intensity * calendarData.maxCount) }}
            />
          ))}
        </div>
        <span className="text-xs text-slate-600">More</span>
      </div>
    </div>
  )
}
