import { CheckboxField } from '../../../components/common/CheckboxField'
import { ChoiceGroup, type ChoiceOption } from '../../../components/common/ChoiceGroup'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import type { ThemeMode } from '../../../types/settings'
import { SettingsSection } from './SettingsSection'

export function VisualSettings() {
  const { t } = useTranslation()
  const theme = useSettingsStore((state) => state.theme)
  const highContrast = useSettingsStore((state) => state.highContrast)
  const update = useSettingsStore((state) => state.update)

  const themeOptions: ChoiceOption<ThemeMode>[] = [
    { value: 'light', label: t('settings.visual.theme.light') },
    { value: 'dark', label: t('settings.visual.theme.dark') },
    { value: 'red-green', label: t('settings.visual.theme.redGreen') },
  ]

  return (
    <SettingsSection title={t('settings.visual.title')}>
      <ChoiceGroup
        legend={t('settings.visual.theme.label')}
        description={t('settings.visual.theme.description')}
        options={themeOptions}
        value={theme}
        onChange={(value) => update({ theme: value })}
      />
      <CheckboxField
        label={t('settings.visual.highContrast')}
        description={t('settings.visual.highContrastHint')}
        checked={highContrast}
        onChange={(event) => update({ highContrast: event.target.checked })}
      />
    </SettingsSection>
  )
}
