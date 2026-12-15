import { motion, useReducedMotion } from 'motion/react'
import OutlineFilter from './OutlineFilter'
import { starPath } from '../stickers/kit'

/*
 * Ciel dessiné façon autocollant : étoiles qui scintillent et petits nuages (la lune est à part, voir Moon).
 * viewBox 1600 × 1000 recadré en « cover » ; sur téléphone seule la bande centrale (x ≈ 570 → 1030) est visible,
 * c'est donc là que sont les éléments principaux.
 */

// [x, y, rayon]
// Sur téléphone, les étoiles du centre restent hors du titre et du paragraphe.
const STARS = [
  [610, 90, 15], [720, 140, 10], [880, 58, 10], [1010, 330, 12], [595, 610, 9], [1012, 600, 10],
  [120, 120, 14], [300, 330, 10], [430, 80, 9], [1190, 140, 12], [1330, 340, 10], [1480, 90, 14],
  [220, 540, 8], [1410, 540, 9], [480, 430, 8], [1120, 500, 8],
]

// [x, y, échelle]
const CLOUDS = [
  [530, 290, 0.9], [1260, 250, 1.2], [300, 230, 1.1],
]

function Cloud({ x, y, s }) {
  return (
    <g filter="url(#sky-outline)" transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 18 Q-74 -6 -46 -8 Q-40 -36 -10 -30 Q4 -52 30 -36 Q60 -38 58 -10 Q80 -4 74 18 Z" className="fill-night-lighter" />
      <path d="M-56 10 Q-20 2 10 10" className="stroke-night-light" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
  )
}

export default function StarrySky() {
  const reduce = useReducedMotion()
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMin slice"
      className="absolute inset-0 size-full text-chalk"
      aria-hidden
      focusable="false"
    >
      <defs>
        <OutlineFilter id="sky-outline" width={3.5} shadow={5} />
      </defs>

      {CLOUDS.map(([x, y, s]) => (
        <motion.g
          key={`${x}-${y}`}
          animate={reduce ? undefined : { x: [0, 26, 0] }}
          transition={{ duration: 18 + s * 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Cloud x={x} y={y} s={s} />
        </motion.g>
      ))}

      {STARS.map(([x, y, r], i) => (
        <g key={`${x}-${y}`} filter="url(#sky-outline)">
          <motion.path
            d={starPath(x, y, r, r * 0.5)}
            className="fill-gold stroke-gold"
            strokeWidth="3"
            strokeLinejoin="round"
            initial={reduce ? false : { scale: 0 }}
            animate={reduce ? undefined : { scale: [1, 0.72, 1] }}
            transition={{ duration: 2.4 + (i % 4) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: (i % 5) * 0.4 }}
          />
        </g>
      ))}
    </svg>
  )
}
