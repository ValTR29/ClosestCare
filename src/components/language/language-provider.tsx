"use client"

import type React from "react"
import {createContext, useContext, useState} from "react"
import {usePathname, useRouter} from "next/navigation"

type Locale = "pt-PT" | "pt-BR" | "en"

interface LanguageContextType {
    locale: Locale
    changeLocale: (newLocale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({children, locale: initialLocale}: {
    children: React.ReactNode
    locale: string
}) {

    const [locale, setLocale] = useState<Locale>(initialLocale as Locale)
    const router = useRouter()
    const pathname = usePathname()

    // Change locale and redirect to the same page with the new locale
    const changeLocale = (newLocale: Locale) => {
        if (newLocale === locale) return

        // Get the path without the locale prefix
        const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "")

        // Check if we're on a cognitive game page that should preserve state
        const isLanguageIndependentGame = pathWithoutLocale.includes('/cognitive/') && 
            (pathWithoutLocale.includes('/sudoku') || 
             pathWithoutLocale.includes('/number-memory') || 
             pathWithoutLocale.includes('/math-challenge') || 
             pathWithoutLocale.includes('/quick-tap') || 
             pathWithoutLocale.includes('/number-patterns'))

        // Preserve game state for language-independent games
        if (isLanguageIndependentGame) {
            // Store current game state before navigation
            const gameStateKey = `gameState_${pathWithoutLocale}`
            const existingState = sessionStorage.getItem(gameStateKey)
            if (existingState) {
                sessionStorage.setItem(`${gameStateKey}_preserved`, existingState)
            }
        }

        // Navigate to the same page with the new locale
        router.push(`/${newLocale}${pathWithoutLocale}`)
        setLocale(newLocale)
    }

    return <LanguageContext.Provider value={{locale, changeLocale}}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}
