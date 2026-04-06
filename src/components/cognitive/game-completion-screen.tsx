"use client"

import React from "react";
import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import {useTranslations} from "next-intl";
import {Trophy, Clock, Target, Star, RotateCcw, Home} from "lucide-react";
import {Difficulty} from "@/types/difficulty";
import {Confetti} from "@/components/cognitive/confetti";

interface GameCompletionScreenProps {
    score: number;
    timeElapsed: number;
    difficulty: Difficulty;
    totalItems?: number;
    completedItems?: number;
    hintsUsed?: number;
    onNewGame: () => void;
    onBackToActivities: () => void;
    gameName: string;
}

export function GameCompletionScreen({
    score,
    timeElapsed,
    difficulty,
    totalItems,
    completedItems,
    hintsUsed,
    onNewGame,
    onBackToActivities,
    gameName
}: GameCompletionScreenProps) {
    const t = useTranslations("Completion");
    const tPuzzle = useTranslations("Puzzle");

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getPerformanceMessage = () => {
        if (score >= 90) return t("excellent");
        if (score >= 70) return t("great");
        if (score >= 50) return t("good");
        return t("keepTrying");
    };

    const getStarRating = () => {
        if (score >= 90) return 3;
        if (score >= 70) return 2;
        return 1;
    };

    const stars = getStarRating();

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Confetti />
            <Card className="max-w-md w-full p-8 text-center space-y-6">
                <div className="space-y-4">
                    <div className="mx-auto w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Trophy className="h-10 w-10 text-yellow-600" />
                    </div>
                    
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 mb-2">
                            {t("congratulations")}
                        </h1>
                        <p className="text-lg text-slate-600">
                            {t("completedGame", { game: gameName })}
                        </p>
                        <p className="text-lg font-medium text-primary mt-2">
                            {getPerformanceMessage()}
                        </p>
                    </div>

                    <div className="flex justify-center gap-1">
                        {[1, 2, 3].map((star) => (
                            <Star
                                key={star}
                                className={`h-8 w-8 ${
                                    star <= stars ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Target className="h-5 w-5 text-secondary" />
                            <span className="text-sm text-slate-600">{t("score")}</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-800">{score}</p>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Clock className="h-5 w-5 text-green-500" />
                            <span className="text-sm text-slate-600">{tPuzzle("time")}</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-800">{formatTime(timeElapsed)}</p>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Trophy className="h-5 w-5 text-purple-500" />
                            <span className="text-sm text-slate-600">{tPuzzle("difficulty")}</span>
                        </div>
                        <p className="text-lg font-bold text-slate-800">{tPuzzle(difficulty ? difficulty : "unknown")}</p>
                    </div>

                    {completedItems !== undefined && totalItems !== undefined && (
                        <div className="bg-slate-50 rounded-lg p-4">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="text-sm text-slate-600">{tPuzzle("progress")}</span>
                            </div>
                            <p className="text-lg font-bold text-slate-800">
                                {completedItems}/{totalItems}
                            </p>
                        </div>
                    )}

                    {hintsUsed !== undefined && (
                        <div className="bg-slate-50 rounded-lg p-4 col-span-2">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <span className="text-sm text-slate-600">{t("hintsUsed")}</span>
                            </div>
                            <p className="text-lg font-bold text-slate-800">{hintsUsed}</p>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-3 pt-4">
                    <Button
                        onClick={onNewGame}
                        className="bg-primary text-white hover:bg-primary py-4 px-8 text-lg font-medium flex items-center gap-2"
                    >
                        <RotateCcw className="h-5 w-5" />
                        {t("playAgain")}
                    </Button>
                    <Button
                        variant="outline"
                        onClick={onBackToActivities}
                        className="py-4 px-8 text-lg font-medium flex items-center gap-2"
                    >
                        <Home className="h-5 w-5" />
                        {t("backToActivities")}
                    </Button>
                </div>
            </Card>
        </div>
    );
}