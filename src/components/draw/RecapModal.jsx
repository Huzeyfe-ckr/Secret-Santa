import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Eye, EyeOff, TriangleAlert } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import NinjaBadge from '../participants/NinjaBadge'
import NinjaText from '../ui/NinjaText'

/**
 * Vue organisateur protégée : une première étape d'avertissement
 * (« Attention aux spoilers ») doit être validée avant d'afficher
 * toutes les combinaisons.
 */
export default function RecapModal({ open, onClose, pairs }) {
  const [unlocked, setUnlocked] = useState(false)
  // À chaque réouverture, on reverrouille AVANT le rendu (pas de flash de spoilers).
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) setUnlocked(false)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={unlocked ? 'Rapport des missions' : 'Êtes-vous sûr ?'}
      icon={unlocked ? Eye : TriangleAlert}
      tone={unlocked ? 'default' : 'danger'}
    >
      <AnimatePresence mode="wait" initial={false}>
        {unlocked ? (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="text-sm">Qui offre un cadeau à qui :</p>
            <motion.ul
              className="mt-4 space-y-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            >
              {pairs.map(({ giver, receiver }) => (
                <motion.li
                  key={giver.id}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  className="flex items-center gap-3 rounded-2xl bg-night-950/40 px-3 py-2.5"
                >
                  <NinjaBadge id={giver.id} name={giver.name} className="size-8 text-sm" />
                  <span className="min-w-0 flex-1 truncate font-bold text-mist-50">{giver.name}</span>
                  <ArrowRight className="size-4 shrink-0 text-flame-300" aria-label="offre à" />
                  <span className="min-w-0 flex-1 truncate text-right font-display text-lg text-flame-300">
                    <NinjaText>{receiver.name}</NinjaText>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-6 flex justify-end">
              <Button variant="secondary" icon={EyeOff} onClick={onClose} autoFocus>
                Masquer
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="warning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="leading-relaxed">
              <strong className="text-seal-300">Attention aux spoilers !</strong> Toutes les combinaisons du tirage
              vont s’afficher en clair. À réserver à l’organisateur, en cas d’oubli.
            </p>
            <p className="mt-3 text-sm text-mist-300">Vérifiez que les autres participants ne regardent pas l’écran.</p>
            <div className="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={onClose} autoFocus>
                Annuler
              </Button>
              <Button variant="danger" icon={Eye} onClick={() => setUnlocked(true)}>
                Oui, tout afficher
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  )
}
