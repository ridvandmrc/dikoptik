import { CheckboxField } from '../../../components/common/CheckboxField'
import { ChoiceGroup, type ChoiceOption } from '../../../components/common/ChoiceGroup'
import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { AUTO_ADJUST_INTERVALS, EYE_SIDES, type EyeSide } from '../../../types/glasses'
import { toInterval } from '../../../utils/levels'
import { EYE_LABEL_KEYS } from '../utils/labels'

type IntervalChoice = `${(typeof AUTO_ADJUST_INTERVALS)[number]}`

export function AutoAdjustControls() {
  const { t } = useTranslation()
  const autoAdjust = useGlassesStore((state) => state.autoAdjust)
  const setAutoAdjust = useGlassesStore((state) => state.setAutoAdjust)

  const eyeOptions: ChoiceOption<EyeSide>[] = EYE_SIDES.map((side) => ({
    value: side,
    label: t(EYE_LABEL_KEYS[side]),
  }))
  const intervalOptions: ChoiceOption<IntervalChoice>[] = AUTO_ADJUST_INTERVALS.map((minutes) => ({
    value: `${minutes}`,
    label: t('glasses.auto.interval.minutes', { count: minutes }),
  }))

  return (
    <>
      <CheckboxField
        label={t('glasses.auto.label')}
        description={t('glasses.auto.description')}
        checked={autoAdjust.enabled}
        onChange={(event) => setAutoAdjust({ enabled: event.target.checked })}
      />
      {autoAdjust.enabled && (
        <>
          <ChoiceGroup
            legend={t('glasses.auto.strongerEye')}
            options={eyeOptions}
            value={autoAdjust.strongerEye}
            onChange={(strongerEye) => setAutoAdjust({ strongerEye })}
          />
          <ChoiceGroup
            legend={t('glasses.auto.interval.label')}
            options={intervalOptions}
            value={`${autoAdjust.intervalMinutes}`}
            onChange={(minutes) => setAutoAdjust({ intervalMinutes: toInterval(Number(minutes)) })}
          />
        </>
      )}
    </>
  )
}
