import { useEffect, useRef } from 'react'
import { Button } from '../../../../components/common/Button'
import { useTranslation } from '../../../../hooks/useTranslation'
import styles from './RoundComplete.module.scss'

interface RoundCompleteProps {
  mistakes: number
  onReplay: () => void
}

export function RoundComplete({ mistakes, onReplay }: RoundCompleteProps) {
  const { t } = useTranslation()
  const headingRef = useRef<HTMLHeadingElement>(null)

  // Focus moves here so keyboard and screen reader users land on the result and its buttons.
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section className={styles.overlay} aria-labelledby="balloon-complete-title">
      <div className={styles.panel}>
        <h3 id="balloon-complete-title" ref={headingRef} tabIndex={-1} className={styles.title}>
          {t('balloonPop.complete.title')}
        </h3>
        <p>{t('balloonPop.hud.mistakes', { count: mistakes })}</p>
        <div className={styles.actions}>
          <Button onClick={onReplay}>{t('balloonPop.complete.replay')}</Button>
        </div>
      </div>
    </section>
  )
}
