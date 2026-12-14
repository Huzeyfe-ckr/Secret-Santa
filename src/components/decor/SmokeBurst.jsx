import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '../../lib/easing'

/** Boule de fumée façon dessin animé : blanche, ombrée, cernée d'un trait lilas. */
export const PUFF =
  'absolute rounded-full bg-[radial-gradient(circle_at_38%_32%,#ffffff,#eeeaf6_45%,#c9c2da)] shadow-[inset_0_-5px_9px_rgb(80_70_120/0.22),0_0_0_1.5px_rgb(140_130_175/0.55)]'

/**
 * Explosion de fumée (nuages qui partent en couronne) + onomatopée « Pouf ! » en option :
 * invocations, substitutions, mélange des parchemins.
 * x / y : centre de l'explosion dans le parent positionné (px ou %).
 */
export default function SmokeBurst({ x = '50%', y = '50%', count = 14, spread = 1, label = false, labelClassName = 'text-4xl' }) {
  const reduce = useReducedMotion()
  const [puffs] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5
      const distance = (70 + Math.random() * 60) * spread
      return {
        id: i,
        x: Math.cos(angle) * distance * 1.25,
        y: Math.sin(angle) * distance * 0.8,
        size: (46 + Math.random() * 36) * Math.max(spread, 0.6),
        delay: Math.random() * 0.08,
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
          className={`ink-outline absolute -translate-x-1/2 -translate-y-1/2 font-display whitespace-nowrap text-mist-50 ${labelClassName}`}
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
