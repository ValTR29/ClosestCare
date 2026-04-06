"use client"

import {Suspense} from "react"

import {MoCATest} from '@/components/assessments/moca'
import {AssessmentPageWrapper} from '@/components/assessments/shared'
import {mocaAssessmentConfig} from '@/config/assessments'

export const dynamic = 'force-dynamic'

function MoCAAssessmentContent() {
    return (
        <AssessmentPageWrapper
            config={mocaAssessmentConfig}
            AssessmentComponent={MoCATest}
            backUrl="/assessment"
        />
    )
}

export default function MoCAAssessmentPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-secondary">Loading assessment…</div>}>
            <MoCAAssessmentContent/>
        </Suspense>
    )
}
