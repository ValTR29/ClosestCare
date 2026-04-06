"use client"

import {Suspense} from "react"

import {TrailMakingTest} from '@/components/assessments/trail-making'
import {AssessmentPageWrapper} from '@/components/assessments/shared'
import {trailMakingAssessmentConfig} from '@/config/assessments'

export const dynamic = 'force-dynamic'

function TrailMakingAssessmentContent() {
    return (
        <AssessmentPageWrapper
            config={trailMakingAssessmentConfig}
            AssessmentComponent={TrailMakingTest}
            backUrl="/assessment"
        />
    )
}

export default function TrailMakingAssessmentPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-secondary">Loading assessment…</div>}>
            <TrailMakingAssessmentContent/>
        </Suspense>
    )
}
