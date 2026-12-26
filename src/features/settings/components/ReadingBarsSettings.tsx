import { CheckboxField } from '../../../components/common/CheckboxField'
import { RangeField } from '../../../components/common/RangeField'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import { BAR_WIDTHS, LEVELS, MAX_LEVEL, type ReadingBarsSettings as Bars } from '../../../types/glasses'
import { toBarWidth, toLevel } from '../../../utils/levels'
import { SettingsSection } from './SettingsSection'

export function ReadingBarsSettings() {
  const { t } = useTranslation()
  const bars = useSettingsStore((state) => state.readingBars)
  const update = useSettingsStore((state) => state.update)
  const maxWidth = BAR_WIDTHS[BAR_WIDTHS.length - 1]
  const setBars = (patch: Partial<Bars>) => update({ readingBars: { ...bars, ...patch } })

  return (
    <SettingsSection title={t('settings.bars.title')} description={t('settings.bars.description')}>
      <CheckboxField
        label={t('settings.bars.toggle')}
        checked={bars.enabled}
        onChange={(event) => setBars({ enabled: event.target.checked })}
      />
      <RangeField
        label={t('settings.bars.width')}
        min={BAR_WIDTHS[0]}
        max={maxWidth}
        step={1}
        value={bars.width}
        valueText={t('glasses.level.value', { level: bars.width, max: maxWidth })}
        onChange={(value) => setBars({ width: toBarWidth(value) })}
      />
      <RangeField
        label={t('settings.bars.opacity')}
        min={LEVELS[0]}
        max={MAX_LEVEL}
        step={1}
        value={bars.opacity}
        valueText={t('glasses.level.value', { level: bars.opacity, max: MAX_LEVEL })}
        onChange={(value) => setBars({ opacity: toLevel(value) })}
      />
    </SettingsSection>
  )
}
