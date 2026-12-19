import { Button } from '../../../components/common/Button'
import { ErrorSummary } from '../../../components/common/ErrorSummary'
import { TextAreaField } from '../../../components/common/TextAreaField'
import { TextField } from '../../../components/common/TextField'
import { useForm } from '../../../hooks/useForm'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAnnouncerStore } from '../../../store/announcerStore'
import { useAuthStore } from '../../../store/authStore'
import type { User } from '../../../types/user'
import { buildSummaryItems } from '../../../utils/formErrors'
import { MAX_BIO_LENGTH, validateProfile, type ProfileValues } from '../../../utils/validation'
import styles from './ProfileEditForm.module.scss'

const FIELD_IDS = { fullName: 'profile-full-name', bio: 'profile-bio' } as const

interface ProfileEditFormProps {
  user: User
}

export function ProfileEditForm({ user }: ProfileEditFormProps) {
  const { t } = useTranslation()
  const updateProfile = useAuthStore((state) => state.updateProfile)
  const announce = useAnnouncerStore((state) => state.announce)
  const form = useForm<ProfileValues, keyof ProfileValues>({
    initialValues: { fullName: user.fullName, bio: user.bio },
    validate: validateProfile,
    onSubmit: async (values) => {
      await updateProfile(values)
      announce(t('profile.saved'))
    },
    mapSubmitError: () => 'profile.error.save',
  })
  const translateError = (key: Parameters<typeof t>[0]) => t(key, { max: MAX_BIO_LENGTH })
  const summaryItems = buildSummaryItems({ ...form, fieldIds: FIELD_IDS, translate: translateError })

  return (
    <form noValidate onSubmit={form.handleSubmit} className={styles.form}>
      {summaryItems.length > 0 && (
        <ErrorSummary key={form.attempt} title={t('form.errorSummary.title')} items={summaryItems} />
      )}
      <TextField
        id={FIELD_IDS.fullName}
        label={t('profile.field.name')}
        autoComplete="name"
        required
        value={form.values.fullName}
        error={form.errors.fullName && translateError(form.errors.fullName)}
        onChange={(event) => form.setValue('fullName', event.target.value)}
      />
      <TextAreaField
        id={FIELD_IDS.bio}
        label={t('profile.field.bio')}
        hint={t('profile.field.bioHint', { max: MAX_BIO_LENGTH })}
        value={form.values.bio}
        error={form.errors.bio && translateError(form.errors.bio)}
        onChange={(event) => form.setValue('bio', event.target.value)}
      />
      <div className={styles.actions}>
        <Button type="submit" disabled={form.isSubmitting}>
          {t('profile.save')}
        </Button>
      </div>
    </form>
  )
}
