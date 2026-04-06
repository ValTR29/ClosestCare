import {VideoPlayer} from "@/components/video-player"
import {YouTubePlayer} from "@/components/youtube-player"

interface ActivityVideoProps {
    src: string
    title: string
    poster?: string
    fillContainer?: boolean
}

export function ActivityVideo({src, title, poster, fillContainer = false}: ActivityVideoProps) {
    // Check if the source is a YouTube URL or ID
    const isYouTubeVideo = src.includes("youtube.com") || src.includes("youtu.be") || /^[a-zA-Z0-9_-]{11}$/.test(src)

    if (isYouTubeVideo) {
        return <YouTubePlayer videoId={src} title={title} fillContainer={fillContainer}/>
    }

    return <VideoPlayer src={src} title={title} poster={poster}/>
}
