import { BouncyWord } from '@/components/AnimatedText'
import { HeroArt } from '@/components/HeroArt'
import { Button } from '@/components/ui'
import { builds, projects } from '@/data'

const stats = [
  { value: String(projects.length + 1).padStart(2, '0'), label: 'Software projects' },
  { value: String(builds.length).padStart(2, '0'), label: 'Engineering builds' },
]

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <div className="relative grid border-b border-line lg:min-h-[min(calc(100svh-5rem),820px)] lg:grid-cols-12">
        <div aria-hidden className="absolute top-10 bottom-10 left-0 hidden flex-col items-center gap-5 text-xs text-muted xl:flex">
          <span className="rotate-180 [writing-mode:vertical-rl]">Software Engineer</span>
          <span className="w-px flex-1 bg-line" />
          <span className="rotate-180 [writing-mode:vertical-rl]">2026</span>
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-10 pt-6 pb-10 lg:col-span-5 lg:py-12 xl:pl-20">
          <dl className="flex gap-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="text-4xl font-light tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h1 className="font-serif text-[clamp(4.75rem,11vw,9rem)] leading-[0.86] tracking-tight">
              <BouncyWord text="Hello," />
              <BouncyWord text="I’m" delay={0.3} className="italic" />
              <BouncyWord text="John." delay={0.5} />
            </h1>
            <span aria-hidden className="mt-7 block h-px w-12 bg-ink" />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
              Software engineer in Ghana, building useful web applications and AI-enabled products.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="#work" down>View my work</Button>
            <Button href="#contact" variant="outline">Contact me</Button>
          </div>
        </div>

        <div className="relative -mx-5 aspect-[4/5] sm:-mx-8 sm:aspect-square lg:col-span-7 lg:mx-0 lg:aspect-auto">
          <HeroArt />
        </div>
      </div>
    </section>
  )
}
