"use client"

import {Heart} from "lucide-react"
import {Button} from "@/components/ui/button"
import {useFavorites} from "@/components/favorites/favorites-provider"
import {useState} from "react"

type ActivityType = "physical" | "cognitive" | "mindfulness"

interface FavoriteButtonProps {
    activity: {
        id: number
        title: string
        type: ActivityType
        image: string
    }
}

export function FavoriteButton({activity}: FavoriteButtonProps) {

    const {addFavorite, removeFavorite, isFavorite} = useFavorites()
    const [isFav, setIsFav] = useState(isFavorite(activity.id, activity.type))

    const toggleFavorite = () => {
        if (isFav) {
            removeFavorite(activity.id, activity.type)
        } else {
            addFavorite(activity)
        }
        setIsFav(!isFav)
    }

    return (
        <Button
            variant={isFav ? "default" : "outline"}
            size="icon"
            onClick={toggleFavorite}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            className="h-10 w-10"
        >
            <Heart className={`h-5 w-5 ${isFav ? "fill-white" : ""}`}/>
        </Button>
    )
}
