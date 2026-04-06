// @ts-nocheck
import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, ArrowRight, SkipForward } from 'lucide-react'
import { SectionProps } from './types'
import { EnhancedDrawingCanvas } from '@/components/ui/enhanced-drawing-canvas'

export function ClockDrawingSection({
  onComplete,
  onBack,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  ProgressIndicator,
  AccessibilityControls,
}: SectionProps) {
  const t = useTranslations('assessments.miniCog.sections.clockDrawing')
  const [clockDrawing, setClockDrawing] = useState<string>('')

  // Scroll to top when section loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleSubmit = () => {
    // For self-scoring, we'll assume 2 points if drawing is complete
    // In real assessment, scorer would evaluate
    const score = clockDrawing ? 2 : 0
    onComplete(score)
  }

  const containerStyle = {
    fontSize: `${fontSize}px`,
    '--font-size-multiplier': fontSize / 18
  } as React.CSSProperties

  const isFormComplete = clockDrawing !== ''

  // Reference for clock showing 11:10
  const clockReference = (
    <div className="flex justify-center items-center p-4">
      <svg width="200" height="200" viewBox="0 0 200 200" className="max-w-full">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#374151" strokeWidth="2"/>
        <text x="100" y="35" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">12</text>
        <text x="155" y="55" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">1</text>
        <text x="170" y="75" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">2</text>
        <text x="175" y="105" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">3</text>
        <text x="170" y="135" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">4</text>
        <text x="155" y="155" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">5</text>
        <text x="100" y="175" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">6</text>
        <text x="45" y="155" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">7</text>
        <text x="30" y="135" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">8</text>
        <text x="25" y="105" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">9</text>
        <text x="30" y="75" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">10</text>
        <text x="45" y="55" textAnchor="middle" fontSize="14" fill="#374151" fontWeight="600">11</text>
        {/* Hour hand pointing to 11 */}
        <line x1="100" y1="100" x2="65" y2="55" stroke="#374151" strokeWidth="4" strokeLinecap="round"/>
        {/* Minute hand pointing to 2 */}
        <line x1="100" y1="100" x2="135" y2="70" stroke="#374151" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="100" cy="100" r="4" fill="#374151"/>
      </svg>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto" style={containerStyle}>
      {ProgressIndicator && <ProgressIndicator />}

      {AccessibilityControls && (
        <div className="mb-6">
          <AccessibilityControls />
        </div>
      )}

      <Card className="border-gray-200">
        <CardHeader className="border-b border-gray-100 px-8 py-4">
          <div className="flex items-start gap-4">
            <div className="bg-gray-100 text-gray-700 rounded-lg w-12 h-12 flex items-center justify-center font-medium flex-shrink-0" style={{ fontSize: `${fontSize * 0.78}px` }}>
              2/3
            </div>
            <div className="flex-1">
              <CardTitle className="text-gray-900 font-semibold mb-1" style={{ fontSize: `${fontSize * 1.11}px` }}>
                {t('title')}
              </CardTitle>
              <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
                {t('subtitle')}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-8 py-4">
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900" style={{ fontSize: `${fontSize * 0.89}px` }}>
              {t('heading')}
            </h3>
            <p className="text-gray-600 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {t('requirements')}
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-1" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {(t.raw('requirementsList') as string[]).map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>

            <EnhancedDrawingCanvas
              width={600}
              height={400}
              onDrawingChange={(dataURL) => setClockDrawing(dataURL)}
              showGrid={false}
              allowZoom={false}
              // referenceImage={clockReference}
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-700 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
              <strong>{t('scoringLabel')}</strong> {t('scoringNote')}
            </p>
          </div>

          <div className="pt-2 pb-4 border-t border-gray-100">
            <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {t('progressText', { completed: clockDrawing ? '1' : '0', total: '1' })}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {onBack && (
              <Button
                onClick={onBack}
                variant="outline"
                className="py-5 font-medium border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                size="lg"
                style={{ fontSize: `${fontSize * 0.78}px` }}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                <span>{t('backLabel')}</span>
              </Button>
            )}

            <Button
              onClick={handleSubmit}
              disabled={!isFormComplete && !isPracticeMode}
              className={`flex-1 py-5 font-medium transition-all ${
                isFormComplete || isPracticeMode
                  ? 'bg-gray-900 hover:bg-gray-800 text-white shadow-sm'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              size="lg"
              style={{ fontSize: `${fontSize}px` }}
            >
              <span>{t('continueLabel')}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {isPracticeMode && onSkip && (
              <Button
                onClick={onSkip}
                variant="outline"
                className="py-5 font-medium border-gray-300 text-gray-600 hover:bg-gray-50"
                size="lg"
                style={{ fontSize: `${fontSize * 0.78}px` }}
              >
                <span>{t('skipLabel')}</span>
                <SkipForward className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>

          {isPracticeMode && (
            <p className="text-center text-gray-500 mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
              {t('practiceModeNote')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
