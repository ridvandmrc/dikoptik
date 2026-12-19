import { describe, expect, it } from 'vitest'
import { validateLogin, validateProfile, validateRegister } from '../src/utils/validation'

describe('validateLogin', () => {
  it('requires an email and a password', () => {
    expect(validateLogin({ email: '', password: '', remember: false })).toEqual({
      email: 'validation.email.required',
      password: 'validation.password.required',
    })
  })

  it('rejects a malformed email', () => {
    expect(validateLogin({ email: 'nope', password: 'x', remember: false }).email).toBe('validation.email.invalid')
  })

  it('accepts valid values', () => {
    expect(validateLogin({ email: 'a@b.co', password: 'x', remember: false })).toEqual({})
  })
})

describe('validateRegister', () => {
  const valid = {
    fullName: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'longenough',
    confirmPassword: 'longenough',
    acceptTerms: true,
  }

  it('accepts valid values', () => {
    expect(validateRegister(valid)).toEqual({})
  })

  it('checks password length, confirmation and terms', () => {
    const errors = validateRegister({ ...valid, password: 'short', confirmPassword: 'other', acceptTerms: false })
    expect(errors.password).toBe('validation.password.tooShort')
    expect(errors.confirmPassword).toBe('validation.confirmPassword.mismatch')
    expect(errors.acceptTerms).toBe('validation.terms.required')
  })
})

describe('validateProfile', () => {
  it('limits the bio length', () => {
    expect(validateProfile({ fullName: 'Ada', bio: 'x'.repeat(201) }).bio).toBe('validation.bio.tooLong')
  })
})
