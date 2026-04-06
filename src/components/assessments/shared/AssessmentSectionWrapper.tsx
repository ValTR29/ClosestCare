// @ts-nocheck
import { useEffect, ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { NavigationButtons } from './NavigationButtons'

interface AssessmentSectionWrapperProps {
  sectionNumber: string
  title: string
  subtitle: string
  onComplete: () => void
  onBack?: () => void
  onSkip?: () => void
  isFormComplete: boolean
  isPracticeMode?: boolean
  fontSize?: number
  continueLabel?: string
  showProgressTracker?: boolean
  progressText?: string
  ProgressIndicator?: React.ComponentType
  AccessibilityControls?: React.ComponentType<{ instructions: string }>
  accessibilityInstructions?: string
  children: ReactNode
}

export function AssessmentSectionWrapper({
  sectionNumber,
  title,
  subtitle,
  onComplete,
  onBack,
  onSkip,
  isFormComplete,
  isPracticeMode = false,
  fontSize = 18,
  continueLabel = 'Continue',
  showProgressTracker = false,
  progressText,
  ProgressIndicator,
  AccessibilityControls,
  accessibilityInstructions,
  children
}: AssessmentSectionWrapperProps) {
  // Scroll to top when section loads
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const containerStyle = {
    fontSize: `${fontSize}px`,
    '--font-size-multiplier': fontSize / 18
  } as React.CSSProperties

  return (
    <div className="max-w-4xl mx-auto" style={containerStyle}>
      {ProgressIndicator && <ProgressIndicator />}

      {AccessibilityControls && accessibilityInstructions && (
        <div className="mb-6">
          <AccessibilityControls instructions={accessibilityInstructions} />
        </div>
      )}

      <Card className="border-gray-200">
        <CardHeader className="border-b border-gray-100 px-8 py-4">
          <div className="flex items-start gap-4">
            <div
              className="bg-gray-100 text-gray-700 rounded-lg w-12 h-12 flex items-center justify-center font-medium flex-shrink-0"
              style={{ fontSize: `${fontSize * 0.78}px` }}
            >
              {sectionNumber}
            </div>
            <div className="flex-1">
              <CardTitle className="text-gray-900 font-semibold mb-1" style={{ fontSize: `${fontSize * 1.11}px` }}>
                {title}
              </CardTitle>
              <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
                {subtitle}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-8 py-4">
          {children}

          {showProgressTracker && progressText && (
            <div className="pt-2 pb-4 border-t border-gray-100">
              <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
                {progressText}
              </p>
            </div>
          )}

          <NavigationButtons
            onBack={onBack}
            onContinue={onComplete}
            onSkip={onSkip}
            continueLabel={continueLabel}
            continueDisabled={!isFormComplete && !isPracticeMode}
            isPracticeMode={isPracticeMode}
            fontSize={fontSize}
          />

          {isPracticeMode && (
            <p className="text-center text-gray-500 mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
              Practice mode: Skip or continue without completing all fields
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
