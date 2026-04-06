// @ts-nocheck
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Volume2, ZoomIn, ZoomOut } from 'lucide-react'

interface AccessibilityControlsProps {
  instructions: string
  fontSize: number
  speechEnabled: boolean
  onFontSizeChange: (size: number) => void
  onSpeak: (text: string) => void
}

export function AccessibilityControls({
  instructions,
  fontSize,
  speechEnabled,
  onFontSizeChange,
  onSpeak
}: AccessibilityControlsProps) {
  return (
    <Card className="border-none">
      <CardContent className="px-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm text-gray-700">{instructions}</p>
          </div>

          <div className="flex items-center gap-2">
            {speechEnabled && (
              <Button
                onClick={() => onSpeak(instructions)}
                variant="outline"
                size="sm"
                className="border-gray-300"
                aria-label="Read instructions aloud"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
            )}

            <div className="flex items-center gap-1">
              <Button
                onClick={() => onFontSizeChange(Math.max(14, fontSize - 2))}
                variant="outline"
                size="sm"
                className="border-gray-300"
                disabled={fontSize <= 14}
                aria-label="Decrease font size"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => onFontSizeChange(Math.min(24, fontSize + 2))}
                variant="outline"
                size="sm"
                className="border-gray-300"
                disabled={fontSize >= 24}
                aria-label="Increase font size"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
