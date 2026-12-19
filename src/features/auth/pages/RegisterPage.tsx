import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { RegisterForm } from '../components/RegisterForm'
import styles from './AuthPage.module.scss'

export function RegisterPage() {
  const { t } = useTranslation()
  return (
    <div className={styles.page}>
      <PageHeading title={t('auth.register.title')} subtitle={t('auth.register.subtitle')} />
      <RegisterForm />
    </div>
  )
}
