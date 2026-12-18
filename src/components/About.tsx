import { ScrollStatement } from '@/components/AnimatedText'
import { ArrowDownRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { Pill } from '@/components/ui'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1100px] px-5 py-24 text-center sm:px-8 lg:py-36">
      <Reveal>
        <Pill>About me</Pill>
        <ScrollStatement
          className="mt-8 text-3xl leading-[1.15] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          parts={[
            { text: 'Engineering thinking, focused on software. I turn real needs into clear, practical applications.' },
            { text: 'Building software means removing friction, not adding to it.', className: 'text-[#7c877d]' },
          ]}
        />
      </Reveal>
      <Reveal delay={0.1} className="mx-auto mt-14 grid max-w-3xl gap-6 text-left leading-relaxed text-muted md:grid-cols-2">
        <p>
          I&rsquo;m a Computer Engineering graduate from KNUST building a professional software engineering career across full-stack web development, backend systems and databases.
        </p>
        <p>
          My foundation in networking, embedded systems and digital design lets me move comfortably between low-level architecture and modern web applications.
        </p>
      </Reveal>
      <a href="#work" aria-label="Go to selected work" className="mt-12 inline-grid size-14 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-paper">
        <ArrowDownRight className="size-5" />
      </a>
    </section>
  )
}
