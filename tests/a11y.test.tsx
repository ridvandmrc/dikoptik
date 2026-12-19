import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { axe } from 'jest-axe'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PreferencesProvider } from '../src/app/providers/PreferencesProvider'
import { AppRoutes } from '../src/app/routes/AppRoutes'
import { localAuthService } from '../src/features/auth/services/localAuthService'
import { useAuthStore } from '../src/store/authStore'

const account = { fullName: 'Ada Lovelace', email: 'ada@example.com', password: 'correct horse' }

function renderApp(path: string) {
  return render(
    <PreferencesProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </PreferencesProvider>,
  )
}

async function seedSignedInUser() {
  const user = await localAuthService.register(account)
  useAuthStore.setState({ currentUser: user })
}

function heading(name: string | RegExp) {
  return screen.findByRole('heading', { level: 1, name })
}

describe('route protection', () => {
  it('sends visitors without a session to the login page', async () => {
    renderApp('/games')
    expect(await heading('Log in')).toBeInTheDocument()
  })

  it('sends signed-in users away from the login and register pages', async () => {
    await seedSignedInUser()
    renderApp('/login')
    expect(await heading('Welcome, Ada')).toBeInTheDocument()
  })

  it('shows a not found page for unknown routes', async () => {
    renderApp('/nowhere')
    expect(await heading('Page not found')).toBeInTheDocument()
  })
})

describe('authentication flow', () => {
  it('shows accessible errors when the login form is submitted empty', async () => {
    renderApp('/login')
    fireEvent.click(await screen.findByRole('button', { name: 'Log in' }))

    const summary = await screen.findByRole('alert')
    expect(within(summary).getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Enter your email address.')
  })

  it('registers a new account and opens the dashboard', async () => {
    renderApp('/register')
    fireEvent.change(await screen.findByLabelText('Full name'), { target: { value: account.fullName } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: account.email } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: account.password } })
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: account.password } })
    fireEvent.click(screen.getByLabelText('I accept the terms and conditions'))
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }))

    expect(await heading('Welcome, Ada')).toBeInTheDocument()
  })

  it('rejects a wrong password', async () => {
    await localAuthService.register(account)
    localAuthService.logout()
    renderApp('/login')
    fireEvent.change(await screen.findByLabelText('Email'), { target: { value: account.email } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong password' } })
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }))

    expect(await screen.findByText('The email or password is incorrect.')).toBeInTheDocument()
  })

  it('reveals the password only when asked', async () => {
    renderApp('/login')
    const input = await screen.findByLabelText('Password')
    expect(input).toHaveAttribute('type', 'password')
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument()
  })

  it('logs out from the user menu', async () => {
    await seedSignedInUser()
    renderApp('/dashboard')
    await heading('Welcome, Ada')
    fireEvent.click(screen.getByRole('button', { name: /Account menu/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Log out' }))

    expect(await heading('Log in')).toBeInTheDocument()
    expect(useAuthStore.getState().currentUser).toBeNull()
  })
})

describe('games', () => {
  it('lists the four placeholder games', async () => {
    await seedSignedInUser()
    renderApp('/games')
    await heading('Visual games')
    for (const title of ['Audio Memory', 'Sound Direction', 'Audio Quiz', 'Audio Maze']) {
      expect(await screen.findByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
  })

  it('explains that a game is coming soon in a modal dialog', async () => {
    await seedSignedInUser()
    renderApp('/games')
    fireEvent.click(await screen.findByRole('button', { name: 'Play Audio Memory' }))

    const dialog = await screen.findByRole('dialog', { name: 'Coming soon' })
    expect(within(dialog).getByText(/Audio Memory is not playable yet/)).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })
})

describe('profile', () => {
  it('saves profile changes and announces them', async () => {
    await seedSignedInUser()
    renderApp('/profile')
    fireEvent.change(await screen.findByLabelText('Full name'), { target: { value: 'Ada King' } })
    fireEvent.change(screen.getByLabelText(/About you/), { target: { value: 'Mathematician' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(await screen.findByText('Profile saved.')).toBeInTheDocument()
    expect(useAuthStore.getState().currentUser?.fullName).toBe('Ada King')
    expect(useAuthStore.getState().currentUser?.bio).toBe('Mathematician')
  })
})

describe('accessibility settings', () => {
  it('apply to the interface and persist', async () => {
    await seedSignedInUser()
    renderApp('/settings/accessibility')
    await heading('Accessibility settings')
    const root = document.documentElement

    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }))
    fireEvent.click(screen.getByRole('checkbox', { name: /High contrast/ }))
    fireEvent.click(screen.getByRole('radio', { name: 'Largest' }))
    fireEvent.click(screen.getByRole('checkbox', { name: /Reduce animations/ }))

    await waitFor(() => expect(root.dataset.theme).toBe('dark'))
    expect(root.dataset.contrast).toBe('high')
    expect(root.dataset.fontSize).toBe('largest')
    expect(root.dataset.reduceMotion).toBe('true')
    expect(localStorage.getItem('dikoptik.settings')).toContain('"theme":"dark"')
  })

  it('switch the interface language', async () => {
    await seedSignedInUser()
    renderApp('/settings/accessibility')
    await heading('Accessibility settings')
    fireEvent.click(screen.getByRole('radio', { name: 'Türkçe' }))

    expect(await heading('Erişilebilirlik ayarları')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('tr')
  })

  it('show the read aloud button only after spoken guidance is enabled', async () => {
    await seedSignedInUser()
    Object.defineProperty(window, 'speechSynthesis', { value: { cancel: () => undefined, speak: () => undefined }, configurable: true })
    renderApp('/dashboard')
    await heading('Welcome, Ada')
    expect(screen.queryByRole('button', { name: 'Read aloud' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Accessibility settings' }))
    fireEvent.click(await screen.findByRole('checkbox', { name: /Additional spoken guidance/ }))
    fireEvent.click(screen.getByRole('link', { name: 'Dashboard' }))
    expect(await screen.findByRole('button', { name: 'Read aloud' })).toBeInTheDocument()
  })
})

describe('axe', () => {
  it.each(['/login', '/register'])('%s has no violations', async (path) => {
    const { container } = renderApp(path)
    await heading(/./)
    expect(await axe(container)).toHaveNoViolations()
  })

  it.each(['/dashboard', '/games', '/profile', '/settings/accessibility'])('%s has no violations', async (path) => {
    await seedSignedInUser()
    const { container } = renderApp(path)
    await heading(/./)
    await waitFor(() => expect(screen.queryByText('Loading…')).not.toBeInTheDocument())
    expect(await axe(container)).toHaveNoViolations()
  })
})
