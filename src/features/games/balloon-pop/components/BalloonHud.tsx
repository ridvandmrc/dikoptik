import { useTranslation } from '../../../../hooks/useTranslation'
import styles from './BalloonHud.module.scss'

interface BalloonHudProps {
  nextValue: number | null
  mistakes: number
}

// The next number to pop and the mistake count. Text only, so it also works without seeing color.
export function BalloonHud({ nextValue, mistakes }: BalloonHudProps) {
  const { t } = useTranslation()

  return (
    <div className={styles.hud}>
      {nextValue !== null && (
        // The key restarts the pop-in animation every time the number changes.
        <p key={nextValue} className={styles.next}>
          {t('balloonPop.hud.next', { value: nextValue })}
        </p>
      )}
      <p className={styles.chip}>{t('balloonPop.hud.mistakes', { count: mistakes })}</p>
    </div>
  )
}
