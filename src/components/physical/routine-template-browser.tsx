/**
 * Routine Template Browser
 * Browse and use pre-built routine templates
 */

'use client'

import React, {useMemo, useState} from 'react'
import {useParams, useRouter} from 'next/navigation'
import {useRoutineRecommendations} from '@/hooks/useRoutineRecommendations'
import {useCustomRoutines} from '@/hooks/useCustomRoutines'
import {getRoutineCategories, RoutineTemplate} from '@/data/routine-templates'
import {useLocale} from '@/hooks/useLocale'
import {CardFilters} from '@/components/ui/card-filters'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Badge} from '@/components/ui/badge'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import {
    Check,
    Clipboard,
    Clock,
    Cross,
    Dumbbell,
    Heart,
    Play,
    RotateCw,
    Scale,
    Search,
    Sparkles,
    Star,
    TrendingUp,
    X,
    Zap,
} from 'lucide-react'

export function RoutineTemplateBrowser() {
    const router = useRouter()
    const params = useParams<{ locale: string }>()
    const { locale } = useLocale()
    const {
        searchTemplates,
        getAllTemplates,
    } = useRoutineRecommendations()
    const {createRoutine} = useCustomRoutines()

    const ROUTINE_CATEGORIES = getRoutineCategories(locale)

    const [searchQuery, setSearchQuery] = useState('')
    const [categoryFilter, setCategoryFilter] = useState<string>('all')
    const [difficultyFilter, setDifficultyFilter] = useState<string>('all')
    const [selectedTemplate, setSelectedTemplate] = useState<RoutineTemplate | null>(null)
    const [showSearch, setShowSearch] = useState(false)


    // Filter templates
    const filteredTemplates = useMemo(() => {
        let templates = getAllTemplates()

        // Search filter
        if (searchQuery) {
            templates = searchTemplates(searchQuery)
        }

        // Category filter
        if (categoryFilter !== 'all') {
            templates = templates.filter((t) => t.category === categoryFilter)
        }

        // Difficulty filter
        if (difficultyFilter !== 'all') {
            templates = templates.filter((t) => t.difficulty === difficultyFilter)
        }

        return templates
    }, [searchQuery, categoryFilter, difficultyFilter, getAllTemplates, searchTemplates])

    /**
     * Create routine from template
     */
    const handleUseTemplate = (template: RoutineTemplate) => {
        const routine = createRoutine({
            name: template.name,
            description: template.description,
            difficulty: template.difficulty,
            exercises: template.exercises.map((ex, index) => ({
                ...ex,
                order: index,
            })),
            estimatedDuration: template.duration,
            tags: template.tags,
        })

        // Navigate to the new routine
        router.push(`/${params.locale}/physical/routines/${routine.id}/session`)
    }

    const handleCategoryFilter = (category: string) => {
        setCategoryFilter(category)
        setShowSearch(category !== 'all' || searchQuery !== '' || difficultyFilter !== 'all')
    }

    const handleDifficultyFilter = (difficulty: string) => {
        setDifficultyFilter(difficulty)
        setShowSearch(difficulty !== 'all' || searchQuery !== '' || categoryFilter !== 'all')
    }

    const handleSearchInput = (query: string) => {
        setSearchQuery(query)
        setShowSearch(query !== '' || categoryFilter !== 'all' || difficultyFilter !== 'all')
    }

    const clearAllFilters = () => {
        setSearchQuery('')
        setCategoryFilter('all')
        setDifficultyFilter('all')
        setShowSearch(false)
    }

    const allTemplates = getAllTemplates()

    // Helper function to get icon component
    const getIconComponent = (iconName: string) => {
        const iconMap: Record<string, any> = {
            Zap,
            Dumbbell,
            Scale,
            Heart,
            RotateCw,
            Cross,
            Clipboard,
        }
        return iconMap[iconName] || Clipboard
    }

    return (
        <div className="space-y-8">
            {/* Category Filters */}
            <div>
                <CardFilters
                    title="Browse by Category"
                    description="Find the perfect routine for your fitness goals"
                    options={[
                        {
                            value: 'all',
                            label: 'All Routines',
                            icon: TrendingUp,
                            count: allTemplates.length
                        },
                        ...ROUTINE_CATEGORIES.map((cat) => ({
                            value: cat.value,
                            label: cat.label,
                            icon: getIconComponent(cat.icon),
                            count: allTemplates.filter(t => t.category === cat.value).length
                        }))
                    ]}
                    activeFilter={categoryFilter}
                    onFilterChange={handleCategoryFilter}
                />
            </div>

            {/* Difficulty Filters */}
            <div>
                <CardFilters
                    title="Filter by Difficulty"
                    description="Choose a level that matches your fitness"
                    options={[
                        {
                            value: 'all',
                            label: 'All Levels',
                            icon: TrendingUp,
                            count: allTemplates.length
                        },
                        {
                            value: 'beginner',
                            label: 'Beginner',
                            icon: Star,
                            count: allTemplates.filter(t => t.difficulty === 'beginner').length
                        },
                        {
                            value: 'intermediate',
                            label: 'Intermediate',
                            icon: TrendingUp,
                            count: allTemplates.filter(t => t.difficulty === 'intermediate').length
                        },
                        {
                            value: 'advanced',
                            label: 'Advanced',
                            icon: Zap,
                            count: allTemplates.filter(t => t.difficulty === 'advanced').length
                        },
                    ]}
                    activeFilter={difficultyFilter}
                    onFilterChange={handleDifficultyFilter}
                />
            </div>

            {/* Your Level Badge */}
            {/*<Card className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">*/}
            {/*  <CardContent className="pt-6">*/}
            {/*    <div className="flex items-center justify-between">*/}
            {/*      <div className="flex items-center gap-3">*/}
            {/*        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">*/}
            {/*          <TrendingUp className="h-6 w-6 text-blue-600" />*/}
            {/*        </div>*/}
            {/*        <div>*/}
            {/*          <p className="text-sm text-slate-600">Your Fitness Level</p>*/}
            {/*          <p className="text-xl font-bold text-slate-900 capitalize">{userLevel}</p>*/}
            {/*        </div>*/}
            {/*      </div>*/}
            {/*      <Badge variant="outline" className="text-blue-700 border-blue-300">*/}
            {/*        Personalized for You*/}
            {/*      </Badge>*/}
            {/*    </div>*/}
            {/*  </CardContent>*/}
            {/*</Card>*/}

            {/* Recommended for You */}
            {/*{recommendations.length > 0 && (*/}
            {/*  <Card>*/}
            {/*    <CardHeader>*/}
            {/*      <CardTitle className="flex items-center gap-2">*/}
            {/*        <Sparkles className="h-5 w-5 text-blue-600" />*/}
            {/*        Recommended for You*/}
            {/*      </CardTitle>*/}
            {/*      <CardDescription>Personalized suggestions based on your activity</CardDescription>*/}
            {/*    </CardHeader>*/}
            {/*    <CardContent>*/}
            {/*      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">*/}
            {/*        {recommendations.map((rec) => (*/}
            {/*          <TemplateCard*/}
            {/*            key={rec.template.id}*/}
            {/*            template={rec.template}*/}
            {/*            score={rec.score}*/}
            {/*            reasons={rec.reasons}*/}
            {/*            onSelect={() => setSelectedTemplate(rec.template)}*/}
            {/*            onUse={() => handleUseTemplate(rec.template)}*/}
            {/*            isRecommended*/}
            {/*          />*/}
            {/*        ))}*/}
            {/*      </div>*/}
            {/*    </CardContent>*/}
            {/*  </Card>*/}
            {/*)}*/}

            {/* Search Bar */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Search Routines</h3>
                <p className="text-slate-600 mb-6">Find specific exercises or workout types</p>

                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400"/>
                    </div>
                    <Input
                        value={searchQuery}
                        onChange={(e) => handleSearchInput(e.target.value)}
                        placeholder="Search by name, category, or tags..."
                        className="w-full pl-12 pr-12 h-12 text-base rounded-xl border-slate-300"
                        aria-label="Search routine templates"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => handleSearchInput('')}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                            aria-label="Clear search"
                        >
                            <X className="h-5 w-5"/>
                        </button>
                    )}
                </div>
            </div>

            {/* Conditional Results Display */}
            {showSearch ? (
                <div className="mb-8">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">
                            Search Results ({filteredTemplates.length} found)
                        </h2>
                        <p className="text-slate-600 mb-4">
                            {filteredTemplates.length === 0
                                ? 'No routines match your search criteria'
                                : 'Showing filtered results'}
                        </p>

                        {/* Active filters display */}
                        <div className="flex flex-wrap gap-2">
                            {searchQuery && (
                                <Badge className="bg-blue-600/10 text-blue-600 border-blue-600/20 hover:bg-blue-600/20">
                                    Search: &quot;{searchQuery}&quot;
                                </Badge>
                            )}
                            {categoryFilter !== 'all' && (
                                <Badge className="bg-blue-600/10 text-blue-600 border-blue-600/20 hover:bg-blue-600/20">
                                    Category: {ROUTINE_CATEGORIES.find(c => c.value === categoryFilter)?.label}
                                </Badge>
                            )}
                            {difficultyFilter !== 'all' && (
                                <Badge className="bg-blue-600/10 text-blue-600 border-blue-600/20 hover:bg-blue-600/20 capitalize">
                                    Level: {difficultyFilter}
                                </Badge>
                            )}
                            {(searchQuery || categoryFilter !== 'all' || difficultyFilter !== 'all') && (
                                <Button
                                    onClick={clearAllFilters}
                                    variant="outline"
                                    size="sm"
                                    className="h-auto py-1 px-3 rounded-full text-sm"
                                >
                                    Clear All Filters
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Filtered Results Grid */}
                    {filteredTemplates.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredTemplates.map((template) => (
                                <TemplateCard
                                    key={template.id}
                                    template={template}
                                    categories={ROUTINE_CATEGORIES}
                                    onSelect={() => setSelectedTemplate(template)}
                                    onUse={() => handleUseTemplate(template)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
                            <div className="h-16 w-16 rounded-2xl bg-blue-600/10 mx-auto mb-4 flex items-center justify-center">
                                <Search className="h-8 w-8 text-blue-600"/>
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No routines found</h3>
                            <p className="text-slate-600">Try adjusting your filters or search query</p>
                        </div>
                    )}
                </div>
            ) : (
                allTemplates.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">All Routine Templates</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {allTemplates.map((template) => (
                                <TemplateCard
                                    key={template.id}
                                    template={template}
                                    categories={ROUTINE_CATEGORIES}
                                    onSelect={() => setSelectedTemplate(template)}
                                    onUse={() => handleUseTemplate(template)}
                                />
                            ))}
                        </div>
                    </div>
                )
            )}

            {/* Template Detail Dialog */}
            {selectedTemplate && (
                <TemplateDetailDialog
                    template={selectedTemplate}
                    categories={ROUTINE_CATEGORIES}
                    onClose={() => setSelectedTemplate(null)}
                    onUse={() => {
                        handleUseTemplate(selectedTemplate)
                        setSelectedTemplate(null)
                    }}
                />
            )}
        </div>
    )
}

/**
 * Template Card Component
 */
interface TemplateCardProps {
    template: RoutineTemplate
    categories: readonly { value: string; label: string; icon: string }[]
    score?: number
    reasons?: string[]
    onSelect: () => void
    onUse: () => void
    isRecommended?: boolean
}

function TemplateCard({template, categories, score, reasons, onSelect, onUse, isRecommended}: TemplateCardProps) {
    const [, setShowHoverPreview] = React.useState(false)

    const iconName = categories.find((c) => c.value === template.category)?.icon || 'Clipboard'
    const categoryLabel = categories.find((c) => c.value === template.category)?.label || template.category

    const getIconComponent = (iconName: string) => {
        const iconMap: Record<string, any> = {
            Zap,
            Dumbbell,
            Scale,
            Heart,
            RotateCw,
            Cross,
            Clipboard,
        }
        return iconMap[iconName] || Clipboard
    }
    const CategoryIcon = getIconComponent(iconName)

    return (
        <div
            className="group rounded-3xl border border-slate-200 bg-white hover:shadow-lg transition-all duration-200 relative p-6"
            onMouseEnter={() => setShowHoverPreview(true)}
            onMouseLeave={() => setShowHoverPreview(false)}
            onFocus={() => setShowHoverPreview(true)}
            onBlur={() => setShowHoverPreview(false)}
            tabIndex={0}
        >
            {isRecommended && score && score > 70 && (
                <div className="absolute top-4 right-4 z-10">
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                        <Star className="h-4 w-4 text-white fill-current"/>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {/* Header with icon badge */}
                <div className="flex items-start gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center flex-shrink-0">
                        <CategoryIcon className="h-6 w-6 text-blue-600"/>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-1">
                            {categoryLabel}
                        </p>
                        <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{template.name}</h3>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{template.description}</p>
                    </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="bg-blue-600/10 text-blue-600 border-blue-600/20 capitalize">
                        {template.difficulty}
                    </Badge>
                    <Badge variant="outline" className="border-slate-300">
                        <Clock className="h-3 w-3 mr-1"/>
                        {template.duration} min
                    </Badge>
                    <Badge variant="outline" className="border-slate-300">
                        <Dumbbell className="h-3 w-3 mr-1"/>
                        {template.exercises.length} exercises
                    </Badge>
                </div>

                {/* Benefits preview */}
                {template.benefits && template.benefits.length > 0 && (
                    <div className="pt-3 border-t border-slate-100">
                        <div className="flex items-start gap-2 text-sm text-slate-600">
                            <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-600"/>
                            <span className="line-clamp-2 leading-relaxed">{template.benefits[0]}</span>
                        </div>
                    </div>
                )}

                {/* Recommendation Reasons */}
                {isRecommended && reasons && reasons.length > 0 && (
                    <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                        <p className="text-xs font-semibold text-blue-900 mb-2 flex items-center gap-1.5">
                            <Sparkles className="h-3.5 w-3.5"/>
                            Recommended for you
                        </p>
                        <ul className="text-xs text-slate-700 space-y-1.5">
                            {reasons.slice(0, 2).map((reason, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                    <Check className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-blue-600"/>
                                    <span>{reason}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                    <Button
                        variant="outline"
                        onClick={onSelect}
                        className="flex-1 rounded-xl hover:bg-slate-50"
                        size="lg"
                    >
                        Details
                    </Button>
                    <Button
                        onClick={onUse}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                        size="lg"
                    >
                        <Play className="h-4 w-4 mr-1.5"/>
                        Start
                    </Button>
                </div>
            </div>

            {/* Hover Preview - First 3 Exercises */}
            {/*{showHoverPreview && template.exercises.length > 0 && (*/}
            {/*    <div className="absolute inset-x-0 bottom-0 bg-white border-t-2 border-blue-400 p-4 shadow-lg animate-in slide-in-from-bottom-2 duration-200 z-20">*/}
            {/*        <div className="flex items-center gap-2 mb-2">*/}
            {/*            <Dumbbell className="h-4 w-4 text-blue-600"/>*/}
            {/*            <p className="text-xs font-semibold text-slate-900">Exercise Preview</p>*/}
            {/*        </div>*/}
            {/*        <ul className="space-y-2">*/}
            {/*            {template.exercises.slice(0, 3).map((exercise, i) => (*/}
            {/*                <li key={i} className="flex items-start gap-2 text-xs text-slate-700">*/}
            {/*                    <span className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold text-[10px]">*/}
            {/*                        {i + 1}*/}
            {/*                    </span>*/}
            {/*                    <div className="flex-1 min-w-0">*/}
            {/*                        <div className="flex items-center gap-2 flex-wrap">*/}
            {/*                            {exercise.duration && <span className="font-medium">{exercise.duration} min</span>}*/}
            {/*                            {exercise.sets && <span>• {exercise.sets} sets</span>}*/}
            {/*                            {exercise.repetitions && <span>• {exercise.repetitions} reps</span>}*/}
            {/*                        </div>*/}
            {/*                        {exercise.notes && (*/}
            {/*                            <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">{exercise.notes}</p>*/}
            {/*                        )}*/}
            {/*                    </div>*/}
            {/*                </li>*/}
            {/*            ))}*/}
            {/*        </ul>*/}
            {/*        {template.exercises.length > 3 && (*/}
            {/*            <p className="text-[11px] text-slate-500 mt-2 text-center">*/}
            {/*                +{template.exercises.length - 3} more exercises*/}
            {/*            </p>*/}
            {/*        )}*/}
            {/*    </div>*/}
            {/*)}*/}
        </div>
    )
}

/**
 * Template Detail Dialog
 */
interface TemplateDetailDialogProps {
    template: RoutineTemplate
    categories: readonly { value: string; label: string; icon: string }[]
    onClose: () => void
    onUse: () => void
}

function TemplateDetailDialog({template, categories, onClose, onUse}: TemplateDetailDialogProps) {
    const iconName = categories.find((c) => c.value === template.category)?.icon || 'Clipboard'
    const getIconComponent = (iconName: string) => {
        const iconMap: Record<string, any> = {
            Zap,
            Dumbbell,
            Scale,
            Heart,
            RotateCw,
            Cross,
            Clipboard,
        }
        return iconMap[iconName] || Clipboard
    }
    const CategoryIcon = getIconComponent(iconName)

    const difficultyColors = {
        beginner: 'bg-blue-100 text-blue-900 border-blue-300',
        intermediate: 'bg-orange-100 text-orange-900 border-orange-300',
        advanced: 'bg-red-100 text-red-900 border-red-300',
    }

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
                <DialogHeader className="pb-4">
                    <DialogTitle className="flex items-center gap-3 text-2xl">
                        <CategoryIcon className="h-9 w-9 text-blue-600"/>
                        {template.name}
                    </DialogTitle>
                    <DialogDescription className="text-lg leading-relaxed pt-2">
                        {template.description}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-7">
                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-3">
                        <Badge variant="outline"
                               className={`${difficultyColors[template.difficulty]} capitalize text-base font-semibold px-4 py-2 border`}>
                            {template.difficulty}
                        </Badge>
                        <Badge variant="outline" className="text-base font-semibold px-4 py-2 border border-slate-300">
                            <Clock className="h-5 w-5 mr-2"/>
                            {template.duration} minutes
                        </Badge>
                        <Badge variant="outline" className="text-base font-semibold px-4 py-2 border border-slate-300">
                            {template.exercises.length} exercises
                        </Badge>
                        <Badge variant="outline"
                               className="capitalize text-base font-semibold px-4 py-2 border border-slate-300">
                            {template.category}
                        </Badge>
                    </div>

                    {/* Benefits */}
                    <div>
                        <h4 className="font-bold text-xl text-slate-900 mb-3">Benefits</h4>
                        <ul className="space-y-3">
                            {template.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                                    <Check className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0"/>
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Exercises */}
                    <div>
                        <h4 className="font-bold text-xl text-slate-900 mb-3">Exercises Included</h4>
                        <div className="space-y-3">
                            {template.exercises.map((exercise, i) => (
                                <div key={i} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="font-bold text-base text-slate-900">Exercise {i + 1}</p>
                                        <div className="flex gap-3 text-sm text-slate-700 font-semibold">
                                            {exercise.duration && <span>{exercise.duration} min</span>}
                                            {exercise.sets && <span>{exercise.sets} sets</span>}
                                            {exercise.repetitions && <span>{exercise.repetitions} reps</span>}
                                        </div>
                                    </div>
                                    {exercise.notes && (
                                        <p className="text-base text-slate-600 mt-2 leading-relaxed">{exercise.notes}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommendations */}
                    {template.recommendations.length > 0 && (
                        <div>
                            <h4 className="font-bold text-xl text-slate-900 mb-3">Recommendations</h4>
                            <ul className="space-y-3">
                                {template.recommendations.map((rec, i) => (
                                    <li key={i}
                                        className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                                        <span className="text-blue-600 mt-1 text-xl font-bold">•</span>
                                        <span>{rec}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Tags */}
                    {template.tags.length > 0 && (
                        <div>
                            <h4 className="font-bold text-xl text-slate-900 mb-3">Tags</h4>
                            <div className="flex flex-wrap gap-2">
                                {template.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-sm px-3 py-1.5">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="pt-6 gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        className="h-12 text-base font-semibold border px-6"
                    >
                        <X className="h-5 w-5 mr-2"/>
                        Close
                    </Button>
                    <Button
                        onClick={onUse}
                        className="h-12 text-base font-semibold shadow-md hover:shadow-lg px-6"
                    >
                        <Play className="h-5 w-5 mr-2"/>
                        Start This Routine
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
