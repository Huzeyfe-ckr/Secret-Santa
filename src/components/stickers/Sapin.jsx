import { starPath } from './kit'

/** Sapin décoré avec guirlandes, boules et étoile. */
export default function Sapin({ className = '' }) {
  // `color` : classes fill + stroke de la même teinte (le trait épais arrondit les angles de l'étage)
  const tier = (d, color) => <path d={d} className={color} strokeWidth="12" strokeLinejoin="round" />
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden focusable="false">
      {/* tronc + pot */}
      <rect x="70" y="174" width="20" height="24" className="fill-trunk" />
      <rect x="48" y="190" width="64" height="9" rx="3" className="fill-seal-650" />
      <path d="M54 197 H106 L100 216 H60 Z" className="fill-seal-500" />

      {/* étages (du bas vers le haut) */}
      {tier('M24 176 L80 98 L136 176 Z', 'fill-leaf-dark stroke-leaf-dark')}
      {tier('M34 136 L80 64 L126 136 Z', 'fill-leaf stroke-leaf')}
      {tier('M46 98 L80 36 L114 98 Z', 'fill-leaf-light stroke-leaf-light')}
      <path d="M80 98 L136 176 L80 176 Z M80 64 L126 136 L80 136 Z M80 36 L114 98 L80 98 Z" className="fill-black" opacity="0.08" />

      {/* guirlandes */}
      <g className="stroke-gold" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M30 166 Q80 186 132 158" />
        <path d="M40 128 Q82 144 120 118" />
        <path d="M52 92 Q80 102 108 84" />
      </g>

      {/* boules */}
      <circle cx="46" cy="170" r="7" className="fill-seal-500" />
      <circle cx="98" cy="176" r="7" className="fill-gold" />
      <circle cx="124" cy="164" r="6" className="fill-bauble" />
      <circle cx="64" cy="134" r="6.5" className="fill-bauble" />
      <circle cx="104" cy="126" r="6.5" className="fill-seal-500" />
      <circle cx="80" cy="96" r="6" className="fill-gold" />
      <circle cx="62" cy="94" r="5" className="fill-seal-500" />
      <circle cx="96" cy="70" r="5" className="fill-bauble" />

      {/* étoile */}
      <path d={starPath(80, 30, 18, 8)} className="fill-gold stroke-gold-dark" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}
