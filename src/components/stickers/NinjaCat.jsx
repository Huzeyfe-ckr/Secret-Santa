import { motion, useReducedMotion } from 'motion/react'
import { C } from './kit'

/** Chat ninja (personnage original) : cagoule indigo, foulard rouge, queue qui fouette. */
export default function NinjaCat({ className = '' }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden focusable="false">
      {/* queue */}
      <motion.g
        style={{ originX: '0%', originY: '100%' }}
        animate={reduce ? undefined : { rotate: [-8, 10, -8] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M140 150 C178 150 186 112 172 88 C166 78 156 84 162 94 C170 110 164 134 138 136 Z" fill={C.fur} />
        <path d="M168 96 L176 94 M172 112 L182 112 M166 128 L176 132" stroke={C.indigo} strokeWidth="5" strokeLinecap="round" />
      </motion.g>

      {/* corps assis */}
      <ellipse cx="100" cy="138" rx="52" ry="38" fill={C.fur} />
      <ellipse cx="100" cy="146" rx="30" ry="24" fill={C.white} opacity="0.7" />
      <ellipse cx="78" cy="170" rx="15" ry="9" fill={C.white} />
      <ellipse cx="122" cy="170" rx="15" ry="9" fill={C.white} />

      {/* foulard */}
      <path d="M58 104 Q100 122 142 104 L140 118 Q100 136 60 118 Z" fill={C.red} />
      <path d="M126 116 L148 144 L132 146 L120 122 Z" fill={C.redDark} />

      {/* tête encagoulée + oreilles */}
      <path d="M50 44 L58 4 L86 30 Z" fill={C.indigo} />
      <path d="M150 44 L142 4 L114 30 Z" fill={C.indigo} />
      <path d="M58 36 L61 16 L75 30 Z M142 36 L139 16 L125 30 Z" fill={C.sakura} />
      <ellipse cx="100" cy="66" rx="56" ry="46" fill={C.indigo} />
      <path d="M62 40 Q84 24 112 26" stroke={C.indigoLight} strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* bande des yeux */}
      <rect x="54" y="54" width="92" height="30" rx="15" fill={C.fur} />
      <ellipse cx="80" cy="69" rx="10" ry="11" fill="#f5c24a" />
      <ellipse cx="120" cy="69" rx="10" ry="11" fill="#f5c24a" />
      <ellipse cx="80" cy="69" rx="3.4" ry="9" fill={C.ink} />
      <ellipse cx="120" cy="69" rx="3.4" ry="9" fill={C.ink} />
      <circle cx="83" cy="64" r="2.4" fill={C.white} />
      <circle cx="123" cy="64" r="2.4" fill={C.white} />
      {/* moustaches */}
      <path d="M48 92 L20 86 M48 98 L22 102 M152 92 L180 86 M152 98 L178 102" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
