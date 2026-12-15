import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Shuffle, Trash2 } from 'lucide-react'
import Header from '../components/Header'
import ScreenIntro from '../components/ScreenIntro'
import Button from '../components/ui/Button'
import ConfirmModal from '../components/ui/ConfirmModal'
import ParticipantForm from '../components/participants/ParticipantForm'
import ParticipantList from '../components/participants/ParticipantList'
import { MIN_PARTICIPANTS } from '../lib/draw'
import { Character, Sticker } from '../components/stickers'

/** Écran 2 : saisie et gestion de la liste des participants. */
export default function ParticipantsScreen({ participants, onAdd, onRemove, onClear, onLaunch, onHome }) {
  const [confirmClear, setConfirmClear] = useState(false)
  const count = participants.length
  const missing = Math.max(0, MIN_PARTICIPANTS - count)
  const canLaunch = missing === 0

  return (
    <>
      <Header current="participants" onHome={onHome} />

      <main className="mx-auto max-w-3xl px-4 pt-8 pb-48 sm:px-6 sm:pt-12">
        <ScreenIntro
          eyebrow="Étape 1 · Le clan"
          title="Qui rejoint le clan&nbsp;?"
          delay={0.1}
          sticker={
            // Sticker « qui dépasse » : ses mains s'accrochent au rebord du panneau juste en dessous
            <Sticker className="relative z-10 -mb-10 w-22 shrink-0 xs:w-28 sm:w-36" delay={0.35} from="bottom" kawarimi>
              <Character slot="participants" />
            </Sticker>
          }
        >
          Ajoute le prénom de chaque ninja qui participe à l’échange de cadeaux.
        </ScreenIntro>

        <motion.section
          className="glass mt-8 rounded-4xl p-4 sm:p-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 18 }}
        >
          <ParticipantForm participants={participants} onAdd={onAdd} />

          <div className="mt-4 mb-3 flex items-center justify-between gap-3 border-t border-chalk/8 pt-4">
            <h3 className="flex items-center gap-1 font-bold whitespace-nowrap text-mist-lighter">
              Le clan{' '}
              <span className="ml-1 rounded-full bg-chalk/8 px-2 py-0.5 text-sm text-mist" aria-live="polite">
                {count} participant{count > 1 ? 's' : ''}
              </span>
            </h3>
            <AnimatePresence>
              {count > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => setConfirmClear(true)}
                    aria-label="Tout effacer"
                  >
                    <span className="max-2xs:hidden">Tout effacer</span>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ParticipantList participants={participants} onRemove={onRemove} />
        </motion.section>
      </main>

      {/* Barre d'action fixée en bas : accessible au pouce sur mobile */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-20 bg-linear-to-t from-night-darkest from-75% to-night-darkest/0 px-4 pt-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3" aria-live="polite">
            <div className="flex gap-1.5" aria-hidden>
              {Array.from({ length: MIN_PARTICIPANTS }, (_, i) => (
                <motion.span
                  key={i}
                  className={`size-3 rounded-full border border-flame-lighter/40 transition-colors duration-300 ${i < count ? 'bg-flame-lighter' : 'bg-transparent'}`}
                  animate={{ scale: i < count ? [1, 1.4, 1] : 1 }}
                  transition={{ duration: 0.35 }}
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-mist-light">
              {canLaunch
                ? 'Tout est prêt pour le tirage !'
                : `Encore ${missing} participant${missing > 1 ? 's' : ''} pour lancer le tirage`}
            </p>
          </div>

          <Button
            size="lg"
            icon={Shuffle}
            onClick={onLaunch}
            disabled={!canLaunch}
            className="w-full sm:w-auto"
            aria-describedby="launch-help"
          >
            Lancer le tirage
          </Button>
          <span id="launch-help" className="sr-only">
            {canLaunch ? '' : `Le tirage nécessite au moins ${MIN_PARTICIPANTS} participants.`}
          </span>
        </div>
      </div>

      <ConfirmModal
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={onClear}
        icon={Trash2}
        title="Dissoudre le clan ?"
        confirmLabel="Tout effacer"
      >
        Les {count} participants seront retirés de la liste.
      </ConfirmModal>
    </>
  )
}
