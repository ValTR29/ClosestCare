"use client"

import { useExerciseProgress } from '@/hooks/useExerciseProgress'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Activity,
  Calendar,
  Clock,
  TrendingUp,
  Flame,
  Award,
  Target,
  BarChart3,
} from 'lucide-react'
import { ExerciseSessionData } from '@/types/exercise-session'

export function ExerciseProgressDashboard() {
  const {
    getRecentSessions,
    getTotalStats,
    getCurrentStreak,
  } = useExerciseProgress()

  const stats = getTotalStats()
  const currentStreak = getCurrentStreak()
  const recentSessions = getRecentSessions(7)

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.totalSessions}</div>
                <div className="text-sm text-gray-600">Total Sessions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.totalDuration}</div>
                <div className="text-sm text-gray-600">Total Minutes</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Flame className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{currentStreak}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.thisWeek}</div>
                <div className="text-sm text-gray-600">This Week</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Activity (Last 7 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentSessions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="h-12 w-12 mx-auto mb-3 text-gray-400" />
              <p>No recent activity</p>
              <p className="text-sm">Start exercising to see your progress here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentSessions.map((session) => (
                <SessionCard key={session.id} session={session} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Achievements */}
      {stats.totalSessions > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stats.totalSessions >= 1 && (
                <AchievementBadge
                  icon={<Activity className="h-6 w-6" />}
                  title="First Steps"
                  description="Completed your first session"
                  color="blue"
                />
              )}

              {stats.totalSessions >= 10 && (
                <AchievementBadge
                  icon={<TrendingUp className="h-6 w-6" />}
                  title="Getting Strong"
                  description="Completed 10 sessions"
                  color="green"
                />
              )}

              {currentStreak >= 3 && (
                <AchievementBadge
                  icon={<Flame className="h-6 w-6" />}
                  title="On Fire!"
                  description={`${currentStreak} day streak`}
                  color="orange"
                />
              )}

              {currentStreak >= 7 && (
                <AchievementBadge
                  icon={<Flame className="h-6 w-6" />}
                  title="Consistency King"
                  description="7 day streak!"
                  color="red"
                />
              )}

              {stats.totalDuration >= 60 && (
                <AchievementBadge
                  icon={<Clock className="h-6 w-6" />}
                  title="Hour Power"
                  description="1 hour of exercise"
                  color="purple"
                />
              )}

              {stats.uniqueActivities >= 5 && (
                <AchievementBadge
                  icon={<Target className="h-6 w-6" />}
                  title="Variety Master"
                  description="Tried 5+ activities"
                  color="pink"
                />
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Weekly Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-gray-900">
                {stats.thisWeek}
              </div>
              <div className="text-sm text-gray-600 mt-1">Sessions</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-gray-900">
                {Math.round(stats.averageExertionLevel * 10) / 10}
              </div>
              <div className="text-sm text-gray-600 mt-1">Avg Effort</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-gray-900">
                {stats.uniqueActivities}
              </div>
              <div className="text-sm text-gray-600 mt-1">Activities</div>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-gray-900">
                {currentStreak}
              </div>
              <div className="text-sm text-gray-600 mt-1">Day Streak</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SessionCard({ session }: { session: ExerciseSessionData }) {
  const date = new Date(session.endTime || session.startTime)
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  const duration = Math.floor(session.duration / 60)

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-4">
        <div
          className={`p-3 rounded-lg ${
            session.completed ? 'bg-green-100' : 'bg-gray-100'
          }`}
        >
          <Activity
            className={`h-5 w-5 ${
              session.completed ? 'text-green-600' : 'text-gray-600'
            }`}
          />
        </div>

        <div>
          <h4 className="font-semibold">{session.activity.title}</h4>
          <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
            <span>{formattedDate}</span>
            <span>•</span>
            <span>{formattedTime}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-semibold">{duration} min</div>
          {session.exertionLevel && (
            <div className="text-sm text-gray-600">
              Effort: {session.exertionLevel}/10
            </div>
          )}
        </div>

        <Badge
          variant={session.completed ? 'default' : 'outline'}
          className={session.completed ? 'bg-green-600' : ''}
        >
          {session.completed ? 'Completed' : session.status}
        </Badge>
      </div>
    </div>
  )
}

interface AchievementBadgeProps {
  icon: React.ReactNode
  title: string
  description: string
  color: 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'pink'
}

function AchievementBadge({
  icon,
  title,
  description,
  color,
}: AchievementBadgeProps) {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 border-blue-300',
    green: 'bg-green-100 text-green-600 border-green-300',
    orange: 'bg-orange-100 text-orange-600 border-orange-300',
    red: 'bg-red-100 text-red-600 border-red-300',
    purple: 'bg-purple-100 text-purple-600 border-purple-300',
    pink: 'bg-pink-100 text-pink-600 border-pink-300',
  }

  return (
    <div className={`border-2 rounded-lg p-4 ${colorClasses[color]}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">{icon}</div>
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm mt-1 opacity-90">{description}</p>
        </div>
      </div>
    </div>
  )
}
