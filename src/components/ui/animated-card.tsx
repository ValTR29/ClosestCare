"use client"

import React, {useState} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {ChevronRight, Clock, TrendingUp, Users} from 'lucide-react'

interface AnimatedCardProps {
    title: string
    description: string
    duration?: number
    difficulty?: string
    participants?: number
    completionRate?: number
    children?: React.ReactNode
    className?: string
    onClick?: () => void
    variant?: 'default' | 'glassmorphism' | 'elevated' | 'minimal'
    animationType?: 'hover' | 'pulse' | 'glow' | 'slide'
    size?: 'sm' | 'md' | 'lg'
}

export function AnimatedCard({
                                 title,
                                 description,
                                 duration,
                                 difficulty,
                                 participants,
                                 completionRate,
                                 children,
                                 className = '',
                                 onClick,
                                 variant = 'default',
                                 animationType = 'hover',
                                 size = 'md'
                             }: AnimatedCardProps) {
    const [isHovered, setIsHovered] = useState(false)

    const getVariantClasses = () => {
        switch (variant) {
            case 'glassmorphism':
                return 'bg-white/20 backdrop-blur-md border-white/30 shadow-xl'
            case 'elevated':
                return 'bg-white shadow-lg hover:shadow-2xl border-0'
            case 'minimal':
                return 'bg-gray-50 border-gray-200 hover:bg-white'
            default:
                return 'bg-white border-gray-200 hover:border-gray-300'
        }
    }

    const getAnimationClasses = () => {
        switch (animationType) {
            case 'pulse':
                return 'animate-pulse hover:animate-none'
            case 'glow':
                return 'hover:shadow-lg hover:shadow-blue-200/50'
            case 'slide':
                return 'hover:translate-y-1 hover:-translate-x-1'
            default:
                return 'hover:scale-105'
        }
    }

    const getSizeClasses = () => {
        switch (size) {
            case 'sm':
                return 'p-4'
            case 'lg':
                return 'p-8'
            default:
                return 'p-6'
        }
    }

    return (
        <Card
            className={`
        transition-all duration-300 cursor-pointer
        ${getVariantClasses()}
        ${getAnimationClasses()}
        ${className}
      `}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <CardHeader className={getSizeClasses()}>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="text-lg font-semibold mb-2 line-clamp-2">
                            {title}
                        </CardTitle>
                        <CardDescription className="text-sm text-gray-600 line-clamp-3">
                            {description}
                        </CardDescription>
                    </div>
                    <ChevronRight
                        className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                            isHovered ? 'translate-x-1' : ''
                        }`}
                    />
                </div>

                {/* Stats Row */}
                <div className="flex flex-wrap items-center gap-3 mt-4">
                    {duration && (
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Clock className="h-4 w-4"/>
                            <span>{duration} min</span>
                        </div>
                    )}

                    {difficulty && (
                        <Badge variant="secondary" className="text-xs">
                            {difficulty}
                        </Badge>
                    )}

                    {participants && (
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Users className="h-4 w-4"/>
                            <span>{participants.toLocaleString()}</span>
                        </div>
                    )}

                    {completionRate && (
                        <div className="flex items-center gap-1 text-sm text-green-600">
                            <TrendingUp className="h-4 w-4"/>
                            <span>{completionRate}%</span>
                        </div>
                    )}
                </div>
            </CardHeader>

            {children && (
                <CardContent className="pt-0">
                    {children}
                </CardContent>
            )}
        </Card>
    )
}

interface FeatureCardProps {
    icon: React.ReactNode
    title: string
    description: string
    comingSoon?: boolean
    className?: string
}

export function FeatureCard({
                                icon,
                                title,
                                description,
                                comingSoon = false,
                                className = ''
                            }: FeatureCardProps) {
    return (
        <div
            className={`
        group relative overflow-hidden rounded-lg border bg-white p-6
        transition-all duration-300 hover:shadow-lg hover:scale-105
        ${className}
      `}
        >
            <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                    <div
                        className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-primary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                        {icon}
                    </div>
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {title}
                        {comingSoon && (
                            <Badge variant="outline" className="ml-2 text-xs">
                                Coming Soon
                            </Badge>
                        )}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>

            {/* Hover overlay */}
            <div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
        </div>
    )
}

interface StatsCardProps {
    value: string | number
    label: string
    change?: number
    icon?: React.ReactNode
    color?: 'blue' | 'green' | 'purple' | 'orange' | 'red'
    className?: string
}

export function StatsCard({
                              value,
                              label,
                              change,
                              icon,
                              color = 'blue',
                              className = ''
                          }: StatsCardProps) {
    const getColorClasses = () => {
        switch (color) {
            case 'green':
                return 'bg-green-50 text-green-600 border-green-200'
            case 'purple':
                return 'bg-purple-50 text-purple-600 border-purple-200'
            case 'orange':
                return 'bg-orange-50 text-orange-600 border-orange-200'
            case 'red':
                return 'bg-red-50 text-red-600 border-red-200'
            default:
                return 'bg-secondary text-primary border'
        }
    }

    return (
        <Card className={`${className} transition-all duration-300 hover:shadow-md hover:scale-105`}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        <p className="text-sm text-gray-600 mt-1">{label}</p>
                        {change !== undefined && (
                            <div className={`flex items-center mt-2 text-sm ${
                                change >= 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                                <TrendingUp className={`h-4 w-4 mr-1 ${change < 0 ? 'rotate-180' : ''}`}/>
                                <span>{change >= 0 ? '+' : ''}{change}%</span>
                            </div>
                        )}
                    </div>
                    {icon && (
                        <div className={`h-12 w-12 rounded-full flex items-center justify-center ${getColorClasses()}`}>
                            {icon}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

interface ProgressCardProps {
    title: string
    currentValue: number
    maxValue: number
    percentage: number
    description?: string
    color?: 'blue' | 'green' | 'purple' | 'orange'
    className?: string
}

export function ProgressCard({
                                 title,
                                 currentValue,
                                 maxValue,
                                 percentage,
                                 description,
                                 color = 'blue',
                                 className = ''
                             }: ProgressCardProps) {
    const getColorClasses = () => {
        switch (color) {
            case 'green':
                return 'bg-green-500'
            case 'purple':
                return 'bg-purple-500'
            case 'orange':
                return 'bg-orange-500'
            default:
                return 'bg-secondary'
        }
    }

    return (
        <Card className={`${className} transition-all duration-300 hover:shadow-md`}>
            <CardContent className="p-6">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                        <Badge variant="outline">{percentage}%</Badge>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>{currentValue}</span>
                            <span>{maxValue}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className={`h-2 rounded-full transition-all duration-500 ${getColorClasses()}`}
                                style={{width: `${percentage}%`}}
                            />
                        </div>
                    </div>

                    {description && (
                        <p className="text-sm text-gray-600">{description}</p>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

interface ActionCardProps {
    title: string
    description: string
    action: {
        label: string
        onClick: () => void
        variant?: 'default' | 'destructive' | 'outline' | 'secondary'
    }
    secondaryAction?: {
        label: string
        onClick: () => void
    }
    icon?: React.ReactNode
    className?: string
}

export function ActionCard({
                               title,
                               description,
                               action,
                               secondaryAction,
                               icon,
                               className = ''
                           }: ActionCardProps) {
    return (
        <Card className={`${className} transition-all duration-300 hover:shadow-md`}>
            <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                    {icon && (
                        <div
                            className="flex-shrink-0 h-10 w-10 bg-accent rounded-lg flex items-center justify-center text-primary">
                            {icon}
                        </div>
                    )}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                        <p className="text-gray-600 text-sm mb-4">{description}</p>
                        <div className="flex items-center gap-3">
                            <Button
                                onClick={action.onClick}
                                variant={action.variant || 'default'}
                                size="sm"
                            >
                                {action.label}
                            </Button>
                            {secondaryAction && (
                                <Button
                                    onClick={secondaryAction.onClick}
                                    variant="outline"
                                    size="sm"
                                >
                                    {secondaryAction.label}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}