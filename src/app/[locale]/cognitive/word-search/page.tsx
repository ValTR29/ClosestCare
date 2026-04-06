"use client"

import {useEffect, useMemo, useState} from "react"
import {Search} from "lucide-react"
import {WordSearchGame} from "@/components/cognitive/activities/word-search-game"
import {generateWordSearch} from "@/lib/word-search-generator"
import type {Difficulty} from "@/types/difficulty"
import {useLocale, useTranslations} from "next-intl";
import {useRouter} from "next/navigation";
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities";
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout";
import {useGameState} from "@/hooks/useGameState";
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen";
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen";

export default function WordSearchPage() {

    const locale = useLocale();
    const t = useTranslations("WordSearch");
    const router = useRouter();
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy");
    const [gameStarted, setGameStarted] = useState(false);

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT;
        if (locale === "pt-BR") return cognitiveActivitiesPtBR;
        return cognitiveActivitiesEN;
    }, [locale]);

    const wordSearchActivity =
        cognitiveActivities.find((activity) => activity.id === "word-search");

    const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
    const [puzzle, setPuzzle] = useState<{
        grid: string[][]
        words: string[]
        solutions: { word: string; startRow: number; startCol: number; direction: string }[]
    } | null>(null)

    const [isComplete, setIsComplete] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const {
        userState: foundWords,
        updateState: setFoundWords,
        score,
        timer,
        setIsActive,
        resetGame,
    } = useGameState<string[]>({
        initialState: [],
        solution: puzzle?.words,
        validate: (foundWords, solution) => {
            const multiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 1.5 : 2
            return foundWords.reduce((acc, word) => {
                return solution.includes(word) ? acc + Math.round(word.length * 10 * multiplier) : acc
            }, 0)
        },
        isComplete: (foundWords, solution) =>
            new Set(foundWords).size === new Set(solution).size &&
            foundWords.every((w) => solution.includes(w)),
        onComplete: () => {
            setIsComplete(true);
            setIsActive(false);
            setShowConfetti(true);
        },
    })

    // Generate a new activity when difficulty changes
    useEffect(() => {
        if (difficulty) {
            generateNewPuzzle()
        }
    }, [difficulty, locale])

    const generateNewPuzzle = () => {
        if (!difficulty) return;
        const gridSize = difficulty === "easy" ? 8 : difficulty === "medium" ? 10 : 12
        const wordCount = difficulty === "easy" ? 5 : difficulty === "medium" ? 8 : 10
        const gameLocale = locale;
        const newPuzzle = generateWordSearch(gameLocale, gridSize, wordCount)
        setPuzzle(newPuzzle)
        if (newPuzzle) {
            resetGame([])
            setIsActive(true)
        }
        setIsComplete(false);
        setShowConfetti(false);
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

    const handleWordFound = (word: string) => {
        if (!foundWords.includes(word)) {
            const newFound = [...foundWords, word]
            setFoundWords(newFound)

            // Check if all words are found
            if (puzzle && newFound.length === puzzle.words.length) {
                setIsActive(false)
            }
        }
    }

    if (!gameStarted && wordSearchActivity) {
        return (
            <GameStartingScreen
                gameTitle={wordSearchActivity.title}
                gameDescription={wordSearchActivity?.description || ""}
                gameIcon={<Search className="h-12 w-12 text-primary" />}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={wordSearchActivity?.instructions || []}
                gameTips={wordSearchActivity?.tips || []}
            />
        );
    }

    return (
        <>
            <CognitiveLayout
                activity={wordSearchActivity}
                icon={<Search className="h-8 w-8"/>}
                isComplete={false}
                isCorrect={isComplete}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={foundWords.length}
                total={puzzle ? puzzle.words.length : 0}
                onResetAction={generateNewPuzzle}
                onChangeDifficultyAction={setDifficulty}
            >
            {puzzle ? (
                <div className="flex flex-col xl:flex-row gap-6 md:gap-8 justify-center items-start max-w-7xl mx-auto px-4">
                    <div className="flex-shrink-0 w-full xl:w-auto flex justify-center">
                        <WordSearchGame
                            grid={puzzle.grid}
                            words={puzzle.words}
                            onWordFound={handleWordFound}
                            difficulty={difficulty}
                        />
                    </div>
                    
                    <div className="w-full xl:w-80 xl:min-w-80 max-w-md xl:max-w-none mx-auto xl:mx-0">
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-bold text-slate-800">
                                        {t("wordsToFind")}
                                    </h3>
                                    <div className="bg-accent text-primary px-3 py-1 rounded-full text-sm font-medium">
                                        {foundWords.length}/{puzzle.words.length}
                                    </div>
                                </div>
                                
                                {/* Progress bar */}
                                <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                                    <div 
                                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
                                        style={{ width: `${(foundWords.length / puzzle.words.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                {puzzle.words.map((word, ) => {
                                    const isFound = foundWords.includes(word)
                                    
                                    return (
                                        <div
                                            key={word}
                                            className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-300 ${
                                                isFound 
                                                    ? "border bg-accent text-primary transform scale-105 shadow-md" 
                                                    : "border-slate-200 bg-slate-50 text-slate-600"
                                            }`}
                                        >
                                            <span className={`font-medium text-lg uppercase tracking-wide ${
                                                isFound ? "line-through decoration-2" : ""
                                            }`}>
                                                {word}
                                            </span>
                                            {isFound && (
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 text-current" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                            
                            {foundWords.length === puzzle.words.length && (
                                <div className="mt-6 p-4 bg-accent border border rounded-lg">
                                    <p className="text-primary font-medium text-center">
                                        🎉 {t("congratulations")}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex justify-center items-center h-64">
                    <div
                        className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                </div>
            )}
            </CognitiveLayout>
            
            {isComplete && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={puzzle ? puzzle.words.length : 0}
                    completedItems={foundWords.length}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={wordSearchActivity?.title || "Word Search"}
                />
            )}
        </>
    )
}
