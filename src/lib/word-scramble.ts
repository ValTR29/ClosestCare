import {Difficulty} from "@/types/difficulty";
import { getWordData } from "@/lib/wordlists/utils";

// Word Scramble Generator
export function generateWordScramble(locale: string, wordCount: number, difficulty: Difficulty) {

    const {easyWords, mediumWords, hardWords, wordCategories } = getWordData(locale);

    // Select words based on difficulty
    const wordPool = difficulty === "easy" ? [...easyWords] : difficulty === "medium" ? [...mediumWords] : [...hardWords]

    // Randomly select words
    const selectedWords: { scrambled: string; original: string; hint: string }[] = []

    while (selectedWords.length < wordCount && wordPool.length > 0) {
        const randomIndex = Math.floor(Math.random() * wordPool.length)
        const word = wordPool[randomIndex]

        // Scramble the word
        const scrambled = scrambleWord(word)

        // Add to selected words
        selectedWords.push({
            scrambled,
            original: word,
            hint: wordCategories[word.toLowerCase()] || ""
        })

        // Remove the word from the pool to avoid duplicates
        wordPool.splice(randomIndex, 1)
    }

    return {words: selectedWords}
}

// Helper function for word scramble
function scrambleWord(word: string): string {
    // Convert to array, shuffle, and join back
    const letters = word.split("")

    // Fisher-Yates shuffle
    for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[letters[i], letters[j]] = [letters[j], letters[i]]
    }

    // Make sure the scrambled word is different from the original
    const scrambled = letters.join("")
    return scrambled === word ? scrambleWord(word) : scrambled.toUpperCase()
}