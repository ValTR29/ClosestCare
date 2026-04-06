"use client"

import Link from "next/link";
import Image from "next/image";
import {useTranslations} from "next-intl";

import type {CognitiveActivity} from "@/types/cognitive-activity";
import type {MindfulnessActivity} from "@/types/mindfulness-activity";
import {PhysicalActivity} from "@/types/physical-activity";
import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import { Brain, Star, Clock, ChevronRight, Dumbbell, ClipboardList, Heart } from "lucide-react";

interface ActivityCardProps {
    activity: PhysicalActivity | CognitiveActivity | MindfulnessActivity;
    type: "physical" | "cognitive" | "mindfulness";
}

export function ActivityCard({activity, type}: ActivityCardProps) {
    const t = useTranslations('physical');
    const tCommon = useTranslations('common');
    const tDifficulty = useTranslations('Difficulty');
    const {title, description, duration, difficulty} = activity;

    const areas: string[] =
        "category" in activity
            ? [activity.category]
            : "cognitiveAreas" in activity
                ? activity.cognitiveAreas
                : activity.mindfulnessAreas;

    const getHref = () => {
        if ("isInstrument" in activity && activity.isInstrument && "gameUrl" in activity && activity.gameUrl) {
            return activity.gameUrl;
        }
        return `/${type}/${activity.id}`;
    };

    // Get type-specific icon (keeping blue theme for all)
    const getTypeConfig = () => {
        // Check if it's an assessment first
        if ("isInstrument" in activity && activity.isInstrument) {
            return {
                icon: ClipboardList,
                bgGradient: "from-blue-600/10 to-blue-500/10",
                iconColor: "text-blue-500",
                label: tCommon("activityType.assessment")
            };
        }

        // Then check the regular type
        switch (type) {
            case "physical":
                return {
                    icon: Dumbbell,
                    bgGradient: "from-slate-100 to-slate-200",
                    iconColor: "text-blue-500",
                    label: tCommon("activityType.physical")
                };
            case "cognitive":
                return {
                    icon: Brain,
                    bgGradient: "from-slate-100 to-slate-200",
                    iconColor: "text-blue-500",
                    label: tCommon("activityType.cognitive")
                };
            case "mindfulness":
                return {
                    icon: Heart,
                    bgGradient: "from-slate-100 to-slate-200",
                    iconColor: "text-blue-500",
                    label: tCommon("activityType.mindfulness")
                };
            default:
                return {
                    icon: Brain,
                    bgGradient: "from-slate-100 to-slate-200",
                    iconColor: "text-blue-500",
                    label: tCommon("activityType.activity")
                };
        }
    };

    const typeConfig = getTypeConfig();
    const imageUrl = "image" in activity && activity.image ? activity.image : null;


    return (
        <Link
            href={getHref()}
            className="group block z-2 rounded-xl"
            role="button"
            tabIndex={0}
            aria-label={`View ${title} activity`}
        >
            <Card
                className="h-full transition-all duration-300 transform hover:scale-[1.02] border-border overflow-hidden pt-0 min-h-[400px] focus-within:ring-4 focus-within:ring-blue-500 focus-within:ring-opacity-50 rounded-xl"
            >
                <CardHeader className="p-0 relative">
                    <div className="h-48 w-full overflow-hidden relative bg-slate-100 flex items-center justify-center">
                        {imageUrl ? (
                            <>
                                <Image
                                    src={imageUrl}
                                    alt={title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent transition-opacity duration-300 group-hover:opacity-10" />
                            </>
                        ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${typeConfig.bgGradient} flex items-center justify-center`}>
                                <typeConfig.icon className={`h-20 w-20 ${typeConfig.iconColor} opacity-40`} />
                            </div>
                        )}

                        {/* Visual hover indicator */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-white/90 rounded-full p-2 shadow-lg">
                                <ChevronRight className="h-5 w-5 text-primary" />
                            </div>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="px-6 pb-6 space-y-4">
                    {/* Badges with larger touch targets */}
                    <div className="flex flex-wrap gap-2 items-center">
                        <div className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold transition-colors duration-300 flex items-center gap-2 min-h-[44px]">
                            <Clock className="h-4 w-4" />
                            <span>{duration} {t('minActivity')}</span>
                        </div>
                        <div className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold flex items-center gap-2 min-h-[44px]">
                            <Star className="h-4 w-4" />
                            <span>{tDifficulty(difficulty.toLowerCase() as "easy" | "moderate" | "medium" | "challenging" | "adjustable")}</span>
                        </div>
                    </div>

                    {/* Title with better hierarchy */}
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 select-text">
                        {title}
                    </h2>

                    {/* Visual separator */}
                    <div className="h-1 w-16 bg-slate-200 rounded-full group-hover:w-24 group-hover:bg-blue-400 transition-all duration-300"></div>

                    {/* Description with better readability */}
                    <p className="text-lg text-gray-700 leading-relaxed font-normal line-clamp-3 select-text">
                        {description}
                    </p>

                    {/* Areas with simplified display */}
                    <div className="pt-2">
                        <div className="flex flex-wrap gap-2">
                            {areas.slice(0, 2).map((area, index) => (
                                <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-sm px-3 py-1 border-slate-200 text-slate-700 font-medium select-text min-h-[32px] flex items-center"
                                >
                                    {area}
                                </Badge>
                            ))}
                            {areas.length > 2 && (
                                <Badge
                                    variant="outline"
                                    className="text-sm px-3 py-1 border-gray-200 text-gray-600 font-medium min-h-[32px] flex items-center"
                                >
                                    +{areas.length - 2} more
                                </Badge>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    )
}
