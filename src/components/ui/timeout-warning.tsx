"use client"

import {useEffect, useState} from "react"
import {Clock, RefreshCw} from "lucide-react"

interface TimeoutWarningProps {
    isVisible: boolean
    timeLeft: number
    onExtend: () => void
    onDismiss: () => void
    warningThreshold?: number
}

export function TimeoutWarning({
                                   isVisible,
                                   timeLeft,
                                   onExtend,
                                   onDismiss,
                                   // warningThreshold = 300 // 5 minutes
                               }: TimeoutWarningProps) {
    const [countdown, setCountdown] = useState(timeLeft)

    useEffect(() => {
        setCountdown(timeLeft)
    }, [timeLeft])

    useEffect(() => {
        if (!isVisible || countdown <= 0) return

        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [isVisible, countdown])

    if (!isVisible) return null

    const minutes = Math.floor(countdown / 60)
    const seconds = countdown % 60

    return (
        <div
            className="fixed top-4 right-4 z-50 bg-yellow-50 border-2 border-yellow-200 rounded-lg shadow-lg p-6 max-w-md"
            role="alert"
            aria-live="assertive"
        >
            <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                    <Clock className="h-8 w-8 text-yellow-600"/>
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-yellow-800 mb-2 select-text">
                        Session Timeout Warning
                    </h3>
                    <p className="text-yellow-700 mb-4 leading-relaxed select-text">
                        Your session will expire in{" "}
                        <span className="font-bold text-yellow-800">
                            {minutes}:{seconds.toString().padStart(2, '0')}
                        </span>
                        . Would you like to extend your session?
                    </p>
                    <div className="flex space-x-3">
                        <button
                            onClick={onExtend}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 focus:outline-none transition-all duration-200 min-h-[44px]"
                        >
                            <RefreshCw className="h-4 w-4"/>
                            Extend Session
                        </button>
                        <button
                            onClick={onDismiss}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 focus:outline-none transition-all duration-200 min-h-[44px]"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Hook for managing session timeout
export function useSessionTimeout(initialDuration: number = 1800) { // 30 minutes default
    const [timeLeft, setTimeLeft] = useState(initialDuration)
    const [showWarning, setShowWarning] = useState(false)
    const warningThreshold = 300 // Show warning 5 minutes before timeout

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                const newTime = prev - 1

                if (newTime <= warningThreshold && newTime > 0) {
                    setShowWarning(true)
                }

                if (newTime <= 0) {
                    clearInterval(timer)
                    setShowWarning(false)
                    // Handle timeout (e.g., logout, save progress)
                }

                return Math.max(newTime, 0)
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [warningThreshold])

    const extendSession = (additionalTime: number = 1800) => {
        setTimeLeft(prev => prev + additionalTime)
        setShowWarning(false)
    }

    const dismissWarning = () => {
        setShowWarning(false)
    }

    return {
        timeLeft,
        showWarning,
        extendSession,
        dismissWarning
    }
}