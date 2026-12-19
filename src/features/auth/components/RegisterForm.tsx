import { Link } from 'react-router-dom'
import { ROUTES } from '../../../app/routes/paths'
import { Button } from '../../../components/common/Button'
import { CheckboxField } from '../../../components/common/CheckboxField'
import { ErrorSummary } from '../../../components/common/ErrorSummary'
import { PasswordField } from '../../../components/common/PasswordField'
import { TextField } from '../../../components/common/TextField'
import { useForm } from '../../../hooks/useForm'
import { useTranslation } from '../../../hooks/useTranslation'
import { useAuthStore } from '../../../store/authStore'
import { buildSummaryItems } from '../../../utils/formErrors'
import { MIN_PASSWORD_LENGTH, validateRegister, type RegisterValues } from '../../../utils/validation'
import { mapRegisterError } from '../utils/authErrors'
import styles from './AuthForm.module.scss'

const FIELD_IDS = {
  fullName: 'register-full-name',
  email: 'register-email',
  password: 'register-password',
  confirmPassword: 'register-confirm-password',
  acceptTerms: 'register-terms',
} as const

const INITIAL_VALUES: RegisterValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
}

export function RegisterForm() {
  const { t } = useTranslation()
  const register = useAuthStore((state) => state.register)
  const form = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateRegister,
    onSubmit: ({ fullName, email, password }) => register({ fullName, email, password }),
    mapSubmitError: mapRegisterError,
  })
  const translateError = (key: Parameters<typeof t>[0]) => t(key, { min: MIN_PASSWORD_LENGTH })
  const summaryItems = buildSummaryItems({ ...form, fieldIds: FIELD_IDS, translate: translateError })

  return (
    <form noValidate onSubmit={form.handleSubmit} className={styles.form}>
      {summaryItems.length > 0 && (
        <ErrorSummary key={form.attempt} title={t('form.errorSummary.title')} items={summaryItems} />
      )}
      <TextField
        id={FIELD_IDS.fullName}
        label={t('auth.field.fullName')}
        name="name"
        autoComplete="name"
        required
        value={form.values.fullName}
        error={form.errors.fullName && translateError(form.errors.fullName)}
        onChange={(event) => form.setValue('fullName', event.target.value)}
      />
      <TextField
        id={FIELD_IDS.email}
        label={t('auth.field.email')}
        type="email"
        name="email"
        autoComplete="email"
        required
        value={form.values.email}
        error={form.errors.email && translateError(form.errors.email)}
        onChange={(event) => form.setValue('email', event.target.value)}
      />
      <PasswordField
        id={FIELD_IDS.password}
        label={t('auth.field.password')}
        hint={t('auth.field.passwordHint', { min: MIN_PASSWORD_LENGTH })}
        name="new-password"
        autoComplete="new-password"
        required
        value={form.values.password}
        error={form.errors.password && translateError(form.errors.password)}
        onChange={(event) => form.setValue('password', event.target.value)}
      />
      <PasswordField
        id={FIELD_IDS.confirmPassword}
        label={t('auth.field.confirmPassword')}
        name="confirm-password"
        autoComplete="new-password"
        required
        value={form.values.confirmPassword}
        error={form.errors.confirmPassword && translateError(form.errors.confirmPassword)}
        onChange={(event) => form.setValue('confirmPassword', event.target.value)}
      />
      <CheckboxField
        id={FIELD_IDS.acceptTerms}
        label={t('auth.field.terms')}
        required
        checked={form.values.acceptTerms}
        error={form.errors.acceptTerms && translateError(form.errors.acceptTerms)}
        onChange={(event) => form.setValue('acceptTerms', event.target.checked)}
      />
      <Button type="submit" fullWidth disabled={form.isSubmitting}>
        {form.isSubmitting ? t('auth.register.submitting') : t('auth.register.submit')}
      </Button>
      <p className={styles.switch}>
        {t('auth.register.haveAccount')} <Link to={ROUTES.login}>{t('auth.register.loginLink')}</Link>
      </p>
    </form>
  )
}
