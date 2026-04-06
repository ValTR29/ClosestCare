// @ts-nocheck
import {Button} from '@/components/ui/button'
import {Volume2} from 'lucide-react'

interface WordMemoryDisplayProps {
  words: string[]
  showWords: boolean
  onSpeak?: (text: string) => void
  fontSize?: number
  readCount?: number
  maxReads?: number
  layout?: 'horizontal' | 'vertical' | 'grid'
  rememberText?: string
  hiddenText?: string
  readCountText?: string
  memorizeText?: string
}

export function WordMemoryDisplay({
  words,
  showWords,
  onSpeak,
  fontSize = 18,
  readCount,
  maxReads,
                                    layout = 'vertical',
                                    rememberText = 'Remember these words:',
                                    hiddenText = 'Words are hidden. Try to remember them.',
                                    readCountText = 'Read count:',
                                    memorizeText = "Click Continue when you've memorized the words"
}: WordMemoryDisplayProps) {
  const getLayoutClasses = () => {
    switch (layout) {
      case 'horizontal':
        return 'flex flex-wrap justify-center gap-4'
      case 'grid':
        return 'grid grid-cols-1 md:grid-cols-3 gap-4'
      case 'vertical':
      default:
        return 'flex flex-col gap-4 items-center justify-center'
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <div className="text-center space-y-4">
          <p className="text-gray-700 font-medium" style={{ fontSize: `${fontSize * 0.89}px` }}>
            {showWords ? rememberText : hiddenText}
          </p>

          {showWords && (
            <div className={getLayoutClasses()}>
              {words.map((word, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="bg-white border-2 border-gray-300 rounded-lg px-8 py-4 min-w-[200px] text-center">
                    <span className="font-semibold text-gray-900" style={{ fontSize: `${fontSize * 1.33}px` }}>
                      {word}
                    </span>
                  </div>
                  {onSpeak && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSpeak(word)}
                      className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      aria-label={`Read word: ${word}`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}

          {readCount !== undefined && maxReads !== undefined && (
            <p className="text-sm text-gray-600 mt-4">
              {readCountText} {readCount + 1} of {maxReads}
            </p>
          )}
        </div>
      </div>

        {showWords && (
          <p className="text-center text-gray-500 mt-2" style={{ fontSize: `${fontSize * 0.67}px` }}>
            {memorizeText}
          </p>
        )}
    </div>
  )
}
