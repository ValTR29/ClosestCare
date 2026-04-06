// Word Search Generator
import {getWordData} from "@/lib/wordlists/utils";

export function generateWordSearch(locale: string, gridSize: number, wordCount: number) {

    const {easyWords, mediumWords, hardWords} = getWordData(locale);

    // Select words based on grid size
    const wordPool =
        gridSize <= 8 ? [...easyWords] : gridSize <= 10 ? [...easyWords, ...mediumWords] : [...mediumWords, ...hardWords]

    // Randomly select words
    const selectedWords: string[] = []
    while (selectedWords.length < wordCount && wordPool.length > 0) {

        const randomIndex = Math.floor(Math.random() * wordPool.length)
        const word = wordPool[randomIndex]

        // Only add words that fit in the grid
        if (word.length <= gridSize && !selectedWords.includes(word)) {
            selectedWords.push(word)
        }

        // Remove the word from the pool to avoid duplicates
        wordPool.splice(randomIndex, 1)
    }

    // Create empty grid
    const grid: string[][] = Array(gridSize)
        .fill(null)
        .map(() => Array(gridSize).fill(""))

    // Place words in the grid
    const solutions: { word: string; startRow: number; startCol: number; direction: string }[] = []

    for (const word of selectedWords) {
        let placed = false
        let attempts = 0

        while (!placed && attempts < 100) {
            attempts++

            // Random starting position
            const row = Math.floor(Math.random() * gridSize)
            const col = Math.floor(Math.random() * gridSize)

            // Random direction
            const directions = ["horizontal", "vertical", "diagonal-down", "diagonal-up"]
            const direction = directions[Math.floor(Math.random() * directions.length)]

            // Check if word fits in this position and direction
            if (canPlaceWord(grid, word, row, col, direction, gridSize)) {
                placeWord(grid, word, row, col, direction)
                solutions.push({word, startRow: row, startCol: col, direction})
                placed = true
            }
        }
    }

    // Fill empty cells with random letters
    for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
            if (grid[row][col] === "") {
                grid[row][col] = String.fromCharCode(65 + Math.floor(Math.random() * 26))
            }
        }
    }

    return {grid, words: selectedWords, solutions}
}

// Helper functions for word search
function canPlaceWord(grid: string[][], word: string, row: number, col: number, direction: string, gridSize: number) {
    const directionVectors = {
        horizontal: [0, 1],
        vertical: [1, 0],
        "diagonal-down": [1, 1],
        "diagonal-up": [-1, 1],
    }

    const [rowDelta, colDelta] = directionVectors[direction as keyof typeof directionVectors]

    // Check if word fits within grid bounds
    if (
        (direction === "horizontal" && col + word.length > gridSize) ||
        (direction === "vertical" && row + word.length > gridSize) ||
        (direction === "diagonal-down" && (row + word.length > gridSize || col + word.length > gridSize)) ||
        (direction === "diagonal-up" && (row - word.length < -1 || col + word.length > gridSize))
    ) {
        return false
    }

    // Check if word can be placed without conflicts
    for (let i = 0; i < word.length; i++) {
        const newRow = row + i * rowDelta
        const newCol = col + i * colDelta

        if (grid[newRow][newCol] !== "" && grid[newRow][newCol] !== word[i].toUpperCase()) {
            return false
        }
    }

    return true
}

function placeWord(grid: string[][], word: string, row: number, col: number, direction: string) {
    const directionVectors = {
        horizontal: [0, 1],
        vertical: [1, 0],
        "diagonal-down": [1, 1],
        "diagonal-up": [-1, 1],
    }

    const [rowDelta, colDelta] = directionVectors[direction as keyof typeof directionVectors]

    for (let i = 0; i < word.length; i++) {
        const newRow = row + i * rowDelta
        const newCol = col + i * colDelta
        grid[newRow][newCol] = word[i].toUpperCase()
    }
}
