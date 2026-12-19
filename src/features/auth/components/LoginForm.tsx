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
import { validateLogin, type LoginValues } from '../../../utils/validation'
import { mapLoginError } from '../utils/authErrors'
import styles from './AuthForm.module.scss'

const FIELD_IDS = { email: 'login-email', password: 'login-password', remember: 'login-remember' } as const
const INITIAL_VALUES: LoginValues = { email: '', password: '', remember: false }

export function LoginForm() {
  const { t } = useTranslation()
  const login = useAuthStore((state) => state.login)
  const form = useForm({
    initialValues: INITIAL_VALUES,
    validate: validateLogin,
    onSubmit: (values) => login(values),
    mapSubmitError: mapLoginError,
  })
  const summaryItems = buildSummaryItems({ ...form, fieldIds: FIELD_IDS, translate: t })

  return (
    <form noValidate onSubmit={form.handleSubmit} className={styles.form}>
      {summaryItems.length > 0 && (
        <ErrorSummary key={form.attempt} title={t('form.errorSummary.title')} items={summaryItems} />
      )}
      <TextField
        id={FIELD_IDS.email}
        label={t('auth.field.email')}
        type="email"
        name="email"
        autoComplete="email"
        required
        value={form.values.email}
        error={form.errors.email && t(form.errors.email)}
        onChange={(event) => form.setValue('email', event.target.value)}
      />
      <PasswordField
        id={FIELD_IDS.password}
        label={t('auth.field.password')}
        name="password"
        autoComplete="current-password"
        required
        value={form.values.password}
        error={form.errors.password && t(form.errors.password)}
        onChange={(event) => form.setValue('password', event.target.value)}
      />
      <CheckboxField
        id={FIELD_IDS.remember}
        label={t('auth.field.remember')}
        description={t('auth.field.rememberHint')}
        checked={form.values.remember}
        onChange={(event) => form.setValue('remember', event.target.checked)}
      />
      <Button type="submit" fullWidth disabled={form.isSubmitting}>
        {form.isSubmitting ? t('auth.login.submitting') : t('auth.login.submit')}
      </Button>
      <p className={styles.switch}>
        {t('auth.login.noAccount')} <Link to={ROUTES.register}>{t('auth.login.registerLink')}</Link>
      </p>
    </form>
  )
}
