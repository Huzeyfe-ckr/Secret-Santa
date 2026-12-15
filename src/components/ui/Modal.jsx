import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, animate, motion, useDragControls, useMotionValue } from 'motion/react'
import { X } from 'lucide-react'
import NinjaText from './NinjaText'
import { useLatest } from '../../hooks/useLatest'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'

const TONES = {
  default: 'bg-flame-lighter/15 text-flame-lighter',
  danger: 'bg-seal/20 text-seal-lighter',
}

/**
 * Fenêtre modale accessible : rôle dialog, fermeture par Échap ou clic
 * sur le fond, focus restauré à la fermeture, défilement de la page bloqué.
 * Sur mobile elle remonte du bas de l'écran (bottom sheet) et se ferme
 * en la faisant glisser vers le bas par sa poignée.
 */
export default function Modal({ open, onClose, title, icon: Icon, tone = 'default', children }) {
  const titleId = useId()
  const panelRef = useRef(null)
  const dragControls = useDragControls()
  const dragY = useMotionValue(0) // décalage du glisser, séparé de l'animation d'entrée/sortie
  // Ref vers le dernier onClose : évite de relancer l'effet à chaque rendu du parent.
  const onCloseRef = useLatest(onClose)
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    dragY.set(0)
    const previouslyFocused = document.activeElement
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.()
      if (event.key === 'Tab') trapFocus(event, panelRef.current)
    }
    document.addEventListener('keydown', onKeyDown)

    // Si aucun bouton n'a pris le focus via autoFocus, on le donne au panneau.
    requestAnimationFrame(() => {
      if (!panelRef.current?.contains(document.activeElement)) panelRef.current?.focus()
    })

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [open, onCloseRef, dragY])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="modal"
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.05 } }}
        >
          <div className="absolute inset-0 bg-night-darkest/75 backdrop-blur-sm" onClick={onClose} aria-hidden />

          {/* Calque du glisser (mobile) : suit le doigt vers le bas ; le panneau dedans gère l'entrée et la sortie */}
          <motion.div
            className="relative w-full max-w-md"
            style={{ y: dragY }}
            drag="y"
            dragControls={dragControls}
            dragListener={false} // seulement depuis la poignée : le contenu doit pouvoir défiler
            dragConstraints={{ top: 0 }}
            dragElastic={0}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              // assez loin, ou d'un geste vif : on ferme ; sinon la fenêtre remonte en place
              if (info.offset.y > 90 || info.velocity.y > 500) onClose()
              else animate(dragY, 0, { type: 'spring', stiffness: 420, damping: 34 })
            }}
          >
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              className="glass relative max-h-modal w-full overflow-y-auto rounded-4xl bg-night-dark/90 p-6 pt-4 outline-none sm:p-7"
              initial={{ y: 60, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 40, scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              {/* Poignée du bottom sheet (mobile) */}
              <div
                className="-mx-6 mb-3 flex h-6 cursor-grab touch-none justify-center active:cursor-grabbing sm:hidden"
                onPointerDown={(event) => dragControls.start(event)}
                aria-hidden
              >
                <span className="mt-1 h-1.5 w-12 rounded-full bg-mist-light/30" />
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer"
                className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-mist transition-colors hover:bg-chalk/8 hover:text-mist-pale max-sm:top-7"
              >
                <X className="size-5" aria-hidden />
              </button>

              {Icon && (
                <motion.div
                  className={`mb-4 grid size-14 place-items-center rounded-2xl sm:mt-2 ${TONES[tone]}`}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.1 }}
                >
                  <Icon className="size-7" aria-hidden strokeWidth={2.2} />
                </motion.div>
              )}

              <h2 id={titleId} className="pr-8 font-display text-2xl text-mist-pale sm:text-3xl">
                <NinjaText>{title}</NinjaText>
              </h2>
              <div className="mt-3 text-mist-light">{children}</div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/** Rangée de boutons au pied d'une modale : empilés sur mobile (action principale en haut), alignés à droite sinon. */
export function ModalActions({ children }) {
  return <div className="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">{children}</div>
}

/** Garde le focus clavier à l'intérieur de la modale. */
function trapFocus(event, container) {
  if (!container) return
  const focusables = container.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
