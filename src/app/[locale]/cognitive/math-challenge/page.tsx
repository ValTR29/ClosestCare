"use client"

import {useEffect, useMemo, useState} from "react"
import {useLocale, useTranslations} from "next-intl"
import {Calculator, Timer} from "lucide-react"
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout"
import {MathChallengeGame} from "@/components/cognitive/activities/math-challenge-game"
import {generateMathProblems} from "@/lib/math-challenge-generator"
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities"
import type {Difficulty} from "@/types/difficulty"
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen"
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen"
import {useRouter} from "next/navigation"

export default function MathChallengePage() {
    const locale = useLocale()
    const t = useTranslations("MathChallenge")
    const router = useRouter()

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT
        if (locale === "pt-BR") return cognitiveActivitiesPtBR
        return cognitiveActivitiesEN
    }, [locale])

    const mathActivity = cognitiveActivities.find((a) => a.id === "math-challenge")

    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy")
    const [gameStarted, setGameStarted] = useState(false)
    const [difficulty, setDifficulty] = useState<Difficulty>("easy")
    const [problems, setProblems] = useState<{ problem: string; answer: number }[]>([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [userAnswers, setUserAnswers] = useState<(number | null)[]>([])
    const [timer, setTimer] = useState(0)
    const [isActive, setIsActive] = useState(false)
    const [isComplete, setIsComplete] = useState(false)
    const [score, setScore] = useState(0)
    const [showConfetti, setShowConfetti] = useState(false)
    const [correctAnswers, setCorrectAnswers] = useState(0)
    const [, setIncorrectAnswers] = useState(0)
    const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null)


    const [timeLimit, setTimeLimit] = useState(60)

    useEffect(() => {
        setTimeLimit(difficulty === "easy" ? 60 : difficulty === "medium" ? 90 : 120)
    }, [difficulty])

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null
        if (isActive) {
            interval = setInterval(() => {
                setTimer((prev) => {
                    if (prev + 1 >= timeLimit) {
                        endGame()
                        return timeLimit
                    }
                    return prev + 1
                })
            }, 1000)
        }
        return () => {
            if (interval) clearInterval(interval)
        }
    }, [isActive, timeLimit])

    useEffect(() => {
        generateNewProblems()
    }, [difficulty])

    // Check for preserved state on mount
    useEffect(() => {
        const gameStateKey = 'gameState_/cognitive/math-challenge';
        const preservedStateKey = `${gameStateKey}_preserved`;
        const preservedState = sessionStorage.getItem(preservedStateKey);
        
        if (preservedState) {
            try {
                const state = JSON.parse(preservedState);
                if (state.difficulty && state.problems && state.problems.length > 0) {
                    setDifficulty(state.difficulty);
                    setProblems(state.problems);
                    setCurrentIndex(state.currentIndex || 0);
                    setUserAnswers(state.userAnswers || []);
                    setTimer(state.timer || 0);
                    setScore(state.score || 0);
                    setCorrectAnswers(state.correctAnswers || 0);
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
        if (problems.length > 0) {
            const gameState = {
                difficulty,
                problems,
                currentIndex,
                userAnswers,
                timer,
                score,
                correctAnswers,
                isActive,
                isComplete
            };
            sessionStorage.setItem('gameState_/cognitive/math-challenge', JSON.stringify(gameState));
        }
    }, [difficulty, problems, currentIndex, userAnswers, timer, score, correctAnswers, isActive, isComplete]);

    const generateNewProblems = () => {
        const count = difficulty === "easy" ? 5 : difficulty === "medium" ? 10 : 15
        const generated = generateMathProblems(count, difficulty)
        setProblems(generated)
        setUserAnswers(Array(count).fill(null))
        setCurrentIndex(0)
        setScore(0)
        setTimer(0)
        setIsActive(true)
        setIsComplete(false)
        setShowConfetti(false)
        setCorrectAnswers(0)
        setIncorrectAnswers(0)
    }

    const handleAnswer = (answer: number) => {
        const updatedAnswers = [...userAnswers]
        updatedAnswers[currentIndex] = answer

        const isCorrect = answer === problems[currentIndex].answer
        if (isCorrect) {
            const multiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3
            const timeBonus = Math.max(10 - Math.floor(timer / 5), 0)
            const points = 100 * multiplier + timeBonus
            setScore((prev) => prev + points)
            setCorrectAnswers((c) => c + 1)
        } else {
            setIncorrectAnswers((i) => i + 1)
        }

        setUserAnswers(updatedAnswers)
        setLastAnswerCorrect(isCorrect)

        setTimeout(() => {
            if (currentIndex < problems.length - 1) {
                setCurrentIndex((i) => i + 1)
                setLastAnswerCorrect(null)
            } else {
                endGame()
            }
        }, 500)
    }

    const endGame = () => {
        setIsActive(false)
        setIsComplete(true)
        if (correctAnswers >= problems.length / 2) {
            setShowConfetti(true)
        }
    }

    const handleStartGame = () => {
        setDifficulty(selectedDifficulty)
        setGameStarted(true)
    }

    const handleNewGame = () => {
        generateNewProblems()
    }

    const handleBackToActivities = () => {
        router.push(`/${locale}/cognitive`)
    }

    const totalProblems = problems.length
    const completed = userAnswers.filter((a) => a !== null).length

    if (!gameStarted) {
        return (
            <GameStartingScreen
                gameTitle={mathActivity?.title || ""}
                gameDescription={mathActivity?.description || ""}
                gameIcon={<Calculator className="h-12 w-12 text-primary" />}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={mathActivity?.instructions || []}
                gameTips={mathActivity?.tips || []}
            />
        )
    }

    return (
        <>
            <CognitiveLayout
                activity={mathActivity}
                icon={<Calculator className="h-8 w-8"/>}
                isComplete={false}
                isCorrect={correctAnswers >= totalProblems / 2}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={completed}
                total={totalProblems}
                onResetAction={generateNewProblems}
                onChangeDifficultyAction={setDifficulty}
            >
                {problems.length > 0 && !isComplete ? (
                    <div className="flex flex-col items-center">
                        {/* Larger progress bar at top */}
                        <div className="w-full max-w-5xl">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg text-slate-600 font-medium">
                                    {t("problem")} {currentIndex + 1} {t("of")} {totalProblems}
                                </span>
                                <div className="flex items-center gap-8 text-lg">
                                    <span className="text-slate-600">{t("score")}: <span className="font-bold text-xl">{score}</span></span>
                                    <div className="flex items-center gap-2 text-primary">
                                        <Timer className="h-6 w-6"/>
                                        <span className="font-bold text-xl">{Math.max(0, timeLimit - timer)}s</span>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-4">
                                <div 
                                    className="bg-primary h-4 rounded-full transition-all duration-300"
                                    style={{ width: `${(completed / totalProblems) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        
                        <MathChallengeGame
                            problem={problems[currentIndex].problem}
                            onAnswer={handleAnswer}
                            difficulty={difficulty}
                            lastAnswerCorrect={lastAnswerCorrect}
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
                    totalItems={problems.length}
                    completedItems={correctAnswers}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={mathActivity?.title || "Math Challenge"}
                />
            )}
        </>
    )
}
