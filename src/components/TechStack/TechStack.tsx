import type { ReactNode } from 'react'
import './TechStack.css'

type TechStackProps = {
  label: string
  icon: ReactNode
  accentColor?: string
}

export default function TechStack({ label, icon, accentColor }: TechStackProps) {
  return (
    <div
      className="techstack glass-card"
      style={
        accentColor ? ({ ['--tech-accent' as never]: accentColor } as never) : undefined
      }
    >
      <div className="techstack__icon" aria-hidden="true">
        {icon}
      </div>
      <div className="techstack__label">{label}</div>
    </div>
  )
}
