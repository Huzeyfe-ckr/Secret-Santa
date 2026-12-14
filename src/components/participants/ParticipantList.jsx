import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { Gift, Sticker } from '../stickers'
import NinjaBadge from './NinjaBadge'
import NinjaText from '../ui/NinjaText'
import { rankFor } from '../../lib/ninja'

/**
 * Liste animée des participants.
 * AnimatePresence + layout : les étiquettes apparaissent avec un rebond,
 * disparaissent en tombant, et les autres se replacent en douceur.
 */
export default function ParticipantList({ participants, onRemove }) {
  return (
    <div className="relative">
      <AnimatePresence initial={false}>
        {participants.length === 0 && <EmptyState key="empty" />}
      </AnimatePresence>

      <motion.ul layout className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2" aria-label="Participants">
        <AnimatePresence mode="popLayout" initial={false}>
          {participants.map((participant, index) => (
            <ParticipantItem key={participant.id} participant={participant} index={index} onRemove={onRemove} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}

function ParticipantItem({ participant, index, onRemove, ref }) {
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.6, y: 24, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.6, y: 30, rotate: 10, filter: 'blur(4px)', transition: { duration: 0.25 } }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      whileHover={{ y: -3, scale: 1.015 }}
      className="group flex items-center gap-3 rounded-2xl border border-white/8 bg-night-700/45 py-2.5 pr-2 pl-3 shadow-[0_8px_20px_-12px_rgb(0_0_0/0.8)]"
    >
      <motion.span
        className="shrink-0"
        whileHover={{ rotate: 360, scale: 1.12 }}
        transition={{ type: 'spring', stiffness: 220, damping: 14 }}
      >
        <NinjaBadge id={participant.id} name={participant.name} />
      </motion.span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold text-mist-50">{participant.name}</span>
        <span className="block truncate text-xs text-mist-400">
          Ninja n°{index + 1} · <span className="font-bold text-flame-300/90">{rankFor(participant.id)}</span>
        </span>
      </span>
      <motion.button
        type="button"
        onClick={() => onRemove(participant.id)}
        whileHover={{ scale: 1.12, rotate: -8 }}
        whileTap={{ scale: 0.85, rotate: 90 }}
        className="grid size-10 shrink-0 place-items-center rounded-full text-mist-400 transition-colors hover:bg-seal-500/20 hover:text-seal-300"
        aria-label={`Retirer ${participant.name}`}
      >
        <X className="size-5" aria-hidden />
      </motion.button>
    </motion.li>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
      className="flex flex-col items-center rounded-3xl border border-dashed border-mist-200/20 px-6 py-10 text-center"
    >
      <Sticker className="w-20" rotate={-8} draggable={false}>
        <Gift className="w-full" />
      </Sticker>
      <p className="mt-4 font-display text-xl text-mist-50">
        <NinjaText>La hotte du dojo est vide…</NinjaText>
      </p>
      <p className="mt-1 max-w-xs text-sm text-mist-300">
        Ajoute le prénom de chaque ninja. Il en faut au moins 3 pour lancer le tirage.
      </p>
    </motion.div>
  )
}
