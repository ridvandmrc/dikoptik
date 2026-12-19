import { CheckboxField } from '../../../components/common/CheckboxField'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import { SettingsSection } from './SettingsSection'

export function ScreenReaderSettings() {
  const { t } = useTranslation()
  const spokenGuidance = useSettingsStore((state) => state.spokenGuidance)
  const update = useSettingsStore((state) => state.update)

  return (
    <SettingsSection title={t('settings.screenReader.title')} description={t('settings.screenReader.description')}>
      <CheckboxField
        label={t('settings.screenReader.spokenGuidance')}
        description={t('settings.screenReader.spokenGuidanceHint')}
        checked={spokenGuidance}
        onChange={(event) => update({ spokenGuidance: event.target.checked })}
      />
    </SettingsSection>
  )
}
