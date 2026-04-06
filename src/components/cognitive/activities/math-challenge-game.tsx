"use client"

import type React from "react"
import {useState} from "react"
import {Input} from "@/components/ui/input"
import {Button} from "@/components/ui/button"
import type {Difficulty} from "@/types/difficulty"
import {AnimatePresence, motion} from "framer-motion"
import {useTranslations} from "next-intl";

interface MathChallengeGameProps {
    problem: string
    onAnswer: (answer: number) => void
    difficulty: Difficulty,
    lastAnswerCorrect?: boolean | null
}

export function MathChallengeGame({problem, onAnswer, difficulty, lastAnswerCorrect}: MathChallengeGameProps) {

    const t = useTranslations("MathChallenge")

    const [userAnswer, setUserAnswer] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!userAnswer.trim()) {
            setError(t("errorEmpty"))
            return
        }

        const numAnswer = Number(userAnswer)
        if (isNaN(numAnswer)) {
            setError(t("errorInvalid"))
            return
        }

        setIsSubmitting(true)

        // Animate the submission
        setTimeout(() => {
            onAnswer(numAnswer)
            setUserAnswer("")
            setError("")
            setIsSubmitting(false)
        }, 300)
    }

    // Determine problem size based on difficulty
    const problemSize = difficulty === "easy" ? "text-4xl" : difficulty === "medium" ? "text-3xl" : "text-2xl"

    return (
        <div className="flex flex-col items-center py-12 max-w-5xl mx-auto">
            {/* Problem Display */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={problem}
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -20}}
                    transition={{duration: 0.3}}
                    className="mb-12 text-center w-full"
                >
                    <div
                        className={`${problemSize} font-bold p-16 rounded-2xl bg-secondary border-2 border text-primary shadow-lg min-h-[200px] flex items-center justify-center`}>
                        {problem} = ?
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Answer Input */}
            <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
                <div className="flex gap-6">
                    <Input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => {
                            setUserAnswer(e.target.value)
                            setError("")
                        }}
                        placeholder={t("placeholder")}
                        className={`text-3xl h-20 text-center font-bold border-2 ${lastAnswerCorrect === false ? "border-red-500 bg-red-50" : lastAnswerCorrect === true ? "border-green-500 bg-green-50" : "border"}`}
                        autoFocus
                        disabled={isSubmitting}
                    />
                    <Button
                        type="submit"
                        size="lg"
                        className="w-40 h-20 text-xl font-bold"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <div
                                className="h-8 w-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            t("submit")
                        )}
                    </Button>
                </div>

                {error && (
                    <p className="text-red-500 text-center text-xl font-medium">{error}</p>
                )}
            </form>
        </div>
    )
}
