import { CheckboxField } from '../../../components/common/CheckboxField'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import { SettingsSection } from './SettingsSection'

export function MotionSettings() {
  const { t } = useTranslation()
  const reduceMotion = useSettingsStore((state) => state.reduceMotion)
  const update = useSettingsStore((state) => state.update)

  return (
    <SettingsSection title={t('settings.motion.title')}>
      <CheckboxField
        label={t('settings.motion.reduce')}
        description={t('settings.motion.reduceHint')}
        checked={reduceMotion}
        onChange={(event) => update({ reduceMotion: event.target.checked })}
      />
    </SettingsSection>
  )
}
