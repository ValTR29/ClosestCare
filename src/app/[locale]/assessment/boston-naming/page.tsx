"use client"

import {Suspense} from "react"

import {BostonNamingTest} from '@/components/assessments/boston-naming'
import {AssessmentPageWrapper} from '@/components/assessments/shared'
import {bostonNamingAssessmentConfig} from '@/config/assessments'

export const dynamic = 'force-dynamic'

function BostonNamingAssessmentContent() {
    return (
        <AssessmentPageWrapper
            config={bostonNamingAssessmentConfig}
            AssessmentComponent={BostonNamingTest}
            backUrl="/assessment"
        />
    )
}

export default function BostonNamingAssessmentPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-secondary">Loading assessment…</div>}>
            <BostonNamingAssessmentContent/>
        </Suspense>
    )
}
