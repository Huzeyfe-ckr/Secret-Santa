import { motion, useReducedMotion } from 'motion/react'
import { C, shurikenPath } from './kit'

/** Étoile de lancer en acier ; `spin` la fait tourner en continu. */
export default function Shuriken({ className = '', spin = false }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden focusable="false">
      <motion.g
        style={{ originX: '50%', originY: '50%' }}
        animate={spin && !reduce ? { rotate: 360 } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      >
        <path d={shurikenPath(60, 60, 56, 14)} fill={C.metal} />
        <path d={shurikenPath(60, 60, 44, 12)} fill={C.metalLight} opacity="0.7" />
        <path d="M60 4 L60 60 L116 60" stroke={C.metalDark} strokeWidth="2" fill="none" opacity="0.5" />
        <circle cx="60" cy="60" r="13" fill={C.metalDark} />
        <circle cx="60" cy="60" r="7" fill={C.indigoDark} />
      </motion.g>
    </svg>
  )
}
