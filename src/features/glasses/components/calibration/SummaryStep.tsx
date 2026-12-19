import { useTranslation } from '../../../../hooks/useTranslation'
import { EYE_SIDES, MAX_LEVEL } from '../../../../types/glasses'
import { getEyeColors } from '../../../../utils/levels'
import { COLOR_LABEL_KEYS, EYE_LABEL_KEYS, PAIR_LABEL_KEYS } from '../../utils/labels'
import type { CalibrationDraft } from './calibrationDraft'
import styles from './CalibrationSteps.module.scss'

export function SummaryStep({ draft }: { draft: CalibrationDraft }) {
  const { t } = useTranslation()
  const colors = getEyeColors(draft.filterPair, draft.redLens)

  return (
    <div className={styles.step}>
      <p>{t('glasses.wizard.summary.description')}</p>
      <dl className={styles.summary}>
        <div>
          <dt>{t('glasses.wizard.summary.pair')}</dt>
          <dd>{t(PAIR_LABEL_KEYS[draft.filterPair])}</dd>
        </div>
        <div>
          <dt>{t('glasses.wizard.summary.redLens')}</dt>
          <dd>{t(EYE_LABEL_KEYS[draft.redLens])}</dd>
        </div>
        {EYE_SIDES.map((side) => (
          <div key={side}>
            <dt>
              {t('glasses.eye.withColor', {
                eye: t(EYE_LABEL_KEYS[side]),
                color: t(COLOR_LABEL_KEYS[colors[side]]),
              })}
            </dt>
            <dd>
              {t('glasses.wizard.summary.eyeValues', {
                brightness: draft.eyes[side].brightness,
                contrast: draft.eyes[side].contrast,
                max: MAX_LEVEL,
              })}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
