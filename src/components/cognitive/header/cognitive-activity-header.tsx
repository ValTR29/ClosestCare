import Link from "next/link";
import {ArrowLeft, Grid3X3, HelpCircle, RotateCcw} from "lucide-react";
import {Button} from "@/components/ui/button";
import React, {useState} from "react";
import {useTranslations} from "next-intl";
import {Difficulty} from "@/types/difficulty";
import {PuzzleProgress} from "@/components/cognitive/header/puzzle-progress";
import {PuzzleTimer} from "@/components/cognitive/header/puzzle-timer";
import {PuzzleScore} from "@/components/cognitive/header/puzzle-score";
import {PuzzleHints} from "@/components/cognitive/header/puzzle-hints";
import {PuzzleDifficulty} from "@/components/cognitive/header/puzzle-difficulty";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {DifficultySelector} from "@/components/cognitive/difficulty-selector";
import {LanguageSelector} from "@/components/language/language-selector";

export function CognitiveActivityHeader({
                                            title,
                                            icon,
                                            difficulty,
                                            setShowInstructions,
                                            timer,
                                            isActive,
                                            score,
                                            onChange,
                                            onReset,
                                            completed,
                                            total,
                                            hintsUsed,
                                        }: {
    title: string,
    icon: React.ReactNode,
    difficulty: Difficulty,
    setShowInstructions: (show: boolean) => void,
    timer: number,
    isActive: boolean,
    score: number,
    onChange?: (value: Difficulty) => void,
    onReset: () => void,
    completed: number,
    total: number,
    hintsUsed?: number,
}) {

    const t = useTranslations("Puzzle");
    const [showNewGameDialog, setShowNewGameDialog] = useState(false);
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(difficulty);

    const handleNewGame = () => {
        if (onChange) {
            setShowNewGameDialog(true);
        } else {
            onReset();
        }
    };

    const handleStartNewGame = () => {
        if (onChange) {
            onChange(selectedDifficulty);
        }
        onReset();
        setShowNewGameDialog(false);
    };

    return (
        <header className="border-b bg-white sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 lg:gap-8">
                    <div className="flex-1 w-full sm:w-auto">
                        <Link
                            href="/cognitive"
                            className="inline-flex items-center text-base sm:text-lg text-primary hover:text-primary mb-2 sm:mb-0"
                        >
                            <ArrowLeft className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5"/>
                            <span className="hidden sm:inline">{t("back")}</span>
                            <span className="sm:hidden">Back</span>
                        </Link>
                        <div className="flex items-center gap-2 sm:gap-3">
                            {icon ? icon : <Grid3X3 className="h-6 w-6 sm:h-8 sm:w-8"/>}
                            <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-800 leading-tight">{title}</h1>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 items-center w-full sm:w-auto justify-between sm:justify-end">
                        <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4 items-center">
                            <PuzzleDifficulty difficulty={difficulty}/>
                            <PuzzleProgress completed={completed} total={total}/>
                            <PuzzleTimer seconds={timer} isActive={isActive}/>
                            <PuzzleScore score={score}/>
                            {hintsUsed !== undefined && <PuzzleHints hintsUsed={hintsUsed}/>}
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="hidden sm:block">
                                <LanguageSelector />
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowInstructions(true)}
                                aria-label="Show instructions"
                                className="p-2 sm:p-3 lg:p-4"
                            >
                                <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5"/>
                                <span className="ml-1 sm:hidden text-xs">Help</span>
                            </Button>
                            <Button
                                onClick={handleNewGame}
                                size="sm"
                                aria-label="Start new game"
                                className="bg-primary text-white hover:bg-primary p-2 sm:p-3 lg:p-4 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm lg:text-base"
                            >
                                <RotateCcw className="h-3 w-3 sm:h-4 sm:w-4"/>
                                <span className="hidden sm:inline">{t("newGame")}</span>
                                <span className="sm:hidden">New</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={showNewGameDialog} onOpenChange={setShowNewGameDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader className="text-center pb-2">
                        <DialogTitle className="text-3xl font-bold text-slate-800 mb-3">
                            {t("newGameTitle")}
                        </DialogTitle>
                        <DialogDescription className="text-lg text-slate-600">
                            {t("newGameDescription")}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="pb-4">
                        <DifficultySelector
                            difficulty={selectedDifficulty}
                            onChange={setSelectedDifficulty}
                        />
                    </div>

                    <DialogFooter className="flex flex-col gap-4 pt-6">
                        <Button
                            variant="outline"
                            onClick={() => setShowNewGameDialog(false)}
                            className="py-6 px-8 font-medium flex-1"
                        >
                            {t("cancel")}
                        </Button>
                        <Button
                            onClick={handleStartNewGame}
                            className="bg-primary text-white hover:bg-primary py-6 px-8 font-medium"
                        >
                            {t("startGame")}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </header>
    )
}