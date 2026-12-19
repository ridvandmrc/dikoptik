import { ChoiceGroup, type ChoiceOption } from '../../../components/common/ChoiceGroup'
import { useTranslation } from '../../../hooks/useTranslation'
import { useSettingsStore } from '../../../store/settingsStore'
import type { FontFamily, FontSize, LineSpacing } from '../../../types/settings'
import { SettingsSection } from './SettingsSection'

export function TextSettings() {
  const { t } = useTranslation()
  const fontSize = useSettingsStore((state) => state.fontSize)
  const lineSpacing = useSettingsStore((state) => state.lineSpacing)
  const fontFamily = useSettingsStore((state) => state.fontFamily)
  const update = useSettingsStore((state) => state.update)

  const fontSizeOptions: ChoiceOption<FontSize>[] = [
    { value: 'default', label: t('settings.text.fontSize.default') },
    { value: 'large', label: t('settings.text.fontSize.large') },
    { value: 'larger', label: t('settings.text.fontSize.larger') },
    { value: 'largest', label: t('settings.text.fontSize.largest') },
  ]
  const lineSpacingOptions: ChoiceOption<LineSpacing>[] = [
    { value: 'normal', label: t('settings.text.lineSpacing.normal') },
    { value: 'relaxed', label: t('settings.text.lineSpacing.relaxed') },
    { value: 'loose', label: t('settings.text.lineSpacing.loose') },
  ]
  const fontFamilyOptions: ChoiceOption<FontFamily>[] = [
    { value: 'system', label: t('settings.text.fontFamily.system') },
    { value: 'readable', label: t('settings.text.fontFamily.readable') },
    { value: 'serif', label: t('settings.text.fontFamily.serif') },
  ]

  return (
    <SettingsSection title={t('settings.text.title')} description={t('settings.text.description')}>
      <ChoiceGroup
        legend={t('settings.text.fontSize.label')}
        options={fontSizeOptions}
        value={fontSize}
        onChange={(value) => update({ fontSize: value })}
      />
      <ChoiceGroup
        legend={t('settings.text.lineSpacing.label')}
        options={lineSpacingOptions}
        value={lineSpacing}
        onChange={(value) => update({ lineSpacing: value })}
      />
      <ChoiceGroup
        legend={t('settings.text.fontFamily.label')}
        options={fontFamilyOptions}
        value={fontFamily}
        onChange={(value) => update({ fontFamily: value })}
      />
    </SettingsSection>
  )
}
