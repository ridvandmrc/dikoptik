import type { TranslationKey } from '../../../i18n/translate'
import { AuthError } from '../types/auth'

export function mapLoginError(error: unknown): TranslationKey {
  if (error instanceof AuthError && error.code === 'invalid-credentials') return 'auth.error.invalidCredentials'
  console.error('Login failed unexpectedly.', error)
  return 'common.error.generic'
}

export function mapRegisterError(error: unknown): TranslationKey {
  if (error instanceof AuthError && error.code === 'email-taken') return 'auth.error.emailTaken'
  console.error('Registration failed unexpectedly.', error)
  return 'common.error.generic'
}
