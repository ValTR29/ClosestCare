"use client"

import {useEffect, useState} from "react"
import {Input} from "@/components/ui/input"
import {Button} from "@/components/ui/button"
import {Card, CardContent} from "@/components/ui/card"
import {CheckCircle, Lightbulb, RefreshCw, Shuffle} from "lucide-react"
import {Badge} from "@/components/ui/badge"
import type {Difficulty} from "@/types/difficulty"
import {useTranslations} from "next-intl";

interface WordScrambleGameProps {
    words: { scrambled: string; original: string; hint: string }[]
    onWordSolved: (word: string, index: number) => void
    solvedWords: string[]
    difficulty: Difficulty
    onUseHint: (index: number) => void
}

export function WordScrambleGame({words, onWordSolved, solvedWords, difficulty, onUseHint}: WordScrambleGameProps) {

    const t = useTranslations("WordScramble")

    const [userInputs, setUserInputs] = useState<string[]>(Array(words.length).fill(""))
    const [showHints, setShowHints] = useState<boolean[]>(Array(words.length).fill(false))
    const [recentlySolved, setRecentlySolved] = useState<number | null>(null)
    const [scrambleAnimations, setScrambleAnimations] = useState<boolean[]>(Array(words.length).fill(false))

    const handleInputChange = (value: string, index: number) => {
        const newInputs = [...userInputs]
        newInputs[index] = value.toUpperCase()
        setUserInputs(newInputs)

        if (
            value.toUpperCase() === words[index].original.toUpperCase() &&
            !solvedWords.includes(words[index].original)
        ) {
            onWordSolved(words[index].original, index)
            setRecentlySolved(index)
            setTimeout(() => setRecentlySolved(null), 2000)
        }
    }

    const toggleHint = (index: number) => {
        const newShowHints = [...showHints]
        newShowHints[index] = !newShowHints[index]
        setShowHints(newShowHints)

        if (!newShowHints[index]) {
            onUseHint(index)
        }
    }

    const resetWord = (index: number) => {
        const newInputs = [...userInputs]
        newInputs[index] = ""
        setUserInputs(newInputs)
    }

    const scrambleWord = (index: number) => {
        const newAnimations = [...scrambleAnimations]
        newAnimations[index] = true
        setScrambleAnimations(newAnimations)

        setTimeout(() => {
            newAnimations[index] = false
            setScrambleAnimations(newAnimations)
        }, 600)
    }

    useEffect(() => {
        setUserInputs(Array(words.length).fill(""))
        setShowHints(Array(words.length).fill(false))
        setScrambleAnimations(Array(words.length).fill(false))
        setRecentlySolved(null)
    }, [words])

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {words.map((word, index) => {
                const isSolved = solvedWords.includes(word.original)
                const isRecentlySolved = recentlySolved === index

                return (
                    <Card
                        key={index}
                        className={`transition-all duration-500 transform ${
                            isSolved
                                ? isRecentlySolved
                                    ? "bg-accent border shadow-lg scale-105"
                                    : "bg-secondary border shadow-md"
                                : "bg-white border-slate-200 hover:shadow-md hover:border-slate-300"
                        }`}
                    >
                        <CardContent className="p-6">
                            <div className="flex flex-col lg:flex-row gap-6">
                                {/* Left Section - Word Info */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="bg-accent text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                                                {index + 1}
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-800">
                                                {t("scrambledWord", {index: index + 1})}
                                            </h3>
                                        </div>
                                        <Badge variant="outline" className="bg-slate-50">
                                            {t(`difficulty.${difficulty}`)}
                                        </Badge>
                                    </div>

                                    {/* Scrambled Letters Display */}
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-1">
                                            {word.scrambled.split('').map((letter, letterIndex) => (
                                                <div
                                                    key={letterIndex}
                                                    className={`w-12 h-12 bg-slate-100 border-2 border-slate-200 rounded-lg flex items-center justify-center text-xl font-bold text-slate-700 transition-all duration-300 ${
                                                        scrambleAnimations[index] ? 'animate-bounce' : ''
                                                    }`}
                                                >
                                                    {letter.toUpperCase()}
                                                </div>
                                            ))}
                                        </div>

                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => scrambleWord(index)}
                                            className="flex items-center gap-1 text-primary border hover:bg-secondary"
                                            disabled={isSolved}
                                        >
                                            <Shuffle className="h-4 w-4"/>
                                            {t("shuffle")}
                                        </Button>

                                        {isSolved && (
                                            <div className="flex items-center gap-2">
                                                <CheckCircle className="h-6 w-6 text-secondary"/>
                                                <Badge className="bg-secondary text-white">
                                                    {t("solved")}
                                                </Badge>
                                            </div>
                                        )}
                                    </div>

                                    {/* Hint Section */}
                                    <div className="space-y-2">
                                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                                            <p className="text-slate-700">
                                                <span className="font-medium text-slate-800">{t("hint")}:</span>{" "}
                                                {word.hint != "" ? word.hint : t("letterHintFallback", {length: word.original.length})}
                                            </p>
                                        </div>

                                        {showHints[index] && !isSolved && (
                                            <div
                                                className="p-3 bg-secondary border border rounded-lg animate-in slide-in-from-top-2 duration-300">
                                                <p className="text-primary">
                                                    <span className="font-medium">{t("letterHint")}:</span>{" "}
                                                    {t("letterHintText", {
                                                        first: word.original[0],
                                                        last: word.original[word.original.length - 1]
                                                    })}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Right Section - Input/Answer */}
                                <div className="flex-1 lg:max-w-md">
                                    {isSolved ? (
                                        <div
                                            className="h-full flex flex-col justify-center items-center space-y-4 p-6 bg-secondary border border rounded-xl">
                                            <div className="text-center">
                                                <p className="text-sm text-primary font-medium mb-2">{t("solved").toUpperCase()}</p>
                                                <p className="text-3xl font-bold text-primary">
                                                    {word.original.charAt(0).toUpperCase() + word.original.slice(1)}
                                                </p>
                                            </div>
                                            {isRecentlySolved && (
                                                <div className="text-primary animate-bounce">
                                                    ✨ {t("wellDone")} ✨
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="h-full flex flex-col justify-center space-y-4">
                                            <div>
                                                <label className="text-sm font-medium text-slate-700 mb-2 block">
                                                    {t("yourAnswer")}
                                                </label>
                                                <Input
                                                    value={userInputs[index]}
                                                    onChange={(e) => handleInputChange(e.target.value, index)}
                                                    placeholder={t("inputPlaceholder")}
                                                    className="text-xl font-medium h-14 text-center border-2 focus:border"
                                                />
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => toggleHint(index)}
                                                    className="flex items-center gap-2 text-primary border hover:bg-secondary"
                                                >
                                                    <Lightbulb className="h-4 w-4"/>
                                                    {showHints[index] ? t("hideHint") : t("showHint")}
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => resetWord(index)}
                                                    className="flex items-center gap-2 text-slate-600 border-slate-200 hover:bg-slate-50"
                                                >
                                                    <RefreshCw className="h-4 w-4"/>
                                                    {t("reset")}
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    )
}
