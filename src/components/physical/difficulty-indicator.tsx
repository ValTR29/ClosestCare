"use client"

import {useTranslations} from "next-intl"

export type DifficultyLevel = "Easy" | "Moderate" | "Challenging"

export function DifficultyIndicator({level}: { level: DifficultyLevel }) {
    const t = useTranslations("Difficulty")

    // Convert level to lowercase for translation key
    const translationKey = level.toLowerCase() as "easy" | "moderate" | "challenging"

    return (
        <span className="text-base font-medium px-3 py-1 rounded-full border bg-blue-600/10 text-blue-600 border-blue-600/20">
            {t(translationKey)}
        </span>
    )
}
