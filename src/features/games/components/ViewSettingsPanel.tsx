import { ButtonLink } from '../../../components/common/ButtonLink'
import { ROUTES } from '../../../app/routes/paths'
import { useTranslation } from '../../../hooks/useTranslation'
import { AutoAdjustControls } from '../../glasses/components/AutoAdjustControls'
import { EyeBalanceControls } from '../../glasses/components/EyeBalanceControls'
import { ReadingBarsControls } from '../../glasses/components/ReadingBarsControls'
import styles from './ViewSettingsPanel.module.scss'

// Quick adjustments while playing. A native disclosure keeps it keyboard and screen reader friendly.
export function ViewSettingsPanel() {
  const { t } = useTranslation()

  return (
    <details className={styles.panel}>
      <summary className={styles.summary}>{t('gamePlay.viewSettings')}</summary>
      <div className={styles.body}>
        <EyeBalanceControls />
        <ReadingBarsControls />
        <AutoAdjustControls />
        <div>
          <ButtonLink variant="secondary" to={ROUTES.glassesSettings}>
            {t('gamePlay.allSettings')}
          </ButtonLink>
        </div>
      </div>
    </details>
  )
}
