import { MotionConfig } from 'motion/react'
import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Education } from '@/components/Education'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/motion/marquee'
import { Skills } from '@/components/Skills'
import { Work } from '@/components/Work'
import { stack } from '@/data'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Marquee gap="3rem" speed={35} className="border-b border-line py-6">
          {stack.map((s) => (
            <span key={s} className="flex items-center gap-12 text-2xl tracking-tight whitespace-nowrap text-muted">
              {s}
              <span aria-hidden className="size-2 rounded-full bg-sage" />
            </span>
          ))}
        </Marquee>
        <About />
        <Work />
        <Skills />
        <Education />
      </main>
      <Contact />
    </MotionConfig>
  )
}
