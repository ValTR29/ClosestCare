"use client"

import {useEffect, useMemo, useState} from "react"
import {useLocale, useTranslations} from "next-intl"
import {Shuffle} from "lucide-react"
import {useRouter} from "next/navigation"
import {useGameState} from "@/hooks/useGameState"
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout"
import {WordScrambleGame} from "@/components/cognitive/activities/word-scramble-game"
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT,} from "@/data/cognitive-activities"
import {generateWordScramble} from "@/lib/word-scramble"
import type {Difficulty} from "@/types/difficulty"
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen"
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen"

export default function WordScramblePage() {

    const locale = useLocale()
    const t = useTranslations("WordScramble")
    const router = useRouter()
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy")
    const [gameStarted, setGameStarted] = useState(false)

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT
        if (locale === "pt-BR") return cognitiveActivitiesPtBR
        return cognitiveActivitiesEN
    }, [locale])

    const scrambleActivity = cognitiveActivities.find((a) => a.id === "word-scramble")

    const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
    const [puzzle, setPuzzle] = useState<{
        words: { scrambled: string; original: string; hint: string }[]
    } | null>(null)

    const [isComplete, setIsComplete] = useState(false)
    const [showConfetti, setShowConfetti] = useState(false)
    const [solvedWords, setSolvedWords] = useState<string[]>([])

    const [hintsUsed, setHintsUsed] = useState(0)
    const [hintIndex, setHintIndex] = useState<number | null>(null)

    // Game state
    const {
        userState,
        updateState,
        score,
        timer,
        setIsActive,
        resetGame,
    } = useGameState<string[]>({
        initialState: [],
        solution: puzzle?.words.map(w => w.original),
        validate: (userWords, solutionWords) => {
            if (!solutionWords) return 0
            let count = 0
            for (let i = 0; i < userWords.length; i++) {
                if (userWords[i] === solutionWords[i]) {
                    count += solutionWords[i].length * 10
                }
            }
            return Math.round(count * (difficulty === "easy" ? 1 : difficulty === "medium" ? 1.5 : 2))
        },
        isComplete: (userWords, solutionWords) => {
            return (
                solutionWords &&
                userWords.length === solutionWords.length &&
                userWords.every((word, i) => word === solutionWords[i])
            )
        },
        onComplete: () => {
            setIsComplete(true)
            setIsActive(false)
            setShowConfetti(true)
        },
    })

    useEffect(() => {
        if (difficulty) {
            generateNewPuzzle()
        }
    }, [difficulty, locale])

    const generateNewPuzzle = () => {
        if (!difficulty) return;
        const wordCount = difficulty === "easy" ? 5 : difficulty === "medium" ? 8 : 10
        const gameLocale = locale;
        const newPuzzle = generateWordScramble(gameLocale, wordCount, difficulty)
        setPuzzle(newPuzzle)
        setSolvedWords([])
        resetGame(Array(wordCount).fill(""))
        setIsComplete(false)
        setShowConfetti(false)
        setHintsUsed(0)
    }

    const handleStartGame = () => {
        setDifficulty(selectedDifficulty);
        setGameStarted(true);
    };

    const handleNewGame = () => {
        generateNewPuzzle();
    };

    const handleBackToActivities = () => {
        router.push(`/${locale}/cognitive`);
    };

    const handleWordSolved = (word: string, index: number) => {
        if (!solvedWords.includes(word)) {
            const updated = [...solvedWords, word]
            setSolvedWords(updated)

            const newState = [...userState]
            newState[index] = word
            updateState(newState)
        }
    }

    const requestHint = (index: number) => {
        if (hintIndex === null) {
            setHintsUsed(h => h + 1)
            setHintIndex(index)
            // setScore(prev => Math.max(0, prev - (difficulty === "easy" ? 5 : difficulty === "medium" ? 10 : 15)))
        }
    }

    if (!gameStarted && scrambleActivity) {
        return (
            <GameStartingScreen
                gameTitle={scrambleActivity.title}
                gameDescription={scrambleActivity?.description || ""}
                gameIcon={<Shuffle className="h-12 w-12 text-primary" />}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={scrambleActivity?.instructions || []}
                gameTips={scrambleActivity?.tips || []}
            />
        );
    }

    if (!puzzle) return null

    return (
        <>
            <CognitiveLayout
                activity={scrambleActivity}
                icon={<Shuffle className="h-8 w-8"/>}
                isComplete={false}
                isCorrect={isComplete}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={solvedWords.length}
                total={puzzle.words.length}
                onResetAction={generateNewPuzzle}
                onChangeDifficultyAction={setDifficulty}
            >
                <div className="flex flex-col xl:flex-row gap-6 md:gap-8 max-w-7xl mx-auto">
                    <div className="flex-1">
                        <WordScrambleGame
                            words={puzzle.words}
                            solvedWords={solvedWords}
                            onWordSolved={handleWordSolved}
                            difficulty={difficulty}
                            onUseHint={requestHint}
                        />
                    </div>
                    
                    {/* Progress Panel */}
                    <div className="xl:w-80 xl:min-w-80">
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sticky top-4">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        {t("progress")}
                                    </h3>
                                    <div className="bg-accent text-primary px-3 py-1 rounded-full text-sm font-medium">
                                        {solvedWords.length}/{puzzle.words.length}
                                    </div>
                                </div>
                                
                                {/* Progress bar */}
                                <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                                    <div 
                                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                                        style={{ width: `${(solvedWords.length / puzzle.words.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="space-y-3">
                                <h4 className="font-medium text-slate-700 mb-3">{t("wordsList")}</h4>
                                {puzzle.words.map((word, index) => {
                                    const isSolved = solvedWords.includes(word.original)
                                    
                                    return (
                                        <div
                                            key={index}
                                            className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-300 ${
                                                isSolved 
                                                    ? "border bg-accent text-primary transform scale-105 shadow-md" 
                                                    : "border-slate-200 bg-slate-50 text-slate-600"
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                                    isSolved ? "bg-secondary text-white" : "bg-slate-300 text-slate-600"
                                                }`}>
                                                    {index + 1}
                                                </div>
                                                <span className={`font-medium ${
                                                    isSolved ? "line-through decoration-2" : ""
                                                }`}>
                                                    {word.original.length} {t("letters")}
                                                </span>
                                            </div>
                                            {isSolved && (
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                            
                            {solvedWords.length === puzzle.words.length && (
                                <div className="mt-6 p-4 bg-accent border border rounded-lg">
                                    <p className="text-primary font-medium text-center">
                                        🎉 {t("allWordsCompleted")}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </CognitiveLayout>
            
            {isComplete && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={puzzle.words.length}
                    completedItems={solvedWords.length}
                    hintsUsed={hintsUsed}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={scrambleActivity?.title || "Word Scramble"}
                />
            )}
        </>
    )
}
