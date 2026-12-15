import { motion, useReducedMotion } from 'motion/react'

const STEAM = ['M70 60 C60 44 80 36 70 20', 'M100 56 C90 40 110 32 100 14', 'M130 60 C120 44 140 36 130 20']

/** Bol de ramen fumant : nouilles, œuf, nori, oignons verts, baguettes. */
export default function Ramen({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden focusable="false">
      {/* vapeur */}
      {STEAM.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          className="stroke-chalk"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          initial={{ opacity: 0.6 }}
          animate={reduce ? undefined : { opacity: [0, 0.8, 0], y: [8, -6, -14] }}
          transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      {/* baguettes */}
      <path d="M150 30 L60 94 M164 38 L70 100" className="stroke-wood" strokeWidth="6" strokeLinecap="round" />

      {/* intérieur */}
      <ellipse cx="100" cy="92" rx="84" ry="22" className="fill-seal-darker" />
      <ellipse cx="100" cy="92" rx="76" ry="17" className="fill-broth" />
      {/* nori */}
      <path d="M48 92 L44 58 L74 54 L76 92 Z" className="fill-leaf-dark" />
      <path d="M52 60 L72 58" className="stroke-leaf" strokeWidth="2" />
      {/* nouilles */}
      <path d="M80 96 Q88 86 96 96 T112 96 T128 96 M84 102 Q92 92 100 102 T116 102" className="stroke-noodle" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* œuf */}
      <ellipse cx="136" cy="88" rx="16" ry="11" className="fill-chalk" />
      <ellipse cx="136" cy="89" rx="8" ry="6" className="fill-flame" />
      {/* tranche de kamaboko (demi-lune rose et blanche) */}
      <path d="M96 86 A13 9 0 0 1 122 86 Z" className="fill-chalk" />
      <path d="M100 86 A9 6 0 0 1 118 86 Z" className="fill-sakura-light" />
      {/* oignons verts */}
      {[
        [70, 100],
        [88, 84],
        [150, 100],
        [112, 104],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" className="fill-sprout stroke-sprout-dark" strokeWidth="1.5" />
      ))}

      {/* bol */}
      <path d="M16 92 Q22 160 100 164 Q178 160 184 92 Q140 116 100 116 Q60 116 16 92 Z" className="fill-seal" />
      <path d="M30 124 Q100 146 170 124" className="stroke-chalk" strokeWidth="5" fill="none" strokeDasharray="10 8" opacity="0.8" />
      <path d="M38 104 Q44 136 70 150" className="stroke-chalk" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.25" />
      <rect x="70" y="160" width="60" height="12" rx="4" className="fill-seal-darker" />
    </svg>
  )
}
