import {useTranslations} from "next-intl";
import {Search} from "lucide-react";

export function PuzzleHints({hintsUsed}: { hintsUsed: number }) {

    const t = useTranslations("Sudoku");

    return (
        <div className="gap-2 p-3 hidden md:flex-">
            <Search className="h-5 w-5 text-secondary"/>
            <div>
                <p className="text-sm text-slate-500">{t("hintsUsed")}</p>
                <p className="text-2xl font-bold">{hintsUsed}</p>
            </div>
        </div>
    );
}
