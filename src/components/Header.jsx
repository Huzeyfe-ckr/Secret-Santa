import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import ScrollMark from './decor/ScrollMark'

const STEPS = [
  { id: 'participants', label: 'Le clan' },
  { id: 'draw', label: 'Missions' },
]

/** En-tête des écrans 2 et 3 : logo (retour accueil) + indicateur d'étape. */
export default function Header({ current, onHome }) {
  const currentIndex = STEPS.findIndex((s) => s.id === current)

  return (
    <header className="sticky top-0 z-30 border-b border-chalk/5 bg-night-darkest/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onHome}
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2"
          aria-label="Retour à l’accueil"
        >
          <motion.span whileHover={{ rotate: -8, scale: 1.08 }} className="block">
            <ScrollMark className="h-7 w-auto drop-shadow-lift-sm" />
          </motion.span>
          <span className="font-display text-xl text-blaze max-xs-lg:hidden">
            Secret Santa
          </span>
        </button>

        <ol className="flex items-center gap-1.5 text-xs font-bold sm:text-sm" aria-label="Étapes">
          {STEPS.map((step, index) => {
            const done = index < currentIndex
            const active = index === currentIndex
            return (
              <li key={step.id} className="flex items-center gap-1.5">
                {index > 0 && <span className={`h-px w-4 sm:w-8 ${done || active ? 'bg-flame-bright' : 'bg-chalk/15'}`} />}
                <span
                  aria-current={active ? 'step' : undefined}
                  className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors ${
                    active ? 'text-night-darkest' : done ? 'text-flame-lighter' : 'text-mist-dark'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-step"
                      className="absolute inset-0 rounded-full bg-flame-bright"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative grid size-5 place-items-center rounded-full bg-soot/15 text-2xs">
                    {done ? <Check className="size-3" strokeWidth={3.5} aria-hidden /> : index + 1}
                  </span>
                  <span className="relative max-3xs:sr-only">{step.label}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </header>
  )
}
