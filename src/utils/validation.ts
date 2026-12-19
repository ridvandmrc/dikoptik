import type { FieldErrors } from '../hooks/useForm'

export const MIN_PASSWORD_LENGTH = 8
export const MAX_BIO_LENGTH = 200

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface LoginValues {
  email: string
  password: string
  remember: boolean
}

export interface RegisterValues {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
}

export interface ProfileValues {
  fullName: string
  bio: string
}

type EmailError = 'validation.email.required' | 'validation.email.invalid'

function validateEmail(email: string): EmailError | undefined {
  if (!email.trim()) return 'validation.email.required'
  if (!EMAIL_PATTERN.test(email.trim())) return 'validation.email.invalid'
  return undefined
}

export function validateLogin({ email, password }: LoginValues): FieldErrors<keyof LoginValues> {
  const errors: FieldErrors<keyof LoginValues> = {}
  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError
  if (!password) errors.password = 'validation.password.required'
  return errors
}

export function validateRegister(values: RegisterValues): FieldErrors<keyof RegisterValues> {
  const errors: FieldErrors<keyof RegisterValues> = {}
  const emailError = validateEmail(values.email)
  if (!values.fullName.trim()) errors.fullName = 'validation.fullName.required'
  if (emailError) errors.email = emailError
  if (!values.password) errors.password = 'validation.password.required'
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = 'validation.password.tooShort'
  if (!values.confirmPassword) errors.confirmPassword = 'validation.confirmPassword.required'
  else if (values.confirmPassword !== values.password) errors.confirmPassword = 'validation.confirmPassword.mismatch'
  if (!values.acceptTerms) errors.acceptTerms = 'validation.terms.required'
  return errors
}

export function validateProfile({ fullName, bio }: ProfileValues): FieldErrors<keyof ProfileValues> {
  const errors: FieldErrors<keyof ProfileValues> = {}
  if (!fullName.trim()) errors.fullName = 'validation.fullName.required'
  if (bio.length > MAX_BIO_LENGTH) errors.bio = 'validation.bio.tooLong'
  return errors
}
