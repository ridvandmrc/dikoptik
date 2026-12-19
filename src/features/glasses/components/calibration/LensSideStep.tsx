import { Alert } from '../../../../components/common/Alert'
import { ChoiceGroup, type ChoiceOption } from '../../../../components/common/ChoiceGroup'
import { useTranslation } from '../../../../hooks/useTranslation'
import { getEyeColors } from '../../../../utils/levels'
import { COLOR_LABEL_KEYS } from '../../utils/labels'
import { EyeStimulus } from '../EyeStimulus'
import { StagePanel } from '../StagePanel'
import { getRedLensFromAnswer, type LensAnswer, type StepProps } from './calibrationDraft'
import styles from './CalibrationSteps.module.scss'

export function LensSideStep({ draft, onChange }: StepProps) {
  const { t } = useTranslation()
  // The shape that is not red takes the second lens color. Which eye wears it does not matter for this check.
  const otherColor = t(COLOR_LABEL_KEYS[getEyeColors(draft.filterPair, 'left').right])
  const options: ChoiceOption<LensAnswer>[] = [
    { value: 'red', label: t('glasses.wizard.lens.answer.red') },
    { value: 'other', label: t('glasses.wizard.lens.answer.secondColor', { color: otherColor }) },
    { value: 'both', label: t('glasses.wizard.lens.answer.both') },
  ]

  const handleAnswer = (lensAnswer: LensAnswer) =>
    onChange({ lensAnswer, redLens: getRedLensFromAnswer(lensAnswer, draft.redLens) })

  return (
    <div className={styles.step}>
      <p>{t('glasses.wizard.lens.instruction')}</p>
      <StagePanel tone="light">
        <div
          role="img"
          className={styles.shapes}
          aria-label={t('glasses.wizard.lens.panelLabel', { color: otherColor })}
        >
          <EyeStimulus color="red" shape="circle" />
          <EyeStimulus color={getEyeColors(draft.filterPair, 'left').right} shape="square" />
        </div>
      </StagePanel>
      <ChoiceGroup
        legend={t('glasses.wizard.lens.legend')}
        options={options}
        value={draft.lensAnswer}
        onChange={handleAnswer}
      />
      {draft.lensAnswer === 'both' && (
        <Alert tone="warning" role="status">
          {t('glasses.wizard.lens.bothHelp')}
        </Alert>
      )}
    </div>
  )
}
