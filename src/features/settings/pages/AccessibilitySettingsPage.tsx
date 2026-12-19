import { RotateCcw } from 'lucide-react'
import { Button } from '../../../components/common/Button'
import { Icon } from '../../../components/common/Icon'
import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { translate } from '../../../i18n/translate'
import { useAnnouncerStore } from '../../../store/announcerStore'
import { useSettingsStore } from '../../../store/settingsStore'
import { AudioSettings } from '../components/AudioSettings'
import { LanguageSettings } from '../components/LanguageSettings'
import { MotionSettings } from '../components/MotionSettings'
import { ScreenReaderSettings } from '../components/ScreenReaderSettings'
import { TextSettings } from '../components/TextSettings'
import { VisualSettings } from '../components/VisualSettings'
import styles from './AccessibilitySettingsPage.module.scss'

export function AccessibilitySettingsPage() {
  const { t } = useTranslation()
  const reset = useSettingsStore((state) => state.reset)
  const announce = useAnnouncerStore((state) => state.announce)

  const handleReset = () => {
    reset()
    // Reset can change the language, so the message uses the language that is now active.
    announce(translate(useSettingsStore.getState().language, 'settings.resetDone'))
  }

  return (
    <div className={styles.page}>
      <PageHeading title={t('settings.title')} subtitle={t('settings.subtitle')} />
      <p className={styles.saved}>{t('settings.autoSaved')}</p>
      <ScreenReaderSettings />
      <TextSettings />
      <VisualSettings />
      <MotionSettings />
      <AudioSettings />
      <LanguageSettings />
      <div className={styles.footer}>
        <Button variant="secondary" onClick={handleReset}>
          <Icon icon={RotateCcw} size="sm" />
          {t('settings.reset')}
        </Button>
      </div>
    </div>
  )
}
