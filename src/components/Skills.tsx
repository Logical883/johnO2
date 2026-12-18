import { Headline } from '@/components/AnimatedText'
import { Reveal } from '@/components/Reveal'
import { SkillIcon } from '@/components/SkillIcon'
import { Pill } from '@/components/ui'
import { skills } from '@/data'
import { cn } from '@/lib/utils'

const offsets = ['', 'lg:mt-14', 'lg:mt-28', 'lg:mt-42']

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:py-32">
      <Pill>Capabilities</Pill>
      <h2 className="mt-6 max-w-2xl text-4xl leading-tight tracking-tight sm:text-6xl">
        <Headline text="Skills and stack" />
      </h2>
      <div className="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.08} className={offsets[i]}>
            <h3 className="mb-4 text-2xl tracking-tight">{group.title}</h3>
            <ul className={cn('space-y-3.5 rounded-3xl p-7 text-sm', group.tone)}>
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <SkillIcon name={item} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
