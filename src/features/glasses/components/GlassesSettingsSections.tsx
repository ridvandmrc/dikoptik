import { SlidersHorizontal } from 'lucide-react'
import { ButtonLink } from '../../../components/common/ButtonLink'
import { ChoiceGroup, type ChoiceOption } from '../../../components/common/ChoiceGroup'
import { Icon } from '../../../components/common/Icon'
import { useTranslation } from '../../../hooks/useTranslation'
import { ROUTES } from '../../../app/routes/paths'
import { useGlassesStore } from '../../../store/glassesStore'
import { EYE_SIDES, FILTER_PAIRS, type EyeSide, type FilterPair } from '../../../types/glasses'
import { EYE_LABEL_KEYS, PAIR_LABEL_KEYS } from '../utils/labels'
import { SettingsSection } from '../../settings/components/SettingsSection'
import { AutoAdjustControls } from './AutoAdjustControls'
import { EyeBalanceControls } from './EyeBalanceControls'
import { EyeShapes } from './EyeShapes'
import { ReadingBarsControls } from './ReadingBarsControls'
import { StagePanel } from './StagePanel'

export function CalibrationSection() {
  const { t } = useTranslation()
  const calibrated = useGlassesStore((state) => state.calibrated)

  return (
    <SettingsSection title={t('glasses.calibration.title')} description={t('glasses.calibration.description')}>
      <p>{t(calibrated ? 'glasses.calibration.statusDone' : 'glasses.calibration.statusPending')}</p>
      <div>
        <ButtonLink to={ROUTES.glassesCalibration}>
          <Icon icon={SlidersHorizontal} size="sm" />
          {t(calibrated ? 'glasses.calibration.redo' : 'glasses.calibration.start')}
        </ButtonLink>
      </div>
    </SettingsSection>
  )
}

export function GlassesSection() {
  const { t } = useTranslation()
  const filterPair = useGlassesStore((state) => state.filterPair)
  const redLens = useGlassesStore((state) => state.redLens)
  const update = useGlassesStore((state) => state.update)

  const pairOptions: ChoiceOption<FilterPair>[] = FILTER_PAIRS.map((pair) => ({
    value: pair,
    label: t(PAIR_LABEL_KEYS[pair]),
  }))
  const lensOptions: ChoiceOption<EyeSide>[] = EYE_SIDES.map((side) => ({
    value: side,
    label: t(EYE_LABEL_KEYS[side]),
  }))

  return (
    <SettingsSection title={t('glasses.lens.title')} description={t('glasses.lens.description')}>
      <ChoiceGroup
        legend={t('glasses.lens.pair.label')}
        description={t('glasses.lens.pair.description')}
        options={pairOptions}
        value={filterPair}
        onChange={(pair) => update({ filterPair: pair })}
      />
      <ChoiceGroup
        legend={t('glasses.lens.redLens.label')}
        description={t('glasses.lens.redLens.description')}
        options={lensOptions}
        value={redLens}
        onChange={(side) => update({ redLens: side })}
      />
    </SettingsSection>
  )
}

export function EyeBalanceSection() {
  const { t } = useTranslation()

  return (
    <SettingsSection title={t('glasses.balance.title')} description={t('glasses.balance.description')}>
      <EyeBalanceControls />
      <StagePanel>
        <EyeShapes />
      </StagePanel>
      <AutoAdjustControls />
    </SettingsSection>
  )
}

export function ReadingBarsSection() {
  const { t } = useTranslation()
  const filterPair = useGlassesStore((state) => state.filterPair)
  const bars = useGlassesStore((state) => state.bars)

  return (
    <SettingsSection title={t('glasses.bars.title')} description={t('glasses.bars.description')}>
      <ReadingBarsControls />
      <StagePanel bars={{ pair: filterPair, width: bars.width, opacity: bars.opacity }}>
        <EyeShapes />
      </StagePanel>
    </SettingsSection>
  )
}
