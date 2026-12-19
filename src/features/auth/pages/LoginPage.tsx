import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { LoginForm } from '../components/LoginForm'
import styles from './AuthPage.module.scss'

export function LoginPage() {
  const { t } = useTranslation()
  return (
    <div className={styles.page}>
      <PageHeading title={t('auth.login.title')} subtitle={t('auth.login.subtitle')} />
      <LoginForm />
    </div>
  )
}
