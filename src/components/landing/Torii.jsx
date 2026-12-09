import { motion, useReducedMotion } from 'motion/react'

const BULB_COLORS = ['#f4604c', '#5cc579', '#ffc46a', '#ece8fb']
// Ampoules le long du linteau (le fil pend entre les deux piliers)
const BULBS = Array.from({ length: 15 }, (_, i) => {
  const x = 40 + i * 37.1
  const t = (x - 300) / 300
  return { x, y: 102 + (1 - t * t) * 18 - Math.abs(t) * 4, color: BULB_COLORS[i % BULB_COLORS.length] }
})

/** Portique (torii) vermillon enneigé, décoré d'une guirlande lumineuse, qui encadre le titre du hero. */
export default function Torii({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 600 420" className={className} aria-hidden focusable="false">
      {/* piliers (légèrement évasés) */}
      <path d="M118 96 H146 L152 400 H112 Z" fill="#dc3a2b" />
      <path d="M454 96 H482 L488 400 H448 Z" fill="#dc3a2b" />
      <path d="M118 96 H128 L128 400 H112 Z M454 96 H464 L462 400 H448 Z" fill="#fff" opacity="0.12" />
      <rect x="106" y="384" width="52" height="30" rx="3" fill="#1d1611" />
      <rect x="442" y="384" width="52" height="30" rx="3" fill="#1d1611" />
      {/* nuki (traverse basse) */}
      <rect x="70" y="136" width="460" height="22" rx="2" fill="#dc3a2b" />
      <rect x="70" y="152" width="460" height="6" fill="#a5261b" />
      {/* plaque centrale */}
      <rect x="282" y="76" width="36" height="62" rx="3" fill="#1d1611" />
      <text x="300" y="116" textAnchor="middle" fontSize="26" fontWeight="700" fill="#f5c24a" fontFamily="var(--font-kanji)">
        忍
      </text>
      {/* kasagi (linteau recourbé) */}
      <path d="M14 44 Q300 76 586 44 L578 80 Q300 104 22 80 Z" fill="#dc3a2b" />
      <path d="M4 30 Q300 64 596 30 L588 52 Q300 82 12 52 Z" fill="#1d1611" />
      <path d="M22 80 Q300 104 578 80 L576 88 Q300 112 24 88 Z" fill="#a5261b" />
      {/* neige sur le linteau et la traverse */}
      <path d="M4 30 Q300 64 596 30 L592 22 Q560 14 540 24 Q500 20 470 32 Q420 26 380 38 Q330 34 300 46 Q260 36 220 38 Q170 26 130 32 Q90 18 60 24 Q30 14 6 22 Z" fill="#f4f7ff" />
      <path d="M70 136 H530 L528 130 Q480 124 440 131 Q380 124 320 131 Q260 124 200 131 Q140 124 72 130 Z" fill="#f4f7ff" />
      {/* guirlande lumineuse */}
      <path d={`M40 104 ${BULBS.map((b) => `L${b.x.toFixed(1)} ${(b.y - 6).toFixed(1)}`).join(' ')}`} stroke="#1d1611" strokeWidth="2" fill="none" />
      {BULBS.map((b, i) => (
        <motion.circle
          key={i}
          cx={b.x}
          cy={b.y}
          r="6"
          fill={b.color}
          animate={reduce ? undefined : { opacity: [1, 0.35, 1] }}
          transition={{ duration: 1.4, delay: (i % 3) * 0.45, repeat: Infinity, ease: 'easeInOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${b.color})` }}
        />
      ))}
    </svg>
  )
}
