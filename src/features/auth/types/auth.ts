import type { User } from '../../../types/user'

export interface LoginInput {
  email: string
  password: string
  remember: boolean
}

export interface RegisterInput {
  fullName: string
  email: string
  password: string
}

export type AuthErrorCode = 'invalid-credentials' | 'email-taken'

export class AuthError extends Error {
  readonly code: AuthErrorCode

  constructor(code: AuthErrorCode) {
    super(code)
    this.name = 'AuthError'
    this.code = code
  }
}

// The contract the UI depends on. A real API client can replace the local demo implementation.
export interface AuthService {
  register: (input: RegisterInput) => Promise<User>
  login: (input: LoginInput) => Promise<User>
  logout: () => void
  restoreSession: () => User | null
}
