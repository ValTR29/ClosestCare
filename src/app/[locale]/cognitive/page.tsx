"use client"

import {useCallback, useEffect, useMemo, useState} from "react"
import {ActivityCard} from "@/components/activity/activity-card"
import {Activity} from "@/components/search/advanced-search-filter"
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities"
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert"
import {
    AlertCircle,
    BookOpen,
    Brain,
    Clock,
    Eye,
    Grid2X2,
    Hash,
    Target,
    Timer,
    Zap
} from "lucide-react"
import {BackToTopButton} from "@/components/back-to-top-button"
import {useLocale, useTranslations} from "next-intl"
import {CardFilters} from "@/components/ui/card-filters"
import {SkipLinks} from "@/components/ui/skip-links"

export default function CognitiveActivitiesPage() {
    const locale = useLocale()
    const t = useTranslations("cognitive")

    const [filteredActivities, setFilteredActivities] = useState<Activity[]>([])
    const [showSearch, setShowSearch] = useState(false)
    const [activeCategory, setActiveCategory] = useState<string>('all')
    const [activeTimeFilter, setActiveTimeFilter] = useState<string>('all')
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState(true)

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT;
        if (locale === "pt-BR") return cognitiveActivitiesPtBR;
        return cognitiveActivitiesEN;
    }, [locale])

    // Filter activities based on search, category and time
    const filteredCognitiveResults = useMemo(() => {
        let filtered = cognitiveActivities

        // Filter by search query first
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim()
            filtered = filtered.filter(activity =>
                activity.title.toLowerCase().includes(query) ||
                activity.description.toLowerCase().includes(query) ||
                activity.cognitiveAreas.some(area => area.toLowerCase().includes(query)) ||
                activity.gameType?.toLowerCase().includes(query)
            )
        }

        // Filter by category
        if (activeCategory !== 'all') {
            filtered = filtered.filter(activity => {
                const areas = activity.cognitiveAreas.map(area => area.toLowerCase())
                const gameType = activity.gameType?.toLowerCase() || ''

                switch (activeCategory) {
                    case 'memory':
                        return areas.some(area => area.includes('memory')) || gameType === 'memory'
                    case 'word':
                        return areas.some(area => area.includes('language') || area.includes('word')) ||
                            gameType === 'word-activity'
                    case 'number':
                        return areas.some(area => area.includes('math') || area.includes('number')) ||
                            gameType === 'number-game'
                    case 'visual':
                        return areas.some(area => area.includes('visual') || area.includes('spatial')) ||
                            gameType === 'visual-activity'
                    case 'processing':
                        return areas.some(area => area.includes('processing') || area.includes('speed')) ||
                            gameType === 'processing-speed'
                    default:
                        return true
                }
            })
        }

        // Filter by time
        if (activeTimeFilter !== 'all') {
            filtered = filtered.filter(activity => {
                switch (activeTimeFilter) {
                    case 'quick':
                        return activity.duration <= 15
                    case 'standard':
                        return activity.duration > 15 && activity.duration <= 30
                    case 'long':
                        return activity.duration > 30
                    default:
                        return true
                }
            })
        }

        return filtered
    }, [cognitiveActivities, searchQuery, activeCategory, activeTimeFilter])

    const handleCategoryFilter = useCallback((category: string) => {
        setActiveCategory(category)
        setShowSearch(true)
    }, [])

    const handleTimeFilter = useCallback((timeFilter: string) => {
        setActiveTimeFilter(timeFilter)
        setShowSearch(true)
    }, [])

    const handleSearchInput = useCallback((query: string) => {
        setSearchQuery(query)
        if (query.trim() || activeCategory !== 'all' || activeTimeFilter !== 'all') {
            setShowSearch(true)
        } else {
            setShowSearch(false)
        }
    }, [activeCategory, activeTimeFilter])

    const clearAllFilters = useCallback(() => {
        setSearchQuery('')
        setActiveCategory('all')
        setActiveTimeFilter('all')
        setFilteredActivities([])
        setShowSearch(false)
    }, [])

    // Simulate loading for skeleton screens
    useEffect(() => {
        setIsLoading(true)
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 500)
        return () => clearTimeout(timer)
    }, [activeCategory, activeTimeFilter, searchQuery])

    // const [filters, setFilters] = useState<FilterCriteria>({
    //     difficulty: "all",
    //     maxDuration: 60,
    //     area: "all",
    // })

    // const [activeTab, setActiveTab] = useState<string>("all")

    // Get unique game types for tabs
    // const gameTypes = useMemo(() => {
    //     const types = new Set<string>()
    //     cognitiveActivities.forEach((activity) => {
    //         if (activity.gameType) {
    //             types.add(activity.gameType)
    //         }
    //     })
    //     return Array.from(types)
    // }, [])

    // Filter activities based on criteria and active tab
    // const filteredActivities = useMemo(() => {
    //     return cognitiveActivities.filter((activity) => {
    //         // Filter by tab
    //         if (activeTab !== "all") {
    //             if (activeTab === "activities") {
    //                 if (activity.gameType) return false
    //             } else if (activity.gameType !== activeTab) {
    //                 return false
    //             }
    //         }
    //
    //         // Filter by difficulty
    //         if (filters.difficulty !== "all" && activity.difficulty.toLowerCase() !== filters.difficulty) {
    //             return false
    //         }
    //
    //         // Filter by duration
    //         if (activity.duration > filters.maxDuration) {
    //             return false
    //         }
    //
    //         // Filter by area
    //         return !(filters.area !== "all" && !activity.cognitiveAreas.some((area) => area.toLowerCase() === filters.area));
    //
    //
    //     })
    // }, [filters, activeTab])

    // Get tab label with count
    // const getTabLabel = (tabId: string) => {
    //     const count = cognitiveActivitiesEN.filter((activity) => {
    //         if (tabId === "all") return true
    //         if (tabId === "activities") return !activity.gameType
    //         return activity.gameType === tabId
    //     }).length
    //
    //     const label =
    //         tabId === "all"
    //             ? "All"
    //             : tabId === "activities"
    //                 ? "Activities"
    //                 : tabId === "word-activity"
    //                     ? "Word Games"
    //                     : tabId === "number-game"
    //                         ? "Number Games"
    //                         : tabId === "memory"
    //                             ? "Memory Games"
    //                             : tabId === "visual-activity"
    //                                 ? "Visual Puzzles"
    //                                 : tabId === "processing-speed"
    //                                     ? "Processing Games"
    //                                     : tabId === "board-game"
    //                                         ? "Board Games"
    //                                         : tabId.charAt(0).toUpperCase() + tabId.slice(1)
    //
    //     return `${label} (${count})`
    // }

    return (
        <div className="min-h-screen">
            <SkipLinks/>

            {/* Hero Section */}
            <section className="relative pt-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl flex items-center justify-center bg-blue-600/10">
                                <Brain className="h-9 w-9 text-blue-600"/>
                            </div>
                            <h1 className="text-5xl font-bold text-slate-900">{t("hero.title")}</h1>
                        </div>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            {t("hero.subtitle")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="relative py-16 overflow-hidden" id="main-content">
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    {/* Activity Categories - Always visible */}
                    <div className="mb-8">
                        <CardFilters
                            title={t("categories.title")}
                            description={t("categories.description")}
                            options={[
                                {
                                    value: 'all',
                                    label: t('categories.allActivities'),
                                    icon: Brain,
                                    count: cognitiveActivities.length,
                                },
                                {
                                    value: 'memory',
                                    label: t('categories.memoryGames'),
                                    icon: Grid2X2,
                                    count: cognitiveActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('memory')) || a.gameType === 'memory').length,
                                },
                                {
                                    value: 'word',
                                    label: t('categories.wordGames'),
                                    icon: BookOpen,
                                    count: cognitiveActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('language') || area.toLowerCase().includes('word')) || a.gameType === 'word-activity').length,
                                },
                                {
                                    value: 'number',
                                    label: t('categories.numberGames'),
                                    icon: Hash,
                                    count: cognitiveActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('math') || area.toLowerCase().includes('number')) || a.gameType === 'number-game').length,
                                },
                                {
                                    value: 'visual',
                                    label: t('categories.visualActivities'),
                                    icon: Eye,
                                    count: cognitiveActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('visual') || area.toLowerCase().includes('spatial')) || a.gameType === 'visual-activity').length,
                                },
                                {
                                    value: 'processing',
                                    label: t('categories.processingSpeed'),
                                    icon: Zap,
                                    count: cognitiveActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('processing') || area.toLowerCase().includes('speed')) || a.gameType === 'processing-speed').length,
                                },
                            ]}
                            activeFilter={activeCategory}
                            onFilterChange={handleCategoryFilter}
                        />
                    </div>

                    {/* Duration Filter Section */}
                    <div className="mb-8">
                        <CardFilters
                            title={t("duration.title")}
                            description={t("duration.description")}
                            options={[
                                {
                                    value: 'all',
                                    label: t('duration.all'),
                                    icon: Clock,
                                    description: t('duration.anyLength'),
                                    count: cognitiveActivities.length
                                },
                                {
                                    value: 'quick',
                                    label: t('duration.quick'),
                                    icon: Zap,
                                    description: t('duration.upTo15'),
                                    count: cognitiveActivities.filter(a => a.duration <= 15).length
                                },
                                {
                                    value: 'standard',
                                    label: t('duration.standard'),
                                    icon: Timer,
                                    description: t('duration.between15And30'),
                                    count: cognitiveActivities.filter(a => a.duration > 15 && a.duration <= 30).length
                                },
                                {
                                    value: 'long',
                                    label: t('duration.long'),
                                    icon: Target,
                                    description: t('duration.over30'),
                                    count: cognitiveActivities.filter(a => a.duration > 30).length
                                }
                            ]}
                            activeFilter={activeTimeFilter}
                            onFilterChange={handleTimeFilter}
                        />
                    </div>

                    {/* Search Bar */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2 select-text">{t("search.title")}</h3>
                        <p className="text-slate-600 mb-6 select-text">{t("search.description")}</p>

                        <div className="relative flex-1 max-w-3xl">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Brain className="h-6 w-6 text-slate-400"/>
                            </div>
                            <input
                                type="text"
                                placeholder={t("search.placeholder")}
                                value={searchQuery}
                                onChange={(e) => handleSearchInput(e.target.value)}
                                className="w-full pl-12 pr-12 py-4 text-lg border-2 border-slate-300 rounded-lg focus:border-blue-600 hover:border-slate-400 transition-all duration-200 bg-white select-text"
                                aria-label="Search activities"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => handleSearchInput('')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 rounded"
                                    aria-label="Clear search"
                                >
                                    <AlertCircle className="h-6 w-6 text-slate-400"/>
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Conditional Results Display */}
                    {showSearch ? (
                        <div className="mb-8">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 mb-2 select-text">
                                            {t("searchResults.title")} ({filteredCognitiveResults.length} {t("searchResults.found")})
                                        </h2>
                                        <p className="text-slate-600 select-text">
                                            {filteredCognitiveResults.length === 0
                                                ? t("searchResults.noResults")
                                                : t("searchResults.resultsDescription")}
                                        </p>
                                    </div>
                                </div>

                                {/* Active filters display */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {searchQuery.trim() && (
                                        <span
                                            className="px-3 py-1 bg-blue-600/10 text-slate-700 rounded-full text-sm font-medium border border-slate-300">
                                            {t("search.searchLabel")}: &quot;{searchQuery}&quot;
                                        </span>
                                    )}
                                    {activeCategory !== 'all' && (
                                        <span
                                            className="px-3 py-1 bg-blue-600/10 text-slate-700 rounded-full text-sm font-medium border border-slate-300">
                                            {t("search.categoryLabel")}: {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
                                        </span>
                                    )}
                                    {activeTimeFilter !== 'all' && (
                                        <span
                                            className="px-3 py-1 bg-blue-600/10 text-slate-700 rounded-full text-sm font-medium border border-slate-300">
                                            {t("search.durationLabel")}: {activeTimeFilter.charAt(0).toUpperCase() + activeTimeFilter.slice(1)}
                                        </span>
                                    )}
                                    {(searchQuery.trim() || activeCategory !== 'all' || activeTimeFilter !== 'all' || filteredActivities.length > 0) && (
                                        <button
                                            onClick={clearAllFilters}
                                            className="px-3 py-1 bg-blue-600/10 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 border border-slate-300 transition-colors relative z-10 cursor-pointer"
                                        >
                                            {t("search.clearFilters")}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Filtered Results Grid */}
                            {isLoading ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="animate-pulse">
                                            <div className="bg-white rounded-lg border-2 overflow-hidden">
                                                <div className="bg-slate-200 h-48 w-full"></div>
                                                <div className="p-6 space-y-3">
                                                    <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                                                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                                                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                                    <div className="flex gap-2 mt-4">
                                                        <div className="h-8 bg-slate-200 rounded w-20"></div>
                                                        <div className="h-8 bg-slate-200 rounded w-20"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (filteredCognitiveResults.length > 0 || filteredActivities.length > 0) ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {(filteredActivities.length > 0 ? filteredActivities : filteredCognitiveResults).map((activity) => (
                                        <ActivityCard
                                            key={activity.id}
                                            activity={activity}
                                            type="cognitive"
                                        />
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        cognitiveActivities.length > 0 ? (
                            <div className="mb-8">
                                {isLoading ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {[...Array(9)].map((_, i) => (
                                            <div key={i} className="animate-pulse">
                                                <div className="bg-white rounded-lg border-2 overflow-hidden">
                                                    <div className="bg-slate-200 h-48 w-full"></div>
                                                    <div className="p-6 space-y-3">
                                                        <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                                                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                                                        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                                        <div className="flex gap-2 mt-4">
                                                            <div className="h-8 bg-slate-200 rounded w-20"></div>
                                                            <div className="h-8 bg-slate-200 rounded w-20"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {cognitiveActivities.map((activity) => (
                                            <ActivityCard
                                                key={activity.id}
                                                activity={activity}
                                                type="cognitive"
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Alert className="mt-8 max-w-2xl mx-auto">
                                <AlertCircle className="h-5 w-5"/>
                                <AlertTitle>{t("errors.noActivitiesTitle")}</AlertTitle>
                                <AlertDescription>{t("errors.noActivitiesDescription")}</AlertDescription>
                            </Alert>
                        )
                    )}
                </div>

                <BackToTopButton/>
            </section>
        </div>
    )
}
