export interface User {
  id: string
  fullName: string
  email: string
  bio: string
  createdAt: string
}

export interface StoredUser extends User {
  passwordHash: string
  salt: string
}

export interface ProfileUpdate {
  fullName: string
  bio: string
}
