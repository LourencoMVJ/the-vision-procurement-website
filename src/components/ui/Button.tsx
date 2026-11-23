import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'gold' | 'white' | 'outline' | 'outline-light'

interface ButtonProps extends ComponentPropsWithoutRef<'a'> {
  variant?: Variant
  icon?: ReactNode
  children: ReactNode
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200'

const VARIANTS: Record<Variant, string> = {
  gold: 'bg-gold-500 text-ink shadow-[0_6px_18px_-8px_rgb(168_132_47/0.9)] hover:bg-gold-400',
  white:
    'bg-white text-ink shadow-card ring-1 ring-ink/10 hover:bg-ink hover:text-white hover:ring-ink',
  outline: 'border border-ink/80 bg-white text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/70 bg-white/5 text-white hover:bg-white hover:text-ink',
}

export function Button({ variant = 'gold', icon, children, className = '', ...rest }: ButtonProps) {
  return (
    <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
      {icon}
    </a>
  )
}
