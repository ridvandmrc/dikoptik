import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { EYE_SIDES } from '../../../types/glasses'
import { getEyeColors } from '../../../utils/levels'
import { COLOR_LABEL_KEYS, EYE_LABEL_KEYS } from '../utils/labels'
import { EyeLevelFields } from './EyeLevelFields'
import styles from './EyeBalanceControls.module.scss'

// Brightness and contrast for each eye, saved as the player changes them.
export function EyeBalanceControls() {
  const { t } = useTranslation()
  const filterPair = useGlassesStore((state) => state.filterPair)
  const redLens = useGlassesStore((state) => state.redLens)
  const eyes = useGlassesStore((state) => state.eyes)
  const setEye = useGlassesStore((state) => state.setEye)
  const colors = getEyeColors(filterPair, redLens)

  return (
    <div className={styles.eyes}>
      {EYE_SIDES.map((side) => (
        <fieldset key={side} className={styles.eye}>
          <legend className={styles.legend}>
            {t('glasses.eye.withColor', {
              eye: t(EYE_LABEL_KEYS[side]),
              color: t(COLOR_LABEL_KEYS[colors[side]]),
            })}
          </legend>
          <EyeLevelFields eye={eyes[side]} onChange={(patch) => setEye(side, patch)} />
        </fieldset>
      ))}
    </div>
  )
}
