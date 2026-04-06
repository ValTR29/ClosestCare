"use client"

// import {useTranslations} from "next-intl"

export function SkipLinks() {
    // const t = useTranslations("Accessibility")

    return (
        <div className="sr-only focus-within:not-sr-only">
            <a
                href="#main-content"
                className="absolute top-4 left-4 z-50 bg-primary text-white px-4 py-2 rounded-lg font-medium focus:outline-none transform -translate-y-16 focus:translate-y-0 transition-transform duration-200"
            >
                Skip to main content
            </a>
            <a
                href="#navigation"
                className="absolute top-4 left-32 z-50 bg-primary text-white px-4 py-2 rounded-lg font-medium focus:outline-none transform -translate-y-16 focus:translate-y-0 transition-transform duration-200"
            >
                Skip to navigation
            </a>
            <a
                href="#search"
                className="absolute top-4 left-56 z-50 bg-primary text-white px-4 py-2 rounded-lg font-medium focus:outline-none transform -translate-y-16 focus:translate-y-0 transition-transform duration-200"
            >
                Skip to search
            </a>
        </div>
    )
}