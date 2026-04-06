"use client"

import React from "react";
import {useTranslations} from "next-intl";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {BackButton} from "@/components/ui/back-button";
import {LanguageSelector} from "@/components/language/language-selector";
import {DifficultySelector} from "@/components/cognitive/difficulty-selector";
import {BookOpen, Brain, Play, Trophy, Clock, Lightbulb} from "lucide-react";
import {Difficulty} from "@/types/difficulty";

interface GameStartingScreenProps {
    gameTitle: string;
    gameDescription: string;
    gameIcon: React.ReactNode;
    selectedDifficulty: Difficulty;
    onDifficultyChange: (difficulty: Difficulty) => void;
    onStartGame: () => void;
    backUrl?: string;
    gameInstructions?: string[];
    gameTips?: string[];
    estimatedTime?: number;
    cognitiveAreas?: string[];
}

export function GameStartingScreen({
                                       gameTitle,
                                       gameDescription,
                                       gameIcon,
                                       selectedDifficulty,
                                       onDifficultyChange,
                                       onStartGame,
                                       backUrl = "/cognitive",
                                       gameInstructions = [],
                                       gameTips = [],
                                       estimatedTime = 5,
                                       cognitiveAreas = []
                                   }: GameStartingScreenProps) {
    const t = useTranslations("GameStart");
    const tPuzzle = useTranslations("Puzzle");
    const tOnboarding = useTranslations("assessments.onboarding");

    return (
        <div className="min-h-screen pt-8 pb-12 bg-gray-50">
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Back + Language Controls */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <BackButton
                        href={backUrl}
                        size="lg"
                        className="text-base font-medium text-gray-700 hover:text-gray-900"
                    >
                        {tPuzzle("back")}
                    </BackButton>
                    <div className="flex justify-end">
                        <LanguageSelector/>
                    </div>
                </div>

                {/* Welcome Header */}
                <Card className="border-gray-200 mb-8 bg-white">
                    <CardHeader className="border-b border-gray-100 px-8 pt-6 pb-6 text-center">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            {gameIcon}
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-3 select-text">
                            {gameTitle}
                        </h1>
                        <p className="text-lg text-gray-600 select-text max-w-2xl mx-auto leading-relaxed">
                            {gameDescription}
                        </p>
                    </CardHeader>
                    <CardContent className="px-8 pt-2 pb-6">
                        {/* Key Information */}
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                                <Clock className="h-7 w-7 text-blue-600 mx-auto mb-3"/>
                                <div className="font-semibold text-blue-900 text-base text-center">
                                    {estimatedTime} {tOnboarding("minutesTime")}
                                </div>
                                <div className="text-sm text-blue-700 text-center">{tOnboarding("estimatedTime")}</div>
                            </div>
                            <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                                <Brain className="h-7 w-7 text-blue-600 mx-auto mb-3"/>
                                <div className="font-semibold text-blue-900 text-base text-center">
                                    {t("cognitiveTraining")}
                                </div>
                                <div className="text-sm text-blue-700 text-center">{t("funAndEngaging")}</div>
                            </div>
                            <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                                <Trophy className="h-7 w-7 text-blue-600 mx-auto mb-3"/>
                                <div className="font-semibold text-blue-900 text-base text-center">
                                    {t("trackProgress")}
                                </div>
                                <div className="text-sm text-blue-700 text-center">{t("improveSkills")}</div>
                            </div>
                        </div>

                        {/* Cognitive Areas */}
                        {cognitiveAreas && cognitiveAreas.length > 0 && (
                            <div className="mt-6 p-5 rounded-lg border border-gray-200 bg-white">
                                <h3 className="font-semibold text-gray-900 mb-3 text-base">
                                    {tOnboarding("cognitiveAreasAssessed")}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {cognitiveAreas.map((area, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize"
                                        >
                                            {area}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Main Content - Side by Side */}
                <div className="grid lg:grid-cols-2 gap-8 mb-8">
                    {/* Left: Difficulty Selection */}
                    <Card className="border-gray-200 bg-white h-fit">
                        <CardHeader className="border-b border-gray-100 px-8 pt-6 pb-5">
                            <CardTitle className="flex items-center gap-3 text-2xl text-gray-900 font-semibold">
                                <Trophy className="h-7 w-7 text-blue-600"/>
                                {t("chooseDifficulty")}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pt-6 pb-6 space-y-6">
                            <p className="text-gray-700 text-base leading-relaxed select-text">
                                {t("selectDifficultyAndStart")}
                            </p>

                            <DifficultySelector
                                difficulty={selectedDifficulty}
                                onChange={onDifficultyChange}
                            />

                            <button
                                onClick={onStartGame}
                                disabled={!selectedDifficulty}
                                className={`w-full px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 ${
                                    selectedDifficulty
                                        ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 cursor-pointer shadow-md transform hover:scale-105'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }`}
                            >
                                <div className="flex items-center justify-center gap-3">
                                    <Play className="h-6 w-6"/>
                                    {t("startGame")}
                                </div>
                            </button>
                        </CardContent>
                    </Card>

                    {/* Right: Instructions and Tips */}
                    <div className="space-y-8">
                        {/* How to Play */}
                        {gameInstructions.length > 0 && (
                            <Card className="border-gray-200 bg-white">
                                <CardHeader className="border-b border-gray-100 px-8 pt-6 pb-5">
                                    <CardTitle className="flex items-center gap-3 text-2xl text-gray-900 font-semibold">
                                        <BookOpen className="h-7 w-7 text-blue-600"/>
                                        {t("howToPlay")}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="px-8 pt-6 pb-6">
                                    <ul className="space-y-4">
                                        {gameInstructions.map((instruction, index) => (
                                            <li key={index} className="flex items-start gap-4">
                                                <div className="bg-blue-100 text-blue-700 rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                                                    {index + 1}
                                                </div>
                                                <span className="text-gray-700 text-base leading-relaxed select-text pt-0.5">
                                                    {instruction}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        )}

                        {/* Tips */}
                        {gameTips.length > 0 && (
                            <Card className="border-gray-200 bg-white">
                                <CardHeader className="border-b border-gray-100 px-8 pt-6 pb-5">
                                    <CardTitle className="flex items-center gap-3 text-2xl text-gray-900 font-semibold">
                                        <Lightbulb className="h-7 w-7 text-blue-600"/>
                                        {t("tipsForSuccess")}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="px-8 pt-6 pb-6">
                                    <ul className="space-y-3">
                                        {gameTips.map((tip, index) => (
                                            <li key={index}
                                                className="text-gray-700 text-base leading-relaxed select-text flex items-start gap-3">
                                                <span className="text-blue-600 font-bold mt-1">•</span>
                                                <span>{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
