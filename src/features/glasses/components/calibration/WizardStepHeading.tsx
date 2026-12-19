import { useEffect, useRef } from 'react'
import { useTranslation } from '../../../../hooks/useTranslation'
import styles from './WizardStepHeading.module.scss'

interface WizardStepHeadingProps {
  title: string
  step: number
  total: number
  // Moves focus to the heading so screen reader users hear the new step. Not wanted on the first step.
  focusOnMount: boolean
}

export function WizardStepHeading({ title, step, total, focusOnMount }: WizardStepHeadingProps) {
  const { t } = useTranslation()
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus()
  }, [focusOnMount])

  return (
    <div className={styles.heading}>
      <p className={styles.progress}>{t('glasses.wizard.progress', { step, total })}</p>
      <h2 ref={headingRef} tabIndex={-1} className={styles.title}>
        {title}
      </h2>
    </div>
  )
}
