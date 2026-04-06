import {useTranslations} from "next-intl";
import {CheckCircle2, Circle} from "lucide-react";

export function CluesPanel(
    {clues, completedClues, activeClue, onClueClick}:
    {
        clues: { across: Record<string, string>; down: Record<string, string> };
        completedClues: { across: string[]; down: string[] };
        activeClue?: string;
        onClueClick?: (clueKey: string, direction: "across" | "down") => void;
    }) {

    const t = useTranslations("Crossword");

    return (
        <div className="space-y-4 sm:space-y-6 w-full lg:max-w-sm lg:min-w-[320px] order-2 lg:order-1">
            <div>
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 text-slate-800 flex items-center gap-2">
                    <span className="text-primary">→</span>
                    {t("across")}
                </h3>
                <ul className="space-y-1 sm:space-y-2 max-h-60 sm:max-h-80 overflow-y-auto">
                    {Object.entries(clues.across)
                        .sort(([a], [b]) => {
                            const aNum = Number.parseInt(a.split("-")[2])
                            const bNum = Number.parseInt(b.split("-")[2])
                            return aNum - bNum
                        })
                        .map(([number, clue]) => {
                            const isCompleted = completedClues.across.includes(number)
                            const isActive = activeClue === number
                            return (
                                <li
                                    key={`across-${number}`}
                                    onClick={() => onClueClick?.(number, "across")}
                                    className={`p-2 sm:p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                                        isCompleted
                                            ? "bg-green-50 border-green-200 text-green-800"
                                            : isActive
                                                ? "bg-secondary border text-primary shadow-sm"
                                                : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                    }`}
                                >
                                    <div className="flex items-start gap-2">
                                        {isCompleted ? (
                                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                        ) : (
                                            <Circle className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                        )}
                                        <span className="text-xs sm:text-sm leading-relaxed">
                                            <span className="font-bold">{number.split("-")[2]}.</span> {clue}
                                        </span>
                                    </div>
                                </li>
                            )
                        })}
                </ul>
            </div>
            <div>
                <h3 className="font-bold text-base sm:text-lg mb-2 sm:mb-3 text-slate-800 flex items-center gap-2">
                    <span className="text-primary">↓</span>
                    {t("down")}
                </h3>
                <ul className="space-y-1 sm:space-y-2 max-h-60 sm:max-h-80 overflow-y-auto">
                    {Object.entries(clues.down)
                        .sort(([a], [b]) => {
                            const aNum = Number.parseInt(a.split("-")[2])
                            const bNum = Number.parseInt(b.split("-")[2])
                            return aNum - bNum
                        })
                        .map(([number, clue]) => {
                            const isCompleted = completedClues.down.includes(number)
                            const isActive = activeClue === number
                            return (
                                <li
                                    key={`down-${number}`}
                                    onClick={() => onClueClick?.(number, "down")}
                                    className={`p-2 sm:p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                                        isCompleted
                                            ? "bg-green-50 border-green-200 text-green-800"
                                            : isActive
                                                ? "bg-secondary border text-primary shadow-sm"
                                                : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                    }`}
                                >
                                    <div className="flex items-start gap-2">
                                        {isCompleted ? (
                                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                        ) : (
                                            <Circle className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                        )}
                                        <span className="text-xs sm:text-sm leading-relaxed">
                                            <span className="font-bold">{number.split("-")[2]}.</span> {clue}
                                        </span>
                                    </div>
                                </li>
                            )
                        })}
                </ul>
            </div>
        </div>
    );
}
