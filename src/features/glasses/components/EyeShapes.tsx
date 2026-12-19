import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { EYE_SIDES } from '../../../types/glasses'
import { getEyeColors } from '../../../utils/levels'
import { COLOR_LABEL_KEYS, EYE_SHAPES } from '../utils/labels'
import { EyeStimulus } from './EyeStimulus'
import styles from './EyeShapes.module.scss'

// The shape each eye sees, drawn with that eye's color, brightness and contrast.
export function EyeShapes() {
  const { t } = useTranslation()
  const filterPair = useGlassesStore((state) => state.filterPair)
  const redLens = useGlassesStore((state) => state.redLens)
  const eyes = useGlassesStore((state) => state.eyes)
  const colors = getEyeColors(filterPair, redLens)

  return (
    <div
      role="img"
      className={styles.shapes}
      aria-label={t('glasses.preview.label', {
        leftColor: t(COLOR_LABEL_KEYS[colors.left]),
        rightColor: t(COLOR_LABEL_KEYS[colors.right]),
      })}
    >
      {EYE_SIDES.map((side) => (
        <EyeStimulus
          key={side}
          color={colors[side]}
          shape={EYE_SHAPES[side]}
          brightness={eyes[side].brightness}
          contrast={eyes[side].contrast}
        />
      ))}
    </div>
  )
}
