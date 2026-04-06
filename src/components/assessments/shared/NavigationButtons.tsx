// @ts-nocheck
import {Button} from '@/components/ui/button'
import {ArrowLeft, ArrowRight, SkipForward} from 'lucide-react'
import {useTranslations} from 'next-intl'

interface NavigationButtonsProps {
  onBack?: () => void
  onContinue: () => void
  onSkip?: () => void
  continueLabel?: string
  continueDisabled?: boolean
  isPracticeMode?: boolean
  fontSize?: number
  backLabel?: string
  skipLabel?: string
}

export function NavigationButtons({
  onBack,
  onContinue,
  onSkip,
  continueLabel,
  continueDisabled = false,
  isPracticeMode = false,
  fontSize = 18,
  backLabel,
  skipLabel
}: NavigationButtonsProps) {
  const t = useTranslations('common')

  const finalContinueLabel = continueLabel || t('continue')
  const finalBackLabel = backLabel || t('back')
  const finalSkipLabel = skipLabel || t('skip')
  return (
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
          <span>{finalBackLabel}</span>
        </Button>
      )}

      <Button
        onClick={onContinue}
        disabled={continueDisabled}
        className={`flex-1 py-5 font-medium transition-all ${
          continueDisabled
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-gray-900 hover:bg-gray-800 text-white shadow-sm'
        }`}
        size="lg"
        style={{ fontSize: `${fontSize}px` }}
      >
        <span>{finalContinueLabel}</span>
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
          <span>{finalSkipLabel}</span>
          <SkipForward className="ml-2 h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
