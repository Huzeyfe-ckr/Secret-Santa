import { motion } from 'motion/react'

export const ROLLER = 34 // px : épaisseur d'un rouleau

/**
 * Rouleau horizontal du parchemin : boutons noirs, embouts rouges, bagues dorées, papier enroulé vert
 * (dégradés « cylindre » roller-* déclarés dans index.css).
 * `spin` (MotionValue de background-position) fait défiler les rainures : le rouleau « tourne ».
 */
export function Roller({ className = '', spin }) {
  return (
    <span className={`relative block w-full drop-shadow-lift ${className}`} style={{ height: ROLLER }} aria-hidden>
      <span className="roller-knob absolute inset-y-2.25 left-0 w-1.75 rounded-l-tab" />
      <span className="roller-knob absolute inset-y-2.25 right-0 w-1.75 rounded-r-tab" />
      <span className="roller-cap absolute inset-y-0.5 left-1.5 w-4.5 rounded-l-cap" />
      <span className="roller-cap absolute inset-y-0.5 right-1.5 w-4.5 rounded-r-cap" />
      <span className="roller-ring absolute inset-y-0 left-6 w-1.25" />
      <span className="roller-ring absolute inset-y-0 right-6 w-1.25" />
      <span className="roller-body absolute inset-y-0 inset-x-roller-cap" />
      {spin && (
        <motion.span
          className="roller-grooves absolute inset-y-0 inset-x-roller-cap"
          style={{ backgroundPosition: spin }}
        />
      )}
    </span>
  )
}

/** Cordon + gland rouge accroché au rouleau du bas : c'est la poignée qu'on tire. */
export function Tassel({ swing }) {
  return (
    <span className="absolute left-1/2 flex -translate-x-1/2 justify-center px-6" style={{ top: ROLLER }} aria-hidden>
      <motion.span
        className="flex origin-top flex-col items-center"
        animate={swing ? { rotate: [-8, 8] } : { rotate: 0 }}
        transition={swing ? { duration: 1.1, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' } : { duration: 0.3 }}
      >
        <span className="h-4 w-0.5 bg-seal-darkest" />
        <span className="tassel-bead size-3.5 rounded-full shadow" />
        <span className="tassel-fringe -mt-0.5 h-8 w-3.5 rounded-b-md" />
      </motion.span>
    </span>
  )
}
