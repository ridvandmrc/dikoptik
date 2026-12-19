import { LoaderCircle } from 'lucide-react'
import { useTranslation } from '../../hooks/useTranslation'
import { Icon } from './Icon'
import styles from './LoadingState.module.scss'

export function LoadingState() {
  const { t } = useTranslation()
  return (
    <output className={styles.loading}>
      <Icon icon={LoaderCircle} />
      {t('common.loading')}
    </output>
  )
}
