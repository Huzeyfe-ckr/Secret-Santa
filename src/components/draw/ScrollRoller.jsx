import { motion } from 'motion/react'

export const ROLLER = 34 // px : épaisseur d'un rouleau

// Dégradés « cylindre » (clair au milieu, sombre sur les bords) pour les rouleaux
const CAP = 'bg-[linear-gradient(180deg,#4a1820,#a23c49_28%,#e3848f_48%,#a23c49_70%,#3d131a)]'
const GOLD = 'bg-[linear-gradient(180deg,#5a3f12,#f3d27a_45%,#b8892c_72%,#4d3510)]'
const BODY = 'bg-[linear-gradient(180deg,#112824,#3a6f63_30%,#86bfb0_50%,#3a6f63_68%,#0e221f)]'
const KNOB = 'bg-[linear-gradient(180deg,#0d0d0d,#4a4a4a_45%,#111)]'

/**
 * Rouleau horizontal du parchemin : boutons noirs, embouts rouges, bagues dorées, papier enroulé vert.
 * `spin` (MotionValue de background-position) fait défiler les rainures : le rouleau « tourne ».
 */
export function Roller({ className = '', spin }) {
  return (
    <span className={`relative block w-full drop-shadow-[0_6px_8px_rgb(0_0_0/0.45)] ${className}`} style={{ height: ROLLER }} aria-hidden>
      <span className={`absolute inset-y-[9px] left-0 w-[7px] rounded-l-[3px] ${KNOB}`} />
      <span className={`absolute inset-y-[9px] right-0 w-[7px] rounded-r-[3px] ${KNOB}`} />
      <span className={`absolute inset-y-[2px] left-[6px] w-[18px] rounded-l-[7px] ${CAP}`} />
      <span className={`absolute inset-y-[2px] right-[6px] w-[18px] rounded-r-[7px] ${CAP}`} />
      <span className={`absolute inset-y-0 left-[24px] w-[5px] ${GOLD}`} />
      <span className={`absolute inset-y-0 right-[24px] w-[5px] ${GOLD}`} />
      <span className={`absolute inset-y-0 right-[29px] left-[29px] ${BODY}`} />
      {spin && (
        <motion.span
          className="absolute inset-y-0 right-[29px] left-[29px] bg-[repeating-linear-gradient(180deg,transparent_0_7px,rgb(0_0_0/0.2)_7px_8px)]"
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
        <span className="h-4 w-0.5 bg-seal-700" />
        <span className="size-3.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--color-flame-200),var(--color-flame-500)_60%,var(--color-flame-600))] shadow" />
        <span className="-mt-0.5 h-8 w-3.5 rounded-b-md bg-[repeating-linear-gradient(90deg,var(--color-seal-500)_0_2px,var(--color-seal-700)_2px_3px)]" />
      </motion.span>
    </span>
  )
}
