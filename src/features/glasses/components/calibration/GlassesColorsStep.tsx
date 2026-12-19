import { ChoiceGroup, type ChoiceOption } from '../../../../components/common/ChoiceGroup'
import { useTranslation } from '../../../../hooks/useTranslation'
import { FILTER_PAIRS, type FilterPair } from '../../../../types/glasses'
import { PAIR_LABEL_KEYS } from '../../utils/labels'
import type { StepProps } from './calibrationDraft'

export function GlassesColorsStep({ draft, onChange }: StepProps) {
  const { t } = useTranslation()
  const options: ChoiceOption<FilterPair>[] = FILTER_PAIRS.map((pair) => ({
    value: pair,
    label: t(PAIR_LABEL_KEYS[pair]),
  }))

  return (
    <ChoiceGroup
      legend={t('glasses.wizard.colors.legend')}
      description={t('glasses.wizard.colors.description')}
      options={options}
      value={draft.filterPair}
      onChange={(filterPair) => onChange({ filterPair })}
    />
  )
}
