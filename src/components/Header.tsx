import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { RollText } from '@/components/AnimatedText'
import { nav, profile } from '@/data'

const glass =
  'border border-white/25 bg-ink/70 text-white shadow-[0_18px_40px_-14px_rgba(20,21,19,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl backdrop-saturate-150'

export function Header() {
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onPointer = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close()
    const wide = window.matchMedia('(min-width: 768px)')
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    wide.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header ref={ref} className="pointer-events-none sticky top-0 z-50 flex h-20 items-center justify-center px-4">
      <div className={`pointer-events-auto flex w-full items-center justify-between gap-6 rounded-full p-1.5 md:w-auto ${glass}`}>
        <a href="#top" aria-label="John Appiah, back to top" className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-ink">
          JA
        </a>
        <nav aria-label="Main" className="hidden md:flex" onMouseLeave={() => setHovered(null)}>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHovered(item.href)}
              className="group relative rounded-full px-4 py-2 text-sm text-white/90 transition-colors hover:text-white lg:px-5"
            >
              {hovered === item.href && (
                <motion.span
                  layoutId="nav-highlight"
                  className="absolute inset-0 rounded-full bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative"><RollText>{item.label}</RollText></span>
            </a>
          ))}
        </nav>
        <a href={`mailto:${profile.email}`} className="hidden h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-mist md:flex">
          {profile.email}
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-full bg-white/15 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className={`pointer-events-auto absolute inset-x-4 top-[4.75rem] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl p-3 md:hidden ${glass}`}
          >
            {[...nav, { label: 'Contact', href: '#contact' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-xl tracking-tight hover:bg-white/15"
              >
                {item.label}
                <ArrowUpRight className="size-5" aria-hidden />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="mt-2 block rounded-full bg-white px-4 py-3 text-center text-sm font-medium break-all text-ink">
              {profile.email}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
