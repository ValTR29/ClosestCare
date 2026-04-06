"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  TrendingUp,
  Search,
  Clock,
  Target,
  Users,
  BarChart3,
  Eye,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react'

interface SearchAnalytics {
  query: string
  count: number
  resultCount: number
  avgDuration: number
  trend: 'up' | 'down' | 'stable'
  lastSearched: Date
}

interface SearchInsights {
  totalSearches: number
  uniqueQueries: number
  avgResultsPerSearch: number
  popularCategories: Array<{ category: string; count: number; percentage: number }>
  noResultQueries: string[]
  searchTrends: SearchAnalytics[]
  timeDistribution: Array<{ hour: number; searches: number }>
}

interface SearchAnalyticsProps {
  currentQuery?: string
  resultCount?: number
  onSuggestionClick?: (query: string) => void
}

export function SearchAnalytics({ currentQuery, resultCount, onSuggestionClick }: SearchAnalyticsProps) {
  const [analytics, setAnalytics] = useState<SearchInsights | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // Mock analytics data - in a real app, this would come from an API
  const generateMockAnalytics = useCallback((): SearchInsights => {
    return {
      totalSearches: 1247,
      uniqueQueries: 324,
      avgResultsPerSearch: 8.3,
      popularCategories: [
        { category: 'Memory Games', count: 89, percentage: 28 },
        { category: 'Word Puzzles', count: 76, percentage: 24 },
        { category: 'Math Games', count: 45, percentage: 14 },
        { category: 'Visual Puzzles', count: 38, percentage: 12 },
        { category: 'Executive Function', count: 32, percentage: 10 },
        { category: 'Assessment Tools', count: 38, percentage: 12 }
      ],
      noResultQueries: [
        'brain training',
        'dementia prevention',
        'cognitive rehabilitation',
        'neuroplasticity exercises'
      ],
      searchTrends: [
        {
          query: 'memory games',
          count: 89,
          resultCount: 12,
          avgDuration: 2.3,
          trend: 'up',
          lastSearched: new Date()
        },
        {
          query: 'word puzzles',
          count: 76,
          resultCount: 8,
          avgDuration: 1.8,
          trend: 'up',
          lastSearched: new Date()
        },
        {
          query: 'math challenge',
          count: 45,
          resultCount: 6,
          avgDuration: 1.4,
          trend: 'stable',
          lastSearched: new Date()
        },
        {
          query: 'attention training',
          count: 32,
          resultCount: 4,
          avgDuration: 2.1,
          trend: 'down',
          lastSearched: new Date()
        }
      ],
      timeDistribution: [
        { hour: 9, searches: 45 },
        { hour: 10, searches: 67 },
        { hour: 11, searches: 89 },
        { hour: 14, searches: 78 },
        { hour: 15, searches: 92 },
        { hour: 16, searches: 56 },
        { hour: 19, searches: 41 },
        { hour: 20, searches: 38 }
      ]
    }
  }, [])

  useEffect(() => {
    // Simulate loading analytics data
    const timer = setTimeout(() => {
      setAnalytics(generateMockAnalytics())
    }, 500)

    return () => clearTimeout(timer)
  }, [generateMockAnalytics])

  // Track current search
  useEffect(() => {
    if (currentQuery && resultCount !== undefined) {
      // In a real app, this would send analytics data to the backend
      console.log('Search tracked:', { query: currentQuery, results: resultCount, timestamp: new Date() })
    }
  }, [currentQuery, resultCount])

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="h-3 w-3 text-green-500" />
      case 'down':
        return <ArrowDown className="h-3 w-3 text-red-500" />
      default:
        return <Minus className="h-3 w-3 text-gray-500" />
    }
  }

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'down':
        return 'text-red-600 bg-red-50 border-red-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  if (!analytics) {
    return null
  }

  if (!isVisible) {
    return (
      <Card className="w-full border-dashed border-2 border-gray-200">
        <CardContent className="py-6">
          <div className="text-center">
            <Button
              variant="ghost"
              onClick={() => setIsVisible(true)}
              className="flex items-center gap-2 text-gray-600"
            >
              <BarChart3 className="h-4 w-4" />
              Show Search Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Overview Stats */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-secondary" />
            Search Analytics
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="text-gray-500"
          >
            Hide
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{analytics.totalSearches.toLocaleString()}</div>
              <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Search className="h-3 w-3" />
                Total Searches
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{analytics.uniqueQueries}</div>
              <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Target className="h-3 w-3" />
                Unique Queries
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{analytics.avgResultsPerSearch}</div>
              <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Eye className="h-3 w-3" />
                Avg Results
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{analytics.noResultQueries.length}</div>
              <div className="text-sm text-gray-600">
                No Results
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Popular Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Popular Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.popularCategories.map((category, index) => (
                <div key={category.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      #{index + 1}
                    </Badge>
                    <button
                      className="text-sm font-medium text-left hover:text-primary transition-colors"
                      onClick={() => onSuggestionClick?.(category.category.toLowerCase())}
                    >
                      {category.category}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-gray-600">{category.count}</div>
                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-secondary rounded-full"
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Search Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" />
              Search Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.searchTrends.map((trend) => (
                <div key={trend.query} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <button
                      className="text-sm font-medium text-left hover:text-primary transition-colors"
                      onClick={() => onSuggestionClick?.(trend.query)}
                    >
                      {trend.query}
                    </button>
                    <div className="text-xs text-gray-500">
                      {trend.count} searches • {trend.resultCount} avg results
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-xs border ${getTrendColor(trend.trend)}`}>
                      {getTrendIcon(trend.trend)}
                      <span className="ml-1">{trend.count}</span>
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Improvement Suggestions */}
      {analytics.noResultQueries.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
              <Target className="h-4 w-4" />
              Content Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-amber-700 mb-3">
              Users are searching for these topics but finding no results:
            </p>
            <div className="flex flex-wrap gap-2">
              {analytics.noResultQueries.map((query) => (
                <Badge key={query} variant="outline" className="bg-white border-amber-300 text-amber-700">
                  {query}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Real-time Search Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-4 w-4 text-green-500" />
            Search Activity (Last 24h)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-1 h-20">
            {analytics.timeDistribution.map((data) => (
              <div key={data.hour} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-secondary rounded-t"
                  style={{
                    height: `${(data.searches / Math.max(...analytics.timeDistribution.map(d => d.searches))) * 64}px`,
                    minHeight: '4px'
                  }}
                />
                <div className="text-xs text-gray-500 mt-1">{data.hour}h</div>
              </div>
            ))}
          </div>
          <div className="text-center text-xs text-gray-500 mt-2">
            Peak activity: {Math.max(...analytics.timeDistribution.map(d => d.searches))} searches at{' '}
            {analytics.timeDistribution.find(d => d.searches === Math.max(...analytics.timeDistribution.map(d => d.searches)))?.hour}:00
          </div>
        </CardContent>
      </Card>
    </div>
  )
}