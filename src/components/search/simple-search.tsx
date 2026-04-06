"use client"

import React, { useState, useCallback, useMemo, forwardRef, useImperativeHandle, useRef, useEffect } from 'react'
import { Search, X, Clock, Brain, Target, ClipboardList, Zap, MessageSquare, Timer, Rocket, AlarmClock } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import type { CognitiveActivity } from '@/types/cognitive-activity'

export interface SimpleSearchActivity extends Pick<CognitiveActivity, 'id' | 'title' | 'description' | 'duration' | 'difficulty' | 'cognitiveAreas' | 'isInstrument' | 'gameUrl' | 'gameType' | 'instrumentType'> {
  image?: CognitiveActivity['image']
  materials?: CognitiveActivity['materials']
  steps?: CognitiveActivity['steps']
  benefits?: CognitiveActivity['benefits']
  tips?: CognitiveActivity['tips']
  instructions?: CognitiveActivity['instructions']
}

interface SimpleSearchProps {
  activities: SimpleSearchActivity[]
  onFilteredResults: (filtered: SimpleSearchActivity[]) => void
  placeholder?: string
}

export interface SimpleSearchRef {
  triggerSearch: (query: string, category?: string) => void
}

export const SimpleSearch = forwardRef<SimpleSearchRef, SimpleSearchProps>((props, ref) => {
  const {
    activities,
    onFilteredResults,
    placeholder = "Search assessments..."
  } = props
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDuration, setSelectedDuration] = useState<string>('all')
  const [isSearching] = useState(false)
  const [searchFeedback] = useState('')

  // Simplified categories for elderly users
  const categories = [
    { id: 'all', name: 'All Assessments', icon: ClipboardList, count: activities.length },
    { id: 'memory', name: 'Memory Tests', icon: Brain, count: activities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('memory'))).length },
    { id: 'attention', name: 'Attention Tests', icon: Target, count: activities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('attention'))).length },
    { id: 'language', name: 'Language Tests', icon: MessageSquare, count: activities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('language'))).length },
    { id: 'quick', name: 'Quick Tests (Under 15 min)', icon: Zap, count: activities.filter(a => a.duration < 15).length }
  ]

  const durations = [
    { id: 'all', name: 'Any Duration', icon: AlarmClock },
    { id: 'short', name: 'Short (Under 15 min)', icon: Rocket },
    { id: 'medium', name: 'Medium (15-30 min)', icon: Timer },
    { id: 'long', name: 'Longer (Over 30 min)', icon: Clock }
  ]

  // Simple search function
  const searchActivities = useCallback((query: string, activity: SimpleSearchActivity): boolean => {
    if (!query.trim()) return true

    const queryLower = query.toLowerCase().trim()

    // Search in title
    if (activity.title.toLowerCase().includes(queryLower)) return true

    // Search in description
    if (activity.description.toLowerCase().includes(queryLower)) return true

    // Search in cognitive areas
    if (activity.cognitiveAreas.some(area => area.toLowerCase().includes(queryLower))) return true

    return false
  }, [])

  // Enhanced filter with loading state
  /*
  const performSearch = useCallback(async () => {
    setIsSearching(true)
    setSearchFeedback('Searching...')

    // Simulate async search for better UX
    await new Promise(resolve => setTimeout(resolve, 300))

    const filtered = activities.filter(activity => {
      // Text search
      if (!searchActivities(searchQuery, activity)) return false

      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'memory' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('memory'))) return false
        if (selectedCategory === 'attention' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('attention'))) return false
        if (selectedCategory === 'language' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('language'))) return false
        if (selectedCategory === 'quick' && activity.duration >= 15) return false
      }

      // Duration filter
      if (selectedDuration !== 'all') {
        if (selectedDuration === 'short' && activity.duration >= 15) return false
        if (selectedDuration === 'medium' && (activity.duration < 15 || activity.duration > 30)) return false
        if (selectedDuration === 'long' && activity.duration <= 30) return false
      }

      return true
    })

    setSearchFeedback(`Found ${filtered.length} ${filtered.length === 1 ? 'assessment' : 'assessments'}`)
    setIsSearching(false)
    onFilteredResults(filtered)
  }, [activities, searchQuery, selectedCategory, selectedDuration, searchActivities, onFilteredResults])
  */

  // Filter activities
  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      // Text search
      if (!searchActivities(searchQuery, activity)) return false

      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'memory' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('memory'))) return false
        if (selectedCategory === 'attention' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('attention'))) return false
        if (selectedCategory === 'language' && !activity.cognitiveAreas.some(area => area.toLowerCase().includes('language'))) return false
        if (selectedCategory === 'quick' && activity.duration >= 15) return false
      }

      // Duration filter
      if (selectedDuration !== 'all') {
        if (selectedDuration === 'short' && activity.duration >= 15) return false
        if (selectedDuration === 'medium' && (activity.duration < 15 || activity.duration > 30)) return false
        if (selectedDuration === 'long' && activity.duration <= 30) return false
      }

      return true
    })
  }, [activities, searchQuery, selectedCategory, selectedDuration, searchActivities])

  // Expose methods through ref
  useImperativeHandle(ref, () => ({
    triggerSearch: (query: string, category?: string) => {
      setSearchQuery(query)
      if (category) {
        setSelectedCategory(category)
      }
    }
  }), [])

  // Update results when filters change - use useRef to avoid dependency issues
  const onFilteredResultsRef = useRef(onFilteredResults)
  onFilteredResultsRef.current = onFilteredResults

  useEffect(() => {
    onFilteredResultsRef.current(filteredActivities)
  }, [filteredActivities])

  const clearSearch = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedDuration('all')
  }

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedDuration !== 'all'

  return (
    <Card className="w-full border-2 border-gray-200 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-xl select-text">
            <Search className="h-6 w-6 text-secondary" />
            Find Assessment
          </CardTitle>
          {hasActiveFilters && (
            <Button
              onClick={clearSearch}
              variant="outline"
              size="sm"
              className="text-sm hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all duration-200 min-h-[40px]"
            >
              <X className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>

        {/* Search feedback */}
        {(isSearching || searchFeedback) && (
          <div className="mt-3 flex items-center gap-2">
            {isSearching && <LoadingSpinner size="sm" />}
            <span className="text-sm text-gray-600 select-text">{searchFeedback}</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Simple Search Box */}
        <div className="space-y-3">
          <label className="text-lg font-medium text-gray-800 select-text">Search by name:</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder={placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 text-lg py-4 border-2 border-gray-300 focus:border hover:border-gray-400 transition-all duration-200 min-h-[52px] text-gray-900"
              aria-label="Search assessments by name"
            />
          </div>
        </div>

        {/* Category Buttons */}
        <div className="space-y-3">
          <label className="text-lg font-medium text-gray-800 select-text">Choose a category:</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`min-h-[68px] text-left justify-start p-4 transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white border-primary shadow-lg transform scale-[1.02]'
                    : 'bg-white hover:bg-secondary hover:border hover:shadow-md hover:transform hover:scale-[1.01] border-gray-300'
                }`}
                aria-pressed={selectedCategory === category.id}
                aria-label={`Select ${category.name} category, ${category.count} assessments available`}
              >
                <div className="flex items-center gap-3 w-full">
                  <category.icon className="h-6 w-6 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-base select-text">{category.name}</div>
                    <div className="text-sm opacity-75 select-text">{category.count} available</div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Duration Buttons */}
        <div className="space-y-3">
          <label className="text-lg font-medium text-gray-800 select-text">How much time do you have?</label>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {durations.map((duration) => (
              <Button
                key={duration.id}
                onClick={() => setSelectedDuration(duration.id)}
                variant={selectedDuration === duration.id ? "default" : "outline"}
                className={`min-h-[56px] text-center p-3 transition-all duration-200 ${
                  selectedDuration === duration.id
                    ? 'bg-green-600 text-white border-green-600 shadow-lg transform scale-[1.02]'
                    : 'bg-white hover:bg-green-50 hover:border-green-300 hover:shadow-md hover:transform hover:scale-[1.01] border-gray-300'
                }`}
                aria-pressed={selectedDuration === duration.id}
                aria-label={`Select ${duration.name} duration filter`}
              >
                <div className="flex items-center justify-center gap-2">
                  <duration.icon className="h-5 w-5 flex-shrink-0" />
                  <div className="font-semibold text-sm select-text">{duration.name}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Results Summary */}
        {hasActiveFilters && (
          <div className="bg-secondary p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-secondary" />
                <span className="font-medium text-primary">
                  Found {filteredActivities.length} assessment{filteredActivities.length !== 1 ? 's' : ''}
                </span>
              </div>
              {searchQuery && (
                <Badge variant="secondary" className="bg-accent text-primary">
                  &quot;{searchQuery}&quot;
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
})

SimpleSearch.displayName = 'SimpleSearch'
