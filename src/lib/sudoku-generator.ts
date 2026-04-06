import {Difficulty} from "@/types/difficulty"

// Sudoku Generator
export function generateSudoku(difficulty: Difficulty) {
    // Create a solved Sudoku grid
    const solution = createSolvedSudokuGrid()

    // Create a activity by removing numbers from the solution
    const puzzle = createPuzzleFromSolution(solution, difficulty)

    return {puzzle, solution}
}

// Create a solved Sudoku grid
// function createSolvedSudokuGrid(): number[][] {
//     // Start with an empty 9x9 grid
//     const grid: number[][] = Array(9)
//         .fill(null)
//         .map(() => Array(9).fill(0))
//
//     // Fill the grid using backtracking
//     solveSudoku(grid)
//
//     return grid
// }

function createSolvedSudokuGrid(): number[][] {
    const base = 3;
    const side = base * base;

    const pattern = (r: number, c: number) =>
        (base * (r % base) + Math.floor(r / base) + c) % side;

    const shuffle = <T>(array: T[]): T[] => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    // Shuffle rows within bands and bands themselves
    const bandIndices = shuffle([0, 1, 2]);
    const rows = bandIndices.flatMap(band =>
        shuffle([0, 1, 2]).map(i => band * base + i)
    );

    // Shuffle columns within stacks and stacks themselves
    const stackIndices = shuffle([0, 1, 2]);
    const cols = stackIndices.flatMap(stack =>
        shuffle([0, 1, 2]).map(i => stack * base + i)
    );

    // Shuffle digits 1–9
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    // Build the grid
    return rows.map(r =>
        cols.map(c => nums[pattern(r, c)])
    );
}

// Solve a Sudoku grid using backtracking
// function solveSudoku(grid: number[][]): boolean {
//
//     // Find an empty cell
//     let row = -1
//     let col = -1
//     let isEmpty = false
//
//     for (let i = 0; i < 9; i++) {
//         for (let j = 0; j < 9; j++) {
//             if (grid[i][j] === 0) {
//                 row = i
//                 col = j
//                 isEmpty = true
//                 break
//             }
//         }
//         if (isEmpty) break
//     }
//
//     // No empty cell found, activity is solved
//     if (!isEmpty) return true
//
//     // Try filling the empty cell with numbers 1-9
//     for (let num = 1; num <= 9; num++) {
//         if (isSafe(grid, row, col, num)) {
//             grid[row][col] = num
//
//             if (solveSudoku(grid)) {
//                 return true
//             }
//
//             grid[row][col] = 0 // Backtrack
//         }
//     }
//
//     return false
// }

// Check if it's safe to place a number in a cell
// function isSafe(grid: number[][], row: number, col: number, num: number): boolean {
//     // Check row
//     for (let x = 0; x < 9; x++) {
//         if (grid[row][x] === num) return false
//     }
//
//     // Check column
//     for (let x = 0; x < 9; x++) {
//         if (grid[x][col] === num) return false
//     }
//
//     // Check 3x3 box
//     const startRow = Math.floor(row / 3) * 3
//     const startCol = Math.floor(col / 3) * 3
//     for (let i = 0; i < 3; i++) {
//         for (let j = 0; j < 3; j++) {
//             if (grid[i + startRow][j + startCol] === num) return false
//         }
//     }
//
//     return true
// }

// Create a activity by removing numbers from the solution
function createPuzzleFromSolution(solution: number[][], difficulty: Difficulty): number[][] {
    // Create a copy of the solution
    const puzzle = JSON.parse(JSON.stringify(solution))

    // Determine how many cells to remove based on difficulty
    const cellsToRemove = difficulty === "easy" ? 40 : difficulty === "medium" ? 50 : 60

    // Remove numbers randomly
    let removed = 0
    while (removed < cellsToRemove) {
        const row = Math.floor(Math.random() * 9)
        const col = Math.floor(Math.random() * 9)

        if (puzzle[row][col] !== 0) {
            puzzle[row][col] = 0
            removed++
        }
    }

    return puzzle
}

// Check if a Sudoku solution is correct
export function checkSudokuSolution(grid: number[][], solution: number[][]): boolean {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (grid[row][col] !== solution[row][col]) {
                return false
            }
        }
    }
    return true
}