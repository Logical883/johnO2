import { Headline } from '@/components/AnimatedText'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button, Pill } from '@/components/ui'
import { profile } from '@/data'

const socials = [
  { label: 'GitHub', href: profile.github },
  { label: 'Instagram', href: profile.instagram },
  { label: 'X', href: profile.x },
]

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    window.setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-8 sm:px-8 lg:pt-28">
        <Pill>Contact</Pill>
        <h2 className="mt-8 max-w-4xl text-5xl leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
          <Headline text="Let’s build something useful." />
        </h2>
        <p className="mt-6 max-w-md leading-relaxed text-paper/65">
          Available for software engineering roles, projects and collaborations.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={`mailto:${profile.email}`} variant="light">Email me</Button>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-paper/30 px-6 text-sm font-medium transition-colors hover:border-paper"
          >
            {status === 'copied' ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            <span aria-live="polite">
              {status === 'copied' ? 'Address copied' : status === 'failed' ? 'Copy unavailable' : 'Copy address'}
            </span>
          </button>
        </div>
        <p className="mt-5 text-sm break-all text-paper/65">{profile.email}</p>

        <div className="mt-20 flex flex-col gap-6 border-t border-paper/15 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-paper/55">&copy; {new Date().getFullYear()} {profile.fullName}</p>
          <ul className="flex gap-7">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-paper/75 transition-colors hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
