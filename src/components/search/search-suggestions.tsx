"use client"

import React, {useMemo} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {Brain, Lightbulb, Search, Star, Target, TrendingUp, Zap} from 'lucide-react'
import {Activity} from './advanced-search-filter'

interface SearchSuggestion {
    query: string
    type: 'similar' | 'popular' | 'related' | 'correction'
    confidence: number
    reason: string
    icon: React.ReactNode
}

interface SearchSuggestionsProps {
    currentQuery: string
    activities: Activity[]
    noResults?: boolean
    onSuggestionClick: (query: string) => void
}

export function SearchSuggestions({
                                      currentQuery,
                                      activities,
                                      noResults = false,
                                      onSuggestionClick
                                  }: SearchSuggestionsProps) {
    const suggestions = useMemo<SearchSuggestion[]>(() => {
        const sug: SearchSuggestion[] = []

        if (!currentQuery.trim()) {
            // Popular suggestions when no query
            return [
                {
                    query: 'memory games',
                    type: 'popular',
                    confidence: 0.9,
                    reason: 'Most searched category',
                    icon: <Brain className="h-3 w-3"/>
                },
                {
                    query: 'word puzzles',
                    type: 'popular',
                    confidence: 0.8,
                    reason: 'High engagement',
                    icon: <Zap className="h-3 w-3"/>
                },
                {
                    query: 'attention training',
                    type: 'popular',
                    confidence: 0.7,
                    reason: 'Trending this week',
                    icon: <TrendingUp className="h-3 w-3"/>
                }
            ]
        }

        const queryLower = currentQuery.toLowerCase()
        const queryWords = queryLower.split(/\s+/)

        // Find similar activities based on title and cognitive areas
        const similarActivities = activities.filter(activity => {
            const titleLower = activity.title.toLowerCase()
            const hasWordMatch = queryWords.some(word => titleLower.includes(word))
            const hasAreaMatch = activity.cognitiveAreas.some(area =>
                area.toLowerCase().includes(queryLower) || queryLower.includes(area.toLowerCase())
            )
            return hasWordMatch || hasAreaMatch
        })

        // Generate suggestions based on similar activities
        const cognitiveAreasSet = new Set<string>()
        const benefitsSet = new Set<string>()

        similarActivities.forEach(activity => {
            activity.cognitiveAreas.forEach(area => {
                if (!area.toLowerCase().includes(queryLower)) {
                    cognitiveAreasSet.add(area)
                }
            })
            activity.benefits.forEach(benefit => {
                if (!benefit.toLowerCase().includes(queryLower)) {
                    benefitsSet.add(benefit)
                }
            })
        })

        // Add cognitive area suggestions
        Array.from(cognitiveAreasSet).slice(0, 3).forEach(area => {
            sug.push({
                query: area.toLowerCase(),
                type: 'related',
                confidence: 0.8,
                reason: 'Related cognitive area',
                icon: <Brain className="h-3 w-3"/>
            })
        })

        // Add benefit-based suggestions
        Array.from(benefitsSet).slice(0, 2).forEach(benefit => {
            sug.push({
                query: benefit.toLowerCase(),
                type: 'related',
                confidence: 0.7,
                reason: 'Similar benefit',
                icon: <Target className="h-3 w-3"/>
            })
        })

        // Spelling correction suggestions (basic implementation)
        const corrections = generateSpellingCorrections(queryLower)
        corrections.forEach(correction => {
            sug.push({
                query: correction,
                type: 'correction',
                confidence: 0.6,
                reason: 'Did you mean?',
                icon: <Search className="h-3 w-3"/>
            })
        })

        // Add popular searches if we have few suggestions
        if (sug.length < 3) {
            const popularQueries = [
                'executive function',
                'processing speed',
                'working memory',
                'visuospatial',
                'language games'
            ]

            popularQueries
                .filter(query => !query.includes(queryLower))
                .slice(0, 3 - sug.length)
                .forEach(query => {
                    sug.push({
                        query,
                        type: 'popular',
                        confidence: 0.5,
                        reason: 'Popular search',
                        icon: <Star className="h-3 w-3"/>
                    })
                })
        }

        return sug.sort((a, b) => b.confidence - a.confidence).slice(0, 5)
    }, [currentQuery, activities])

    const generateSpellingCorrections = (query: string): string[] => {
        const corrections: string[] = []

        // Simple spelling corrections for common terms
        const commonCorrections: Record<string, string> = {
            'memoy': 'memory',
            'memmory': 'memory',
            'atention': 'attention',
            'attension': 'attention',
            'excecutive': 'executive',
            'visuospatial': 'visuospatial',
            'visiospatial': 'visuospatial',
            'assesment': 'assessment',
            'assessement': 'assessment',
            'cogntive': 'cognitive',
            'cognitiv': 'cognitive'
        }

        Object.entries(commonCorrections).forEach(([wrong, correct]) => {
            if (query.includes(wrong)) {
                corrections.push(query.replace(wrong, correct))
            }
        })

        return corrections.slice(0, 2)
    }

    const getSuggestionStyle = (type: SearchSuggestion['type']) => {
        switch (type) {
            case 'correction':
                return 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100'
            case 'popular':
                return 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
            case 'related':
                return 'border bg-secondary text-primary hover:bg-accent'
            default:
                return 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
        }
    }

    if (suggestions.length === 0) {
        return null
    }

    return (
        <Card className="w-full">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-yellow-500"/>
                    {noResults ? 'Try these suggestions:' : 'Related searches:'}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {suggestions.map((suggestion, index) => (
                    <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className={`w-full justify-start h-auto p-2 ${getSuggestionStyle(suggestion.type)}`}
                        onClick={() => onSuggestionClick(suggestion.query)}
                    >
                        <div className="flex items-center gap-2 w-full">
                            <div className="flex items-center gap-2 flex-1">
                                {suggestion.icon}
                                <span className="text-sm font-medium">{suggestion.query}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Badge variant="secondary" className="text-xs opacity-70">
                                    {suggestion.reason}
                                </Badge>
                                {suggestion.confidence >= 0.8 && (
                                    <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                        <Star className="h-2 w-2"/>
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </Button>
                ))}

                {noResults && (
                    <div className="pt-2 border-t">
                        <p className="text-xs text-gray-500 mb-2">Other ways to find content:</p>
                        <div className="flex flex-wrap gap-1">
                            {['Browse by difficulty', 'Filter by duration', 'Explore categories'].map((action) => (
                                <Badge key={action} variant="outline"
                                       className="text-xs cursor-pointer hover:bg-gray-100">
                                    {action}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
