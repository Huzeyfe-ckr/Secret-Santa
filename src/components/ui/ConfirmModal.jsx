import Modal from './Modal'
import Button from './Button'

/** Modale de confirmation générique (action destructive ou sensible). */
export default function ConfirmModal({
  open,
  onCancel,
  onConfirm,
  title,
  children,
  icon,
  tone = 'danger',
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  confirmIcon,
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title} icon={icon} tone={tone}>
      <div className="leading-relaxed">{children}</div>
      <div className="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onCancel} autoFocus>
          {cancelLabel}
        </Button>
        <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} icon={confirmIcon}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
