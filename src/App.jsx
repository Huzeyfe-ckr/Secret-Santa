import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import NightSky from './components/decor/NightSky'
import LandingScreen from './screens/LandingScreen'
import ParticipantsScreen from './screens/ParticipantsScreen'
import DrawScreen from './screens/DrawScreen'
import { usePersistentReducer } from './hooks/usePersistentReducer'
import { actions, hydrateState, initialState, santaReducer } from './state/santaReducer'
import { drawAssignments } from './lib/draw'
import { EASE_OUT } from './lib/easing'

const STORAGE_KEY = 'secret-santa:v1'

// Transition entre les écrans (AnimatePresence mode="wait").
// Pas de `filter` ici : il casserait les éléments `position: fixed` des écrans.
const pageVariants = {
  initial: { opacity: 0, y: 32 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { opacity: 0, y: -24, transition: { duration: 0.28, ease: 'easeIn' } },
}

export default function App() {
  const [state, dispatch] = usePersistentReducer(santaReducer, initialState, STORAGE_KEY, hydrateState)
  const { screen, participants, assignments, revealed, drawId } = state

  const goTo = (target) => dispatch(actions.goTo(target))

  // Le hasard est calculé ici (et non dans le reducer) pour garder ce dernier pur.
  const launchDraw = () => dispatch(actions.setDraw(drawAssignments(participants.map((p) => p.id))))

  let page
  if (screen === 'participants') {
    page = (
      <ParticipantsScreen
        participants={participants}
        onAdd={(name) => dispatch(actions.addParticipant(name))}
        onRemove={(id) => dispatch(actions.removeParticipant(id))}
        onClear={() => dispatch(actions.clearParticipants())}
        onLaunch={launchDraw}
        onHome={() => goTo('landing')}
      />
    )
  } else if (screen === 'draw' && assignments) {
    page = (
      <DrawScreen
        key={drawId} // nouveau tirage → écran remonté → animation de mélange rejouée
        participants={participants}
        assignments={assignments}
        revealed={revealed}
        onRevealed={(id) => dispatch(actions.markRevealed(id))}
        onRedraw={launchDraw}
        onEditParticipants={() => dispatch(actions.cancelDraw())}
        onHome={() => goTo('landing')}
      />
    )
  } else {
    page = (
      <LandingScreen
        hasSession={participants.length > 0}
        hasDraw={Boolean(assignments)}
        onStart={() => goTo(assignments ? 'draw' : 'participants')}
        onReset={() => dispatch(actions.resetAll())}
      />
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Décor vif sur l'accueil, voilé sur les écrans de jeu pour la lisibilité */}
      <NightSky dimmed={screen !== 'landing'} />
      <div className="relative z-10 min-h-dvh">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div key={screen} variants={pageVariants} initial="initial" animate="enter" exit="exit">
            {page}
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
