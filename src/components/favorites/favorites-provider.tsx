"use client"

import {createContext, type ReactNode, useContext, useEffect, useState} from "react"

type ActivityType = "physical" | "cognitive" | "mindfulness"

interface FavoriteActivity {
    id: number
    title: string
    type: ActivityType
    image: string
}

interface FavoritesContextType {
    favorites: FavoriteActivity[]
    addFavorite: (activity: FavoriteActivity) => void
    removeFavorite: (id: number, type: ActivityType) => void
    isFavorite: (id: number, type: ActivityType) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({children}: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<FavoriteActivity[]>([])
    const [isInitialized, setIsInitialized] = useState(false)

    // Load favorites from localStorage on component mount
    useEffect(() => {
        // Only run on the client side
        if (typeof window !== "undefined") {
            const storedFavorites = localStorage.getItem("favorites")
            if (storedFavorites) {
                try {
                    setFavorites(JSON.parse(storedFavorites))
                } catch (e) {
                    console.error("Error parsing favorites from localStorage", e)
                }
            }
            setIsInitialized(true)
        }
    }, [])

    // Save favorites to localStorage whenever they change
    useEffect(() => {
        // Only save if we've already initialized (to avoid overwriting with empty array)
        // and only run on the client side
        if (isInitialized && typeof window !== "undefined") {
            localStorage.setItem("favorites", JSON.stringify(favorites))
        }
    }, [favorites, isInitialized])

    const addFavorite = (activity: FavoriteActivity) => {
        setFavorites((prev) => {
            // Check if already in favorites
            if (prev.some((fav) => fav.id === activity.id && fav.type === activity.type)) {
                return prev
            }
            return [...prev, activity]
        })
    }

    const removeFavorite = (id: number, type: ActivityType) => {
        setFavorites((prev) => prev.filter((fav) => !(fav.id === id && fav.type === type)))
    }

    const isFavorite = (id: number, type: ActivityType) => {
        return favorites.some((fav) => fav.id === id && fav.type === type)
    }

    return (
        <FavoritesContext.Provider value={{favorites, addFavorite, removeFavorite, isFavorite}}>
            {children}
        </FavoritesContext.Provider>
    )
}

export function useFavorites() {
    const context = useContext(FavoritesContext)
    if (context === undefined) {
        throw new Error("useFavorites must be used within a FavoritesProvider")
    }
    return context
}
