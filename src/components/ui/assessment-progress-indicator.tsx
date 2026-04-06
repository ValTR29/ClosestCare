'use client'

import { useTranslations } from 'next-intl'

interface SectionInfo {
    id: string
    name: string
    maxScore?: number
}

interface AssessmentProgressIndicatorProps {
    currentStep: string
    sections: SectionInfo[]
    translationKey?: string
}

export function AssessmentProgressIndicator({
                                                currentStep,
                                                sections,
                                                translationKey
                                            }: AssessmentProgressIndicatorProps) {
    const t = useTranslations()
    const currentIndex = sections.findIndex(s => s.id === currentStep)
    const progress = ((currentIndex + 1) / sections.length) * 100

    const progressLabel = translationKey ? t(`${translationKey}.progress`, { fallback: 'Progress' }) : 'Progress'

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">{progressLabel}</span>
                <span className="text-sm text-gray-600">
          {currentIndex + 1} of {sections.length}
        </span>
            </div>

            <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                <div
                    className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                    style={{width: `${progress}%`}}
                />
            </div>
        </div>
    )
}
