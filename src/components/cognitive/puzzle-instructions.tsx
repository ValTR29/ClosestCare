"use client"

import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog"
import {Button} from "@/components/ui/button"
import {useTranslations} from "next-intl";

interface PuzzleInstructionsProps {
    instructions: string[]
    onClose: () => void
}

export function PuzzleInstructions({instructions, onClose}: PuzzleInstructionsProps) {

    const t = useTranslations("Puzzle");

    return (
        <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-3xl">{t("instructions")}</DialogTitle>
                    <DialogDescription>{t("instructionsDescription")}</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <ul className="space-y-2">
                        {instructions.map((instruction, index) => (
                            <li key={index} className="flex items-start gap-2">
                <span
                    className="bg-accent text-primary rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                                <span className="text-lg">{instruction}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex justify-end">
                    <Button onClick={onClose}>{t("gotIt")}</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
