"use client"

import {useEffect, useRef, useState} from "react"
import {AlertCircle} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Card} from "@/components/ui/card"
import {cn} from "@/lib/utils"

interface YouTubePlayerProps {
    videoId: string
    title: string
    fillContainer?: boolean
}

export function YouTubePlayer({videoId, title, fillContainer = false}: YouTubePlayerProps) {
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const playerRef = useRef<HTMLDivElement>(null)
    const iframeRef = useRef<HTMLIFrameElement>(null)

    // Extract video ID from URL if a full URL is provided
    const extractedVideoId =
        videoId.includes("youtube.com") || videoId.includes("youtu.be") ? extractYouTubeId(videoId) : videoId

    useEffect(() => {
        // Add event listener to detect when iframe has loaded
        const iframe = iframeRef.current
        if (iframe) {
            const handleLoad = () => {
                setIsLoading(false)
            }

            const handleError = () => {
                setIsLoading(false)
                setError("There was an error loading the YouTube video. Please check your internet connection and try again.")
            }

            iframe.addEventListener("load", handleLoad)
            iframe.addEventListener("error", handleError)

            return () => {
                iframe.removeEventListener("load", handleLoad)
                iframe.removeEventListener("error", handleError)
            }
        }
    }, [])

    // Set a timeout to show an error if the video doesn't load within 10 seconds
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (isLoading) {
                setIsLoading(false)
                setError("The YouTube video is taking too long to load. Please check your internet connection and try again.")
            }
        }, 10000)

        return () => clearTimeout(timeoutId)
    }, [isLoading])

    // const openInYouTube = () => {
    //     window.open(`https://www.youtube.com/watch?v=${extractedVideoId}`, "_blank", "noopener,noreferrer")
    // }

    // const toggleFullscreen = () => {
    //     if (!playerRef.current) return
    //
    //     if (document.fullscreenElement) {
    //         document.exitFullscreen().catch((err) => {
    //             console.error("Error exiting fullscreen:", err)
    //         })
    //     } else {
    //         playerRef.current.requestFullscreen().catch((err) => {
    //             console.error("Error entering fullscreen:", err)
    //         })
    //     }
    // }

    // If fillContainer is true, render without Card wrapper and fill parent
    if (fillContainer) {
        return (
            <div ref={playerRef} className="relative bg-black w-full h-full">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
                        <div
                            className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}

                {error && (
                    <div
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10 p-4">
                        <div className="bg-destructive/20 p-4 rounded-lg max-w-md text-center">
                            <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2"/>
                            <p className="text-white mb-2">{error}</p>
                            <Button
                                onClick={() => {
                                    setError(null)
                                    setIsLoading(true)
                                    // Force iframe reload
                                    if (iframeRef.current) {
                                        const src = iframeRef.current.src
                                        iframeRef.current.src = ""
                                        setTimeout(() => {
                                            if (iframeRef.current) iframeRef.current.src = src
                                        }, 100)
                                    }
                                }}
                                variant="outline"
                                size="sm"
                            >
                                Try Again
                            </Button>
                        </div>
                    </div>
                )}

                <iframe
                    ref={iframeRef}
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${extractedVideoId}?rel=0&modestbranding=1`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className={cn("w-full h-full", isLoading && "opacity-0")}
                ></iframe>
            </div>
        )
    }

    return (
        <div>
            <Card className="overflow-hidden p-0 flex flex-col gap-0">
                <div ref={playerRef} className="relative bg-black rounded-t-lg">
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
                            <div
                                className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {error && (
                        <div
                            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10 p-4">
                            <div className="bg-white p-4 rounded-lg max-w-md text-center">
                                <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2"/>
                                <p className="text-red-600 mb-2">{error}</p>
                                <Button
                                    onClick={() => {
                                        setError(null)
                                        setIsLoading(true)
                                        // Force iframe reload
                                        if (iframeRef.current) {
                                            const src = iframeRef.current.src
                                            iframeRef.current.src = ""
                                            setTimeout(() => {
                                                if (iframeRef.current) iframeRef.current.src = src
                                            }, 100)
                                        }
                                    }}
                                    variant="outline"
                                    size="sm"
                                >
                                    Try Again
                                </Button>
                            </div>
                        </div>
                    )}

                    <div className={cn("aspect-video w-full", isLoading && "opacity-0")}>
                        <iframe
                            ref={iframeRef}
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${extractedVideoId}?rel=0&modestbranding=1`}
                            title={title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>
                </div>


                {/*<div className="p-4 rounded-b-lg">*/}
                {/*    <div className="flex items-center justify-between">*/}
                {/*        <p className="text-lg font-medium text-slate-800 truncate flex-1">{title}</p>*/}
                {/*        <div className="flex items-center space-x-2">*/}
                {/*            <Button*/}
                {/*                onClick={openInYouTube}*/}
                {/*                variant="ghost"*/}
                {/*                size="icon"*/}
                {/*                className="h-10 w-10 text-slate-800"*/}
                {/*                aria-label="Open in YouTube"*/}
                {/*            >*/}
                {/*                <ExternalLink className="h-5 w-5"/>*/}
                {/*            </Button>*/}
                {/*            /!*<Button*!/*/}
                {/*            /!*    onClick={toggleFullscreen}*!/*/}
                {/*            /!*    variant="ghost"*!/*/}
                {/*            /!*    size="icon"*!/*/}
                {/*            /!*    className="h-10 w-10 text-slate-800"*!/*/}
                {/*            /!*    aria-label="Toggle fullscreen"*!/*/}
                {/*            /!*>*!/*/}
                {/*            /!*    <Maximize className="h-5 w-5"/>*!/*/}
                {/*            /!*</Button>*!/*/}
                {/*        </div>*/}
                {/*    </div>*/}

                {/*    <p className="text-slate-600 text-base">*/}
                {/*        This is a YouTube video. Use the YouTube player controls to play, pause, and adjust volume.*/}
                {/*    </p>*/}
                {/*</div>*/}
            </Card>

            {/*<p className="text-2xl font-bold text-slate-800 mt-4">{title}</p>*/}
        </div>
    )
}

// Helper function to extract YouTube video ID from various URL formats
function extractYouTubeId(url: string): string {
    // Handle youtu.be format
    if (url.includes("youtu.be/")) {
        const id = url.split("youtu.be/")[1]?.split(/[?&]/)[0]
        return id || ""
    }

    // Handle youtube.com format
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[7].length === 11 ? match[7] : ""
}
