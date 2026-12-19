import { useTranslation } from '../../../../hooks/useTranslation'
import type { EyeSide } from '../../../../types/glasses'
import { getEyeColors } from '../../../../utils/levels'
import { COLOR_LABEL_KEYS, EYE_SHAPES, SHAPE_LABEL_KEYS } from '../../utils/labels'
import { EyeLevelFields } from '../EyeLevelFields'
import { EyeStimulus } from '../EyeStimulus'
import { StagePanel } from '../StagePanel'
import type { StepProps } from './calibrationDraft'
import styles from './CalibrationSteps.module.scss'

interface EyeCheckStepProps extends StepProps {
  side: EyeSide
}

// One eye at a time: the player covers the other eye and tunes how the shape looks.
export function EyeCheckStep({ side, draft, onChange }: EyeCheckStepProps) {
  const { t } = useTranslation()
  const color = getEyeColors(draft.filterPair, draft.redLens)[side]
  const shape = EYE_SHAPES[side]
  const eye = draft.eyes[side]
  const colorLabel = t(COLOR_LABEL_KEYS[color])

  return (
    <div className={styles.step}>
      <p>{t(side === 'left' ? 'glasses.wizard.eye.left.instruction' : 'glasses.wizard.eye.right.instruction', { color: colorLabel })}</p>
      <StagePanel>
        <div
          role="img"
          className={styles.shapes}
          aria-label={t('glasses.wizard.eye.panelLabel', { color: colorLabel, shape: t(SHAPE_LABEL_KEYS[shape]) })}
        >
          <EyeStimulus color={color} shape={shape} brightness={eye.brightness} contrast={eye.contrast} />
        </div>
      </StagePanel>
      <EyeLevelFields eye={eye} onChange={(patch) => onChange({ eyes: { ...draft.eyes, [side]: { ...eye, ...patch } } })} />
      <p className={styles.hint}>{t('glasses.wizard.eye.notVisible')}</p>
    </div>
  )
}
