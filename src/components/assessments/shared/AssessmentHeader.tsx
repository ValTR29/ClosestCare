// @ts-nocheck
"use client"
// @ts-nocheck

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowLeft, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'

interface AssessmentHeaderProps {
  title: string
  isPracticeMode?: boolean
  onExit: (() => void) | undefined
}

export function AssessmentHeader({ title, isPracticeMode = false, onExit }: AssessmentHeaderProps) {
  const t = useTranslations('assessment-common')
  const [showExitDialog, setShowExitDialog] = useState(false)

  const handleBackClick = () => {
    setShowExitDialog(true)
  }

  const handleConfirmExit = () => {
    setShowExitDialog(false)
    onExit()
  }

  const handleCancelExit = () => {
    setShowExitDialog(false)
  }

  return (
    <>
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBackClick}
                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                <span className="font-medium">{t('header.exitAssessment')}</span>
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center gap-3">
                <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
                {isPracticeMode && (
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {t('header.practiceMode')}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-blue-600" />
              </div>
              <DialogTitle className="text-xl">{t('dialog.title')}</DialogTitle>
            </div>
            <DialogDescription className="text-base leading-relaxed pt-2 text-foreground">
              {isPracticeMode ? (
                <>
                  {t('dialog.practiceModeMessage')}
                </>
              ) : (
                <>
                  {t('dialog.realModeMessage')} <strong>{t('dialog.progressLost')}</strong> {t('dialog.startOver')}
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <DialogClose asChild>
              <Button
                variant="outline"
                onClick={handleCancelExit}
                className="border-gray-300 text-gray-700 hover:bg-gray-50 mr-2"
              >
                {t('dialog.cancel')}
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button
                onClick={handleConfirmExit}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {t('dialog.confirmExit')}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
