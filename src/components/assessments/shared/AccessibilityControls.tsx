// @ts-nocheck
'use client'

import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Volume2, ZoomIn, ZoomOut } from 'lucide-react'

export const MIN_FONT_SIZE = 16
export const MAX_FONT_SIZE = 24

interface AccessibilityControlsProps {
  instructions: string
  fontSize: number
  speechEnabled?: boolean
  onFontSizeChange: (size: number) => void
  onSpeak: (text: string) => void
}

export function AccessibilityControls({
  instructions,
  fontSize,
  speechEnabled = true,
  onFontSizeChange,
  onSpeak
}: AccessibilityControlsProps) {
  const t = useTranslations('common.accessibility')

  return (
    <div className="accessibility-controls mb-6 p-4 rounded-lg border border-gray-200 bg-white">
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <span className="text-base font-semibold text-gray-700">{t('tools')}</span>

        {/* Font Size Controls */}
        <div className="flex items-center gap-2 bg-white rounded-lg p-2 border border-gray-300">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFontSizeChange(Math.max(fontSize - 2, MIN_FONT_SIZE))}
            className="text-sm px-3 py-2 h-auto text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            disabled={fontSize <= MIN_FONT_SIZE}
            aria-label={t('decreaseFontSize')}
          >
            <ZoomOut className="w-5 h-5 mr-1" />
            {t('smaller')}
          </Button>
          <span className="text-sm px-3 font-semibold text-gray-700 min-w-[60px] text-center">
            {fontSize}px
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFontSizeChange(Math.min(fontSize + 2, MAX_FONT_SIZE))}
            className="text-sm px-3 py-2 h-auto text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            disabled={fontSize >= MAX_FONT_SIZE}
            aria-label={t('increaseFontSize')}
          >
            <ZoomIn className="w-5 h-5 mr-1" />
            {t('larger')}
          </Button>
        </div>

        {/* Read Aloud Button */}
        {speechEnabled && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onSpeak(instructions)}
            className="text-sm px-4 py-4 h-auto font-semibold border border-gray-300"
            aria-label={t('readAloud')}
          >
            <Volume2 className="w-4 h-4 mr-2" />
            {t('readAloud')}
          </Button>
        )}
      </div>
    </div>
  )
}
