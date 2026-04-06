"use client"

import {useEffect} from "react"
import {usePathname} from "next/navigation"

export function ScrollToTop() {
    const pathname = usePathname()

    // Scroll to top when pathname changes
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }, [pathname])

    return null // This component doesn't render anything
}
