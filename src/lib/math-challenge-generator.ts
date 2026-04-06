import type {Difficulty} from "@/types/difficulty"


// Math Challenge Generator
export function generateMathProblems(count: number, difficulty: Difficulty): { problem: string; answer: number }[] {
    const problems: { problem: string; answer: number }[] = []

    for (let i = 0; i < count; i++) {
        problems.push(generateMathProblem(difficulty))
    }

    return problems
}

// Generate a single math problem
function generateMathProblem(difficulty: Difficulty): { problem: string; answer: number } {
    if (difficulty === "easy") {
        return generateEasyMathProblem()
    } else if (difficulty === "medium") {
        return generateMediumMathProblem()
    } else {
        return generateHardMathProblem()
    }
}

// Generate an easy math problem (addition, subtraction)
function generateEasyMathProblem(): { problem: string; answer: number } {
    const operations = ["+", "-"]
    const operation = operations[Math.floor(Math.random() * operations.length)]

    let num1, num2, answer

    if (operation === "+") {
        num1 = Math.floor(Math.random() * 20) + 1
        num2 = Math.floor(Math.random() * 20) + 1
        answer = num1 + num2
    } else {
        num1 = Math.floor(Math.random() * 20) + 10
        num2 = Math.floor(Math.random() * 10) + 1
        answer = num1 - num2
    }

    return {
        problem: `${num1} ${operation} ${num2}`,
        answer,
    }
}

// Generate a medium math problem (multiplication, division, multi-step)
function generateMediumMathProblem(): { problem: string; answer: number } {
    const types = ["multiplication", "division", "multi-step"]
    const type = types[Math.floor(Math.random() * types.length)]

    let problem, answer

    if (type === "multiplication") {
        const num1 = Math.floor(Math.random() * 12) + 1
        const num2 = Math.floor(Math.random() * 12) + 1
        problem = `${num1} × ${num2}`
        answer = num1 * num2
    } else if (type === "division") {
        const num2 = Math.floor(Math.random() * 10) + 1
        const num1 = num2 * (Math.floor(Math.random() * 10) + 1)
        problem = `${num1} ÷ ${num2}`
        answer = num1 / num2
    } else {
        // Multi-step problem
        const num1 = Math.floor(Math.random() * 20) + 1
        const num2 = Math.floor(Math.random() * 10) + 1
        const num3 = Math.floor(Math.random() * 10) + 1

        if (Math.random() < 0.5) {
            problem = `${num1} + ${num2} × ${num3}`
            answer = num1 + num2 * num3
        } else {
            problem = `${num1} - ${num2} + ${num3}`
            answer = num1 - num2 + num3
        }
    }

    return {problem, answer}
}

// Generate a hard math problem (complex operations, parentheses)
function generateHardMathProblem(): { problem: string; answer: number } {
    const types = ["complex", "parentheses", "powers"]
    const type = types[Math.floor(Math.random() * types.length)]

    let problem, answer

    if (type === "complex") {
        const num1 = Math.floor(Math.random() * 20) + 10
        const num2 = Math.floor(Math.random() * 10) + 1
        const num3 = Math.floor(Math.random() * 10) + 1
        const num4 = Math.floor(Math.random() * 5) + 1

        problem = `${num1} - ${num2} × ${num3} + ${num4}`
        answer = num1 - num2 * num3 + num4
    } else if (type === "parentheses") {
        const num1 = Math.floor(Math.random() * 10) + 1
        const num2 = Math.floor(Math.random() * 10) + 1
        const num3 = Math.floor(Math.random() * 10) + 1

        if (Math.random() < 0.5) {
            problem = `(${num1} + ${num2}) × ${num3}`
            answer = (num1 + num2) * num3
        } else {
            problem = `${num1} × (${num2} + ${num3})`
            answer = num1 * (num2 + num3)
        }
    } else {
        // Powers
        const base = Math.floor(Math.random() * 10) + 2
        const exponent = Math.floor(Math.random() * 3) + 2

        problem = `${base}^${exponent}`
        answer = Math.pow(base, exponent)
    }

    return {problem, answer}
}