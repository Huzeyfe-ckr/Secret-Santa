import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import ScrollMark from '../decor/ScrollMark'

/** Tuile « parchemin » d'un participant sur l'écran de tirage. */
export default function NameTile({ participant, revealed, isNext, onClick }) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
      }}
    >
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ y: -6, scale: 1.025 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`${participant.name} : ${revealed ? 'parchemin déjà lu, le relire' : 'dérouler mon parchemin'}`}
        className={`relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-3xl border px-3 pt-6 pb-4 text-center transition-colors ${
          revealed
            ? 'border-chalk/6 bg-night-dark/40 hover:bg-night-dark/70'
            : 'border-flame-lighter/20 bg-night-light/55 shadow-tile hover:border-flame-lighter/50'
        }`}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-chalk/10 to-transparent"
          initial={{ x: '-180%' }}
          whileHover={{ x: '260%' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />

        {isNext && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-flame-lighter"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <span className="relative">
          <motion.span
            className="block"
            animate={revealed ? { rotate: 0 } : { rotate: [-3, 3, -3] }}
            transition={revealed ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ScrollMark className={`w-16 sm:w-20 ${revealed ? 'opacity-45 grayscale-70' : ''}`} />
          </motion.span>
          {revealed && (
            <motion.span
              className="absolute -right-2.5 -bottom-2 grid size-7 place-items-center rounded-full bg-bamboo text-chalk ring-4 ring-night-darker"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              <Check className="size-4" strokeWidth={3.5} aria-hidden />
            </motion.span>
          )}
        </span>

        <span className={`w-full truncate font-bold ${revealed ? 'text-mist' : 'text-mist-pale'}`}>
          {participant.name}
        </span>
        <StatusPill revealed={revealed} isNext={isNext} />
      </motion.button>
    </motion.li>
  )
}

/** Pastille d'état : « Scellé », « À toi ? » ou « Lu » (rejoue une petite entrée à chaque changement). */
function StatusPill({ revealed, isNext }) {
  const label = revealed ? 'Lu' : isNext ? 'À toi ?' : 'Scellé'
  const color = revealed
    ? 'bg-bamboo/15 text-bamboo-lighter'
    : isNext
      ? 'bg-flame-lighter text-night-darkest'
      : 'bg-chalk/8 text-mist'

  return (
    <motion.span
      key={label}
      initial={{ opacity: 0, y: 6, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className={`rounded-full px-2.5 py-0.5 text-2xs font-bold tracking-wide uppercase ${color}`}
    >
      {label}
    </motion.span>
  )
}
