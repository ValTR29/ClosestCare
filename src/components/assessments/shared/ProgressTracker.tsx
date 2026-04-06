// @ts-nocheck
interface ProgressTrackerProps {
  completed: number
  total: number
  fontSize?: number
  label?: string
}

export function ProgressTracker({
  completed,
  total,
  fontSize = 18,
  label = 'Progress'
}: ProgressTrackerProps) {
  return (
    <div className="pt-2 pb-4 border-t border-gray-100">
      <p className="text-gray-600" style={{ fontSize: `${fontSize * 0.78}px` }}>
        {label}: {completed} of {total} {total === 1 ? 'item' : 'items'} completed
      </p>
    </div>
  )
}
