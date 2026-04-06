"use client";

import {useEffect, useMemo, useState} from "react";
import {useLocale} from "next-intl";
import {Grid} from "lucide-react";
import {generateCrossword} from "@/lib/cross-word-generator";
import {Difficulty} from "@/types/difficulty";
import {useRouter} from "next/navigation";

import {useGameState} from "@/hooks/useGameState";
import {CognitiveLayout} from "@/components/cognitive/cognitive-layout";
import {CluesPanel} from "@/components/cognitive/clues-panel";
import {cognitiveActivitiesEN, cognitiveActivitiesPtBR, cognitiveActivitiesPtPT} from "@/data/cognitive-activities";
import {CrosswordGame} from "@/components/cognitive/activities/crossword-game";
import {GameStartingScreen} from "@/components/cognitive/game-starting-screen";
import {GameCompletionScreen} from "@/components/cognitive/game-completion-screen";

export default function CrosswordPage() {

    const locale = useLocale();
    const router = useRouter();
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("easy");
    const [gameStarted, setGameStarted] = useState(false);

    const cognitiveActivities = useMemo(() => {
        if (locale === "pt-PT") return cognitiveActivitiesPtPT;
        if (locale === "pt-BR") return cognitiveActivitiesPtBR;
        return cognitiveActivitiesEN;
    }, [locale]);

    const crosswordActivity =
        cognitiveActivities.find((activity) => activity.id === "crossword");

    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [puzzle, setPuzzle] = useState<{
        grid: (string | null)[][];
        clues: { across: Record<string, string>; down: Record<string, string> };
        solution: string[][];
    } | null>(null);

    const [isComplete, setIsComplete] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    const [completedClues, setCompletedClues] = useState<{ across: string[]; down: string[] }>({
        across: [],
        down: [],
    });

    const [activeClue, setActiveClue] = useState<string | null>(null);

    const {
        userState: userGrid,
        updateState: updateGrid,
        score,
        timer,
        resetGame,
    } = useGameState<string[][]>({
        initialState: [],
        solution: puzzle?.solution,
        validate: (grid, solution) => {
            if (!solution) return 0;
            let count = 0;
            for (let r = 0; r < solution.length; r++) {
                for (let c = 0; c < solution[r].length; c++) {
                    if (solution[r][c] && grid[r][c] === solution[r][c]) count++;
                }
            }
            return count * 10;
        },
        isComplete: (grid, solution) =>
            JSON.stringify(grid) === JSON.stringify(solution),
        onComplete: () => {
            setIsComplete(true);
            setShowConfetti(true);
        }
    });

    useEffect(() => {
        if (difficulty) {
            generateNewPuzzle();
        }
    }, [difficulty, locale]);

    const generateNewPuzzle = () => {
        if (!difficulty) return;
        const gridSize = difficulty === "easy" ? 8 : difficulty === "medium" ? 10 : 14;
        const gameLocale = locale;
        const newPuzzle = generateCrossword(gameLocale, gridSize, difficulty);
        setPuzzle(newPuzzle);
        if (newPuzzle) {
            const emptyGrid = newPuzzle.grid.map((row) => row.map(() => ""));
            resetGame(emptyGrid);
        }
        setCompletedClues({across: [], down: []});
        setActiveClue(null);
        setIsComplete(false);
        setShowConfetti(false);
    };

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

    const handleGridUpdate = (newGrid: string[][]) => {
        updateGrid(newGrid);
        if (!puzzle) return;

        const newCompletedClues = {...completedClues};
        let hasUpdate = false;

        Object.keys(puzzle.clues.across).forEach((clueNum) => {
            if (!completedClues.across.includes(clueNum)) {
                const [row, startCol] = clueNum.split("-").map(Number);
                let word = "", isComplete = true, col = startCol;
                while (col < puzzle.grid[row].length && puzzle.grid[row][col] !== null) {
                    if (newGrid[row][col] !== puzzle.solution[row][col]) {
                        isComplete = false;
                        break;
                    }
                    word += newGrid[row][col];
                    col++;
                }
                if (isComplete && word.length > 0) {
                    newCompletedClues.across.push(clueNum);
                    hasUpdate = true;
                }
            }
        });

        Object.keys(puzzle.clues.down).forEach((clueNum) => {
            if (!completedClues.down.includes(clueNum)) {
                const [startRow, col] = clueNum.split("-").map(Number);
                let word = "", isComplete = true, row = startRow;
                while (row < puzzle.grid.length && puzzle.grid[row][col] !== null) {
                    if (newGrid[row][col] !== puzzle.solution[row][col]) {
                        isComplete = false;
                        break;
                    }
                    word += newGrid[row][col];
                    row++;
                }
                if (isComplete && word.length > 0) {
                    newCompletedClues.down.push(clueNum);
                    hasUpdate = true;
                }
            }
        });

        if (hasUpdate) setCompletedClues(newCompletedClues);
    };

    const handleClueClick = (clueKey: string) => {
        setActiveClue(clueKey);
        const [row, col] = clueKey.split("-").map(Number);

        // Focus on the first cell of the selected clue
        setTimeout(() => {
            const input = document.querySelector(`input[data-cell="${row}-${col}"]`) as HTMLInputElement;
            if (input) {
                input.focus();
                input.click();
            }
        }, 0);
    };

    // Update active clue when cell selection changes
    // const updateActiveClue = (row: number, col: number, dir: "across" | "down") => {
    //     const clueEntries = dir === "across" ? Object.keys(puzzle?.clues.across || {}) : Object.keys(puzzle?.clues.down || {});
    //
    //     for (const key of clueEntries) {
    //         const [startRow, startCol] = key.split("-").map(Number);
    //
    //         if (dir === "across" && startRow === row && col >= startCol) {
    //             // Check if this cell is within the word
    //             let c = startCol;
    //             while (c < (puzzle?.grid[row]?.length || 0) && puzzle?.grid[row][c] !== null) {
    //                 if (c === col) {
    //                     setActiveClue(key);
    //                     return;
    //                 }
    //                 c++;
    //             }
    //         } else if (dir === "down" && startCol === col && row >= startRow) {
    //             // Check if this cell is within the word
    //             let r = startRow;
    //             while (r < (puzzle?.grid?.length || 0) && puzzle?.grid[r][col] !== null) {
    //                 if (r === row) {
    //                     setActiveClue(key);
    //                     return;
    //                 }
    //                 r++;
    //             }
    //         }
    //     }
    //     setActiveClue(null);
    // };

    if (!gameStarted && crosswordActivity) {
        return (
            <GameStartingScreen
                gameTitle={crosswordActivity.title}
                gameDescription={crosswordActivity?.description || ""}
                gameIcon={<Grid className="h-12 w-12 text-primary"/>}
                selectedDifficulty={selectedDifficulty}
                onDifficultyChange={setSelectedDifficulty}
                onStartGame={handleStartGame}
                backUrl={`/${locale}/cognitive`}
                gameInstructions={crosswordActivity?.instructions || []}
                gameTips={crosswordActivity?.tips || []}
            />
        );
    }

    if (!puzzle) return null;

    return (
        <>
            <CognitiveLayout
                activity={crosswordActivity}
                icon={<Grid className="h-8 w-8"/>}
                isComplete={false}
                isCorrect={isComplete}
                showConfetti={showConfetti}
                timer={timer}
                score={score}
                difficulty={difficulty}
                completed={completedClues.across.length + completedClues.down.length}
                total={Object.keys(puzzle.clues.across).length + Object.keys(puzzle.clues.down).length}
                onResetAction={generateNewPuzzle}
                onChangeDifficultyAction={setDifficulty}
            >
                <div
                    className="flex flex-col lg:flex-row gap-4 lg:gap-8 justify-center items-start w-full max-w-7xl mx-auto">
                    <CrosswordGame
                        grid={puzzle.grid}
                        userGrid={userGrid}
                        onGridUpdate={handleGridUpdate}
                        clues={puzzle.clues}
                        completedClues={completedClues}
                        difficulty={difficulty}
                        activeClue={activeClue}
                        onClueSelect={setActiveClue}
                    />
                    <CluesPanel
                        clues={puzzle.clues}
                        completedClues={completedClues}
                        activeClue={activeClue || undefined}
                        onClueClick={handleClueClick}
                    />
                </div>
            </CognitiveLayout>

            {isComplete && (
                <GameCompletionScreen
                    score={score}
                    timeElapsed={timer}
                    difficulty={difficulty}
                    totalItems={Object.keys(puzzle.clues.across).length + Object.keys(puzzle.clues.down).length}
                    completedItems={completedClues.across.length + completedClues.down.length}
                    onNewGame={handleNewGame}
                    onBackToActivities={handleBackToActivities}
                    gameName={crosswordActivity?.title || "Crossword"}
                />
            )}
        </>
    );
}
