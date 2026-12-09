import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Snowfall from './Snowfall'
import VillageSkyline from './VillageSkyline'

const random = (min, max) => min + Math.random() * (max - min)

/**
 * Arrière-plan fixe : nuit indigo au-dessus d'un village de montagne,
 * nuages qui dérivent, étoiles et neige qui tombe.
 */
export default function NightSky() {
  const reduce = useReducedMotion()
  const [stars] = useState(() =>
    Array.from({ length: 40 }, (_, id) => ({
      id,
      top: random(0, 58),
      left: random(0, 100),
      size: random(1, 2.4),
      duration: random(2.2, 5),
      delay: random(0, 4),
    })),
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Ciel : indigo en haut, braise du couchant à l'horizon */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-night-950)_0%,var(--color-night-900)_38%,#2a1d4f_70%,#4a2346_86%,#6b2e33_100%)]" />

      {/* Étoiles */}
      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-mist-50"
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.15, 1, 0.15] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Nuages stylisés (à la japonaise) qui dérivent lentement */}
      {[
        { top: '18%', width: 'w-64 sm:w-96', duration: 80, delay: -20, opacity: 0.55 },
        { top: '34%', width: 'w-48 sm:w-72', duration: 110, delay: -70, opacity: 0.4 },
      ].map((cloud) => (
        <motion.svg
          key={cloud.top}
          viewBox="0 0 300 70"
          className={`absolute left-0 ${cloud.width}`}
          style={{ top: cloud.top, opacity: cloud.opacity }}
          initial={{ x: '-40vw' }}
          animate={reduce ? { x: '10vw' } : { x: ['-40vw', '110vw'] }}
          transition={reduce ? { duration: 0 } : { duration: cloud.duration, delay: cloud.delay, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M10 62 Q8 42 40 42 Q44 22 76 24 Q92 4 124 14 Q146 0 170 16 Q196 8 206 30 Q236 24 246 44 Q292 40 290 62 Z"
            fill="#2c2460"
          />
          <path d="M44 50 Q60 36 84 42 M130 36 Q150 24 176 34 M206 50 Q224 40 244 50" stroke="#4a3f8f" strokeWidth="4" strokeLinecap="round" fill="none" />
        </motion.svg>
      ))}

      <Snowfall />

      <VillageSkyline className="absolute inset-x-0 bottom-0 h-36 w-full sm:h-52" />
    </div>
  )
}
