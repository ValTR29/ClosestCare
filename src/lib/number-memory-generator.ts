import {Difficulty} from "@/types/difficulty"

// Number Memory Generator
export function generateNumberSequence(length: number, difficulty: Difficulty): number[] {
    const sequence: number[] = []

    // Generate random digits based on difficulty
    if (difficulty === "easy") {
        // Single digits (0-9)
        for (let i = 0; i < length; i++) {
            sequence.push(Math.floor(Math.random() * 10))
        }
    } else if (difficulty === "medium") {
        // Mix of single and double digits
        for (let i = 0; i < length; i++) {
            if (Math.random() < 0.7) {
                sequence.push(Math.floor(Math.random() * 10))
            } else {
                sequence.push(Math.floor(Math.random() * 90) + 10)
            }
        }
    } else {
        // Mostly double digits
        for (let i = 0; i < length; i++) {
            if (Math.random() < 0.3) {
                sequence.push(Math.floor(Math.random() * 10))
            } else {
                sequence.push(Math.floor(Math.random() * 90) + 10)
            }
        }
    }

    return sequence
}
