import { readJson, removeKey, STORAGE_KEYS, writeJson, type StorageKind } from '../../../services/storage'
import {
  findUserByEmail,
  findUserById,
  normalizeEmail,
  saveUser,
  toPublicUser,
} from '../../../services/userRepository'
import type { StoredUser, User } from '../../../types/user'
import { isRecord, isString } from '../../../utils/guards'
import { AuthError, type AuthService } from '../types/auth'
import { createSalt, hashPassword } from './passwordHasher'

const SESSION_KINDS: StorageKind[] = ['local', 'session']

function persistSession(userId: string, remember: boolean): void {
  writeJson(remember ? 'local' : 'session', STORAGE_KEYS.session, { userId })
}

function readSessionUserId(): string | null {
  for (const kind of SESSION_KINDS) {
    const stored = readJson(kind, STORAGE_KEYS.session)
    if (isRecord(stored) && isString(stored.userId)) return stored.userId
  }
  return null
}

function clearSession(): void {
  SESSION_KINDS.forEach((kind) => removeKey(kind, STORAGE_KEYS.session))
}

export const localAuthService: AuthService = {
  async register({ fullName, email, password }) {
    if (findUserByEmail(email)) throw new AuthError('email-taken')
    const salt = createSalt()
    const user: StoredUser = {
      id: crypto.randomUUID(),
      fullName: fullName.trim(),
      email: normalizeEmail(email),
      bio: '',
      createdAt: new Date().toISOString(),
      salt,
      passwordHash: await hashPassword(password, salt),
    }
    saveUser(user)
    persistSession(user.id, false)
    return toPublicUser(user)
  },

  async login({ email, password, remember }) {
    const stored = findUserByEmail(email)
    // The same error for an unknown email and a wrong password avoids leaking which accounts exist.
    if (!stored) throw new AuthError('invalid-credentials')
    const hash = await hashPassword(password, stored.salt)
    if (hash !== stored.passwordHash) throw new AuthError('invalid-credentials')
    clearSession()
    persistSession(stored.id, remember)
    return toPublicUser(stored)
  },

  logout: clearSession,

  restoreSession(): User | null {
    const userId = readSessionUserId()
    const stored = userId ? findUserById(userId) : undefined
    return stored ? toPublicUser(stored) : null
  },
}
