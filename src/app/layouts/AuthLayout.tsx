import { Gamepad2 } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { MAIN_CONTENT_ID, SkipLink } from '../../components/accessibility/SkipLink'
import { Alert } from '../../components/common/Alert'
import { Icon } from '../../components/common/Icon'
import { APP_NAME } from '../../components/common/PageHeading'
import { useTranslation } from '../../hooks/useTranslation'
import styles from './AuthLayout.module.scss'

export function AuthLayout() {
  const { t } = useTranslation()

  return (
    <div className={styles.page}>
      <SkipLink />
      <header className={styles.header}>
        <p className={styles.brand}>
          <Icon icon={Gamepad2} size="lg" />
          {APP_NAME}
        </p>
      </header>
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.main}>
        <Alert tone="warning" title={t('auth.demoNotice.title')}>
          <p>{t('auth.demoNotice.description')}</p>
        </Alert>
        <div className={styles.card}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
