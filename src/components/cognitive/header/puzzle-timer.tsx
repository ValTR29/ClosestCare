"use client"

import {Clock} from "lucide-react"
import {useTranslations} from "next-intl";

interface PuzzleTimerProps {
    seconds: number
    isActive: boolean
}

export function PuzzleTimer({ seconds, isActive }: PuzzleTimerProps) {

    const t = useTranslations("Puzzle");

    // Format seconds as mm:ss
    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60)
        const seconds = totalSeconds % 60
        return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
    }


    return (
        <div className="flex gap-2 p-3">
            <Clock className={`h-5 w-5 ${isActive ? "text-secondary" : "text-slate-500"}`} />
            <div>
                <p className="text-sm text-slate-500">{t("time")}</p>
                <p className="text-2xl font-bold">{formatTime(seconds)}</p>
            </div>
        </div>
    );
}