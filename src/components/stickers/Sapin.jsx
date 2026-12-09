import { C, starPath } from './kit'

/** Sapin décoré avec guirlandes, boules et étoile. */
export default function Sapin({ className = '' }) {
  const tier = (d, fill) => <path d={d} fill={fill} stroke={fill} strokeWidth="12" strokeLinejoin="round" />
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden focusable="false">
      {/* tronc + pot */}
      <rect x="70" y="174" width="20" height="24" fill="#8a5a3b" />
      <rect x="48" y="190" width="64" height="9" rx="3" fill={C.redDark} />
      <path d="M54 197 H106 L100 216 H60 Z" fill={C.red} />

      {/* étages (du bas vers le haut) */}
      {tier('M24 176 L80 98 L136 176 Z', C.greenDark)}
      {tier('M34 136 L80 64 L126 136 Z', C.green)}
      {tier('M46 98 L80 36 L114 98 Z', C.greenLight)}
      <path d="M80 98 L136 176 L80 176 Z M80 64 L126 136 L80 136 Z M80 36 L114 98 L80 98 Z" fill="#000" opacity="0.08" />

      {/* guirlandes */}
      <g stroke={C.gold} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M30 166 Q80 186 132 158" />
        <path d="M40 128 Q82 144 120 118" />
        <path d="M52 92 Q80 102 108 84" />
      </g>

      {/* boules */}
      <circle cx="46" cy="170" r="7" fill={C.red} />
      <circle cx="98" cy="176" r="7" fill={C.gold} />
      <circle cx="124" cy="164" r="6" fill={C.blue} />
      <circle cx="64" cy="134" r="6.5" fill={C.blue} />
      <circle cx="104" cy="126" r="6.5" fill={C.red} />
      <circle cx="80" cy="96" r="6" fill={C.gold} />
      <circle cx="62" cy="94" r="5" fill={C.red} />
      <circle cx="96" cy="70" r="5" fill={C.blue} />

      {/* étoile */}
      <path d={starPath(80, 30, 18, 8)} fill={C.gold} stroke={C.goldDark} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}
