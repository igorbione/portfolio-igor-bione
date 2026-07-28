import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  accentColor?: string
}

export function Card({ children, className = '', accentColor }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/5 bg-surface p-6 transition-transform duration-200 hover:-translate-y-1 ${className}`}
      style={accentColor ? { borderLeft: `3px solid ${accentColor}` } : undefined}
    >
      {children}
    </div>
  )
}
