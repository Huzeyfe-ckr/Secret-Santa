import { motion } from 'motion/react'
import { EASE_OUT } from '../../lib/easing'
import { ROLLER } from './ScrollRoller'

const TORN_TOP = 'polygon(0 0,100% 0,100% 94%,84% 100%,68% 91%,52% 100%,36% 91%,20% 100%,0 92%)'
const TORN_BOTTOM = 'polygon(0 8%,20% 0,36% 9%,52% 0,68% 9%,84% 0,100% 6%,100% 100%,0 100%)'
const SPARKS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2
  return { x: Math.cos(angle) * 58, y: Math.sin(angle) * 48 }
})

/**
 * Talisman 封 en papier qui lie les deux rouleaux. Le toucher le déchire en deux :
 * l'animation de sortie (AnimatePresence du parent) envoie les deux moitiés de part et d'autre, avec des étincelles.
 */
export default function Talisman({ giverName, onBreak, disabled }) {
  return (
    <motion.button
      type="button"
      onClick={onBreak}
      disabled={disabled}
      aria-label={`Briser le sceau du parchemin de ${giverName}`}
      className="absolute left-1/2 z-30 w-10 -translate-x-1/2 cursor-pointer outline-offset-4"
      style={{ top: -12, height: ROLLER * 2 + 24 }}
      initial="hidden"
      animate="shown"
      exit="torn"
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      variants={{
        hidden: { scale: 1.7, opacity: 0 },
        shown: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 18 } },
        torn: { scale: 1, opacity: 1 },
      }}
    >
      <motion.span
        className="pointer-events-none absolute -inset-2 rounded-lg border-2 border-flame-300"
        animate={{ scale: [1, 1.3], opacity: [0.85, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
        variants={{ torn: { opacity: 0, transition: { duration: 0.1 } } }}
        aria-hidden
      />
      {/* bande intacte */}
      <motion.span className="absolute inset-0" variants={{ torn: { opacity: 0, transition: { duration: 0 } } }} aria-hidden>
        <TalismanPaper whole />
      </motion.span>
      {/* les deux moitiés, visibles seulement pendant la déchirure */}
      <motion.span
        className="absolute inset-x-0 top-0 h-1/2 opacity-0"
        style={{ clipPath: TORN_TOP }}
        variants={{
          torn: {
            x: -30,
            y: -50,
            rotate: -40,
            opacity: [1, 1, 0],
            transition: { duration: 0.55, ease: EASE_OUT, opacity: { duration: 0.55, times: [0, 0.6, 1] } },
          },
        }}
        aria-hidden
      >
        <TalismanPaper top />
      </motion.span>
      <motion.span
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-0"
        style={{ clipPath: TORN_BOTTOM }}
        variants={{
          torn: {
            x: 26,
            y: 70,
            rotate: 34,
            opacity: [1, 1, 0],
            transition: { duration: 0.6, ease: [0.55, 0, 1, 0.45], opacity: { duration: 0.6, times: [0, 0.6, 1] } },
          },
        }}
        aria-hidden
      >
        <TalismanPaper />
      </motion.span>
      {SPARKS.map((spark, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute top-1/2 left-1/2 size-1.5 rounded-full bg-flame-200 opacity-0 shadow-[0_0_8px_2px_var(--color-flame-400)]"
          variants={{
            torn: { x: spark.x, y: spark.y, opacity: [0, 1, 0], scale: [0.5, 1.4, 0.2], transition: { duration: 0.55, ease: EASE_OUT } },
          }}
          aria-hidden
        />
      ))}
    </motion.button>
  )
}

/** Bande de papier du talisman ; chaque moitié en affiche une partie (le kanji est coupé en deux). */
function TalismanPaper({ top = false, whole = false }) {
  return (
    <span
      className={`absolute inset-x-0 flex flex-col items-center justify-center rounded-[3px] bg-[#f6ecd2] shadow-[0_4px_10px_rgb(0_0_0/0.45)] ${whole ? 'h-full' : 'h-[200%]'}`}
      style={{ top: whole || top ? 0 : '-100%' }}
    >
      <span className="absolute inset-y-1 left-1 w-[2px] bg-seal-500" />
      <span className="absolute inset-y-1 right-1 w-[2px] bg-seal-500" />
      <span className="font-kanji text-2xl leading-none font-bold text-seal-600">封</span>
    </span>
  )
}
