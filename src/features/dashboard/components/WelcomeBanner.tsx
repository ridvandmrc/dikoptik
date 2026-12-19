import { Ear, Eye, Gamepad2 } from 'lucide-react'
import { Icon } from '../../../components/common/Icon'
import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import styles from './WelcomeBanner.module.scss'

interface WelcomeBannerProps {
  name: string
}

export function WelcomeBanner({ name }: WelcomeBannerProps) {
  const { t } = useTranslation()

  return (
    <div className={styles.banner}>
      <div className={styles.text}>
        <PageHeading title={t('dashboard.title', { name })} subtitle={t('dashboard.subtitle')} inverted />
      </div>
      <div className={styles.art} aria-hidden="true">
        <Icon icon={Eye} size="xl" />
        <Icon icon={Gamepad2} size="hero" />
        <Icon icon={Ear} size="xl" />
      </div>
    </div>
  )
}
