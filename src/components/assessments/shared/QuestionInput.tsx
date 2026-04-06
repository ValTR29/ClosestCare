// @ts-nocheck
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Volume2} from 'lucide-react'
import {useTranslations} from "next-intl"

interface QuestionInputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  fontSize?: number
  speakText?: (text: string) => void
  type?: 'text' | 'number'
  min?: number
  max?: number
  hint?: string
  required?: boolean
}

export function QuestionInput({
  id,
  label,
  value,
  onChange,
  placeholder = '',
  fontSize = 18,
  speakText,
  type = 'text',
  min,
  max,
  hint,
  required = false
}: QuestionInputProps) {
  const t = useTranslations("common")

  const listenLabel = t("listen")
  const listenAriaLabel = t("listenTo", {label})

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label
          htmlFor={id}
          className="font-medium text-gray-900"
          style={{ fontSize: `${fontSize * 0.78}px` }}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
        {speakText && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => speakText(label)}
            className="text-xs px-2 py-1 h-auto text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            aria-label={listenAriaLabel}
          >
            <Volume2 className="w-3.5 h-3.5 mr-1" />
            {listenLabel}
          </Button>
        )}
      </div>

      {hint && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-gray-600 text-sm" style={{ fontSize: `${fontSize * 0.78}px` }}>
            {hint}
          </p>
        </div>
      )}

      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="p-3 border-gray-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 placeholder:text-gray-400"
        style={{ fontSize: `${fontSize}px`, minHeight: `${fontSize * 2.5}px` }}
        type={type}
        min={min}
        max={max}
        aria-label={label}
      />
    </div>
  )
}
