"use client"

import React, { useState, useCallback, useMemo, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Search,
  Filter,
  X,
  Clock,
  Brain,
  Target,
  Hash,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
// import { useTranslations } from 'next-intl'
import { SearchSuggestions } from './search-suggestions'
import { SearchAnalytics } from './search-analytics'

export interface FilterCriteria {
  searchQuery: string
  difficulty: 'all' | 'easy' | 'moderate' | 'challenging' | 'assessment'
  maxDuration: number
  minDuration: number
  cognitiveAreas: string[]
  assessmentType: 'all' | 'screening' | 'memory' | 'attention' | 'executive' | 'visuospatial' | 'language' | 'motor' | 'social'
  materials: string[]
  benefits: string[]
  gameType: string
  sortBy: 'relevance' | 'duration' | 'difficulty' | 'title' | 'newest'
  sortOrder: 'asc' | 'desc'
}

export interface Activity {
  id: string
  title: string
  description: string
  duration: number
  difficulty: string
  cognitiveAreas: string[]
  materials: string[]
  benefits: string[]
  gameType?: string
  gameUrl?: string
  isInstrument?: boolean
  instrumentType?: string
}

interface AdvancedSearchFilterProps {
  activities: Activity[]
  onFilteredResults: (filteredActivities: Activity[], activeFilters: FilterCriteria) => void
  showAssessmentFilters?: boolean
  placeholder?: string
}

export function AdvancedSearchFilter({
  activities,
  onFilteredResults,
  showAssessmentFilters = false,
  placeholder = "Search activities..."
}: AdvancedSearchFilterProps) {
  // const t = useTranslations('Search')

  const [filters, setFilters] = useState<FilterCriteria>({
    searchQuery: '',
    difficulty: 'all',
    maxDuration: 60,
    minDuration: 0,
    cognitiveAreas: [],
    assessmentType: 'all',
    materials: [],
    benefits: [],
    gameType: 'all',
    sortBy: 'relevance',
    sortOrder: 'desc'
  })

  const [isExpanded, setIsExpanded] = useState(false)
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [popularSearches] = useState([
    'memory games', 'word puzzles', 'math challenge', 'visuospatial',
    'assessment tools', 'executive function', 'attention training'
  ])

  // Extract unique values from activities for filter options
  const filterOptions = useMemo(() => {
    const cognitiveAreas = new Set<string>()
    const materials = new Set<string>()
    const benefits = new Set<string>()
    const gameTypes = new Set<string>()

    activities.forEach(activity => {
      activity.cognitiveAreas.forEach(area => cognitiveAreas.add(area))
      activity.materials.forEach(material => materials.add(material))
      activity.benefits.forEach(benefit => benefits.add(benefit))
      if (activity.gameType) gameTypes.add(activity.gameType)
    })

    return {
      cognitiveAreas: Array.from(cognitiveAreas).sort(),
      materials: Array.from(materials).sort(),
      benefits: Array.from(benefits).sort(),
      gameTypes: Array.from(gameTypes).sort()
    }
  }, [activities])

  // Advanced search function with fuzzy matching
  const searchActivities = useCallback((query: string, activity: Activity): number => {
    if (!query.trim()) return 1

    const queryLower = query.toLowerCase().trim()
    const queryWords = queryLower.split(/\s+/)

    let score = 0

    // Title match (highest weight)
    const titleLower = activity.title.toLowerCase()
    if (titleLower.includes(queryLower)) {
      score += titleLower.startsWith(queryLower) ? 10 : 8
    }

    // Word-by-word title matching
    queryWords.forEach(word => {
      if (titleLower.includes(word)) {
        score += 5
      }
    })

    // Description match
    const descriptionLower = activity.description.toLowerCase()
    if (descriptionLower.includes(queryLower)) {
      score += 4
    }

    queryWords.forEach(word => {
      if (descriptionLower.includes(word)) {
        score += 2
      }
    })

    // Cognitive areas match
    activity.cognitiveAreas.forEach(area => {
      const areaLower = area.toLowerCase()
      if (areaLower.includes(queryLower)) score += 6
      queryWords.forEach(word => {
        if (areaLower.includes(word)) score += 3
      })
    })

    // Benefits match
    activity.benefits.forEach(benefit => {
      const benefitLower = benefit.toLowerCase()
      if (benefitLower.includes(queryLower)) score += 3
      queryWords.forEach(word => {
        if (benefitLower.includes(word)) score += 1
      })
    })

    // Materials match
    activity.materials.forEach(material => {
      const materialLower = material.toLowerCase()
      if (materialLower.includes(queryLower)) score += 2
    })

    // Instrument type match (for assessments)
    if (activity.instrumentType) {
      const instrumentLower = activity.instrumentType.toLowerCase()
      if (instrumentLower.includes(queryLower)) score += 6
    }

    return score
  }, [])

  // Filter and sort activities
  const filteredActivities = useMemo(() => {
    const results = activities.filter(activity => {
      // Search query filter
      if (filters.searchQuery.trim()) {
        const searchScore = searchActivities(filters.searchQuery, activity)
        if (searchScore === 0) return false
        // Add search score to activity for sorting
        ;(activity as any).searchScore = searchScore
      }

      // Difficulty filter
      if (filters.difficulty !== 'all') {
        const activityDifficulty = activity.difficulty.toLowerCase()
        if (filters.difficulty === 'assessment') {
          if (!activity.isInstrument && activityDifficulty !== 'assessment') return false
        } else if (activityDifficulty !== filters.difficulty) {
          return false
        }
      }

      // Duration filter
      if (activity.duration < filters.minDuration || activity.duration > filters.maxDuration) {
        return false
      }

      // Cognitive areas filter
      if (filters.cognitiveAreas.length > 0) {
        const hasMatchingArea = filters.cognitiveAreas.some(area =>
          activity.cognitiveAreas.some(activityArea =>
            activityArea.toLowerCase().includes(area.toLowerCase())
          )
        )
        if (!hasMatchingArea) return false
      }

      // Assessment type filter (for assessments)
      if (showAssessmentFilters && filters.assessmentType !== 'all') {
        if (filters.assessmentType === 'screening' && !activity.cognitiveAreas.some(area =>
          ['orientation', 'memory', 'attention'].includes(area.toLowerCase())
        )) {
          return false
        }
        if (filters.assessmentType === 'memory' && !activity.cognitiveAreas.some(area =>
          area.toLowerCase().includes('memory')
        )) {
          return false
        }
        // Add more assessment type filters as needed
      }

      // Materials filter
      if (filters.materials.length > 0) {
        const hasMatchingMaterial = filters.materials.some(material =>
          activity.materials.some(activityMaterial =>
            activityMaterial.toLowerCase().includes(material.toLowerCase())
          )
        )
        if (!hasMatchingMaterial) return false
      }

      // Benefits filter
      if (filters.benefits.length > 0) {
        const hasMatchingBenefit = filters.benefits.some(benefit =>
          activity.benefits.some(activityBenefit =>
            activityBenefit.toLowerCase().includes(benefit.toLowerCase())
          )
        )
        if (!hasMatchingBenefit) return false
      }

      // Game type filter
      if (filters.gameType !== 'all') {
        if (filters.gameType === 'activities' && activity.gameType) return false
        if (filters.gameType !== 'activities' && activity.gameType !== filters.gameType) return false
      }

      return true
    })

    // Sort results
    results.sort((a, b) => {
      const order = filters.sortOrder === 'asc' ? 1 : -1

      switch (filters.sortBy) {
        case 'relevance':
          const scoreA = (a as any).searchScore || 0
          const scoreB = (b as any).searchScore || 0
          return (scoreB - scoreA) * order

        case 'duration':
          return (a.duration - b.duration) * order

        case 'difficulty':
          const difficultyOrder = ['easy', 'moderate', 'challenging', 'assessment']
          const indexA = difficultyOrder.indexOf(a.difficulty.toLowerCase())
          const indexB = difficultyOrder.indexOf(b.difficulty.toLowerCase())
          return (indexA - indexB) * order

        case 'title':
          return a.title.localeCompare(b.title) * order

        case 'newest':
          return a.id.localeCompare(b.id) * -order // Assuming newer activities have later IDs

        default:
          return 0
      }
    })

    return results
  }, [activities, filters, searchActivities, showAssessmentFilters])

  // Update parent component when filters change
  useEffect(() => {
    onFilteredResults(filteredActivities, filters)
  }, [filteredActivities, filters, onFilteredResults])

  const handleFilterChange = useCallback((key: keyof FilterCriteria, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  const handleSearchSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (filters.searchQuery.trim() && !searchHistory.includes(filters.searchQuery.trim())) {
      setSearchHistory(prev => [filters.searchQuery.trim(), ...prev.slice(0, 4)])
    }
  }, [filters.searchQuery, searchHistory])

  const addFilter = useCallback((type: 'cognitiveAreas' | 'materials' | 'benefits', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value) ? prev[type] : [...prev[type], value]
    }))
  }, [])

  const removeFilter = useCallback((type: 'cognitiveAreas' | 'materials' | 'benefits', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].filter(item => item !== value)
    }))
  }, [])

  const clearAllFilters = useCallback(() => {
    setFilters({
      searchQuery: '',
      difficulty: 'all',
      maxDuration: 60,
      minDuration: 0,
      cognitiveAreas: [],
      assessmentType: 'all',
      materials: [],
      benefits: [],
      gameType: 'all',
      sortBy: 'relevance',
      sortOrder: 'desc'
    })
  }, [])

  const handleSuggestionClick = useCallback((suggestion: string) => {
    handleFilterChange('searchQuery', suggestion)
    if (!searchHistory.includes(suggestion)) {
      setSearchHistory(prev => [suggestion, ...prev.slice(0, 4)])
    }
  }, [handleFilterChange, searchHistory])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.searchQuery.trim()) count++
    if (filters.difficulty !== 'all') count++
    if (filters.maxDuration !== 60 || filters.minDuration !== 0) count++
    if (filters.cognitiveAreas.length > 0) count += filters.cognitiveAreas.length
    if (filters.assessmentType !== 'all') count++
    if (filters.materials.length > 0) count += filters.materials.length
    if (filters.benefits.length > 0) count += filters.benefits.length
    if (filters.gameType !== 'all') count++
    if (filters.sortBy !== 'relevance') count++
    return count
  }, [filters])

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-secondary" />
            Search & Filter
          </CardTitle>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="bg-accent text-primary">
                {activeFilterCount} active
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder={placeholder}
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="pl-10 pr-4"
            />
            {filters.searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                onClick={() => handleFilterChange('searchQuery', '')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Search Suggestions */}
          {!filters.searchQuery && (
            <div className="space-y-2">
              {searchHistory.length > 0 && (
                <div>
                  <div className="text-xs text-gray-500 mb-1">Recent searches:</div>
                  <div className="flex flex-wrap gap-1">
                    {searchHistory.map((search, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="h-6 text-xs"
                        onClick={() => handleFilterChange('searchQuery', search)}
                      >
                        {search}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <div className="text-xs text-gray-500 mb-1">Popular searches:</div>
                <div className="flex flex-wrap gap-1">
                  {popularSearches.map((search, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      size="sm"
                      className="h-6 text-xs text-primary hover:bg-secondary"
                      onClick={() => handleFilterChange('searchQuery', search)}
                    >
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </form>

        {/* Advanced Filters */}
        {isExpanded && (
          <div className="space-y-4 pt-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Difficulty Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  Difficulty Level
                </label>
                <Select value={filters.difficulty} onValueChange={(value) => handleFilterChange('difficulty', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="challenging">Challenging</SelectItem>
                    {showAssessmentFilters && <SelectItem value="assessment">Assessment</SelectItem>}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort Options */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-1">
                  <Hash className="h-3 w-3" />
                  Sort By
                </label>
                <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange('sortBy', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="title">Title A-Z</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="difficulty">Difficulty</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Assessment Type (for assessments page) */}
              {showAssessmentFilters && (
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1">
                    <Brain className="h-3 w-3" />
                    Assessment Type
                  </label>
                  <Select value={filters.assessmentType} onValueChange={(value) => handleFilterChange('assessmentType', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="screening">Screening</SelectItem>
                      <SelectItem value="memory">Memory</SelectItem>
                      <SelectItem value="attention">Attention</SelectItem>
                      <SelectItem value="executive">Executive Function</SelectItem>
                      <SelectItem value="visuospatial">Visuospatial</SelectItem>
                      <SelectItem value="language">Language</SelectItem>
                      <SelectItem value="motor">Motor Function</SelectItem>
                      <SelectItem value="social">Social Cognition</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            {/* Duration Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Duration Range: {filters.minDuration}-{filters.maxDuration} minutes
              </label>
              <div className="px-2">
                <Slider
                  value={[filters.minDuration, filters.maxDuration]}
                  onValueChange={([min, max]) => {
                    handleFilterChange('minDuration', min)
                    handleFilterChange('maxDuration', max)
                  }}
                  max={120}
                  min={0}
                  step={5}
                  className="w-full"
                />
              </div>
            </div>

            {/* Cognitive Areas Tags */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Cognitive Areas</label>
              <div className="flex flex-wrap gap-1">
                {filterOptions.cognitiveAreas.map(area => (
                  <Button
                    key={area}
                    variant={filters.cognitiveAreas.includes(area) ? 'default' : 'outline'}
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() =>
                      filters.cognitiveAreas.includes(area)
                        ? removeFilter('cognitiveAreas', area)
                        : addFilter('cognitiveAreas', area)
                    }
                  >
                    {area}
                  </Button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {activeFilterCount > 0 && (
              <div className="flex justify-end pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAllFilters}
                  className="flex items-center gap-1"
                >
                  <Filter className="h-3 w-3" />
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Active Filters Display */}
        {(filters.cognitiveAreas.length > 0 || filters.materials.length > 0 || filters.benefits.length > 0) && (
          <div className="space-y-2 pt-2 border-t">
            <div className="text-sm font-medium">Active Filters:</div>
            <div className="flex flex-wrap gap-1">
              {filters.cognitiveAreas.map(area => (
                <Badge key={area} variant="secondary" className="flex items-center gap-1">
                  {area}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-red-500"
                    onClick={() => removeFilter('cognitiveAreas', area)}
                  />
                </Badge>
              ))}
              {filters.materials.map(material => (
                <Badge key={material} variant="secondary" className="flex items-center gap-1">
                  {material}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-red-500"
                    onClick={() => removeFilter('materials', material)}
                  />
                </Badge>
              ))}
              {filters.benefits.map(benefit => (
                <Badge key={benefit} variant="secondary" className="flex items-center gap-1">
                  {benefit}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-red-500"
                    onClick={() => removeFilter('benefits', benefit)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="text-sm text-gray-600 flex items-center justify-between pt-2 border-t">
          <span>
            Showing {filteredActivities.length} of {activities.length} {activities.length === 1 ? 'result' : 'results'}
          </span>
          {filters.searchQuery && (
            <span className="text-xs">
              for &quot;{filters.searchQuery}&quot;
            </span>
          )}
        </div>

        {/* Search Suggestions */}
        {(filters.searchQuery || filteredActivities.length === 0) && (
          <div className="pt-4 border-t">
            <SearchSuggestions
              currentQuery={filters.searchQuery}
              activities={activities}
              noResults={filteredActivities.length === 0 && filters.searchQuery.trim() !== ''}
              onSuggestionClick={handleSuggestionClick}
            />
          </div>
        )}

        {/* Analytics Toggle */}
        <div className="flex justify-center pt-2 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAnalytics(!showAnalytics)}
            className="text-xs text-gray-500 hover:text-gray-700"
          >
            {showAnalytics ? 'Hide Analytics' : 'Show Search Analytics'}
          </Button>
        </div>
      </CardContent>

      {/* Search Analytics */}
      {showAnalytics && (
        <div className="mt-4">
          <SearchAnalytics
            currentQuery={filters.searchQuery}
            resultCount={filteredActivities.length}
            onSuggestionClick={handleSuggestionClick}
          />
        </div>
      )}
    </Card>
  )
}
