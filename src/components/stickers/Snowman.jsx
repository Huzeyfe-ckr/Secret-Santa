import { C } from './kit'

/** Bonhomme de neige avec chapeau, écharpe et nez carotte. */
export default function Snowman({ className = '' }) {
  return (
    <svg viewBox="0 0 160 222" className={className} aria-hidden focusable="false">
      {/* bras en branches */}
      <g stroke={C.antler} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M52 104 L16 82 M30 90 L22 74 M30 90 L14 94" />
        <path d="M108 104 L144 82 M130 90 L138 74 M130 90 L146 94" />
      </g>
      {/* corps */}
      <circle cx="80" cy="168" r="48" fill={C.white} />
      <path d="M112 134 A48 48 0 0 1 80 216 A60 60 0 0 0 112 134 Z" fill={C.snowShade} />
      <circle cx="80" cy="106" r="34" fill={C.white} />
      <path d="M104 82 A34 34 0 0 1 80 140 A44 44 0 0 0 104 82 Z" fill={C.snowShade} />
      <circle cx="80" cy="58" r="28" fill={C.white} />
      {/* boutons */}
      <circle cx="80" cy="102" r="4" fill={C.dark} />
      <circle cx="80" cy="118" r="4" fill={C.dark} />
      <circle cx="80" cy="160" r="4.5" fill={C.dark} />
      {/* écharpe */}
      <rect x="50" y="78" width="60" height="13" rx="6.5" fill={C.red} />
      <path d="M88 84 L104 118 L92 122 L78 88 Z" fill={C.red} />
      <path d="M96 112 L104 118 L92 122 Z M52 82 H108" stroke={C.white} strokeWidth="2" opacity="0.6" />
      {/* visage */}
      <circle cx="70" cy="54" r="3.4" fill={C.dark} />
      <circle cx="90" cy="54" r="3.4" fill={C.dark} />
      <circle cx="64" cy="64" r="5" fill={C.cheek} opacity="0.7" />
      <circle cx="96" cy="64" r="5" fill={C.cheek} opacity="0.7" />
      <path d="M80 60 L104 66 L80 69 Z" fill="#f08a24" />
      <g fill={C.dark}><circle cx="72" cy="72" r="1.8" /><circle cx="78" cy="74.5" r="1.8" /><circle cx="84" cy="74.5" r="1.8" /><circle cx="90" cy="72" r="1.8" /></g>
      {/* chapeau */}
      <rect x="48" y="32" width="64" height="8" rx="4" fill={C.dark} />
      <rect x="58" y="4" width="44" height="32" rx="4" fill={C.dark} />
      <rect x="58" y="24" width="44" height="7" fill={C.red} />
      <circle cx="94" cy="27.5" r="5" fill={C.green} />
    </svg>
  )
}
