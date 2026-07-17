/**
 * -----------------------------------------------------------------------------
 * ExpoCon User Types
 * -----------------------------------------------------------------------------
 */

export type UserRole = 'user'

export type UserStatus = 'pending' | 'active' | 'inactive' | 'blocked'

export interface User {
  id: string

  fullName: string

  username: string

  email: string

  mobile?: string

  profileImage: string | null

  role: UserRole

  status: UserStatus

  isEmailVerified: boolean

  isLocked: boolean

  failedLoginAttempts: number

  loginCount: number

  lastLoginAt: string | null

  language: string

  timezone: string

  createdAt: string

  updatedAt: string
}

export type UserListResponse = User[]
