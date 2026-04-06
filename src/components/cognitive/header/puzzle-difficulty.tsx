import {useTranslations} from "next-intl";
import {Search} from "lucide-react";
import {Difficulty} from "@/types/difficulty";

export function PuzzleDifficulty({difficulty}: { difficulty: Difficulty }) {

    const t = useTranslations("Puzzle");

    return (
        <div className="flex gap-2 p-3">
            <Search className="h-5 w-5 text-secondary"/>
            <div>
                <p className="text-sm text-slate-500">{t("difficulty")}</p>
                <p className="text-2xl font-bold">{difficulty ? t(difficulty) : t("unkImprvnown")}</p>
            </div>
        </div>
    );
}
