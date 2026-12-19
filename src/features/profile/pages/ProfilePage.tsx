import { PageHeading } from '../../../components/common/PageHeading'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAuthStore } from '../../../store/authStore'
import { ProfileDetails } from '../components/ProfileDetails'
import { ProfileEditForm } from '../components/ProfileEditForm'
import styles from './ProfilePage.module.scss'

export function ProfilePage() {
  const { t } = useTranslation()
  const user = useAuthStore((state) => state.currentUser)

  // Routes are protected, so a missing user only happens during logout.
  if (!user) return null

  return (
    <div className={styles.page}>
      <PageHeading title={t('profile.title')} subtitle={t('profile.subtitle')} />
      <section aria-labelledby="profile-info-heading" className={styles.section}>
        <h2 id="profile-info-heading">{t('profile.info.title')}</h2>
        <ProfileDetails user={user} />
      </section>
      <section aria-labelledby="profile-edit-heading" className={styles.section}>
        <h2 id="profile-edit-heading">{t('profile.edit.title')}</h2>
        <ProfileEditForm key={user.id} user={user} />
      </section>
    </div>
  )
}
