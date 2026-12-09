import { C } from './kit'

/** Panneau de bois des missions, suspendu à son portique, avec un parchemin épinglé. */
export default function MissionBoard({ className = '' }) {
  return (
    <svg viewBox="0 0 170 190" className={className} aria-hidden focusable="false">
      {/* poteaux */}
      <rect x="14" y="10" width="12" height="176" rx="3" fill={C.woodDark} />
      <rect x="144" y="10" width="12" height="176" rx="3" fill={C.woodDark} />
      <path d="M2 16 Q85 2 168 16 L166 28 Q85 16 4 28 Z" fill={C.red} />
      {/* planche */}
      <path d="M30 28 V44 M140 28 V44" stroke={C.ink} strokeWidth="2" />
      <rect x="22" y="44" width="126" height="96" rx="6" fill={C.wood} />
      <path d="M22 76 H148 M22 108 H148" stroke={C.woodDark} strokeWidth="2.5" opacity="0.6" />
      <text x="85" y="72" textAnchor="middle" fill={C.paper} fontFamily="Shojumaru, Georgia, serif" fontSize="19">
        MISSIONS
      </text>
      {/* parchemin épinglé */}
      <g transform="rotate(-5 85 112)">
        <rect x="50" y="86" width="70" height="44" rx="3" fill={C.paper} />
        <path d="M58 100 H112 M58 110 H104 M58 120 H96" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <circle cx="106" cy="120" r="7" fill={C.red} />
        <circle cx="85" cy="88" r="3.5" fill={C.metalDark} />
      </g>
    </svg>
  )
}
