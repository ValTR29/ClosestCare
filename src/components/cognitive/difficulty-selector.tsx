"use client"

import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group"
import {Label} from "@/components/ui/label"
import {useTranslations} from "next-intl";
import type {Difficulty} from "@/types/difficulty"

interface DifficultySelectorProps {
    difficulty: Difficulty
    onChange: (difficulty: Difficulty) => void
}

export function DifficultySelector({difficulty, onChange}: DifficultySelectorProps) {

    const t = useTranslations("Puzzle");

    return (
        <div className="space-y-4">
            {/*<Label className="text-xl font-medium text-slate-800">{t("difficultyLabel")}</Label>*/}
            <RadioGroup value={difficulty || "easy"} onValueChange={(value) => onChange(value as Difficulty)}
                        className="flex flex-col gap-3">
                <div className="flex items-start space-x-4 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer"
                     onClick={() => onChange("easy")}>
                    <RadioGroupItem value="easy" id="difficulty-easy" className="w-5 h-5 mt-1"/>
                    <div className="flex-1">
                        <Label htmlFor="difficulty-easy"
                               className="cursor-pointer text-lg font-medium block">{t("easy")}</Label>
                        <p className="text-sm text-slate-600 mt-1">{t("easyDescription")}</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer"
                     onClick={() => onChange("medium")}>
                    <RadioGroupItem value="medium" id="difficulty-medium" className="w-5 h-5 mt-1"/>
                    <div className="flex-1">
                        <Label htmlFor="difficulty-medium"
                               className="cursor-pointer text-lg font-medium block">{t("medium")}</Label>
                        <p className="text-sm text-slate-600 mt-1">{t("mediumDescription")}</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4 p-3 rounded-lg border hover:bg-slate-50 cursor-pointer"
                     onClick={() => onChange("hard")}>
                    <RadioGroupItem value="hard" id="difficulty-hard" className="w-5 h-5 mt-1"/>
                    <div className="flex-1">
                        <Label htmlFor="difficulty-hard"
                               className="cursor-pointer text-lg font-medium block">{t("hard")}</Label>
                        <p className="text-sm text-slate-600 mt-1">{t("hardDescription")}</p>
                    </div>
                </div>
            </RadioGroup>
        </div>
    );
}
