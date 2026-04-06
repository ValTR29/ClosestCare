"use client"

import React, {useCallback, useEffect, useRef, useState} from 'react'
import {useTranslations} from 'next-intl'
import {Button} from '@/components/ui/button'
import {Slider} from '@/components/ui/slider'
import {Badge} from '@/components/ui/badge'
import {Redo2, RotateCcw, Undo2} from 'lucide-react'

interface DrawingState {
    imageData: ImageData | null
    timestamp: number
}

interface EnhancedDrawingCanvasProps {
    width?: number
    height?: number
    className?: string
    onDrawingChange?: (dataURL: string) => void
    onDrawingComplete?: () => void
    disabled?: boolean
    showGrid?: boolean
    allowZoom?: boolean
    referenceImage?: React.ReactNode
}

const COLORS = [
    '#000000', // Black
    '#ef4444', // Red
    '#3b82f6', // Blue
    '#10b981', // Green
    '#f59e0b', // Yellow
    '#8b5cf6', // Purple
    '#f97316', // Orange
    '#64748b'  // Gray
]

// const BRUSH_SIZES = [1, 2, 3, 5, 8, 12]

export function EnhancedDrawingCanvas({
                                          width = 600,
                                          height = 400,
                                          className = '',
                                          onDrawingChange,
                                          onDrawingComplete,
                                          disabled = false,
                                          showGrid: initialShowGrid = false,
                                          allowZoom = true,
                                          referenceImage
                                      }: EnhancedDrawingCanvasProps) {

    const t = useTranslations('drawingCanvas')
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const [isDrawing, setIsDrawing] = useState(false)
    const [brushSize, setBrushSize] = useState(2)
    const [selectedColor, setSelectedColor] = useState('#000000')
    const [showGrid, ] = useState(initialShowGrid)
    const [zoom] = useState(1)

    // Undo/Redo functionality
    const [history, setHistory] = useState<DrawingState[]>([])
    const [historyIndex, setHistoryIndex] = useState(-1)

    const setupCanvas = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Set canvas size
        canvas.width = width
        canvas.height = height

        // Configure drawing context
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.fillStyle = 'white'
        ctx.fillRect(0, 0, width, height)

        // Save initial state
        saveToHistory()
    }, [width, height])

    const saveToHistory = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const newState: DrawingState = {
            imageData,
            timestamp: Date.now()
        }

        // Remove any future history if we're not at the end
        const newHistory = history.slice(0, historyIndex + 1)
        newHistory.push(newState)

        // Limit history to 50 states
        if (newHistory.length > 50) {
            newHistory.shift()
        } else {
            setHistoryIndex(prev => prev + 1)
        }

        setHistory(newHistory)
    }, [history, historyIndex])

    const undo = useCallback(() => {
        if (historyIndex <= 0) return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const prevIndex = historyIndex - 1
        const prevState = history[prevIndex]

        if (prevState?.imageData) {
            ctx.putImageData(prevState.imageData, 0, 0)
            setHistoryIndex(prevIndex)
            onDrawingChange?.(canvas.toDataURL())
        }
    }, [history, historyIndex, onDrawingChange])

    const redo = useCallback(() => {
        if (historyIndex >= history.length - 1) return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const nextIndex = historyIndex + 1
        const nextState = history[nextIndex]

        if (nextState?.imageData) {
            ctx.putImageData(nextState.imageData, 0, 0)
            setHistoryIndex(nextIndex)
            onDrawingChange?.(canvas.toDataURL())
        }
    }, [history, historyIndex, onDrawingChange])

    const clearCanvas = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.fillStyle = 'white'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        saveToHistory()
        onDrawingChange?.(canvas.toDataURL())
    }, [saveToHistory, onDrawingChange])

    const redrawCanvas = useCallback(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Restore the current drawing state
        if (history[historyIndex]?.imageData) {
            ctx.putImageData(history[historyIndex].imageData, 0, 0)
        }

        // Draw grid on top if enabled
        if (showGrid) {
            const gridSize = 20
            ctx.save()
            ctx.globalAlpha = 0.15
            ctx.strokeStyle = '#3b82f6'
            ctx.lineWidth = 1

            // Draw vertical lines
            for (let x = 0; x <= canvas.width; x += gridSize) {
                ctx.beginPath()
                ctx.moveTo(x, 0)
                ctx.lineTo(x, canvas.height)
                ctx.stroke()
            }

            // Draw horizontal lines
            for (let y = 0; y <= canvas.height; y += gridSize) {
                ctx.beginPath()
                ctx.moveTo(0, y)
                ctx.lineTo(canvas.width, y)
                ctx.stroke()
            }

            ctx.restore()
        }
    }, [showGrid, history, historyIndex])

    const getMousePos = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current
        if (!canvas) return {x: 0, y: 0}

        const rect = canvas.getBoundingClientRect()
        const scaleX = canvas.width / rect.width
        const scaleY = canvas.height / rect.height

        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        }
    }, [])

    const startDrawing = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        if (disabled) return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        setIsDrawing(true)
        const pos = getMousePos(e)

        ctx.beginPath()
        ctx.moveTo(pos.x, pos.y)
        ctx.strokeStyle = selectedColor
        ctx.lineWidth = brushSize
    }, [disabled, getMousePos, selectedColor, brushSize])

    const draw = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing || disabled) return

        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const pos = getMousePos(e)
        ctx.lineTo(pos.x, pos.y)
        ctx.stroke()
    }, [isDrawing, disabled, getMousePos])

    const stopDrawing = useCallback(() => {
        if (!isDrawing) return

        setIsDrawing(false)
        saveToHistory()

        const canvas = canvasRef.current
        if (canvas) {
            onDrawingChange?.(canvas.toDataURL())
            onDrawingComplete?.()
        }
    }, [isDrawing, saveToHistory, onDrawingChange, onDrawingComplete])

    // const downloadDrawing = useCallback(() => {
    //     const canvas = canvasRef.current
    //     if (!canvas) return
    //
    //     const link = document.createElement('a')
    //     link.download = `drawing-${Date.now()}.png`
    //     link.href = canvas.toDataURL()
    //     link.click()
    // }, [])

    useEffect(() => {
        setupCanvas()
    }, [setupCanvas])

    useEffect(() => {
        redrawCanvas()
    }, [showGrid, redrawCanvas])

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'z':
                        e.preventDefault()
                        if (e.shiftKey) {
                            redo()
                        } else {
                            undo()
                        }
                        break
                    case 'y':
                        e.preventDefault()
                        redo()
                        break
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [undo, redo])

    const canUndo = historyIndex > 0
    const canRedo = historyIndex < history.length - 1

    return (
        <div className={`space-y-6 p-2 ${className}`}>
            {/* Toolbar */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="space-y-4">
                    {/* Row 1: Main Controls */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Undo/Redo */}
                        <div className="flex items-center gap-2 border-r border-gray-300 pr-3">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={undo}
                                disabled={!canUndo || disabled}
                                className="flex items-center gap-1.5 h-9"
                            >
                                <Undo2 className="h-4 w-4"/>
                                <span className="hidden sm:inline">{t('undo')}</span>
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={redo}
                                disabled={!canRedo || disabled}
                                className="flex items-center gap-1.5 h-9"
                            >
                                <Redo2 className="h-4 w-4"/>
                                <span className="hidden sm:inline">{t('redo')}</span>
                            </Button>
                        </div>

                        {/* Clear */}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={clearCanvas}
                            disabled={disabled}
                            className="flex items-center gap-1.5 h-9 border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                        >
                            <RotateCcw className="h-4 w-4"/>
                            <span className="hidden sm:inline">{t('clear')}</span>
                        </Button>

                        {/* Brush Size */}
                        <div className="flex items-center gap-3 border-l border-gray-300 pl-3 min-w-[180px] w-96">
                            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{t('brushSize')}:</span>
                            <Slider
                                value={[brushSize]}
                                onValueChange={(value) => setBrushSize(value[0])}
                                min={1}
                                max={12}
                                step={1}
                                className="flex-1"
                                disabled={disabled}
                            />
                            <Badge variant="outline" className="min-w-[32px] justify-center text-xs">
                                {brushSize}
                            </Badge>
                        </div>
                    </div>

                    {/* Row 2: Colors */}
                    <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                        <span className="text-sm font-medium text-gray-700">{t('color')}:</span>
                        <div className="flex gap-2 flex-wrap">
                            {COLORS.map((color) => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => setSelectedColor(color)}
                                    disabled={disabled}
                                    className={`w-8 h-8 rounded-md border-2 transition-all hover:scale-110 ${selectedColor === color
                                        ? 'border-gray-900 scale-110 ring-2 ring-offset-2 ring-gray-400'
                                        : 'border-gray-300 hover:border-gray-400'}`}
                                    style={{backgroundColor: color}}
                                    title={color}
                                    aria-label={`Select color ${color}`}
                                    aria-pressed={selectedColor === color}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Drawing Area */}
            <div
                ref={containerRef}
                className="relative"
            >
                {/* Reference Image (if provided) */}
                {referenceImage && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Reference Image Column */}
                        <div className="space-y-3 flex flex-col">
                            <div className="flex items-center gap-2">
                                {/*<div className="h-8 w-1 bg-blue-500 rounded-full"></div>*/}
                                <h3 className="text-base font-semibold text-gray-900">{t('referenceImage')}</h3>
                            </div>
                            <div className="border-2 border-gray-300 rounded-lg bg-gradient-to-br from-gray-50 to-white p-8 flex items-center justify-center flex-1 overflow-hidden" style={{ minHeight: `${height}px` }}>
                                {referenceImage}
                            </div>
                            {/*<p className="text-sm text-gray-600 italic">{t('copyAccurately')}</p>*/}
                        </div>

                        {/* Drawing Canvas Column */}
                        <div className="space-y-3 flex flex-col">
                            <div className="flex items-center gap-2">
                                {/*<div className="h-8 w-1 bg-blue-600 rounded-full"></div>*/}
                                <h3 className="text-base font-semibold text-gray-900">{t('yourDrawing')}</h3>
                            </div>
                            <div className="border-2 border-gray-300 rounded-lg bg-white shadow-inner flex-1 flex items-center justify-center overflow-hidden" style={{ minHeight: `${height}px` }}>
                                <canvas
                                    ref={canvasRef}
                                    className="cursor-crosshair"
                                    onMouseDown={startDrawing}
                                    onMouseMove={draw}
                                    onMouseUp={stopDrawing}
                                    onMouseLeave={stopDrawing}
                                    style={{
                                        transform: `scale(${zoom})`,
                                        transformOrigin: 'center',
                                        touchAction: allowZoom ? 'none' : 'auto'
                                    }}
                                />
                            </div>
                            {/*<p className="text-sm text-gray-600 italic">{t('useTools')}</p>*/}
                        </div>
                    </div>
                )}

                {/* Canvas Only */}
                {!referenceImage && (
                    <div className="border-2 border-gray-300 rounded-lg bg-white p-4">
                        <canvas
                            ref={canvasRef}
                            className="cursor-crosshair w-full h-auto rounded-lg"
                            onMouseDown={startDrawing}
                            onMouseMove={draw}
                            onMouseUp={stopDrawing}
                            onMouseLeave={stopDrawing}
                            style={{
                                transform: `scale(${zoom})`,
                                transformOrigin: 'center',
                                touchAction: 'none'
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Keyboard shortcuts help */}
            {/*<div className="bg-blue-50 border border-blue-200 rounded-lg p-3">*/}
            {/*    <div className="text-sm text-blue-900 space-y-1">*/}
            {/*        <p className="font-semibold flex items-center gap-2">*/}
            {/*            <span className="text-blue-600">⌨️</span>*/}
            {/*            {t('keyboardShortcuts')}*/}
            {/*        </p>*/}
            {/*        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-xs text-blue-700">*/}
            {/*            <p>• <kbd className="px-1.5 py-0.5 bg-white rounded border border-blue-300">Ctrl+Z</kbd> / <kbd className="px-1.5 py-0.5 bg-white rounded border border-blue-300">Cmd+Z</kbd> - {t('undo')}</p>*/}
            {/*            <p>• <kbd className="px-1.5 py-0.5 bg-white rounded border border-blue-300">Ctrl+Shift+Z</kbd> / <kbd className="px-1.5 py-0.5 bg-white rounded border border-blue-300">Cmd+Shift+Z</kbd> - {t('redo')}</p>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}
        </div>
    )
}
