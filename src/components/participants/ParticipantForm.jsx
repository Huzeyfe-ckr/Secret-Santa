import { useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { CircleAlert, Plus, UserRoundPlus } from 'lucide-react'
import Button from '../ui/Button'
import { MAX_NAME_LENGTH, validateName } from '../../lib/names'
import { vibrate } from '../../lib/haptics'

/**
 * Formulaire d'ajout d'un participant.
 * - Validation par la touche Entrée (submit natif du formulaire) ou le bouton.
 * - Refuse les champs vides et les doublons (insensible à la casse).
 * - En cas d'erreur : message accessible + secousse du champ (Motion).
 */
export default function ParticipantForm({ participants, onAdd }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(null)
  const inputRef = useRef(null)
  const [fieldScope, animate] = useAnimate()

  function handleSubmit(event) {
    event.preventDefault()
    const result = validateName(value, participants)

    if (!result.ok) {
      setError(result.error)
      vibrate([40, 60, 40])
      animate(fieldScope.current, { x: [0, -12, 11, -8, 6, -3, 0] }, { duration: 0.5, ease: 'easeOut' })
      inputRef.current?.focus()
      return
    }

    onAdd(result.name)
    vibrate(12)
    setValue('')
    setError(null)
    inputRef.current?.focus()
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="participant-name" className="mb-2 block text-sm font-bold text-mist-light">
        Prénom du participant
      </label>

      <div ref={fieldScope} className="flex gap-2">
        <div className="relative flex-1">
          <UserRoundPlus
            className={`pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 transition-colors ${
              error ? 'text-seal-lighter' : 'text-mist-dark'
            }`}
            aria-hidden
          />
          <input
            ref={inputRef}
            id="participant-name"
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            placeholder="Ex : Lucas"
            autoComplete="off"
            autoCapitalize="words"
            enterKeyHint="done"
            maxLength={MAX_NAME_LENGTH + 10}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'participant-error' : 'participant-hint'}
            className={`h-14 w-full rounded-full border bg-night-darkest/60 pr-4 pl-12 text-lg text-mist-pale transition-field outline-none placeholder:text-mist-dark/70 focus:ring-4 ${
              error
                ? 'border-seal-light focus:ring-seal/20'
                : 'border-mist-light/15 focus:border-flame-lighter focus:ring-flame-lighter/15'
            }`}
          />
        </div>
        <Button type="submit" size="lg" icon={Plus} className="px-5! sm:px-6!" aria-label="Ajouter le participant">
          <span className="hidden sm:inline">Ajouter</span>
        </Button>
      </div>

      <div className="mt-2 min-h-6 px-2 text-sm">
        <AnimatePresence mode="wait" initial={false}>
          {error ? (
            <motion.p
              key="error"
              id="participant-error"
              role="alert"
              className="flex items-center gap-1.5 font-semibold text-seal-lighter"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <CircleAlert className="size-4 shrink-0" aria-hidden />
              {error}
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              id="participant-hint"
              className="text-mist-dark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              Astuce : appuie sur <kbd className="rounded-md border border-chalk/15 bg-chalk/5 px-1.5 py-0.5 font-sans text-xs">Entrée</kbd> pour ajouter plus vite.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
