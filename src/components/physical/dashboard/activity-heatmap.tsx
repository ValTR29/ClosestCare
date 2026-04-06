/**
 * Activity Heatmap Component
 * GitHub-style heatmap showing activity over the last 90 days
 */

import React, {useMemo} from 'react'
import {format, isSameDay, subDays} from 'date-fns'

interface ActivityHeatmapProps {
    sessions: any[]
}

export function ActivityHeatmap({sessions}: ActivityHeatmapProps) {
    const heatmapData = useMemo(() => {
        const last90Days = Array.from({length: 90}, (_, i) => {
            const date = subDays(new Date(), 89 - i)
            return {
                date,
                count: 0,
            }
        })

        sessions.forEach((session) => {
            const sessionDate = new Date(session.endTime)
            const dayData = last90Days.find((d) => isSameDay(d.date, sessionDate))
            if (dayData) {
                dayData.count += 1
            }
        })

        return last90Days
    }, [sessions])

    const getIntensityClass = (count: number) => {
        if (count === 0) return 'bg-slate-100'
        if (count === 1) return 'bg-blue-200'
        if (count === 2) return 'bg-blue-400'
        return 'bg-blue-600'
    }

    // Group by weeks
    const weeks = []
    for (let i = 0; i < heatmapData.length; i += 7) {
        weeks.push(heatmapData.slice(i, i + 7))
    }

    return (
        <div className="space-y-4 px-2">
            <div className="flex flex-1 gap-1 overflow-x-auto pb-2">
                {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1 flex-1">
                        {week.map((day, dayIndex) => (
                            <div
                                key={dayIndex}
                                className={`aspect-square w-full rounded-sm ${getIntensityClass(day.count)}`}
                                title={`${format(day.date, 'MMM dd, yyyy')}: ${day.count} session${day.count !== 1 ? 's' : ''}`}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
                <span>Less</span>
                <div className="flex gap-1">
                    <div className="h-3 w-3 rounded-sm bg-slate-100"/>
                    <div className="h-3 w-3 rounded-sm bg-blue-200"/>
                    <div className="h-3 w-3 rounded-sm bg-blue-400"/>
                    <div className="h-3 w-3 rounded-sm bg-blue-600"/>
                </div>
                <span>More</span>
            </div>
        </div>
    )
}
