import { LucideIcon } from 'lucide-react'

interface InstructionBoxProps {
  icon: LucideIcon
  children: React.ReactNode
  fontSize?: number
}

export function InstructionBox({
  icon: Icon,
  children,
  fontSize = 18
}: InstructionBoxProps) {
  return (
    <div className="border-l-4 border-secondary bg-secondary/20 p-4 rounded-r text-primary">
      <Icon className="h-5 w-5 mb-2" />
      <div className="leading-relaxed" style={{ fontSize: `${fontSize * 0.78}px` }}>
        {children}
      </div>
    </div>
  )
}
