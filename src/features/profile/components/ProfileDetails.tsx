import { useTranslation } from '../../../hooks/useTranslation'
import type { User } from '../../../types/user'
import styles from './ProfileDetails.module.scss'

interface ProfileDetailsProps {
  user: User
}

export function ProfileDetails({ user }: ProfileDetailsProps) {
  const { t, formatDate } = useTranslation()
  const rows = [
    { id: 'name', label: t('profile.field.name'), value: user.fullName },
    { id: 'email', label: t('profile.field.email'), value: user.email },
    { id: 'created', label: t('profile.field.createdAt'), value: formatDate(user.createdAt) },
    { id: 'bio', label: t('profile.field.bio'), value: user.bio || t('profile.bio.empty') },
  ]

  return (
    <dl className={styles.list}>
      {rows.map((row) => (
        <div key={row.id} className={styles.row}>
          <dt className={styles.label}>{row.label}</dt>
          <dd className={styles.value}>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
