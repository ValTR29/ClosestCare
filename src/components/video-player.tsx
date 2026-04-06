"use client"

import {useEffect, useRef, useState} from "react"
import {Maximize, Pause, Play, RotateCcw, Volume2, VolumeX} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Slider} from "@/components/ui/slider"
import {Card} from "@/components/ui/card"
import {cn} from "@/lib/utils"

interface VideoPlayerProps {
    src: string
    title: string
    poster?: string
}

export function VideoPlayer({src, title, poster}: VideoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false)
    const [isMuted, setIsMuted] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const playerRef = useRef<HTMLDivElement>(null)

    // Use sample video if src is a placeholder
    const videoSrc = src.includes("placeholder/placeholder.svg")
        ? "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        : src

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        const handlePlay = () => setIsPlaying(true)
        const handlePause = () => setIsPlaying(false)
        const handleVolumeChange = () => setIsMuted(video.muted)
        const handleTimeUpdate = () => setCurrentTime(video.currentTime)
        const handleDurationChange = () => setDuration(video.duration)
        const handleLoadStart = () => setIsLoading(true)
        const handleCanPlay = () => setIsLoading(false)
        const handleError = () => {
            setError("There was an error loading the video. Please try again later.")
            setIsLoading(false)
        }

        video.addEventListener("play", handlePlay)
        video.addEventListener("pause", handlePause)
        video.addEventListener("volumechange", handleVolumeChange)
        video.addEventListener("timeupdate", handleTimeUpdate)
        video.addEventListener("durationchange", handleDurationChange)
        video.addEventListener("loadstart", handleLoadStart)
        video.addEventListener("canplay", handleCanPlay)
        video.addEventListener("error", handleError)

        return () => {
            video.removeEventListener("play", handlePlay)
            video.removeEventListener("pause", handlePause)
            video.removeEventListener("volumechange", handleVolumeChange)
            video.removeEventListener("timeupdate", handleTimeUpdate)
            video.removeEventListener("durationchange", handleDurationChange)
            video.removeEventListener("loadstart", handleLoadStart)
            video.removeEventListener("canplay", handleCanPlay)
            video.removeEventListener("error", handleError)
        }
    }, [])

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause()
            } else {
                videoRef.current.play().catch((err) => {
                    console.error("Error playing video:", err)
                    setError("Could not play video. Please try again.")
                })
            }
        }
    }

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted
            setIsMuted(!isMuted)
        }
    }

    const handleSeek = (value: number[]) => {
        if (videoRef.current) {
            videoRef.current.currentTime = value[0]
            setCurrentTime(value[0])
        }
    }

    const handleRestart = () => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0
            setCurrentTime(0)
            if (!isPlaying) {
                videoRef.current.play().catch((err) => {
                    console.error("Error playing video:", err)
                })
            }
        }
    }

    const toggleFullscreen = () => {
        if (!playerRef.current) return

        if (document.fullscreenElement) {
            document.exitFullscreen().catch((err) => {
                console.error("Error exiting fullscreen:", err)
            })
        } else {
            playerRef.current.requestFullscreen().catch((err) => {
                console.error("Error entering fullscreen:", err)
            })
        }
    }

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
    }

    return (
        <Card className="overflow-hidden">
            <div ref={playerRef} className="relative bg-black rounded-t-lg">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
                        <div
                            className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}

                {error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10 p-4">
                        <div className="bg-white p-4 rounded-lg max-w-md text-center">
                            <p className="text-red-600 mb-2">{error}</p>
                            <Button
                                onClick={() => {
                                    setError(null)
                                    if (videoRef.current) {
                                        videoRef.current.load()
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

                <video
                    ref={videoRef}
                    className={cn("w-full aspect-video", isLoading && "opacity-50")}
                    playsInline
                    preload="metadata"
                    aria-label={title}
                    poster={poster}
                    onClick={togglePlay}
                >
                    <source src={videoSrc} type="video/mp4"/>
                    Your browser does not support the video tag.
                </video>

                {/* Large play button overlay when paused */}
                {!isPlaying && !isLoading && !error && (
                    <button
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 z-10"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                        <div className="bg-white bg-opacity-80 rounded-full p-4">
                            <Play className="h-10 w-10 text-slate-800"/>
                        </div>
                    </button>
                )}
            </div>

            <div className="p-4 bg-slate-100 rounded-b-lg">
                <div className="px-2 mb-2">
                    <Slider
                        value={[currentTime]}
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        onValueChange={handleSeek}
                        aria-label="Seek video timeline"
                        className="py-4"
                    />
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Button
                            onClick={togglePlay}
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 text-slate-800"
                            aria-label={isPlaying ? "Pause video" : "Play video"}
                        >
                            {isPlaying ? <Pause className="h-6 w-6"/> : <Play className="h-6 w-6"/>}
                        </Button>

                        <Button
                            onClick={toggleMute}
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 text-slate-800"
                            aria-label={isMuted ? "Unmute video" : "Mute video"}
                        >
                            {isMuted ? <VolumeX className="h-5 w-5"/> : <Volume2 className="h-5 w-5"/>}
                        </Button>

                        <Button
                            onClick={handleRestart}
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 text-slate-800"
                            aria-label="Restart video"
                        >
                            <RotateCcw className="h-5 w-5"/>
                        </Button>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="text-base font-medium text-slate-700">
                            {formatTime(currentTime)} / {formatTime(duration)}
                        </div>

                        <Button
                            onClick={toggleFullscreen}
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 text-slate-800"
                            aria-label="Toggle fullscreen"
                        >
                            <Maximize className="h-5 w-5"/>
                        </Button>
                    </div>
                </div>

                <p className="text-center text-slate-600 text-base mt-2">
                    Tap the video to play or pause. Use controls to adjust volume and playback.
                </p>
            </div>
        </Card>
    )
}
