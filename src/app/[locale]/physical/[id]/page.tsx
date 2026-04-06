"use client"

import {useTranslations} from "next-intl"
import {useTranslatedActivities} from "@/lib/get-translated-activities"
import {ExerciseSession} from "@/components/physical/exercise-session"

import {Activity as ActivityIcon, CheckCircle2, Clock, MessageSquareWarning, Play, TrendingUp} from "lucide-react"
import {FavoriteButton} from "@/components/favorites/favorite-button"
import {PrintButton} from "@/components/print-button"
import {ActivityVideo} from "@/components/activity/activity-video"
import {Badge} from "@/components/ui/badge"
import {Button} from "@/components/ui/button"
import {useParams, useRouter} from "next/navigation"
import {useCallback, useEffect, useRef, useState} from "react"
import {BackButton} from "@/components/ui/back-button"
import Link from "next/link"
import {DifficultyIndicator} from "@/components/physical/difficulty-indicator"

export default function PhysicalActivityDetailPage() {

    const params = useParams<{ id: string; locale: string }>()
    const router = useRouter()
    const t = useTranslations("physical-detail")
    const activityFilter = useTranslations("ActivityFilter")
    const focusAreaTranslations = useTranslations("FocusAreas")
    const activityId = Number.parseInt(params.id || "")
    const locale = params.locale
    const basePhysicalPath = locale ? `/${locale}/physical` : "/physical"
    const detailPath = `${basePhysicalPath}/${activityId}`
    const progressPath = `${basePhysicalPath}/progress`

    // Get translated activities
    const translatedActivities = useTranslatedActivities()
    const activity = translatedActivities.find((a) => a.id === activityId)
    const sessionContainerRef = useRef<HTMLDivElement | null>(null)
    const [showSession, setShowSession] = useState(false)

    const focusAreaLabel = activityFilter("focus-area")

    // Helper to translate focus areas
    const translateFocusArea = (area: string) => {
        // Convert area name to translation key (e.g., "Hips and Glutes" -> "hips-and-glutes")
        const key = area.toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[()]/g, '')
        return focusAreaTranslations(key)
    }

    useEffect(() => {
        if (showSession && sessionContainerRef.current) {
            sessionContainerRef.current.scrollIntoView({behavior: "smooth", block: "start"})
        }
    }, [showSession])

    const handleStartSession = useCallback(() => {
        setShowSession(true)

        requestAnimationFrame(() => {
            sessionContainerRef.current?.scrollIntoView({behavior: "smooth", block: "start"})
        })
    }, [])

    const handleExitSession = useCallback(() => {
        setShowSession(false)
        router.replace(detailPath, {scroll: false})
        window.scrollTo({top: 0, behavior: 'smooth'})
    }, [detailPath, router])

    if (!activity) {
        return (
            <div className="container mx-auto px-4 py-8">
                {t("not-found")}
            </div>
        )
    }

    const focusAreas = activity.focusAreas ?? []

    const focusAreaHeading = focusAreas.length > 1
        ? `${focusAreaLabel} (${focusAreas.length})`
        : focusAreaLabel

    const preparationChecklist = [
        t("preparation.checklist.space"),
        t("preparation.checklist.chair"),
        t("preparation.checklist.water"),
        t("preparation.checklist.warmup")
    ]

    return (
        <div className="px-4">
            <div className="container mx-auto px-4 md:py-6 pt-12">
                <div className="flex flex-wrap justify-between items-start pt-4 gap-4">
                    <div className="flex flex-col gap-4">
                        <BackButton
                            href={basePhysicalPath}
                        >
                            {t("back")}
                        </BackButton>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{activity.title}</h1>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <PrintButton />
                        <FavoriteButton
                            activity={{
                                id: activity.id,
                                title: activity.title,
                                type: "physical",
                                image: activity.image,
                            }}
                        />
                    </div>
                </div>
            </div>

            <main className="container mx-auto py-8">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div className="space-y-8">
                        <div className="grid gap-6 lg:grid-cols-[1fr,auto] items-start">
                            <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-200">
                                <ActivityVideo src={activity.videoUrl} title={activity.title} fillContainer/>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Badge variant="outline" className="text-base px-3 py-1">
                                    <Clock className="h-4 w-4 mr-2 text-blue-600"/>
                                    {activity.duration} {t("minutes")}
                                </Badge>
                                <DifficultyIndicator level={activity.difficulty}/>
                            </div>

                            <p className="text-slate-700 leading-relaxed">
                                {activity.longDescription}
                            </p>

                            <div className="space-y-6 my-4 pb-8 border-b md:border-none">
                                {focusAreas.length > 0 && (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center">
                                                <ActivityIcon className="h-5 w-5 text-blue-600"/>
                                            </div>
                                            <h3 className="text-lg font-semibold text-slate-900">
                                                {focusAreaHeading}
                                            </h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {focusAreas.map((area) => (
                                                <Badge key={area} variant="secondary"
                                                       className="bg-slate-100 text-slate-700">
                                                    {translateFocusArea(area)}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/*{activity.benefits && activity.benefits.length > 0 && (*/}
                                {/*    <div className="space-y-4">*/}
                                {/*        <div className="flex items-center gap-3">*/}
                                {/*            <div*/}
                                {/*                className="h-10 w-10 rounded-2xl bg-blue-600/10 flex items-center justify-center">*/}
                                {/*                <SmilePlus className="h-5 w-5 text-blue-600"/>*/}
                                {/*            </div>*/}
                                {/*            <h3 className="text-lg font-semibold text-slate-900">{t("benefits")}</h3>*/}
                                {/*        </div>*/}
                                {/*        <ul className="space-y-2">*/}
                                {/*            {activity.benefits.slice(0, 6).map((benefit, index) => (*/}
                                {/*                <li key={index}*/}
                                {/*                    className="flex items-start gap-2 text-sm text-slate-700">*/}
                                {/*                    <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5"/>*/}
                                {/*                    <span>{benefit}</span>*/}
                                {/*                </li>*/}
                                {/*            ))}*/}
                                {/*        </ul>*/}
                                {/*    </div>*/}
                                {/*)}*/}
                            </div>
                        </div>
                    </div>

                    <aside className="space-y-6">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-2xl bg-blue-600/10 flex items-center justify-center">
                                        <Play className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase font-semibold tracking-wide text-blue-600">
                                            {t("preparation.title")}
                                        </p>
                                        <h2 className="text-2xl font-bold text-slate-900">{t("preparation.heading")}</h2>
                                    </div>
                                </div>
                                <p className="text-slate-600 leading-relaxed">
                                    {t("preparation.description")}
                                </p>

                                <ul className="space-y-2">
                                    {preparationChecklist.map((item, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm text-slate-700">
                                            <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                {activity.safetyTips && activity.safetyTips.length > 0 && (
                                    <div className="rounded-xl border border-blue-100 bg-white/80 px-4 py-3 space-y-2">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                                            <MessageSquareWarning className="h-4 w-4 text-blue-600" />
                                            {t("safety.title")}
                                        </div>
                                        <ul className="space-y-2">
                                            {activity.safetyTips.slice(0, 3).map((tip, index) => (
                                                <li key={index} className="text-sm text-slate-600">
                                                    {tip}
                                                </li>
                                            ))}
                                            {activity.safetyTips.length > 3 && (
                                                <li className="text-xs text-slate-500">
                                                    {t("safety.more", {count: activity.safetyTips.length - 3})}
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    <Button
                                        size="lg"
                                        className="w-full bg-blue-600 hover:bg-blue-700"
                                        onClick={handleStartSession}
                                        disabled={showSession}
                                    >
                                        <Play className="h-5 w-5 mr-2" />
                                        {showSession ? t("buttons.sessionInProgress") : t("buttons.startSession")}
                                    </Button>

                                    <Link href={progressPath}>
                                        <Button
                                            size="lg"
                                            variant="outline"
                                            className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                                        >
                                            <TrendingUp className="h-5 w-5 mr-2" />
                                            {t("buttons.viewProgress")}
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                    </aside>
                </div>
            </main>

            {showSession && (
                <div ref={sessionContainerRef} className="mt-12 -mx-4 md:-mx-0">
                    <ExerciseSession
                        activity={activity}
                        onExit={handleExitSession}
                        autoStart
                    />
                </div>
            )}
        </div>
    )
}
