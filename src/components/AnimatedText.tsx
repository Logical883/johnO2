import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { TextReveal } from '@/components/motion/text-reveal'
import { cn } from '@/lib/utils'

/** Heading text that rises in word by word the first time it scrolls into view. */
export function Headline({ text, className }: { text: string; className?: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className={cn('block', className)}>
        <TextReveal text={text} whileInView stagger={0.08} />
      </span>
    </>
  )
}

/** Letters drop in, then hop when hovered or tapped. */
export function BouncyWord({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className={cn('block w-fit cursor-default select-none', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex">
        {Array.from(text).map((char, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={reduce ? false : { y: '40%', opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { delay: delay + i * 0.07, type: 'spring', stiffness: 180, damping: 18 } }}
            whileHover={reduce ? undefined : { y: '-9%', color: '#7c877d', transition: { type: 'spring', stiffness: 400, damping: 12 } }}
            whileTap={reduce ? undefined : { y: '-9%', color: '#7c877d' }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </span>
  )
}

function Word({ progress, range, word, className }: { progress: MotionValue<number>; range: [number, number]; word: string; className?: string }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <>
      <motion.span style={{ opacity }} className={cn('transition-colors hover:text-[#7c877d]', className)}>
        {word}
      </motion.span>{' '}
    </>
  )
}

/** A statement that fills in word by word as the reader scrolls through it. */
export function ScrollStatement({ parts, className }: { parts: { text: string; className?: string }[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.7'] })
  const words = parts.flatMap((p) => p.text.split(' ').map((word) => ({ word, className: p.className })))

  return (
    <h2 ref={ref} className={className}>
      {words.map(({ word, className: tone }, i) =>
        reduce ? (
          <span key={i} className={tone}>{word} </span>
        ) : (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} word={word} className={tone} />
        ),
      )}
    </h2>
  )
}

/** Label that rolls over to a second copy while its `group` parent is hovered or focused. */
export function RollText({ children }: { children: string }) {
  const move =
    'block transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transform-none motion-reduce:transition-none'
  return (
    <span className="relative block overflow-hidden leading-6">
      <span className={move}>{children}</span>
      <span aria-hidden className={cn(move, 'absolute inset-x-0 top-full motion-reduce:hidden')}>
        {children}
      </span>
    </span>
  )
}
