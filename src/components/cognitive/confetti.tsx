"use client"

import { useEffect, useState } from "react"
import ReactConfetti from "react-confetti"

export function Confetti() {
    const [windowSize, setWindowSize] = useState({
        width: typeof window !== "undefined" ? window.innerWidth : 0,
        height: typeof window !== "undefined" ? window.innerHeight : 0,
    })

    const [numPieces, setNumPieces] = useState(500)

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        window.addEventListener("resize", handleResize)

        // Start decreasing confetti after 5 seconds
        const timer = setTimeout(() => {
            const fadeOut = setInterval(() => {
                setNumPieces((prev) => {
                    if (prev <= 0) {
                        clearInterval(fadeOut)
                        return 0
                    }
                    return prev - 20 // Decrease more or less for faster/slower fade
                })
            }, 100)
        }, 5000)

        return () => {
            window.removeEventListener("resize", handleResize)
            clearTimeout(timer)
        }
    }, [])

    if (numPieces <= 0) return null

    return (
        <ReactConfetti
            width={windowSize.width - 20} // Adjust width to avoid scrollbar
            height={windowSize.height} // Adjust height to avoid scrollbar
            numberOfPieces={numPieces}
            recycle={false}
            gravity={0.15}
            colors={["#9333ea", "#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]}
        />
    )
}
