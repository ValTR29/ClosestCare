"use client"

import React, {useEffect, useMemo, useState} from "react"
import {Grid} from "lucide-react"
import {SudokuGame} from "@/components/cognitive/activities/sudoku-game"
import {checkSudokuSolution, generateSudoku} from "@/lib/sudoku-generator"
import type {Difficulty} from "@/types/difficulty"
import {useLocale} from "next-intl";
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities";
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout";
import {useGameState} from "@/hooks/useGameState";
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen";
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen";
import {useRouter} from "next/navigation";

export default function SudokuPage() {

    const locale = useLocale();
    const router = useRouter();
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy");

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT;
        if (locale === "pt-BR") return cognitiveActivitiesPtBR;
        return cognitiveActivitiesEN;
    }, [locale]);

    const sudokuActivity =
        cognitiveActivities.find((activity) => activity.id === "sudoku");

    const [difficulty, setDifficulty] = useState<Difficulty>(null);
    const [puzzle, setPuzzle] = useState<number[][]>([]);
    const [solution, setSolution] = useState<number[][]>([]);

    const [isCorrect, setIsCorrect] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [hintsUsed, setHintsUsed] = useState(0);
    const [, setMistakes] = useState(0);

    // Game state
    const {
        userState: userGrid,
        updateState: updateGrid,
        score,
        timer,
        setIsActive,
        resetGame,
    } = useGameState<number[][]>({
        initialState: [],
        solution,
        validate: (grid, solution) => {
            let correct = 0;
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (grid[r][c] === solution[r][c]) correct++;
                }
            }
            return correct * 5;
        },
        isComplete: (grid,) => {
            return grid.flat().every(cell => cell !== 0);
        },
        onComplete: () => {
            setIsComplete(true);
            setIsActive(false);
            setShowConfetti(true);
        },
    });

    useEffect(() => {
        if (userGrid.length === 0) return
        // Check if all cells are filled
        const isFilled = userGrid.every((row) => row.every((cell) => cell !== 0))
        if (isFilled) {
            const correct = checkSudokuSolution(userGrid, solution)
            setIsCorrect(correct)
        }
    }, [userGrid, solution])

    useEffect(() => {
        if (!difficulty) return;
        startNewGame();
    }, [difficulty]);

    // Check for preserved state on mount
    useEffect(() => {
        const gameStateKey = 'gameState_/cognitive/sudoku';
        const preservedStateKey = `${gameStateKey}_preserved`;
        const preservedState = sessionStorage.getItem(preservedStateKey);

        if (preservedState) {
            try {
                const state = JSON.parse(preservedState);
                if (state.puzzle && state.solution && state.userGrid && state.difficulty) {
                    setPuzzle(state.puzzle);
                    setSolution(state.solution);
                    setDifficulty(state.difficulty);
                    setSelectedDifficulty(state.difficulty);
                    updateGrid(state.userGrid);
                    setHintsUsed(state.hintsUsed || 0);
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
        if (difficulty && puzzle.length > 0 && userGrid.length > 0) {
            const gameState = {
                puzzle,
                solution,
                userGrid,
                difficulty,
                hintsUsed,
                isComplete
            };
            sessionStorage.setItem('gameState_/cognitive/sudoku', JSON.stringify(gameState));
        }
    }, [puzzle, solution, userGrid, difficulty, hintsUsed, isComplete]);

    const startNewGame = (newDifficulty?: Difficulty) => {
        const gamesDifficulty = newDifficulty || difficulty;
        const {puzzle: newPuzzle, solution} = generateSudoku(gamesDifficulty);
        setPuzzle(newPuzzle);
        if (newPuzzle) {
            const grid = newPuzzle.map((row) => row.map(() => 0));
            // Update grid with the initial puzzle
            for (let r = 0; r < 9; r++) {
                for (let c = 0; c < 9; c++) {
                    if (newPuzzle[r][c] !== 0) {
                        grid[r][c] = newPuzzle[r][c];
                    }
                }
            }
            resetGame(grid);
        }
        setSolution(solution);
        setShowConfetti(false);
        setHintsUsed(0);
        setMistakes(0);
        setIsComplete(false);
        if (newDifficulty) {
            setDifficulty(newDifficulty);
        }
    };

    const handleStartGame = () => {
        startNewGame(selectedDifficulty);
    };

    const handleCellChange = (row: number, col: number, value: number) => {

        // Don't allow editing original cells
        if (puzzle[row][col] !== 0) return;

        // Don't allow to change cells after the puzzle is complete
        if (isComplete) return;

        const newGrid = [...userGrid.map(row => [...row])];
        newGrid[row][col] = value;
        updateGrid(newGrid);

        if (puzzle[row][col] === 0 && value !== 0 && value !== solution[row][col]) {
            setMistakes(m => m + 1);
        }
    };

    const useHint = () => {
        const options: [number, number][] = [];

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (puzzle[r][c] === 0 && userGrid[r][c] !== solution[r][c]) {
                    options.push([r, c]);
                }
            }
        }

        if (options.length > 0) {
            const [r, c] = options[Math.floor(Math.random() * options.length)];
            const newGrid = [...userGrid.map(row => [...row])];
            newGrid[r][c] = solution[r][c];
            updateGrid(newGrid);
            setHintsUsed(h => h + 1);
        }
    };

    // const getMistakes = (userGrid: number[][], solution: number[][]) => {
    //     const mistakes: [number, number][] = [];
    //     for (let r = 0; r < 9; r++) {
    //         for (let c = 0; c < 9; c++) {
    //             if (userGrid[r][c] !== 0 && userGrid[r][c] !== solution[r][c]) {
    //                 mistakes.push([r, c]);
    //             }
    //         }
    //     }
    //     return mistakes;
    // }
    //
    // const checkPuzzle = () => {
    //     check();
    //     return getMistakes(userGrid, solution);
    // };

    if (!difficulty && sudokuActivity) {
        return (
            <GameStartingScreen
                gameTitle={sudokuActivity.title}
                gameDescription={sudokuActivity?.description || ""}
                gameIcon={<Grid className="h-12 w-12 text-primary"/>}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={sudokuActivity?.instructions || []}
                gameTips={sudokuActivity?.tips || []}
            />
        )
    }

    return (
        <>
            <CognitiveLayout
                activity={sudokuActivity}
                icon={<Grid className="h-8 w-8"/>}
                isComplete={isComplete}
                isCorrect={isCorrect}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={userGrid.flat().filter(cell => cell !== 0).length - (81 - (difficulty === "easy" ? 40 : difficulty === "medium" ? 50 : 60))}
                total={difficulty === "easy" ? 40 : difficulty === "medium" ? 50 : 60}
                hintsUsed={hintsUsed}
                onResetAction={startNewGame}
                onChangeDifficultyAction={setDifficulty}
            >
                <div className="flex flex-col gap-4 items-center">
                    {puzzle && puzzle.length > 0 ? (
                        <div className="space-y-4">
                            <SudokuGame
                                puzzle={puzzle}
                                userGrid={userGrid}
                                onCellChangeAction={handleCellChange}
                                onUseHintAction={useHint}
                                isComplete={isComplete}
                                isCorrect={isCorrect}
                                onGridReplaceFromHistoryAction={(newGrid) => {
                                    updateGrid(newGrid);
                                }}
                            />
                        </div>
                    ) : (
                        <div className="flex justify-center items-center h-64">
                            <div
                                className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                        </div>
                    )}
                </div>
            </CognitiveLayout>

            {isComplete && isCorrect && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={difficulty === "easy" ? 40 : difficulty === "medium" ? 50 : 60}
                    completedItems={difficulty === "easy" ? 40 : difficulty === "medium" ? 50 : 60}
                    hintsUsed={hintsUsed}
                    onNewGame={startNewGame}
                    onBackToActivities={() => router.push(`/${locale}/cognitive`)}
                    gameName={sudokuActivity?.title || "Sudoku"}
                />
            )}
        </>
    )
}
