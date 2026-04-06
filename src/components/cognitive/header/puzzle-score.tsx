"use client"

import {Trophy} from "lucide-react"
import {useTranslations} from "next-intl";

interface PuzzleScoreProps {
    score: number
}

export function PuzzleScore({score}: PuzzleScoreProps) {

    const t = useTranslations("Puzzle");

    return (
        <div className="flex gap-2 p-3">
            <Trophy className="h-5 w-5 text-secondary"/>
            <div>
                <p className="text-sm text-slate-500">{t("score")}</p>
                <p className="text-2xl font-bold">{score}</p>
            </div>
        </div>
    );
}