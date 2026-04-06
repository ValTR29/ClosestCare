"use client"

import { Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
    size?: "sm" | "md" | "lg"
    className?: string
    text?: string
}

export function LoadingSpinner({ size = "md", className = "", text }: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "h-4 w-4",
        md: "h-8 w-8",
        lg: "h-12 w-12"
    }

    const textSizeClasses = {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
    }

    return (
        <div className={`flex flex-col items-center justify-center space-y-3 ${className}`} role="status" aria-live="polite">
            <Loader2 className={`animate-spin text-primary ${sizeClasses[size]}`} aria-hidden="true" />
            {text && (
                <p className={`text-gray-600 font-medium select-text ${textSizeClasses[size]}`}>
                    {text}
                </p>
            )}
            <span className="sr-only">Loading...</span>
        </div>
    )
}

interface ProgressBarProps {
    progress: number
    className?: string
    label?: string
    showPercentage?: boolean
}

export function ProgressBar({ progress, className = "", label, showPercentage = true }: ProgressBarProps) {
    const clampedProgress = Math.min(Math.max(progress, 0), 100)

    return (
        <div className={`w-full ${className}`} role="progressbar" aria-valuenow={clampedProgress} aria-valuemin={0} aria-valuemax={100}>
            {(label || showPercentage) && (
                <div className="flex justify-between items-center mb-2">
                    {label && <span className="text-sm font-medium text-gray-700 select-text">{label}</span>}
                    {showPercentage && <span className="text-sm font-medium text-gray-500 select-text">{clampedProgress}%</span>}
                </div>
            )}
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                    className="bg-primary h-3 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${clampedProgress}%` }}
                />
            </div>
        </div>
    )
}