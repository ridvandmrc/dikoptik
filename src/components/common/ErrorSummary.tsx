import { useEffect, useRef, type MouseEvent } from 'react'
import { Alert } from './Alert'
import styles from './ErrorSummary.module.scss'

export interface ErrorSummaryItem {
  // The id of the field to focus. Omit for errors that belong to the whole form.
  fieldId?: string
  message: string
}

interface ErrorSummaryProps {
  title: string
  items: readonly ErrorSummaryItem[]
}

// Rendered only after a failed submit. It takes focus once so the errors are read and reachable.
export function ErrorSummary({ title, items }: ErrorSummaryProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    containerRef.current?.focus()
  }, [])

  const focusField = (event: MouseEvent<HTMLAnchorElement>, fieldId: string) => {
    event.preventDefault()
    document.getElementById(fieldId)?.focus()
  }

  return (
    <div ref={containerRef} tabIndex={-1} role="alert" className={styles.summary}>
      <Alert tone="error" title={title}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={`${item.fieldId ?? 'form'}-${item.message}`}>
              {item.fieldId ? (
                <a href={`#${item.fieldId}`} onClick={(event) => focusField(event, item.fieldId as string)}>
                  {item.message}
                </a>
              ) : (
                item.message
              )}
            </li>
          ))}
        </ul>
      </Alert>
    </div>
  )
}
