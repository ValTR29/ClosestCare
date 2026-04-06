import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {Award} from "lucide-react";
import {useTranslations} from "next-intl";

interface CognitiveCompleteMessageProps {
    isCorrect: boolean;
    isComplete: boolean;
    timer: number;
    score: number;
}

export default function CognitiveCompleteMessage({isCorrect, isComplete, timer, score}: CognitiveCompleteMessageProps) {

    const t = useTranslations("Completed");

    return (
        <>
            {isComplete && (
                <Alert className={`${isCorrect ? "bg-secondary border" : "bg-red-50 border-red-200"}`}>
                    {isCorrect ? (
                        <>
                            <Award className="h-5 w-5 text-secondary"/>
                            <AlertTitle className="text-primary">{t('congratulations')}</AlertTitle>
                            <AlertDescription className="text-primary">
                                {t('completedIn', {timer, score})}
                            </AlertDescription>
                        </>
                    ) : (
                        <>
                            <AlertTitle className="text-red-700">{t('almostThere')}</AlertTitle>
                            <AlertDescription className="text-red-600">
                                {t('checkAnswers')}
                            </AlertDescription>
                        </>
                    )}
                </Alert>
            )}
        </>
    );
}