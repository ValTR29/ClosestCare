"use client";

import {ReactNode, useState} from "react";
import {PuzzleInstructions} from "@/components/cognitive/puzzle-instructions";
import {CognitiveActivityHeader} from "@/components/cognitive/header/cognitive-activity-header";
import {CognitiveActivity} from "@/types/cognitive-activity";
import {Difficulty} from "@/types/difficulty";

interface CognitiveLayoutProps {
    activity: CognitiveActivity | undefined;
    icon: ReactNode;
    children: ReactNode;
    isComplete: boolean;
    isCorrect: boolean;
    showConfetti: boolean;
    timer: number;
    score: number;
    difficulty: Difficulty;
    completed: number;
    total: number;
    hintsUsed?: number;
    onResetAction: () => void;
    onChangeDifficultyAction: (d: Difficulty) => void;
}

export function CognitiveLayout(
    {
        activity,
        icon,
        children,
        isComplete,
        timer,
        score,
        difficulty,
        completed = 0,
        total = 0,
        hintsUsed = 0,
        onResetAction,
        onChangeDifficultyAction,
    }: CognitiveLayoutProps) {

    const [showInstructions, setShowInstructions] = useState(false);

    if (!activity) {
        return (
            <div className="container mx-auto px-4 py-8">
                <p className="text-center">Activity not found</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen">
            <CognitiveActivityHeader
                title={activity.title}
                icon={icon}
                difficulty={difficulty}
                setShowInstructions={setShowInstructions}
                timer={timer}
                isActive={!isComplete}
                score={score}
                onChange={onChangeDifficultyAction}
                onReset={onResetAction}
                completed={completed}
                total={total}
                hintsUsed={hintsUsed}
            />
            <div className="flex-1 flex flex-col">
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12 flex-1">
                    <div className="flex justify-center items-start min-h-full">
                        {children}
                    </div>
                </main>
            </div>
            {/*{showConfetti && <Confetti/>}*/}
            {showInstructions && (
                <PuzzleInstructions
                    instructions={activity.instructions ?? []}
                    onClose={() => setShowInstructions(false)}
                />
            )}
        </div>
    );
}
