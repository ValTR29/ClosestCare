"use client"

import {useCallback, useEffect, useMemo, useState} from "react"
import {AlertCircle, Brain, ClipboardList, Clock, MessageSquare, Target, Timer, Zap} from "lucide-react"
import {useTranslations} from "next-intl"

import {ActivityCard} from "@/components/activity/activity-card"
import {BackToTopButton} from "@/components/back-to-top-button"
import {CardFilters} from "@/components/ui/card-filters"
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert"
import {SkipLinks} from "@/components/ui/skip-links"
import type {SimpleSearchActivity} from "@/components/search/simple-search"

export default function AssessmentInstrumentsPage() {
    const t = useTranslations("assessment-page")
    const tAssessments = useTranslations("assessments")

    const [filteredAssessments, setFilteredAssessments] = useState<SimpleSearchActivity[]>([])
    const [showSearch, setShowSearch] = useState(false)
    const [activeCategory, setActiveCategory] = useState<string>('all')
    const [activeTimeFilter, setActiveTimeFilter] = useState<string>('all')
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState(true)

    // Helper function to get localized assessment content
    const getAssessmentContent = useCallback((titleKey: string) => {
        try {
            return {
                title: tAssessments(`${titleKey}.title`),
                description: tAssessments(`${titleKey}.description`)
            }
        } catch {
            // Fallback to English if translation not found
            return {
                title: titleKey.replace(/([A-Z])/g, ' $1').trim(),
                description: "Assessment description not available in this language."
            }
        }
    }, [tAssessments])

    // Helper function to translate cognitive areas
    const translateCognitiveAreas = useCallback((areas: string[]) => {
        return areas.map(area => {
            try {
                return t(`cognitiveAreas.${area.toLowerCase().replace(/\s+/g, '')}`)
            } catch {
                return area // Fallback to original if translation not found
            }
        })
    }, [t])

    const mockAssessmentActivities = useMemo(() => [
        {
            id: "assessment-mmse",
            ...getAssessmentContent("mmse"),
            duration: 10,
            difficulty: "Easy",
            cognitiveAreas: translateCognitiveAreas(["Orientation", "Memory", "Attention", "Language", "Visuospatial"]),
            materials: ["Paper", "Pencil"],
            steps: [],
            benefits: ["Quick cognitive screening", "Widely validated instrument"],
            tips: ["Take your time with each question", "Ask for clarification if needed"],
            instructions: ["This assessment evaluates cognitive function across multiple domains"],
            gameType: "assessment-instrument",
            gameUrl: "/assessment/mmse",
            isInstrument: true,
            instrumentType: "MMSE"
        },
        {
            id: "assessment-moca",
            ...getAssessmentContent("moca"),
            duration: 15,
            difficulty: "Medium",
            cognitiveAreas: ["Memory", "Visuospatial", "Executive", "Attention", "Language"],
            materials: ["Paper", "Pencil"],
            steps: [],
            benefits: ["High sensitivity for mild cognitive impairment", "Comprehensive cognitive evaluation"],
            tips: ["Listen carefully to all instructions", "Take your time on drawing tasks"],
            instructions: ["This assessment evaluates multiple cognitive abilities"],
            gameType: "assessment-instrument",
            gameUrl: "/assessment/moca",
            isInstrument: true,
            instrumentType: "MoCA"
        },
        {
            id: "assessment-mini-cog",
            ...getAssessmentContent("miniCog"),
            duration: 3,
            difficulty: "Easy",
            cognitiveAreas: ["Memory", "Executive"],
            materials: ["Paper", "Pencil"],
            steps: [],
            benefits: ["Ultra-rapid screening (3 minutes)", "Simple administration"],
            tips: ["Focus on the three words carefully", "Take your time drawing the clock"],
            instructions: ["This is a very brief test that includes remembering three words and drawing a clock"],
            gameType: "assessment-instrument",
            gameUrl: "/assessment/mini-cog",
            isInstrument: true,
            instrumentType: "Mini-Cog"
        },
        {
            id: "assessment-trail-making",
            ...getAssessmentContent("trailMaking"),
            duration: 10,
            difficulty: "Easy",
            cognitiveAreas: tAssessments.raw('trailMaking.cognitiveAreas') as string[],
            materials: tAssessments.raw('trailMaking.materials') as string[],
            steps: [],
            benefits: tAssessments.raw('trailMaking.benefits') as string[],
            tips: tAssessments.raw('trailMaking.tips') as string[],
            instructions: tAssessments.raw('trailMaking.instructions') as string[],
            gameType: "assessment-instrument",
            gameUrl: "/assessment/trail-making",
            isInstrument: true,
            instrumentType: "Trail Making"
        },
        {
            id: "assessment-boston-naming",
            ...getAssessmentContent("bostonNaming"),
            duration: 15,
            difficulty: "Medium",
            cognitiveAreas: tAssessments.raw('bostonNaming.cognitiveAreas') as string[],
            materials: tAssessments.raw('bostonNaming.materials') as string[],
            steps: [],
            benefits: tAssessments.raw('bostonNaming.benefits') as string[],
            tips: tAssessments.raw('bostonNaming.tips') as string[],
            instructions: tAssessments.raw('bostonNaming.instructions') as string[],
            gameType: "assessment-instrument",
            gameUrl: "/assessment/boston-naming",
            isInstrument: true,
            instrumentType: "Boston Naming"
        },
    ], [getAssessmentContent, translateCognitiveAreas])

    // Filter assessments based on search, category and time
    const filteredAssessmentResults = useMemo(() => {
        let filtered = mockAssessmentActivities

        // Filter by search query first
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim()
            filtered = filtered.filter(assessment =>
                assessment.title.toLowerCase().includes(query) ||
                assessment.description.toLowerCase().includes(query) ||
                assessment.cognitiveAreas.some(area => area.toLowerCase().includes(query)) ||
                assessment.instrumentType?.toLowerCase().includes(query)
            )
        }

        // Filter by category
        if (activeCategory !== 'all') {
            filtered = filtered.filter(assessment => {
                const areas = assessment.cognitiveAreas.map(area => area.toLowerCase())
                switch (activeCategory) {
                    case 'memory':
                        return areas.some(area => area.includes('memory'))
                    case 'attention':
                        return areas.some(area => area.includes('attention') || area.includes('processing'))
                    case 'language':
                        return areas.some(area => area.includes('language') || area.includes('verbal'))
                    case 'executive':
                        return areas.some(area => area.includes('executive') || area.includes('planning'))
                    case 'visuospatial':
                        return areas.some(area => area.includes('visuospatial') || area.includes('visual'))
                    case 'screening':
                        return assessment.instrumentType?.toLowerCase().includes('screen') ||
                            assessment.title.toLowerCase().includes('mmse') ||
                            assessment.title.toLowerCase().includes('moca')
                    default:
                        return true
                }
            })
        }

        // Filter by time
        if (activeTimeFilter !== 'all') {
            filtered = filtered.filter(assessment => {
                switch (activeTimeFilter) {
                    case 'quick':
                        return assessment.duration <= 15
                    case 'standard':
                        return assessment.duration > 15 && assessment.duration <= 30
                    case 'comprehensive':
                        return assessment.duration > 30
                    default:
                        return true
                }
            })
        }

        return filtered
    }, [mockAssessmentActivities, searchQuery, activeCategory, activeTimeFilter])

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
        setFilteredAssessments([])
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


    return (
        <div className="min-h-screen">
            <SkipLinks/>

            {/* Hero Section */}
            <section className="relative pt-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center lg:gap-3 mb-4">
                            <div className="h-16 w-16 aspect-square rounded-2xl flex items-center justify-center bg-blue-600/10">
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
                    {/* Assessment Categories - Always visible */}
                    <div className="mb-8">
                        <CardFilters
                            title={t("categories.title")}
                            description={t("categories.description")}
                            options={[
                                {
                                    value: 'all',
                                    label: t('categories.allAssessments'),
                                    icon: ClipboardList,
                                    count: mockAssessmentActivities.length,
                                },
                                {
                                    value: 'memory',
                                    label: t('categories.memoryTests'),
                                    icon: Brain,
                                    count: mockAssessmentActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('memory'))).length,
                                },
                                {
                                    value: 'attention',
                                    label: t('categories.attentionTests'),
                                    icon: Target,
                                    count: mockAssessmentActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('attention'))).length,
                                },
                                {
                                    value: 'language',
                                    label: t('categories.languageTests'),
                                    icon: MessageSquare,
                                    count: mockAssessmentActivities.filter(a => a.cognitiveAreas.some(area => area.toLowerCase().includes('language'))).length,
                                },
                                {
                                    value: 'quick',
                                    label: t('categories.quickTests'),
                                    icon: Zap,
                                    count: mockAssessmentActivities.filter(a => a.duration < 15).length,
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
                                    count: mockAssessmentActivities.length
                                },
                                {
                                    value: 'quick',
                                    label: t('duration.quick'),
                                    icon: Zap,
                                    description: t('duration.upTo15'),
                                    count: mockAssessmentActivities.filter(a => a.duration <= 15).length
                                },
                                {
                                    value: 'standard',
                                    label: t('duration.standard'),
                                    icon: Timer,
                                    description: t('duration.between15And30'),
                                    count: mockAssessmentActivities.filter(a => a.duration > 15 && a.duration <= 30).length
                                },
                                {
                                    value: 'comprehensive',
                                    label: t('duration.comprehensive'),
                                    icon: Target,
                                    description: t('duration.over30'),
                                    count: mockAssessmentActivities.filter(a => a.duration > 30).length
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
                                aria-label="Search assessments"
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
                                            {t("searchResults.title")} ({filteredAssessmentResults.length} {t("searchResults.found")})
                                        </h2>
                                        <p className="text-slate-600 select-text">
                                            {filteredAssessmentResults.length === 0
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
                                    {(searchQuery.trim() || activeCategory !== 'all' || activeTimeFilter !== 'all' || filteredAssessments.length > 0) && (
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
                            ) : (filteredAssessmentResults.length > 0 || filteredAssessments.length > 0) ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {(filteredAssessments.length > 0 ? filteredAssessments : filteredAssessmentResults).map((activity) => (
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
                        mockAssessmentActivities.length > 0 ? (
                            <div className="mb-8">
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
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {mockAssessmentActivities.map((activity) => (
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
                                <AlertTitle>{t("errors.noToolsTitle")}</AlertTitle>
                                <AlertDescription>{t("errors.noToolsDescription")}</AlertDescription>
                            </Alert>
                        )
                    )}
                </div>

                <BackToTopButton/>
            </section>
        </div>
    )
}
