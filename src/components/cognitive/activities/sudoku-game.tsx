"use client"

import React, {useCallback, useEffect, useState} from "react"
import {Button} from "@/components/ui/button"
import {cn} from "@/lib/utils"
import {Edit3, Eraser, Lightbulb, Redo2, Undo2} from "lucide-react"
import {useTranslations} from "next-intl";

interface SudokuGameProps {
    puzzle: number[][]
    userGrid: number[][]
    onCellChangeAction: (row: number, col: number, value: number) => void
    onUseHintAction?: () => void
    isComplete: boolean
    isCorrect: boolean,
    onGridReplaceFromHistoryAction: (newGrid: number[][]) => void
}

interface CellNotes {
    [key: string]: Set<number>
}

interface GameState {
    grid: number[][]
    notes: CellNotes
}

export function SudokuGame({
                               puzzle,
                               userGrid,
                               onCellChangeAction,
                               onUseHintAction,
                               isComplete,
                               isCorrect,
                               onGridReplaceFromHistoryAction
                           }: SudokuGameProps) {

    const t = useTranslations("Sudoku")

    const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null)
    const [selectedNumber,] = useState<number | null>(null)
    const [invalidCells, setInvalidCells] = useState<[number, number][]>([])
    const [notesMode, setNotesMode] = useState<boolean>(false)
    const [cellNotes, setCellNotes] = useState<CellNotes>({})
    const [history, setHistory] = useState<GameState[]>([])
    const [historyIndex, setHistoryIndex] = useState<number>(-1)
    const [highlightedNumbers, setHighlightedNumbers] = useState<number | null>(null)

    // Initialize history when puzzle changes
    useEffect(() => {
        const initialState: GameState = {
            grid: JSON.parse(JSON.stringify(userGrid)),
            notes: {},
        }
        setHistory([initialState])
        setHistoryIndex(0)
        setCellNotes({})
    }, [puzzle])

    // Save state to history
    const saveToHistory = useCallback((grid: number[][], notes: CellNotes) => {
        const newHistory = history.slice(0, historyIndex + 1)
        newHistory.push({grid: JSON.parse(JSON.stringify(grid)), notes: {...notes}})
        setHistory(newHistory)
        setHistoryIndex(newHistory.length - 1)
    }, [history, historyIndex])

    // Undo action
    const undo = useCallback(() => {
        if (historyIndex <= 0) return
        const prevState = history[historyIndex - 1]
        const newGrid = prevState.grid.map(row => [...row])
        setHistoryIndex(historyIndex - 1)
        setCellNotes(prevState.notes)
        setSelectedCell(null)
        setHighlightedNumbers(null)
        onGridReplaceFromHistoryAction(newGrid)
    }, [history, historyIndex, onCellChangeAction])

    // Redo action
    const redo = useCallback(() => {
        if (historyIndex >= history.length - 1) return
        const nextState = history[historyIndex + 1]
        const newGrid = nextState.grid.map(row => [...row])
        setHistoryIndex(historyIndex + 1)
        setCellNotes(nextState.notes)
        setSelectedCell(null)
        setHighlightedNumbers(null)
        onGridReplaceFromHistoryAction(newGrid)
    }, [history, historyIndex, onCellChangeAction])

    // Check for invalid cells (conflicts in rows, columns, or boxes)
    useEffect(() => {

        const newInvalidCells: [number, number][] = []

        // Check rows
        for (let row = 0; row < 9; row++) {
            const seen = new Set<number>()
            for (let col = 0; col < 9; col++) {
                const value = userGrid[row][col]
                if (value !== 0) {
                    if (seen.has(value)) {
                        for (let c = 0; c < 9; c++) {
                            if (userGrid[row][c] === value) {
                                newInvalidCells.push([row, c])
                            }
                        }
                    } else {
                        seen.add(value)
                    }
                }
            }
        }

        // Check columns
        for (let col = 0; col < 9; col++) {
            const seen = new Set<number>()
            for (let row = 0; row < 9; row++) {
                const value = userGrid[row][col]
                if (value !== 0) {
                    if (seen.has(value)) {
                        for (let r = 0; r < 9; r++) {
                            if (userGrid[r][col] === value) {
                                newInvalidCells.push([r, col])
                            }
                        }
                    } else {
                        seen.add(value)
                    }
                }
            }
        }

        // Check 3x3 boxes
        for (let boxRow = 0; boxRow < 3; boxRow++) {
            for (let boxCol = 0; boxCol < 3; boxCol++) {
                const seen = new Set<number>()
                for (let row = boxRow * 3; row < boxRow * 3 + 3; row++) {
                    for (let col = boxCol * 3; col < boxCol * 3 + 3; col++) {
                        const value = userGrid[row][col]
                        if (value !== 0) {
                            if (seen.has(value)) {
                                for (let r = boxRow * 3; r < boxRow * 3 + 3; r++) {
                                    for (let c = boxCol * 3; c < boxCol * 3 + 3; c++) {
                                        if (userGrid[r][c] === value) {
                                            newInvalidCells.push([r, c])
                                        }
                                    }
                                }
                            } else {
                                seen.add(value)
                            }
                        }
                    }
                }
            }
        }

        setInvalidCells(newInvalidCells)
    }, [userGrid])

    const handleCellClick = (row: number, col: number) => {
        if (puzzle[row][col] !== 0) return
        setSelectedCell([row, col])

        // Highlight the same numbers
        const cellValue = userGrid[row][col]
        setHighlightedNumbers(cellValue !== 0 ? cellValue : null)
    }

    const handleNumberInput = (number: number) => {
        if (!selectedCell) return
        const [row, col] = selectedCell

        // Prevent placing numbers in original cells
        if (puzzle[row][col] !== 0) return

        if (notesMode) {
            // Toggle note
            const cellKey = `${row}-${col}`
            const currentNotes = cellNotes[cellKey] || new Set()
            const newNotes = new Set(currentNotes)

            if (newNotes.has(number)) {
                newNotes.delete(number)
            } else {
                newNotes.add(number)
            }

            const updatedNotes = {...cellNotes, [cellKey]: newNotes}
            setCellNotes(updatedNotes)
            saveToHistory(userGrid, updatedNotes)

        } else {
            // Place number
            const oldValue = userGrid[row][col]
            if (oldValue !== number) {
                onCellChangeAction(row, col, number)

                const newGrid = [...userGrid]
                newGrid[row][col] = number

                // Clear notes for this cell
                // const cellKey = `${row}-${col}`
                // const updatedNotes = {...cellNotes}
                // delete updatedNotes[cellKey]
                // setCellNotes(updatedNotes)

                // Save to history
                saveToHistory(newGrid, cellNotes)

                setHighlightedNumbers(number)
            }
        }
    }

    const clearCell = () => {
        if (!selectedCell) return
        const [row, col] = selectedCell

        // Prevent placing numbers in original cells
        if (puzzle[row][col] !== 0) return

        if (!notesMode) {
            if (userGrid[row][col] !== 0) {
                onCellChangeAction(row, col, 0)

                const newGrid = [...userGrid]
                newGrid[row][col] = 0
                saveToHistory(newGrid, cellNotes)

                setHighlightedNumbers(null)
            }
        } else if (notesMode) {
            const cellKey = `${row}-${col}`
            if (cellNotes[cellKey]) {
                const updatedNotes = {...cellNotes}
                delete updatedNotes[cellKey]
                setCellNotes(updatedNotes)
            }
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!selectedCell) return

        // Check if completed and correct
        if (isComplete && isCorrect) {
            return
        }

        if (e.key >= "1" && e.key <= "9") {
            handleNumberInput(Number.parseInt(e.key))
        } else if (e.key === "Delete" || e.key === "Backspace") {
            clearCell()
        } else if (e.key === "n" || e.key === "N") {
            setNotesMode(!notesMode)
        } else if (e.ctrlKey && e.key === "z") {
            e.preventDefault()
            undo()
        } else if (e.ctrlKey && e.key === "y") {
            e.preventDefault()
            redo()
        } else if (e.key === "ArrowUp" && selectedCell[0] > 0) {
            setSelectedCell([selectedCell[0] - 1, selectedCell[1]])

        } else if (e.key === "ArrowDown" && selectedCell[0] < 8) {
            setSelectedCell([selectedCell[0] + 1, selectedCell[1]])

        } else if (e.key === "ArrowLeft" && selectedCell[1] > 0) {
            setSelectedCell([selectedCell[0], selectedCell[1] - 1])

        } else if (e.key === "ArrowRight" && selectedCell[1] < 8) {
            setSelectedCell([selectedCell[0], selectedCell[1] + 1])
        }
    }

    const isRelatedToSelected = (row: number, col: number) => {
        if (!selectedCell) return false
        const [selectedRow, selectedCol] = selectedCell

        if (row === selectedRow || col === selectedCol) return true

        const boxRow = Math.floor(row / 3)
        const boxCol = Math.floor(col / 3)
        const selectedBoxRow = Math.floor(selectedRow / 3)
        const selectedBoxCol = Math.floor(selectedCol / 3)

        return boxRow === selectedBoxRow && boxCol === selectedBoxCol
    }

    const isInvalidCell = (row: number, col: number) => {
        return invalidCells.some(([r, c]) => r === row && c === col)
    }

    const getCellNotes = (row: number, col: number) => {
        const cellKey = `${row}-${col}`
        return cellNotes[cellKey] || new Set()
    }

    return (
        <div className="flex flex-col lg:flex-row gap-12 focus:outline-none" tabIndex={0}
             onKeyDown={handleKeyDown}>

            <div className="flex flex-col items-center justify-center">
                <div className="grid grid-cols-9 gap-0 border-4 border-slate-800 bg-slate-800 mb-4">

                    {userGrid.map((row, rowIndex) =>
                        row.map((cell, colIndex) => {
                            const isOriginal = puzzle[rowIndex][colIndex] !== 0
                            const isSelected = selectedCell && selectedCell[0] === rowIndex && selectedCell[1] === colIndex
                            const isRelated = isRelatedToSelected(rowIndex, colIndex)
                            const isInvalid = isInvalidCell(rowIndex, colIndex)
                            const isHighlighted = highlightedNumbers !== null && cell === highlightedNumbers && cell !== 0
                            const notes = getCellNotes(rowIndex, colIndex)

                            // Determine cell background color
                            let bgColor = "bg-white"
                            if (isSelected) bgColor = "bg-accent"
                            else if (isHighlighted) bgColor = "bg-accent"
                            else if (isRelated) bgColor = "bg-secondary"
                            else if ((Math.floor(rowIndex / 3) + Math.floor(colIndex / 3)) % 2 === 0) bgColor = "bg-slate-50"

                            if (isComplete) {
                                bgColor = isCorrect ? "bg-green-50" : "bg-red-50"
                            }

                            if (isInvalid) {
                                bgColor = "bg-red-100"
                            }

                            // Determine border classes for 3x3 box separation
                            const borderClasses = []
                            if (rowIndex % 3 === 0 && rowIndex !== 0) borderClasses.push("border-t-2 border-t-slate-800")
                            if (colIndex % 3 === 0 && colIndex !== 0) borderClasses.push("border-l-2 border-l-slate-800")

                            return (
                                <div
                                    key={`${rowIndex}-${colIndex}`}
                                    className={cn(
                                        "w-12 h-12 md:w-14 md:h-14 flex items-center justify-center cursor-pointer select-none relative",
                                        "border border-slate-300 transition-all duration-150",
                                        bgColor,
                                        isOriginal ? "font-bold text-slate-800" : "font-normal text-primary",
                                        isSelected && "ring-2 ring-blue-500 ring-inset",
                                        isInvalid && "text-red-600",
                                        ...borderClasses.map((cls) => ` ${cls}`),
                                    )}
                                    onClick={() => handleCellClick(rowIndex, colIndex)}
                                >
                                    {cell !== 0 ? (
                                        <span className="text-lg md:text-xl">{cell}</span>
                                    ) : notes.size > 0 ? (
                                        <div className="grid grid-cols-3 gap-0 w-full h-full text-xs text-slate-500">
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                                <div key={num} className="flex items-center justify-center">
                                                    {notes.has(num) ? num : ""}
                                                </div>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            )
                        }),
                    )}
                </div>
            </div>

            {/* Number Input Panel */}
            <div className="flex flex-col gap-4 items-center">

                <div className="flex gap-3 w-full">
                    <Button
                        onClick={onUseHintAction}
                        size="lg"
                        variant="outline"
                        className="flex items-center gap-2 text-lg py-6"
                        disabled={isComplete && isCorrect}
                    >
                        <Lightbulb/>
                        {t('hint')}
                    </Button>
                    <Button
                        onClick={() => setNotesMode(!notesMode)}
                        size="lg"
                        variant={notesMode ? "default" : "outline"}
                        className="flex-1 flex items-center gap-2 text-lg py-6"
                        disabled={isComplete && isCorrect}
                    >
                        <Edit3 className="h-4 w-4"/> {t("notesButton")}
                    </Button>
                </div>

                {/*<div className="flex items-center gap-2 text-slate-600">*/}
                {/*    <h1 className="font-medium text-lg">{notesMode ? t('notesMode') : t('placeNumber')}</h1>*/}
                {/*</div>*/}

                <div className="grid grid-cols-3 gap-3 w-full min-w-[400px]">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
                        <Button
                            key={number}
                            onClick={() => handleNumberInput(number)}
                            className={cn(
                                "w-full h-full aspect-square text-3xl font-semibold transition-all border-none bg-accent hover:bg-accent text-primary hover:text-primary",
                                selectedNumber === number && "ring-2 ring-blue-500",
                                highlightedNumbers === number && "bg-accent hover:bg-accent",
                            )}
                            variant="outline"
                            disabled={isComplete && isCorrect}
                        >
                            {number}
                        </Button>
                    ))}
                </div>

                <div className="flex gap-3 max-w-fit">
                    <Button
                        onClick={clearCell}
                        variant="outline"
                        size="lg"
                        className="flex items-center gap-2 text-lg py-6"
                        disabled={isComplete && isCorrect}
                    >
                        <Eraser/>
                        {t('clear')}
                    </Button>
                    <Button
                        onClick={undo}
                        variant="outline"
                        size="lg"
                        disabled={historyIndex <= 0 || (isComplete && isCorrect)}
                        className="flex items-center gap-2 text-lg py-6"
                    >
                        <Undo2 className="h-4 w-4"/>
                        {t('undo')}
                    </Button>
                    <Button
                        onClick={redo}
                        variant="outline"
                        size="lg"
                        disabled={historyIndex >= history.length - 1 || (isComplete && isCorrect)}
                        className="flex items-center gap-2 text-lg py-6"
                    >
                        <Redo2 className="h-4 w-4"/>
                        {t('redo')}
                    </Button>
                </div>


                {/*<div className="text-xs text-slate-500 space-y-1 max-w-48">*/}
                {/*    <p>*/}
                {/*        <strong>Controls:</strong>*/}
                {/*    </p>*/}
                {/*    <p>• Click cell, then number to place</p>*/}
                {/*    <p>• Press N to toggle notes mode</p>*/}
                {/*    <p>• Use arrow keys to navigate</p>*/}
                {/*    <p>• Ctrl+Z to undo, Ctrl+Y to redo</p>*/}
                {/*    <p>• Delete/Backspace to clear</p>*/}
                {/*</div>*/}
            </div>
        </div>
    )
}
