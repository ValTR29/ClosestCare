"use client"

import {useCallback, useEffect, useState} from "react"
import {useTranslations} from "next-intl"
import {Button} from "@/components/ui/button"
import {Label} from "@/components/ui/label"
import {Slider} from "@/components/ui/slider"
import {Filter, X} from "lucide-react"
import {Badge} from "@/components/ui/badge"
import {debounce} from "@/lib/utils"

export interface FilterCriteria {
    difficulty: "all" | "easy" | "moderate" | "challenging"
    maxDuration: number
    area: string
}

interface ActivityFilterProps {
    type: "physical" | "cognitive" | "mindfulness"
    onFilterChange: (filters: FilterCriteria) => void
    totalActivities: number
    filteredCount: number
}

export function ActivityFilter({type, onFilterChange, totalActivities, filteredCount}: ActivityFilterProps) {

    const t = useTranslations("ActivityFilter")

    const [isExpanded, setIsExpanded] = useState(false)
    const [difficulty, setDifficulty] = useState<"all" | "easy" | "moderate" | "challenging">("all")
    const [maxDuration, setMaxDuration] = useState<number>(60)
    const [area, setArea] = useState("all")
    const [activeFilterCount, setActiveFilterCount] = useState(0)

    const areaOptions =
        type === "physical"
            ? ["all", "yoga", "tai-chi", "balance", "cardio", "strength", "pilates", "dance", "stretching"]
            : type === "cognitive"
                ? ["all", "memory", "problem-solving", "attention", "language", "creativity"]
                : ["all", "breathing", "relaxation", "body-awareness", "compassion", "sensory-awareness"]

    const areaLabelKey =
        type === "physical" ? "focus-area"
            : type === "cognitive" ? "cognitive-area"
                : "mindfulness-area"

    const debouncedFilterUpdate = useCallback(
        debounce((filters: FilterCriteria) => {
            onFilterChange(filters)
        }, 300),
        [onFilterChange],
    )

    useEffect(() => {
        const filters: FilterCriteria = {difficulty, maxDuration, area}
        let count = 0
        if (difficulty !== "all") count++
        if (maxDuration < 60) count++
        if (area !== "all") count++
        setActiveFilterCount(count)
        debouncedFilterUpdate(filters)
    }, [difficulty, maxDuration, area, debouncedFilterUpdate])

    const handleReset = () => {
        setDifficulty("all")
        setMaxDuration(60)
        setArea("all")
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 bg-secondary rounded-2xl flex items-center justify-center">
                            <Filter className="h-6 w-6 text-white"/>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-primary">{t("title")}</h2>
                            {activeFilterCount > 0 && (
                                <Badge className="bg-accent text-primary border text-xs mt-1">
                                    {activeFilterCount} {activeFilterCount === 1 ? t("filter") : t("filters")} active
                                </Badge>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        {activeFilterCount > 0 && (
                            <Button
                                size="sm"
                                onClick={handleReset}
                                className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2"
                                aria-label={t("reset-aria")}
                            >
                                <X className="h-4 w-4"/>
                                {t("reset")}
                            </Button>
                        )}
                        <Button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className={`px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 font-semibold ${
                                isExpanded
                                    ? 'bg-primary text-white hover:bg-primary'
                                    : 'bg-accent text-primary hover:bg-accent'
                            }`}
                            aria-expanded={isExpanded}
                            aria-controls="filter-options"
                        >
                            <Filter className="h-5 w-5"/>
                            {isExpanded ? t("hide-filters") : t("show-filters")}
                        </Button>
                    </div>
                </div>

                {filteredCount < totalActivities && (
                    <div className="bg-secondary border border rounded-xl p-4 mb-6">
                        <div className="text-primary font-medium">
                            {t("showing")} <span className="font-black text-primary">{filteredCount}</span> {t("of")}
                            <span className="font-black text-primary">{totalActivities}</span> {t("activities")}
                        </div>
                    </div>
                )}

                {isExpanded && (
                    <div id="filter-options" className="space-y-8 border-t border pt-8">
                        {/* Difficulty */}
                        <div className="space-y-4">
                            <Label htmlFor="difficulty"
                                   className="text-lg font-black text-primary flex items-center gap-2">
                                🎯 {t("difficulty")}
                            </Label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {["all", "easy", "moderate", "challenging"].map((level) => {
                                    const isSelected = difficulty === level;
                                    const colors = {
                                        all: "bg-gray-50 text-gray-700 border-gray-200",
                                        easy: "bg-green-50 text-green-700 border-green-200",
                                        moderate: "bg-yellow-50 text-yellow-700 border-yellow-200",
                                        challenging: "bg-red-50 text-red-700 border-red-200"
                                    };
                                    return (
                                        <button
                                            key={level}
                                            onClick={() => setDifficulty(level as any)}
                                            className={`p-4 rounded-xl border-2 transition-all duration-300 font-semibold text-center ${
                                                isSelected
                                                    ? 'ring-2 ring-blue-500 ring-offset-2 shadow-lg transform scale-105'
                                                    : 'hover:scale-105 hover:shadow-md'
                                            } ${colors[level as keyof typeof colors]}`}
                                        >
                                            {t(`difficulty-${level}`)}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Area */}
                        <div className="space-y-4">
                            <Label htmlFor="area" className="text-lg font-black text-primary flex items-center gap-2">
                                📂 {t(areaLabelKey)}
                            </Label>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                {areaOptions.map((areaOption) => {
                                    const isSelected = area === areaOption;
                                    return (
                                        <button
                                            key={areaOption}
                                            onClick={() => setArea(areaOption)}
                                            className={`p-3 rounded-xl border-2 transition-all duration-300 font-medium text-center text-sm ${
                                                isSelected
                                                    ? 'bg-purple-100 text-purple-800 border-purple-300 ring-2 ring-purple-500 ring-offset-2 shadow-lg transform scale-105'
                                                    : 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 hover:scale-105 hover:shadow-md'
                                            }`}
                                        >
                                            {t(`area-${areaOption}`)}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Duration */}
                        <div className="space-y-4">
                            <Label htmlFor="duration-slider"
                                   className="text-lg font-black text-primary flex items-center gap-2">
                                ⏱️ {t("max-duration")}
                            </Label>
                            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-orange-700 font-medium">5 minutes</span>
                                    <div
                                        className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-black text-lg">
                                        {maxDuration} {t("minutes")}
                                    </div>
                                    <span className="text-orange-700 font-medium">60 minutes</span>
                                </div>
                                <Slider
                                    id="duration-slider"
                                    min={5}
                                    max={60}
                                    step={5}
                                    value={[maxDuration]}
                                    onValueChange={(value) => setMaxDuration(value[0])}
                                    className="pt-2 pb-4"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
