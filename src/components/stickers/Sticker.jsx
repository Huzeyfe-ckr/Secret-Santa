import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

// Le drag n'est activé qu'avec une souris : sur écran tactile il gênerait le défilement.
const canDrag = typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches

const ENTRANCES = {
  pop: { scale: 0, rotate: -35 },
  left: { x: -140, scale: 0.5, rotate: -45 },
  right: { x: 140, scale: 0.5, rotate: 45 },
  bottom: { y: 120, scale: 0.5, rotate: 0 },
}

/**
 * Conteneur d'animation commun à tous les stickers.
 *
 * - Apparition au scroll (whileInView) : le sticker « se colle » avec un rebond.
 * - Parallaxe : il se déplace plus ou moins vite que la page (`parallax`).
 * - Flottement léger en continu (`bob`).
 * - Survol / appui : il se soulève ; à la souris on peut le tirer, il revient en place.
 *
 * Calques : parallaxe (style y) → entrée / survol / drag → flottement → filtre sticker.
 */
export default function Sticker({
  children,
  className = '',
  rotate = 0,
  delay = 0,
  parallax = 0,
  bob = true,
  from = 'pop',
  draggable = true,
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const shift = useTransform(scrollY, (value) => (reduce ? 0 : value * -parallax))
  const y = useSpring(shift, { stiffness: 140, damping: 30, mass: 0.5 })
  const start = ENTRANCES[from] ?? ENTRANCES.pop

  // La détection « dans le viewport » se fait sur le calque parent (non décalé),
  // puis l'état est transmis à l'enfant par variants : sinon un sticker qui entre
  // depuis le bord (x: ±140px) resterait hors écran et ne se déclencherait jamais.
  const entrance = {
    hidden: { opacity: 0, ...start, rotate: rotate + start.rotate },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate,
      transition: { type: 'spring', stiffness: 220, damping: 13, delay },
    },
  }

  return (
    <motion.div
      className={`select-none ${className}`}
      style={{ y: parallax ? y : 0 }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      aria-hidden
    >
      <motion.div
        variants={entrance}
        whileHover={{ scale: 1.08, rotate: rotate - 7 }}
        whileTap={{ scale: 0.92 }}
        drag={draggable && canDrag}
        dragSnapToOrigin
        dragElastic={0.5}
        className={draggable && canDrag ? 'cursor-grab active:cursor-grabbing' : ''}
      >
        <motion.div
          className="will-change-transform"
          animate={bob && !reduce ? { y: [0, -7, 0] } : undefined}
          transition={{ duration: 3.2 + delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="sticker">{children}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
