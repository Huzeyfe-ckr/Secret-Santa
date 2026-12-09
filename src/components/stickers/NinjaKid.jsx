import { motion, useReducedMotion } from 'motion/react'
import { C, shurikenPath } from './kit'

/**
 * Apprenti ninja (personnage original) : capuche indigo, bandeau rouge noué
 * dont les pans flottent au vent. `wave` anime le bras levé.
 */
export default function NinjaKid({ className = '', wave = false }) {
  const reduce = useReducedMotion()
  const loop = (duration, extra = {}) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

  return (
    <svg viewBox="0 0 220 240" className={className} aria-hidden focusable="false">
      {/* pans du bandeau (derrière la tête) */}
      <motion.g
        style={{ originX: '0%', originY: '50%' }}
        animate={reduce ? undefined : { rotate: [-4, 8, -4], skewY: [0, -6, 0] }}
        transition={loop(1.4)}
      >
        <path d="M150 62 C172 50 192 62 214 46 C206 70 184 78 152 74 Z" fill={C.red} />
        <path d="M150 70 C168 78 186 74 204 90 C182 96 166 90 150 80 Z" fill={C.redDark} />
      </motion.g>

      {/* jambes et chaussons */}
      <rect x="78" y="194" width="20" height="26" fill={C.indigoDark} />
      <rect x="112" y="194" width="20" height="26" fill={C.indigoDark} />
      <path d="M78 202 H98 M78 210 H98 M112 202 H132 M112 210 H132" stroke={C.metalLight} strokeWidth="2.5" opacity="0.7" />
      <rect x="70" y="216" width="32" height="14" rx="7" fill={C.ink} />
      <rect x="108" y="216" width="32" height="14" rx="7" fill={C.ink} />

      {/* bras gauche (shuriken en main) */}
      <path d="M70 154 Q48 168 46 192" stroke={C.indigo} strokeWidth="18" strokeLinecap="round" fill="none" />
      <circle cx="46" cy="198" r="9" fill={C.skin} />
      <path d={shurikenPath(30, 196, 15, 4)} fill={C.metal} stroke={C.metalDark} strokeWidth="1.5" />
      <circle cx="30" cy="196" r="3" fill={C.indigoDark} />

      {/* bras droit (salut) — pivote autour de l'épaule */}
      <motion.g
        style={{ originX: '0%', originY: '100%' }}
        animate={wave && !reduce ? { rotate: [0, -20, 0, -20, 0] } : undefined}
        transition={wave ? { duration: 1.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' } : undefined}
      >
        <path d="M140 154 Q164 142 168 114" stroke={C.indigo} strokeWidth="18" strokeLinecap="round" fill="none" />
        <rect x="158" y="114" width="20" height="8" rx="3" fill={C.metalLight} transform="rotate(-8 168 118)" />
        <circle cx="169" cy="104" r="10" fill={C.skin} />
      </motion.g>

      {/* tunique */}
      <path d="M66 146 Q105 132 144 146 L150 204 Q105 214 60 204 Z" fill={C.indigo} />
      <path d="M128 140 L144 146 L150 204 Q138 207 130 208 Z" fill={C.indigoDark} opacity="0.45" />
      <path d="M90 144 L105 166 L120 144" stroke={C.indigoDark} strokeWidth="4" fill="none" strokeLinejoin="round" />
      <rect x="62" y="174" width="86" height="13" rx="3" fill={C.orange} />
      <path d="M108 180 L118 196 L124 190 Z M108 180 L100 198 L94 192 Z" fill={C.orange} />
      <circle cx="108" cy="180" r="5" fill="#d0620c" />

      {/* tête encapuchonnée */}
      <circle cx="105" cy="92" r="54" fill={C.indigo} />
      <path d="M62 62 Q84 36 120 40" stroke={C.indigoLight} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* bandeau */}
      <path d="M52 70 Q105 52 158 70 L156 84 Q105 66 54 84 Z" fill={C.red} />
      <circle cx="154" cy="72" r="8" fill={C.redDark} />
      {/* ouverture du visage */}
      <rect x="64" y="86" width="82" height="32" rx="16" fill={C.skin} />
      <ellipse cx="88" cy="102" rx="7" ry="9" fill={C.ink} />
      <ellipse cx="122" cy="102" rx="7" ry="9" fill={C.ink} />
      <circle cx="90.5" cy="98.5" r="2.6" fill={C.white} />
      <circle cx="124.5" cy="98.5" r="2.6" fill={C.white} />
      <path d="M76 92 L96 96 M134 92 L114 96" stroke={C.ink} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="72" cy="111" r="4" fill={C.cheek} opacity="0.7" />
      <circle cx="138" cy="111" r="4" fill={C.cheek} opacity="0.7" />
      {/* plis du masque */}
      <path d="M74 128 Q105 140 136 128" stroke={C.indigoDark} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
