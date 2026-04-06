"use client"

import {useEffect, useMemo, useState} from "react"
import {useLocale, useTranslations} from "next-intl"
import {Brain, Eye, EyeOff} from "lucide-react"
import {useRouter} from "next/navigation"
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT,} from "@/data/cognitive-activities"
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout"
import {generateNumberSequence} from "@/lib/number-memory-generator"
import {NumberMemoryGame} from "@/components/cognitive/activities/number-memory-game"
import type {Difficulty} from "@/types/difficulty"
import {Button} from "@/components/ui/button";
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen"
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen"

export default function NumberMemoryPage() {
    const locale = useLocale()
    const t = useTranslations("NumberMemory")
    const router = useRouter()

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT
        if (locale === "pt-BR") return cognitiveActivitiesPtBR
        return cognitiveActivitiesEN
    }, [locale])

    const numberMemoryActivity = cognitiveActivities.find((a) => a.id === "number-memory")

    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy")
    const [gameStarted, setGameStarted] = useState(false)
    const [difficulty, setDifficulty] = useState<Difficulty>("easy")
    const [level, setLevel] = useState(1)
    const [sequence, setSequence] = useState<number[]>([])
    const [userSequence, setUserSequence] = useState<number[]>([])
    const [memorizeTime, setMemorizeTime] = useState(5)
    const [memorizeTimeLeft, setMemorizeTimeLeft] = useState(5)
    const [timer, setTimer] = useState(0)
    const [gamePhase, setGamePhase] = useState<"memorize" | "recall" | "result">("memorize")
    const [isActive, setIsActive] = useState(false)
    const [isComplete, setIsComplete] = useState(false)
    const [score, setScore] = useState(0)
    const [showConfetti, setShowConfetti] = useState(false)

    // Timer behavior
    useEffect(() => {
        let interval: NodeJS.Timeout | null = null
        if (gamePhase === "memorize" && isActive) {
            interval = setInterval(() => {
                setMemorizeTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval!)
                        setGamePhase("recall")
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
        } else if (gamePhase === "recall" && isActive) {
            interval = setInterval(() => setTimer((t) => t + 1), 1000)
        }
        return () => {
            if (interval) clearInterval(interval)
        }
    }, [gamePhase, isActive])

    useEffect(() => {
        const baseTime = difficulty === "easy" ? 5 : difficulty === "medium" ? 4 : 3
        setMemorizeTime(baseTime + Math.floor(level / 3))
    }, [difficulty, level])

    useEffect(() => {
        generateNewSequence()
    }, [difficulty, level])

    // Check for preserved state on mount
    useEffect(() => {
        const gameStateKey = 'gameState_/cognitive/number-memory';
        const preservedStateKey = `${gameStateKey}_preserved`;
        const preservedState = sessionStorage.getItem(preservedStateKey);
        
        if (preservedState) {
            try {
                const state = JSON.parse(preservedState);
                if (state.difficulty && state.level && state.sequence) {
                    setDifficulty(state.difficulty);
                    setLevel(state.level);
                    setSequence(state.sequence);
                    setUserSequence(state.userSequence || []);
                    setScore(state.score || 0);
                    setGamePhase(state.gamePhase || 'memorize');
                    setTimer(state.timer || 0);
                    setMemorizeTimeLeft(state.memorizeTimeLeft || 5);
                    setIsActive(state.isActive || false);
                    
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
        const gameState = {
            difficulty,
            level,
            sequence,
            userSequence,
            score,
            gamePhase,
            timer,
            memorizeTimeLeft,
            isActive
        };
        sessionStorage.setItem('gameState_/cognitive/number-memory', JSON.stringify(gameState));
    }, [difficulty, level, sequence, userSequence, score, gamePhase, timer, memorizeTimeLeft, isActive]);

    const getSequenceLength = () => {
        const baseLength = difficulty === "easy" ? 3 : difficulty === "medium" ? 4 : 5
        return baseLength + Math.floor(level / 2)
    }

    const generateNewSequence = () => {
        const length = getSequenceLength()
        const newSeq = generateNumberSequence(length, difficulty)
        setSequence(newSeq)
        setUserSequence([])
        setTimer(0)
        setMemorizeTimeLeft(memorizeTime)
        setGamePhase("memorize")
        setIsActive(true)
        setIsComplete(false)
        setShowConfetti(false)
    }

    const handleNumberInput = (num: number) => {
        if (gamePhase !== "recall") return

        const updated = [...userSequence, num]
        setUserSequence(updated)

        if (!updated.every((n, i) => n === sequence[i])) {
            endGame(false)
        } else if (updated.length === sequence.length) {
            endGame(true)
        }
    }

    const endGame = (success: boolean) => {
        setIsActive(false)
        setGamePhase("result")

        if (success) {
            const multiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 2 : 3
            const levelBonus = level * 50
            const timeBonus = Math.max(300 - timer * 10, 0)
            const roundScore = 100 * multiplier + levelBonus + timeBonus

            setScore((prev) => prev + roundScore)
            setShowConfetti(true)
            setIsComplete(true)

            // setTimeout(() => {
            //     setLevel((lvl) => lvl + 1)
            // }, 3000)
        } else {
            setIsComplete(true)
            setShowConfetti(false)
        }
    }

    const restartGame = () => {
        setLevel(1)
        setScore(0)
        generateNewSequence()
    }

    const handleStartGame = () => {
        setDifficulty(selectedDifficulty)
        setGameStarted(true)
    }

    const handleNewGame = () => {
        restartGame();
    };

    const handleBackToActivities = () => {
        router.push(`/${locale}/cognitive`);
    };

    if (!gameStarted) {
        return (
            <GameStartingScreen
                gameTitle={numberMemoryActivity?.title || ""}
                gameDescription={numberMemoryActivity?.description || ""}
                gameIcon={<Brain className="h-12 w-12 text-primary" />}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={numberMemoryActivity?.instructions || []}
                gameTips={numberMemoryActivity?.tips || []}
            />
        )
    }

    return (
        <>
            <CognitiveLayout
                activity={numberMemoryActivity}
                icon={<Brain className="h-8 w-8"/>}
                isComplete={false}
                isCorrect={userSequence.length === sequence.length}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={userSequence.length}
                total={sequence.length}
                onResetAction={restartGame}
                onChangeDifficultyAction={setDifficulty}
            >
            <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                    {gamePhase === "memorize" ? (
                        <Eye className="h-5 w-5"/>
                    ) : (
                        <EyeOff className="h-5 w-5"/>
                    )}
                    <span className="font-bold text-slate-600">{t("level", {level})}</span>
                </div>
                {gamePhase === "memorize" && (
                    <p className="text-2xl font-bold mb-4">
                        {t("memorizeTimer", {seconds: memorizeTimeLeft})}
                    </p>
                )}
            </div>
            <NumberMemoryGame
                sequence={sequence}
                userSequence={userSequence}
                gamePhase={gamePhase}
                onNumberInput={handleNumberInput}
            />
            {gamePhase === "result" && (
                <div className="text-center">
                    <Button onClick={() => setLevel((prev) => prev + 1)}
                            className="bg-primary text-white px-6 py-2 rounded-lg text-lg">
                        {t("nextLevel")}
                    </Button>
                </div>
            )}
            </CognitiveLayout>
            
            {isComplete && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={sequence.length}
                    completedItems={userSequence.length}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={numberMemoryActivity?.title || "Number Memory"}
                />
            )}
        </>
    )
}
