import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eye, Lock, PencilLine, Shuffle } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/ui/Button'
import ConfirmModal from '../components/ui/ConfirmModal'
import ShuffleIntro from '../components/draw/ShuffleIntro'
import NameTile from '../components/draw/NameTile'
import RevealOverlay from '../components/draw/RevealOverlay'
import RecapModal from '../components/draw/RecapModal'
import ConfettiBurst from '../components/draw/ConfettiBurst'
import { Character, Sticker } from '../components/stickers'
import NinjaText from '../components/ui/NinjaText'

/**
 * Écran 3 : tirage effectué → chaque participant vient, touche son prénom
 * et découvre en secret à qui il offre un cadeau.
 */
export default function DrawScreen({ participants, assignments, revealed, onRevealed, onRedraw, onEditParticipants, onHome }) {
  // L'animation de mélange n'est jouée que si personne n'a encore lu son parchemin.
  const [shuffling, setShuffling] = useState(revealed.length === 0)
  const [activeId, setActiveId] = useState(null)
  const [modal, setModal] = useState(null) // 'recap' | 'redraw' | 'edit' | null

  const byId = useMemo(() => Object.fromEntries(participants.map((p) => [p.id, p])), [participants])
  const pairs = useMemo(
    () => participants.map((p) => ({ giver: p, receiver: byId[assignments[p.id]] })),
    [participants, assignments, byId],
  )

  const total = participants.length
  const openedCount = revealed.length
  const allDone = openedCount === total
  const nextId = participants.find((p) => !revealed.includes(p.id))?.id
  const active = activeId ? byId[activeId] : null

  const closeModal = () => setModal(null)

  return (
    <>
      <Header current="draw" onHome={onHome} />

      <main className="mx-auto max-w-3xl px-4 pt-8 pb-28 sm:px-6 sm:pt-12">
        <AnimatePresence mode="wait">
          {shuffling ? (
            <motion.div key="shuffle" exit={{ opacity: 0, scale: 0.95 }}>
              <ShuffleIntro count={total} onDone={() => setShuffling(false)} />
            </motion.div>
          ) : (
            <motion.div key="board" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-end justify-between gap-3">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-xs font-bold tracking-[0.3em] text-flame-300 uppercase">Étape 2 · La révélation</p>
                  <h2 className="ink-outline mt-2 font-display text-4xl leading-tight text-mist-50 sm:text-5xl">
                    <NinjaText>À qui le tour&nbsp;?</NinjaText>
                  </h2>
                  <p className="mt-3 max-w-lg text-mist-100 drop-shadow-[0_2px_6px_rgb(0_0_0/0.9)]">
                    Chacun son tour : touche ton prénom, déroule ton parchemin en secret, roule-le, puis passe l’appareil.
                  </p>
                </motion.div>
                <Sticker className="-mb-3 w-16 shrink-0 sm:w-24" rotate={-7} delay={0.3} from="right" kawarimi>
                  <Character slot="draw" />
                </Sticker>
              </div>

              {/* Progression */}
              <motion.div
                className="glass mt-7 rounded-3xl p-4 sm:p-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-baseline justify-between text-sm font-semibold">
                  <span className="text-mist-200">Parchemins lus</span>
                  <span className="text-xl font-extrabold text-mist-50 tabular-nums" aria-live="polite">
                    {openedCount} <span className="text-mist-400">/ {total}</span>
                  </span>
                </div>
                <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full origin-left rounded-full bg-linear-to-r from-bamboo-400 via-flame-300 to-flame-400"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: total ? openedCount / total : 0 }}
                    transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                  />
                </div>
              </motion.div>

              {/* Message final */}
              <AnimatePresence>
                {allDone && (
                  <motion.div
                    className="relative mt-5 flex items-center gap-4 rounded-3xl border border-bamboo-400/30 bg-bamboo-500/15 p-4 sm:p-5"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                  >
                    <ConfettiBurst count={30} spread={140} />
                    <Sticker className="w-20 shrink-0 sm:w-24" rotate={-6} delay={0.2} draggable={false} kawarimi>
                      <Character slot="done" />
                    </Sticker>
                    <div>
                      <p className="font-display text-xl text-mist-50">
                        <NinjaText>Toutes les missions sont attribuées !</NinjaText>
                      </p>
                      <p className="text-sm text-mist-200">Joyeux Noël, ninjas 🎄 Rendez-vous le jour J pour l’échange des cadeaux.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Grille des participants */}
              <motion.ul
                className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
                aria-label="Participants"
              >
                {participants.map((p) => (
                  <NameTile
                    key={p.id}
                    participant={p}
                    revealed={revealed.includes(p.id)}
                    isNext={p.id === nextId}
                    onClick={() => setActiveId(p.id)}
                  />
                ))}
              </motion.ul>

              {/* Espace organisateur */}
              <motion.section
                className="mt-12 rounded-3xl border border-dashed border-white/12 p-4 sm:p-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-mist-300 uppercase">
                  <Lock className="size-3.5" aria-hidden /> Espace organisateur
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="secondary" size="sm" icon={Eye} onClick={() => setModal('recap')}>
                    Voir le récapitulatif complet
                  </Button>
                  <Button variant="ghost" size="sm" icon={Shuffle} onClick={() => setModal('redraw')}>
                    Refaire le tirage
                  </Button>
                  <Button variant="ghost" size="sm" icon={PencilLine} onClick={() => setModal('edit')}>
                    Modifier les participants
                  </Button>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {active && (
          <RevealOverlay
            key={active.id}
            giver={active}
            receiver={byId[assignments[active.id]]}
            alreadyRevealed={revealed.includes(active.id)}
            onRevealed={() => onRevealed(active.id)}
            onClose={() => setActiveId(null)}
          />
        )}
      </AnimatePresence>

      <RecapModal open={modal === 'recap'} onClose={closeModal} pairs={pairs} />

      <ConfirmModal
        open={modal === 'redraw'}
        onCancel={closeModal}
        onConfirm={() => {
          closeModal()
          onRedraw()
        }}
        icon={Shuffle}
        title="Refaire le tirage ?"
        confirmLabel="Nouveau tirage"
        confirmIcon={Shuffle}
      >
        Les parchemins actuels seront brûlés{openedCount > 0 && ` (${openedCount} déjà lu${openedCount > 1 ? 's' : ''})`}.
        Tout le monde devra découvrir son nouveau destinataire.
      </ConfirmModal>

      <ConfirmModal
        open={modal === 'edit'}
        onCancel={closeModal}
        onConfirm={() => {
          closeModal()
          onEditParticipants()
        }}
        icon={PencilLine}
        title="Modifier les participants ?"
        confirmLabel="Annuler le tirage"
      >
        Pour modifier la liste, le tirage en cours sera annulé. Il faudra relancer un nouveau tirage ensuite.
      </ConfirmModal>
    </>
  )
}
