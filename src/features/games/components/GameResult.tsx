import { useEffect, useId, useRef } from 'react'
import { Button } from '../../../components/common/Button'
import styles from './GameResult.module.scss'

interface GameResultProps {
  title: string
  message: string
  actionLabel: string
  onAction: () => void
  // Appears a moment later, so an ending animation can be seen first.
  delayed?: boolean
}

export function GameResult({ title, message, actionLabel, onAction, delayed = false }: GameResultProps) {
  const titleId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Focus moves here so keyboard and screen reader users land on the result and its buttons.
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section className={styles.overlay} data-delayed={delayed} aria-labelledby={titleId}>
      <div className={styles.panel}>
        <h3 id={titleId} ref={headingRef} tabIndex={-1} className={styles.title}>
          {title}
        </h3>
        <p>{message}</p>
        <div className={styles.actions}>
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      </div>
    </section>
  )
}
