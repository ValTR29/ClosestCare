"use client";

import {useLocale, useTranslations} from "next-intl";
import {useMemo, useState} from "react";
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities";
import {PuzzleInstructions} from "@/components/cognitive/puzzle-instructions";
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen";
import {Difficulty} from "@/types/difficulty";
import {CloudLightning} from "lucide-react";

export default function QuickTapPage() {

    const locale = useLocale()
    const t = useTranslations("QuickTap")

    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy")
    const [gameStarted, setGameStarted] = useState(false)

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT
        if (locale === "pt-BR") return cognitiveActivitiesPtBR
        return cognitiveActivitiesEN
    }, [locale])

    const quickTapActivity = cognitiveActivities.find((activity) => activity.id === "quick-tap")

    const [showInstructions, setShowInstructions] = useState(false)

    const handleStartGame = () => {
        setGameStarted(true)
    }

    if (!quickTapActivity) {
        return (
            <div className="container mx-auto px-4 py-8">
                <p className="text-center">Activity not found</p>
            </div>
        )
    }

    const rawInstructions = t.raw("instructions")
    const rawTips = t.raw("tips")
    const gameInstructions = Array.isArray(rawInstructions) ? rawInstructions : rawInstructions ? [String(rawInstructions)] : []
    const gameTips = Array.isArray(rawTips) ? rawTips : rawTips ? [String(rawTips)] : []

    if (!gameStarted) {
        return (
            <GameStartingScreen
                gameTitle={quickTapActivity.title}
                gameDescription={t("description")}
                gameIcon={<CloudLightning className="h-12 w-12 text-primary"/>}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={gameInstructions}
                gameTips={gameTips}
            />
        )
    }

    return (
        <div className="px-8 md:px-4">

            <main className="container mx-auto pt-4 pb-8">
                {/*<QuickTapGame/>*/}
            </main>
            {showInstructions && (
                <PuzzleInstructions
                    instructions={quickTapActivity.instructions ?? []}
                    onClose={() => setShowInstructions(false)}
                />
            )}
        </div>
    )
}
