/**
 * Progress Dashboard Component
 * Comprehensive analytics and progress tracking for physical activities
 */

'use client'

import React, {useMemo} from 'react'
import {useTranslations} from "next-intl"
import {useExerciseProgress} from '@/hooks/useExerciseProgress'
import {useAchievements} from '@/hooks/useAchievements'
import type {ExerciseSessionData} from '@/types/exercise-session'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import {Activity, Calendar, Clock, Flame, Target, TrendingUp, Trophy,} from 'lucide-react'
import {format, subDays} from 'date-fns'
import {ActivityHeatmap, MilestoneCard, StatsCard} from './dashboard'

const INTENSITY_COLORS = {
    easy: '#93c5fd',
    moderate: '#3b82f6',
    challenging: '#1e40af',
} as const

const TIME_OF_DAY_ORDER = ['morning', 'afternoon', 'evening', 'night'] as const

export function ProgressDashboard() {
    const {sessions, getRecentSessions, getTotalStats, getCurrentStreak} = useExerciseProgress()
    const {checkAchievements, getUnlockedAchievements} = useAchievements()
    const t = useTranslations("ProgressDashboard")

    // MOCK DATA - Remove this when real data is available
    const USE_MOCK_DATA = true

    type MockSession = {
        id: string
        startTime: number
        endTime: number
        duration: number
        activityCategory: string
        exertionLevel: number
        completed: boolean
    }

    const mockSessions: MockSession[] = React.useMemo(() => {
        if (!USE_MOCK_DATA) return []

        const sessions = []
        const categories = ['cardio', 'strength', 'flexibility', 'balance', 'yoga', 'hiit']
        const now = new Date()

        // Generate 90 days of mock sessions
        for (let i = 0; i < 90; i++) {
            const date = subDays(now, 89 - i)
            const sessionsPerDay = Math.random() > 0.4 ? Math.floor(Math.random() * 2) + 1 : 0

            for (let j = 0; j < sessionsPerDay; j++) {
                const hour = [6, 7, 8, 12, 13, 17, 18, 19, 20][Math.floor(Math.random() * 9)]
                const startTime = new Date(date)
                startTime.setHours(hour, Math.floor(Math.random() * 60), 0)

                const duration = 20 + Math.floor(Math.random() * 40) // 20-60 minutes
                const endTime = new Date(startTime.getTime() + duration * 60 * 1000)

                sessions.push({
                    id: `mock-${i}-${j}`,
                    startTime: startTime.getTime(),
                    endTime: endTime.getTime(),
                    duration,
                    activityCategory: categories[Math.floor(Math.random() * categories.length)],
                    exertionLevel: Math.floor(Math.random() * 10) + 1, // 1-10
                    completed: true,
                })
            }
        }

        return sessions
    }, [USE_MOCK_DATA])

    const mockExerciseStats = {
        totalSessions: 127,
        totalMinutes: 5420,
        currentStreak: 12,
        longestStreak: 21,
        averageSessionDuration: 43,
    }

    const mockAchievements = [
        {
            id: '1',
            title: 'Century Club',
            description: 'Complete 100 exercise sessions',
            icon: 'Trophy',
            tier: 'gold',
            unlockedAt: subDays(new Date(), 5).toISOString(),
        },
        {
            id: '2',
            title: 'Early Bird',
            description: 'Complete 20 morning workouts',
            icon: 'Sunrise',
            tier: 'silver',
            unlockedAt: subDays(new Date(), 12).toISOString(),
        },
        {
            id: '3',
            title: 'Consistency King',
            description: 'Maintain a 14-day streak',
            icon: 'Flame',
            tier: 'gold',
            unlockedAt: subDays(new Date(), 2).toISOString(),
        },
        {
            id: '4',
            title: 'Variety Seeker',
            description: 'Try all exercise categories',
            icon: 'Target',
            tier: 'bronze',
            unlockedAt: subDays(new Date(), 30).toISOString(),
        },
        {
            id: '5',
            title: 'Marathon Trainer',
            description: 'Complete 10 hours of cardio',
            icon: 'Activity',
            tier: 'platinum',
            unlockedAt: subDays(new Date(), 8).toISOString(),
        },
    ]

    const isRealSession = (session: ExerciseSessionData | MockSession): session is ExerciseSessionData => {
        return 'activity' in session
    }

    const getSessionDurationMinutes = (session: ExerciseSessionData | MockSession): number => {
        return isRealSession(session) ? Math.floor(session.duration / 60) : session.duration
    }

    const exerciseStats = USE_MOCK_DATA
        ? mockExerciseStats
        : (() => {
            const stats = getTotalStats()
            const completedSessions = sessions.filter(s => s.completed)
            const totalMinutes = stats.totalDuration
            const averageSessionDuration = completedSessions.length
                ? Math.round(
                    completedSessions.reduce((sum, session) => sum + Math.floor(session.duration / 60), 0) /
                    completedSessions.length
                )
                : 0

            const currentStreak = getCurrentStreak()

            return {
                totalSessions: stats.totalSessions,
                totalMinutes,
                currentStreak,
                longestStreak: currentStreak,
                averageSessionDuration,
            }
        })()

    // Check for new achievements on mount
    React.useEffect(() => {
        if (!USE_MOCK_DATA) {
            checkAchievements()
        }
    }, [checkAchievements, USE_MOCK_DATA])

    // Helper function to get sessions (mock or real)
    const getSessions = React.useCallback((days: number) => {
        if (USE_MOCK_DATA) {
            const cutoff = subDays(new Date(), days).getTime()
            return mockSessions.filter(s => s.endTime >= cutoff)
        }
        return getRecentSessions(days)
    }, [USE_MOCK_DATA, mockSessions, getRecentSessions])

    // Prepare chart data for last 30 days
    // Weekly summary data
    // Exercise Type Breakdown
    const exerciseTypeData = useMemo(() => {
        const sessions = getSessions(90)
        const typeCount: Record<string, number> = {}

        sessions.forEach((session) => {
            const category = isRealSession(session)
                ? session.activity.category?.toLowerCase() || 'other'
                : session.activityCategory?.toLowerCase() || 'other'
            typeCount[category] = (typeCount[category] || 0) + 1
        })

        return Object.entries(typeCount).map(([category, value]) => ({
            category,
            value,
        }))
    }, [getSessions])

    // Time of Day Analysis
    const timeOfDayData = useMemo(() => {
        const sessions = getSessions(90)
        const timeSlots = {
            morning: 0,
            afternoon: 0,
            evening: 0,
            night: 0,
        }

        sessions.forEach((session) => {
            const hour = new Date(session.startTime).getHours()
            if (hour >= 5 && hour < 12) timeSlots.morning++
            else if (hour >= 12 && hour < 17) timeSlots.afternoon++
            else if (hour >= 17 && hour < 21) timeSlots.evening++
            else timeSlots.night++
        })

        return Object.entries(timeSlots).map(([period, count]) => ({
            period,
            count,
        }))
    }, [getSessions])

    // Session Duration Trends (last 10 sessions)
    const durationTrendData = useMemo(() => {
        const sessions = getSessions(30)
        return sessions
            .slice(-10)
            .map((session, index) => {
                const endTime = session.endTime ?? session.startTime
                return {
                    session: `#${sessions.length - 9 + index}`,
                    duration: getSessionDurationMinutes(session),
                    date: format(new Date(endTime), 'MMM dd'),
                }
            })
    }, [getSessions])

    // Progress Milestones
    const milestones = useMemo(() => {
        const achievements = USE_MOCK_DATA ? mockAchievements : getUnlockedAchievements()
        const sessions = getSessions(90)
        type MilestoneItem = { type: 'achievement' | 'milestone'; title: string; date: Date; icon: string }

        const items: MilestoneItem[] = [
            ...achievements.slice(-5).map(a => ({
                type: 'achievement' as const,
                title: a.title,
                date: a.unlockedAt ? new Date(a.unlockedAt) : new Date(),
                icon: a.icon || 'Trophy',
            })),
        ]

        // Add session milestones
        if (exerciseStats.totalSessions >= 100) {
            items.push({
                type: 'milestone' as const,
                title: t("milestones.sessionsCompleted", {count: 100}),
                date: sessions[99] ? new Date(sessions[99].endTime ?? sessions[99].startTime) : new Date(),
                icon: 'Trophy',
            })
        }
        if (exerciseStats.totalSessions >= 50) {
            items.push({
                type: 'milestone' as const,
                title: t("milestones.sessionsCompleted", {count: 50}),
                date: sessions[49] ? new Date(sessions[49].endTime ?? sessions[49].startTime) : new Date(),
                icon: 'Star',
            })
        }
        if (exerciseStats.currentStreak >= 7) {
            items.push({
                type: 'milestone' as const,
                title: t("milestones.streak", {days: 7}),
                date: new Date(),
                icon: 'Flame',
            })
        }

        return items.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 6)
    }, [USE_MOCK_DATA, mockAchievements, getUnlockedAchievements, getSessions, exerciseStats, t])

    // Intensity Distribution
    const intensityDistributionData = useMemo(() => {
        const sessions = getSessions(90)
        const distribution = {
            easy: 0,
            moderate: 0,
            challenging: 0,
        }

        sessions.forEach((session) => {
            const exertionLevel = session.exertionLevel
            if (exertionLevel) {
                if (exertionLevel >= 1 && exertionLevel <= 3) {
                    distribution.easy++
                } else if (exertionLevel >= 4 && exertionLevel <= 7) {
                    distribution.moderate++
                } else if (exertionLevel >= 8 && exertionLevel <= 10) {
                    distribution.challenging++
                }
            }
        })

        return [
            {level: 'easy', value: distribution.easy},
            {level: 'moderate', value: distribution.moderate},
            {level: 'challenging', value: distribution.challenging},
        ]
    }, [getSessions])

    // Calculate additional stats
    const recentSessions = getSessions(30)
    const avgSessionDuration = recentSessions.length > 0
        ? Math.round(recentSessions.reduce((sum, s) => sum + getSessionDurationMinutes(s), 0) / recentSessions.length)
        : 0
    const thisWeekSessions = recentSessions.filter(s => {
        const sessionDate = new Date(s.endTime ?? s.startTime)
        const weekAgo = subDays(new Date(), 7)
        return sessionDate >= weekAgo
    }).length
    const statsCards = [
        {
            icon: Activity,
            label: t("stats.totalSessions.label"),
            value: t("stats.totalSessions.value", {count: exerciseStats.totalSessions}),
            color: "blue" as const,
        },
        {
            icon: Flame,
            label: t("stats.currentStreak.label"),
            value: t("stats.currentStreak.value", {count: exerciseStats.currentStreak}),
            color: "blue" as const,
        },
        {
            icon: Clock,
            label: t("stats.avgSession.label"),
            value: t("stats.avgSession.value", {minutes: avgSessionDuration}),
            color: "blue" as const,
        },
        {
            icon: Calendar,
            label: t("stats.thisWeekSessions.label"),
            value: t("stats.thisWeekSessions.value", {count: thisWeekSessions}),
            color: "blue" as const,
        },
    ]

    const exerciseCategoryLabels: Record<string, string> = {
        cardio: t("exerciseTypes.cardio"),
        strength: t("exerciseTypes.strength"),
        flexibility: t("exerciseTypes.flexibility"),
        balance: t("exerciseTypes.balance"),
        yoga: t("exerciseTypes.yoga"),
        hiit: t("exerciseTypes.hiit"),
        other: t("exerciseTypes.other"),
    }

    const formatCategory = (category: string) => {
        if (exerciseCategoryLabels[category]) {
            return exerciseCategoryLabels[category]
        }
        return category
            .split(/[\s_-]+/)
            .map(part => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ')
    }

    const localizedExerciseTypeData = exerciseTypeData.map(({category, value}) => ({
        name: formatCategory(category),
        value,
    }))

    const localizedTimeOfDayData = TIME_OF_DAY_ORDER.map(period => {
        const entry = timeOfDayData.find((item) => item.period === period)
        return {
            time: t(`timeOfDay.periods.${period}` as any),
            count: entry?.count ?? 0,
        }
    })

    const localizedIntensityData = intensityDistributionData.map(({level, value}) => {
        const color = INTENSITY_COLORS[level as keyof typeof INTENSITY_COLORS]
        return {
            level,
            name: t(`intensity.levels.${level}.label` as any),
            fullName: t(`intensity.levels.${level}.full` as any),
            value,
            color,
        }
    })

    const intensityHasData = localizedIntensityData.some(d => d.value > 0)

    return (
        <div className="space-y-6">
            {/* Stats Overview - Primary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statsCards.map((card, index) => (
                    <StatsCard
                        key={index}
                        icon={card.icon}
                        label={card.label}
                        value={card.value}
                        color={card.color}
                    />
                ))}
            </div>

            {/* Activity Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* Activity Heatmap */}
                <Card className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                                <Calendar className="h-4 w-4 text-blue-600"/>
                            </div>
                            <div>
                                <CardTitle
                                    className="text-base text-slate-900">{t("activityCalendar.title")}</CardTitle>
                                <CardDescription
                                    className="text-xs">{t("activityCalendar.description")}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <ActivityHeatmap sessions={getSessions(90)}/>
                    </CardContent>
                </Card>


                {/*<Card className="border-2 border-slate-200">*/}
                {/*    <CardHeader className="pb-3">*/}
                {/*        <div className="flex items-center gap-2">*/}
                {/*            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">*/}
                {/*                <BarChart3 className="h-4 w-4 text-blue-600"/>*/}
                {/*            </div>*/}
                {/*            <div>*/}
                {/*                <CardTitle className="text-base text-slate-900">Daily Sessions</CardTitle>*/}
                {/*                <CardDescription className="text-xs">Last 30 days</CardDescription>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </CardHeader>*/}
                {/*    <CardContent className="pt-0">*/}
                {/*        <ResponsiveContainer width="100%" height={240}>*/}
                {/*            <BarChart data={chartData}>*/}
                {/*                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>*/}
                {/*                <XAxis*/}
                {/*                    dataKey="date"*/}
                {/*                    tick={{fontSize: 11, fill: '#64748b'}}*/}
                {/*                    interval="preserveStartEnd"*/}
                {/*                />*/}
                {/*                <YAxis allowDecimals={false} tick={{fontSize: 11, fill: '#64748b'}}/>*/}
                {/*                <Tooltip/>*/}
                {/*                <Bar dataKey="sessions" fill="#2563eb" name="Sessions" radius={[4, 4, 0, 0]}/>*/}
                {/*            </BarChart>*/}
                {/*        </ResponsiveContainer>*/}
                {/*    </CardContent>*/}
                {/*</Card>*/}

                {/* Session Duration Trends */}
                <Card className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                                <TrendingUp className="h-4 w-4 text-blue-600"/>
                            </div>
                            <div>
                                <CardTitle className="text-base text-slate-900">{t("durationTrends.title")}</CardTitle>
                                <CardDescription className="text-xs">{t("durationTrends.description")}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {durationTrendData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={durationTrendData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>
                                    <XAxis dataKey="date" tick={{fontSize: 11, fill: '#64748b'}}/>
                                    <YAxis tick={{fontSize: 11, fill: '#64748b'}}/>
                                    <Tooltip/>
                                    <Line
                                        type="monotone"
                                        dataKey="duration"
                                        stroke="#2563eb"
                                        strokeWidth={2}
                                        name={t("durationTrends.seriesLabel")}
                                        dot={{fill: '#2563eb', r: 4}}
                                        activeDot={{r: 6}}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-[240px] flex items-center justify-center text-slate-500 text-sm">
                                {t("durationTrends.emptyState")}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/*<Card className="border-2 border-slate-200">*/}
                {/*    <CardHeader className="pb-3">*/}
                {/*        <div className="flex items-center gap-2">*/}
                {/*            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">*/}
                {/*                <TrendingUp className="h-4 w-4 text-blue-600"/>*/}
                {/*            </div>*/}
                {/*            <div>*/}
                {/*                <CardTitle className="text-base text-slate-900">Weekly Overview</CardTitle>*/}
                {/*                <CardDescription className="text-xs">Last 12 weeks</CardDescription>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </CardHeader>*/}
                {/*    <CardContent className="pt-0">*/}
                {/*        <ResponsiveContainer width="100%" height={240}>*/}
                {/*            <BarChart data={weeklyData}>*/}
                {/*                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>*/}
                {/*                <XAxis dataKey="week" tick={{fontSize: 10, fill: '#64748b'}} angle={-45}*/}
                {/*                       textAnchor="end" height={60}/>*/}
                {/*                <YAxis tick={{fontSize: 11, fill: '#64748b'}}/>*/}
                {/*                <Tooltip/>*/}
                {/*                <Bar dataKey="sessions" fill="#2563eb" name="Sessions" radius={[4, 4, 0, 0]}/>*/}
                {/*            </BarChart>*/}
                {/*        </ResponsiveContainer>*/}
                {/*    </CardContent>*/}
                {/*</Card>*/}
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Exercise Type Breakdown */}
                <Card className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                                <Activity className="h-4 w-4 text-blue-600"/>
                            </div>
                            <div>
                                <CardTitle
                                    className="text-base text-slate-900">{t("exerciseTypesCard.title")}</CardTitle>
                                <CardDescription
                                    className="text-xs">{t("exerciseTypesCard.description")}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {localizedExerciseTypeData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={220}>
                                <PieChart>
                                    <Pie
                                        data={localizedExerciseTypeData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({name, percent}: any) =>
                                            t("exerciseTypesCard.sliceLabel", {
                                                name: typeof name === 'string' ? name : '',
                                                percent: Math.round(((percent ?? 0) * 100)),
                                            })
                                        }
                                        outerRadius={70}
                                        fill="#2563eb"
                                        dataKey="value"
                                    >
                                        {localizedExerciseTypeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={`hsl(217, 91%, ${65 - index * 10}%)`}/>
                                        ))}
                                    </Pie>
                                    <Tooltip/>
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-[220px] flex items-center justify-center text-slate-500 text-sm">
                                {t("labels.noData")}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Intensity Distribution */}
                <Card className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                                <Target className="h-4 w-4 text-blue-600"/>
                            </div>
                            <div>
                                <CardTitle
                                    className="text-base text-slate-900">{t("intensityDistribution.title")}</CardTitle>
                                <CardDescription
                                    className="text-xs">{t("intensityDistribution.description")}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        {intensityHasData ? (
                            <ResponsiveContainer width="100%" height={220}>
                                <BarChart data={localizedIntensityData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>
                                    <XAxis dataKey="name" tick={{fontSize: 11, fill: '#64748b'}}/>
                                    <YAxis tick={{fontSize: 11, fill: '#64748b'}}/>
                                    <Tooltip
                                        formatter={(value: number, name: string, item: any) => {
                                            const fallback = item?.payload?.fullName ?? name
                                            return [value, fallback]
                                        }}
                                    />
                                    <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]}
                                         name={t("labels.sessions")}>
                                        {localizedIntensityData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-[220px] flex items-center justify-center text-slate-500 text-sm">
                                {t("labels.noData")}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Time of Day Analysis */}
                <Card className="border-2 border-slate-200">
                    <CardHeader className="pb-3">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                                <Clock className="h-4 w-4 text-blue-600"/>
                            </div>
                            <div>
                                <CardTitle className="text-base text-slate-900">{t("timeOfDay.title")}</CardTitle>
                                <CardDescription className="text-xs">{t("timeOfDay.description")}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={localizedTimeOfDayData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>
                                <XAxis dataKey="time" tick={{fontSize: 9, fill: '#64748b'}} angle={-20} textAnchor="end"
                                       height={70}/>
                                <YAxis tick={{fontSize: 11, fill: '#64748b'}}/>
                                <Tooltip/>
                                <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} name={t("labels.sessions")}/>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Progress Milestones */}
            <Card className="border-2 border-slate-200">
                <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-blue-600/10 flex items-center justify-center">
                            <Trophy className="h-4 w-4 text-blue-600"/>
                        </div>
                        <div>
                            <CardTitle className="text-base text-slate-900">{t("milestones.title")}</CardTitle>
                            <CardDescription className="text-xs">{t("milestones.description")}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="pt-0">
                    {milestones.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {milestones.map((milestone, index) => (
                                <MilestoneCard key={index} milestone={milestone}/>
                            ))}
                        </div>
                    ) : (
                        <div className="py-8 text-center text-slate-500 text-sm">
                            {t("milestones.emptyState")}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
