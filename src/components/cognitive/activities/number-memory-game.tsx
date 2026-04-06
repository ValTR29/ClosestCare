"use client"

import {useEffect, useState} from "react"
import {Button} from "@/components/ui/button"
import {AnimatePresence, motion} from "framer-motion"
import {useTranslations} from "next-intl";

interface NumberMemoryGameProps {
    sequence: number[]
    userSequence: number[]
    gamePhase: "memorize" | "recall" | "result"
    onNumberInput: (number: number) => void
}

export function NumberMemoryGame({
                                     sequence,
                                     userSequence,
                                     gamePhase,
                                     onNumberInput,
                                 }: NumberMemoryGameProps) {

    const t = useTranslations("NumberMemory");

    const [, setKeyboardEnabled] = useState<boolean>(false)

    // Enable keyboard input when in recall phase
    useEffect(() => {
        if (gamePhase === "recall") {
            setKeyboardEnabled(true)

            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key >= "0" && e.key <= "9") {
                    onNumberInput(Number.parseInt(e.key))
                }
            }

            window.addEventListener("keydown", handleKeyDown)
            return () => {
                window.removeEventListener("keydown", handleKeyDown)
            }
        } else {
            setKeyboardEnabled(false)
        }
    }, [gamePhase, onNumberInput])

    // Determine number size based on difficulty and sequence length
    const getNumberSize = () => {
        if (sequence.length <= 5) return "text-6xl"
        if (sequence.length <= 8) return "text-5xl"
        return "text-4xl"
    }

    return (
        <div className="flex flex-col items-center py-6">
            {/* Memorize Phase */}
            {gamePhase === "memorize" && (
                <AnimatePresence>
                    <motion.div
                        initial={{opacity: 0, scale: 0.8}}
                        animate={{opacity: 1, scale: 1}}
                        exit={{opacity: 0, scale: 0.8}}
                        className="mb-8 text-center"
                    >
                        <div
                            className={`${getNumberSize()} font-bold tracking-wider mb-6 p-8 bg-accent rounded-lg min-h-[150px] flex items-center justify-center`}
                        >
                            {sequence.join(" ")}
                        </div>
                        <p className="text-lg text-primary">{t("memorizeMessage")}</p>
                    </motion.div>
                </AnimatePresence>
            )}

            {/* Recall Phase */}
            {gamePhase === "recall" && (
                <div className="w-full max-w-md">
                    <div className="mb-8 text-center">
                        <div className="text-2xl font-bold mb-4">{t('yourInputLabel')}</div>
                        <div className="p-6 bg-slate-50 rounded-lg min-h-[80px] flex items-center justify-center">
                            <div className="text-3xl font-bold tracking-wider">
                                {userSequence.map((num, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{opacity: 0, y: 10}}
                                        animate={{opacity: 1, y: 0}}
                                        className="inline-block mx-1"
                                    >
                                        {num}
                                    </motion.span>
                                ))}
                                <motion.span
                                    animate={{opacity: [0, 1, 0]}}
                                    transition={{repeat: Number.POSITIVE_INFINITY, duration: 1}}
                                    className="inline-block w-2 h-6 bg-slate-400 ml-1"
                                ></motion.span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((number) => (
                            <Button
                                key={number}
                                onClick={() => onNumberInput(number)}
                                className={`h-16 text-2xl font-bold ${number === 0 ? "col-span-3" : ""}`}
                                variant="outline"
                            >
                                {number}
                            </Button>
                        ))}
                    </div>

                    <div className="mt-6 text-center text-slate-500">
                        <p className="text-lg">
                            {t("inputInstructions")}
                        </p>
                    </div>
                </div>
            )}

            {/* Result Phase */}
            {gamePhase === "result" && (
                <div className="text-center py-8">
                    <div className="text-2xl font-bold mb-6">{t("correctSequence")}</div>
                    <div className={`${getNumberSize()} font-bold tracking-wider mb-8 p-6 bg-secondary rounded-lg`}>
                        {sequence.join(" ")}
                    </div>

                    <div className="text-2xl font-bold mb-4">{t("yourInput")}</div>
                    <div className="text-3xl font-bold tracking-wider mb-8">{userSequence.join(" ")}</div>
                </div>
            )}
        </div>
    )
}
