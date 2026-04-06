// @ts-nocheck
"use client"
// @ts-nocheck

import {useState} from "react"
import {useTranslations} from "next-intl"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card"
import {BookOpen, CheckCircle, Clock, Heart, HelpCircle, Play, Shield, Volume2} from "lucide-react"
import {BackButton} from "@/components/ui/back-button"
import {LanguageSelector} from "@/components/language/language-selector"

interface SectionInfo {
    id: string
    name: string
    description: string
    maxScore: number
}

interface AssessmentOnboardingProps {
    assessmentTitle: string
    estimatedTime: number
    totalQuestions: number
    description: string
    sampleQuestions: string[]
    onStartAssessment: () => void
    onPracticeMode?: () => void
    backUrl: string
    maxScore?: number
    domains?: string[]
    aboutContent?: string
    sections?: SectionInfo[]
    disclaimer?: string
    isPracticeMode?: boolean
}

export function AssessmentOnboarding({
                                         assessmentTitle,
                                         estimatedTime,
                                         totalQuestions,
                                         description,
                                         sampleQuestions,
                                         onStartAssessment,
                                         onPracticeMode,
                                         backUrl,
                                         maxScore,
                                         domains,
                                         aboutContent,
                                         sections,
                                         disclaimer,
                                         isPracticeMode = false
                                     }: AssessmentOnboardingProps) {

    const t = useTranslations("assessments.onboarding")
    const tAssessments = useTranslations("assessments")
    const [preparationChecks, setPreparationChecks] = useState({
        quietSpace: false,
        comfortable: false,
        goodLighting: false,
        ready: false
    })

    const handleCheckboxChange = (check: keyof typeof preparationChecks) => {
        setPreparationChecks(prev => ({...prev, [check]: !prev[check]}))
    }

    const allChecksComplete = Object.values(preparationChecks).every(Boolean)

    const sampleQuestionsTitle = (() => {
        try { return tAssessments("sampleQuestionsTitle") }
        catch { return "Sample questions" }
    })()

    return (
        <div className="min-h-screen bg-gray-50 pt-8 pb-16">
            <div className="container mx-auto px-6 max-w-4xl">

                {/* Back + Language */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <BackButton href={backUrl} size="lg" className="text-base font-medium text-gray-700 hover:text-gray-900">
                        {t("backToAssessments")}
                    </BackButton>
                    <LanguageSelector/>
                </div>

                {/* Header — title + description only */}
                <Card className="border-gray-200 shadow-md mb-5 text-center">
                    <CardContent className="px-8 pt-8 pb-7">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="h-8 w-8 text-blue-600"/>
                        </div>
                        <h1 className="text-3xl font-semibold text-gray-900 mb-2 select-text">
                            {assessmentTitle}
                        </h1>
                        <p className="text-base text-gray-500 select-text max-w-2xl mx-auto leading-relaxed">
                            {description}
                        </p>
                    </CardContent>
                </Card>

                {/* Stat tiles — standalone row */}
                <div className={`grid gap-3 mb-5 ${maxScore ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg shadow-sm p-5 text-center">
                        <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2"/>
                        <div className="font-semibold text-blue-900 text-base">{estimatedTime} {t("minutesTime")}</div>
                        <div className="text-xs text-blue-600 mt-0.5">{t("estimatedTime")}</div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg shadow-sm p-5 text-center">
                        <HelpCircle className="h-6 w-6 text-blue-600 mx-auto mb-2"/>
                        <div className="font-semibold text-blue-900 text-base">{totalQuestions} {totalQuestions === 1 ? t('task') : t('tasks')}</div>
                        <div className="text-xs text-blue-600 mt-0.5">{t("toComplete")}</div>
                    </div>
                    {maxScore && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg shadow-sm p-5 text-center">
                            <CheckCircle className="h-6 w-6 text-blue-600 mx-auto mb-2"/>
                            <div className="font-semibold text-blue-900 text-base">{maxScore} {t("pointsAbbreviation")}</div>
                            <div className="text-xs text-blue-600 mt-0.5">{t("maxScore")}</div>
                        </div>
                    )}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg shadow-sm p-5 text-center">
                        <Shield className="h-6 w-6 text-blue-600 mx-auto mb-2"/>
                        <div className="font-semibold text-blue-900 text-base">{t("privateAndSafe")}</div>
                        <div className="text-xs text-blue-600 mt-0.5">{t("dataSecure")}</div>
                    </div>
                </div>

                {/* Domains — standalone, no card */}
                {domains && domains.length > 0 && (
                    <div className="mb-5 px-1">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                            {t("cognitiveAreasAssessed")}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {domains.map((domain, index) => (
                                <span key={index} className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize border border-blue-200">
                                    {domain}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Sample Questions */}
                {sampleQuestions.length > 0 && (
                    <Card className="border-gray-200 shadow-sm mb-4">
                        <CardHeader className="border-b border-gray-100 px-8 pt-5 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl text-gray-900 font-semibold">
                                <BookOpen className="h-5 w-5 text-blue-600"/>
                                {sampleQuestionsTitle}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pt-4 pb-6">
                            <ul className="space-y-2 text-gray-700">
                                {sampleQuestions.map((question, index) => (
                                    <li key={index} className="flex gap-3 leading-relaxed select-text">
                                        <span className="text-blue-400 font-semibold flex-shrink-0">{index + 1}.</span>
                                        <span>{question}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}

                {/* About This Assessment */}
                {(aboutContent || sections) && !isPracticeMode && (
                    <Card className="border-gray-200 shadow-sm mb-4">
                        <CardHeader className="border-b border-gray-100 px-8 pt-5 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl text-gray-900 font-semibold">
                                <BookOpen className="h-5 w-5 text-blue-600"/>
                                {t("aboutThisAssessment")}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pt-4 pb-6 space-y-5">
                            {aboutContent && (
                                <div className="border-l-4 border-blue-300 bg-blue-50 px-5 py-4 rounded-r">
                                    <p className="text-gray-700 text-base leading-relaxed">{aboutContent}</p>
                                </div>
                            )}
                            {sections && sections.length > 0 && (
                                <div>
                                    <h3 className="font-semibold mb-3 text-gray-900 text-base">{t("sectionsOverview")}</h3>
                                    <div className="space-y-2">
                                        {sections.map((section, index) => (
                                            <div key={section.id} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition-colors">
                                                <div className="bg-blue-100 text-blue-700 rounded w-9 h-9 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                                                    {index + 1}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <span className="font-semibold text-gray-900 text-sm block">{section.name}</span>
                                                    <p className="text-xs text-gray-500 mt-0.5">{section.description}</p>
                                                </div>
                                                <span className="text-xs text-gray-600 font-semibold bg-gray-100 px-2.5 py-1.5 rounded border border-gray-200 flex-shrink-0">
                                                    {section.maxScore} {t("pointsAbbreviation")}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {disclaimer && (
                                <div className="border-l-4 border-blue-300 bg-blue-50 px-5 py-4 rounded-r">
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        <strong className="text-gray-800">{t("disclaimerLabel")}:</strong> {disclaimer}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* Preparation Checklist */}
                <Card className="border-gray-200 shadow-sm mb-8">
                    <CardHeader className="border-b border-gray-100 px-8 pt-5 pb-4">
                        <CardTitle className="flex items-center gap-3 text-xl text-gray-900 font-semibold">
                            <Heart className="h-5 w-5 text-blue-600"/>
                            {t("preparationChecklist")}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-8 pt-4 pb-6 space-y-4">
                        <p className="text-sm text-gray-500 leading-relaxed select-text">{t("makeComfortable")}</p>
                        <div className="space-y-2">
                            {[
                                {key: 'quietSpace', label: t('quietSpace')},
                                {key: 'comfortable', label: t('comfortable')},
                                {key: 'goodLighting', label: t('goodLighting')},
                                {key: 'ready', label: t('ready')}
                            ].map(({key, label}) => (
                                <label key={key} className={`flex items-center gap-4 cursor-pointer p-4 rounded-lg border transition-all ${
                                    preparationChecks[key as keyof typeof preparationChecks]
                                        ? 'bg-blue-50 border-blue-300'
                                        : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-blue-200'
                                }`}>
                                    <input
                                        type="checkbox"
                                        checked={preparationChecks[key as keyof typeof preparationChecks]}
                                        onChange={() => handleCheckboxChange(key as keyof typeof preparationChecks)}
                                        className="w-5 h-5 text-blue-600 rounded border-gray-300 accent-blue-600 focus:ring-blue-500 focus:ring-2"
                                    />
                                    <span className="text-gray-800 select-text text-sm font-medium">{label}</span>
                                </label>
                            ))}
                        </div>
                        {allChecksComplete && (
                            <div className="flex items-center gap-3 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
                                <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0"/>
                                <span className="text-blue-900 font-semibold text-sm select-text">{t("greatReady")}</span>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    {onPracticeMode && (
                        <button
                            onClick={onPracticeMode}
                            className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-lg font-medium text-base hover:bg-gray-50 transition-colors cursor-pointer border border-gray-300 shadow-sm"
                        >
                            <Volume2 className="h-5 w-5"/>
                            {t("practiceFirst")}
                        </button>
                    )}
                    <button
                        onClick={onStartAssessment}
                        disabled={!allChecksComplete}
                        className={`flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-medium text-base transition-all duration-200 ${
                            allChecksComplete
                                ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer shadow-md hover:shadow-lg'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                        }`}
                    >
                        <Play className="h-5 w-5"/>
                        {allChecksComplete ? tAssessments("startAssessment") : t("completeChecklistFirst")}
                    </button>
                </div>

            </div>
        </div>
    )
}
