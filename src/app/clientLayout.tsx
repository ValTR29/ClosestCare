"use client"
import "./globals.css"

import type React from "react"
import {useEffect} from "react"
import {Navigation} from "@/components/navbar/navigation"
import {usePathname} from "next/navigation"
import {Footer} from "@/components/footer"
import {FavoritesProvider} from "@/components/favorites/favorites-provider"
import {ScrollToTop} from "@/components/scroll-to-top"
import {ThemeProvider} from "@/components/theme/theme-provider"

export default function ClientLayout({
                                         children,
                                     }: Readonly<{
    children: React.ReactNode
}>) {

    const pathname = usePathname()

    // Hide navigation for login, register, cognitive games, and assessment pages
    const isAssessmentPage = pathname.includes("/assessment") && !pathname.endsWith("/assessment")
    const isCognitiveGame = pathname.includes("/cognitive") && !pathname.endsWith("/cognitive") && !pathname.includes("/assessment")
    const showNavigation = pathname !== "/login" && pathname !== "/register" && !isCognitiveGame && !isAssessmentPage
    const showFooter = !isCognitiveGame && !isAssessmentPage

    // Initialize high contrast mode from localStorage on initial page load
    useEffect(() => {
        const savedHighContrast = localStorage.getItem("high-contrast") === "true"
        const savedLargeText = localStorage.getItem("large-text") === "true"

        if (savedHighContrast && !document.documentElement.classList.contains("high-contrast")) {
            document.documentElement.classList.add("high-contrast")
        }

        if (savedLargeText && !document.documentElement.classList.contains("text-lg")) {
            document.documentElement.classList.add("text-lg")
        }
    }, [])

    return (
        <ThemeProvider defaultTheme="light" storageKey="aging-app-theme">
            <div className="font-sans min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                <FavoritesProvider>
                    {showNavigation && <Navigation/>}
                    <ScrollToTop />
                    <div className="flex-grow">{children}</div>
                    {showFooter && <Footer/>}
                </FavoritesProvider>
            </div>
        </ThemeProvider>
    )
}
