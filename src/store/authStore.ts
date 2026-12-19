import { create } from 'zustand'
import { localAuthService } from '../features/auth/services/localAuthService'
import type { LoginInput, RegisterInput } from '../features/auth/types/auth'
import { localProfileService } from '../features/profile/services/profileService'
import type { ProfileUpdate, User } from '../types/user'

interface AuthState {
  currentUser: User | null
  login: (input: LoginInput) => Promise<void>
  register: (input: RegisterInput) => Promise<void>
  logout: () => void
  updateProfile: (update: ProfileUpdate) => Promise<void>
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  currentUser: localAuthService.restoreSession(),

  login: async (input) => {
    set({ currentUser: await localAuthService.login(input) })
  },

  register: async (input) => {
    set({ currentUser: await localAuthService.register(input) })
  },

  logout: () => {
    localAuthService.logout()
    set({ currentUser: null })
  },

  updateProfile: async (update) => {
    const { currentUser } = get()
    if (!currentUser) throw new Error('No signed-in user.')
    set({ currentUser: await localProfileService.updateProfile(currentUser.id, update) })
  },
}))
