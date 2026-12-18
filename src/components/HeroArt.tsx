import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'

const spring = { stiffness: 90, damping: 20 }

/** Large dot-screen portrait that drifts gently with the pointer. */
export function HeroArt() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useTransform(useSpring(px, spring), (v) => v * -24)
  const y = useTransform(useSpring(py, spring), (v) => v * -14)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-1/2 h-full -translate-x-1/2"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.img
          src="images/john-halftone.webp"
          alt="Halftone portrait of John Appiah"
          width={1735}
          height={1911}
          fetchPriority="high"
          style={{ x, y }}
          className="h-full w-auto max-w-none origin-bottom scale-[1.04] [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]"
        />
      </motion.div>
    </div>
  )
}
