"use client"

import type React from "react"
import {useCallback, useEffect, useRef, useState} from "react"
import type {Difficulty} from "@/types/difficulty"
import {useTranslations} from "next-intl";
import {ChevronDown, ChevronRight} from "lucide-react";

interface CrosswordGameProps {
    grid: (string | null)[][]
    userGrid: string[][]
    onGridUpdate: (newGrid: string[][]) => void
    clues: { across: Record<string, string>; down: Record<string, string> }
    completedClues: { across: string[]; down: string[] }
    difficulty: Difficulty
    activeClue?: string | null
    onClueSelect?: (clueKey: string | null) => void
}

export function CrosswordGame({
                                  grid,
                                  userGrid,
                                  onGridUpdate,
                                  clues,
                                  completedClues,
                                  difficulty,
                                  onClueSelect
                              }: CrosswordGameProps) {

    const t = useTranslations("Crossword");

    const [activeCell, setActiveCell] = useState<{ row: number; col: number } | null>(null)
    const [direction, setDirection] = useState<"across" | "down">("across")
    const [activeWord, setActiveWord] = useState<{
        cells: { row: number, col: number }[],
        clueKey: string
    } | null>(null)
    const inputRefs = useRef<(HTMLInputElement | null)[][]>([])

    // Set cell size based on difficulty (grid size) with mobile responsiveness
    const cellSize = difficulty === "easy" ?
        "w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16" :
        difficulty === "medium" ?
            "w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-13 lg:h-13" :
            "w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10"
    const fontSize = difficulty === "easy" ?
        "text-sm sm:text-lg md:text-xl lg:text-2xl" :
        difficulty === "medium" ?
            "text-xs sm:text-base md:text-lg lg:text-xl" :
            "text-xs sm:text-sm md:text-base lg:text-lg"

    // Initialize input refs
    useEffect(() => {
        // Create a new array with the correct dimensions
        inputRefs.current = Array(grid.length)
            .fill(null)
            .map(() => Array(grid[0].length).fill(null))
    }, [grid])

    // Get word cells for highlighting
    const getWordCells = useCallback((row: number, col: number, dir: "across" | "down") => {
        const cells: { row: number, col: number }[] = []
        let clueKey = ""

        if (dir === "across") {
            // Find start of word
            let startCol = col
            while (startCol > 0 && grid[row][startCol - 1] !== null) {
                startCol--
            }

            // Find clue key
            for (const key of Object.keys(clues.across)) {
                const [clueRow, clueCol] = key.split("-").map(Number)
                if (clueRow === row && clueCol === startCol) {
                    clueKey = key
                    break
                }
            }

            // Get all cells in word
            let c = startCol
            while (c < grid[row].length && grid[row][c] !== null) {
                cells.push({row, col: c})
                c++
            }
        } else {
            // Find start of word
            let startRow = row
            while (startRow > 0 && grid[startRow - 1][col] !== null) {
                startRow--
            }

            // Find clue key
            for (const key of Object.keys(clues.down)) {
                const [clueRow, clueCol] = key.split("-").map(Number)
                if (clueRow === startRow && clueCol === col) {
                    clueKey = key
                    break
                }
            }

            // Get all cells in word
            let r = startRow
            while (r < grid.length && grid[r][col] !== null) {
                cells.push({row: r, col})
                r++
            }
        }

        return {cells, clueKey}
    }, [grid, clues])

    // Handle cell click
    const handleCellClick = (row: number, col: number) => {
        if (grid[row][col] === null) return

        // Toggle direction if clicking the same cell
        if (activeCell?.row === row && activeCell?.col === col) {
            const newDirection = direction === "across" ? "down" : "across"
            setDirection(newDirection)
            const wordInfo = getWordCells(row, col, newDirection)
            setActiveWord(wordInfo)
        } else {
            setActiveCell({row, col})
            const wordInfo = getWordCells(row, col, direction)
            setActiveWord(wordInfo)
            onClueSelect?.(wordInfo.clueKey)
        }

        // Focus the input
        setTimeout(() => {
            if (inputRefs.current && inputRefs.current[row] && inputRefs.current[row][col]) {
                inputRefs.current[row][col]?.focus()
            }
        }, 0)
    }

    // Handle key input
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, row: number, col: number) => {
        if (e.key === "ArrowRight") {
            moveToNextCell(row, col, 0, 1)
            setDirection("across")
        } else if (e.key === "ArrowLeft") {
            moveToNextCell(row, col, 0, -1)
            setDirection("across")
        } else if (e.key === "ArrowDown") {
            moveToNextCell(row, col, 1, 0)
            setDirection("down")
        } else if (e.key === "ArrowUp") {
            moveToNextCell(row, col, -1, 0)
            setDirection("down")
        } else if (e.key === "Tab") {
            e.preventDefault()
            moveToNextClue()
        } else if (e.key === "Backspace" && userGrid[row][col] === "") {
            // Move to previous cell on backspace if current cell is empty
            if (direction === "across") {
                moveToNextCell(row, col, 0, -1)
            } else {
                moveToNextCell(row, col, -1, 0)
            }
        }
    }

    // Move to the next available cell
    const moveToNextCell = (row: number, col: number, rowDelta: number, colDelta: number) => {
        let newRow = row + rowDelta
        let newCol = col + colDelta

        // Keep moving until we find a valid cell or hit the edge
        while (newRow >= 0 && newRow < grid.length && newCol >= 0 && newCol < grid[0].length) {
            if (grid[newRow][newCol] !== null) {
                setActiveCell({row: newRow, col: newCol})
                const wordInfo = getWordCells(newRow, newCol, direction)
                setActiveWord(wordInfo)
                setTimeout(() => {
                    if (inputRefs.current && inputRefs.current[newRow] && inputRefs.current[newRow][newCol]) {
                        inputRefs.current[newRow][newCol]?.focus()
                    }
                }, 0)
                return
            }
            newRow += rowDelta
            newCol += colDelta
        }
    }

    // Move to the next clue
    const moveToNextClue = () => {
        if (!activeCell) return

        // Get all clue numbers
        const allClues = [
            ...Object.keys(clues.across).map((key) => ({key, type: "across"})),
            ...Object.keys(clues.down).map((key) => ({key, type: "down"})),
        ].sort((a, b) => {
            const aNum = Number.parseInt(a.key.split("-")[2])
            const bNum = Number.parseInt(b.key.split("-")[2])
            return aNum - bNum
        })

        // Find current clue
        const currentClueIndex = allClues.findIndex((clue) => {
            const [startRow, startCol, ] = clue.key.split("-").map(Number)
            if (clue.type === "across") {
                return activeCell.row === startRow && activeCell.col >= startCol
            } else {
                return activeCell.col === startCol && activeCell.row >= startRow
            }
        })

        // Move to next clue
        if (currentClueIndex !== -1) {
            const nextClueIndex = (currentClueIndex + 1) % allClues.length
            const nextClue = allClues[nextClueIndex]
            const [startRow, startCol] = nextClue.key.split("-").map(Number)

            setActiveCell({row: startRow, col: startCol})
            const newDirection = nextClue.type as "across" | "down"
            setDirection(newDirection)
            const wordInfo = getWordCells(startRow, startCol, newDirection)
            setActiveWord(wordInfo)
            setTimeout(() => {
                if (inputRefs.current && inputRefs.current[startRow] && inputRefs.current[startRow][startCol]) {
                    inputRefs.current[startRow][startCol]?.focus()
                }
            }, 0)
        }
    }

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, row: number, col: number) => {
        const value = e.target.value.toUpperCase()

        // Only allow single letters
        if (/^[A-Z]?$/.test(value)) {
            const newGrid = [...userGrid]
            newGrid[row][col] = value
            onGridUpdate(newGrid)

            // Move to next cell if a letter was entered
            if (value !== "") {
                if (direction === "across") {
                    moveToNextCell(row, col, 0, 1)
                } else {
                    moveToNextCell(row, col, 1, 0)
                }
            }
        }
    }

    // Get cell number (for clue references)
    const getCellNumber = (row: number, col: number) => {
        // Check if this cell is the start of any clue
        const cellNumbers = []
        for (const key of [...Object.keys(clues.across), ...Object.keys(clues.down)]) {
            const [startRow, startCol, num] = key.split("-").map(Number)
            if (startRow === row && startCol === col) {
                // return num
                cellNumbers.push(num)
            }
        }
        return cellNumbers.length > 0 ? cellNumbers.join(", ") : null
    }

    // Check if cell is part of active word
    const isCellInActiveWord = (row: number, col: number) => {
        return activeWord?.cells.some(cell => cell.row === row && cell.col === col) || false
    }

    // Check if a cell is part of a completed clue
    const isCellCompleted = (row: number, col: number) => {
        // Check across clues
        for (const key of completedClues.across) {
            const [startRow, startCol] = key.split("-").map(Number)
            if (startRow === row && col >= startCol) {
                const isPartOfClue = true
                let c = startCol
                while (c < grid[row].length && grid[row][c] !== null) {
                    if (c === col) {
                        return isPartOfClue
                    }
                    c++
                }
            }
        }

        // Check down clues
        for (const key of completedClues.down) {
            const [startRow, startCol] = key.split("-").map(Number)
            if (startCol === col && row >= startRow) {
                const isPartOfClue = true
                let r = startRow
                while (r < grid.length && grid[r][col] !== null) {
                    if (r === row) {
                        return isPartOfClue
                    }
                    r++
                }
            }
        }

        return false
    }

    return (
        <div className="flex flex-col items-center w-full max-w-7xl mx-auto">
            <div
                className="grid gap-0.5 sm:gap-1 mb-4 sm:mb-6 p-2 sm:p-4 bg-white rounded-lg shadow-sm border border-slate-200"
                style={{gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))`}}>

                {grid.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {
                        const isActive = activeCell?.row === rowIndex && activeCell?.col === colIndex
                        const isInActiveWord = isCellInActiveWord(rowIndex, colIndex)
                        const cellNumber = getCellNumber(rowIndex, colIndex)
                        const isCompleted = isCellCompleted(rowIndex, colIndex)

                        return (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={`${cellSize} relative transition-colors duration-200 ${
                                    cell === null ? "bg-slate-800" :
                                        isCompleted ? "bg-green-100 border border-green-300" :
                                            isInActiveWord ? "bg-secondary border border" :
                                                "bg-white border border-slate-300"
                                } ${
                                    isActive ? "ring-2 ring-blue-500 ring-offset-1" : ""
                                } hover:bg-slate-50 cursor-pointer`}
                                onClick={() => cell !== null && handleCellClick(rowIndex, colIndex)}
                            >
                                {cellNumber && <span
                                    className="absolute top-0 left-0.5 text-xs text-slate-500">{cellNumber}</span>}
                                {cell !== null && (
                                    <input
                                        ref={(el) => {
                                            if (inputRefs.current && inputRefs.current[rowIndex]) {
                                                inputRefs.current[rowIndex][colIndex] = el
                                            }
                                        }}
                                        data-cell={`${rowIndex}-${colIndex}`}
                                        type="text"
                                        maxLength={1}
                                        value={userGrid[rowIndex][colIndex] || ""}
                                        onChange={(e) => handleInputChange(e, rowIndex, colIndex)}
                                        onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
                                        className={`w-full h-full text-center bg-transparent focus:outline-none focus:ring-0 ${fontSize} font-bold uppercase text-slate-800`}
                                        aria-label={`Row ${rowIndex + 1}, Column ${colIndex + 1}`}
                                    />
                                )}
                            </div>
                        )
                    }),
                )}
            </div>

            <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                        <ChevronRight className="h-4 w-4"/>
                        <span>{t("acrossDirection")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ChevronDown className="h-4 w-4"/>
                        <span>{t("downDirection")}</span>
                    </div>
                </div>
                <p className="text-slate-500 mb-4">{t("startHint")}</p>
                {activeWord && activeWord.clueKey && (
                    <div className="p-3 bg-secondary rounded-lg border border">
                        <p className="text-sm font-medium text-primary">
                            {t("currentClue")}: {activeWord.clueKey.split("-")[2]} {direction === "across" ? t("across") : t("down")}
                        </p>
                        <p className="text-sm text-primary mt-1">
                            {direction === "across" ? clues.across[activeWord.clueKey] : clues.down[activeWord.clueKey]}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
