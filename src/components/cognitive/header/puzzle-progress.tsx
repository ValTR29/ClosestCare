import {useTranslations} from "next-intl";
import {Award} from "lucide-react";

export function PuzzleProgress({completed, total}:
                               { completed: number; total: number; }) {

    const t = useTranslations("Puzzle");

    return (
        <div className="flex gap-2 p-3">
            <Award className="h-5 w-5 text-secondary"/>
            <div>
                <p className="text-sm text-slate-500">{t("progress")}</p>
                <p className="text-2xl font-bold">{completed} / {total}</p>
            </div>
        </div>
    );
}
