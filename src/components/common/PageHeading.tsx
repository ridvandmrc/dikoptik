import { useEffect, useRef } from 'react'
import styles from './PageHeading.module.scss'

export const APP_NAME = 'dikoptik'

// Navigation inside the single-page app does not move screen reader focus by itself.
// The first page is left alone so the browser's own page-load behavior is kept.
let isFirstPage = true

interface PageHeadingProps {
  title: string
  subtitle?: string
  // Use on a colored background: text inherits the banner's text color.
  inverted?: boolean
}

export function PageHeading({ title, subtitle, inverted = false }: PageHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    document.title = `${title} – ${APP_NAME}`
    if (isFirstPage) {
      isFirstPage = false
      return
    }
    headingRef.current?.focus()
  }, [title])

  return (
    <div className={styles.heading}>
      <h1 ref={headingRef} tabIndex={-1} className={styles.title}>
        {title}
      </h1>
      {subtitle && <p className={`${styles.subtitle} ${inverted ? styles.inverted : ''}`}>{subtitle}</p>}
    </div>
  )
}
