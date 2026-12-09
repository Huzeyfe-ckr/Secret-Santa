import { motion, useReducedMotion } from 'motion/react'
import { C } from './kit'

/** Bonnet de Père Noël à poser sur un personnage ; le pompon se balance. */
export default function SantaHat({ className = '', style }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 124 96" className={className} style={style} aria-hidden focusable="false">
      {/* pointe qui retombe + pompon (se balance) */}
      <motion.g
        style={{ originX: '55%', originY: '40%' }}
        animate={reduce ? undefined : { rotate: [-4, 6] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <path d="M70 16 C92 14 108 28 112 52 L100 56 C98 42 90 34 80 32 Z" fill={C.redDark} />
        <circle cx="108" cy="58" r="12" fill={C.white} />
        <circle cx="104" cy="54" r="4" fill={C.white} opacity="0.6" />
        <path d="M100 66 Q108 70 116 64" stroke={C.snowShade} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </motion.g>
      {/* corps du bonnet */}
      <path d="M14 72 C16 36 40 10 72 14 C86 16 94 26 96 40 C98 52 100 62 102 72 Z" fill={C.red} />
      <path d="M72 16 C84 20 92 30 94 44" stroke={C.white} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3" />
      {/* bord en fourrure */}
      <rect x="6" y="64" width="104" height="24" rx="12" fill={C.white} />
      <path d="M14 84 Q58 92 102 84" stroke={C.snowShade} strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="74" r="2.5" fill={C.snowShade} />
      <circle cx="58" cy="78" r="2.5" fill={C.snowShade} />
      <circle cx="88" cy="73" r="2.5" fill={C.snowShade} />
    </svg>
  )
}
