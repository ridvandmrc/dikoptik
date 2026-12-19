import { findUserById, saveUser, toPublicUser } from '../../../services/userRepository'
import type { ProfileUpdate, User } from '../../../types/user'

// The contract the UI depends on. A real API client can replace the local demo implementation.
export interface ProfileService {
  updateProfile: (userId: string, update: ProfileUpdate) => Promise<User>
}

export const localProfileService: ProfileService = {
  updateProfile(userId, { fullName, bio }) {
    const stored = findUserById(userId)
    if (!stored) return Promise.reject(new Error('Profile not found.'))
    const updated = { ...stored, fullName: fullName.trim(), bio: bio.trim() }
    saveUser(updated)
    return Promise.resolve(toPublicUser(updated))
  },
}
