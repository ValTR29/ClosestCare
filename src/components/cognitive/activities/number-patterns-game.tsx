"use client"

import React, {useEffect, useState} from "react"
import {useTranslations} from "next-intl"
import {Input} from "@/components/ui/input"
import {Button} from "@/components/ui/button"
import type {Difficulty} from "@/types/difficulty"
import {motion} from "framer-motion"
import {Lightbulb} from "lucide-react"

interface NumberPatternsGameProps {
    pattern: number[]
    onAnswer: (answer: number) => void
    onUseHint: () => void
    hintsUsed: number
    patternRule: string
    difficulty: Difficulty
}

export function NumberPatternsGame({
                                       pattern,
                                       onAnswer,
                                       onUseHint,
                                       hintsUsed,
                                       patternRule,
                                       difficulty,
                                   }: NumberPatternsGameProps) {

    const t = useTranslations("NumberPatterns")

    const [userAnswer, setUserAnswer] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [showHint, setShowHint] = useState<boolean>(false)
    const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null)

    useEffect(() => {
        setUserAnswer("")
        setError("")
        setShowHint(false)
    }, [pattern, difficulty])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!userAnswer.trim()) {
            setError(t("errorRequired"))
            return
        }

        const numAnswer = Number(userAnswer)
        if (isNaN(numAnswer)) {
            setError(t("errorInvalid"))
            return
        }

        onAnswer(numAnswer)
        setUserAnswer("")
        setError("")
        setShowHint(false)

        const isCorrect = numAnswer === pattern[pattern.length - 1]
        setLastAnswerCorrect(isCorrect)

        setTimeout(() => {
            setLastAnswerCorrect(null)
        }, 800)
    }

    const handleHint = () => {
        onUseHint()
        setShowHint(true)
    }

    return (
        <div className="flex flex-col items-center py-12 max-w-5xl mx-auto">
            <div className="mb-12 text-center w-full">
                <div
                    className={`text-6xl font-bold mb-6 p-16 bg-secondary border-2 border rounded-2xl flex items-center justify-center flex-wrap shadow-lg min-h-[200px]`}>
                    {pattern.slice(0, -1).map((num, index) => (
                        <motion.span
                            key={index}
                            initial={{opacity: 0, y: 10}}
                            animate={{opacity: 1, y: 0}}
                            transition={{delay: index * 0.1}}
                            className="mx-4 my-2 inline-block text-primary"
                        >
                            {num}
                        </motion.span>
                    ))}
                    <motion.span
                        initial={{opacity: 0, scale: 0.8}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{delay: pattern.length * 0.1}}
                        className="mx-4 my-2 inline-block text-primary"
                    >
                        ?
                    </motion.span>
                </div>
            </div>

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
                    />
                    <Button type="submit" size="lg" className="w-40 h-20 text-xl font-bold">
                        {t("submit")}
                    </Button>
                </div>
                {error && <p className="text-red-500 text-xl font-medium text-center">{error}</p>}
            </form>

            {hintsUsed < 2 && !showHint && (
                <Button variant="outline" className="mt-8 flex items-center gap-3 text-lg h-12 px-6" onClick={handleHint}>
                    <Lightbulb className="h-6 w-6"/>
                    {t("useHint")}
                </Button>
            )}

            {showHint && (
                <motion.div
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    className="mt-8 p-6 bg-yellow-50 border-2 border-yellow-200 rounded-xl max-w-2xl"
                >
                    <p className="text-xl font-medium text-yellow-800 mb-2">{t("hint")}</p>
                    <p className="text-lg text-yellow-700">{patternRule}</p>
                </motion.div>
            )}

            <div className="mt-12 text-center text-slate-500">
                <p className="text-xl">{t("instructionMain")}</p>
                <p className="mt-3 text-lg">{t("instructionDetail")}</p>
            </div>
        </div>
    )
}