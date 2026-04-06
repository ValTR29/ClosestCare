"use client"

import React, {useEffect, useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Sheet, SheetContent, SheetTrigger} from '@/components/ui/sheet'
import {Badge} from '@/components/ui/badge'
import {ChevronDown, ChevronUp, Menu, Monitor, RotateCcw, Smartphone, Tablet} from 'lucide-react'

interface ResponsiveLayoutProps {
    children: React.ReactNode
    sidebar?: React.ReactNode
    header?: React.ReactNode
    className?: string
    sidebarCollapsible?: boolean
    mobileOptimized?: boolean
}

export function ResponsiveLayout({
                                     children,
                                     sidebar,
                                     header,
                                     className = '',
                                     // sidebarCollapsible = true,
                                     // mobileOptimized = true
                                 }: ResponsiveLayoutProps) {
    const [isMobile, setIsMobile] = useState(false)
    const [isTablet, setIsTablet] = useState(false)
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {
        const checkDevice = () => {
            const width = window.innerWidth
            setIsMobile(width < 768)
            setIsTablet(width >= 768 && width < 1024)
        }

        checkDevice()
        window.addEventListener('resize', checkDevice)
        window.addEventListener('orientationchange', checkDevice)

        return () => {
            window.removeEventListener('resize', checkDevice)
            window.removeEventListener('orientationchange', checkDevice)
        }
    }, [])

    const getLayoutClasses = () => {
        if (isMobile) {
            return 'flex flex-col min-h-screen'
        } else if (isTablet) {
            return 'flex flex-col lg:flex-row min-h-screen'
        } else {
            return 'flex min-h-screen'
        }
    }

    const getSidebarClasses = () => {
        if (isMobile) {
            return 'w-full'
        } else if (isTablet) {
            return 'lg:w-80 lg:flex-shrink-0'
        } else {
            return 'w-80 flex-shrink-0'
        }
    }

    const getMainClasses = () => {
        if (isMobile) {
            return 'flex-1 p-4'
        } else if (isTablet) {
            return 'flex-1 p-6'
        } else {
            return 'flex-1 p-8'
        }
    }

    return (
        <div className={`${getLayoutClasses()} ${className}`}>
            {/* Mobile Header */}
            {isMobile && header && (
                <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
                    {header}
                    {sidebar && (
                        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="sm">
                                    <Menu className="h-5 w-5"/>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-80">
                                {sidebar}
                            </SheetContent>
                        </Sheet>
                    )}
                </div>
            )}

            {/* Desktop/Tablet Header */}
            {!isMobile && header && (
                <div className="bg-white border-b px-6 py-4">
                    {header}
                </div>
            )}

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                {sidebar && !isMobile && (
                    <div className={`${getSidebarClasses()} bg-gray-50 border-r overflow-y-auto`}>
                        <div className="p-4">
                            {sidebar}
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <div className={`${getMainClasses()} overflow-y-auto`}>
                    {children}
                </div>
            </div>
        </div>
    )
}

interface MobileOptimizedCardProps {
    title: string
    description?: string
    children: React.ReactNode
    collapsible?: boolean
    defaultExpanded?: boolean
    className?: string
}

export function MobileOptimizedCard({
                                        title,
                                        description,
                                        children,
                                        collapsible = false,
                                        defaultExpanded = true,
                                        className = ''
                                    }: MobileOptimizedCardProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
        <Card className={`${className} ${isMobile ? 'rounded-lg' : ''}`}>
            <CardHeader className={`${isMobile ? 'p-4' : 'p-6'}`}>
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <CardTitle className={`${isMobile ? 'text-lg' : 'text-xl'}`}>
                            {title}
                        </CardTitle>
                        {description && (
                            <p className={`text-gray-600 mt-1 ${isMobile ? 'text-sm' : ''}`}>
                                {description}
                            </p>
                        )}
                    </div>
                    {collapsible && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="ml-2"
                        >
                            {isExpanded ? <ChevronUp className="h-4 w-4"/> : <ChevronDown className="h-4 w-4"/>}
                        </Button>
                    )}
                </div>
            </CardHeader>
            {(!collapsible || isExpanded) && (
                <CardContent className={`${isMobile ? 'p-4 pt-0' : 'p-6 pt-0'}`}>
                    {children}
                </CardContent>
            )}
        </Card>
    )
}

interface TouchOptimizedCanvasProps {
    width: number
    height: number
    onDraw?: (dataURL: string) => void
    className?: string
    disabled?: boolean
}

export function TouchOptimizedCanvas({
                                         width,
                                         height,
                                         onDraw,
                                         className = '',
                                         disabled = false
                                     }: TouchOptimizedCanvasProps) {
    const [isMobile, setIsMobile] = useState(false)
    const [isDrawing, setIsDrawing] = useState(false)
    const canvasRef = React.useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const getCoordinates = (e: React.TouchEvent | React.MouseEvent) => {
        const canvas = canvasRef.current
        if (!canvas) return {x: 0, y: 0}

        const rect = canvas.getBoundingClientRect()
        let clientX, clientY

        if ('touches' in e) {
            const touch = e.touches[0] || e.changedTouches[0]
            clientX = touch.clientX
            clientY = touch.clientY
        } else {
            clientX = e.clientX
            clientY = e.clientY
        }

        const scaleX = canvas.width / rect.width
        const scaleY = canvas.height / rect.height

        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        }
    }

    const startDrawing = (e: React.TouchEvent | React.MouseEvent) => {
        if (disabled) return
        e.preventDefault()

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        setIsDrawing(true)
        const coords = getCoordinates(e)

        ctx.beginPath()
        ctx.moveTo(coords.x, coords.y)
        ctx.lineWidth = isMobile ? 3 : 2
        ctx.lineCap = 'round'
        ctx.strokeStyle = '#000000'
    }

    const draw = (e: React.TouchEvent | React.MouseEvent) => {
        if (!isDrawing || disabled) return
        e.preventDefault()

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const coords = getCoordinates(e)
        ctx.lineTo(coords.x, coords.y)
        ctx.stroke()
    }

    const stopDrawing = (e: React.TouchEvent | React.MouseEvent) => {
        if (!isDrawing) return
        e.preventDefault()

        setIsDrawing(false)
        const canvas = canvasRef.current
        if (canvas && onDraw) {
            onDraw(canvas.toDataURL())
        }
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.fillStyle = 'white'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        if (onDraw) {
            onDraw(canvas.toDataURL())
        }
    }

    return (
        <div className={`space-y-4 ${className}`}>
            <div className="relative">
                <canvas
                    ref={canvasRef}
                    width={width}
                    height={height}
                    className={`
            border border-gray-300 rounded-lg w-full max-w-full
            ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-crosshair'}
            ${isMobile ? 'touch-none' : ''}
          `}
                    style={{
                        height: 'auto',
                        touchAction: 'none'
                    }}
                    // Mouse events
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    // Touch events
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                />
                {isMobile && (
                    <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        Touch to draw
                    </div>
                )}
            </div>

            <div className="flex justify-center">
                <Button
                    variant="outline"
                    size={isMobile ? "sm" : "default"}
                    onClick={clearCanvas}
                    disabled={disabled}
                    className="flex items-center gap-2"
                >
                    <RotateCcw className="h-4 w-4"/>
                    Clear
                </Button>
            </div>
        </div>
    )
}

interface ResponsiveButtonGroupProps {
    buttons: Array<{
        label: string
        onClick: () => void
        variant?: 'default' | 'outline' | 'ghost'
        icon?: React.ReactNode
        disabled?: boolean
    }>
    orientation?: 'horizontal' | 'vertical' | 'auto'
    className?: string
}

export function ResponsiveButtonGroup({
                                          buttons,
                                          orientation = 'auto',
                                          className = ''
                                      }: ResponsiveButtonGroupProps) {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const getOrientationClass = () => {
        if (orientation === 'vertical') return 'flex-col space-y-2'
        if (orientation === 'horizontal') return 'flex-row space-x-2'
        // Auto: vertical on mobile, horizontal on desktop
        return isMobile ? 'flex-col space-y-2' : 'flex-row space-x-2'
    }

    return (
        <div className={`flex ${getOrientationClass()} ${className}`}>
            {buttons.map((button, index) => (
                <Button
                    key={index}
                    variant={button.variant || 'default'}
                    onClick={button.onClick}
                    disabled={button.disabled}
                    size={isMobile ? 'sm' : 'default'}
                    className={`${isMobile ? 'w-full justify-center' : ''} flex items-center gap-2`}
                >
                    {button.icon}
                    {button.label}
                </Button>
            ))}
        </div>
    )
}

interface DeviceInfoBadgeProps {
    className?: string
}

export function DeviceInfoBadge({className = ''}: DeviceInfoBadgeProps) {
    const [deviceInfo, setDeviceInfo] = useState({
        type: 'desktop',
        orientation: 'landscape',
        width: 0,
        height: 0
    })

    useEffect(() => {
        const updateDeviceInfo = () => {
            const width = window.innerWidth
            const height = window.innerHeight
            let type = 'desktop'

            if (width < 768) type = 'mobile'
            else if (width < 1024) type = 'tablet'

            setDeviceInfo({
                type,
                orientation: height > width ? 'portrait' : 'landscape',
                width,
                height
            })
        }

        updateDeviceInfo()
        window.addEventListener('resize', updateDeviceInfo)
        window.addEventListener('orientationchange', updateDeviceInfo)

        return () => {
            window.removeEventListener('resize', updateDeviceInfo)
            window.removeEventListener('orientationchange', updateDeviceInfo)
        }
    }, [])

    const getIcon = () => {
        switch (deviceInfo.type) {
            case 'mobile':
                return <Smartphone className="h-3 w-3"/>
            case 'tablet':
                return <Tablet className="h-3 w-3"/>
            default:
                return <Monitor className="h-3 w-3"/>
        }
    }

    return (
        <Badge variant="outline" className={`text-xs ${className}`}>
            <div className="flex items-center gap-1">
                {getIcon()}
                <span>
          {deviceInfo.type} • {deviceInfo.orientation} • {deviceInfo.width}×{deviceInfo.height}
        </span>
            </div>
        </Badge>
    )
}

interface ResponsiveGridProps {
    children: React.ReactNode
    cols?: {
        mobile?: number
        tablet?: number
        desktop?: number
    }
    gap?: number
    className?: string
}

export function ResponsiveGrid({
                                   children,
                                   cols = {mobile: 1, tablet: 2, desktop: 3},
                                   gap = 4,
                                   className = ''
                               }: ResponsiveGridProps) {
    const getGridClasses = () => {
        const gapClass = `gap-${gap}`
        const colClasses = [
            `grid-cols-${cols.mobile || 1}`,
            `md:grid-cols-${cols.tablet || 2}`,
            `lg:grid-cols-${cols.desktop || 3}`
        ].join(' ')

        return `grid ${gapClass} ${colClasses}`
    }

    return (
        <div className={`${getGridClasses()} ${className}`}>
            {children}
        </div>
    )
}
