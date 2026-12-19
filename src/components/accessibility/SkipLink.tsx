import { useTranslation } from '../../hooks/useTranslation'
import styles from './SkipLink.module.scss'

export const MAIN_CONTENT_ID = 'main-content'

export function SkipLink() {
  const { t } = useTranslation()
  return (
    <a href={`#${MAIN_CONTENT_ID}`} className={styles.skipLink}>
      {t('a11y.skipToContent')}
    </a>
  )
}
