import {Difficulty} from "@/types/difficulty";
import {getWordData} from "@/lib/wordlists/utils";

// Crossword Generator
export function generateCrossword(locale: string, gridSize: number, difficulty: Difficulty) {

    const {easyWords, mediumWords, hardWords, wordCategories} = getWordData(locale);

    // This is a simplified crossword generator

    // Create empty grid
    const grid: (string | null)[][] = Array(gridSize)
        .fill(null)
        .map(() => Array(gridSize).fill(null))

    // Select words based on difficulty
    const wordPool = difficulty === "easy" ? easyWords : difficulty === "medium" ? mediumWords :  [...mediumWords, ...hardWords]

    // Place words in the grid
    const placedWords: { word: string; row: number; col: number; direction: "across" | "down" }[] = []
    const clues: { across: Record<string, string>; down: Record<string, string> } = {across: {}, down: {}}

    // Place first word horizontally in the middle
    const firstWord = wordPool[Math.floor(Math.random() * wordPool.length)]
    // const middleRow = Math.floor(gridSize / 2)
    const startRow = Math.floor(Math.random() * gridSize)
    const startCol = Math.floor((gridSize - firstWord.length) / 2)

    for (let i = 0; i < firstWord.length; i++) {
        grid[startRow][startCol + i] = firstWord[i].toUpperCase(); // Store actual letter
    }

    placedWords.push({word: firstWord, row: startRow, col: startCol, direction: "across"})
    clues.across[`${startRow}-${startCol}-1`] = getClue(wordCategories, firstWord)

    // Try to place more words
    let clueNumber = 2
    let attempts = 0
    const maxAttempts = 1000

    while (attempts < maxAttempts && placedWords.length < 10) {
        attempts++

        // Select a random word
        const word = wordPool[Math.floor(Math.random() * wordPool.length)]

        // Check if the word is already placed
        if (placedWords.some((w) => w.word.toLowerCase() === word.toLowerCase())) {
            continue
        }

        // Try to place it
        const result = tryPlaceCrosswordWord(grid, word, placedWords, gridSize)

        if (result) {
            const {row, col, direction} = result
            placedWords.push({word, row, col, direction})

            if (direction === "across") {
                clues.across[`${row}-${col}-${clueNumber}`] = getClue(wordCategories, word)
            } else {
                clues.down[`${row}-${col}-${clueNumber}`] = getClue(wordCategories, word)
            }

            clueNumber++
        }
    }

    // Create solution grid
    const solution = grid.map((row) => row.map((cell) => (cell === null ? "" : "")))

    // Fill in solution
    for (const {word, row, col, direction} of placedWords) {
        for (let i = 0; i < word.length; i++) {
            if (direction === "across") {
                solution[row][col + i] = word[i].toUpperCase()
            } else {
                solution[row + i][col] = word[i].toUpperCase()
            }
        }
    }

    return {grid, clues, solution}
}

// Helper functions for crossword
function tryPlaceCrosswordWord(
    grid: (string | null)[][],
    word: string,
    placedWords: { word: string; row: number; col: number; direction: "across" | "down" }[],
    gridSize: number,
) {

    // Try to intersect with existing words
    for (const placedWord of placedWords) {

        for (let i = 0; i < placedWord.word.length; i++) {
            for (let j = 0; j < word.length; j++) {

                if (placedWord.word[i].toLowerCase() === word[j].toLowerCase()) {

                    // Try to place horizontally
                    if (placedWord.direction === "down") {
                        const row = placedWord.row + i
                        const col = placedWord.col - j

                        if (
                            col >= 0 &&
                            col + word.length <= gridSize &&
                            canPlaceCrosswordWord(grid, word, row, col, "across", gridSize)
                        ) {
                            placeCrosswordWord(grid, word, row, col, "across")
                            return {word, row, col, direction: "across" as const}
                        }
                    }

                    // Try to place vertically
                    if (placedWord.direction === "across") {
                        const row = placedWord.row - j
                        const col = placedWord.col + i

                        if (
                            row >= 0 &&
                            row + word.length <= gridSize &&
                            canPlaceCrosswordWord(grid, word, row, col, "down", gridSize)
                        ) {
                            placeCrosswordWord(grid, word, row, col, "down")
                            return {word, row, col, direction: "down" as const}
                        }
                    }
                }
            }
        }
    }

    return null
}

function canPlaceCrosswordWord(
    grid: (string | null)[][],
    word: string,
    row: number,
    col: number,
    direction: "across" | "down",
    gridSize: number,
) {
    // Check if word fits within grid bounds
    if (
        (direction === "across" && col + word.length > gridSize) ||
        (direction === "down" && row + word.length > gridSize)
    ) {
        return false
    }

    // Check if the word can be placed without conflicts
    for (let i = 0; i < word.length; i++) {
        const newRow = direction === "across" ? row : row + i
        const newCol = direction === "across" ? col + i : col

        // Check if cell is already filled with a different letter
        if (grid[newRow][newCol] !== null && grid[newRow][newCol] !== "" &&
            grid[newRow][newCol] !== word[i].toUpperCase()) {
            return false
        }

        // Check adjacent cells (except for intersections)
        if (direction === "across") {
            // Check cells above and below
            if (
                (newRow > 0 && grid[newRow - 1][newCol] !== null) ||
                (newRow < gridSize - 1 && grid[newRow + 1][newCol] !== null)
            ) {
                // Allow intersections but not adjacent words
                if (i > 0 && i < word.length - 1) {
                    return false
                }
            }

            // Check cells before and after
            if (
                (i === 0 && newCol > 0 && grid[newRow][newCol - 1] !== null) ||
                (i === word.length - 1 && newCol < gridSize - 1 && grid[newRow][newCol + 1] !== null)
            ) {
                return false
            }
        } else {
            // Check cells to the left and right
            if (
                (newCol > 0 && grid[newRow][newCol - 1] !== null) ||
                (newCol < gridSize - 1 && grid[newRow][newCol + 1] !== null)
            ) {
                // Allow intersections but not adjacent words
                if (i > 0 && i < word.length - 1) {
                    return false
                }
            }

            // Check cells before and after
            if (
                (i === 0 && newRow > 0 && grid[newRow - 1][newCol] !== null) ||
                (i === word.length - 1 && newRow < gridSize - 1 && grid[newRow + 1][newCol] !== null)
            ) {
                return false
            }
        }
    }

    return true
}

function placeCrosswordWord(
    grid: (string | null)[][],
    word: string,
    row: number,
    col: number,
    direction: "across" | "down",
) {
    for (let i = 0; i < word.length; i++) {
        const newRow = direction === "across" ? row : row + i;
        const newCol = direction === "across" ? col + i : col;
        grid[newRow][newCol] = word[i].toUpperCase(); // Store actual letter
    }
}

function normalize(str: string) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function getClue(wordCategories: Record<string, string>, word: string): string {
    return wordCategories[normalize(word)] || `A ${word.length}-letter word`;
}

// function getClue(wordCategories: Record<string, string>, word: string) {
//     // Return a category-based clue for the word
//     return wordCategories[word.toLowerCase()] || `A ${word.length}-letter word`
// }