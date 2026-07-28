import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium font-body transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal'

const variants: Record<Variant, string> = {
  primary: 'bg-teal text-bg hover:bg-teal/90',
  secondary: 'border border-ink/25 text-ink hover:border-teal hover:text-teal',
}

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

export function Button({ variant = 'primary', children, className = '', ...props }: AnchorProps | ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`

  if ('href' in props && props.href) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
