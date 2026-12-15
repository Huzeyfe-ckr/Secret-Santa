import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { random } from '../../lib/random'

// Couleurs des confettis (classes du thème, voir index.css)
const COLORS = ['bg-seal-500', 'bg-seal-400', 'bg-bamboo-500', 'bg-bamboo-400', 'bg-flame-300', 'bg-white']

/**
 * Explosion de confettis de Noël et de petits shuriken (Motion) depuis le centre du parent.
 * Chaque morceau suit une trajectoire balistique : montée rapide, puis chute.
 */
export default function ConfettiBurst({ count = 44, spread = 180 }) {
  const reduce = useReducedMotion()
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, id) => {
      const angle = random(-Math.PI, 0) // vers le haut, en éventail
      const distance = random(spread * 0.4, spread)
      return {
        id,
        x: Math.cos(angle) * distance * 1.3,
        peak: Math.sin(angle) * distance,
        fall: random(120, 260),
        rotate: random(-540, 540),
        size: random(6, 11),
        shape: id % 3, // 0 et 1 = confetti, 2 = shuriken
        color: COLORS[id % COLORS.length],
        delay: random(0, 0.12),
        duration: random(1.4, 2.1),
      }
    }),
  )

  if (reduce) return null

  return (
    <div className="pointer-events-none absolute top-1/2 left-1/2 z-50" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute block ${p.shape === 2 ? 'clip-shuriken bg-metal' : `rounded-leaf ${p.color}`}`}
          style={
            p.shape === 2
              ? { width: p.size * 1.3, height: p.size * 1.3 }
              : { width: p.size * 1.2, height: p.size * 0.75 }
          }
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: [0, p.peak, p.peak + p.fall],
            scale: [0, 1, 0.9],
            opacity: [1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1],
            y: { duration: p.duration, delay: p.delay, times: [0, 0.4, 1], ease: ['easeOut', 'easeIn'] },
            opacity: { duration: p.duration, delay: p.delay, times: [0, 0.7, 1] },
          }}
        />
      ))}
    </div>
  )
}
