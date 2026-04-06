"use client"

import {useEffect} from "react"
import {useParams, useRouter} from "next/navigation"

export default function ExerciseSessionPage() {
    const params = useParams<{ id: string; locale: string }>()
    const router = useRouter()
    const {id, locale} = params

    useEffect(() => {
        if (!id || !locale) {
            return
        }

        router.replace(`/${locale}/physical/${id}?startSession=true`)
    }, [id, locale, router])

    return null
}
