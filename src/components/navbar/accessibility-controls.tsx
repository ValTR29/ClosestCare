import {useTranslations} from "next-intl"
import {useEffect, useState} from "react"
import {Button} from "@/components/ui/button";

export function AccessibilityControls() {

    const [isLargeText, setIsLargeText] = useState(false)
    const [, setIsHighContrast] = useState(false)
    const t = useTranslations("Accessibility")

    // Initialize from existing classes on mount
    useEffect(() => {
        setIsLargeText(document.documentElement.classList.contains("text-lg"))
        setIsHighContrast(document.documentElement.classList.contains("high-contrast"))
    }, [])

    const toggleLargeText = () => {
        document.documentElement.classList.toggle("text-lg")
        setIsLargeText(!isLargeText)

        // Store preference in localStorage
        if (!isLargeText) {
            localStorage.setItem("large-text", "true")
        } else {
            localStorage.removeItem("large-text")
        }
    }

    // const toggleHighContrast = () => {
    //     document.documentElement.classList.toggle("high-contrast")
    //     setIsHighContrast(!isHighContrast)
    //
    //     // Store preference in localStorage
    //     if (!isHighContrast) {
    //         localStorage.setItem("high-contrast", "true")
    //     } else {
    //         localStorage.removeItem("high-contrast")
    //     }
    // }

    // Check for saved preference on component mount
    useEffect(() => {
        const savedHighContrast = localStorage.getItem("high-contrast") === "true"
        const savedLargeText = localStorage.getItem("large-text") === "true"

        if (savedHighContrast && !document.documentElement.classList.contains("high-contrast")) {
            document.documentElement.classList.add("high-contrast")
            setIsHighContrast(true)
        }

        if (savedLargeText && !document.documentElement.classList.contains("text-lg")) {
            document.documentElement.classList.add("text-lg")
            setIsLargeText(true)
        }
    }, [])

    return (
        <div className="flex items-center space-x-4" aria-label={t("controls")}>
            <Button
                variant={isLargeText ? "default" : "outline"}
                size="sm"
                className="text-base flex items-center p-5"
                onClick={toggleLargeText}
                aria-label={isLargeText ? t("disable-large-text") : t("enable-large-text")}
                aria-pressed={isLargeText}
            >
                <span className="mr-1 text-xs">A</span>
                <span className="text-base">A</span>
            </Button>

        {/*    <Button*/}
            {/*        variant={isHighContrast ? "default" : "outline"}*/}
            {/*        size="sm"*/}
            {/*        className="text-base"*/}
            {/*        onClick={toggleHighContrast}*/}
            {/*        aria-label={isHighContrast ? t("disable-high-contrast") : t("enable-high-contrast")}*/}
            {/*        aria-pressed={isHighContrast}*/}
            {/*    >*/}
            {/*<span className="flex items-center">*/}
            {/*  <span className="inline-block w-3 h-3 bg-black rounded-full mr-1"></span>*/}
            {/*  <span className="inline-block w-3 h-3 bg-white border border-black rounded-full"></span>*/}
            {/*</span>*/}
            {/*    </Button>*/}
        </div>
    )
}
