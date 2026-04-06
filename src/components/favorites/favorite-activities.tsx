"use client"

import {useFavorites} from "@/components/favorites/favorites-provider"
import {X} from "lucide-react"
import {Card, CardContent} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

export function FavoriteActivities() {
    const {favorites, removeFavorite} = useFavorites()

    if (favorites.length === 0) {
        return null
    }

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Your Favorite Activities</h2>
            <p className="text-lg text-slate-600 mb-6">Quick access to activities you&apos;ve saved for later.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {favorites.map((favorite) => (
                    <Card key={`${favorite.type}-${favorite.id}`} className="relative group">
                        <button
                            onClick={() => removeFavorite(favorite.id, favorite.type)}
                            className="absolute top-2 right-2 z-10 bg-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label={`Remove ${favorite.title} from favorites`}
                        >
                            <X className="h-5 w-5"/>
                        </button>
                        <Link href={`/${favorite.type}/${favorite.id}`}>
                            <CardContent className="p-4">
                                <div className="relative h-32 w-full mb-3 rounded overflow-hidden">
                                    <Image
                                        src={favorite.image || "/placeholder.svg"}
                                        alt={favorite.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="font-semibold text-lg truncate">{favorite.title}</h3>
                                <p className="text-sm text-slate-500 capitalize">{favorite.type} Activity</p>
                            </CardContent>
                        </Link>
                    </Card>
                ))}
            </div>
        </div>
    )
}
