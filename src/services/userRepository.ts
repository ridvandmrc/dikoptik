import type { StoredUser, User } from '../types/user'
import { isRecord, isString } from '../utils/guards'
import { readJson, STORAGE_KEYS, writeJson } from './storage'

function isStoredUser(value: unknown): value is StoredUser {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.fullName) &&
    isString(value.email) &&
    isString(value.bio) &&
    isString(value.createdAt) &&
    isString(value.passwordHash) &&
    isString(value.salt)
  )
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function listUsers(): StoredUser[] {
  const stored = readJson('local', STORAGE_KEYS.users)
  return Array.isArray(stored) ? stored.filter(isStoredUser) : []
}

export function findUserById(id: string): StoredUser | undefined {
  return listUsers().find((user) => user.id === id)
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = normalizeEmail(email)
  return listUsers().find((user) => user.email === normalized)
}

export function saveUser(user: StoredUser): void {
  const others = listUsers().filter((existing) => existing.id !== user.id)
  writeJson('local', STORAGE_KEYS.users, [...others, user])
}

// Credentials never leave the repository: callers receive the public user shape.
export function toPublicUser({ id, fullName, email, bio, createdAt }: StoredUser): User {
  return { id, fullName, email, bio, createdAt }
}
