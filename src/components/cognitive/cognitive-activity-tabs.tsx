"use client"

import type React from "react"

import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs"
import {BookOpen, Brain, CastleIcon as ChessKnight, Grid2X2, Hash, Lightbulb, Puzzle, Search, Zap} from "lucide-react"
import {useTranslations} from "next-intl"

interface CognitiveActivityTabsProps {
    activeCategory: string
    onCategoryChange: (category: string) => void
}

interface CategoryOption {
    id: string
    label: string
    icon: React.ReactNode
}

export function CognitiveActivityTabs({activeCategory, onCategoryChange}: CognitiveActivityTabsProps) {
    const t = useTranslations("cognitive.categories")

    const categories: CategoryOption[] = [
        {id: "all", label: t("all"), icon: <Brain className="h-4 w-4"/>},
        {id: "memory", label: t("memory"), icon: <Grid2X2 className="h-4 w-4"/>},
        {id: "word", label: t("wordGames"), icon: <BookOpen className="h-4 w-4"/>},
        {id: "number", label: t("numberGames"), icon: <Hash className="h-4 w-4"/>},
        {id: "strategy", label: t("strategyGames"), icon: <ChessKnight className="h-4 w-4"/>},
        {id: "visual", label: t("visualPuzzles"), icon: <Puzzle className="h-4 w-4"/>},
        {id: "processing", label: t("processingSpeed"), icon: <Zap className="h-4 w-4"/>},
        {id: "language", label: t("language"), icon: <Search className="h-4 w-4"/>},
        {id: "mindfulness", label: t("mindfulness"), icon: <Lightbulb className="h-4 w-4"/>},
    ]

    return (
        <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">{t("browseByCategory")}</h2>
            <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full overflow-x-auto">
                <TabsList className="h-auto p-1 flex flex-nowrap min-w-max">
                    {categories.map((category) => (
                        <TabsTrigger
                            key={category.id}
                            value={category.id}
                            className="flex items-center gap-2 px-3 py-2 whitespace-nowrap"
                        >
                            {category.icon}
                            <span>{category.label}</span>
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </div>
    )
}
