import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import SmokeBurst from '../decor/SmokeBurst'
import { vibrate } from '../../lib/haptics'
import Log from './Log'

// Le drag n'est activé qu'avec une souris : sur écran tactile il gênerait le défilement.
const canDrag = typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches

const ENTRANCES = {
  pop: { scale: 0, rotate: -35 },
  left: { x: -140, scale: 0.5, rotate: -45 },
  right: { x: 140, scale: 0.5, rotate: 45 },
  bottom: { y: 120, scale: 0.5, rotate: 0 },
}

const SUBSTITUTION_MS = 1400 // durée pendant laquelle la bûche remplace le ninja

/**
 * Conteneur d'animation commun à tous les stickers.
 *
 * - Apparition au scroll (whileInView) : le sticker « se colle » avec un rebond.
 * - Parallaxe : il se déplace plus ou moins vite que la page (`parallax`).
 * - Flottement léger en continu (`bob`).
 * - Survol / appui : il se soulève ; à la souris on peut le tirer, il revient en place.
 * - `kawarimi` : au toucher, technique de substitution ! Le ninja disparaît dans un « Pouf ! »
 *   et une bûche prend sa place, puis il revient. `hint` affiche une bulle d'invitation jusqu'au premier essai.
 *
 * Calques : détection dans l'écran → parallaxe → entrée / survol / drag / toucher → flottement → filtre sticker.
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
  kawarimi = false,
  hint,
}) {
  const reduce = useReducedMotion()
  const start = ENTRANCES[from] ?? ENTRANCES.pop
  const [substituted, setSubstituted] = useState(false)
  const [puff, setPuff] = useState(0) // change à chaque nuage de fumée (clé de SmokeBurst)
  const [tried, setTried] = useState(false)
  const dragging = useRef(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function substitute() {
    // fin d'un glisser à la souris : ce n'est pas un vrai toucher
    if (!kawarimi || substituted || dragging.current) return
    vibrate(15)
    setTried(true)
    setSubstituted(true)
    setPuff((n) => n + 1)
    timer.current = setTimeout(() => {
      setSubstituted(false)
      setPuff((n) => n + 1)
    }, SUBSTITUTION_MS)
  }

  // La détection « dans le viewport » se fait sur le calque extérieur (ni décalé ni déplacé),
  // puis l'état est transmis aux enfants par variants : sinon un sticker qui entre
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

  const body = (
    <motion.div
      variants={entrance}
      whileHover={{ scale: 1.08, rotate: rotate - 7 }}
      whileTap={{ scale: 0.92 }}
      onTapStart={() => (dragging.current = false)}
      onTap={substitute}
      drag={draggable && canDrag}
      dragSnapToOrigin
      dragElastic={0.5}
      onDragStart={() => (dragging.current = true)}
      className={`relative ${draggable && canDrag ? 'cursor-grab active:cursor-grabbing' : kawarimi ? 'cursor-pointer' : ''}`}
    >
      <motion.div
        className="relative will-change-transform"
        animate={bob && !reduce ? { y: [0, -7, 0] } : undefined}
        transition={{ duration: 3.2 + delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Le ninja garde sa place (opacity) pour que la bûche s'affiche à la même taille */}
        <div className={`sticker transition-opacity duration-150 ${substituted ? 'opacity-0' : ''}`}>{children}</div>
        <AnimatePresence>
          {substituted && (
            <motion.div
              key="log"
              className="sticker absolute inset-x-[12%] bottom-0"
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 14 }}
            >
              <Log className="w-full" />
            </motion.div>
          )}
        </AnimatePresence>
        {puff > 0 && (
          <SmokeBurst key={puff} count={9} spread={0.5} label={substituted} labelClassName="text-2xl" />
        )}
      </motion.div>

      <AnimatePresence>{hint && kawarimi && !tried && <HintBubble text={hint} delay={delay + 1.2} />}</AnimatePresence>
    </motion.div>
  )

  return (
    <motion.div
      className={`select-none ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      aria-hidden
    >
      {parallax && !reduce ? <ParallaxLayer amount={parallax}>{body}</ParallaxLayer> : body}
    </motion.div>
  )
}

/** Calque qui défile plus ou moins vite que la page (abonné au scroll seulement s'il est utilisé). */
function ParallaxLayer({ amount, children }) {
  const { scrollY } = useScroll()
  const shift = useTransform(scrollY, (value) => value * -amount)
  const y = useSpring(shift, { stiffness: 140, damping: 30, mass: 0.5 })
  return <motion.div style={{ y }}>{children}</motion.div>
}

/** Bulle « touche-moi » au-dessus d'un sticker interactif (calée à gauche : les stickers débordent souvent de l'écran). */
function HintBubble({ text, delay }) {
  return (
    <motion.span
      className="pointer-events-none absolute -top-9 left-[22%] z-10 origin-bottom-left rounded-full bg-paper-50 px-3 py-1 font-display text-sm whitespace-nowrap text-ink shadow-[0_6px_16px_rgb(0_0_0/0.45)] after:absolute after:top-full after:left-5 after:border-x-[6px] after:border-t-[7px] after:border-x-transparent after:border-t-paper-50"
      initial={{ opacity: 0, scale: 0.5, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      transition={{
        opacity: { delay, duration: 0.3 },
        scale: { delay, type: 'spring', stiffness: 300, damping: 14 },
        y: { delay: delay + 0.4, duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {text}
    </motion.span>
  )
}
