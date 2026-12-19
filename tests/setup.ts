import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { webcrypto } from 'node:crypto'
import { toHaveNoViolations } from 'jest-axe'
import { afterEach, beforeEach, expect } from 'vitest'
import { useAnnouncerStore } from '../src/store/announcerStore'
import { useAuthStore } from '../src/store/authStore'
import { useSettingsStore } from '../src/store/settingsStore'

expect.extend(toHaveNoViolations)

// jsdom does not ship Web Crypto or the modal <dialog> methods that real browsers provide.
if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true })
}

if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
}

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  useAuthStore.setState({ currentUser: null })
  useSettingsStore.getState().reset()
  useAnnouncerStore.setState({ id: 0, message: '' })
})

afterEach(cleanup)
