import { RangeField } from '../../../components/common/RangeField'
import { useTranslation } from '../../../hooks/useTranslation'
import { useGlassesStore } from '../../../store/glassesStore'
import { BAR_WIDTHS, LEVELS, MAX_LEVEL } from '../../../types/glasses'
import { toBarWidth, toLevel } from '../../../utils/levels'

// Width and opacity of the reading bars. Their colors follow the glasses colors.
// Turning the bars on or off is only possible on the game screen.
export function ReadingBarsControls() {
  const { t } = useTranslation()
  const bars = useGlassesStore((state) => state.bars)
  const setBars = useGlassesStore((state) => state.setBars)
  const maxWidth = BAR_WIDTHS[BAR_WIDTHS.length - 1]

  return (
    <>
      <RangeField
        label={t('glasses.bars.width')}
        min={BAR_WIDTHS[0]}
        max={maxWidth}
        step={1}
        value={bars.width}
        valueText={t('glasses.level.value', { level: bars.width, max: maxWidth })}
        onChange={(value) => setBars({ width: toBarWidth(value) })}
      />
      <RangeField
        label={t('glasses.bars.opacity')}
        min={LEVELS[0]}
        max={MAX_LEVEL}
        step={1}
        value={bars.opacity}
        valueText={t('glasses.level.value', { level: bars.opacity, max: MAX_LEVEL })}
        onChange={(value) => setBars({ opacity: toLevel(value) })}
      />
    </>
  )
}
