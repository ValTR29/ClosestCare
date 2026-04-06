"use client"

import {useCallback, useEffect, useMemo, useState} from "react"
import {useLocale, useTranslations} from "next-intl"
import {ListIcon as ListNumbers, Timer} from "lucide-react"
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout"
import {NumberPatternsGame} from "@/components/cognitive/activities/number-patterns-game"
import {generateNumberPatterns} from "@/lib/number-patterns-generator"
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities"
import type {Difficulty} from "@/types/difficulty"
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen"
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen"
import {useRouter} from "next/navigation"

type Locale = "en" | "pt-PT" | "pt-BR"

export default function NumberPatternsPage() {

    const locale = useLocale()
    const t = useTranslations("NumberPatterns")
    const router = useRouter()

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT
        if (locale === "pt-BR") return cognitiveActivitiesPtBR
        return cognitiveActivitiesEN
    }, [locale])

    const patternActivity = cognitiveActivities.find((activity) => activity.id === "number-patterns")

    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy")
    const [gameStarted, setGameStarted] = useState(false)
    const [difficulty, setDifficulty] = useState<Difficulty>("easy")
    const [patterns, setPatterns] = useState<{ sequence: number[]; nextNumber: number; rule: string }[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [userAnswers, setUserAnswers] = useState<(number | null)[]>([])
    const [score, setScore] = useState(0)
    const [timer, setTimer] = useState(0)
    const [isActive, setIsActive] = useState(false)
    const [isComplete, setIsComplete] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const [correctAnswers, setCorrectAnswers] = useState(0)
    const [hintsUsed, setHintsUsed] = useState(0)

    useEffect(() => {
        generateNewPatterns()
    }, [difficulty])

    // Check for preserved state on mount
    useEffect(() => {
        const gameStateKey = 'gameState_/cognitive/number-patterns';
        const preservedStateKey = `${gameStateKey}_preserved`;
        const preservedState = sessionStorage.getItem(preservedStateKey);

        if (preservedState) {
            try {
                const state = JSON.parse(preservedState);
                if (state.difficulty && state.patterns && state.patterns.length > 0) {
                    setDifficulty(state.difficulty);
                    setPatterns(state.patterns);
                    setCurrentIndex(state.currentIndex || 0);
                    setUserAnswers(state.userAnswers || []);
                    setScore(state.score || 0);
                    setTimer(state.timer || 0);
                    setCorrectAnswers(state.correctAnswers || 0);
                    setHintsUsed(state.hintsUsed || 0);
                    setIsActive(state.isActive || false);
                    setIsComplete(state.isComplete || false);

                    // Clean up preserved state
                    sessionStorage.removeItem(preservedStateKey);
                }
            } catch (error) {
                console.warn('Failed to restore game state:', error);
            }
        }
    }, []);

    // Save game state periodically
    useEffect(() => {
        if (patterns.length > 0) {
            const gameState = {
                difficulty,
                patterns,
                currentIndex,
                userAnswers,
                score,
                timer,
                correctAnswers,
                hintsUsed,
                isActive,
                isComplete
            };
            sessionStorage.setItem('gameState_/cognitive/number-patterns', JSON.stringify(gameState));
        }
    }, [difficulty, patterns, currentIndex, userAnswers, score, timer, correctAnswers, hintsUsed, isActive, isComplete]);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null
        if (isActive) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1)
            }, 1000)
        }
        return () => {
            if (interval) clearInterval(interval)
        }
    }, [isActive])

    const generateNewPatterns = () => {
        const count = difficulty === "easy" ? 5 : difficulty === "medium" ? 8 : 10
        const generated = generateNumberPatterns(count, difficulty, locale as Locale)
        setPatterns(generated)
        setUserAnswers(Array(count).fill(null))
        setCurrentIndex(0)
        setScore(0)
        setTimer(0)
        setIsActive(true)
        setIsComplete(false)
        setShowConfetti(false)
        setHintsUsed(0)
        setCorrectAnswers(0)
    }

    const handleAnswer = useCallback((answer: number) => {
        const updatedAnswers = [...userAnswers]
        updatedAnswers[currentIndex] = answer

        const isCorrect = answer === patterns[currentIndex].nextNumber
        if (isCorrect) {
            const multiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3
            const timeBonus = Math.max(20 - Math.floor(timer / 3), 0)
            const hintPenalty = hintsUsed > 0 ? 50 : 0
            const points = 100 * multiplier + timeBonus - hintPenalty
            setScore((s) => s + points)
            setCorrectAnswers((c) => c + 1)
        }

        setUserAnswers(updatedAnswers)
        if (currentIndex < patterns.length - 1) {
            setCurrentIndex((i) => i + 1)
            setHintsUsed(0)
        } else {
            endGame()
        }
    }, [currentIndex, patterns, userAnswers, timer, hintsUsed, difficulty])

    const endGame = () => {
        setIsActive(false)
        setIsComplete(true)
        if (correctAnswers > patterns.length / 2) {
            setShowConfetti(true)
        }
    }

    const handleStartGame = () => {
        setDifficulty(selectedDifficulty)
        setGameStarted(true)
    }

    const handleNewGame = () => {
        generateNewPatterns()
    }

    const handleBackToActivities = () => {
        router.push(`/${locale}/cognitive`)
    }

    if (!gameStarted) {
        return (
            <GameStartingScreen
                gameTitle={patternActivity?.title || ""}
                gameDescription={patternActivity?.description || ""}
                gameIcon={<ListNumbers className="h-12 w-12 text-primary"/>}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={patternActivity?.instructions || []}
                gameTips={patternActivity?.tips || []}
            />
        )
    }

    return (
        <>
            <CognitiveLayout
            activity={patternActivity}
            icon={<ListNumbers className="h-8 w-8"/>}
            isComplete={isComplete}
            isCorrect={correctAnswers > patterns.length / 2}
            showConfetti={showConfetti}
            timer={timer}
            score={score}
            difficulty={difficulty}
            completed={userAnswers.filter(a => a !== null).length}
            total={patterns.length}
            onResetAction={generateNewPatterns}
            onChangeDifficultyAction={setDifficulty}
        >
            {patterns.length > 0 && !isComplete ? (
                <div className="flex flex-col items-center">
                    {/* Larger progress bar at top */}
                    <div className="w-full max-w-5xl">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg text-slate-600 font-medium">
                                {t("problem")} {currentIndex + 1} of {patterns.length}
                            </span>
                            <div className="flex items-center gap-8 text-lg">
                                <span className="text-slate-600">Score: <span
                                    className="font-bold text-xl">{score}</span></span>
                                <div className="flex items-center gap-2 text-primary">
                                    <Timer className="h-6 w-6"/>
                                    <span
                                        className="font-bold text-xl">{Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-4">
                            <div
                                className="bg-primary h-4 rounded-full transition-all duration-300"
                                style={{width: `${(userAnswers.filter(a => a !== null).length / patterns.length) * 100}%`}}
                            ></div>
                        </div>
                    </div>

                    <NumberPatternsGame
                        pattern={patterns[currentIndex].sequence}
                        onAnswer={handleAnswer}
                        onUseHint={() => setHintsUsed((h) => h + 1)}
                        hintsUsed={hintsUsed}
                        patternRule={patterns[currentIndex].rule}
                        difficulty={difficulty}
                    />
                </div>
            ) : (
                <div className="flex justify-center items-center h-80">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary"></div>
                </div>
            )}
            </CognitiveLayout>

            {isComplete && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={patterns.length}
                    completedItems={correctAnswers}
                    hintsUsed={hintsUsed}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={patternActivity?.title || "Number Patterns"}
                />
            )}
        </>
    )
}
