import { ChoiceGroup, type ChoiceOption } from '../../../components/common/ChoiceGroup'
import { LOCALES } from '../../../i18n/locales'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import { LANGUAGES, type Language } from '../../../types/settings'
import { SettingsSection } from './SettingsSection'

const LANGUAGE_OPTIONS: readonly ChoiceOption<Language>[] = LANGUAGES.map((language) => ({
  value: language,
  label: LOCALES[language].nativeName,
}))

export function LanguageSettings() {
  const { t } = useTranslation()
  const language = useSettingsStore((state) => state.language)
  const update = useSettingsStore((state) => state.update)

  return (
    <SettingsSection title={t('settings.language.title')}>
      <ChoiceGroup
        legend={t('settings.language.label')}
        options={LANGUAGE_OPTIONS}
        value={language}
        onChange={(value) => update({ language: value })}
      />
    </SettingsSection>
  )
}
