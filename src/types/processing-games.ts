export type Difficulty = "easy" | "medium" | "hard"

export interface GameResult {
    score: number
    time: number
    accuracy: number
    date: string
}

// Quick Tap Reactions
export interface Stimulus {
    type: "circle" | "square" | "triangle" | "star"
    color: "red" | "blue" | "green" | "yellow"
    isTarget: boolean
}

// Rapid Sorting
export interface SortItem {
    id: string
    value: string
    category: string
    position: {
        x: number
        y: number
    }
    speed: number
}

export interface SortCategory {
    id: string
    name: string
    description: string
    items: string[]
}

// Trail Making
export interface TrailDot {
    id: number
    label: string
    x: number
    y: number
    isConnected: boolean
}

export interface TrailConnection {
    from: number
    to: number
}
