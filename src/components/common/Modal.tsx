import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import { Button } from './Button'
import styles from './Modal.module.scss'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

// Built on the native <dialog>: the browser traps focus, closes on Escape,
// makes the page behind inert and returns focus to the control that opened it.
export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { t } = useTranslation()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} aria-labelledby={titleId} onClose={onClose} className={styles.dialog}>
      <div className={styles.content}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {children}
        <div className={styles.actions}>
          <Button onClick={onClose}>{t('common.close')}</Button>
        </div>
      </div>
    </dialog>
  )
}
