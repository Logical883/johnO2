import { TextReveal } from '@/components/motion/text-reveal'
import { Button } from '@/components/ui'
import { builds, projects } from '@/data'

const stats = [
  { value: String(projects.length + 1).padStart(2, '0'), label: 'Software projects' },
  { value: String(builds.length).padStart(2, '0'), label: 'Engineering builds' },
]

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <div className="relative grid border-b border-line lg:min-h-[min(calc(100svh-5rem),780px)] lg:grid-cols-12">
        <div aria-hidden className="absolute top-10 bottom-10 left-0 hidden flex-col items-center gap-5 text-xs text-muted xl:flex">
          <span className="rotate-180 [writing-mode:vertical-rl]">Software Engineer</span>
          <span className="w-px flex-1 bg-line" />
          <span className="rotate-180 [writing-mode:vertical-rl]">2026</span>
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-10 pt-6 pb-10 lg:col-span-6 lg:py-12 xl:pl-20">
          <dl className="flex gap-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="text-4xl font-light tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h1>
              <TextReveal as="span" split="char" stagger={0.05} text="Hello" className="text-[clamp(6rem,19vw,13.5rem)] leading-[0.85] font-normal tracking-[-0.06em]" />
              <span className="mt-6 block text-xl sm:text-2xl">— I&rsquo;m John Appiah, a software engineer in Ghana.</span>
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              I build useful web applications and AI-enabled products on a strong engineering foundation.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="#work" down>View my work</Button>
            <Button href="#contact" variant="outline">Contact me</Button>
          </div>
        </div>

        <div className="relative flex items-end justify-center lg:col-span-6">
          <img
            src="images/john.webp"
            alt="Portrait of John Appiah in a black suit and blue tie"
            width={1169}
            height={1280}
            fetchPriority="high"
            className="portrait block h-auto w-full max-w-[560px] lg:absolute lg:bottom-0 lg:max-h-full lg:w-auto lg:max-w-full"
          />
        </div>
      </div>
    </section>
  )
}
