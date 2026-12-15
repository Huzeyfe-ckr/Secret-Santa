/** Panneau de bois des missions, suspendu à son portique, avec un parchemin épinglé. */
export default function MissionBoard({ className = '' }) {
  return (
    <svg viewBox="0 0 170 190" className={className} aria-hidden focusable="false">
      {/* poteaux */}
      <rect x="14" y="10" width="12" height="176" rx="3" className="fill-wood-dark" />
      <rect x="144" y="10" width="12" height="176" rx="3" className="fill-wood-dark" />
      <path d="M2 16 Q85 2 168 16 L166 28 Q85 16 4 28 Z" className="fill-seal-500" />
      {/* planche */}
      <path d="M30 28 V44 M140 28 V44" className="stroke-ink" strokeWidth="2" />
      <rect x="22" y="44" width="126" height="96" rx="6" className="fill-wood" />
      <path d="M22 76 H148 M22 108 H148" className="stroke-wood-dark" strokeWidth="2.5" opacity="0.6" />
      <text x="85" y="72" textAnchor="middle" className="fill-paper-100 font-sign" fontSize="19">
        MISSIONS
      </text>
      {/* parchemin épinglé */}
      <g transform="rotate(-5 85 112)">
        <rect x="50" y="86" width="70" height="44" rx="3" className="fill-paper-100" />
        <path d="M58 100 H112 M58 110 H104 M58 120 H96" className="stroke-ink" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <circle cx="106" cy="120" r="7" className="fill-seal-500" />
        <circle cx="85" cy="88" r="3.5" className="fill-metal-dark" />
      </g>
    </svg>
  )
}
