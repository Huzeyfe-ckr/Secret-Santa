import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const random = (min, max) => min + Math.random() * (max - min)

/**
 * Chute de neige pilotée par Motion : chaque flocon a sa propre
 * vitesse, taille, dérive horizontale et opacité.
 * Désactivée si l'utilisateur préfère réduire les animations.
 */
export default function Snowfall({ count = 42 }) {
  const reduce = useReducedMotion()
  const [flakes] = useState(() =>
    Array.from({ length: count }, (_, id) => ({
      id,
      left: random(0, 100),
      size: random(2, 6),
      duration: random(9, 20),
      delay: -random(0, 20), // délai négatif : la neige est déjà en train de tomber au chargement
      drift: random(-40, 40),
      opacity: random(0.35, 0.9),
      blur: Math.random() > 0.7,
    })),
  )

  if (reduce) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {flakes.map((f) => (
        <motion.span
          key={f.id}
          className={`absolute -top-4 block rounded-full bg-white ${f.blur ? 'blur-[1.5px]' : ''}`}
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.opacity }}
          animate={{ y: ['0vh', '108vh'], x: [0, f.drift, 0] }}
          transition={{
            y: { duration: f.duration, repeat: Infinity, ease: 'linear', delay: f.delay },
            x: { duration: f.duration / 2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: f.delay },
          }}
        />
      ))}
    </div>
  )
}
