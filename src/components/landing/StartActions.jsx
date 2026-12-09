import { motion } from 'motion/react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import Button from '../ui/Button'

/** Bouton principal (avec reflet animé) + « Nouvelle partie » si une session existe. */
export default function StartActions({ label, onStart, hasSession, onAskReset }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <Button size="lg" onClick={onStart} iconRight={ArrowRight} className="relative overflow-hidden">
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-white/40 blur-md"
          initial={{ left: '-40%' }}
          animate={{ left: ['-40%', '140%'] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
        />
        <span className="relative">{label}</span>
      </Button>
      {hasSession && (
        <Button variant="ghost" size="sm" icon={RotateCcw} onClick={onAskReset}>
          Nouvelle partie
        </Button>
      )}
    </div>
  )
}
