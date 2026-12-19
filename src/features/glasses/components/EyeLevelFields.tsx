import { RangeField } from '../../../components/common/RangeField'
import { useTranslation } from '../../../hooks/useTranslation'
import { LEVELS, MAX_LEVEL, type EyeSettings } from '../../../types/glasses'
import { toLevel } from '../../../utils/levels'

interface EyeLevelFieldsProps {
  eye: EyeSettings
  onChange: (patch: Partial<EyeSettings>) => void
}

// Brightness and contrast sliders for one eye. Used by the settings, the game screen and the calibration.
export function EyeLevelFields({ eye, onChange }: EyeLevelFieldsProps) {
  const { t } = useTranslation()
  const valueText = (level: number) => t('glasses.level.value', { level, max: MAX_LEVEL })

  return (
    <>
      <RangeField
        label={t('glasses.balance.brightness')}
        min={LEVELS[0]}
        max={MAX_LEVEL}
        step={1}
        value={eye.brightness}
        valueText={valueText(eye.brightness)}
        onChange={(value) => onChange({ brightness: toLevel(value) })}
      />
      <RangeField
        label={t('glasses.balance.contrast')}
        min={LEVELS[0]}
        max={MAX_LEVEL}
        step={1}
        value={eye.contrast}
        valueText={valueText(eye.contrast)}
        onChange={(value) => onChange({ contrast: toLevel(value) })}
      />
    </>
  )
}
