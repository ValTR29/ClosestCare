"use client"

import {Suspense} from "react"

import {MMSETest} from '@/components/assessments/mmse'
import {AssessmentPageWrapper} from '@/components/assessments/shared'
import {mmseAssessmentConfig} from '@/config/assessments/mmse.config'

export const dynamic = 'force-dynamic'

function MMSEAssessmentContent() {
    return (
        <AssessmentPageWrapper
            config={mmseAssessmentConfig}
            AssessmentComponent={MMSETest}
            backUrl="/assessment"
        />
    )
}

export default function MMSEAssessmentPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-secondary">Loading assessment…</div>}>
            <MMSEAssessmentContent/>
        </Suspense>
    )
}
