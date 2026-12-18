import { RollText } from '@/components/AnimatedText'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, profile } from '@/data'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const wide = window.matchMedia('(min-width: 768px)')
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-12">
          <a href="#top" aria-label="John Appiah, back to top" className="grid size-10 place-items-center rounded-xl bg-ink text-sm font-bold text-paper">
            JA
          </a>
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="group text-sm text-muted transition-colors hover:text-ink">
                <RollText>{item.label}</RollText>
              </a>
            ))}
          </nav>
        </div>
        <a href="#contact" className="group hidden items-center gap-1 border-b border-ink pb-0.5 text-sm font-medium md:inline-flex">
          <RollText>Get in touch</RollText> <ArrowUpRight className="size-4" aria-hidden />
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-full border border-ink/20 md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-20 flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto bg-paper px-5 pb-10 md:hidden"
          >
            {[...nav, { label: 'Contact', href: '#contact' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-5 text-3xl tracking-tight"
              >
                {item.label}
                <ArrowUpRight className="size-6" aria-hidden />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="mt-8 text-sm break-all text-muted">
              {profile.email}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
