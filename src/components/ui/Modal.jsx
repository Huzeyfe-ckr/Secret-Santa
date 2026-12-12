import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import NinjaText from './NinjaText'

const TONES = {
  default: 'bg-flame-300/15 text-flame-300',
  danger: 'bg-seal-500/20 text-seal-300',
  success: 'bg-bamboo-500/20 text-bamboo-300',
}

/**
 * Fenêtre modale accessible : rôle dialog, fermeture par Échap ou clic
 * sur le fond, focus restauré à la fermeture, défilement de la page bloqué.
 * Sur mobile elle remonte du bas de l'écran (bottom sheet).
 */
export default function Modal({ open, onClose, title, icon: Icon, tone = 'default', children }) {
  const titleId = useId()
  const panelRef = useRef(null)
  // Ref vers le dernier onClose : évite de relancer l'effet à chaque rendu du parent.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.()
      if (event.key === 'Tab') trapFocus(event, panelRef.current)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    // Si aucun bouton n'a pris le focus via autoFocus, on le donne au panneau.
    requestAnimationFrame(() => {
      if (!panelRef.current?.contains(document.activeElement)) panelRef.current?.focus()
    })

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [open])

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
          <div className="absolute inset-0 bg-night-950/75 backdrop-blur-sm" onClick={onClose} aria-hidden />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="glass relative max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-4xl bg-night-800/90 p-6 outline-none sm:p-7"
            initial={{ y: 60, scale: 0.94, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="absolute top-4 right-4 grid size-9 place-items-center rounded-full text-mist-300 transition-colors hover:bg-white/8 hover:text-mist-50"
            >
              <X className="size-5" aria-hidden />
            </button>

            {Icon && (
              <motion.div
                className={`mb-4 grid size-14 place-items-center rounded-2xl ${TONES[tone]}`}
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.1 }}
              >
                <Icon className="size-7" aria-hidden strokeWidth={2.2} />
              </motion.div>
            )}

            <h2 id={titleId} className="pr-8 font-display text-2xl text-mist-50 sm:text-3xl">
              <NinjaText>{title}</NinjaText>
            </h2>
            <div className="mt-3 text-mist-200">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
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
