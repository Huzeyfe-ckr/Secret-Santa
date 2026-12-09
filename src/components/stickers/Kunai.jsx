import { C } from './kit'

/** Couteau de lancer avec poignée gainée de tissu et étiquette de papier nouée. */
export default function Kunai({ className = '' }) {
  return (
    <svg viewBox="0 0 90 220" className={className} aria-hidden focusable="false">
      {/* lame */}
      <path d="M45 4 L64 78 L45 96 L26 78 Z" fill={C.metal} />
      <path d="M45 4 L45 96 L26 78 Z" fill={C.metalLight} />
      <path d="M45 4 L45 96" stroke={C.metalDark} strokeWidth="2" />
      {/* garde + poignée */}
      <rect x="32" y="94" width="26" height="10" rx="3" fill={C.metalDark} />
      <rect x="38" y="104" width="14" height="70" fill={C.ink} />
      <path d="M38 112 L52 120 M38 126 L52 134 M38 140 L52 148 M38 154 L52 162" stroke={C.red} strokeWidth="4" />
      {/* anneau */}
      <circle cx="45" cy="190" r="15" fill="none" stroke={C.metalDark} strokeWidth="7" />
      {/* étiquette de papier */}
      <g transform="rotate(14 60 196)">
        <path d="M52 192 Q60 186 68 192" stroke={C.red} strokeWidth="3" fill="none" />
        <rect x="58" y="194" width="22" height="26" rx="2" fill={C.paper} />
        <path d="M63 200 H75 M63 206 H75 M63 212 H71" stroke={C.red} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
