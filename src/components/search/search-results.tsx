"use client"

import React, {useState} from 'react'
import {Card, CardContent} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Badge} from '@/components/ui/badge'
import {ActivityCard} from '@/components/activity/activity-card'
import {Brain, Clock, Grid3x3, List, Search, Target, TrendingUp} from 'lucide-react'
import {Activity} from './advanced-search-filter'
// import {useTranslations} from 'next-intl'

interface SearchResultsProps {
    activities: Activity[]
    searchQuery?: string
    isLoading?: boolean
    viewMode?: 'grid' | 'list'
    onViewModeChange?: (mode: 'grid' | 'list') => void
    type?: 'cognitive' | 'physical' | 'mindfulness' | 'assessment'
}

export function SearchResults({
                                  activities,
                                  searchQuery = '',
                                  isLoading = false,
                                  viewMode = 'grid',
                                  onViewModeChange,
                                  type = 'cognitive'
                              }: SearchResultsProps) {
    // const t = useTranslations('Search')

    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

    const toggleExpanded = (id: string) => {
        setExpandedItems(prev => {
            const newSet = new Set(prev)
            if (newSet.has(id)) {
                newSet.delete(id)
            } else {
                newSet.add(id)
            }
            return newSet
        })
    }

    const highlightSearchTerms = (text: string, query: string): React.ReactNode => {
        if (!query.trim()) return text

        const words = query.toLowerCase().split(/\s+/)
        let highlightedText = text

        words.forEach(word => {
            const regex = new RegExp(`(${word})`, 'gi')
            highlightedText = highlightedText.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>')
        })

        return <span dangerouslySetInnerHTML={{__html: highlightedText}}/>
    }

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case 'easy':
                return 'bg-green-100 text-green-700 border-green-200'
            case 'moderate':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200'
            case 'challenging':
                return 'bg-red-100 text-red-700 border-red-200'
            case 'assessment':
                return 'bg-purple-100 text-purple-700 border-purple-200'
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200'
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border"></div>
                    <span className="ml-3 text-gray-600">Searching...</span>
                </div>
            </div>
        )
    }

    if (activities.length === 0) {
        return (
            <Card className="w-full">
                <CardContent className="py-12">
                    <div className="text-center space-y-4">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                            <Search className="h-8 w-8 text-gray-400"/>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                No results found
                            </h3>
                            <p className="text-gray-600">
                                {searchQuery ? (
                                    <>We couldn&apos;t find any activities matching &quot;<strong>{searchQuery}</strong>&quot;</>
                                ) : (
                                    <>No activities match your current filters</>
                                )}
                            </p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-gray-500">Try:</p>
                            <ul className="text-sm text-gray-500 space-y-1">
                                <li>• Using different keywords</li>
                                <li>• Removing some filters</li>
                                <li>• Checking for typos</li>
                                <li>• Using more general terms</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            {/* Results Header with View Toggle */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                    <span
                        className="font-medium">{activities.length}</span> {activities.length === 1 ? 'result' : 'results'}
                    {searchQuery && (
                        <span> for <strong>&quot;{searchQuery}&quot;</strong></span>
                    )}
                </div>

                {onViewModeChange && (
                    <div className="flex items-center gap-1 border rounded-lg p-1">
                        <Button
                            variant={viewMode === 'grid' ? 'default' : 'outline'}
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => onViewModeChange('grid')}
                        >
                            <Grid3x3 className="h-4 w-4"/>
                        </Button>
                        <Button
                            variant={viewMode === 'list' ? 'default' : 'outline'}
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => onViewModeChange('list')}
                        >
                            <List className="h-4 w-4"/>
                        </Button>
                    </div>
                )}
            </div>

            {/* Results Grid/List */}
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activities.map((activity) => (
                        <ActivityCard
                            key={activity.id}
                            activity={activity}
                            type={type === 'assessment' ? 'cognitive' : type}
                        />
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    {activities.map((activity) => {
                        const isExpanded = expandedItems.has(activity.id)
                        const searchScore = (activity as any).searchScore || 0

                        return (
                            <Card key={activity.id} className="hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        {/* Header Row */}
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-xl font-semibold mb-2">
                                                    {highlightSearchTerms(activity.title, searchQuery)}
                                                </h3>
                                                <p className="text-gray-600 line-clamp-2">
                                                    {highlightSearchTerms(activity.description, searchQuery)}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2 flex-shrink-0">
                                                {searchScore > 0 && (
                                                    <Badge variant="secondary" className="text-xs">
                                                        <TrendingUp className="h-3 w-3 mr-1"/>
                                                        {searchScore}
                                                    </Badge>
                                                )}
                                                <Badge
                                                    className={`text-xs border ${getDifficultyColor(activity.difficulty)}`}>
                                                    <Target className="h-3 w-3 mr-1"/>
                                                    {activity.difficulty}
                                                </Badge>
                                            </div>
                                        </div>

                                        {/* Metadata Row */}
                                        <div className="flex items-center gap-4 text-sm text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <Clock className="h-4 w-4"/>
                                                <span>{activity.duration} min</span>
                                            </div>

                                            {activity.cognitiveAreas.length > 0 && (
                                                <div className="flex items-center gap-1">
                                                    <Brain className="h-4 w-4"/>
                                                    <span>{activity.cognitiveAreas.length} area{activity.cognitiveAreas.length !== 1 ? 's' : ''}</span>
                                                </div>
                                            )}

                                            {activity.isInstrument && (
                                                <Badge variant="outline" className="text-xs">
                                                    Assessment
                                                </Badge>
                                            )}
                                        </div>

                                        {/* Cognitive Areas Tags */}
                                        <div className="flex flex-wrap gap-1">
                                            {activity.cognitiveAreas.slice(0, isExpanded ? undefined : 3).map((area, index) => (
                                                <Badge key={index} variant="outline" className="text-xs">
                                                    {highlightSearchTerms(area, searchQuery)}
                                                </Badge>
                                            ))}
                                            {!isExpanded && activity.cognitiveAreas.length > 3 && (
                                                <Badge variant="outline" className="text-xs text-primary">
                                                    +{activity.cognitiveAreas.length - 3} more
                                                </Badge>
                                            )}
                                        </div>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <div className="space-y-3 pt-3 border-t">
                                                {activity.materials.length > 0 && (
                                                    <div>
                                                        <h4 className="text-sm font-medium text-gray-700 mb-1">Materials
                                                            Needed:</h4>
                                                        <div className="flex flex-wrap gap-1">
                                                            {activity.materials.map((material, index) => (
                                                                <Badge key={index} variant="secondary"
                                                                       className="text-xs">
                                                                    {highlightSearchTerms(material, searchQuery)}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {activity.benefits.length > 0 && (
                                                    <div>
                                                        <h4 className="text-sm font-medium text-gray-700 mb-1">Key
                                                            Benefits:</h4>
                                                        <div className="flex flex-wrap gap-1">
                                                            {activity.benefits.slice(0, 5).map((benefit, index) => (
                                                                <Badge key={index} variant="outline"
                                                                       className="text-xs bg-green-50 text-green-700 border-green-200">
                                                                    {highlightSearchTerms(benefit, searchQuery)}
                                                                </Badge>
                                                            ))}
                                                            {activity.benefits.length > 5 && (
                                                                <Badge variant="outline"
                                                                       className="text-xs text-green-600">
                                                                    +{activity.benefits.length - 5} more
                                                                </Badge>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Action Row */}
                                        <div className="flex items-center justify-between pt-3 border-t">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => toggleExpanded(activity.id)}
                                                className="text-sm"
                                            >
                                                {isExpanded ? 'Show Less' : 'Show More'}
                                            </Button>

                                            <Button
                                                size="sm"
                                                className="bg-primary hover:bg-primary"
                                                onClick={() => {
                                                    if (activity.gameUrl) {
                                                        window.location.href = activity.gameUrl
                                                    }
                                                }}
                                            >
                                                {activity.isInstrument ? 'Start Assessment' : 'Start Activity'}
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

            {/* Load More Button (if needed for pagination) */}
            {activities.length >= 20 && (
                <div className="flex justify-center pt-6">
                    <Button variant="outline" className="flex items-center gap-2">
                        Load More Results
                    </Button>
                </div>
            )}
        </div>
    )
}
