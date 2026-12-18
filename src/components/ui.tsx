import { RollText } from '@/components/AnimatedText'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Magnetic } from '@/components/motion/magnetic'
import { cn } from '@/lib/utils'

type Variant = 'solid' | 'outline' | 'light' | 'ghostLight'

const variants: Record<Variant, { button: string; icon: string }> = {
  solid: { button: 'bg-ink text-paper hover:bg-black', icon: 'bg-paper text-ink' },
  outline: { button: 'border border-ink/25 hover:border-ink', icon: 'bg-ink text-paper' },
  light: { button: 'bg-paper text-ink hover:bg-white', icon: 'bg-ink text-paper' },
  ghostLight: { button: 'border border-paper/30 text-paper hover:border-paper', icon: 'bg-paper text-ink' },
}

export function Button({
  href,
  children,
  variant = 'solid',
  down = false,
  className,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  down?: boolean
  className?: string
}) {
  const external = href.startsWith('http')
  const Icon = down ? ArrowDownRight : ArrowUpRight
  return (
    <Magnetic strength={0.15}>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={cn(
          'group inline-flex h-12 items-center gap-3 rounded-full pr-1.5 pl-6 text-sm font-medium transition-colors',
          variants[variant].button,
          className,
        )}
      >
        {typeof children === 'string' ? <RollText>{children}</RollText> : children}
        <span className={cn('grid size-9 place-items-center rounded-full', variants[variant].icon)}>
          <Icon className="size-4 transition-transform group-hover:rotate-45" aria-hidden />
        </span>
      </a>
    </Magnetic>
  )
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-current/25 px-3.5 py-1 text-xs font-medium tracking-wide',
        className,
      )}
    >
      {children}
    </span>
  )
}
