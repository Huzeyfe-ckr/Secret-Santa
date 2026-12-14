import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import ConfirmModal from '../components/ui/ConfirmModal'
import Hero from '../components/landing/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import RooftopRun from '../components/landing/RooftopRun'
import FinalCall from '../components/landing/FinalCall'

/**
 * Écran 1 : page d'accueil en plusieurs sections animées au défilement.
 *   Hero → Comment ça marche → Course sur les toits → Appel final
 */
export default function LandingScreen({ hasSession, hasDraw, onStart, onReset }) {
  const [confirmReset, setConfirmReset] = useState(false)

  const cta = {
    ctaLabel: hasDraw ? 'Reprendre le tirage' : hasSession ? 'Continuer la liste' : 'Organiser le tirage',
    onStart,
    hasSession,
    onAskReset: () => setConfirmReset(true),
  }

  return (
    <main className="relative overflow-x-clip">
      <Hero {...cta} />
      <HowItWorks />
      <RooftopRun />
      <FinalCall {...cta} />

      <ConfirmModal
        open={confirmReset}
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false)
          onReset()
        }}
        icon={RotateCcw}
        title="Commencer une nouvelle partie ?"
        confirmLabel="Tout effacer"
      >
        La liste des participants et le tirage actuel seront définitivement supprimés.
      </ConfirmModal>
    </main>
  )
}
