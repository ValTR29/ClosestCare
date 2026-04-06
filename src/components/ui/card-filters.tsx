/**
 * Reusable Card Filter Component
 * Used across physical activity pages for consistent filtering UI
 */

'use client'

import React from 'react'
import { LucideIcon } from 'lucide-react'

export interface CardFilterOption {
  value: string
  label: string
  count: number
  icon: LucideIcon
  description?: string
}

interface CardFiltersProps {
  title: string
  description: string
  options: CardFilterOption[]
  activeFilter: string
  onFilterChange: (value: string) => void
}

export function CardFilters({
  title,
  description,
  options,
  activeFilter,
  onFilterChange,
}: CardFiltersProps) {
  // Automatically determine grid columns based on number of options
  const optionCount = options.length
  let gridClass = 'grid gap-4 '

  if (optionCount <= 2) {
    gridClass += 'grid-cols-2'
  } else if (optionCount <= 3) {
    gridClass += 'grid-cols-2 md:grid-cols-3'
  } else if (optionCount <= 4) {
    gridClass += 'grid-cols-2 md:grid-cols-4'
  } else if (optionCount <= 5) {
    gridClass += 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
  } else if (optionCount <= 6) {
    gridClass += 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
  } else {
    gridClass += 'grid-cols-2 md:grid-cols-4 lg:grid-cols-7'
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2 select-text">{title}</h2>
      <p className="text-slate-600 mb-6 select-text">{description}</p>

      <div className={gridClass}>
        {options.map((option) => {
          const IconComponent = option.icon
          const isActive = activeFilter === option.value

          return (
            <button
              key={option.value}
              onClick={() => onFilterChange(option.value)}
              className={`p-4 border rounded-lg transition-all duration-200 text-left hover:shadow-md cursor-pointer ${
                isActive
                  ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                  : 'bg-white border-blue-200 hover:bg-blue-50 hover:border-blue-300'
              }`}
              aria-label={option.description || `Filter by ${option.label}`}
            >
              <IconComponent className="h-8 w-8 mb-2 text-blue-500" />
              <h3 className="font-semibold text-blue-900 text-sm select-text">
                {option.label}
              </h3>
              <p className="text-xs text-blue-600 select-text">
                {option.count} {option.count === 1 ? 'item' : 'items'}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
