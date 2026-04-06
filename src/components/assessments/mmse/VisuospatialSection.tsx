// @ts-nocheck
import {useEffect, useState} from 'react'
import {useTranslations} from 'next-intl'
import {Button} from '@/components/ui/button'

import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {ArrowLeft, ArrowRight, SkipForward} from 'lucide-react'
import {SectionProps} from './types'
import {AssessmentProgressIndicator} from '@/components/ui/assessment-progress-indicator'
import {EnhancedDrawingCanvas} from '@/components/ui/enhanced-drawing-canvas'

export function VisuospatialSection({
  onComplete,
  onBack,
  onSkip,
  onSectionJump,
  isPracticeMode = false,
  fontSize = 18,
  speakText,
  ProgressIndicator: CustomProgressIndicator,
  AccessibilityControls: CustomAccessibilityControls,
  sections
}: SectionProps) {
  // Scroll to top when section loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const t = useTranslations('assessments.mmse')
  const tCommon = useTranslations('common')
  const [hasDrawn, setHasDrawn] = useState(false)

  const handleDrawingChange = () => {
    setHasDrawn(true)
  }

  const handleSubmit = () => {
    // In practice mode or if user has drawn, score as 1
    // In real assessment, professional would evaluate the drawing
    const score = hasDrawn || isPracticeMode ? 1 : 0
    onComplete(score)
  }

  const isFormComplete = hasDrawn

  // Reference image component
  const referenceImage = (
      <div className="flex justify-center items-center p-4">
      <svg width="280" height="200" viewBox="0 0 280 200" className="max-w-full">
        {/* Left Pentagon */}
        <polygon
          points="70,30 130,50 110,110 30,110 10,50"
          fill="none"
          stroke="#374151"
          strokeWidth="2"
        />
        {/* Right Pentagon */}
        <polygon
          points="150,70 210,90 190,150 110,150 90,90"
          fill="none"
          stroke="#374151"
          strokeWidth="2"
        />
      </svg>
    </div>
  )

  return (
      <div className="max-w-3xl mx-auto">
        {CustomProgressIndicator && <CustomProgressIndicator/>}
        {!CustomProgressIndicator && (
            <AssessmentProgressIndicator
                currentStep="visuospatial"
                sections={sections}
            />
        )}

        {CustomAccessibilityControls && (
            <div className="mb-6">
              <CustomAccessibilityControls />
            </div>
        )}
        <Card>
          <CardHeader className="border-b border-gray-100 px-8 py-4">
            <div className="flex items-start gap-4">
              <div
                  className="bg-gray-100 text-gray-700 rounded-lg w-12 h-12 flex items-center justify-center font-medium flex-shrink-0"
                  style={{fontSize: `${fontSize * 0.78}px`}}>
                {t('common.sectionNumber', {current: 6, total: 6})}
              </div>
              <div className="flex-1">
                <CardTitle className="text-gray-900 font-semibold mb-1" style={{fontSize: `${fontSize * 1.11}px`}}>
                  {t('visuospatial.title')}
                </CardTitle>
                <p className="text-gray-600" style={{fontSize: `${fontSize * 0.78}px`}}>
                  {t('visuospatial.subtitle')}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8 py-4">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {t('visuospatial.requirementsTitle')}
            </h4>
            <ul className="space-y-2 text-gray-700" style={{ fontSize: `${fontSize * 0.78}px` }}>
              <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-0.5">•</span>
                <span>{t('visuospatial.requirement1')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-0.5">•</span>
                <span>{t('visuospatial.requirement2')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-500 mt-0.5">•</span>
                <span>{t('visuospatial.requirement3')}</span>
              </li>
            </ul>
          </div>

          {/* Drawing Canvas */}
          <div className="space-y-2">
            <EnhancedDrawingCanvas
              width={600}
              height={400}
              referenceImage={referenceImage}
              onDrawingChange={handleDrawingChange}
              showGrid={false}
              allowZoom={true}
            />
          </div>

          <div className="pt-2 pb-4 border-t border-gray-100">
            <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
              {t('visuospatial.progress', { completed: hasDrawn ? 1 : 0 })}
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
                <span>{tCommon('back')}</span>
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
              <span>{t('visuospatial.completeAssessment')}</span>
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
                <span>{tCommon('skip')}</span>
                <SkipForward className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>

          {isPracticeMode && (
            <p className="text-center text-gray-500 mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
              {tCommon('practiceModeNote')}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
