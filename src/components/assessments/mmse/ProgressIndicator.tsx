// @ts-nocheck
import { SectionInfo } from './types'

interface ProgressIndicatorProps {
  currentStep: string
  sections: SectionInfo[]
  isPracticeMode?: boolean
  onSectionClick?: (sectionId: string) => void
}

export function ProgressIndicator({
  currentStep,
  sections,
  isPracticeMode = false,
  onSectionClick
}: ProgressIndicatorProps) {
  const currentIndex = sections.findIndex(s => s.id === currentStep)
  const progress = ((currentIndex + 1) / sections.length) * 100

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700">MMSE Progress</span>
        <span className="text-sm text-gray-600">
          {currentIndex + 1} of {sections.length}
        </span>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
        <div
          className="bg-gray-700 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between gap-2">
        {sections.map((section, index) => {
          const isCompleted = index < currentIndex
          const isCurrent = index === currentIndex
          const isClickable = isPracticeMode && onSectionClick

          return (
            <div
              key={section.id}
              className={`flex flex-col items-center flex-1 ${
                isClickable ? 'cursor-pointer group' : ''
              }`}
              onClick={() => isClickable && onSectionClick(section.id)}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium mb-1 transition-all ${
                  isCurrent
                    ? 'bg-gray-900 text-white'
                    : isCompleted
                    ? 'bg-gray-300 text-gray-700'
                    : 'bg-gray-100 text-gray-400'
                } ${isClickable ? 'group-hover:bg-gray-700 group-hover:text-white' : ''}`}
              >
                {index + 1}
              </div>
              <span
                className={`text-xs text-center leading-tight ${
                  isCurrent ? 'text-gray-900 font-medium' : 'text-gray-500'
                } ${isClickable ? 'group-hover:text-gray-900' : ''}`}
              >
                {section.name}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
