"use client"

import {useEffect, useState} from "react"
import {Button} from "@/components/ui/button"
import {ArrowUp} from "lucide-react"

export function BackToTopButton() {
    const [isVisible, setIsVisible] = useState(false)

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true)
        } else {
            setIsVisible(false)
        }
    }

    // Set up scroll event listener
    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility)
        return () => window.removeEventListener("scroll", toggleVisibility)
    }, [])

    // Scroll to top function
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }

    return (
        <>
            {isVisible && (
                <Button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 z-50 rounded-full h-12 w-12 shadow-lg"
                    aria-label="Back to top"
                >
                    <ArrowUp className="h-6 w-6"/>
                </Button>
            )}
        </>
    )
}
