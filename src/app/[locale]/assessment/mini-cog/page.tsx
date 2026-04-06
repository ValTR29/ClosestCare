"use client"

import {Suspense} from "react"

import {MiniCogTest} from "@/components/assessments/mini-cog"
import {AssessmentPageWrapper} from "@/components/assessments/shared"
import {miniCogAssessmentConfig} from "@/config/assessments/mini-cog.config"

export const dynamic = 'force-dynamic'

function MiniCogAssessmentContent() {
    return (
        <AssessmentPageWrapper
            config={miniCogAssessmentConfig}
            AssessmentComponent={MiniCogTest}
            backUrl="/assessment"
        />
    )
}

export default function MiniCogAssessmentPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-secondary">Loading assessment…</div>}>
            <MiniCogAssessmentContent/>
        </Suspense>
    )
}
