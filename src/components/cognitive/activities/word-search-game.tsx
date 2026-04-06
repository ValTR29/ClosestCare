"use client"

import {useEffect, useRef, useState} from "react"
import type {Difficulty} from "@/types/difficulty"
import {useTranslations} from "next-intl";

interface WordSearchGameProps {
    grid: string[][]
    words: string[]
    onWordFound: (word: string) => void
    difficulty: Difficulty
}

export function WordSearchGame({grid, words, onWordFound, difficulty}: WordSearchGameProps) {

    const t = useTranslations("WordSearch")

    const [selectedCells, setSelectedCells] = useState<{ row: number; col: number }[]>([])
    const [isDragging, setIsDragging] = useState(false)
    const [highlightedWords, setHighlightedWords] = useState<{ word: string; cells: { row: number; col: number }[] }[]>(
        [],
    )
    const [flashingCells, setFlashingCells] = useState<{ row: number; col: number }[]>([])
    const [foundWordAnimation, setFoundWordAnimation] = useState<string | null>(null)
    const gridRef = useRef<HTMLDivElement>(null)

    // Set cell size based on difficulty (grid size) with better responsive sizing
    const cellSize = difficulty === "easy" ? "w-12 h-12 md:w-14 md:h-14" : difficulty === "medium" ? "w-10 h-10 md:w-12 md:h-12" : "w-8 h-8 md:w-10 md:h-10"
    const fontSize = difficulty === "easy" ? "text-xl md:text-2xl" : difficulty === "medium" ? "text-lg md:text-xl" : "text-base md:text-lg"

    // Handle mouse/touch events for cell selection
    const handleCellMouseDown = (row: number, col: number) => {
        setIsDragging(true)
        setSelectedCells([{row, col}])
    }

    const handleCellMouseEnter = (row: number, col: number) => {
        if (isDragging) {
            // Only add the cell if it's in a straight line (horizontal, vertical, or diagonal)
            if (selectedCells.length > 0) {
                // const firstCell = selectedCells[0]
                const lastCell = selectedCells[selectedCells.length - 1]

                // Check if the new cell is in line with the current selection
                const isInLine =
                    row === lastCell.row || // horizontal
                    col === lastCell.col || // vertical
                    Math.abs(row - lastCell.row) === Math.abs(col - lastCell.col) // diagonal

                if (isInLine) {
                    // Check if we're moving in a consistent direction
                    if (selectedCells.length === 1) {
                        setSelectedCells([...selectedCells, {row, col}])
                    } else {
                        const prevDirection = {
                            rowDir: Math.sign(lastCell.row - selectedCells[selectedCells.length - 2].row),
                            colDir: Math.sign(lastCell.col - selectedCells[selectedCells.length - 2].col),
                        }

                        const newDirection = {
                            rowDir: Math.sign(row - lastCell.row),
                            colDir: Math.sign(col - lastCell.col),
                        }

                        if (
                            (newDirection.rowDir === prevDirection.rowDir && newDirection.colDir === prevDirection.colDir) ||
                            (newDirection.rowDir === 0 && prevDirection.rowDir === 0) ||
                            (newDirection.colDir === 0 && prevDirection.colDir === 0)
                        ) {
                            setSelectedCells([...selectedCells, {row, col}])
                        }
                    }
                }
            }
        }
    }

    const handleCellMouseUp = () => {
        if (isDragging) {
            setIsDragging(false)
            checkSelectedWord()
        }
    }

    // Check if the selected cells form a valid word
    const checkSelectedWord = () => {
        if (selectedCells.length < 2) {
            setSelectedCells([])
            return
        }

        // Get the word from the selected cells
        const selectedWord = selectedCells.map((cell) => grid[cell.row][cell.col]).join("").toLowerCase()

        // Check if it's in the word list
        const wordIndex = words.findIndex(
            (word) => word === selectedWord || word === selectedWord.split("").reverse().join(""),
        )

        if (wordIndex !== -1) {
            const word = words[wordIndex]
            onWordFound(word)

            // Add visual feedback animation
            setFlashingCells([...selectedCells])
            setFoundWordAnimation(word)

            // Add to highlighted words
            setHighlightedWords([...highlightedWords, {word, cells: [...selectedCells]}])

            // Clear animation after delay
            setTimeout(() => {
                setFlashingCells([])
                setFoundWordAnimation(null)
            }, 800)
        }

        setSelectedCells([])
    }

    // Handle touch events for mobile
    useEffect(() => {
        const grid = gridRef.current
        if (!grid) return

        const handleTouchMove = (e: TouchEvent) => {
            if (isDragging) {
                e.preventDefault()
                const touch = e.touches[0]
                const element = document.elementFromPoint(touch.clientX, touch.clientY)

                if (element && element.hasAttribute("data-cell")) {
                    const row = Number.parseInt(element.getAttribute("data-row") || "0")
                    const col = Number.parseInt(element.getAttribute("data-col") || "0")
                    handleCellMouseEnter(row, col)
                }
            }
        }

        const handleTouchEnd = () => {
            handleCellMouseUp()
        }

        grid.addEventListener("touchmove", handleTouchMove, {passive: false})
        grid.addEventListener("touchend", handleTouchEnd)

        return () => {
            grid.removeEventListener("touchmove", handleTouchMove)
            grid.removeEventListener("touchend", handleTouchEnd)
        }
    }, [isDragging])

    // Check if a cell is in the selected cells
    const isCellSelected = (row: number, col: number) => {
        return selectedCells.some((cell) => cell.row === row && cell.col === col)
    }

    // Check if a cell is currently flashing (just found)
    const isCellFlashing = (row: number, col: number) => {
        return flashingCells.some((cell) => cell.row === row && cell.col === col)
    }

    // Generate different shades of blue for different found words
    const getWordColor = (wordIndex: number) => {
        const blueColors = [
            "bg-accent text-white border",
            "bg-secondary text-white border-primary", 
            "bg-primary text-white border-primary",
            "bg-sky-400 text-white border-sky-500",
            "bg-sky-500 text-white border-sky-600",
            "bg-indigo-400 text-white border-indigo-500",
            "bg-indigo-500 text-white border-indigo-600",
            "bg-cyan-400 text-white border-cyan-500",
            "bg-cyan-500 text-white border-cyan-600",
            "bg-slate-400 text-white border-slate-500"
        ]
        return blueColors[wordIndex % blueColors.length]
    }

    // Check if a cell is part of a found word and return color info
    const getCellHighlight = (row: number, col: number) => {
        for (let i = 0; i < highlightedWords.length; i++) {
            const highlight = highlightedWords[i]
            if (highlight.cells.some((cell) => cell.row === row && cell.col === col)) {
                return {
                    word: highlight.word,
                    colorClass: getWordColor(i),
                    wordIndex: i
                }
            }
        }
        return null
    }

    return (
        <div className="flex flex-col items-center w-full">
            <div
                ref={gridRef}
                className="grid gap-1 md:gap-2 mb-6 select-none touch-none mx-auto bg-white p-4 md:p-6 rounded-xl shadow-lg border border-slate-200"
                style={{gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))`}}
                onMouseUp={handleCellMouseUp}
                onMouseLeave={handleCellMouseUp}
                onTouchEnd={handleCellMouseUp}
            >
                {grid.map((row, rowIndex) =>
                    row.map((letter, colIndex) => {
                        const isSelected = isCellSelected(rowIndex, colIndex)
                        const isFlashing = isCellFlashing(rowIndex, colIndex)
                        const highlightInfo = getCellHighlight(rowIndex, colIndex)

                        return (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={`${cellSize} flex items-center justify-center rounded-lg cursor-pointer select-none border-2 shadow-sm
                  ${isSelected ? "bg-secondary text-white border-primary shadow-lg transform scale-105" : ""}
                  ${isFlashing ? "bg-accent text-white border shadow-xl transform scale-110 animate-pulse" : ""}
                  ${highlightInfo && !isFlashing ? `${highlightInfo.colorClass} shadow-md transform scale-102` : ""}
                  ${!isSelected && !highlightInfo && !isFlashing ? "bg-white text-slate-700 border-slate-200" : ""}
                  ${!isSelected && !highlightInfo && !isFlashing ? "hover:bg-slate-50 hover:border-slate-300 hover:shadow-md" : ""}
                  transition-all duration-200 ease-in-out`}
                                onMouseDown={() => handleCellMouseDown(rowIndex, colIndex)}
                                onMouseEnter={() => handleCellMouseEnter(rowIndex, colIndex)}
                                data-cell="true"
                                data-row={rowIndex}
                                data-col={colIndex}
                                role="button"
                                tabIndex={0}
                                aria-label={`Letter ${letter} at row ${rowIndex + 1}, column ${colIndex + 1}${highlightInfo ? `, part of word ${highlightInfo.word}` : ''}`}
                            >
                                <span className={`font-bold ${fontSize} uppercase tracking-wide ${isFlashing ? "animate-bounce" : ""}`}>
                                    {letter}
                                </span>
                            </div>
                        )
                    }),
                )}
            </div>

            {/* Floating word animation */}
            {foundWordAnimation && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
                    <div className="bg-secondary text-white px-6 py-3 rounded-lg shadow-xl text-xl font-bold animate-bounce">
                        ✨ {foundWordAnimation.toUpperCase()} ✨
                    </div>
                </div>
            )}

            <div className="mt-4 p-4 bg-secondary rounded-lg border border max-w-lg">
                <p className="text-primary text-base font-medium text-center">
                    {t("startHint")}
                </p>
            </div>
        </div>
    )
}
