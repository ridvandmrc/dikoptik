import { RotateCcw } from 'lucide-react'
import { Button } from '../../../components/common/Button'
import { Icon } from '../../../components/common/Icon'
import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAnnouncerStore } from '../../../store/announcerStore'
import { useGlassesStore } from '../../../store/glassesStore'
import {
  CalibrationSection,
  EyeBalanceSection,
  GlassesSection,
  ReadingBarsSection,
} from '../components/GlassesSettingsSections'
import styles from './GlassesSettingsPage.module.scss'

export function GlassesSettingsPage() {
  const { t } = useTranslation()
  const reset = useGlassesStore((state) => state.reset)
  const announce = useAnnouncerStore((state) => state.announce)

  const handleReset = () => {
    reset()
    announce(t('glasses.resetDone'))
  }

  return (
    <div className={styles.page}>
      <PageHeading title={t('glasses.title')} subtitle={t('glasses.subtitle')} />
      <p className={styles.saved}>{t('settings.autoSaved')}</p>
      <CalibrationSection />
      <GlassesSection />
      <EyeBalanceSection />
      <ReadingBarsSection />
      <div className={styles.footer}>
        <Button variant="secondary" onClick={handleReset}>
          <Icon icon={RotateCcw} size="sm" />
          {t('glasses.reset')}
        </Button>
      </div>
    </div>
  )
}
