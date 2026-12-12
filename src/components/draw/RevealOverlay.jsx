import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check, ChevronsDown, Hand, Info, Lock, Smartphone, X } from 'lucide-react'
import Button from '../ui/Button'
import MissionScroll from './MissionScroll'
import ConfettiBurst from './ConfettiBurst'
import NinjaText from '../ui/NinjaText'

const stepMotion = {
  initial: { opacity: 0, y: 30, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 24 } },
  exit: { opacity: 0, y: -20, scale: 0.97, transition: { duration: 0.2 } },
}

const HINTS = {
  sealed: 'Brise le sceau pour libérer ton parchemin',
  unsealed: 'Tire le rouleau vers le bas',
  summoning: 'Invocation !',
  open: 'Retiens bien ce prénom !',
  closing: 'On roule le parchemin…',
  closed: 'On roule le parchemin…',
}

/**
 * Parcours de révélation anti-spoiler, en plein écran, pour UN participant :
 *   1. « confirm »  : passe l'appareil à X, vérifie que personne ne regarde
 *   2. « scroll »   : X déchire le talisman, tire le rouleau pour dérouler le parchemin,
 *                     le prénom est « invoqué » dans un nuage de fumée, puis X le roule
 *   3. « done »     : confirmation, on peut passer l'appareil au suivant
 * Le destinataire n'est visible qu'à l'étape 2, parchemin déroulé.
 */
export default function RevealOverlay({ giver, receiver, alreadyRevealed, onRevealed, onClose }) {
  const [step, setStep] = useState('confirm')
  const [phase, setPhase] = useState('sealed') // sealed | unsealed | summoning | open | closing | closed
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Échap pour quitter + blocage du défilement de la page en arrière-plan.
  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [])

  function handlePhaseChange(next) {
    setPhase(next)
    if (next === 'open') onRevealed()
    if (next === 'closed') setStep('done')
  }

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Parchemin secret de ${giver.name}`}
      className="fixed inset-0 z-40 overflow-x-hidden overflow-y-auto bg-night-950/90 backdrop-blur-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer et revenir à la liste"
        className="fixed top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-white/6 text-mist-200 transition-colors hover:bg-white/12 hover:text-mist-50"
      >
        <X className="size-5" aria-hidden />
      </button>

      <div className="flex min-h-full flex-col items-center justify-center px-5 py-14 text-center">
        <AnimatePresence mode="wait">
          {step === 'confirm' && (
            <motion.div key="confirm" {...stepMotion} className="flex max-w-md flex-col items-center">
              <PassDeviceAnimation />
              <p className="mt-8 text-sm font-bold tracking-[0.25em] text-mist-300 uppercase">Passe l’appareil à</p>
              <h2 className="ink-outline mt-2 font-display text-5xl leading-tight break-words text-blaze sm:text-6xl">
                <NinjaText>{giver.name}</NinjaText>
              </h2>
              <p className="mt-4 leading-relaxed text-mist-200">
                {giver.name}, assure-toi que personne d’autre ne regarde l’écran avant de dérouler ton parchemin de mission.
              </p>

              {alreadyRevealed && (
                <p className="mt-5 flex items-start gap-2 rounded-2xl bg-flame-300/10 px-4 py-3 text-left text-sm text-flame-200">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
                  Tu as déjà lu ton parchemin. Tu peux le relire si tu as oublié le prénom.
                </p>
              )}

              <div className="mt-9 flex w-full flex-col gap-2.5 sm:w-auto">
                <Button size="lg" icon={Hand} onClick={() => setStep('scroll')} autoFocus>
                  C’est moi, je suis prêt·e
                </Button>
                <Button variant="ghost" icon={ArrowLeft} onClick={onClose}>
                  Ce n’est pas moi
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'scroll' && (
            <motion.div key="scroll" {...stepMotion} className="flex w-full flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phase}
                  className="font-display text-xl text-mist-50 min-[400px]:text-2xl"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  aria-live="polite"
                >
                  <NinjaText>{HINTS[phase]}</NinjaText>
                </motion.p>
              </AnimatePresence>

              <div className="relative mt-2 w-full">
                <MissionScroll
                  giverName={giver.name}
                  receiverName={receiver.name}
                  phase={phase}
                  onPhaseChange={handlePhaseChange}
                />
                {phase === 'open' && <ConfettiBurst />}
              </div>

              <div className="mt-2 flex min-h-14 items-center justify-center">
                <AnimatePresence mode="wait">
                  {phase === 'open' ? (
                    <motion.div
                      key="close-btn"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      <Button size="lg" icon={Lock} onClick={() => setPhase('closing')} autoFocus>
                        Mission acceptée, je roule
                      </Button>
                    </motion.div>
                  ) : phase === 'sealed' || phase === 'unsealed' ? (
                    <motion.p
                      key={`hint-${phase}`}
                      className="flex items-center gap-2 text-sm text-mist-300"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.span
                        animate={phase === 'sealed' ? { y: [0, -5, 0] } : { y: [0, 5, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        {phase === 'sealed' ? <Hand className="size-4" aria-hidden /> : <ChevronsDown className="size-4" aria-hidden />}
                      </motion.span>
                      {phase === 'sealed' ? 'Touche le talisman 封 sur le rouleau' : 'Glisse le gland vers le bas, ou touche le rouleau'}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {step === 'done' && (
            <motion.div key="done" {...stepMotion} className="flex max-w-md flex-col items-center">
              <motion.span
                className="grid size-24 place-items-center rounded-full bg-bamboo-500/20 text-bamboo-300 ring-8 ring-bamboo-500/10"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
              >
                <Check className="size-12" strokeWidth={3} aria-hidden />
              </motion.span>
              <h2 className="mt-7 font-display text-4xl text-mist-50">
                <NinjaText>Parchemin roulé !</NinjaText>
              </h2>
              <p className="mt-3 leading-relaxed text-mist-200">
                Garde bien le secret, {giver.name} 🤫 Un ninja ne parle jamais.
                <br />
                Tu peux maintenant passer l’appareil à la personne suivante.
              </p>
              <Button size="lg" className="mt-9" icon={Smartphone} onClick={onClose} autoFocus>
                Passer au suivant
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>,
    document.body,
  )
}

/** Petit téléphone qui passe de main en main. */
function PassDeviceAnimation() {
  return (
    <div className="relative flex h-24 w-48 items-center justify-center" aria-hidden>
      <motion.span
        className="absolute h-px w-36 bg-linear-to-r from-transparent via-flame-300/60 to-transparent"
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <motion.span
        className="grid size-20 place-items-center rounded-3xl bg-flame-300/15 text-flame-300 ring-1 ring-flame-300/30"
        animate={{ x: [-50, 50], rotate: [-12, 12] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <Smartphone className="size-10" strokeWidth={1.8} />
      </motion.span>
    </div>
  )
}
