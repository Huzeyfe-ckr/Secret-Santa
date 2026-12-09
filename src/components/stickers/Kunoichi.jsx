import { motion, useReducedMotion } from 'motion/react'
import { C } from './kit'

/**
 * Kunoichi (personnage original) : chignon piqué d'épingles, tenue prune,
 * ceinture sakura. `fan` anime l'éventail de combat qu'elle agite.
 */
export default function Kunoichi({ className = '', fan = false }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden focusable="false">
      {/* jambes */}
      <rect x="84" y="196" width="18" height="24" fill={C.ink} />
      <rect x="114" y="196" width="18" height="24" fill={C.ink} />
      <rect x="76" y="216" width="30" height="13" rx="6.5" fill={C.plumDark} />
      <rect x="110" y="216" width="30" height="13" rx="6.5" fill={C.plumDark} />

      {/* bras gauche, main sur la hanche */}
      <path d="M74 152 Q52 166 66 186" stroke={C.plum} strokeWidth="17" strokeLinecap="round" fill="none" />
      <circle cx="70" cy="188" r="8.5" fill={C.skin} />

      {/* bras droit + éventail */}
      <motion.g
        style={{ originX: '0%', originY: '100%' }}
        animate={fan && !reduce ? { rotate: [0, -16, 4, -16, 0] } : undefined}
        transition={fan ? { duration: 1.5, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' } : undefined}
      >
        <path d="M142 154 Q164 140 170 112" stroke={C.plum} strokeWidth="17" strokeLinecap="round" fill="none" />
        <g transform="translate(172 104)">
          <path d="M0 0 L-34 -40 A52 52 0 0 1 30 -44 Z" fill={C.red} />
          <path d="M0 0 L-34 -40 A52 52 0 0 1 30 -44 Z" fill="none" stroke={C.redDark} strokeWidth="2" />
          <path d="M0 0 L-20 -48 M0 0 L-4 -52 M0 0 L12 -50" stroke={C.redDark} strokeWidth="1.6" opacity="0.7" />
          <circle cx="-12" cy="-34" r="5" fill={C.sakuraLight} />
          <circle cx="8" cy="-38" r="4" fill={C.sakuraLight} />
          <circle cx="-2" cy="-24" r="3" fill={C.gold} />
          <circle cx="0" cy="0" r="9" fill={C.skin} />
        </g>
      </motion.g>

      {/* tunique croisée + ceinture */}
      <path d="M70 146 Q108 132 146 146 L152 204 Q108 214 64 204 Z" fill={C.plum} />
      <path d="M130 140 L146 146 L152 204 Q140 207 132 208 Z" fill={C.plumDark} opacity="0.45" />
      <path d="M92 142 L120 176 M124 142 L106 164" stroke={C.plumDark} strokeWidth="4" strokeLinecap="round" />
      <rect x="66" y="172" width="84" height="15" rx="3" fill={C.sakura} />
      <path d="M128 180 L138 200 L144 194 Z M128 180 L124 202 L118 198 Z" fill={C.sakura} />

      {/* cheveux arrière + chignon */}
      <circle cx="108" cy="92" r="52" fill={C.ink} />
      <circle cx="108" cy="34" r="20" fill={C.ink} />
      <path d="M86 18 L134 48 M132 16 L84 50" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <circle cx="86" cy="18" r="4" fill={C.red} />
      <circle cx="132" cy="16" r="4" fill={C.red} />
      <path d="M90 50 Q108 60 126 50 L124 58 Q108 66 92 58 Z" fill={C.red} />

      {/* visage */}
      <circle cx="108" cy="100" r="44" fill={C.skin} />
      {/* frange */}
      <path d="M62 96 Q60 52 108 50 Q156 52 154 96 Q146 78 134 74 L130 88 L118 72 L106 86 L96 70 L86 84 L80 72 Q68 80 62 96 Z" fill={C.ink} />
      <path d="M62 90 Q60 120 70 134 L76 104 Z M154 90 Q156 120 146 134 L140 104 Z" fill={C.ink} />
      {/* yeux */}
      <ellipse cx="90" cy="108" rx="7" ry="9" fill={C.ink} />
      <ellipse cx="126" cy="108" rx="7" ry="9" fill={C.ink} />
      <circle cx="92.5" cy="104.5" r="2.8" fill={C.white} />
      <circle cx="128.5" cy="104.5" r="2.8" fill={C.white} />
      <path d="M82 98 L78 94 M134 98 L138 94" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="80" cy="122" r="6" fill={C.cheek} opacity="0.75" />
      <circle cx="136" cy="122" r="6" fill={C.cheek} opacity="0.75" />
      <path d="M100 124 Q108 132 116 124" stroke={C.ink} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}
