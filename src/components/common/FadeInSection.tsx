import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface FadeInSectionProps {
  children: ReactNode
  className?: string
  delayMs?: number
}

export function FadeInSection({ children, className = '', delayMs = 0 }: FadeInSectionProps) {
  const { ref, isInView } = useInView<HTMLDivElement>()
  const prefersReducedMotion = usePrefersReducedMotion()

  const visible = isInView || prefersReducedMotion

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: prefersReducedMotion ? '0ms' : `${delayMs}ms` }}
    >
      {children}
    </div>
  )
}
