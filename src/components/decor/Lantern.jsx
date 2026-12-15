import { motion } from 'motion/react'

// Classes du thème (index.css) : corps, nervures et halo de chaque lanterne
const COLORS = {
  red: { body: 'fill-seal', rib: 'stroke-seal-darkest', glow: 'halo-ember' },
  orange: { body: 'fill-flame', rib: 'stroke-flame-darker', glow: 'halo-flame-light' },
  paper: { body: 'fill-paper-light', rib: 'stroke-paper', glow: 'halo-flame-pale' },
}

/** Lanterne en papier suspendue qui se balance (pivot en haut du fil) et rayonne. */
export default function Lantern({ length = 90, size = 44, color = 'red', kanji, delay = 0, className = '' }) {
  const c = COLORS[color] ?? COLORS.red
  return (
    <motion.div
      className={`pointer-events-none absolute top-0 flex flex-col items-center ${className}`}
      style={{ originY: 0 }}
      initial={{ y: -length - size * 1.6, rotate: 0 }}
      animate={{ y: 0, rotate: [-6, 6] }}
      transition={{
        y: { type: 'spring', stiffness: 60, damping: 9, delay },
        rotate: { duration: 3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay },
      }}
      aria-hidden
    >
      <span className="w-px bg-linear-to-b from-mist-light/0 to-mist-light/70" style={{ height: length }} />
      <span className="relative" style={{ width: size }}>
        <motion.span
          className={`absolute -inset-halo rounded-full blur-xl ${c.glow}`}
          animate={{ opacity: [0.6, 1, 0.7, 0.95, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay }}
        />
        <svg viewBox="0 0 60 92" className="relative w-full" focusable="false">
          <rect x="18" y="0" width="24" height="9" rx="2" className="fill-ink" />
          <path d="M8 26 C8 8 52 8 52 26 V58 C52 76 8 76 8 58 Z" className={c.body} transform="translate(0 4)" />
          <g className={c.rib} strokeWidth="1.6" fill="none" opacity="0.55">
            <path d="M9 24 Q30 18 51 24 M8 36 Q30 31 52 36 M8 48 Q30 45 52 48 M8 60 Q30 58 52 60 M9 70 Q30 71 51 70" />
          </g>
          <path d="M16 14 C12 22 12 64 16 74" className="stroke-chalk" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.25" />
          {kanji && (
            <text x="30" y="52" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-ink font-kanji">
              {kanji}
            </text>
          )}
          <rect x="18" y="76" width="24" height="7" rx="2" className="fill-ink" />
          <path d="M30 83 V92" className="stroke-gold" strokeWidth="3" />
        </svg>
      </span>
    </motion.div>
  )
}
