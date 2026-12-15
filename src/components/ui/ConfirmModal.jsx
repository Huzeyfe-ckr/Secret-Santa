import Modal, { ModalActions } from './Modal'
import Button from './Button'

/**
 * Modale de confirmation d'une action destructive.
 * Confirmer ferme la modale, puis lance l'action.
 */
export default function ConfirmModal({ open, onClose, onConfirm, title, children, icon, confirmLabel, confirmIcon }) {
  function confirm() {
    onClose()
    onConfirm()
  }

  return (
    <Modal open={open} onClose={onClose} title={title} icon={icon} tone="danger">
      <div className="leading-relaxed">{children}</div>
      <ModalActions>
        <Button variant="ghost" onClick={onClose} autoFocus>
          Annuler
        </Button>
        <Button variant="danger" onClick={confirm} icon={confirmIcon}>
          {confirmLabel}
        </Button>
      </ModalActions>
    </Modal>
  )
}
