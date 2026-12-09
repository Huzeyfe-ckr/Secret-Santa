import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const COLORS = ['#dc3a2b', '#f4604c', '#2f9c57', '#5cc579', '#ffc46a', '#ffffff']
const random = (min, max) => min + Math.random() * (max - min)
const SHURIKEN = 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)'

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
          className="absolute block"
          style={
            p.shape === 2
              ? { width: p.size * 1.3, height: p.size * 1.3, backgroundColor: '#c9cfe0', clipPath: SHURIKEN }
              : { width: p.size * 1.2, height: p.size * 0.75, borderRadius: '100% 0', backgroundColor: p.color }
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
