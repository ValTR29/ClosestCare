// "use client"
//
// import {useCallback, useEffect, useRef, useState} from "react"
// import {useTranslations} from "next-intl"
// import {Button} from "@/components/ui/button"
// import {Difficulty} from "@/types/difficulty"
// import {Stimulus} from "@/types/processing-games"
// import {Confetti} from "@/components/cognitive/confetti"
// import {PuzzleScore} from "@/components/cognitive/header/puzzle-score"
// import {PuzzleTimer} from "@/components/cognitive/header/puzzle-timer"
//
// export function QuickTapGame() {
//     const t = useTranslations('QuickTap')
//     const targetRuleRef = useRef<string>("")
//
//     const [difficulty] = useState<Difficulty>("easy")
//     const [gameState, setGameState] = useState<"ready" | "playing" | "finished">("ready")
//     const [score, setScore] = useState(0)
//     const [time, setTime] = useState(0)
//     const [lives, setLives] = useState(3)
//     const [currentStimulus, setCurrentStimulus] = useState<Stimulus | null>(null)
//     const [targetRule, setTargetRule] = useState<string>("")
//     const [round, setRound] = useState(0)
//     const [reactionTimes, setReactionTimes] = useState<number[]>([])
//     const [showFeedback, setShowFeedback] = useState<"correct" | "incorrect" | null>(null)
//     const [showConfetti, setShowConfetti] = useState(false)
//
//     const timerRef = useRef<NodeJS.Timeout | null>(null)
//     const stimulusTimerRef = useRef<NodeJS.Timeout | null>(null)
//     const stimulusStartTimeRef = useRef<number | null>(null)
//     const livesRef = useRef(lives)
//     const gameStateRef = useRef(gameState)
//
//     useEffect(() => {
//         livesRef.current = lives
//     }, [lives])
//
//     useEffect(() => {
//         gameStateRef.current = gameState
//     }, [gameState])
//
//     // Check for preserved state on mount
//     useEffect(() => {
//         const gameStateKey = 'gameState_/cognitive/quick-tap';
//         const preservedStateKey = `${gameStateKey}_preserved`;
//         const preservedState = sessionStorage.getItem(preservedStateKey);
//
//         if (preservedState) {
//             try {
//                 const state = JSON.parse(preservedState);
//                 if (state.gameState && state.targetRule) {
//                     setGameState(state.gameState);
//                     setScore(state.score || 0);
//                     setTime(state.time || 0);
//                     setLives(state.lives || 3);
//                     setTargetRule(state.targetRule);
//                     setRound(state.round || 0);
//                     setReactionTimes(state.reactionTimes || []);
//                     targetRuleRef.current = state.targetRule;
//
//                     // Clean up preserved state
//                     sessionStorage.removeItem(preservedStateKey);
//                 }
//             } catch (error) {
//                 console.warn('Failed to restore game state:', error);
//             }
//         }
//     }, []);
//
//     // Save game state periodically
//     useEffect(() => {
//         const gameState_data = {
//             gameState,
//             score,
//             time,
//             lives,
//             targetRule,
//             round,
//             reactionTimes
//         };
//         sessionStorage.setItem('gameState_/cognitive/quick-tap', JSON.stringify(gameState_data));
//     }, [gameState, score, time, lives, targetRule, round, reactionTimes]);
//
//     // const roundsPerRuleChange = 5
//
//     const difficultySettings = {
//         easy: {
//             stimulusDuration: 2000,
//             intervalBetweenStimuli: 1500,
//             distractorFrequency: 0.3,
//         },
//         medium: {
//             stimulusDuration: 1500,
//             intervalBetweenStimuli: 1200,
//             distractorFrequency: 0.5,
//         },
//         hard: {
//             stimulusDuration: 1000,
//             intervalBetweenStimuli: 800,
//             distractorFrequency: 0.7,
//         },
//     }
//
//     const stimulusTypes = ["circle", "square", "triangle"] as const
//     const stimulusColors = ["red", "blue", "green", "yellow"] as const
//
//     const generateTargetRule = useCallback(() => {
//         const targetColor = stimulusColors[Math.floor(Math.random() * stimulusColors.length)]
//         const targetType = stimulusTypes[Math.floor(Math.random() * stimulusTypes.length)]
//         return `${targetColor} ${targetType}`
//     }, [])
//
//     const generateStimulus = useCallback(
//         (rule: string, forceTarget = false): Stimulus => {
//
//             console.log("Generating stimulus with rule:", rule, "Force target:", forceTarget)
//
//             if (forceTarget) {
//                 const [targetColor, targetType] = rule.split(" ")
//                 return {
//                     type: targetType as Stimulus["type"],
//                     color: targetColor as Stimulus["color"],
//                     isTarget: true,
//                 }
//             }
//
//             const type = stimulusTypes[Math.floor(Math.random() * stimulusTypes.length)]
//             const color = stimulusColors[Math.floor(Math.random() * stimulusColors.length)]
//
//             return {
//                 type: type as Stimulus["type"],
//                 color: color as Stimulus["color"],
//                 isTarget: rule === `${color} ${type}`,
//             }
//
//             // const [targetColor, targetType] = rule.split(" ")
//             //
//             // if (forceTarget) {
//             //     return {
//             //         type: targetType as Stimulus["type"],
//             //         color: targetColor as Stimulus["color"],
//             //         isTarget: true,
//             //     }
//             // }
//             //
//             // const shouldBeTarget = Math.random() > difficultySettings[difficulty].distractorFrequency
//             //
//             // if (shouldBeTarget) {
//             //     return {
//             //         type: targetType as Stimulus["type"],
//             //         color: targetColor as Stimulus["color"],
//             //         isTarget: true,
//             //     }
//             // }
//             //
//             // // Generate a true distractor (not matching both color and type)
//             // let type: string
//             // let color: string
//             // do {
//             //     type = stimulusTypes[Math.floor(Math.random() * stimulusTypes.length)]
//             //     color = stimulusColors[Math.floor(Math.random() * stimulusColors.length)]
//             // } while (type === targetType && color === targetColor)
//             //
//             // return {
//             //     type: type as Stimulus["type"],
//             //     color: color as Stimulus["color"],
//             //     isTarget: false,
//             // }
//         },
//         [difficulty]
//     )
//
//     const showNextStimulus = useCallback(() => {
//
//         if (stimulusTimerRef.current) clearTimeout(stimulusTimerRef.current)
//         if (gameStateRef.current !== "playing") return
//
//         const nextRound = round + 1
//         setRound(nextRound)
//
//         // let ruleToUse = targetRule
//         // if (nextRound % roundsPerRuleChange === 0) {
//         //     ruleToUse = generateTargetRule()
//         //     setTargetRule(ruleToUse)
//         // }
//
//         const forceTarget = Math.random() < 0.3
//         const newStimulus = generateStimulus(targetRuleRef.current, forceTarget)
//
//         setCurrentStimulus(newStimulus)
//         stimulusStartTimeRef.current = Date.now()
//
//         stimulusTimerRef.current = setTimeout(() => {
//             if (gameStateRef.current !== "playing") return
//
//             if (newStimulus.isTarget) {
//                 handleMiss()
//             } else {
//                 setScore(prev => prev + 5)
//             }
//
//             setCurrentStimulus(null)
//
//             setTimeout(() => {
//                 if (livesRef.current > 0 && gameStateRef.current === "playing") {
//                     showNextStimulus()
//                 }
//             }, difficultySettings[difficulty].intervalBetweenStimuli)
//         }, difficultySettings[difficulty].stimulusDuration + 500)
//     }, [difficulty, targetRule, round, generateStimulus])
//
//     const startGame = useCallback(() => {
//         setGameState("playing")
//         setScore(0)
//         setTime(0)
//         setLives(3)
//         setRound(0)
//         setReactionTimes([])
//         setShowFeedback(null)
//         setCurrentStimulus(null)
//
//         const rule = generateTargetRule()
//         setTargetRule(rule)
//         targetRuleRef.current = rule
//
//         timerRef.current = setInterval(() => {
//             setTime(prev => prev + 1)
//         }, 1000)
//
//         setTimeout(() => {
//             showNextStimulus()
//         }, 1500)
//     }, [generateTargetRule, showNextStimulus])
//
//     const handleTap = useCallback(() => {
//         if (!currentStimulus || !stimulusStartTimeRef.current || gameState !== "playing") return
//
//         const reactionTime = Date.now() - stimulusStartTimeRef.current
//
//         if (stimulusTimerRef.current) {
//             clearTimeout(stimulusTimerRef.current)
//             stimulusTimerRef.current = null
//         }
//
//         if (currentStimulus.isTarget) {
//             const baseScore = 10
//             const speedBonus = Math.max(0, Math.floor((1000 - reactionTime) / 100))
//             const roundScore = baseScore + speedBonus
//
//             setScore(prev => prev + roundScore)
//             setReactionTimes(prev => [...prev, reactionTime])
//             setShowFeedback("correct")
//         } else {
//             handleMiss()
//             setShowFeedback("incorrect")
//         }
//
//         setCurrentStimulus(null)
//
//         setTimeout(() => setShowFeedback(null), 500)
//
//         setTimeout(() => {
//             if (livesRef.current > 0 && gameStateRef.current === "playing") {
//                 showNextStimulus()
//             }
//         }, difficultySettings[difficulty].intervalBetweenStimuli)
//     }, [currentStimulus, difficulty, gameState, showNextStimulus])
//
//     const handleMiss = useCallback(() => {
//         setLives(prev => {
//             const updated = Math.max(0, prev - 1)
//             if (updated === 0) endGame()
//             return updated
//         })
//     }, [])
//
//     const endGame = useCallback(() => {
//         if (timerRef.current) {
//             clearInterval(timerRef.current)
//             timerRef.current = null
//         }
//
//         if (stimulusTimerRef.current) {
//             clearTimeout(stimulusTimerRef.current)
//             stimulusTimerRef.current = null
//         }
//
//         setGameState("finished")
//         setCurrentStimulus(null)
//         setShowConfetti(score >= 50)
//     }, [score])
//
//     useEffect(() => {
//         return () => {
//             if (timerRef.current) clearInterval(timerRef.current)
//             if (stimulusTimerRef.current) clearTimeout(stimulusTimerRef.current)
//             timerRef.current = null
//             stimulusTimerRef.current = null
//             stimulusStartTimeRef.current = null
//         }
//     }, [])
//
//     const getColorClass = (color: string): string => {
//         const colorMap: Record<string, string> = {
//             red: "bg-red-500",
//             blue: "bg-secondary",
//             green: "bg-green-500",
//             yellow: "bg-yellow-500",
//         }
//         return colorMap[color] || "bg-black"
//     }
//
//     const getColorHex = (color: string): string => {
//         switch (color) {
//             case "red":
//                 return "#ef4444"
//             case "blue":
//                 return "#3b82f6"
//             case "green":
//                 return "#22c55e"
//             case "yellow":
//                 return "#eab308"
//             default:
//                 return "#000000"
//         }
//     }
//
//     const renderStimulus = () => {
//         if (!currentStimulus) return null
//
//         let shape
//         const colorClass = getColorClass(currentStimulus.color)
//
//         switch (currentStimulus.type) {
//             case "circle":
//                 shape = <div className={`w-24 h-24 rounded-full ${colorClass}`}/>
//                 break
//             case "square":
//                 shape = <div className={`w-24 h-24 ${colorClass}`}/>
//                 break
//             case "triangle":
//                 shape = (
//                     <div
//                         className="w-0 h-0 border-l-[50px] border-r-[50px] border-b-[86px] border-l-transparent border-r-transparent"
//                         style={{borderBottomColor: getColorHex(currentStimulus.color)}}
//                     />
//                 )
//                 break
//         }
//
//         return (
//             <div
//                 className="flex items-center justify-center w-32 h-32 cursor-pointer transition-transform hover:scale-105"
//                 onClick={handleTap}>
//                 {shape}
//             </div>
//         )
//     }
//
//     return (
//         <div className="h-full flex flex-col items-center justify-center space-y-6">
//             {gameState === "ready" && (
//                 <div className="space-y-4 max-w-2xl text-center">
//                     <p className="text-lg">{t('gameDescription')}</p>
//                     <div className="flex justify-center mt-8">
//                         <Button size="lg" onClick={startGame}>{t('startGame')}</Button>
//                     </div>
//                 </div>
//             )}
//
//             {gameState === "playing" && (
//                 <div className="space-y-6 w-full">
//                     <div className="flex flex-wrap justify-between gap-4">
//                         <div className="flex items-center space-x-4">
//                             <PuzzleTimer seconds={time} isActive={true}/>
//                             <PuzzleScore score={score}/>
//                             <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50">
//                                 <div>
//                                     <p className="text-sm text-slate-500">{t('lives')}</p>
//                                     <p className="text-xl font-bold">{lives}</p>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="text-right">
//                             <p className="text-sm text-gray-500">{t('currentRule')}</p>
//                             <p className="text-xl font-bold capitalize">{targetRule}</p>
//                             <p className="text-sm text-gray-500">{t('round', {round})}</p>
//                         </div>
//                     </div>
//
//                     <div
//                         className="flex flex-col items-center justify-center bg-gray-50 rounded-lg min-h-[400px] border-2 border-dashed border-gray-300 relative">
//                         {showFeedback && (
//                             <div
//                                 className={`absolute top-4 text-xl font-bold ${showFeedback === "correct" ? "text-green-500" : "text-red-500"}`}>
//                                 {showFeedback === "correct" ? t('correct') : t('wrong')}
//                             </div>
//                         )}
//                         {currentStimulus ? renderStimulus() : <p className="text-gray-400">{t('getReady')}</p>}
//                     </div>
//                 </div>
//             )}
//
//             {gameState === "finished" && (
//                 <div className="space-y-6 p-6">
//                     <h2 className="text-2xl font-bold mb-4">{t('gameComplete')}</h2>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                         <div className="bg-gray-100 p-4 rounded-lg"><p className="text-sm text-gray-500">{t('finalScore')}</p>
//                             <p className="text-3xl font-bold">{score}</p></div>
//                         <div className="bg-gray-100 p-4 rounded-lg"><p className="text-sm text-gray-500">{t('timeSurvived')}</p><p className="text-3xl font-bold">{time}s</p></div>
//                         <div className="bg-gray-100 p-4 rounded-lg"><p className="text-sm text-gray-500">{t('roundsCompleted')}</p><p className="text-3xl font-bold">{round}</p></div>
//                         <div className="bg-gray-100 p-4 rounded-lg"><p className="text-sm text-gray-500">{t('averageReactionTime')}</p><p
//                             className="text-3xl font-bold">{reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : 0}ms</p>
//                         </div>
//                     </div>
//                     <Button onClick={startGame}>{t('playAgain')}</Button>
//                 </div>
//             )}
//
//             {showConfetti && <Confetti/>}
//         </div>
//     )
// }