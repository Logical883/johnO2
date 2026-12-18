import { Headline } from '@/components/AnimatedText'
import { ArrowDownLeft, Check } from 'lucide-react'
import { TiltCard } from '@/components/motion/tilt-card'
import { Reveal } from '@/components/Reveal'
import { Button, Pill } from '@/components/ui'
import { builds, concept, projects } from '@/data'
import { cn } from '@/lib/utils'

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <Reveal>
        <div className="flex min-h-72 flex-col justify-between gap-10 rounded-3xl bg-ink p-7 text-paper sm:p-12">
          <div className="flex items-start justify-between">
            <Pill className="bg-mist text-ink">Section 1</Pill>
            <span aria-hidden className="text-8xl leading-none font-light tracking-tighter text-mist sm:text-[11rem]">01</span>
          </div>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="flex items-end gap-4 text-5xl leading-none tracking-tight sm:text-7xl">
              <span><Headline text="Selected work" /></span>
              <span aria-hidden className="hidden size-11 shrink-0 place-items-center rounded-full border border-paper/40 sm:grid">
                <ArrowDownLeft className="size-5" />
              </span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-paper/65">
              Software with a purpose, alongside the engineering work that shaped how I approach problems.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article className="grid gap-6 rounded-3xl bg-white p-3 lg:grid-cols-12 lg:gap-8">
              <div className={cn('self-center lg:col-span-7', i % 2 === 1 && 'lg:order-2')}>
                <TiltCard max={5} glare={false} className="rounded-2xl border border-line">
                  <a href={p.live} target="_blank" rel="noreferrer" aria-label={`Open the ${p.title} website`}>
                    <img src={p.image} alt={`${p.title} home page`} width={1440} height={900} loading="lazy" className="block h-auto w-full" />
                  </a>
                </TiltCard>
              </div>
              <div className="flex flex-col justify-center px-4 pt-2 pb-6 lg:col-span-5 lg:px-6 lg:py-8">
                <p className="text-sm text-muted">{p.category}</p>
                <h3 className="mt-2 text-4xl tracking-tight">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check className="size-4 shrink-0" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t}><Pill>{t}</Pill></li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={p.live}>Live site</Button>
                  <Button href={p.code} variant="outline">Source code</Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="md:col-span-2 lg:col-span-3">
          <article className="flex flex-col justify-between gap-6 rounded-3xl bg-mist p-7 sm:p-10 md:flex-row md:items-end">
            <div>
              <p className="text-sm text-muted">{concept.category}</p>
              <h3 className="mt-2 text-4xl tracking-tight">{concept.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">{concept.description}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {concept.tags.map((t) => (
                <li key={t}><Pill>{t}</Pill></li>
              ))}
            </ul>
          </article>
        </Reveal>
        {builds.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.08} className={cn(i === 2 && 'md:col-span-2 lg:col-span-1')}>
            <article className="flex h-full min-h-56 flex-col justify-between gap-8 rounded-3xl border border-line p-7">
              <p className="text-sm text-muted">{b.field}</p>
              <div>
                <h3 className="text-2xl tracking-tight">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
