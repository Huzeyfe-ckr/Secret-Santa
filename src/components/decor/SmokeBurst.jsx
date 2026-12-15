import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '../../lib/easing'
import { random } from '../../lib/random'

/** Boule de fumée façon dessin animé (utilitaire smoke-puff, voir index.css). */
export const PUFF = 'smoke-puff absolute rounded-full'

/**
 * Explosion de fumée (nuages qui partent en couronne) + onomatopée « Pouf ! » en option :
 * invocations, substitutions, mélange des parchemins.
 * x / y : centre de l'explosion dans le parent positionné (px ou %).
 */
export default function SmokeBurst({ x = '50%', y = '50%', count = 14, spread = 1, label = false, labelClassName = 'text-4xl' }) {
  const reduce = useReducedMotion()
  const [puffs] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + random(0, 0.5)
      const distance = random(70, 130) * spread
      return {
        id: i,
        x: Math.cos(angle) * distance * 1.25,
        y: Math.sin(angle) * distance * 0.8,
        size: random(46, 82) * Math.max(spread, 0.6),
        delay: random(0, 0.08),
      }
    }),
  )

  if (reduce) return null

  return (
    <div className="pointer-events-none absolute z-40" style={{ left: x, top: y }} aria-hidden>
      {puffs.map((p) => (
        <motion.span
          key={p.id}
          className={`${PUFF} -translate-x-1/2 -translate-y-1/2`}
          style={{ width: p.size, height: p.size }}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: [0.2, 1.15, 1.45], opacity: [1, 1, 0] }}
          transition={{ duration: 1, delay: p.delay, ease: EASE_OUT, opacity: { duration: 1, delay: p.delay, times: [0, 0.55, 1] } }}
        />
      ))}
      {label && (
        <motion.span
          className={`ink-outline absolute -translate-x-1/2 -translate-y-1/2 font-display whitespace-nowrap text-mist-pale ${labelClassName}`}
          initial={{ scale: 0, rotate: -20, opacity: 0, y: 0 }}
          animate={{ scale: [0, 1.3, 1], rotate: -8, opacity: [0, 1, 1, 0], y: '-210%' }}
          transition={{ duration: 1.2, ease: EASE_OUT, opacity: { duration: 1.2, times: [0, 0.12, 0.75, 1] } }}
        >
          Pouf&nbsp;!
        </motion.span>
      )}
    </div>
  )
}
