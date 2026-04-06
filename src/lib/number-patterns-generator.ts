import {Difficulty} from "@/types/difficulty"

type Pattern = {
    sequence: number[]
    nextNumber: number
    rule: string
}

type Locale = "en" | "pt-PT" | "pt-BR"

const translations = {
    "addition": {
        "en": (n: number) => `Add ${n} to each number`,
        "pt-PT": (n: number) => `Adiciona ${n} a cada número`,
        "pt-BR": (n: number) => `Adicione ${n} a cada número`,
    },
    "subtraction": {
        "en": (n: number) => `Subtract ${n} from each number`,
        "pt-PT": (n: number) => `Subtrai ${n} de cada número`,
        "pt-BR": (n: number) => `Subtraia ${n} de cada número`,
    },
    "doubling": {
        "en": () => `Double each number`,
        "pt-PT": () => `Dobra cada número`,
        "pt-BR": () => `Dobre cada número`,
    },
    "multiplication": {
        "en": (n: number) => `Multiply each number by ${n}`,
        "pt-PT": (n: number) => `Multiplica cada número por ${n}`,
        "pt-BR": (n: number) => `Multiplique cada número por ${n}`,
    },
    "alternating": {
        "en": (a: number, b: number) => `Add ${a} then ${b} alternately`,
        "pt-PT": (a: number, b: number) => `Adiciona ${a} e depois ${b}, alternadamente`,
        "pt-BR": (a: number, b: number) => `Adicione ${a} e depois ${b}, alternadamente`,
    },
    "squares": {
        "en": (start: number) => `Square the numbers ${start}, ${start + 1}, ${start + 2}...`,
        "pt-PT": (start: number) => `Eleva ao quadrado os números ${start}, ${start + 1}, ${start + 2}...`,
        "pt-BR": (start: number) => `Eleve ao quadrado os números ${start}, ${start + 1}, ${start + 2}...`,
    },
    "fibonacci": {
        "en": () => `Each number is the sum of the two previous numbers`,
        "pt-PT": () => `Cada número é a soma dos dois anteriores`,
        "pt-BR": () => `Cada número é a soma dos dois anteriores`,
    },
    "complex-alternating": {
        "en": () => `Multiply by 2, then add 3, alternately`,
        "pt-PT": () => `Multiplica por 2 e depois adiciona 3, alternadamente`,
        "pt-BR": () => `Multiplique por 2 e depois adicione 3, alternadamente`,
    },
    "powers": {
        "en": (base: number) => `Powers of ${base}: ${base}^1, ${base}^2, ${base}^3...`,
        "pt-PT": (base: number) => `Potências de ${base}: ${base}^1, ${base}^2, ${base}^3...`,
        "pt-BR": (base: number) => `Potências de ${base}: ${base}^1, ${base}^2, ${base}^3...`,
    },
}

export function generateNumberPatterns(
    count: number,
    difficulty: Difficulty,
    locale: Locale = "en"
): Pattern[] {
    const patterns: Pattern[] = []
    for (let i = 0; i < count; i++) {
        patterns.push(generateNumberPattern(difficulty, locale))
    }
    return patterns
}

function generateNumberPattern(difficulty: Difficulty, locale: Locale): Pattern {
    if (difficulty === "easy") return generateEasyPattern(locale)
    if (difficulty === "medium") return generateMediumPattern(locale)
    return generateHardPattern(locale)
}

function generateEasyPattern(locale: Locale): Pattern {
    const types = ["addition", "subtraction", "doubling"] as const
    const type = types[Math.floor(Math.random() * types.length)]

    let sequence: number[]
    let nextNumber: number
    let rule: string

    if (type === "addition") {
        const start = Math.floor(Math.random() * 10) + 1
        const inc = Math.floor(Math.random() * 5) + 1
        sequence = [start]
        for (let i = 1; i < 5; i++) sequence.push(sequence[i - 1] + inc)
        nextNumber = sequence[4] + inc
        rule = translations[type][locale](inc)
    } else if (type === "subtraction") {
        const start = Math.floor(Math.random() * 30) + 20
        const dec = Math.floor(Math.random() * 5) + 1
        sequence = [start]
        for (let i = 1; i < 5; i++) sequence.push(sequence[i - 1] - dec)
        nextNumber = sequence[4] - dec
        rule = translations[type][locale](dec)
    } else {
        const start = Math.floor(Math.random() * 5) + 1
        sequence = [start]
        for (let i = 1; i < 5; i++) sequence.push(sequence[i - 1] * 2)
        nextNumber = sequence[4] * 2
        rule = translations[type][locale]()
    }

    return {sequence, nextNumber, rule}
}

function generateMediumPattern(locale: Locale): Pattern {
    const types = ["multiplication", "alternating", "squares"] as const
    const type = types[Math.floor(Math.random() * types.length)]

    let sequence: number[]
    let nextNumber: number
    let rule: string

    if (type === "multiplication") {
        const start = Math.floor(Math.random() * 5) + 1
        const factor = Math.floor(Math.random() * 3) + 2
        sequence = [start]
        for (let i = 1; i < 5; i++) sequence.push(sequence[i - 1] * factor)
        nextNumber = sequence[4] * factor
        rule = translations[type][locale](factor)
    } else if (type === "alternating") {
        const start = Math.floor(Math.random() * 10) + 1
        const a = Math.floor(Math.random() * 5) + 1
        const b = Math.floor(Math.random() * 5) + 1
        sequence = [start]
        for (let i = 1; i < 5; i++) {
            sequence.push(sequence[i - 1] + (i % 2 === 1 ? a : b))
        }
        nextNumber = sequence[4] + (sequence.length % 2 === 1 ? a : b)
        rule = translations[type][locale](a, b)
    } else {
        const start = Math.floor(Math.random() * 5) + 1
        sequence = []
        for (let i = 0; i < 5; i++) sequence.push((start + i) ** 2)
        nextNumber = (start + 5) ** 2
        rule = translations[type][locale](start)
    }

    return {sequence, nextNumber, rule}
}

function generateHardPattern(locale: Locale): Pattern {
    const types = ["fibonacci", "complex-alternating", "powers"] as const
    const type = types[Math.floor(Math.random() * types.length)]

    let sequence: number[]
    let nextNumber: number
    let rule: string

    if (type === "fibonacci") {
        const a = Math.floor(Math.random() * 5) + 1
        const b = a + Math.floor(Math.random() * 5) + 1
        sequence = [a, b]
        for (let i = 2; i < 5; i++) sequence.push(sequence[i - 1] + sequence[i - 2])
        nextNumber = sequence[3] + sequence[4]
        rule = translations[type][locale]()
    } else if (type === "complex-alternating") {
        const start = Math.floor(Math.random() * 10) + 1
        sequence = [start]
        for (let i = 1; i < 5; i++) {
            sequence.push(i % 2 === 1 ? sequence[i - 1] * 2 : sequence[i - 1] + 3)
        }
        nextNumber = sequence[4] * (sequence.length % 2 === 1 ? 2 : 1) + (sequence.length % 2 === 0 ? 3 : 0)
        rule = translations[type][locale]()
    } else {
        const base = Math.floor(Math.random() * 3) + 2
        sequence = []
        for (let i = 1; i <= 5; i++) sequence.push(base ** i)
        nextNumber = base ** 6
        rule = translations[type][locale](base)
    }

    return {sequence, nextNumber, rule}
}
