interface BadgeProps {
  children: string
  color?: string
  className?: string
}

export function Badge({ children, color, className = '' }: BadgeProps) {
  if (color) {
    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-mono font-medium ${className}`}
        style={{ backgroundColor: color, color: '#0F1117' }}
      >
        {children}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-mono text-ink ${className}`}
    >
      {children}
    </span>
  )
}

interface StatusPillProps {
  variant: 'active' | 'permanent'
  label: string
}

export function StatusPill({ variant, label }: StatusPillProps) {
  const isActive = variant === 'active'
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-mono font-medium ${
        isActive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-white/10 text-ink/70'
      }`}
    >
      {label}
    </span>
  )
}
