import type { StateStorage } from 'zustand/middleware'

export type StorageKind = 'local' | 'session'

// Every key the app owns. All browser storage access goes through this module.
export const STORAGE_KEYS = {
  users: 'dikoptik.users',
  session: 'dikoptik.session',
  settings: 'dikoptik.settings',
  glasses: 'dikoptik.glasses',
} as const

function getBackend(kind: StorageKind): Storage | null {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage
  } catch (error) {
    console.warn('Browser storage is not available.', error)
    return null
  }
}

function readRaw(kind: StorageKind, key: string): string | null {
  try {
    return getBackend(kind)?.getItem(key) ?? null
  } catch (error) {
    console.warn(`Could not read "${key}" from ${kind} storage.`, error)
    return null
  }
}

function writeRaw(kind: StorageKind, key: string, value: string): void {
  try {
    getBackend(kind)?.setItem(key, value)
  } catch (error) {
    console.warn(`Could not write "${key}" to ${kind} storage.`, error)
  }
}

function removeRaw(kind: StorageKind, key: string): void {
  try {
    getBackend(kind)?.removeItem(key)
  } catch (error) {
    console.warn(`Could not remove "${key}" from ${kind} storage.`, error)
  }
}

// Returns unknown on purpose: stored data is an external boundary and callers must validate it.
export function readJson(kind: StorageKind, key: string): unknown {
  const raw = readRaw(kind, key)
  if (raw === null) return null
  try {
    return JSON.parse(raw)
  } catch (error) {
    console.warn(`Stored value for "${key}" is not valid JSON and was ignored.`, error)
    return null
  }
}

export function writeJson(kind: StorageKind, key: string, value: unknown): void {
  writeRaw(kind, key, JSON.stringify(value))
}

export function removeKey(kind: StorageKind, key: string): void {
  removeRaw(kind, key)
}

// Adapter that lets Zustand's persist middleware use the central storage module.
export const persistStorage: StateStorage = {
  getItem: (name) => readRaw('local', name),
  setItem: (name, value) => writeRaw('local', name, value),
  removeItem: (name) => removeRaw('local', name),
}
