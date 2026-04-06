"use client"

import {useTranslations} from "next-intl"
import {useTranslatedActivities} from "@/lib/get-translated-activities"
import {ActivityCard} from "@/components/activity/activity-card"
import {BackToTopButton} from "@/components/back-to-top-button"
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert"
import {SkipLinks} from "@/components/ui/skip-links"
import {Card, CardContent} from "@/components/ui/card"
import {CardFilters} from "@/components/ui/card-filters"
import Link from "next/link"
import Image from "next/image"
import {useParams} from "next/navigation"
import {
    Activity,
    AlertCircle,
    Clock,
    Dumbbell,
    Grid3x3,
    Heart,
    LayoutList,
    List,
    Sparkles,
    Star,
    Target,
    Timer,
    TrendingUp,
    Users,
    Zap
} from "lucide-react"
import {useCallback, useEffect, useMemo, useState} from "react"

export default function PhysicalActivitiesPage() {

    const t = useTranslations('physical')
    const params = useParams<{ locale: string }>()

    // Get translated activities
    const translatedActivities = useTranslatedActivities()

    const [activeCategory, setActiveCategory] = useState<string>('all')
    const [activeTimeFilter, setActiveTimeFilter] = useState<string>('all')
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [showSearch, setShowSearch] = useState(false)
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [sortBy] = useState<'duration' | 'difficulty' | 'popularity'>('popularity')
    const [isLoading, setIsLoading] = useState(true)

    // Filter activities based on search, category and time
    const filteredPhysicalResults = useMemo(() => {
        let filtered = translatedActivities

        // Filter by search query first
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim()
            filtered = filtered.filter(activity =>
                activity.title.toLowerCase().includes(query) ||
                activity.description.toLowerCase().includes(query) ||
                activity.category.toLowerCase().includes(query) ||
                activity.materials?.some(material => material.toLowerCase().includes(query))
            )
        }

        // Filter by category
        if (activeCategory !== 'all') {
            filtered = filtered.filter(activity => {
                const category = activity.category.toLowerCase()

                switch (activeCategory) {
                    case 'cardio':
                        return category.includes('cardio') || category.includes('aerobic')
                    case 'strength':
                        return category.includes('strength') || category.includes('resistance')
                    case 'flexibility':
                        return category.includes('flexibility') || category.includes('stretching')
                    case 'balance':
                        return category.includes('balance') || category.includes('stability')
                    case 'dance':
                        return category.includes('dance') || category.includes('movement')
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

        // Sort results
        const sorted = [...filtered].sort((a, b) => {
            switch (sortBy) {
                case 'duration':
                    return a.duration - b.duration
                case 'difficulty':
                    const difficultyOrder = {easy: 1, moderate: 2, challenging: 3}
                    return (difficultyOrder[a.difficulty.toLowerCase() as keyof typeof difficultyOrder] || 2) -
                        (difficultyOrder[b.difficulty.toLowerCase() as keyof typeof difficultyOrder] || 2)
                case 'popularity':
                default:
                    // Default order from data
                    return 0
            }
        })

        return sorted
    }, [translatedActivities, searchQuery, activeCategory, activeTimeFilter, sortBy])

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
            <section className="relative pt-16 pb-10 overflow-hidden">
                <div className="max-w-7xl mx-auto px-8 relative z-10">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl flex items-center justify-center bg-blue-600/10">
                                <Activity className="h-9 w-9 text-blue-600"/>
                            </div>
                            <h1 className="text-5xl font-bold text-slate-900">{t('hero.title')}</h1>
                        </div>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            {t('hero.subtitle')}
                        </p>
                    </div>

                    {/* Quick Access Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <Link href={`/${params.locale}/physical/templates`}>
                            <Card
                                className="group transition-all duration-300 border-2 hover:border-blue-300 bg-white h-full cursor-pointer">
                                <CardContent className="p-6 text-center">
                                    <div
                                        className="h-16 w-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                                        <Sparkles className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t('hero.quickAccess.routineLibrary.title')}</h3>
                                    <p className="text-sm text-slate-600 mb-4">{t('hero.quickAccess.routineLibrary.description')}</p>
                                    <div className="flex items-center justify-center gap-2 text-blue-600 font-semibold">
                                        <span>{t('hero.quickAccess.routineLibrary.action')}</span>
                                        <Sparkles className="h-4 w-4"/>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href={`/${params.locale}/physical/routines`}>
                            <Card
                                className="group transition-all duration-300 border-2 hover:border-blue-300 bg-white h-full cursor-pointer">
                                <CardContent className="p-6 text-center">
                                    <div
                                        className="h-16 w-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                                        <List className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t('hero.quickAccess.myRoutines.title')}</h3>
                                    <p className="text-sm text-slate-600 mb-4">{t('hero.quickAccess.myRoutines.description')}</p>
                                    <div className="flex items-center justify-center gap-2 text-blue-600 font-semibold">
                                        <span>{t('hero.quickAccess.myRoutines.action')}</span>
                                        <List className="h-4 w-4"/>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href={`/${params.locale}/physical/progress`}>
                            <Card
                                className="group transition-all duration-300 border-2 hover:border-blue-300 bg-white h-full cursor-pointer">
                                <CardContent className="p-6 text-center">
                                    <div
                                        className="h-16 w-16 rounded-2xl bg-blue-600/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                                        <TrendingUp className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{t('hero.quickAccess.progressDashboard.title')}</h3>
                                    <p className="text-sm text-slate-600 mb-4">{t('hero.quickAccess.progressDashboard.description')}</p>
                                    <div className="flex items-center justify-center gap-2 text-blue-600 font-semibold">
                                        <span>{t('hero.quickAccess.progressDashboard.action')}</span>
                                        <TrendingUp className="h-4 w-4"/>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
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
                                    icon: Activity,
                                    count: translatedActivities.length,
                                },
                                {
                                    value: 'cardio',
                                    label: t('categories.cardio'),
                                    icon: Heart,
                                    count: translatedActivities.filter(a => a.category.toLowerCase().includes('cardio') || a.category.toLowerCase().includes('aerobic')).length,
                                },
                                {
                                    value: 'strength',
                                    label: t('categories.strength'),
                                    icon: Dumbbell,
                                    count: translatedActivities.filter(a => a.category.toLowerCase().includes('strength') || a.category.toLowerCase().includes('resistance')).length,
                                },
                                {
                                    value: 'flexibility',
                                    label: t('categories.flexibility'),
                                    icon: Target,
                                    count: translatedActivities.filter(a => a.category.toLowerCase().includes('flexibility') || a.category.toLowerCase().includes('stretching')).length,
                                },
                                {
                                    value: 'balance',
                                    label: t('categories.balance'),
                                    icon: Users,
                                    count: translatedActivities.filter(a => a.category.toLowerCase().includes('balance') || a.category.toLowerCase().includes('stability')).length,
                                },
                                {
                                    value: 'dance',
                                    label: t('categories.dance'),
                                    icon: Sparkles,
                                    count: translatedActivities.filter(a => a.category.toLowerCase().includes('dance') || a.category.toLowerCase().includes('movement')).length,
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
                                    count: translatedActivities.length
                                },
                                {
                                    value: 'quick',
                                    label: t('duration.quick'),
                                    icon: Zap,
                                    description: t('duration.upTo15'),
                                    count: translatedActivities.filter(a => a.duration <= 15).length
                                },
                                {
                                    value: 'standard',
                                    label: t('duration.standard'),
                                    icon: Timer,
                                    description: t('duration.between15And30'),
                                    count: translatedActivities.filter(a => a.duration > 15 && a.duration <= 30).length
                                },
                                {
                                    value: 'long',
                                    label: t('duration.long'),
                                    icon: Target,
                                    description: t('duration.over30'),
                                    count: translatedActivities.filter(a => a.duration > 30).length
                                }
                            ]}
                            activeFilter={activeTimeFilter}
                            onFilterChange={handleTimeFilter}
                        />
                    </div>

                    {/* Popular Searches - Always visible */}
                    {/*<div className="mb-8">*/}
                    {/*    <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2 select-text">*/}
                    {/*        <TrendingUp className="h-5 w-5 text-blue-600"/>*/}
                    {/*        {t("popular.title")}*/}
                    {/*    </h3>*/}
                    {/*    <div className="flex flex-wrap gap-2">*/}
                    {/*        {[*/}
                    {/*            {key: 'Yoga', label: t('popular.searchTerms.yoga')},*/}
                    {/*            {key: 'Walking', label: t('popular.searchTerms.walking')},*/}
                    {/*            {key: 'Stretching', label: t('popular.searchTerms.stretching')},*/}
                    {/*            {key: 'Chair', label: t('popular.searchTerms.chair')},*/}
                    {/*            {key: 'Balance', label: t('popular.searchTerms.balance')},*/}
                    {/*            {key: 'Resistance', label: t('popular.searchTerms.resistance')}*/}
                    {/*        ].map((activity) => (*/}
                    {/*            <button*/}
                    {/*                key={activity.key}*/}
                    {/*                onClick={() => handleSpecificSearch(activity.key)}*/}
                    {/*                className="px-5 py-3 hover:bg-blue-600/10 hover:shadow-md text-slate-700 hover:text-blue-600 border-2 hover:border-blue-600/20 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none transform hover:scale-105 min-h-[44px] select-text relative z-10 cursor-pointer"*/}
                    {/*                aria-label={`${t('popular.searchFor')} ${activity.label}`}*/}
                    {/*            >*/}
                    {/*                {activity.label}*/}
                    {/*            </button>*/}
                    {/*        ))}*/}
                    {/*    </div>*/}
                    {/*</div>*/}

                    {/* Search Bar */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2 select-text">{t("search.title")}</h3>
                        <p className="text-slate-600 mb-6 select-text">{t("search.description")}</p>

                        <div className="flex gap-6 justify-between items-center">
                            <div className="relative flex-1 max-w-3xl">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Dumbbell className="h-6 w-6 text-slate-400"/>
                            </div>
                            <input
                                type="text"
                                placeholder={t("search.placeholder")}
                                value={searchQuery}
                                onChange={(e) => handleSearchInput(e.target.value)}
                                className="w-full pl-12 pr-12 py-4 text-lg border-2 border-slate-300 rounded-lg focus:border-blue-600 hover:border-slate-400 transition-all duration-200 bg-white select-text"
                                aria-label="Search physical activities"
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

                            {/* View Toggle & Sort Controls */}
                            <div className="flex items-center gap-3 h-full">
                                {/* Sort Dropdown */}
                                {/*<div className="flex items-center gap-2">*/}
                                {/*    <ArrowUpDown className="h-4 w-4 text-slate-600"/>*/}
                                {/*    <Select*/}
                                {/*        onValueChange={(value) => setSortBy(value as 'duration' | 'difficulty' | 'popularity')}>*/}
                                {/*        <SelectTrigger className="w-[220px] h-[56px]">*/}
                                {/*            <SelectValue placeholder={t("search.sortBy")}/>*/}
                                {/*        </SelectTrigger>*/}
                                {/*        <SelectContent>*/}
                                {/*            <SelectItem*/}
                                {/*                value="popularity">{t("search.sortOptions.popularity")}</SelectItem>*/}
                                {/*            <SelectItem*/}
                                {/*                value="duration">{t("search.sortOptions.duration")}</SelectItem>*/}
                                {/*            <SelectItem*/}
                                {/*                value="difficulty">{t("search.sortOptions.difficulty")}</SelectItem>*/}
                                {/*        </SelectContent>*/}
                                {/*    </Select>*/}
                                {/*</div>*/}

                                {/* View Toggle */}
                                <div
                                    className="flex items-center gap-1 border-2 border-slate-300 rounded-lg p-3 h-full">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 h-full rounded transition-colors ${
                                            viewMode === 'grid'
                                                ? 'bg-blue-600 text-white'
                                                : 'text-slate-600 hover:bg-blue-600/10'
                                        }`}
                                        aria-label="Grid view"
                                    >
                                        <Grid3x3 className="h-5 w-5"/>
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 h-full rounded transition-colors ${
                                            viewMode === 'list'
                                                ? 'bg-blue-600 text-white'
                                                : 'text-slate-600 hover:bg-blue-600/10'
                                        }`}
                                        aria-label="List view"
                                    >
                                        <LayoutList className="h-5 w-5"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Conditional Results Display */}
                    {showSearch ? (
                        <div className="mb-8">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 mb-2 select-text">
                                            {t("searchResults.title")} ({filteredPhysicalResults.length} {t("searchResults.found")})
                                        </h2>
                                        <p className="text-slate-600 select-text">
                                            {filteredPhysicalResults.length === 0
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
                                    {(searchQuery.trim() || activeCategory !== 'all' || activeTimeFilter !== 'all') && (
                                        <button
                                            onClick={clearAllFilters}
                                            className="px-3 py-1 bg-blue-600/10 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 border border-slate-300 transition-colors relative z-10 cursor-pointer"
                                        >
                                            {t("search.clearFilters")}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Filtered Results Grid/List */}
                            {isLoading ? (
                                <div className={viewMode === 'grid'
                                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                                    : 'space-y-4'}>
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="animate-pulse">
                                            {viewMode === 'grid' ? (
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
                                            ) : (
                                                <div className="bg-white rounded-lg border-2 p-4 flex gap-4">
                                                    <div className="bg-slate-200 h-24 w-32 rounded flex-shrink-0"></div>
                                                    <div className="flex-1 space-y-3">
                                                        <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                                                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                                                        <div className="flex gap-2">
                                                            <div className="h-6 bg-slate-200 rounded w-16"></div>
                                                            <div className="h-6 bg-slate-200 rounded w-16"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : filteredPhysicalResults.length > 0 ? (
                                <div className={viewMode === 'grid'
                                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                                    : 'space-y-4'}>
                                    {filteredPhysicalResults.map((activity) => (
                                        viewMode === 'grid' ? (
                                            <ActivityCard
                                                key={activity.id}
                                                activity={activity}
                                                type="physical"
                                            />
                                        ) : (
                                            <Link
                                                key={activity.id}
                                                href={`/${params.locale}/physical/${activity.id}`}
                                                className="block group"
                                            >
                                                <div
                                                    className="bg-white rounded-lg border-2 hover:border-blue-400 transition-all duration-300 p-4 flex gap-4">
                                                    <div
                                                        className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                                                        {activity.image && (
                                                            <Image
                                                                src={activity.image}
                                                                alt={activity.title}
                                                                fill
                                                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                            />
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                            {activity.title}
                                                        </h3>
                                                        <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                                                            {activity.description}
                                                        </p>
                                                        <div className="flex flex-wrap gap-2 text-sm">
                                                            <span
                                                                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700">
                                                                <Clock className="h-3 w-3 text-blue-500"/>
                                                                {activity.duration} min
                                                            </span>
                                                            <span
                                                                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 capitalize">
                                                                <Star className="h-3 w-3 text-slate-500"/>
                                                                {activity.difficulty}
                                                            </span>
                                                            <span
                                                                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700">
                                                                <Activity className="h-3 w-3 text-slate-500"/>
                                                                {activity.category}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        )
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        translatedActivities.length > 0 ? (
                            <div className="mb-8">
                                {
                                    isLoading ? (
                                        <div className={viewMode === 'grid'
                                            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                                            : 'space-y-4'}>
                                            {[...Array(6)].map((_, i) => (
                                                <div key={i} className="animate-pulse">
                                                    {viewMode === 'grid' ? (
                                                        <div className="bg-white rounded-lg border-2 overflow-hidden">
                                                            <div className="bg-slate-200 h-48 w-full"></div>
                                                            <div className="p-6 space-y-3">
                                                                <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                                                                <div className="h-4 bg-slate-200 rounded w-full"></div>
                                                                <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                                                <div className="flex gap-2 mt-4">
                                                                    <div
                                                                        className="h-8 bg-slate-200 rounded w-20"></div>
                                                                    <div
                                                                        className="h-8 bg-slate-200 rounded w-20"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="bg-white rounded-lg border-2 p-4 flex gap-4">
                                                            <div
                                                                className="bg-slate-200 h-24 w-32 rounded flex-shrink-0"></div>
                                                            <div className="flex-1 space-y-3">
                                                                <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                                                                <div className="h-4 bg-slate-200 rounded w-full"></div>
                                                                <div className="flex gap-2">
                                                                    <div
                                                                        className="h-6 bg-slate-200 rounded w-16"></div>
                                                                    <div
                                                                        className="h-6 bg-slate-200 rounded w-16"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className={viewMode === 'grid'
                                            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                                            : 'space-y-4'}>
                                            {translatedActivities.map((activity) => (
                                                viewMode === 'grid' ? (
                                                    <ActivityCard
                                                        key={activity.id}
                                                        activity={activity}
                                                        type="physical"
                                                    />
                                                ) : (
                                                    <Link
                                                        key={activity.id}
                                                        href={`/${params.locale}/physical/${activity.id}`}
                                                        className="block group"
                                                    >
                                                        <div
                                                            className="bg-white rounded-lg border-2 hover:border-blue-400 transition-all duration-300 p-4 flex gap-4">
                                                            <div
                                                                className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                                                                {activity.image && (
                                                                    <Image
                                                                        src={activity.image}
                                                                        alt={activity.title}
                                                                        fill
                                                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                                    />
                                                                )}
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                                    {activity.title}
                                                                </h3>
                                                                <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                                                                    {activity.description}
                                                                </p>
                                                                <div className="flex flex-wrap gap-2 text-sm">
                                                                <span
                                                                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700">
                                                                    <Clock className="h-3 w-3 text-blue-500"/>
                                                                    {activity.duration} min
                                                                </span>
                                                                    <span
                                                                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 capitalize">
                                                                    <Star className="h-3 w-3 text-slate-500"/>
                                                                        {activity.difficulty}
                                                                </span>
                                                                    <span
                                                                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700">
                                                                    <Activity className="h-3 w-3 text-slate-500"/>
                                                                        {activity.category}
                                                                </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                )
                                            ))}
                                        </div>
                                    )
                                }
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
