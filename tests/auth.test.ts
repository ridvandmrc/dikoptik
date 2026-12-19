import { describe, expect, it } from 'vitest'
import { localAuthService } from '../src/features/auth/services/localAuthService'
import { AuthError } from '../src/features/auth/types/auth'
import { STORAGE_KEYS } from '../src/services/storage'

const account = { fullName: 'Ada Lovelace', email: 'Ada@Example.com', password: 'correct horse' }

describe('localAuthService', () => {
  it('never stores the plaintext password', async () => {
    await localAuthService.register(account)
    const stored = localStorage.getItem(STORAGE_KEYS.users) ?? ''
    expect(stored).not.toContain(account.password)
    expect(stored).toContain('passwordHash')
  })

  it('rejects a second account with the same email', async () => {
    await localAuthService.register(account)
    await expect(localAuthService.register({ ...account, email: 'ada@example.com' })).rejects.toMatchObject({
      code: 'email-taken',
    })
  })

  it('logs in with the right password and rejects the wrong one', async () => {
    await localAuthService.register(account)
    localAuthService.logout()
    await expect(
      localAuthService.login({ email: account.email, password: 'wrong', remember: false }),
    ).rejects.toBeInstanceOf(AuthError)
    const user = await localAuthService.login({ email: 'ada@example.com', password: account.password, remember: false })
    expect(user.fullName).toBe('Ada Lovelace')
    expect(localAuthService.restoreSession()?.id).toBe(user.id)
  })

  it('keeps the session in localStorage only when remember me is chosen', async () => {
    await localAuthService.register(account)
    await localAuthService.login({ email: account.email, password: account.password, remember: true })
    expect(localStorage.getItem(STORAGE_KEYS.session)).not.toBeNull()
    expect(sessionStorage.getItem(STORAGE_KEYS.session)).toBeNull()
  })

  it('ends the session on logout', async () => {
    await localAuthService.register(account)
    localAuthService.logout()
    expect(localAuthService.restoreSession()).toBeNull()
  })
})
