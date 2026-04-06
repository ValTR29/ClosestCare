import {useTranslations} from "next-intl";

export function ProgressPanel({completed, total}:
                              { completed: number; total: number; }) {

    const t = useTranslations("Puzzle");

    return (
        <div className="space-y-4 px-2">
            <div className="flex justify-between items-center font-bold">
                <span className="text-lg">{t("progress")}:</span>
                <span className="text-lg">
              {completed} / {total}
            </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4">
                <div
                    className="bg-primary h-4 rounded-full transition-all duration-500"
                    style={{width: `${(completed / total) * 100}%`}}
                />
            </div>
        </div>
    );
}
